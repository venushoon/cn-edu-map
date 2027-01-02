import { createCityProfile } from "./city";

/** 충청남도 금산군 10개 읍·면·동 3D 교육통계 지도 프로필 (KESS 교육기본통계 중심). */
export const geumsanProfile = createCityProfile({
  id: "geumsan",
  name: "금산군",
  shortName: "금산",
  siteUrl: "https://geumsan-edu-map.vercel.app",
  aggregateCode: "44710",
  sggCodes: ["44710"],
  // 논산시(44230)·동구(30110)·중구(30140)·서구(30170)·옥천군(43730)·영동군(43740)·완주군(52710)·진안군(52720)·무주군(52730)
  neighborSggCodes: ["44230", "30110", "30140", "30170", "43730", "43740", "52710", "52720", "52730"],
  regions: [
    { code: "34510110", name: "금산읍" },
    { code: "34510310", name: "금성면" },
    { code: "34510320", name: "제원면" },
    { code: "34510330", name: "부리면" },
    { code: "34510340", name: "군북면" },
    { code: "34510350", name: "남일면" },
    { code: "34510360", name: "남이면" },
    { code: "34510370", name: "진산면" },
    { code: "34510380", name: "복수면" },
    { code: "34510390", name: "추부면" },
  ],
  map: {
    referenceLat: 36.13,
    maxBounds: [
      [126.87, 35.58],
      [128.09, 36.67],
    ],
  },
  officialValidation: {
    latest: {
      schools: { elem: 16, mid: 8, high: 4, special: 0 },
      students: { elem: 1252, mid: 933, high: 985, special: 0 },
      teachers: { elem: 231, mid: 144, high: 145, special: 0 },
    },
    earlierYears: {
      2022: {
        elem: { schools: 16, classes: 153, students: 1842 },
        mid: { schools: 8, classes: 58, students: 1138 },
        high: { schools: 4, classes: 55, students: 896 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2023: {
        elem: { schools: 16, classes: 147, students: 1719 },
        mid: { schools: 8, classes: 57, students: 1108 },
        high: { schools: 4, classes: 54, students: 972 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2024: {
        elem: { schools: 16, classes: 145, students: 1556 },
        mid: { schools: 8, classes: 60, students: 1083 },
        high: { schools: 4, classes: 55, students: 996 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2025: {
        elem: { schools: 16, classes: 140, students: 1397 },
        mid: { schools: 8, classes: 59, students: 1025 },
        high: { schools: 4, classes: 54, students: 1011 },
        special: { schools: 0, classes: 0, students: 0 },
      },
    },
  },
});
