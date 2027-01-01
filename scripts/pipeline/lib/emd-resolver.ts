/**
 * Resolves schools to 8-digit administrative 읍·면·동 codes for granularity="emd"
 * profiles (e.g. 아산시, 천안시, 당진시) using:
 *   1. Built regions.geojson (읍·면·동 polygons) + location CSV coordinates (point-in-polygon)
 *   2. Reviewed renames / closed coordinates from the parent provincial lineage
 *   3. Optional manual overrides (special-school-locations.json, school-emd-overrides.json)
 *   4. Explicit 읍/면/동 name match inside the school's KESS address
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import type { FeatureCollection, MultiPolygon, Polygon } from "geojson";

import type { RegionFeature } from "../../../src/lib/geo/geo";
import type { SchoolLevel } from "../../../src/lib/indicators/types";
import { ACTIVE_PROFILE } from "../../../src/lib/profiles";
import { DATA_PUBLIC_DIR } from "../../../src/lib/profiles/paths";
import type { School } from "../../../src/lib/schools/types";
import { LEVEL_MAP, LOCATION_CSV_PREFIX } from "../sources";
import * as chungnamLineage from "../school-lineage-chungnam";
import * as jeonbukLineage from "../school-lineage";
import { parseCsv } from "./csv";
import type { Lineage } from "./history";
import { pointInPolygon } from "./point-in-polygon";
import type { VerifiedSchoolLocation } from "./school-locations";
import { normalizeSchoolName, stripLevelSuffix } from "./schools";

export type RegionsFC = FeatureCollection<Polygon | MultiPolygon, RegionFeature["properties"]>;

export interface EmdSchoolLookupInput {
  name: string;
  level: SchoolLevel;
  branch: boolean;
  address: string;
  year?: number;
}

export function loadBuiltRegions(rootDir: string): RegionsFC {
  const regionsPath = path.join(rootDir, DATA_PUBLIC_DIR, "regions.geojson");
  if (!existsSync(regionsPath)) {
    throw new Error(
      `[emd-resolver] ${path.relative(rootDir, regionsPath)} 가 없습니다 — 먼저 npm run data:regions -- --profile=${ACTIVE_PROFILE.id} 를 실행하세요.`,
    );
  }
  return JSON.parse(readFileSync(regionsPath, "utf8")) as RegionsFC;
}

/** Finds which 읍·면·동 polygon contains (lng, lat), or null if outside all polygons. */
export function resolvePointToEmd(lng: number, lat: number, regions: RegionsFC): string | null {
  if (!Number.isFinite(lng) || !Number.isFinite(lat)) return null;
  for (const feature of regions.features) {
    if (pointInPolygon([lng, lat], feature.geometry)) {
      return feature.properties.code;
    }
  }
  return null;
}

/** Extracts the city/county token right after the sido prefix in a Korean address. */
export function sggNameFromAddress(address: string): string | null {
  const trimmed = address.trim();
  const prefix = ACTIVE_PROFILE.schoolData.addressPrefixes.find((value) => trimmed.startsWith(value));
  if (!prefix) return null;
  const rest = trimmed.slice(prefix.length).trim();
  return rest.split(/\s+/, 1)[0] || null;
}

function findLatestLocationCsv(rootDir: string): string | null {
  const rawDir = path.join(rootDir, "data/raw");
  if (!existsSync(rawDir)) return null;
  const candidates = readdirSync(rawDir)
    .filter((f) => f.startsWith(LOCATION_CSV_PREFIX) && f.endsWith(".csv"))
    .sort();
  return candidates.length > 0 ? path.join(rawDir, candidates[candidates.length - 1]) : null;
}

function parentLineage(): Lineage {
  return (ACTIVE_PROFILE.lineageSource ?? (ACTIVE_PROFILE.id === "chungnam" ? "chungnam" : "jeonbuk")) === "chungnam"
    ? chungnamLineage
    : jeonbukLineage;
}

function keyOf(name: string, level: SchoolLevel, branch: boolean): string {
  return `${name}|${level}|${branch}`;
}

/**
 * Matches an explicit 읍·면·동 name (e.g. "선장면", "배방읍", "온양3동") inside a KESS address.
 * Longest region name is checked first with word/punctuation boundary guards to avoid partial hits.
 */
function emdFromAddressText(address: string): string | null {
  const sorted = [...ACTIVE_PROFILE.regions].sort((a, b) => b.name.length - a.name.length);
  for (const region of sorted) {
    const escaped = region.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(?:^|[\\s(,])${escaped}(?:$|[\\s.),])`);
    if (re.test(address)) return region.code;
  }
  return null;
}

export function createEmdResolver(rootDir: string): (input: EmdSchoolLookupInput) => string {
  const regions = loadBuiltRegions(rootDir);
  const sggName = ACTIVE_PROFILE.schoolData.sggName ?? ACTIVE_PROFILE.province.name;
  const parentAggregate = ACTIVE_PROFILE.province.aggregateCode;

  const byExact = new Map<string, Set<string>>();
  const byStripped = new Map<string, Set<string>>();
  const byId = new Map<string, string>();
  const add = (map: Map<string, Set<string>>, key: string, code: string) => {
    const set = map.get(key) ?? new Set<string>();
    set.add(code);
    map.set(key, set);
  };

  // 1. Index location CSV schools belonging to this city/county by point-in-polygon.
  const csvPath = findLatestLocationCsv(rootDir);
  if (csvPath) {
    const table = parseCsv(readFileSync(csvPath, "utf8"));
    if (table.length > 0) {
      const header = table[0].map((h) => h.trim());
      const col = (label: string) => header.indexOf(label);
      const iSidoCode = col("시도교육청코드");
      const iSidoName = col("시도교육청명");
      const iLevel = col("학교급구분");
      const iId = col("학교ID");
      const iName = col("학교명");
      const iBranch = col("본교분교구분");
      const iRoad = col("소재지도로명주소");
      const iJibun = col("소재지지번주소");
      const iLat = col("위도");
      const iLng = col("경도");

      for (let i = 1; i < table.length; i++) {
        const raw = table[i];
        if (raw.length === 1 && raw[0] === "") continue;
        const sidoCode = raw[iSidoCode] ?? "";
        const sidoName = raw[iSidoName] ?? "";
        const inSido =
          ACTIVE_PROFILE.schoolData.educationOfficeCodes.includes(sidoCode) ||
          ACTIVE_PROFILE.schoolData.kessSidoNames.some((n) => sidoName.includes(n));
        if (!inSido) continue;

        const level = LEVEL_MAP[raw[iLevel] ?? ""];
        if (!level) continue;

        const road = (raw[iRoad] ?? "").trim();
        const jibun = (raw[iJibun] ?? "").trim();
        const addr = road || jibun;
        if (sggNameFromAddress(addr) !== sggName) continue;

        const lat = Number(raw[iLat]);
        const lng = Number(raw[iLng]);
        const emdCode = resolvePointToEmd(lng, lat, regions);
        if (!emdCode) continue;

        const id = raw[iId] ?? "";
        const name = raw[iName] ?? "";
        const branch = (raw[iBranch] ?? "") === "분교";
        const norm = normalizeSchoolName(name);
        byId.set(id, emdCode);
        add(byExact, keyOf(norm, level, branch), emdCode);
        add(byStripped, keyOf(stripLevelSuffix(norm), level, branch), emdCode);
      }
    }
  }

  // 2. Manual aliases ("kessName|regionCode" or "kessName|*" -> location school ID).
  const aliasesPath = path.join(rootDir, ACTIVE_PROFILE.files.manualDir, "school-aliases.json");
  const aliases: Record<string, string> = existsSync(aliasesPath)
    ? (JSON.parse(readFileSync(aliasesPath, "utf8")) as Record<string, string>)
    : {};

  // 3. Verified supplemental special-school locations.
  const specialPath = path.join(rootDir, ACTIVE_PROFILE.files.manualDir, "special-school-locations.json");
  const specialLocations: VerifiedSchoolLocation[] = existsSync(specialPath)
    ? (JSON.parse(readFileSync(specialPath, "utf8")) as VerifiedSchoolLocation[])
    : [];
  const specialByName = new Map<string, string>();
  for (const loc of specialLocations) {
    const emdCode = resolvePointToEmd(loc.lng, loc.lat, regions);
    if (emdCode) specialByName.set(normalizeSchoolName(loc.name), emdCode);
  }

  // 4. Optional manual school -> emd overrides (for coordinate-less urban schools whose legal dong != admin dong).
  const overridesPath = path.join(rootDir, ACTIVE_PROFILE.files.manualDir, "school-emd-overrides.json");
  const overrides: Record<string, string> = existsSync(overridesPath)
    ? (JSON.parse(readFileSync(overridesPath, "utf8")) as Record<string, string>)
    : {};

  // 5. Parent provincial lineage: renames & closed schools within this city/county.
  const lineage = parentLineage();
  const renames = [...lineage.renames]
    .filter((r) => r.regionCode === parentAggregate)
    .sort((a, b) => a.since - b.since);
  const closedByName = new Map<string, string>();
  for (const c of lineage.closed) {
    if (c.regionCode !== parentAggregate) continue;
    const emdCode = resolvePointToEmd(c.lng, c.lat, regions);
    if (emdCode) closedByName.set(`${normalizeSchoolName(c.name)}|${c.level}`, emdCode);
  }

  const latestName = (name: string, level: SchoolLevel, year?: number) =>
    renames.reduce(
      (current, r) => (r.level === level && r.from === current && (year === undefined || year < r.since) ? r.to : current),
      name,
    );

  const uniqueOf = (set?: Set<string>): string | null => (set && set.size === 1 ? [...set][0] : null);

  return ({ name, level, branch, address, year }: EmdSchoolLookupInput): string => {
    const override =
      overrides[`${name}|${level}`] ??
      overrides[name];
    if (override) return override;

    const currentName = latestName(name, level, year);
    for (const candidateName of [currentName, name]) {
      const norm = normalizeSchoolName(candidateName);
      const exactHit = uniqueOf(byExact.get(keyOf(norm, level, branch)));
      if (exactHit) return exactHit;

      const strippedHit = uniqueOf(byStripped.get(keyOf(stripLevelSuffix(norm), level, branch)));
      if (strippedHit) return strippedHit;

      const aliasId = aliases[`${candidateName}|${parentAggregate}`] ?? aliases[`${candidateName}|*`];
      if (aliasId && byId.has(aliasId)) return byId.get(aliasId)!;

      const specialHit = specialByName.get(norm);
      if (specialHit) return specialHit;

      const closedHit = closedByName.get(`${norm}|${level}`);
      if (closedHit) return closedHit;
    }

    const fromAddress = emdFromAddressText(address);
    if (fromAddress) return fromAddress;

    throw new Error(
      `[emd-resolver] ${ACTIVE_PROFILE.province.name} 학교의 읍·면·동 코드를 결정할 수 없습니다: ` +
        `${name} (level=${level}, branch=${branch}, year=${year ?? "?"}, address=${JSON.stringify(address)}). ` +
        `${ACTIVE_PROFILE.files.manualDir}/school-emd-overrides.json 에 수동 매핑을 추가하세요.`,
    );
  };
}

/**
 * Adapts a provincial Lineage (e.g. school-lineage-chungnam.ts) for a granularity="emd"
 * city/county profile by keeping only schools in that city/county and rewriting their
 * 5-digit 시군 regionCode to the corresponding 8-digit 읍·면·동 code.
 */
export function adaptLineageForEmdProfile(
  baseLineage: Lineage,
  schools: readonly School[],
  rootDir: string,
): Lineage {
  const parentAggregate = ACTIVE_PROFILE.province.aggregateCode;
  const regions = loadBuiltRegions(rootDir);
  const schoolIds = new Set(schools.map((s) => s.id));
  const schoolByNameLevel = new Map<string, School>();
  for (const s of schools) {
    schoolByNameLevel.set(`${normalizeSchoolName(s.name)}|${s.level}`, s);
  }

  const renames: Lineage["renames"] = baseLineage.renames
    .filter((r) => r.regionCode === parentAggregate)
    .map((r) => {
      const target = schoolByNameLevel.get(`${normalizeSchoolName(r.to)}|${r.level}`);
      if (!target) {
        throw new Error(
          `[emd-resolver] rename ${r.from} -> ${r.to} (${r.level}) 의 대상 학교를 schools.json에서 찾을 수 없습니다.`,
        );
      }
      return { ...r, regionCode: target.regionCode };
    });

  const closed: Lineage["closed"] = baseLineage.closed
    .filter((c) => c.regionCode === parentAggregate)
    .map((c) => {
      const emdCode = resolvePointToEmd(c.lng, c.lat, regions);
      if (!emdCode) {
        throw new Error(
          `[emd-resolver] closed school ${c.name} (${c.lng}, ${c.lat}) 가 ${ACTIVE_PROFILE.province.name} 읍·면·동 경계 밖입니다.`,
        );
      }
      return { ...c, regionCode: emdCode };
    });

  return {
    renames,
    closed,
    opened: baseLineage.opened.filter((o) => schoolIds.has(o.schoolId)),
    newCodes: baseLineage.newCodes.filter((c) => schoolIds.has(c.schoolId)),
    sameSite: baseLineage.sameSite.filter((id) => schoolIds.has(id)),
    formerSites: baseLineage.formerSites.filter((site) => schoolIds.has(site.schoolId)),
  };
}
