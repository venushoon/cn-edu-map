import { ACTIVE_PROFILE, PROFILES, type RegionProfile } from "./index";

export interface RelatedMapLink {
  id: string;
  title: string;
  name: string;
  shortName: string;
  granularity: "sgg" | "emd";
  unitSummary: string;
  aggregateCode: string;
  url: string;
  current: boolean;
}

function toLink(profile: RegionProfile, activeId: string): RelatedMapLink {
  const granularity = profile.granularity ?? "sgg";
  const unit = profile.unitLabel ?? (granularity === "emd" ? "읍·면·동" : "시·군");
  return {
    id: profile.id,
    title: `${profile.province.shortName}교육지도`,
    name: profile.province.name,
    shortName: profile.province.shortName,
    granularity,
    unitSummary: `${profile.regions.length}개 ${unit}`,
    aggregateCode: profile.province.aggregateCode,
    url: profile.siteUrl!,
    current: profile.id === activeId,
  };
}

/**
 * Published maps that belong to the same province (`sidoCode`) as `active`.
 * Provincial maps appear first, followed by city/county (`emd`) maps ordered by
 * their official 5-digit `aggregateCode`. Returns an empty list when fewer than
 * two published maps share the province (e.g. standalone `jeonbuk`).
 */
export function relatedMapLinks(active: RegionProfile = ACTIVE_PROFILE): RelatedMapLink[] {
  const matches = Object.values(PROFILES)
    .filter((profile) => profile.boundary.sidoCode === active.boundary.sidoCode && Boolean(profile.siteUrl))
    .map((profile) => toLink(profile, active.id));

  if (matches.length < 2) return [];

  return matches.sort((a, b) => {
    if (a.granularity !== b.granularity) return a.granularity === "sgg" ? -1 : 1;
    return a.aggregateCode.localeCompare(b.aggregateCode);
  });
}

/**
 * When viewing a provincial map (`sgg`), returns the published city/county
 * detail map (`emd`) for `regionCode`, if one exists.
 */
export function cityMapLinkForRegion(
  regionCode: string,
  active: RegionProfile = ACTIVE_PROFILE,
): RelatedMapLink | null {
  if ((active.granularity ?? "sgg") !== "sgg") return null;
  return (
    relatedMapLinks(active).find(
      (link) => link.granularity === "emd" && link.aggregateCode === regionCode,
    ) ?? null
  );
}
