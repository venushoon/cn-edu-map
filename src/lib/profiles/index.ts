import { asanProfile } from "./asan";
import { boryeongProfile } from "./boryeong";
import { buyeoProfile } from "./buyeo";
import { cheonanProfile } from "./cheonan";
import { cheongyangProfile } from "./cheongyang";
import { chungnamProfile } from "./chungnam";
import { dangjinProfile } from "./dangjin";
import { geumsanProfile } from "./geumsan";
import { gongjuProfile } from "./gongju";
import { gyeryongProfile } from "./gyeryong";
import { hongseongProfile } from "./hongseong";
import { jeonbukProfile } from "./jeonbuk";
import { nonsanProfile } from "./nonsan";
import { seocheonProfile } from "./seocheon";
import { seosanProfile } from "./seosan";
import { taeanProfile } from "./taean";
import { yesanProfile } from "./yesan";
import type { RegionProfile } from "./types";

export const PROFILES: Readonly<Record<string, RegionProfile>> = {
  chungnam: chungnamProfile,
  cheonan: cheonanProfile,
  gongju: gongjuProfile,
  boryeong: boryeongProfile,
  asan: asanProfile,
  seosan: seosanProfile,
  nonsan: nonsanProfile,
  gyeryong: gyeryongProfile,
  dangjin: dangjinProfile,
  geumsan: geumsanProfile,
  buyeo: buyeoProfile,
  seocheon: seocheonProfile,
  cheongyang: cheongyangProfile,
  hongseong: hongseongProfile,
  yesan: yesanProfile,
  taean: taeanProfile,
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
