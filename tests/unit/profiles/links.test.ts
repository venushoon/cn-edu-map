import { describe, expect, it } from "vitest";

import { PROFILES } from "@/lib/profiles";
import { cityMapLinkForRegion, relatedMapLinks } from "@/lib/profiles/links";

const CHUNGNAM_CITY_IDS = [
  "cheonan",
  "gongju",
  "boryeong",
  "asan",
  "seosan",
  "nonsan",
  "gyeryong",
  "dangjin",
  "geumsan",
  "buyeo",
  "seocheon",
  "cheongyang",
  "hongseong",
  "yesan",
  "taean",
];

describe("relatedMapLinks", () => {
  it("lists Chungnam provincial map first followed by all 15 Chungnam city maps in aggregateCode order", () => {
    const links = relatedMapLinks(PROFILES.chungnam);
    expect(links.map((item) => item.id)).toEqual(["chungnam", ...CHUNGNAM_CITY_IDS]);
    expect(links[0]).toMatchObject({
      title: "충남교육지도",
      unitSummary: "15개 시·군",
      url: "https://cn-edu-map.vercel.app",
      current: true,
    });
    expect(links.slice(1).every((item) => item.current === false && item.granularity === "emd")).toBe(true);
  });

  it("marks the active city map as current when called for any city profile", () => {
    for (const id of ["asan", "gongju", "gyeryong", "taean"]) {
      const links = relatedMapLinks(PROFILES[id]);
      expect(links.find((item) => item.id === id)?.current).toBe(true);
      expect(links.find((item) => item.id === "chungnam")?.current).toBe(false);
    }
  });

  it("returns empty list for standalone jeonbuk profile", () => {
    expect(relatedMapLinks(PROFILES.jeonbuk)).toEqual([]);
  });
});

describe("cityMapLinkForRegion", () => {
  it("returns matching city detail map link for every one of the 15 Chungnam regions", () => {
    for (const region of PROFILES.chungnam.regions) {
      const link = cityMapLinkForRegion(region.code, PROFILES.chungnam);
      expect(link).not.toBeNull();
      expect(link?.aggregateCode).toBe(region.code);
      expect(link?.url).toBe(`https://${link!.id}-edu-map.vercel.app`);
    }
    expect(cityMapLinkForRegion("44150", PROFILES.chungnam)).toMatchObject({
      id: "gongju",
      url: "https://gongju-edu-map.vercel.app",
    });
    expect(cityMapLinkForRegion("44825", PROFILES.chungnam)).toMatchObject({
      id: "taean",
      url: "https://taean-edu-map.vercel.app",
    });
    expect(cityMapLinkForRegion("99999", PROFILES.chungnam)).toBeNull();
  });

  it("returns null when already inside a city-level profile", () => {
    expect(cityMapLinkForRegion("34040110", PROFILES.asan)).toBeNull();
    expect(cityMapLinkForRegion("34020110", PROFILES.gongju)).toBeNull();
  });
});
