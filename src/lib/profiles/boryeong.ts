import { createCityProfile } from "./city";

/** 충청남도 보령시 16개 읍·면·동 3D 교육통계 지도 프로필 (KESS 교육기본통계 중심). */
export const boryeongProfile = createCityProfile({
  id: "boryeong",
  name: "보령시",
  shortName: "보령",
  siteUrl: "https://boryeong-edu-map.vercel.app",
  aggregateCode: "44180",
  sggCodes: ["44180"],
  // 홍성군(44800)·청양군(44790)·부여군(44760)·서천군(44770)·태안군(44825)
  neighborSggCodes: ["44800", "44790", "44760", "44770", "44825"],
  regions: [
    { code: "34030110", name: "웅천읍" },
    { code: "34030310", name: "주포면" },
    { code: "34030320", name: "주교면" },
    { code: "34030330", name: "오천면" },
    { code: "34030340", name: "천북면" },
    { code: "34030350", name: "청소면" },
    { code: "34030360", name: "청라면" },
    { code: "34030370", name: "남포면" },
    { code: "34030380", name: "주산면" },
    { code: "34030390", name: "미산면" },
    { code: "34030400", name: "성주면" },
    { code: "34030510", name: "대천1동" },
    { code: "34030520", name: "대천2동" },
    { code: "34030530", name: "대천3동" },
    { code: "34030540", name: "대천4동" },
    { code: "34030560", name: "대천5동" },
  ],
  map: {
    referenceLat: 36.35,
    maxBounds: [
      [125.65, 35.75],
      [127.15, 36.95],
    ],
    minIslandAreaKm2: 0.6,
    worldMinIslandAreaKm2: 0.6,
  },
  officialValidation: {
    latest: {
      schools: { elem: 26, mid: 11, high: 6, special: 1 },
      students: { elem: 2990, mid: 1971, high: 1718, special: 88 },
      teachers: { elem: 447, mid: 239, high: 235, special: 37 },
    },
    earlierYears: {
      2022: {
        elem: { schools: 29, classes: 295, students: 4126 },
        mid: { schools: 12, classes: 102, students: 2227 },
        high: { schools: 6, classes: 97, students: 1822 },
        special: { schools: 1, classes: 16, students: 69 },
      },
      2023: {
        elem: { schools: 28, classes: 292, students: 3908 },
        mid: { schools: 12, classes: 105, students: 2192 },
        high: { schools: 6, classes: 95, students: 1790 },
        special: { schools: 1, classes: 18, students: 73 },
      },
      2024: {
        elem: { schools: 28, classes: 286, students: 3629 },
        mid: { schools: 12, classes: 105, students: 2156 },
        high: { schools: 6, classes: 96, students: 1832 },
        special: { schools: 1, classes: 20, students: 81 },
      },
      2025: {
        elem: { schools: 27, classes: 272, students: 3252 },
        mid: { schools: 11, classes: 102, students: 2115 },
        high: { schools: 6, classes: 95, students: 1745 },
        special: { schools: 1, classes: 21, students: 86 },
      },
    },
  },
});
