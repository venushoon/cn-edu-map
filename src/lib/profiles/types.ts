import type { EducationIssue } from "../issues/types";
import type { SchoolLevel } from "../indicators/types";

export type RegionEntry = { code: string; name: string };

export interface OfficialYearTotals {
  schools: number;
  classes: number;
  students: number;
}

export interface ProfileOfficialValidation {
  latest: {
    schools: Record<SchoolLevel, number>;
    students: Record<SchoolLevel, number>;
    teachers: Record<SchoolLevel, number>;
  };
  earlierYears: Record<number, Record<SchoolLevel, OfficialYearTotals>>;
}

export interface ProfileMapConfig {
  /** Terrain tile zoom used by build-world (default 10 for provinces, 12 for cities/counties). */
  tileZoom?: number;
  /** Zoom range where the 3D terrain fades to the street map (default 10.8..11.8). */
  streetFrom?: number;
  streetTo?: number;
  /** Zoom where the finer relief texture loads (default 9.5). */
  fineFrom?: number;
  /** Maximum zoom when flying to a single selected region (default 12). */
  regionMaxZoom?: number;
  /** Panning clamp [[minLng, minLat], [maxLng, maxLat]]. */
  maxBounds?: [[number, number], [number, number]];
  /** Label placement reference zooms [desktop, mobile] (default [8.8, 7.6]). */
  labelViews?: readonly [number, number];
  /** Reference latitude for label-offsets.json conversion (default 36.5). */
  referenceLat?: number;
  /** Ground metres per screen pixel for label-offsets.json (default 250). */
  labelMetersPerPx?: number;
  /** Mapshaper simplify percentage for regions.geojson (default 5). */
  simplifyPercent?: number;
  /** Mapshaper simplify percentage for world.json (default 22). */
  worldSimplifyPercent?: number;
  /** Minimum detached island area in km² for regions.geojson (default 1). */
  minIslandAreaKm2?: number;
  /** Minimum detached island area in km² for world.json (default 0.6). */
  worldMinIslandAreaKm2?: number;
}

/**
 * Everything that changes when this map is reused for a different province or city/county.
 * The application and pipeline consume this object rather than administrative names or codes
 * embedded in their own modules.
 */
export interface RegionProfile {
  id: string;
  /** "sgg" (default, 시·도 -> 시·군·구) or "emd" (시·군 -> 읍·면·동). */
  granularity?: "sgg" | "emd";
  /** Display unit label, e.g. "시·군" (default for sgg) or "읍·면·동" (default for emd). */
  unitLabel?: string;
  /** Default production site URL when NEXT_PUBLIC_SITE_URL is unset. */
  siteUrl?: string;
  province: { name: string; shortName: string; aggregateCode: string };
  regions: readonly RegionEntry[];
  boundary: {
    sidoCode: string;
    /** Target 5-digit sgg code(s) for granularity="emd" profiles (e.g. ["44200"] for 아산시, ["44131", "44133"] for 천안시). */
    sggCodes?: readonly string[];
    neighborSidoCodes: readonly string[];
    /** Neighbor 5-digit sgg code(s) dissolved into backdrop silhouettes for granularity="emd" profiles. */
    neighborSggCodes?: readonly string[];
    /** Source sgg codes that should be presented as one map region. */
    sggCodeOverrides?: Readonly<Record<string, string>>;
    sggPrefixOverrides?: Readonly<Record<string, string>>;
  };
  schoolData: {
    kessSidoNames: readonly string[];
    /** KESS `행정구` filter for granularity="emd" profiles (e.g. ["아산시"]). */
    kessRegionNames?: readonly string[];
    educationOfficeCodes: readonly string[];
    addressPrefixes: readonly string[];
    /** City/county name right after addressPrefixes in location CSV (e.g. "아산시") for granularity="emd" profiles. */
    sggName?: string;
  };
  files: {
    manualDir: string;
    closedSchoolsCsvPrefix?: string;
    /** Relative to repo root; defaults to "public/data". Set to "public/profiles/<id>/data" to coexist with default profile. */
    dataDir?: string;
    /** Relative to repo root; defaults to "public/world". Set to "public/profiles/<id>/world" to coexist with default profile. */
    worldDir?: string;
    /** Relative to repo root; defaults to "data/interim". Set to "data/interim-<id>" to coexist with default profile. */
    interimDir?: string;
    /** Relative to repo root; defaults to "src/components/sheet/province". */
    provincePictureDir?: string;
  };
  /** Optional map scale/zoom tuning (especially for city/county granularity="emd" profiles). */
  map?: ProfileMapConfig;
  /** Lineage table to reuse in build-history ("chungnam" reuses school-lineage-chungnam.ts). */
  lineageSource?: "jeonbuk" | "chungnam";
  /** Optional profile-specific official validation totals used by validate.ts. */
  officialValidation?: ProfileOfficialValidation;
  policy: { source: { name: string; url: string; referenceDate: string }; issues: EducationIssue[] };
}
