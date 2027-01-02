import { createCityProfile } from "./city";

/** 충청남도 서천군 13개 읍·면·동 3D 교육통계 지도 프로필 (KESS 교육기본통계 중심). */
export const seocheonProfile = createCityProfile({
  id: "seocheon",
  name: "서천군",
  shortName: "서천",
  siteUrl: "https://seocheon-edu-map.vercel.app",
  aggregateCode: "44770",
  sggCodes: ["44770"],
  // 보령시(44180)·부여군(44760)·군산시(52130)·익산시(52140)
  neighborSggCodes: ["44180", "44760", "52130", "52140"],
  regions: [
    { code: "34540110", name: "장항읍" },
    { code: "34540120", name: "서천읍" },
    { code: "34540310", name: "마서면" },
    { code: "34540320", name: "화양면" },
    { code: "34540330", name: "기산면" },
    { code: "34540340", name: "한산면" },
    { code: "34540350", name: "마산면" },
    { code: "34540360", name: "시초면" },
    { code: "34540370", name: "문산면" },
    { code: "34540380", name: "판교면" },
    { code: "34540390", name: "종천면" },
    { code: "34540400", name: "비인면" },
    { code: "34540410", name: "서면" },
  ],
  map: {
    referenceLat: 36.09,
    maxBounds: [
      [126.04, 35.59],
      [127.32, 36.59],
    ],
  },
  officialValidation: {
    latest: {
      schools: { elem: 16, mid: 9, high: 7, special: 0 },
      students: { elem: 1140, mid: 789, high: 1126, special: 0 },
      teachers: { elem: 227, mid: 141, high: 200, special: 0 },
    },
    earlierYears: {
      2022: {
        elem: { schools: 18, classes: 148, students: 1641 },
        mid: { schools: 9, classes: 48, students: 862 },
        high: { schools: 7, classes: 71, students: 1246 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2023: {
        elem: { schools: 18, classes: 148, students: 1524 },
        mid: { schools: 9, classes: 50, students: 868 },
        high: { schools: 7, classes: 69, students: 1228 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2024: {
        elem: { schools: 18, classes: 139, students: 1369 },
        mid: { schools: 9, classes: 51, students: 854 },
        high: { schools: 7, classes: 68, students: 1192 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2025: {
        elem: { schools: 16, classes: 129, students: 1240 },
        mid: { schools: 9, classes: 51, students: 844 },
        high: { schools: 7, classes: 67, students: 1159 },
        special: { schools: 0, classes: 0, students: 0 },
      },
    },
  },
});
