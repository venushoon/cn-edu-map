import { createCityProfile } from "./city";

/** 충청남도 청양군 10개 읍·면·동 3D 교육통계 지도 프로필 (KESS 교육기본통계 중심). */
export const cheongyangProfile = createCityProfile({
  id: "cheongyang",
  name: "청양군",
  shortName: "청양",
  siteUrl: "https://cheongyang-edu-map.vercel.app",
  aggregateCode: "44790",
  sggCodes: ["44790"],
  // 공주시(44150)·보령시(44180)·부여군(44760)·홍성군(44800)·예산군(44810)
  neighborSggCodes: ["44150", "44180", "44760", "44800", "44810"],
  regions: [
    { code: "34550110", name: "청양읍" },
    { code: "34550310", name: "운곡면" },
    { code: "34550320", name: "대치면" },
    { code: "34550330", name: "정산면" },
    { code: "34550340", name: "목면" },
    { code: "34550350", name: "청남면" },
    { code: "34550360", name: "장평면" },
    { code: "34550370", name: "남양면" },
    { code: "34550380", name: "화성면" },
    { code: "34550390", name: "비봉면" },
  ],
  map: {
    referenceLat: 36.44,
    maxBounds: [
      [126.22, 35.92],
      [127.48, 36.97],
    ],
  },
  officialValidation: {
    latest: {
      schools: { elem: 11, mid: 4, high: 2, special: 0 },
      students: { elem: 581, mid: 475, high: 568, special: 0 },
      teachers: { elem: 142, mid: 73, high: 83, special: 0 },
    },
    earlierYears: {
      2022: {
        elem: { schools: 12, classes: 89, students: 886 },
        mid: { schools: 5, classes: 31, students: 488 },
        high: { schools: 2, classes: 33, students: 581 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2023: {
        elem: { schools: 12, classes: 86, students: 814 },
        mid: { schools: 5, classes: 31, students: 500 },
        high: { schools: 2, classes: 32, students: 562 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2024: {
        elem: { schools: 12, classes: 84, students: 740 },
        mid: { schools: 5, classes: 30, students: 491 },
        high: { schools: 2, classes: 33, students: 569 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2025: {
        elem: { schools: 11, classes: 79, students: 659 },
        mid: { schools: 4, classes: 26, students: 481 },
        high: { schools: 2, classes: 33, students: 568 },
        special: { schools: 0, classes: 0, students: 0 },
      },
    },
  },
});
