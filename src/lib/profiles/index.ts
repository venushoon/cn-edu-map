import { asanProfile } from "./asan";
import { cheonanProfile } from "./cheonan";
import { chungnamProfile } from "./chungnam";
import { dangjinProfile } from "./dangjin";
import { jeonbukProfile } from "./jeonbuk";
import type { RegionProfile } from "./types";

export const PROFILES: Readonly<Record<string, RegionProfile>> = {
  chungnam: chungnamProfile,
  asan: asanProfile,
  cheonan: cheonanProfile,
  dangjin: dangjinProfile,
  jeonbuk: jeonbukProfile,
};

function requestedProfileId(): string {
  const arg = typeof process !== "undefined"
    ? process.argv.find((value) => value.startsWith("--profile="))?.slice("--profile=".length)
    : undefined;
  return arg || process.env.NEXT_PUBLIC_EDU_MAP_PROFILE || process.env.EDU_MAP_PROFILE || "chungnam";
}

export const ACTIVE_PROFILE_ID = requestedProfileId();
export const ACTIVE_PROFILE = PROFILES[ACTIVE_PROFILE_ID];

if (!ACTIVE_PROFILE) {
  throw new Error(`Unknown region profile ${JSON.stringify(ACTIVE_PROFILE_ID)}. Available: ${Object.keys(PROFILES).join(", ")}`);
}

export type { RegionEntry, RegionProfile } from "./types";
