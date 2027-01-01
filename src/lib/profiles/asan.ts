import { createCityProfile } from "./city";

/** 충청남도 아산시 17개 읍·면·동 3D 교육통계 지도 프로필 (KESS 교육기본통계 중심). */
export const asanProfile = createCityProfile({
  id: "asan",
  name: "아산시",
  shortName: "아산",
  siteUrl: "https://asan-edu-map.vercel.app",
  aggregateCode: "44200",
  sggCodes: ["44200"],
  // 천안시동남구(44131)·천안시서북구(44133)·공주시(44150)·당진시(44270)·예산군(44810)·평택시(41220)
  neighborSggCodes: ["44131", "44133", "44150", "44270", "44810", "41220"],
  regions: [
    { code: "34040110", name: "염치읍" },
    { code: "34040120", name: "배방읍" },
    { code: "34040310", name: "송악면" },
    { code: "34040330", name: "탕정면" },
    { code: "34040340", name: "음봉면" },
    { code: "34040350", name: "둔포면" },
    { code: "34040360", name: "영인면" },
    { code: "34040370", name: "인주면" },
    { code: "34040380", name: "선장면" },
    { code: "34040390", name: "도고면" },
    { code: "34040400", name: "신창면" },
    { code: "34040510", name: "온양1동" },
    { code: "34040520", name: "온양2동" },
    { code: "34040530", name: "온양3동" },
    { code: "34040540", name: "온양4동" },
    { code: "34040550", name: "온양5동" },
    { code: "34040560", name: "온양6동" },
  ],
  map: {
    referenceLat: 36.79,
    maxBounds: [
      [126.4, 36.35],
      [127.55, 37.25],
    ],
  },
  officialValidation: {
    latest: {
      schools: { elem: 53, mid: 23, high: 12, special: 1 },
      students: { elem: 22988, mid: 13267, high: 11521, special: 229 },
      teachers: { elem: 1939, mid: 1115, high: 926, special: 73 },
    },
    earlierYears: {
      2022: {
        elem: { schools: 47, classes: 1105, students: 23432 },
        mid: { schools: 20, classes: 417, students: 11204 },
        high: { schools: 10, classes: 322, students: 9127 },
        special: { schools: 1, classes: 35, students: 189 },
      },
      2023: {
        elem: { schools: 48, classes: 1133, students: 23740 },
        mid: { schools: 20, classes: 448, students: 11685 },
        high: { schools: 11, classes: 344, students: 9848 },
        special: { schools: 1, classes: 38, students: 201 },
      },
      2024: {
        elem: { schools: 50, classes: 1180, students: 23933 },
        mid: { schools: 20, classes: 470, students: 12243 },
        high: { schools: 11, classes: 368, students: 10690 },
        special: { schools: 1, classes: 36, students: 204 },
      },
      2025: {
        elem: { schools: 51, classes: 1178, students: 23241 },
        mid: { schools: 23, classes: 516, students: 13181 },
        high: { schools: 12, classes: 384, students: 11179 },
        special: { schools: 1, classes: 38, students: 229 },
      },
    },
  },
});
