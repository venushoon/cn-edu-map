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
- `cheonan`: 천안시 31개 읍·면·동(동남·서북구 통합) 3D 교육통계 지도 (`public/profiles/cheonan/{data,world}`) — [cheonan-edu-map.vercel.app](https://cheonan-edu-map.vercel.app)
- `gongju`: 공주시 16개 읍·면·동 3D 교육통계 지도 (`public/profiles/gongju/{data,world}`) — [gongju-edu-map.vercel.app](https://gongju-edu-map.vercel.app)
- `boryeong`: 보령시 16개 읍·면·동 3D 교육통계 지도 (`public/profiles/boryeong/{data,world}`) — [boryeong-edu-map.vercel.app](https://boryeong-edu-map.vercel.app)
- `asan`: 아산시 17개 읍·면·동 3D 교육통계 지도 (`public/profiles/asan/{data,world}`) — [asan-edu-map.vercel.app](https://asan-edu-map.vercel.app)
- `seosan`: 서산시 15개 읍·면·동 3D 교육통계 지도 (`public/profiles/seosan/{data,world}`) — [seosan-edu-map.vercel.app](https://seosan-edu-map.vercel.app)
- `nonsan`: 논산시 15개 읍·면·동 3D 교육통계 지도 (`public/profiles/nonsan/{data,world}`) — [nonsan-edu-map.vercel.app](https://nonsan-edu-map.vercel.app)
- `gyeryong`: 계룡시 4개 읍·면·동 3D 교육통계 지도 (`public/profiles/gyeryong/{data,world}`) — [gyeryong-edu-map.vercel.app](https://gyeryong-edu-map.vercel.app)
- `dangjin`: 당진시 14개 읍·면·동 3D 교육통계 지도 (`public/profiles/dangjin/{data,world}`) — [dangjin-edu-map.vercel.app](https://dangjin-edu-map.vercel.app)
- `geumsan`: 금산군 10개 읍·면·동 3D 교육통계 지도 (`public/profiles/geumsan/{data,world}`) — [geumsan-edu-map.vercel.app](https://geumsan-edu-map.vercel.app)
- `buyeo`: 부여군 16개 읍·면·동 3D 교육통계 지도 (`public/profiles/buyeo/{data,world}`) — [buyeo-edu-map.vercel.app](https://buyeo-edu-map.vercel.app)
- `seocheon`: 서천군 13개 읍·면·동 3D 교육통계 지도 (`public/profiles/seocheon/{data,world}`) — [seocheon-edu-map.vercel.app](https://seocheon-edu-map.vercel.app)
- `cheongyang`: 청양군 10개 읍·면·동 3D 교육통계 지도 (`public/profiles/cheongyang/{data,world}`) — [cheongyang-edu-map.vercel.app](https://cheongyang-edu-map.vercel.app)
- `hongseong`: 홍성군 11개 읍·면·동 3D 교육통계 지도 (`public/profiles/hongseong/{data,world}`) — [hongseong-edu-map.vercel.app](https://hongseong-edu-map.vercel.app)
- `yesan`: 예산군 12개 읍·면·동 3D 교육통계 지도 (`public/profiles/yesan/{data,world}`) — [yesan-edu-map.vercel.app](https://yesan-edu-map.vercel.app)
- `taean`: 태안군 8개 읍·면·동 3D 교육통계 지도 (`public/profiles/taean/{data,world}`) — [taean-edu-map.vercel.app](https://taean-edu-map.vercel.app)
- 추가 지역 프로필 구성 방법은 [docs/REGION_PROFILE.md](docs/REGION_PROFILE.md)와 `createCityProfile`([src/lib/profiles/city.ts](src/lib/profiles/city.ts))를 참고하세요.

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
