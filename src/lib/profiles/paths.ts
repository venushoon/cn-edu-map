import { ACTIVE_PROFILE } from "./index";

function toPublicUrlPrefix(dir: string): string {
  const normalized = dir.replace(/^\/+|\/+$/g, "");
  if (!normalized.startsWith("public/")) {
    throw new Error(`Expected public directory path starting with "public/", got: ${dir}`);
  }
  return `/${normalized.slice("public/".length)}`;
}

export const IS_EMD_PROFILE = ACTIVE_PROFILE.granularity === "emd";

/** Display label with middle dot (e.g. "시·군" or "읍·면·동"). */
export const UNIT_LABEL = ACTIVE_PROFILE.unitLabel ?? (IS_EMD_PROFILE ? "읍·면·동" : "시·군");

/** Plain label without middle dot (e.g. "시군" or "읍면동"). */
export const UNIT_LABEL_PLAIN = UNIT_LABEL.replace(/·/g, "");

/** Repo-relative directories for built data, world assets, interim files, and province picture. */
export const DATA_PUBLIC_DIR = ACTIVE_PROFILE.files.dataDir ?? "public/data";
export const WORLD_PUBLIC_DIR = ACTIVE_PROFILE.files.worldDir ?? "public/world";
export const INTERIM_DIR_REL = ACTIVE_PROFILE.files.interimDir ?? "data/interim";
export const PROVINCE_PICTURE_DIR = ACTIVE_PROFILE.files.provincePictureDir ?? "src/components/sheet/province";

/** Browser URL prefixes served from public/. */
export const DATA_URL_PREFIX = toPublicUrlPrefix(DATA_PUBLIC_DIR);
export const WORLD_URL_PREFIX = toPublicUrlPrefix(WORLD_PUBLIC_DIR);

/** Non-null when the profile stores its static sheet picture under public/. */
export const PROVINCE_PICTURE_URL_PREFIX = PROVINCE_PICTURE_DIR.startsWith("public/")
  ? toPublicUrlPrefix(PROVINCE_PICTURE_DIR)
  : null;
