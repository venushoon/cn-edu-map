/**
 * Reviewed links between the yearly KESS Chungnam school lists (2022-2026).
 *
 * Evidence
 *  - renames: same road address (or same KEDI code on same street for 한국미래문화고)
 *  - closed: listed as 폐교 in the survey after lastYear; coordinates are interior points of their 읍·면·동
 *  - formerSites: address changed due to campus relocation; coordinates are interior points of former 읍·면·동
 */
import type { Lineage } from "./lib/history";

export const renames: Lineage["renames"] = [
  { regionCode: "44230", level: "high", from: "연무대기계공업고등학교", to: "연무마이스터고등학교", since: 2023 },
  { regionCode: "44180", level: "elem", from: "외연도초등학교", to: "청파초등학교외연도분교장", since: 2023 },
  { regionCode: "44150", level: "high", from: "공주대학교사범대학부설고등학교", to: "국립공주대학교사범대학부설고등학교", since: 2024 },
  { regionCode: "44150", level: "mid", from: "공주대학교사범대학부설중학교", to: "국립공주대학교사범대학부설중학교", since: 2024 },
  { regionCode: "44770", level: "high", from: "공동체비전고등학교", to: "비전고등학교", since: 2025 },
  { regionCode: "44200", level: "high", from: "온양한올고등학교", to: "한올고등학교", since: 2025 },
  { regionCode: "44230", level: "high", from: "논산공업고등학교", to: "국방항공고등학교", since: 2025 },
  { regionCode: "44810", level: "high", from: "예산전자공업고등학교", to: "충남반도체마이스터고등학교", since: 2025 },
  { regionCode: "44200", level: "mid", from: "온양한올중학교", to: "한올중학교", since: 2025 },
  { regionCode: "44760", level: "elem", from: "석성초등학교", to: "석양초등학교석성분교장", since: 2025 },
  { regionCode: "44230", level: "high", from: "충남인터넷고등학교", to: "한국국제비즈니스고등학교", since: 2026 },
  { regionCode: "44130", level: "high", from: "성환고등학교", to: "충남관광보건고등학교", since: 2026 },
  { regionCode: "44770", level: "high", from: "서천여자정보고등학교", to: "한국미래문화고등학교", since: 2026 },
];

/** Same address in both surveys, so the same school under a new KEDI code. */
export const newCodes: Lineage["newCodes"] = [
  { schoolId: "B000012963", year: 2026 }, // 태안여자고등학교 (440041915 -> 440053703)
  { schoolId: "B000012959", year: 2026 }, // 삽교고등학교 (440041675 -> 440053756)
  { schoolId: "B000012919", year: 2026 }, // 한올고등학교 (440041783 -> 440053950)
];

export const opened: Lineage["opened"] = [
  { schoolId: "B000026776", year: 2023 }, // 이순신고등학교
  { schoolId: "B000030549", year: 2023 }, // 천안능수초등학교
  { schoolId: "B000025811", year: 2023 }, // 천안가람초등학교
  { schoolId: "B000026772", year: 2023 }, // 아산세교초등학교

  { schoolId: "B000030723", year: 2024 }, // 산동초등학교
  { schoolId: "B000027273", year: 2024 }, // 아산갈산초등학교
  { schoolId: "B000027299", year: 2024 }, // 수청초등학교
  { schoolId: "B000027300", year: 2024 }, // 수청중학교

  { schoolId: "B000030814", year: 2025 }, // 아산충무고등학교
  { schoolId: "kedi:440063337", year: 2025 }, // 국립공주대학교사범대학부설특수학교
  { schoolId: "B000025812", year: 2025 }, // 천안가람중학교
  { schoolId: "B000025876", year: 2025 }, // 아산월천초등학교
  { schoolId: "B000026797", year: 2025 }, // 아산세교중학교
  { schoolId: "B000030796", year: 2025 }, // 모종중학교
  { schoolId: "B000027483", year: 2025 }, // 아산갈산중학교
  { schoolId: "B000026753", year: 2025 }, // 계룡대실초등학교
  { schoolId: "B000024470", year: 2025 }, // 홍북중학교
  { schoolId: "B000030430", year: 2025 }, // 혜성초등학교

  { schoolId: "B000026773", year: 2026 }, // 이순신초등학교
  { schoolId: "B000027076", year: 2026 }, // 아산천우물초등학교
];

/** Survey road address spelling/number changed without physical relocation. */
export const sameSite: Lineage["sameSite"] = [
  "B000011616", // 한국미래문화고등학교 (서천여자정보고, 화금서길 45 -> 55, same KEDI 440053695)
  "B000011598", // 천안상업고등학교 (천일고1길 43-9 -> 상고1길 43-9, street rename)
  "B000005553", // 신계초등학교 (천정1길 243 <-> 243-9)
  "B000005654", // 신광초등학교 (서부북로 933-10 -> 993, 배미동)
  "B000026771", // 한들물빛초등학교 (매곡중앙로 49 -> 한들물빛도시로 49, street rename)
  "B000026774", // 한들물빛중학교 (매곡중앙3로 35 -> 한들물빛3로 35, street rename)
];

export const formerSites: Lineage["formerSites"] = [
  { schoolId: "B000026283", from: 2022, to: 2024, lat: 36.79343, lng: 126.93327, near: "신창면" }, // 신창중학교
  { schoolId: "B000030900", from: 2022, to: 2025, lat: 36.59338, lng: 126.66871, near: "홍성읍" }, // 홍주초등학교
  { schoolId: "B000024477", from: 2022, to: 2023, lat: 36.64072, lng: 126.68766, near: "홍북읍" }, // 홍북초등학교
];

export const closed: Lineage["closed"] = [
  // Closed in 2023 (last open 2022)
  { id: "closed:cheongpa-hodo", regionCode: "44180", level: "elem", name: "청파초등학교호도분교장", lastYear: 2022, lat: 36.41864, lng: 126.53299, near: "오천면" },
  { id: "closed:palbong-gopado", regionCode: "44210", level: "elem", name: "팔봉초등학교고파도분교장", lastYear: 2022, lat: 36.82061, lng: 126.36524, near: "팔봉면" },
  { id: "closed:sowon-uihang", regionCode: "44825", level: "elem", name: "소원초등학교의항분교장", lastYear: 2022, lat: 36.77765, lng: 126.17494, near: "소원면" },

  // Closed in 2024 (last open 2023)
  { id: "closed:changgi-mid", regionCode: "44825", level: "mid", name: "창기중학교", lastYear: 2023, lat: 36.51259, lng: 126.36385, near: "안면읍" },

  // Closed in 2025 (last open 2024)
  { id: "closed:hanmaeum-high", regionCode: "44130", level: "high", name: "한마음고등학교", lastYear: 2024, lat: 36.77722, lng: 127.37362, near: "동면" },
  { id: "closed:nakdong", regionCode: "44180", level: "elem", name: "낙동초등학교", lastYear: 2024, lat: 36.48259, lng: 126.53038, near: "천북면" },
  { id: "closed:jusan-mid-boryeong", regionCode: "44180", level: "mid", name: "주산중학교", lastYear: 2024, lat: 36.20327, lng: 126.62166, near: "주산면" },
  { id: "closed:majeong", regionCode: "44760", level: "elem", name: "마정초등학교", lastYear: 2024, lat: 36.21505, lng: 126.81359, near: "남면" },
  { id: "closed:yanghwa-mid", regionCode: "44760", level: "mid", name: "양화중학교", lastYear: 2024, lat: 36.12317, lng: 126.85167, near: "양화면" },
  { id: "closed:munsan", regionCode: "44770", level: "elem", name: "문산초등학교", lastYear: 2024, lat: 36.14503, lng: 126.73569, near: "문산면" },
  { id: "closed:seonam", regionCode: "44770", level: "elem", name: "서남초등학교", lastYear: 2024, lat: 36.04575, lng: 126.69744, near: "마서면" },
  { id: "closed:midang", regionCode: "44790", level: "elem", name: "미당초등학교", lastYear: 2024, lat: 36.36301, lng: 126.87967, near: "장평면" },
  { id: "closed:hwaseong-mid", regionCode: "44790", level: "mid", name: "화성중학교", lastYear: 2024, lat: 36.43605, lng: 126.71839, near: "화성면" },

  // Closed in 2026 (last open 2025)
  { id: "closed:taebong", regionCode: "44150", level: "elem", name: "태봉초등학교", lastYear: 2025, lat: 36.47171, lng: 127.17452, near: "월송동" },
  { id: "closed:gwandang", regionCode: "44180", level: "elem", name: "관당초등학교", lastYear: 2025, lat: 36.24328, lng: 126.5889, near: "웅천읍" },
  { id: "closed:yongdang", regionCode: "44760", level: "elem", name: "용당초등학교", lastYear: 2025, lat: 36.25555, lng: 126.81177, near: "구룡면" },
  { id: "closed:chunghwa", regionCode: "44760", level: "elem", name: "충화초등학교", lastYear: 2025, lat: 36.17265, lng: 126.82658, near: "충화면" },
  { id: "closed:anheung", regionCode: "44825", level: "elem", name: "안흥초등학교", lastYear: 2025, lat: 36.67822, lng: 126.13915, near: "근흥면" },
  { id: "closed:anheung-sinjindo", regionCode: "44825", level: "elem", name: "안흥초등학교신진도분교장", lastYear: 2025, lat: 36.67822, lng: 126.14215, near: "근흥면" },
];
