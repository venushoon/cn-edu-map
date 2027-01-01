# 충남교육지도

[jb-edu-map](https://github.com/taehyeonglim/jb-edu-map)을 기반으로 한국교육개발원(KESS) 교육기본통계 충청남도 엑셀 데이터(2022~2026년 4월 1일 조사)를 반영해 구성한 충남 15개 시·군 3D 교육통계 지도입니다.

**[서비스 열기](https://cn-edu-map.vercel.app)**

## 반영 데이터 범위

- **KESS 교육기본통계 학교별 데이터셋 (2022~2026년 4월 1일 기준)**: 충남 초·중·고·특수학교(2026년 본교 726개교·분교 9개교, 총 735개교, 학생 221,736명, 교원 22,187명)
- **한국교육시설안전원 초중등학교위치 표준데이터 (2026-09-20 기준)**: 충남 운영 초·중·고 722개교 위치 좌표(특수학교 11개교·휴교 2개교는 좌표 없음으로 목록·집계 유지)
- **통계청 SGIS 기반 행정경계 (vuski/admdongkor, 2026-07-01 기준)**: 충남 15개 시군(천안시 동남구·서북구 통합) 및 읍면동·인접 시도(경기·충북·세종·대전·전북) 경계
- **AWS Terrain Tiles**: 3D 지형 음영 가공 자료

> KESS 교육통계연보 중심 구성으로, 충남교육청 폐교재산 현황·공약 백서·기관 명단 등 외부 별도 자료가 필요한 지표·교육문제는 제외(planned)했습니다.

## 지원 프로필

- `chungnam` (기본): 충남 15개 시·군 3D 교육통계 지도 (`public/data`, `public/world`) — [cn-edu-map.vercel.app](https://cn-edu-map.vercel.app)
- `asan`: 아산시 17개 읍·면·동 3D 교육통계 지도 (`public/profiles/asan/{data,world}`) — [asan-edu-map.vercel.app](https://asan-edu-map.vercel.app)
- `cheonan`: 천안시 31개 읍·면·동(동남·서북구 통합) 3D 교육통계 지도 (`public/profiles/cheonan/{data,world}`) — [cheonan-edu-map.vercel.app](https://cheonan-edu-map.vercel.app)
- `dangjin`: 당진시 14개 읍·면·동 3D 교육통계 지도 (`public/profiles/dangjin/{data,world}`) — [dangjin-edu-map.vercel.app](https://dangjin-edu-map.vercel.app)
- 다른 시·군도 `createCityProfile`([src/lib/profiles/city.ts](src/lib/profiles/city.ts))로 동일 저장소에 추가할 수 있습니다. 자세한 절차는 [docs/REGION_PROFILE.md](docs/REGION_PROFILE.md)를 참고하세요.

## 실행 방법

```bash
npm ci
npm run dev

# 아산시 프로필로 실행
NEXT_PUBLIC_EDU_MAP_PROFILE=asan npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

## 데이터 재생성 및 검증

```bash
npm run data:build -- --profile=chungnam
npm run data:validate -- --profile=chungnam
npm run data:build -- --profile=asan
npm run data:validate -- --profile=asan
npm run typecheck
npm run build
NEXT_PUBLIC_EDU_MAP_PROFILE=asan npm run build
```

## 라이선스

소스 코드는 [MIT 라이선스](LICENSE)를 따릅니다. 원천 데이터는 각 제공기관(KESS, 한국교육시설안전원, vuski/admdongkor CC BY 4.0)의 이용 조건을 따릅니다.
