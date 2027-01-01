import type { EducationIssue } from "../issues/types";
import type { ProfileMapConfig, ProfileOfficialValidation, RegionEntry, RegionProfile } from "./types";

export const KESS_POLICY_SOURCE = {
  name: "한국교육개발원 교육통계서비스(KESS) 교육기본통계 학교별 데이터셋",
  url: "https://kess.kedi.re.kr/contents/dataset",
  referenceDate: "2026-04-01",
};

/** KESS 교육통계연보만으로 계산 가능한 3개 교육문제를 지역명에 맞춰 생성합니다. */
export function createKessEducationIssues(shortName: string, officeName = "충청남도교육청"): EducationIssue[] {
  return [
    {
      id: "school-size",
      title: "학교 규모 차이",
      question: "같은 지역의 학교 규모는 얼마나 다른가?",
      description: "학교급별 학생 분포와 작은학교·큰 학교의 공존을 살펴봅니다.",
      policy: `${shortName} 교육기본통계 학교 규모 현황`,
      policyPage: 1,
      policyTask: "KESS",
      status: "published",
      metrics: ["school-size"],
      nextQuestion: "통학구역과 주거 변화가 학교 규모 차이에 어떤 영향을 주는지 추가 확인이 필요합니다.",
    },
    {
      id: "regional-sustainability",
      title: "지역 변화와 작은학교",
      question: "학생이 줄어드는 지역의 학교는 어떤 상황인가?",
      description: "5개년 학생수 증감률과 소규모학교 비율, 신입생 0명 학교의 분포를 함께 살펴봅니다.",
      policy: `${shortName} 교육기본통계 학생수 변화 및 소규모학교 현황`,
      policyPage: 1,
      policyTask: "KESS",
      status: "published",
      metrics: ["decline-small", "student-change", "small-share", "zero-entrants"],
      nextQuestion: "공동교육과정 운영 여부와 실제 통학시간을 확인하면 작은학교의 교육 기회를 더 살펴볼 수 있습니다.",
    },
    {
      id: "special-education",
      title: "특수교육 현황",
      question: "특수학급과 특수학교는 어디에 분포하는가?",
      description: `일반학교의 특수학급과 특수학교를 구분해 ${shortName}의 특수교육 현황을 살펴봅니다.`,
      policy: `${shortName} 교육기본통계 특수학급 및 특수학교 현황`,
      policyPage: 1,
      policyTask: "KESS",
      status: "published",
      metrics: ["special-classes", "special-students", "special-schools"],
      nextQuestion: "지원인력·치료·통학 자료를 함께 확인해야 지원이 충분한지 판단할 수 있습니다.",
    },
    {
      id: "closed-assets",
      title: "폐교 활용 현황",
      question: "미활용 폐교재산은 어느 지역에 있는가?",
      description: `${officeName} 폐교재산 현황 자료 연동 시 확인할 수 있습니다.`,
      policy: "외부 자료 미수록 (KESS 전용 구성)",
      policyPage: 0,
      policyTask: "planned",
      status: "planned",
      metrics: ["unused-count", "unused-share"],
      nextQuestion: `${officeName} 폐교재산 현황 CSV를 추가하면 활성화됩니다.`,
    },
    {
      id: "basic-learning",
      title: "기초학력 지원",
      question: "지역별 기초학력지원센터는 어디에 있는가?",
      description: "교육지원청 기초학력지원센터 자료 연동 시 확인할 수 있습니다.",
      policy: "외부 자료 미수록 (KESS 전용 구성)",
      policyPage: 0,
      policyTask: "planned",
      status: "planned",
      metrics: ["basic-centers"],
      nextQuestion: "교육지원청 기관 자료를 추가하면 활성화됩니다.",
    },
    {
      id: "reading",
      title: "독서 환경",
      question: "학교와 지역의 독서 자원은 어떻게 분포하는가?",
      description: "교육청 도서관 및 학교별 사서교사 자료 연동 시 확인할 수 있습니다.",
      policy: "외부 자료 미수록 (KESS 전용 구성)",
      policyPage: 0,
      policyTask: "planned",
      status: "planned",
      metrics: ["libraries", "librarian-schools"],
      nextQuestion: "도서관 기관 자료를 추가하면 활성화됩니다.",
    },
    {
      id: "care",
      title: "돌봄",
      question: "학교와 지역의 돌봄 자원은 어디에 있는가?",
      description: "돌봄기관·지역아동센터 자료 연동 시 확인할 수 있습니다.",
      policy: "외부 자료 미수록 (KESS 전용 구성)",
      policyPage: 0,
      policyTask: "planned",
      status: "planned",
      metrics: ["care-pilots", "care-centers"],
      nextQuestion: "돌봄 기관 자료를 추가하면 활성화됩니다.",
    },
    {
      id: "wellbeing",
      title: "마음건강",
      question: "학생이 이용할 수 있는 상담·지원기관은 어디인가?",
      description: "지역 Wee센터 및 전문상담교사 자료 연동 시 확인할 수 있습니다.",
      policy: "외부 자료 미수록 (KESS 전용 구성)",
      policyPage: 0,
      policyTask: "planned",
      status: "planned",
      metrics: ["wee-centers", "counselor-schools"],
      nextQuestion: "Wee센터 기관 자료를 추가하면 활성화됩니다.",
    },
    {
      id: "career",
      title: "진로교육",
      question: "진로진학 상담을 신청할 수 있는 지역은 어디인가?",
      description: "지역별 진로진학 상담 자료 연동 시 확인할 수 있습니다.",
      policy: "외부 자료 미수록 (KESS 전용 구성)",
      policyPage: 0,
      policyTask: "planned",
      status: "planned",
      metrics: ["career-regions"],
      nextQuestion: "진로교육 기관 자료를 추가하면 활성화됩니다.",
    },
    {
      id: "ai-education",
      title: "AI 교육환경",
      question: "AI 중점학교는 어디에 분포하는가?",
      description: `${officeName} AI 중점학교 명단 연동 시 확인할 수 있습니다.`,
      policy: "외부 자료 미수록 (KESS 전용 구성)",
      policyPage: 0,
      policyTask: "planned",
      status: "planned",
      metrics: ["ai-focus-schools"],
      nextQuestion: "AI 중점학교 명단 자료를 추가하면 활성화됩니다.",
    },
  ];
}

export interface CityProfileInput {
  id: string;
  /** Full city/county name, e.g. "아산시", "천안시", "당진시". */
  name: string;
  /** Short name used in titles/labels, e.g. "아산", "천안", "당진". */
  shortName: string;
  /** 5-digit merged sgg aggregate code, e.g. "44200". */
  aggregateCode: string;
  /** 2-digit sido code (default "44" for 충남). */
  sidoCode?: string;
  /** Source 5-digit sgg code(s) in admdongkor (e.g. ["44200"] or ["44131", "44133"]). */
  sggCodes: readonly string[];
  /** Neighbor 5-digit sgg codes for backdrop silhouettes. */
  neighborSggCodes: readonly string[];
  /** 읍·면·동 list (adm_cd + name). */
  regions: readonly RegionEntry[];
  /** KESS 시도명 (default ["충남"]). */
  kessSidoNames?: readonly string[];
  /** KESS 행정구명 (default [name]). */
  kessRegionNames?: readonly string[];
  /** 시도교육청 코드 (default ["8140000"] for 충남교육청). */
  educationOfficeCodes?: readonly string[];
  /** 시도 주소 접두어 (default ["충청남도"]). */
  addressPrefixes?: readonly string[];
  /** Optional site URL. */
  siteUrl?: string;
  /** Optional map scale overrides. */
  map?: Partial<ProfileMapConfig>;
  /** Lineage source (default "chungnam"). */
  lineageSource?: "jeonbuk" | "chungnam";
  /** Optional official validation totals. */
  officialValidation?: ProfileOfficialValidation;
}

const DEFAULT_CITY_MAP: ProfileMapConfig = {
  tileZoom: 12,
  streetFrom: 13.0,
  streetTo: 14.0,
  fineFrom: 11.5,
  regionMaxZoom: 14.8,
  labelViews: [11.2, 10.0],
  referenceLat: 36.8,
  labelMetersPerPx: 60,
  simplifyPercent: 45,
  worldSimplifyPercent: 55,
  minIslandAreaKm2: 0.05,
  worldMinIslandAreaKm2: 0.05,
};

/**
 * Factory for city/county-level (시·군 -> 읍·면·동) profiles that coexist inside this repository
 * under public/profiles/<id>/ without overwriting the default provincial dataset.
 */
export function createCityProfile(input: CityProfileInput): RegionProfile {
  return {
    id: input.id,
    granularity: "emd",
    unitLabel: "읍·면·동",
    siteUrl: input.siteUrl,
    province: {
      name: input.name,
      shortName: input.shortName,
      aggregateCode: input.aggregateCode,
    },
    regions: input.regions,
    boundary: {
      sidoCode: input.sidoCode ?? "44",
      sggCodes: input.sggCodes,
      neighborSidoCodes: [],
      neighborSggCodes: input.neighborSggCodes,
    },
    schoolData: {
      kessSidoNames: input.kessSidoNames ?? ["충남"],
      kessRegionNames: input.kessRegionNames ?? [input.name],
      educationOfficeCodes: input.educationOfficeCodes ?? ["8140000"],
      addressPrefixes: input.addressPrefixes ?? ["충청남도"],
      sggName: input.name,
    },
    files: {
      manualDir: `data/manual-${input.id}`,
      dataDir: `public/profiles/${input.id}/data`,
      worldDir: `public/profiles/${input.id}/world`,
      interimDir: `data/interim-${input.id}`,
      provincePictureDir: `public/profiles/${input.id}/province`,
    },
    map: { ...DEFAULT_CITY_MAP, ...input.map },
    lineageSource: input.lineageSource ?? "chungnam",
    officialValidation: input.officialValidation,
    policy: {
      source: KESS_POLICY_SOURCE,
      issues: createKessEducationIssues(input.shortName),
    },
  };
}
