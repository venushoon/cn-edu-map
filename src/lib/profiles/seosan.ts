import { createCityProfile } from "./city";

/** 충청남도 서산시 15개 읍·면·동 3D 교육통계 지도 프로필 (KESS 교육기본통계 중심). */
export const seosanProfile = createCityProfile({
  id: "seosan",
  name: "서산시",
  shortName: "서산",
  siteUrl: "https://seosan-edu-map.vercel.app",
  aggregateCode: "44210",
  sggCodes: ["44210"],
  // 당진시(44270)·예산군(44810)·홍성군(44800)·태안군(44825)
  neighborSggCodes: ["44270", "44810", "44800", "44825"],
  regions: [
    { code: "34050110", name: "대산읍" },
    { code: "34050310", name: "인지면" },
    { code: "34050320", name: "부석면" },
    { code: "34050330", name: "팔봉면" },
    { code: "34050340", name: "지곡면" },
    { code: "34050350", name: "성연면" },
    { code: "34050360", name: "음암면" },
    { code: "34050370", name: "운산면" },
    { code: "34050380", name: "해미면" },
    { code: "34050390", name: "고북면" },
    { code: "34050510", name: "부춘동" },
    { code: "34050520", name: "동문1동" },
    { code: "34050530", name: "동문2동" },
    { code: "34050540", name: "수석동" },
    { code: "34050550", name: "석남동" },
  ],
  map: {
    referenceLat: 36.81,
    maxBounds: [
      [125.87, 36.2],
      [127.1, 37.43],
    ],
  },
  officialValidation: {
    latest: {
      schools: { elem: 29, mid: 16, high: 8, special: 1 },
      students: { elem: 8164, mid: 4933, high: 4521, special: 190 },
      teachers: { elem: 748, mid: 477, high: 422, special: 62 },
    },
    earlierYears: {
      2022: {
        elem: { schools: 29, classes: 509, students: 10408 },
        mid: { schools: 16, classes: 202, students: 5145 },
        high: { schools: 8, classes: 169, students: 4029 },
        special: { schools: 1, classes: 29, students: 144 },
      },
      2023: {
        elem: { schools: 29, classes: 516, students: 10091 },
        mid: { schools: 16, classes: 208, students: 5109 },
        high: { schools: 8, classes: 174, students: 4212 },
        special: { schools: 1, classes: 29, students: 144 },
      },
      2024: {
        elem: { schools: 29, classes: 509, students: 9616 },
        mid: { schools: 16, classes: 211, students: 5066 },
        high: { schools: 8, classes: 179, students: 4489 },
        special: { schools: 1, classes: 32, students: 155 },
      },
      2025: {
        elem: { schools: 29, classes: 488, students: 8824 },
        mid: { schools: 16, classes: 214, students: 5150 },
        high: { schools: 8, classes: 182, students: 4599 },
        special: { schools: 1, classes: 35, students: 186 },
      },
    },
  },
});
