import { createCityProfile } from "./city";

/** 충청남도 예산군 12개 읍·면·동 3D 교육통계 지도 프로필 (KESS 교육기본통계 중심). */
export const yesanProfile = createCityProfile({
  id: "yesan",
  name: "예산군",
  shortName: "예산",
  siteUrl: "https://yesan-edu-map.vercel.app",
  aggregateCode: "44810",
  sggCodes: ["44810"],
  // 공주시(44150)·아산시(44200)·서산시(44210)·당진시(44270)·청양군(44790)·홍성군(44800)
  neighborSggCodes: ["44150", "44200", "44210", "44270", "44790", "44800"],
  regions: [
    { code: "34570110", name: "예산읍" },
    { code: "34570120", name: "삽교읍" },
    { code: "34570310", name: "대술면" },
    { code: "34570320", name: "신양면" },
    { code: "34570330", name: "광시면" },
    { code: "34570340", name: "대흥면" },
    { code: "34570350", name: "응봉면" },
    { code: "34570360", name: "덕산면" },
    { code: "34570370", name: "봉산면" },
    { code: "34570380", name: "고덕면" },
    { code: "34570390", name: "신암면" },
    { code: "34570400", name: "오가면" },
  ],
  map: {
    referenceLat: 36.67,
    maxBounds: [
      [126.14, 36.13],
      [127.42, 37.2],
    ],
  },
  officialValidation: {
    latest: {
      schools: { elem: 24, mid: 11, high: 7, special: 1 },
      students: { elem: 2362, mid: 1825, high: 2245, special: 157 },
      teachers: { elem: 376, mid: 224, high: 274, special: 64 },
    },
    earlierYears: {
      2022: {
        elem: { schools: 24, classes: 212, students: 2720 },
        mid: { schools: 11, classes: 89, students: 1872 },
        high: { schools: 7, classes: 115, students: 2298 },
        special: { schools: 1, classes: 21, students: 86 },
      },
      2023: {
        elem: { schools: 24, classes: 214, students: 2733 },
        mid: { schools: 11, classes: 92, students: 1866 },
        high: { schools: 7, classes: 113, students: 2328 },
        special: { schools: 1, classes: 27, students: 119 },
      },
      2024: {
        elem: { schools: 24, classes: 216, students: 2583 },
        mid: { schools: 11, classes: 97, students: 2035 },
        high: { schools: 7, classes: 112, students: 2317 },
        special: { schools: 1, classes: 27, students: 127 },
      },
      2025: {
        elem: { schools: 24, classes: 218, students: 2475 },
        mid: { schools: 11, classes: 91, students: 1909 },
        high: { schools: 7, classes: 113, students: 2293 },
        special: { schools: 1, classes: 30, students: 143 },
      },
    },
  },
});
