import { createCityProfile } from "./city";

/** 충청남도 홍성군 11개 읍·면·동 3D 교육통계 지도 프로필 (KESS 교육기본통계 중심). */
export const hongseongProfile = createCityProfile({
  id: "hongseong",
  name: "홍성군",
  shortName: "홍성",
  siteUrl: "https://hongseong-edu-map.vercel.app",
  aggregateCode: "44800",
  sggCodes: ["44800"],
  // 보령시(44180)·서산시(44210)·청양군(44790)·예산군(44810)·태안군(44825)
  neighborSggCodes: ["44180", "44210", "44790", "44810", "44825"],
  regions: [
    { code: "34560110", name: "홍성읍" },
    { code: "34560120", name: "광천읍" },
    { code: "34560130", name: "홍북읍" },
    { code: "34560320", name: "금마면" },
    { code: "34560330", name: "홍동면" },
    { code: "34560340", name: "장곡면" },
    { code: "34560350", name: "은하면" },
    { code: "34560360", name: "결성면" },
    { code: "34560370", name: "서부면" },
    { code: "34560380", name: "갈산면" },
    { code: "34560390", name: "구항면" },
  ],
  map: {
    referenceLat: 36.57,
    maxBounds: [
      [125.99, 36.06],
      [127.22, 37.07],
    ],
  },
  officialValidation: {
    latest: {
      schools: { elem: 21, mid: 11, high: 8, special: 0 },
      students: { elem: 4815, mid: 2701, high: 2439, special: 0 },
      teachers: { elem: 464, mid: 299, high: 305, special: 0 },
    },
    earlierYears: {
      2022: {
        elem: { schools: 21, classes: 289, students: 5316 },
        mid: { schools: 10, classes: 109, students: 2645 },
        high: { schools: 8, classes: 121, students: 2557 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2023: {
        elem: { schools: 21, classes: 285, students: 5134 },
        mid: { schools: 10, classes: 109, students: 2531 },
        high: { schools: 8, classes: 121, students: 2516 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2024: {
        elem: { schools: 21, classes: 292, students: 5054 },
        mid: { schools: 10, classes: 109, students: 2408 },
        high: { schools: 8, classes: 121, students: 2535 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2025: {
        elem: { schools: 21, classes: 295, students: 4918 },
        mid: { schools: 11, classes: 120, students: 2639 },
        high: { schools: 8, classes: 121, students: 2521 },
        special: { schools: 0, classes: 0, students: 0 },
      },
    },
  },
});
