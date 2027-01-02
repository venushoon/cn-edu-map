import { createCityProfile } from "./city";

/** 충청남도 논산시 15개 읍·면·동 3D 교육통계 지도 프로필 (KESS 교육기본통계 중심). */
export const nonsanProfile = createCityProfile({
  id: "nonsan",
  name: "논산시",
  shortName: "논산",
  siteUrl: "https://nonsan-edu-map.vercel.app",
  aggregateCode: "44230",
  sggCodes: ["44230"],
  // 공주시(44150)·계룡시(44250)·금산군(44710)·부여군(44760)·서구(30170)·익산시(52140)·완주군(52710)
  neighborSggCodes: ["44150", "44250", "44710", "44760", "30170", "52140", "52710"],
  regions: [
    { code: "34060110", name: "강경읍" },
    { code: "34060120", name: "연무읍" },
    { code: "34060310", name: "성동면" },
    { code: "34060320", name: "광석면" },
    { code: "34060330", name: "노성면" },
    { code: "34060340", name: "상월면" },
    { code: "34060350", name: "부적면" },
    { code: "34060360", name: "연산면" },
    { code: "34060370", name: "벌곡면" },
    { code: "34060380", name: "양촌면" },
    { code: "34060390", name: "가야곡면" },
    { code: "34060400", name: "은진면" },
    { code: "34060410", name: "채운면" },
    { code: "34060510", name: "취암동" },
    { code: "34060520", name: "부창동" },
  ],
  map: {
    referenceLat: 36.2,
    maxBounds: [
      [126.53, 35.66],
      [127.78, 36.74],
    ],
  },
  officialValidation: {
    latest: {
      schools: { elem: 31, mid: 14, high: 13, special: 1 },
      students: { elem: 4059, mid: 2410, high: 3414, special: 179 },
      teachers: { elem: 507, mid: 305, high: 512, special: 65 },
    },
    earlierYears: {
      2022: {
        elem: { schools: 31, classes: 324, students: 5124 },
        mid: { schools: 14, classes: 122, students: 2762 },
        high: { schools: 13, classes: 205, students: 3790 },
        special: { schools: 1, classes: 26, students: 133 },
      },
      2023: {
        elem: { schools: 31, classes: 324, students: 4880 },
        mid: { schools: 14, classes: 122, students: 2586 },
        high: { schools: 13, classes: 206, students: 3690 },
        special: { schools: 1, classes: 30, students: 133 },
      },
      2024: {
        elem: { schools: 31, classes: 317, students: 4666 },
        mid: { schools: 14, classes: 124, students: 2498 },
        high: { schools: 13, classes: 207, students: 3646 },
        special: { schools: 1, classes: 31, students: 145 },
      },
      2025: {
        elem: { schools: 31, classes: 304, students: 4280 },
        mid: { schools: 14, classes: 124, students: 2501 },
        high: { schools: 13, classes: 201, students: 3557 },
        special: { schools: 1, classes: 32, students: 166 },
      },
    },
  },
});
