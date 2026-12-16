# 포트폴리오 개편 기록

## 실제 서비스 배너 및 링크 반영

- 사용자 요청 순서에 맞춰 월배당 자산 시뮬레이터, 둘만의 요리 레시피, 생활가계부를 먼저 표시합니다.
- 월배당 시뮬레이터의 배포 주소 `https://stock-ten-iota.vercel.app/` 및 저장소 `https://github.com/aamoos/stock`을 연결했습니다. 기존 미국 주식 정보 조회 서비스와는 별도 프로젝트입니다.
- `portfolio-dividend.png`, `portfolio-cookly.png`는 로그인·기존 저장 데이터가 없는 새 브라우저에서 실제 배포 사이트를 캡처한 파일입니다. 각각 기본 예시 투자 값과 샘플 레시피가 표시됩니다.
- 생활가계부는 비로그인 접근 시 로그인 화면으로 이동합니다. 실제 자산을 열람하지 않았으며, 가상 금액으로 만든 SVG 배너를 유지하고 이름을 변경했습니다.
- 사용자가 다시 명시한 세 GitHub 저장소 주소를 코드 버튼에 연결했습니다. 비공개 저장소는 방문자의 권한에 따라 404가 표시될 수 있습니다.
- 요리의 Vercel 프로젝트 관리 주소는 공개 데모 대신 사용하지 않고 기존 배포 URL을 유지했습니다.

## 추가 반영: Cookly / MoneyNote

- 개인 프로젝트 상단에 Cookly 레시피북과 MoneyNote 가계부·자산 관리를 추가했습니다. 주요 개인 프로젝트는 7개, 더보기 포함 총 13개입니다.
- 설명과 기술 스택은 각 로컬 프로젝트 README·package.json·화면 코드를 확인해 작성했습니다. Cookly의 아직 연결되지 않은 가족 공유 기능은 소개에 포함하지 않았습니다.
- 두 미리보기는 기능 소개용 SVG 예시 화면입니다. MoneyNote는 실제 화면·재산·거래 내역을 읽거나 복사하지 않고 수입 300만 원, 지출 120만 원, 잔액 180만 원의 가상 데이터로 새로 구성했습니다. 이미지와 카드에 실제 자산과 무관함을 표시했습니다.
- 두 배포 URL은 HTTP 200 응답을 확인했습니다. GitHub 저장소는 비로그인 요청에서 404라 주소만 데이터에 보존하고 코드 버튼을 숨겼습니다.
- 빌드·타입 검사와 기존 테스트, 375·768·1440px 신규 카드 표시·이미지·링크·다크 모드를 확인했습니다.

기준일: 2026-12-16 (Asia/Seoul). 제공한 프롬프트, 이력서 PDF 및 기존 저장소의 내용을 바탕으로 반영했습니다.

## 변경 파일

- `src/App.vue`: 8개 섹션, 모바일 메뉴, 스크롤 위치 표시, 프로젝트 상세 창, 더보기, 테마 저장, 키보드 탐색
- `src/style.css`: 흰색·네이비·블루 기반 반응형 스타일, 대비 및 모션 감소 지원
- `src/data/portfolio.ts`: 소개, 성과, 기술, 회사 경력, 대표 프로젝트 및 개인 프로젝트 표시 설정
- `src/data/legacy.ts`: 기존 실무·개인 프로젝트 데이터, 표기 및 문장 정리
- `src/plugins/vuetify.ts`, `src/main.ts`: 테마 색상 및 공통 스타일 연결
- `index.html`: 제목, SEO 설명, Open Graph, canonical, favicon
- `package.json`, `package-lock.json`: Vue SFC 타입 검사용 vue-tsc 및 검사·테스트 명령
- `tests/content.test.mjs`: 경력 월 계산, 데이터·링크 보존, 미확인 수치 비노출 검증
- `.gitignore`: 로컬 검사 도구·캐시 및 개인 이력서 PDF 제외
- `docs/original-content.json`: 개편 전 실무 32개·개인 10개 프로젝트, 경험 및 추가 기술 원본
- `docs/claims-review.json`: 공개 화면에서 제외한 기존 성과 문장 목록
- `docs/portfolio-update.md`: 이 변경 기록

## 반영 내용과 데이터 기준

- Java/Spring 백엔드 중심 소개와 핵심 성과 6개, 회사별 경력 타임라인을 구성했습니다.
- 대표 실무 6개를 먼저 표시하고 전체 34개를 더보기로 제공합니다. APOLLO와 중복된 기존 항목은 합쳤으며 ASK OIDC·HR 시스템을 추가했습니다.
- 개인 프로젝트는 월배당 시뮬레이터와 기존 우선순위 4개를 먼저 표시하고 전체 11개를 더보기로 제공합니다.
- 경력은 한국 시간 기준으로 입사 월·최종 재직 월을 포함해 계산합니다. 2018.01~2021.06의 42개월과 2021.09~2026.12의 64개월을 합해 8년 10개월, 9년 차입니다. 2021.07~08 공백은 제외합니다. 일 단위 입퇴사 날짜가 없어 월 단위 표시입니다.
- ASK OIDC는 APOLLO 고도화 업무로 표시하고 상위 프로젝트 기간(2026.05~진행 중)을 명시했습니다. 독립적인 수행 기간은 작성하지 않았습니다.
- 주소 처리 4배, 배포 시간 50%, SBERT 3개→1개는 제공한 프롬프트·이력서의 수치입니다. 별도의 벤치마크 측정은 수행하지 않았습니다.
- Nginx·Node.js 사례는 이력서의 요청별 응답 크기 비교 및 연결 유지 설정 개선 내용을 사용했습니다. 확인되지 않은 구체 설정값이나 장애 원인은 추가하지 않았습니다.
- 사진, GitHub, 블로그, 기존 이메일을 유지했습니다. 이력서의 개인 연락처·주소 및 PDF 파일은 공개 사이트나 커밋에 추가하지 않았습니다.
- 기존 원본과 검토용 수치는 `docs/`에 보존하며 애플리케이션 번들에서 가져오지 않습니다. 저장소 접근자는 이 문서들을 볼 수 있습니다.

## 사용자 확인 또는 입력이 필요한 정보

1. 월배당 자산 시뮬레이터의 실제 기술 스택, GitHub·데모 URL, 화면 이미지: 확인되지 않아 빈 값으로 유지했습니다.
2. `https://github.com/aamoos/frontend-todo`: 비로그인 HTTP 요청에서 404가 반환되어 코드 버튼을 숨겼습니다. 원본 주소와 정상 응답하는 데모는 유지했습니다. 공개 상태 또는 변경된 주소 확인 후 `unavailableUrls` 설정을 수정하면 됩니다.
3. 기존 프로젝트 중 현재까지 진행 중인지 별도 확인되지 않은 항목은 기존 종료 상태를 유지했습니다.
4. 수치 재검토: 만족도 95%, 정확도 100%, 오류율 0%, 문의 감소율, 보안 점검 통과율, 로딩 시간, 전환율 등은 측정 근거가 없어 공개 화면에서 제외했습니다. 전체 프로젝트별 문장은 `claims-review.json`에서 확인할 수 있습니다. 일부 이력서와 겹치는 수치도 기준·측정 기간 확인 전까지 보수적으로 제외했습니다.

원래 코드 주석에 있던 보조 저장소 주소도 보존합니다:

- stock 백엔드: https://github.com/aamoos/stock-backend
- favorite-song 백엔드: https://github.com/aamoos/favoriteSongBackend
- favorite-song Android: https://github.com/aamoos/favortie-song-webview-android
- Hellzzang 백엔드: https://github.com/aamoos/hellzzang_backend
- Hellzzang 관리자: https://github.com/aamoos/hellzzang_admin
- Hellzzang Android: https://github.com/aamoos/hellzzang_webview
- Travel Android: https://github.com/aamoos/TravelWebview
- Chats Android: https://github.com/aamoos/chatsWebView

## 검증 결과

- `npm run build`: Vue SFC·템플릿 TypeScript 검사 및 Vite 프로덕션 빌드 통과
- `npm test`: 3개 테스트 통과 (경력 계산·서울 시간 월 경계·공백, 원본 프로젝트/링크 보존, 미확인 성과 비노출)
- 기존 ESLint 설정 및 테스트 스위트는 없었습니다. 이번에 데이터 회귀 테스트를 추가했습니다.
- Edge/Chromium 실제 브라우저: 375px·768px·1440px에서 라이트/다크 모드 확인, 가로 넘침 없음
- 메뉴 이동·활성 표시, 모바일 메뉴, 더보기/접기, Enter 상세 열기·Escape 닫기·포커스 복귀, 상단 이동, 새로고침 후 테마 유지 확인
- axe WCAG 2 A/AA·2.1 AA 검사: 위 6가지 화면 조합과 3가지 상세 창에서 탐지된 위반 없음. 작은 헤더 글자 대비 및 스크롤 영역 키보드 접근을 수정했습니다.
- 페이지 JavaScript 오류 없음. 외부 링크의 안전한 새 창 속성과 빈 URL 버튼 비노출 확인
- 기존 주요 외부 링크 15개 HTTP 확인: 14개 200, frontend-todo GitHub 1개 404 (버튼 숨김). 보조 저장소 주소의 접근성은 별도 검사하지 않았습니다.
- npm 설치 시 기존 의존성 트리에서 high 취약점 9개가 보고되었습니다. 이번 콘텐츠 개편에서 전체 의존성 업그레이드는 수행하지 않았습니다.

Safari·Firefox, 실제 모바일 기기, 스크린리더 수동 검증, 각 외부 서비스 내부 기능, 운영 배포 후 상태는 이번 로컬 검사에 포함되지 않았습니다. axe 자동 검사는 접근성 전체 준수를 보증하지 않습니다.
