import { describe, expect, it } from "vitest";

import { PROFILES } from "@/lib/profiles";
import { cityMapLinkForRegion, relatedMapLinks } from "@/lib/profiles/links";

describe("relatedMapLinks", () => {
  it("lists Chungnam provincial map first followed by Chungnam city maps in aggregateCode order", () => {
    const links = relatedMapLinks(PROFILES.chungnam);
    expect(links.map((item) => item.id)).toEqual(["chungnam", "cheonan", "asan", "dangjin"]);
    expect(links[0]).toMatchObject({
      title: "충남교육지도",
      unitSummary: "15개 시·군",
      url: "https://cn-edu-map.vercel.app",
      current: true,
    });
    expect(links.slice(1).every((item) => item.current === false && item.granularity === "emd")).toBe(true);
  });

  it("marks the active city map as current when called for asan", () => {
    const links = relatedMapLinks(PROFILES.asan);
    expect(links.find((item) => item.id === "asan")?.current).toBe(true);
    expect(links.find((item) => item.id === "chungnam")?.current).toBe(false);
  });

  it("returns empty list for standalone jeonbuk profile", () => {
    expect(relatedMapLinks(PROFILES.jeonbuk)).toEqual([]);
  });
});

describe("cityMapLinkForRegion", () => {
  it("returns matching city detail map link when viewing Chungnam provincial map", () => {
    expect(cityMapLinkForRegion("44200", PROFILES.chungnam)).toMatchObject({
      id: "asan",
      url: "https://asan-edu-map.vercel.app",
    });
    expect(cityMapLinkForRegion("44130", PROFILES.chungnam)).toMatchObject({
      id: "cheonan",
      url: "https://cheonan-edu-map.vercel.app",
    });
    expect(cityMapLinkForRegion("44270", PROFILES.chungnam)).toMatchObject({
      id: "dangjin",
      url: "https://dangjin-edu-map.vercel.app",
    });
    expect(cityMapLinkForRegion("44150", PROFILES.chungnam)).toBeNull();
  });

  it("returns null when already inside a city-level profile", () => {
    expect(cityMapLinkForRegion("34040110", PROFILES.asan)).toBeNull();
  });
});
