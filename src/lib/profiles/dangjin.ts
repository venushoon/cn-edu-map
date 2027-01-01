import { createCityProfile } from "./city";

/** 충청남도 당진시 14개 읍·면·동 3D 교육통계 지도 프로필 (KESS 교육기본통계 중심). */
export const dangjinProfile = createCityProfile({
  id: "dangjin",
  name: "당진시",
  shortName: "당진",
  siteUrl: "https://dangjin-edu-map.vercel.app",
  aggregateCode: "44270",
  sggCodes: ["44270"],
  // 서산시(44210)·예산군(44810)·아산시(44200)·평택시(41220)·화성시만세구(41591)
  neighborSggCodes: ["44210", "44810", "44200", "41220", "41591"],
  regions: [
    { code: "34080110", name: "합덕읍" },
    { code: "34080120", name: "송악읍" },
    { code: "34080310", name: "고대면" },
    { code: "34080320", name: "석문면" },
    { code: "34080330", name: "대호지면" },
    { code: "34080340", name: "정미면" },
    { code: "34080350", name: "면천면" },
    { code: "34080360", name: "순성면" },
    { code: "34080370", name: "우강면" },
    { code: "34080380", name: "신평면" },
    { code: "34080390", name: "송산면" },
    { code: "34080510", name: "당진1동" },
    { code: "34080520", name: "당진2동" },
    { code: "34080530", name: "당진3동" },
  ],
  map: {
    referenceLat: 36.9,
    maxBounds: [
      [126.0, 36.4],
      [127.25, 37.4],
    ],
  },
  officialValidation: {
    latest: {
      schools: { elem: 33, mid: 14, high: 8, special: 1 },
      students: { elem: 8991, mid: 5237, high: 4484, special: 161 },
      teachers: { elem: 861, mid: 464, high: 392, special: 52 },
    },
    earlierYears: {
      2022: {
        elem: { schools: 31, classes: 518, students: 10473 },
        mid: { schools: 13, classes: 188, students: 4844 },
        high: { schools: 8, classes: 158, students: 3792 },
        special: { schools: 1, classes: 22, students: 119 },
      },
      2023: {
        elem: { schools: 31, classes: 528, students: 10274 },
        mid: { schools: 13, classes: 194, students: 4966 },
        high: { schools: 8, classes: 161, students: 3928 },
        special: { schools: 1, classes: 26, students: 138 },
      },
      2024: {
        elem: { schools: 32, classes: 540, students: 10005 },
        mid: { schools: 14, classes: 211, students: 5175 },
        high: { schools: 8, classes: 164, students: 4182 },
        special: { schools: 1, classes: 26, students: 146 },
      },
      2025: {
        elem: { schools: 33, classes: 536, students: 9581 },
        mid: { schools: 14, classes: 222, students: 5354 },
        high: { schools: 8, classes: 171, students: 4386 },
        special: { schools: 1, classes: 26, students: 154 },
      },
    },
  },
});
