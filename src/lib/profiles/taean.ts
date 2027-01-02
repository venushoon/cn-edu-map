import { createCityProfile } from "./city";

/** 충청남도 태안군 8개 읍·면·동 3D 교육통계 지도 프로필 (KESS 교육기본통계 중심). */
export const taeanProfile = createCityProfile({
  id: "taean",
  name: "태안군",
  shortName: "태안",
  siteUrl: "https://taean-edu-map.vercel.app",
  aggregateCode: "44825",
  sggCodes: ["44825"],
  // 서산시(44210)·홍성군(44800)·보령시(44180)·당진시(44270)
  neighborSggCodes: ["44210", "44800", "44180", "44270"],
  regions: [
    { code: "34580110", name: "태안읍" },
    { code: "34580120", name: "안면읍" },
    { code: "34580310", name: "고남면" },
    { code: "34580320", name: "남면" },
    { code: "34580330", name: "근흥면" },
    { code: "34580340", name: "소원면" },
    { code: "34580350", name: "원북면" },
    { code: "34580360", name: "이원면" },
  ],
  map: {
    referenceLat: 36.69,
    maxBounds: [
      [125.65, 36],
      [126.9, 37.35],
    ],
    minIslandAreaKm2: 0.6,
    worldMinIslandAreaKm2: 0.6,
  },
  officialValidation: {
    latest: {
      schools: { elem: 18, mid: 7, high: 4, special: 0 },
      students: { elem: 1516, mid: 1072, high: 931, special: 0 },
      teachers: { elem: 268, mid: 145, high: 140, special: 0 },
    },
    earlierYears: {
      2022: {
        elem: { schools: 19, classes: 178, students: 2074 },
        mid: { schools: 8, classes: 63, students: 1237 },
        high: { schools: 4, classes: 62, students: 1091 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2023: {
        elem: { schools: 19, classes: 171, students: 2038 },
        mid: { schools: 8, classes: 59, students: 1118 },
        high: { schools: 4, classes: 62, students: 1082 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2024: {
        elem: { schools: 19, classes: 162, students: 1849 },
        mid: { schools: 7, classes: 57, students: 1067 },
        high: { schools: 4, classes: 59, students: 1074 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2025: {
        elem: { schools: 19, classes: 157, students: 1687 },
        mid: { schools: 7, classes: 55, students: 1052 },
        high: { schools: 4, classes: 58, students: 1029 },
        special: { schools: 0, classes: 0, students: 0 },
      },
    },
  },
});
