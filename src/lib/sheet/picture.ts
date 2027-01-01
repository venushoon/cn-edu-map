/** Where a place is on the picture of the region. scripts/build-province-picture.mjs takes the picture and notes the camera. */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import { pillarPixels } from "../../components/world/scale";
import { toCommon } from "../geo/mercator";
import { PROVINCE_PICTURE_DIR } from "../profiles/paths";
import { BORDERS, MANIFEST } from "./data";

interface PictureView {
  width: number;
  height: number;
  referenceDate: string;
  lights: number;
  origin: number[];
  matrix: number[][];
  scale: number;
  zoom: number;
}

const DEFAULT_VIEW_PATH = path.join(/*turbopackIgnore: true*/ process.cwd(), "src/components/sheet/province/view.json");
const PROFILE_VIEW_PATH = path.join(/*turbopackIgnore: true*/ process.cwd(), PROVINCE_PICTURE_DIR, "view.json");
const viewPath = existsSync(PROFILE_VIEW_PATH) ? PROFILE_VIEW_PATH : DEFAULT_VIEW_PATH;
const view = JSON.parse(readFileSync(viewPath, "utf8")) as PictureView;

const { width, height, referenceDate, lights, origin, matrix, scale, zoom } = view;
export const PICTURE = { width, height, referenceDate, lights };
export const HAS_PROFILE_PICTURE = existsSync(PROFILE_VIEW_PATH);

/** Height of the tallest light there has been, as on the map. */
const FULL_HEIGHT = pillarPixels(zoom) / scale, MOST = MANIFEST.indicators.students_total.schoolMax!;

function onPicture(x: number, y: number, z: number): [number, number] {
  const [px, py, w] = matrix.map((row) => row[0] * (x - origin[0]) + row[1] * (y - origin[1]) + row[2] * z + row[3]);
  return [px / w, py / w];
}

/** The foot of a school and the top of its light, in pixels of the picture. */
export function pictureSpot([lng, lat]: [number, number], students = 0) {
  const [cx, cy] = toCommon(lng, lat);
  const [x, y] = onPicture(cx, cy, 0), [topX, topY] = onPicture(cx, cy, (FULL_HEIGHT * students) / MOST);
  return { x, y, top: { x: topX, y: topY } };
}

/** Where the name of a region stands clear of the lights. */
export function pictureLabel(code: string): { x: number; y: number } {
  const [lng, lat] = BORDERS.labels[code];
  return pictureSpot([lng, lat]);
}

/** The border of a region, one ring after the other: islands, and holes where another region lies inside. */
export function pictureOutline(code: string): [number, number][][] {
  const top = BORDERS.tops.find((one) => one.code === code);
  if (!top) return [];
  return top.rings.map((end, i) => {
    const start = i ? top.rings[i - 1] : 0;
    return Array.from({ length: end - start }, (_, k) => {
      const at = (start + k) * 2;
      return onPicture(BORDERS.origin[0] + top.v[at] * BORDERS.scale, BORDERS.origin[1] + top.v[at + 1] * BORDERS.scale, 0);
    });
  });
}

/** Without the islands that lie behind the words of a preview. */
export const clearOfWords = (rings: [number, number][][]) => rings.filter((ring) => ring.some(([x, y]) => x > 440 || y > 300));
