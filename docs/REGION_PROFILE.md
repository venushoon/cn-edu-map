# 지역 profile 추가하기

이 프로젝트는 한 저장소 안에서 광역(시·도 → 시·군·구)과 기초(시·군 → 읍·면·동) 지역 profile을 함께 관리할 수 있습니다. 기본 profile(`chungnam`)은 `public/data`와 `public/world`를 사용하고, 추가 시·군 profile(`asan` 등)은 `public/profiles/<지역ID>/` 아래에 독립적으로 빌드되어 기존 배포본과 충돌하지 않습니다.

## 시·군(읍·면·동) profile 빠르게 추가하기 (아산·천안·당진 등)

1. `src/lib/profiles/asan.ts`를 참고해 `createCityProfile(...)`로 `src/lib/profiles/<지역ID>.ts`를 작성합니다.
   - `sggCodes`: `admdongkor`의 5자리 시군구 코드 (예: 아산 `["44200"]`, 천안 `["44131", "44133"]`, 당진 `["44270"]`)
   - `neighborSggCodes`: 배경 실루엣으로 그릴 인접 시군구 코드 목록
   - `regions`: 해당 시·군의 8자리 행정동 코드(`adm_cd`)와 읍·면·동 이름 목록
   - `siteUrl`: (선택) 기본 공개 도메인(OG·canonical·sitemap용, `NEXT_PUBLIC_SITE_URL` 미지정 시 사용)
   - `officialValidation`: (선택) KESS 연도별 검증치
2. `src/lib/profiles/index.ts`의 `PROFILES`에 새 profile을 등록합니다.
3. `data/manual-asan/`을 복사해 `data/manual-<지역ID>/`를 만들고 `population-designations.json`의 행정동 코드를 채웁니다. (좌표가 없는 시내 동 지역 학교가 있다면 `school-emd-overrides.json`으로 수동 보정할 수 있습니다.)
4. `npm run data:build -- --profile=<지역ID>`를 실행하면 `public/profiles/<지역ID>/{data,world}`와 `data/interim-<지역ID>`가 생성·검증됩니다.
5. `NEXT_PUBLIC_EDU_MAP_PROFILE=<지역ID> npm run dev` 또는 `NEXT_PUBLIC_EDU_MAP_PROFILE=<지역ID> npm run build`로 실행·빌드합니다. Vercel에서 같은 저장소에 별도 프로젝트를 연결하고 환경변수 `NEXT_PUBLIC_EDU_MAP_PROFILE=<지역ID>`만 지정하면 자동 배포할 수 있습니다.

## 시·도(시·군·구) profile 추가하기

1. `src/lib/profiles/jeonbuk.ts`를 복사해 `src/lib/profiles/<지역ID>.ts`를 만듭니다. `id`, 시도명, 전체 집계 코드, 시군구 코드와 이름을 채웁니다.
2. `src/lib/profiles/index.ts`의 `PROFILES`에 새 profile을 등록합니다.
3. 해당 지역의 `sidoCode`, 인접 시도 코드, KESS 시도명, 교육청 코드, 주소 접두어를 입력합니다. 시군구를 하나로 합쳐 표시해야 하면 `sggPrefixOverrides` 또는 `sggCodeOverrides`를 사용합니다.
4. `data/manual/`을 지역 전용 경로로 복사하고 profile의 `files.manualDir`을 바꿉니다. 필요한 파일은 `label-offsets.json`, `school-aliases.json`, `special-school-locations.json`, `population-designations.json`입니다. 기관형 질문을 공개한다면 `issue-resources.json`도 해당 지역 자료로 교체합니다. 자료가 없는 교육문제는 정책 질문에서 `planned` 상태로 둡니다.
5. 해당 지역의 정책 문서와 출처를 `src/lib/profiles/<지역ID>/issues.ts`에 작성합니다. 질문은 공약·백서의 과제 번호와 쪽수, 공개 데이터의 기준일을 근거로 해야 합니다.
6. 원천 파일을 `data/raw/`에 놓고 `npm run data:build -- --profile=<지역ID>`를 실행합니다. 이 명령은 경계, 읍면동, KESS, 학교 위치, 연도별 이력, 입체 지형, 지표, 교육문제, 문자셋을 차례로 생성하고 검증합니다.

7. [공유 미리보기용 사진](OPERATIONS.md#공유-미리보기)을 그 지역의 화면으로 다시 찍습니다. 미리보기의 글자 자리와 `지도에게 묻기`의 예시 질문(`src/lib/ask/turns.ts`)·안내 문구(`src/components/ask/AskPanel.tsx`), `scripts/check-ask.mjs`의 정답은 전북에 맞춰져 있으므로 함께 고칩니다. 이야기의 문장과 숫자는 자료에서 계산하므로 고칠 것이 없습니다.

`NEXT_PUBLIC_EDU_MAP_PROFILE=<지역ID> npm run dev`로 개발 화면도 같은 profile 이름을 표시할 수 있습니다. 배포 환경에도 같은 환경변수를 설정하세요.

## 지역별로 준비할 자료

| 자료 | 용도 | 필수 여부 |
| --- | --- | --- |
| KESS 학교별 주요통계 | 학교·학생·교원·학급 지표 | 필수 |
| 시군구 경계 | 시군 면과 읍면동 경계 | 필수 |
| 학교 위치 표준데이터 | 지도 위 학교 점 | 필수 |
| 학교 연결표 (`scripts/pipeline/school-lineage.ts`) | 해마다의 조사에서 이름이 바뀌거나 옮기거나 문을 닫은 학교를 한 학교로 잇기. 연결되지 않은 학교가 있으면 생성이 멈추고 목록을 표시 | 필수 |
| 교육청 폐교재산 자료 | 폐교 활용 질문 | 선택 |
| 교육감 공약·인수위 백서 | 교육문제 질문의 정책 근거 | 필수 |
| 고도 타일 (Terrain Tiles, `npm run data:world`가 없는 타일만 내려받음) | 입체 지형의 음영. 수치나 기둥 높이에는 쓰지 않음 | 필수 |
| 지역별 수동 보정과 출처 | 별칭·특수학교 위치·인구감소 지정 | 필요할 때 |
| 교육 자원 명단 (`issue-resources.json`) | 기관·학교 사업의 시군별 수와 상세 목록 | 기관형 질문을 공개할 때 |

## 데이터와 코드의 라이선스

코드는 [MIT](../LICENSE) 라이선스입니다. 원자료에는 각 제공기관의 이용 조건이 적용됩니다. `data/raw/`는 저장소에 포함하지 않으며, 지역 profile을 추가하는 사람은 원자료의 재배포 가능 여부를 확인해야 합니다. 생성한 경계 파일은 원 출처인 `vuski/admdongkor`의 CC BY 4.0 저작자 표시를 유지합니다. 출처, 확인일, 수동 보정의 근거는 profile과 README에 기록하세요.
