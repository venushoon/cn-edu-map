import { createCityProfile } from "./city";

/** 충청남도 천안시 31개 읍·면·동(동남구·서북구 통합) 3D 교육통계 지도 프로필 (KESS 교육기본통계 중심). */
export const cheonanProfile = createCityProfile({
  id: "cheonan",
  name: "천안시",
  shortName: "천안",
  siteUrl: "https://cheonan-edu-map.vercel.app",
  aggregateCode: "44130",
  // 천안시동남구(44131) + 천안시서북구(44133) 통합
  sggCodes: ["44131", "44133"],
  // 아산시(44200)·공주시(44150)·세종시(36110)·청주시 흥덕구(43113)·청원구(43114)·진천군(43750)·안성시(41550)·평택시(41220)
  neighborSggCodes: ["44200", "44150", "36110", "43113", "43114", "43750", "41550", "41220"],
  regions: [
    { code: "34011110", name: "목천읍" },
    { code: "34011310", name: "풍세면" },
    { code: "34011320", name: "광덕면" },
    { code: "34011330", name: "북면" },
    { code: "34011340", name: "성남면" },
    { code: "34011350", name: "수신면" },
    { code: "34011360", name: "병천면" },
    { code: "34011370", name: "동면" },
    { code: "34011510", name: "중앙동" },
    { code: "34011520", name: "문성동" },
    { code: "34011530", name: "원성1동" },
    { code: "34011540", name: "원성2동" },
    { code: "34011550", name: "봉명동" },
    { code: "34011560", name: "일봉동" },
    { code: "34011570", name: "신방동" },
    { code: "34011580", name: "청룡동" },
    { code: "34011590", name: "신안동" },
    { code: "34012110", name: "성환읍" },
    { code: "34012120", name: "성거읍" },
    { code: "34012130", name: "직산읍" },
    { code: "34012310", name: "입장면" },
    { code: "34012510", name: "성정1동" },
    { code: "34012520", name: "성정2동" },
    { code: "34012530", name: "쌍용1동" },
    { code: "34012540", name: "쌍용2동" },
    { code: "34012550", name: "쌍용3동" },
    { code: "34012580", name: "백석동" },
    { code: "34012600", name: "부성1동" },
    { code: "34012610", name: "부성2동" },
    { code: "34012620", name: "불당1동" },
    { code: "34012630", name: "불당2동" },
  ],
  map: {
    referenceLat: 36.8,
    maxBounds: [
      [126.6, 36.3],
      [127.85, 37.3],
    ],
  },
  officialValidation: {
    latest: {
      schools: { elem: 79, mid: 32, high: 22, special: 3 },
      students: { elem: 34031, mid: 20542, high: 19766, special: 500 },
      teachers: { elem: 2629, mid: 1560, high: 1630, special: 187 },
    },
    earlierYears: {
      2022: {
        elem: { schools: 77, classes: 1822, students: 41269 },
        mid: { schools: 31, classes: 712, students: 20236 },
        high: { schools: 23, classes: 694, students: 18911 },
        special: { schools: 3, classes: 84, students: 451 },
      },
      2023: {
        elem: { schools: 79, classes: 1865, students: 40461 },
        mid: { schools: 31, classes: 720, students: 19983 },
        high: { schools: 23, classes: 703, students: 19293 },
        special: { schools: 3, classes: 91, students: 454 },
      },
      2024: {
        elem: { schools: 79, classes: 1809, students: 38680 },
        mid: { schools: 31, classes: 726, students: 20225 },
        high: { schools: 23, classes: 710, students: 19842 },
        special: { schools: 3, classes: 95, students: 491 },
      },
      2025: {
        elem: { schools: 79, classes: 1752, students: 36201 },
        mid: { schools: 32, classes: 754, students: 20888 },
        high: { schools: 22, classes: 706, students: 19884 },
        special: { schools: 3, classes: 97, students: 501 },
      },
    },
  },
});
