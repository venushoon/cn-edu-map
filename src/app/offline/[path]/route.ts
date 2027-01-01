import { createSerwistRoute } from "@serwist/turbopack";

import { CODE, checkCode } from "@/lib/offline/files";
import { FORGET } from "@/lib/offline/forget";
import { DATA_PUBLIC_DIR, WORLD_PUBLIC_DIR } from "@/lib/profiles/paths";

/** The service worker, with the list of the files that make up one whole copy of the app. Made once, by the build. */
const keep = () => createSerwistRoute({
  swSrc: "src/lib/offline/worker.ts",
  useNativeEsbuild: true,
  esbuildOptions: { sourcemap: false },
  globPatterns: [CODE, `${DATA_PUBLIC_DIR}/**/*`, `${WORLD_PUBLIC_DIR}/**/*`],
  // Every device would download it for a sharper look at the hills. The map does without it.
  globIgnores: [`${WORLD_PUBLIC_DIR}/relief-fine.avif`],
  // The development server has no finished files.
  manifestTransforms: process.env.NODE_ENV === "production" ? [checkCode] : [],
  // The page depends on the settings of the build too, so every build has its own.
  additionalPrecacheEntries: [{ url: "/", revision: crypto.randomUUID() }],
});

/** Makes no list of files, so that a build which fails over one can still be switched off. */
const forget = () => ({
  dynamic: "force-static" as const,
  dynamicParams: false as const,
  revalidate: false as const,
  generateStaticParams: async () => [{ path: "sw.js" }],
  GET: async () => new Response(FORGET, { headers: { "Content-Type": "application/javascript; charset=UTF-8", "Service-Worker-Allowed": "/" } }),
});

export const { dynamic, dynamicParams, revalidate, generateStaticParams, GET } = process.env.NEXT_PUBLIC_OFFLINE === "off" ? forget() : keep();
