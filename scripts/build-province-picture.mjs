// Takes the picture of the region that the school/region pages and the previews of
// shared links stand on: the city scene of the app itself, without the map's controls.
//
//   NEXT_PUBLIC_EDU_MAP_PROFILE=asan NEXT_PUBLIC_E2E=1 npm run build && NEXT_PUBLIC_EDU_MAP_PROFILE=asan npm run start -- -p 3100
//   node scripts/build-province-picture.mjs http://localhost:3100 --profile=asan
//
// Needs a computer with a graphics chip. Run it again after every refresh of the data.
import { chromium } from "@playwright/test";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const args = process.argv.slice(2);
const profileArg = args.find((a) => a.startsWith("--profile="))?.slice("--profile=".length);
const profileId = profileArg || process.env.NEXT_PUBLIC_EDU_MAP_PROFILE || process.env.EDU_MAP_PROFILE || "chungnam";
const url = args.find((a) => !a.startsWith("--")) ?? "http://localhost:3100";

const isDefault = profileId === "chungnam" || profileId === "jeonbuk";
const DATA_DIR = isDefault ? "public/data" : `public/profiles/${profileId}/data`;
const OUT = isDefault ? "src/components/sheet/province" : `public/profiles/${profileId}/province`;

/** Rendered wider than it is kept, so the camera stands in front of the region and its left has room for words. */
const SCREEN = { width: 1640, height: 720 };
const CUT = { x: 46, y: 45, width: 1200, height: 630 };

const regions = JSON.parse(await readFile(`${DATA_DIR}/regions.geojson`, "utf8"));
let minLng = Infinity, minLat = Infinity, maxLng = -Infinity, maxLat = -Infinity;
for (const f of regions.features) {
  const [w, s, e, n] = f.properties.bbox;
  minLng = Math.min(minLng, w);
  minLat = Math.min(minLat, s);
  maxLng = Math.max(maxLng, e);
  maxLat = Math.max(maxLat, n);
}
const spanLng = maxLng - minLng;
const spanLat = maxLat - minLat;
const autoZoom = Math.min(12.2, Math.max(7.6, Math.log2(360 / Math.max(spanLng * 1.9, spanLat * 2.2))));
const MIDDLE =
  profileId === "chungnam"
    ? { lngLat: [126.80, 36.52], at: [820, 410], zoom: 8.15, pitch: 45 }
    : { lngLat: [(minLng + maxLng) / 2, (minLat + maxLat) / 2], at: [840, 405], zoom: Number(autoZoom.toFixed(2)), pitch: 45 };
const testCorners = [
  [minLng, minLat],
  [maxLng, minLat],
  [minLng, maxLat],
  [maxLng, maxLat],
];

const browser = await chromium.launch({
  ...(process.env.PW_CHROME_EXEC ? { executablePath: process.env.PW_CHROME_EXEC } : { channel: "chromium" }),
  args: ["--enable-gpu", "--enable-unsafe-webgpu", "--ignore-gpu-blocklist"],
});
const page = await browser.newPage({ viewport: SCREEN, deviceScaleFactor: 2 });
await page.goto(`${url}/?scene=city`);
await page.locator('#school-map[data-world^="web"]').waitFor({ timeout: 60000 });
await page.locator('[data-labels-ready="true"]').waitFor({ state: "attached", timeout: 60000 });
await page.addStyleTag({ content: ".cyber-shell * { visibility: hidden !important } #world-canvas { visibility: visible !important; opacity: 1 !important }" });
await page.waitForTimeout(5000); // the lights come down

const view = await page.evaluate(({ screen, cut, middle, corners }) => {
  const { deck } = window.__jbmap, Viewport = deck.getViewports()[0].constructor;
  const { zoom, pitch } = middle, [longitude, latitude] = middle.lngLat;
  const center = new Viewport({ ...screen, zoom, pitch, longitude, latitude }).panByPosition(middle.lngLat, middle.at);
  deck.setProps({ viewState: { ...center, zoom, pitch, bearing: 0, minZoom: 5 } });

  const viewport = new Viewport({ ...screen, zoom, pitch, ...center });
  const origin = viewport.projectFlat(middle.lngLat), p = viewport.pixelProjectionMatrix;
  // Rows of the matrix from common space, measured from `origin`, to pixels of the cut before dividing by the last one.
  const row = (k) => [p[k], p[4 + k], p[8 + k], p[k] * origin[0] + p[4 + k] * origin[1] + p[12 + k]];
  const [x, y, w] = [row(0), row(1), row(3)];
  const matrix = [x.map((v, i) => v - cut.x * w[i]), y.map((v, i) => v - cut.y * w[i]), w];

  let worst = 0;
  for (const place of corners) {
    const [cx, cy] = viewport.projectFlat(place), point = [cx - origin[0], cy - origin[1], 0, 1];
    const [px, py, pw] = matrix.map((line) => line.reduce((sum, v, i) => sum + v * point[i], 0)), [ex, ey] = viewport.project(place);
    worst = Math.max(worst, Math.hypot(px / pw - (ex - cut.x), py / pw - (ey - cut.y)));
  }
  return { origin, matrix, scale: viewport.scale, worst };
}, { screen: SCREEN, cut: CUT, middle: MIDDLE, corners: testCorners });
if (view.worst > 0.01) throw new Error(`the matrix is ${view.worst} px off`);
await page.waitForTimeout(1500);
const lights = Number(await page.locator("#world-canvas").getAttribute("data-lights"));
const picture = await page.screenshot({ clip: CUT });
await browser.close();

const { referenceDate } = JSON.parse(await readFile(`${DATA_DIR}/schools.json`, "utf8"));
await mkdir(OUT, { recursive: true });
await Promise.all([
  sharp(picture).webp({ quality: 82 }).toFile(`${OUT}/province-2400.webp`),
  sharp(picture).resize(1200).webp({ quality: 82 }).toFile(`${OUT}/province-1200.webp`),
  sharp(picture).resize(1200).jpeg({ quality: 86, mozjpeg: true }).toFile(`${OUT}/province.jpg`),
  writeFile(`${OUT}/view.json`, `${JSON.stringify({
    width: CUT.width, height: CUT.height, referenceDate: referenceDate.stats, lights,
    origin: view.origin, matrix: view.matrix, scale: view.scale, zoom: MIDDLE.zoom,
  }, null, 2)}\n`),
]);
console.log(`[${profileId}] ${lights} lights, survey of ${referenceDate.stats} -> ${OUT}`);
