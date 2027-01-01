import type { RegionProfile } from "./types";
import { EDUCATION_ISSUES, POLICY_SOURCE } from "./chungnam/issues";

/** 충청남도 교육통계 지도 프로필 (KESS 교육기본통계 중심). */
export const chungnamProfile: RegionProfile = {
  id: "chungnam",
  siteUrl: "https://cn-edu-map.vercel.app",
  province: { name: "충청남도", shortName: "충남", aggregateCode: "44000" },
  regions: [
    { code: "44130", name: "천안시" }, { code: "44150", name: "공주시" },
    { code: "44180", name: "보령시" }, { code: "44200", name: "아산시" },
    { code: "44210", name: "서산시" }, { code: "44230", name: "논산시" },
    { code: "44250", name: "계룡시" }, { code: "44270", name: "당진시" },
    { code: "44710", name: "금산군" }, { code: "44760", name: "부여군" },
    { code: "44770", name: "서천군" }, { code: "44790", name: "청양군" },
    { code: "44800", name: "홍성군" }, { code: "44810", name: "예산군" },
    { code: "44825", name: "태안군" },
  ],
  boundary: {
    sidoCode: "44",
    neighborSidoCodes: ["41", "43", "36", "30", "52"],
    sggPrefixOverrides: { "4413": "44130" },
  },
  schoolData: {
    kessSidoNames: ["충남"],
    educationOfficeCodes: ["8140000"],
    addressPrefixes: ["충청남도"],
  },
  files: { manualDir: "data/manual-chungnam" },
  policy: { source: POLICY_SOURCE, issues: EDUCATION_ISSUES },
};
