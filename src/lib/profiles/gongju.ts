import { createCityProfile } from "./city";

/** 충청남도 공주시 16개 읍·면·동 3D 교육통계 지도 프로필 (KESS 교육기본통계 중심). */
export const gongjuProfile = createCityProfile({
  id: "gongju",
  name: "공주시",
  shortName: "공주",
  siteUrl: "https://gongju-edu-map.vercel.app",
  aggregateCode: "44150",
  sggCodes: ["44150"],
  // 천안시동남구(44131)·아산시(44200)·예산군(44810)·청양군(44790)·부여군(44760)·논산시(44230)·계룡시(44250)·유성구(30200)·세종시(36110)
  neighborSggCodes: ["44131", "44200", "44810", "44790", "44760", "44230", "44250", "30200", "36110"],
  regions: [
    { code: "34020110", name: "유구읍" },
    { code: "34020310", name: "이인면" },
    { code: "34020320", name: "탄천면" },
    { code: "34020330", name: "계룡면" },
    { code: "34020340", name: "반포면" },
    { code: "34020360", name: "의당면" },
    { code: "34020370", name: "정안면" },
    { code: "34020380", name: "우성면" },
    { code: "34020390", name: "사곡면" },
    { code: "34020400", name: "신풍면" },
    { code: "34020510", name: "중학동" },
    { code: "34020550", name: "금학동" },
    { code: "34020560", name: "옥룡동" },
    { code: "34020570", name: "신관동" },
    { code: "34020580", name: "웅진동" },
    { code: "34020590", name: "월송동" },
  ],
  map: {
    referenceLat: 36.48,
    maxBounds: [
      [126.43, 35.88],
      [127.73, 37.08],
    ],
  },
  officialValidation: {
    latest: {
      schools: { elem: 27, mid: 14, high: 10, special: 2 },
      students: { elem: 2819, mid: 2025, high: 3277, special: 221 },
      teachers: { elem: 439, mid: 270, high: 442, special: 85 },
    },
    earlierYears: {
      2022: {
        elem: { schools: 28, classes: 272, students: 4039 },
        mid: { schools: 14, classes: 104, students: 2160 },
        high: { schools: 10, classes: 180, students: 3478 },
        special: { schools: 1, classes: 20, students: 74 },
      },
      2023: {
        elem: { schools: 28, classes: 272, students: 3795 },
        mid: { schools: 14, classes: 104, students: 2104 },
        high: { schools: 10, classes: 177, students: 3374 },
        special: { schools: 1, classes: 20, students: 78 },
      },
      2024: {
        elem: { schools: 28, classes: 271, students: 3528 },
        mid: { schools: 14, classes: 105, students: 2099 },
        high: { schools: 10, classes: 175, students: 3365 },
        special: { schools: 1, classes: 21, students: 91 },
      },
      2025: {
        elem: { schools: 28, classes: 265, students: 3123 },
        mid: { schools: 14, classes: 111, students: 2098 },
        high: { schools: 10, classes: 175, students: 3292 },
        special: { schools: 2, classes: 37, students: 176 },
      },
    },
  },
});
