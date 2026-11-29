# DigiMan Frontend

서울의 축제·전시·팝업을 찾아가는 일본인을 위한 모바일 웹 앱의 프론트엔드입니다. 화면 문구는 일본어입니다.

행사 하나를 「기차표 한 장」으로 표현해, 찾기 → 개찰(현장 도착 인증) → 기록(폴라로이드 카드)까지 하나의 흐름으로 설계했습니다.

- 운영: https://digiman-frontend.vercel.app

## 👥 팀원 소개

<table style="table-layout:fixed;width:50%;border-collapse:collapse;"><tr><td align="center" width="50%" style="vertical-align:top;padding:0;"><div style="width:100%;height:310px;border:1px solid #30363d;border-radius:10px;padding:12px;box-sizing:border-box;"><a href="https://github.com/Ohjackson"><img src="https://avatars.githubusercontent.com/Ohjackson?s=200" width="100" height="100" style="border-radius:50%;object-fit:cover;" alt="Ohjackson"/></a><div style="margin-top:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><b>Frontend</b></div><div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><sub>Tech Lead</sub></div><div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><sub>UI/UX Design</sub></div><div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><a href="https://github.com/Ohjackson">@Ohjackson</a></div><div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><sub>안재현</sub></div></div></td><td align="center" width="50%" style="vertical-align:top;padding:0;"><div style="width:100%;height:310px;border:1px solid #30363d;border-radius:10px;padding:12px;box-sizing:border-box;"><a href="https://github.com/coomind"><img src="https://avatars.githubusercontent.com/coomind?s=200" width="100" height="100" style="border-radius:50%;object-fit:cover;" alt="coomind"/></a><div style="margin-top:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><b>Frontend</b></div><div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><sub>Experience Engineering</sub></div><div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><sub>QA</sub></div><div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><a href="https://github.com/coomind">@coomind</a></div><div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><sub>김태효</sub></div></div></td></tr></table>

### R&R

| 담당                                                | 맡은 범위                                                                                                                                                                                                                                       |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 안재현 ([@Ohjackson](https://github.com/Ohjackson)) | 디자인 콘셉트와 Figma, 작업 규칙·리뷰·배포<br>공통: C1 셋업, C2 레이아웃·디자인 토큰, C3 라우팅·인증 가드, C4 API 클라이언트·mock, C5 일본어 문구, C6 지도, C10 배포·API 연결, C11 광고 표시, C12 노출·클릭 기록<br>화면: S01~S08, S16, S19~S26 |
| 김태효 ([@coomind](https://github.com/coomind))     | 공통: C7 위치, C8 이미지 업로드, C9 상태 화면<br>화면: S09~S15, S17, S18<br>사용성 테스트 반영, 테스트 계획                                                                                                                                     |

리뷰는 서로 교차로 하고, 공통 파일(`app/router.tsx`, `shared/**`, `styles/index.css`, `mocks/handlers.ts`, `package.json`)을 바꾸면 PR 본문에 적습니다.

## 화면 구성

| ID      | 화면          | 내용                                                   |
| ------- | ------------- | ------------------------------------------------------ |
| S01     | 로그인        | LINE 로그인, 게스트 체험                               |
| S02     | 홈            | 오늘 갈 수 있는 행사 표 목록, 카테고리 탭              |
| S03     | 검색·필터     | 행사 이름·장소 검색                                    |
| S04     | 3D 지도       | 3D 건물 지도, 표 카드 캐러셀                           |
| S05     | 행사 상세     | 행사 정보, 미션 미리보기, 「改札」                     |
| S06~S08 | 동행          | 모집 목록·작성, 신청·매칭, 댓글·채팅                   |
| S09     | 개찰          | 위치 확인 후 표 찢기                                   |
| S10     | 참가 뱃지     | 「ADMITTED 参加」 도장                                 |
| S11·S12 | 미션          | 목록, 사진·글 제출                                     |
| S13·S14 | 경험 카드     | 카드 만들기, 스티커, 공유·저장                         |
| S15     | 切符入れ      | 내 참가·뱃지·카드·저장한 행사, 알림                    |
| S16     | AI 창구       | 음성·문자로 묻고 추천 표 받기                          |
| S17     | 예약권        | 조건에 맞는 행사가 나오면 LINE 알림                    |
| S18     | 알림          | 알림에서 행사 열기                                     |
| S19·S20 | 동의·개인정보 | 방문 통계 동의와 설정 ※                                |
| S21     | 브랜드        | 브랜드 소개 페이지 ※                                   |
| S22~S25 | 파트너 웹     | 로그인, 행사 목록, 방문 리포트, 기관 통계 (`/admin`) ※ |
| S26     | 플랜·문의     | 파트너 플랜과 문의 ※                                   |

※ 별도 브랜치에서 개발, main 반영 예정

## 기술 스택

| 분류      | 사용                                                    |
| --------- | ------------------------------------------------------- |
| 언어·빌드 | TypeScript 7, Vite 8                                    |
| UI        | React 19, Tailwind CSS 4 (`@theme` 디자인 토큰)         |
| 라우팅    | React Router 8 (data router, 화면별 lazy 로딩)          |
| 서버 상태 | TanStack Query 5                                        |
| 앱 상태   | Zustand 5 (로그인 등 저장이 필요한 값만 persist)        |
| 지도      | MapLibre GL JS 6 + OpenFreeMap (@vis.gl/react-maplibre) |
| mock      | MSW 3                                                   |
| 품질      | oxlint, Prettier, `tsc -b`, GitHub Actions              |
| 배포      | Vercel (`/api`는 rewrites로 백엔드에 연결)              |

## 설계 원칙

- **API 우선 · mock 우선**: 화면마다 요청·응답 모양을 먼저 맞추고(이슈 본문이 기준 문서), 같은 모양의 mock으로 백엔드를 기다리지 않고 개발합니다. 설정 하나로 mock과 실서버를 오갑니다.
- **하나의 디자인 언어**: 색·서체·여백은 `@theme` 토큰으로만 씁니다. 화면 문구는 `src/shared/i18n/ja.ts` 한 곳에만 둡니다.
- **끊기지 않는 흐름**: LINE 인앱 브라우저, iPhone, 느린 네트워크, WebGL 미지원 기기마다 대체 경로를 둡니다. AI 창구의 서버 음성이 늦으면 브라우저 음성으로 이어 갑니다.
- **개인정보**: 노출·클릭 기록에는 개인을 식별하는 값을 보내지 않고, 방문 통계는 동의를 받은 뒤에만 씁니다. ※

## 시작하기

Node 24 LTS(`.nvmrc`)와 npm을 씁니다.

```bash
npm install
cp .env.example .env.local
npm run dev
```

http://localhost:5173 에서 열립니다. `VITE_USE_MOCK=true`면 서버 없이 `src/mocks`의 mock 데이터로 모든 화면이 동작합니다.

## 환경변수

| 이름                   | 설명                                                                |
| ---------------------- | ------------------------------------------------------------------- |
| `VITE_API_BASE_URL`    | API 기본 경로. 기본 `/api`                                          |
| `VITE_USE_MOCK`        | `true`면 MSW mock 사용                                              |
| `VITE_LINE_CHANNEL_ID` | LINE 로그인 채널 ID (공개 값, mock에서는 쓰지 않음)                 |
| `VITE_SERVER_VOICE`    | `off`면 AI 창구에서 브라우저 음성만 사용                            |
| `API_PROXY_TARGET`     | 개발 서버가 `/api`를 넘길 백엔드 주소 (개발 전용, 번들에 안 들어감) |

`VITE_`로 시작하는 값은 빌드 결과에 그대로 들어갑니다. 비밀 값은 넣지 않습니다.

지도 타일은 OpenFreeMap을 쓰므로 키가 필요 없습니다. 지도 오른쪽 아래 출처 표시(OpenFreeMap, OpenMapTiles, OpenStreetMap)는 약관상 지우지 않습니다.

## 스크립트

| 명령                | 설명                                            |
| ------------------- | ----------------------------------------------- |
| `npm run dev`       | 개발 서버                                       |
| `npm run dev:https` | HTTPS 개발 서버 (휴대폰에서 위치·마이크 확인용) |
| `npm run build`     | 타입 검사 + 프로덕션 빌드 (`dist/`)             |
| `npm run preview`   | 빌드 결과 미리보기                              |
| `npm run check`     | lint + 포맷 검사 + 타입 검사 (PR 전에 실행)     |
| `npm run format`    | Prettier로 포맷                                 |

## 폴더

```
src/
  app/        라우터, Provider, 공통 레이아웃
  pages/      라우트 단위 화면
  features/   기능별 컴포넌트와 API 훅
  shared/     공통 (api, ui, i18n, lib, types, stores)
  mocks/      MSW 핸들러와 mock 데이터
  styles/     Tailwind와 디자인 토큰
```

## 협업 규칙

- 기능 하나 = 이슈 하나 = 브랜치 하나 = PR 하나
- 이슈 `[ID] <type> : <summary>` · 브랜치 `<type>/<id>-<summary>` · PR `[ID] <type>: <summary> #<이슈번호>` (모두 영어, CI가 검사)
- main 직접 push 금지, PR 승인 1명 필요, CI(check·build·이름 형식) 확인 후 머지

자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md), 문구 규칙은 [docs/copy.md](docs/copy.md)를 봅니다.

## 배포

Vercel에 배포합니다. `/api`는 Vercel rewrites로 백엔드에 넘기고, main 기준으로 필요할 때 수동으로 배포합니다. 자세한 내용은 [docs/deploy.md](docs/deploy.md)를 봅니다.
