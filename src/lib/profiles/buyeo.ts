import { createCityProfile } from "./city";

/** 충청남도 부여군 16개 읍·면·동 3D 교육통계 지도 프로필 (KESS 교육기본통계 중심). */
export const buyeoProfile = createCityProfile({
  id: "buyeo",
  name: "부여군",
  shortName: "부여",
  siteUrl: "https://buyeo-edu-map.vercel.app",
  aggregateCode: "44760",
  sggCodes: ["44760"],
  // 공주시(44150)·보령시(44180)·논산시(44230)·서천군(44770)·청양군(44790)·익산시(52140)
  neighborSggCodes: ["44150", "44180", "44230", "44770", "44790", "52140"],
  regions: [
    { code: "34530110", name: "부여읍" },
    { code: "34530310", name: "규암면" },
    { code: "34530320", name: "은산면" },
    { code: "34530330", name: "외산면" },
    { code: "34530340", name: "내산면" },
    { code: "34530350", name: "구룡면" },
    { code: "34530360", name: "홍산면" },
    { code: "34530370", name: "옥산면" },
    { code: "34530380", name: "남면" },
    { code: "34530390", name: "충화면" },
    { code: "34530400", name: "양화면" },
    { code: "34530410", name: "임천면" },
    { code: "34530420", name: "장암면" },
    { code: "34530430", name: "세도면" },
    { code: "34530440", name: "석성면" },
    { code: "34530450", name: "초촌면" },
  ],
  map: {
    referenceLat: 36.23,
    maxBounds: [
      [126.23, 35.67],
      [127.52, 36.79],
    ],
  },
  officialValidation: {
    latest: {
      schools: { elem: 20, mid: 10, high: 5, special: 0 },
      students: { elem: 1433, mid: 1025, high: 1022, special: 0 },
      teachers: { elem: 293, mid: 163, high: 174, special: 0 },
    },
    earlierYears: {
      2022: {
        elem: { schools: 24, classes: 197, students: 2085 },
        mid: { schools: 11, classes: 64, students: 1212 },
        high: { schools: 5, classes: 67, students: 1093 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2023: {
        elem: { schools: 24, classes: 195, students: 1960 },
        mid: { schools: 11, classes: 63, students: 1164 },
        high: { schools: 5, classes: 66, students: 1086 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2024: {
        elem: { schools: 24, classes: 188, students: 1807 },
        mid: { schools: 11, classes: 63, students: 1114 },
        high: { schools: 5, classes: 64, students: 1060 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2025: {
        elem: { schools: 22, classes: 180, students: 1606 },
        mid: { schools: 10, classes: 61, students: 1088 },
        high: { schools: 5, classes: 63, students: 1030 },
        special: { schools: 0, classes: 0, students: 0 },
      },
    },
  },
});
