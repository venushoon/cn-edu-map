import { createCityProfile } from "./city";

/** 충청남도 계룡시 4개 읍·면·동 3D 교육통계 지도 프로필 (KESS 교육기본통계 중심). */
export const gyeryongProfile = createCityProfile({
  id: "gyeryong",
  name: "계룡시",
  shortName: "계룡",
  siteUrl: "https://gyeryong-edu-map.vercel.app",
  aggregateCode: "44250",
  sggCodes: ["44250"],
  // 공주시(44150)·논산시(44230)·서구(30170)·유성구(30200)·금산군(44710)·세종시(36110)
  neighborSggCodes: ["44150", "44230", "30170", "30200", "44710", "36110"],
  regions: [
    { code: "34070310", name: "두마면" },
    { code: "34070330", name: "엄사면" },
    { code: "34070340", name: "신도안면" },
    { code: "34070510", name: "금암동" },
  ],
  map: {
    referenceLat: 36.29,
    maxBounds: [
      [126.9, 35.95],
      [127.6, 36.65],
    ],
    tileZoom: 13,
    streetFrom: 13.8,
    streetTo: 14.8,
    fineFrom: 12.4,
    regionMaxZoom: 15.5,
    labelViews: [12.4,11.4],
    labelMetersPerPx: 30,
  },
  officialValidation: {
    latest: {
      schools: { elem: 6, mid: 3, high: 2, special: 0 },
      students: { elem: 2571, mid: 1744, high: 1333, special: 0 },
      teachers: { elem: 207, mid: 156, high: 129, special: 0 },
    },
    earlierYears: {
      2022: {
        elem: { schools: 5, classes: 131, students: 2793 },
        mid: { schools: 3, classes: 67, students: 1851 },
        high: { schools: 2, classes: 53, students: 1370 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2023: {
        elem: { schools: 5, classes: 137, students: 2804 },
        mid: { schools: 3, classes: 66, students: 1794 },
        high: { schools: 2, classes: 53, students: 1434 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2024: {
        elem: { schools: 5, classes: 132, students: 2860 },
        mid: { schools: 3, classes: 73, students: 1822 },
        high: { schools: 2, classes: 53, students: 1450 },
        special: { schools: 0, classes: 0, students: 0 },
      },
      2025: {
        elem: { schools: 6, classes: 135, students: 2670 },
        mid: { schools: 3, classes: 71, students: 1775 },
        high: { schools: 2, classes: 53, students: 1395 },
        special: { schools: 0, classes: 0, students: 0 },
      },
    },
  },
});
