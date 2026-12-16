// Original content and unverified metrics are archived in docs, outside the browser bundle.
export const legacyWork = [
  {
    id: 'legacy-0',
    company: '오픈메이트',
    period: '2026.03 ~ 진행 중',
    title: '오픈메이트 레거시 홈페이지 리팩토링',
    description: 'JSP·jQuery 기반 홈페이지를 React·TypeScript 기반으로 전환',
    bullets: ['홈페이지 메뉴와 화면을 React·TypeScript 기반으로 리팩토링'],
    stack: 'React/TypeScript, Vite',
  },
  {
    id: 'legacy-1',
    company: '오픈메이트',
    period: '2025.10 ~ 진행 중',
    title: '경찰청 국유재산 정보시스템',
    description: '경찰청 국유재산을 관리 할수있는 사이트',
    bullets: [
      '재산취득 > 기부채납 메뉴 개발',
      '재산처분 > 양여, 멸실 메뉴 개발',
      '재산관리 > 사용승인 메뉴 개발',
      '나의할일 > 국유재산 신규 등록 개발',
      '기금사업관리 > raonk 멀티업로드, 다운로드 개발',
      '시설사업관리 > raonk 멀티업로드, 다운로드 개발',
      '고도화 안정화 및 시스템 개선사항 수정 반영',
    ],
    stack:
      'Spring · 전자정부프레임워크 · JSP · jQuery · Tibero · PostgreSQL ·TOAST UI Grid',
  },
  {
    id: 'legacy-2',
    company: '오픈메이트',
    period: '2025.09 ~ 2025.10',
    title: '지역 모니터링 서비스',
    description:
      'AI 분석 모델이 상권을 분석한 결과를 지도에 시각화하여 보여주는 사이트',
    bullets: [
      '서비스 운영을 위한 서버 구성',
      'PostgreSQL·PostGIS 및 Docker Compose 환경 구축',
    ],
    stack: 'Spring Boot · Thymeleaf · PostgreSQL · Docker Compose',
  },
  {
    id: 'legacy-3',
    company: '오픈메이트',
    period: '2025.08 ~ 2025.09',
    title: '한국과학기술정보연구원(KISTI) APOLLO LLM',
    description: '공공 R&D 사업화 유망성을 탐색하는 AI 플랫폼',
    bullets: [
      '서비스 URL: https://apollo.kisti.re.kr/fo',
      '기업 유망성 분석 AI “분석하기” 중복 호출(2회) 에러 수정',
      'pdf.js CDN 워커 로딩 실패로 인한 PDF 뷰어 미표출 이슈 해결',
    ],
    stack:
      'Spring Boot · Spring Data JPA · QueryDSL · React · TypeScript · Vite · MySQL',
  },
  {
    id: 'legacy-4',
    company: '오픈메이트',
    period: '2025.07 ~ 2025.08',
    title: '결제선생 매출비교 서비스 (앱스토어/플레이스토어)',
    description:
      '소상공인 대상 상권 분석 및 매출 예측 앱. KakaoMap 기반 매물 시각화 + 통신사 데이터 활용 시뮬레이션 제공',
    bullets: [
      '권역 선택 시 통신사 상권 데이터 표출 기능 개발',
      '지도 권역 클릭 시 매물/상권 데이터 실시간 동적 시각화',
      '부동산 매물 신규 REST API 설계/구현 및 데이터 정합성 고려',
      '찜한 매물 리스트 매출 예상치 오류 수정 및 필터링 로직 개선',
      '허위/중복 매물 데이터 정제(이력/중복 조건 분석)로 정확도 향상',
      '잔여 기능 QA 및 안정화, 베타 전후 후속 이슈 정리',
      '설문조사 페이지 개발',
    ],
    stack:
      "Spring Boot · MyBatis · Java 21 · Thymeleaf · JavaScript · Maven · Docker · Let's Encrypt · KakaoMap API",
  },
  {
    id: 'legacy-5',
    company: '오픈메이트',
    period: '2025.04 ~ 2025.05',
    title: 'GS 리테일 GIS Backend System API',
    description:
      '주소 정제 솔루션 외부 JAR → 소켓/임베디드 리팩토링 및 대용량 주소 처리 API 개발',
    bullets: [
      '주소 입력 → 프로시저/함수 호출 기반 정제 API 개발',
      '도로명/지번 혼합, 축약어/오탈자 등 전처리 로직 정교화',
      '50만 건 이상 대용량 처리 환경 구성',
      '주소정제 데몬과의 소켓 통신 모듈 구현',
    ],
    stack: 'Spring Boot · MyBatis · Gradle · Socket',
  },
  {
    id: 'legacy-6',
    company: '오픈메이트',
    period: '2025.03 ~ 2025.05',
    title: 'BGF 리테일 Map BGF System',
    description: 'BGF 리테일 내부 점포 관리 시스템',
    bullets: [
      '3사경합점/SSM 관리 기능 개발',
      '다음 주소 팝업을 외부에서 재사용 가능하도록 iframe 제공',
    ],
    stack: 'Spring Boot · MyBatis · Java · Gradle',
  },
  {
    id: 'legacy-7',
    company: '오픈메이트',
    period: '2025.03 ~ 2025.03',
    title: '사내 업무실적 관리 시스템',
    description: '전사 월/주 단위 실적 기록·분석 시스템 (대시보드/차트 포함)',
    bullets: [
      'JSP + jQuery UI 및 백엔드 API 설계·구현',
      'Chart.js로 부서/직원별 비교 및 누적 그래프 시각화',
      'DB 모델링, MyBatis 매핑, API, 화면 등 전반 설계/개발',
      '다중 조건 검색/리스트 최적화(필터/페이징)',
    ],
    stack:
      'Spring Boot · MyBatis · JSP · JavaScript · jQuery · Bootstrap 5 · Chart.js · PostgreSQL · Jenkins',
  },
  {
    id: 'legacy-8',
    company: '오픈메이트',
    period: '2025.02 ~ 2025.03',
    title: '사내 고객사 명함 관리 시스템',
    description:
      'KakaoMap 기반 지도 명함 관리(위치 시각화/길찾기) 시스템 신규 개발',
    bullets: [
      '명함 CRUD + 주소 기반 위치 검색 + 좌표 변환 + 마커 표출',
      '마커 클릭 시 상세/중심 이동/길찾기 등 인터랙션',
      '프론트/백엔드 전반 구현',
    ],
    stack:
      'Spring Boot · MyBatis · JSP · JavaScript · jQuery · Bootstrap 5 · PostgreSQL · KakaoMap API · Jenkins',
  },
  {
    id: 'legacy-9',
    company: '롯데이노베이트',
    period: '2024.07 ~ 진행 중',
    title: '코리아세븐 GIS 시스템 유지보수',
    description: '점포 운영팀용 GIS 시스템 성능/보안 개선',
    bullets: [
      'OpenLayers 마커 렌더/클릭 이벤트 개선 및 성능 최적화',
      'XSS 대응(c:out/escape), GET→POST 전환, 관리자 인증 강화',
    ],
    stack:
      'Spring MVC · MyBatis · JSP · JavaScript · jQuery · PostgreSQL · KakaoMap API · Jenkins',
  },
  {
    id: 'legacy-10',
    company: '오픈메이트',
    period: '2024.09 ~ 2024.10',
    title: '주소정제 지오코딩 서비스 마이그레이션',
    description: 'Spring Legacy → Spring Boot 전환으로 유지보수성/확장성 개선',
    bullets: [
      'XML 설정 제거, Java Config 전환 및 구조 단순화',
      'KakaoMap 주소 자동완성/좌표 변환 기능 이전 및 개선',
      'MyBatis 매핑 리팩토링, SQL 튜닝, JSP/JS 예외 처리 강화',
    ],
    stack:
      'Spring Boot · MyBatis · JSP · JavaScript · jQuery · KakaoMap API · PostgreSQL',
  },
  {
    id: 'legacy-11',
    company: 'GS리테일',
    period: '2024.07 ~ 2024.07',
    title: 'GS 리테일 점포관리 시스템 유지보수',
    description: '지도 기능 개선/보안 강화',
    bullets: [
      'KakaoMap 마커/반경 기능 개선 및 반응성 최적화',
      'XSS/iframe/HTTP Method 제한 등 보안 이슈 대응',
    ],
    stack:
      'Spring Boot · MyBatis · JSP · JavaScript · jQuery · PostgreSQL · KakaoMap API',
  },
  {
    id: 'legacy-12',
    company: '오픈메이트',
    period: '2024.03 ~ 2024.04',
    title: '상권분석 솔루션 개발',
    description: '지도+차트 기반 상권 분석 리포트 B2B 솔루션',
    bullets: [
      'Chart.js로 유동인구/매출 추이 등 지표 시각화',
      'KakaoMap 반경/매물/상권-매출 매핑 구현',
      '백엔드 API 및 데이터 정제 로직 개발',
    ],
    stack:
      'Spring Boot · MyBatis · JSP · JavaScript · jQuery · PostgreSQL · KakaoMap API · Chart.js · Jenkins',
  },
  {
    id: 'legacy-13',
    company: '오픈메이트',
    period: '2023.07 ~ 2023.10',
    title: '사내 회의실 예약 시스템',
    description: '웹/WebView 동시 지원, MS Teams 연동 예약 시스템',
    bullets: [
      'Azure OAuth2 기반 SSO, 예약 시 Teams 자동 알림',
      '공통 모듈화(페이징/예외/보안/설정), WebView 앱(iOS/Android)',
    ],
    stack:
      'Spring Boot · MyBatis · PostgreSQL · JSP · JavaScript · jQuery · Jenkins · Kotlin(Android) · Swift(iOS)',
  },
  {
    id: 'legacy-14',
    company: '중앙일보',
    period: '2023.07 ~ 2023.07',
    title: '상권정보 서비스 유지보수',
    description: '행정구역 개편(특별자치도) 대응 및 쿼리/지도 로직 개선',
    bullets: [
      '법정동 코드 반영(DB/쿼리/프론트 일괄 수정)',
      'KakaoMap 상권 영역 표출/검색 로직 재구성, 인덱스/필터 최적화',
    ],
    stack: 'Spring MVC · MyBatis · PostgreSQL · JSP · JavaScript · jQuery',
  },
  {
    id: 'legacy-15',
    company: '창원시청',
    period: '2023.07 ~ 진행 중',
    title: '빅데이터 포털 · 주민자치 소통맵 유지보수',
    description: 'GeoServer/OpenLayers 지도 콘텐츠 개선 및 SSL 운영 강화',
    bullets: [
      '대시보드-지도 연계 오류 수정 및 UI 동기화',
      'GeoServer 경계/이슈 레이어 스타일/오류 개선',
      'SSL 갱신/자동화 제안, 지도 인터랙션/필터 UX 개선',
    ],
    stack:
      'Spring MVC · JSP · JavaScript · jQuery · PostgreSQL · GeoServer · OpenLayers',
  },
  {
    id: 'legacy-16',
    company: '광진구청',
    period: '2023.07 ~ 진행 중',
    title: '빅데이터 분석 사이트 유지보수',
    description: '공공데이터 지도 시각화 플랫폼 기능/보안 강화',
    bullets: [
      '파일 업로드 안정성 및 예외 처리 강화, 내부/외부망 보안 기준 준수',
      'GeoServer 업그레이드, OpenLayers 시각화 개선',
      '크로스 브라우징 이슈 해결, 스마트그늘막 오픈API MBR 필터 추가',
      '서울시 S-DoT 공공데이터 API 주기적 수집 및 DB 적재 배치 개발',
      'GeoServer·Leaflet.js 기반 지역별 신용정보 지표 시각화 및 범례 개발',
      '시설물 위치 데이터의 지도 시각화 및 범례 개발',
    ],
    stack:
      'Spring MVC · MyBatis · PostgreSQL · JSP · JavaScript · jQuery · GeoServer · OpenLayers',
  },
  {
    id: 'legacy-17',
    company: '하이트진로',
    period: '2023.07 ~ 진행 중',
    title: '오아시스 상권분석 시스템 유지보수',
    description: '대용량 히트맵/조직 관리/보안/엑셀 다운로드 개선',
    bullets: [
      '20만+ 데이터 배치 OOM/트랜잭션 충돌 해결, 조직도 관리 기능 강화',
      '엑셀 다운로드 한글/필터/페이징 호환 개선, HTTPS 전환',
      'GeoServer 히트맵 좌표 표출 오류 제거',
    ],
    stack:
      'Spring MVC · MyBatis · PostgreSQL · JSP · JavaScript · jQuery · GeoServer · OpenLayers',
  },
  {
    id: 'legacy-18',
    company: 'LG U+',
    period: '2023.07 ~ 2023.12',
    title: '우리가게 패키지 유지보수(하이브리드 상권분석 앱)',
    description: '지도 오류/보안 점검 대응/외부 API 안정화',
    bullets: [
      'QA 30+건 전건 처리, Google Chart 가로모드 왜곡 수정',
      '중복 API 호출 제거, CORS/외부 인증 안정화',
      'Metieye 웹쉘/무결성 대응, OpenLayers+GeoServer 지도 오류 개선',
    ],
    stack:
      'Spring MVC · MyBatis · PostgreSQL · JSP · JavaScript · jQuery · OpenLayers · GeoServer · Bamboo',
  },
  {
    id: 'legacy-19',
    company: '오픈메이트',
    period: '2023.02 ~ 2023.12',
    title: '오픈메이트 홈페이지 · TREND-ON',
    description: '지도 기반 통계 시각화/SSL/크로스 브라우징 개선',
    bullets: [
      'Leaflet.js 기반 소비/유동인구 시각화 및 오류 수정',
      'SSL 갱신/HTTPS 전환, 통계 데이터 정확도 점검 체계화',
      '크로스 브라우징/반응형 개선',
    ],
    stack:
      'Spring MVC · MyBatis · PostgreSQL · JSP · JavaScript · jQuery · Leaflet.js',
  },
  {
    id: 'legacy-20',
    company: '투썸플레이스',
    period: '2023.02 ~ 진행 중',
    title: 'MAST 유지보수(입지 전략 분석 시스템)',
    description: '상생반경/유사매장 분석/좌표·주소 변환 API',
    bullets: [
      '지역별 반경 자동 시각화(500m/1000m), 반경 편집/삭제 인터랙션',
      '내부 DB 기반 좌표/주소 변환 API로 외부 의존 제거',
      '유사 가맹점 탐색 알고리즘 및 지도 시각화',
    ],
    stack:
      'Spring MVC · MyBatis · PostgreSQL · JSP · JavaScript · jQuery · Leaflet.js · GeoServer',
  },
  {
    id: 'legacy-21',
    company: '고양시청',
    period: '2023.02 ~ 2024.01',
    title: '열린 데이터 세상 유지보수',
    description: '내/외부망 분리 운영, 지도 시각화 안정화, SVN 도입',
    bullets: [
      'OpenLayers 공공 데이터 레이어 누락/오류 수정',
      '운영환경 분리 이슈 해결(권한/경로), 폐쇄망 SVN 설치/권한 체계',
      'GeoServer WMS/WFS 성능 개선',
    ],
    stack:
      'Spring · MyBatis · PostgreSQL · JSP · JavaScript · jQuery · OpenLayers · GeoServer · CentOS · SVN',
  },
  {
    id: 'legacy-22',
    company: '서울시',
    period: '2022.04 ~ 2024.01',
    title: '상권분석 서비스(골목상권 모아보기) 유지보수',
    description: '접근성 개선, 지도 오류 수정, API 통합, 보안/인프라 대응',
    bullets: [
      'GeoServer+OpenLayers 시각화, geometry→WKT simplify 오류 수정',
      '시각장애인 대체 그래프, 명도/반응형, 모바일 최적화',
      '공지/검색 API 연동, 배너 관리, SSL/보안/라이선스 갱신',
    ],
    stack:
      'Spring · MyBatis · PostgreSQL · Oracle · JSP · JavaScript · jQuery · OpenLayers · GeoServer · eGov 3.0 · WebtoB · Jeus',
  },
  {
    id: 'legacy-23',
    company: '한국산업단지공단',
    period: '2022.02 ~ 2023.12',
    title: '팩토리온 유지보수',
    description:
      '업종별 대시보드/전국 산업단지 지도/건축물 대장/보안·성능 고도화',
    bullets: [
      '업종 통계 대시보드, 산업단지 위치/영역 시각화',
      '건축물 대장 화면·DB 설계, 권한 기반 접근 제어',
      'XSS 대응, 다운로드 방식 개선, 쿼리 성능 튜닝',
    ],
    stack:
      'Spring · MyBatis · PostgreSQL · JSP · JavaScript · jQuery · OpenLayers · GeoServer',
  },
  {
    id: 'legacy-24',
    company: '한국야쿠르트',
    period: '2021.11 ~ 2022.01',
    title: '제휴업체 주소 기반 배송 API 및 Admin',
    description: '주소 기반 배송 가능 요일/시간대 반환 API + Nexacro Admin',
    bullets: [
      'OAuth2 인증 연동, 예외/응답 구조 포함 API 전반 설계/구현',
      'Admin에서 로그 조회/권한별 관리, 주소 검색/정제 제공',
    ],
    stack:
      'Spring Boot · MyBatis · PostgreSQL · JSP · JavaScript · jQuery · Nexacro',
  },
  {
    id: 'legacy-25',
    company: '한국GM',
    period: '2021.01 ~ 2021.05',
    title: '쉐보레 이커머스(온라인샵) 개발',
    description: '계약 연동 API/알림톡/Excel 출력/Swagger 외부 테스트 환경',
    bullets: [
      '계약서 API 인터페이스 설계 및 연동, 데이터 정합성 확보',
      '알림톡 자동 발송/재전송, JXLS Excel 템플릿 출력',
      'Swagger UI 기반 파트너 테스트 환경 제공',
    ],
    stack:
      'Spring Boot · MyBatis · MariaDB · JSP · jQuery · JSTL · JXLS · Swagger',
  },
  {
    id: 'legacy-26',
    company: '한국GM',
    period: '2018.01 ~ 2021.05',
    title: '쉐보레 전자계약서(S-Work) 유지보수/리팩토링',
    description:
      'Legacy(AngularJS) → Spring Boot+jQuery 전환, 문서/푸시/보안/인프라 개선',
    bullets: [
      'Apache POI Excel, PhantomJS PDF 생성(Base64 이미지) 개선',
      '시간대별 전송 제한, 카드사(삼성/롯데) 연동, 실패 자동 재전송',
      'Firebase Push 고도화, Google OTP 2FA, 문자/알림톡/팩스 발송',
      'OpenAPI(도로명)·스케줄러 배치, 보안/해킹 대응',
    ],
    stack:
      'Spring Boot · MyBatis · MariaDB · JSP · jQuery · JSTL · Firebase · Apache POI · PhantomJS',
  },
  {
    id: 'legacy-27',
    company: '사내 프로젝트',
    period: '2020.01 ~ 2020.08',
    title: '3D 영상 플레이어 하이브리드앱',
    description:
      'WebView 기반 3D 콘텐츠 재생 앱, 다국어/SNS 로그인, 관리자 시스템',
    bullets: [
      'Web-Native Bridge, 다국어(ko/en/zh), OAuth2(Google/Kakao) 로그인',
      '콘텐츠/회원/메시지 Admin, 전시(상하이 IT 박람회) 대응',
    ],
    stack: 'Spring Boot · MyBatis · MariaDB · JSP · jQuery · JSTL',
  },
  {
    id: 'legacy-28',
    company: '한국TDB',
    period: '2019.11 ~ 2020.01',
    title: '신용정보 기업정보 작성 시스템',
    description: '기업 신용정보 CRUD, 권한/업무 관리, PDF 경량화',
    bullets: [
      '입력/수정/검수/이력 관리, 검색/필터/결과 확인',
      '권한/접근 로그, 단계별(작성/검토/승인) 분기 처리',
      'PDF 이미지/폰트 최적화로 해외 전송 용량 이슈 해결',
    ],
    stack: 'Spring Boot · MariaDB · JSP · JavaScript · jQuery · JSTL',
  },
  {
    id: 'legacy-29',
    company: '고양 YMCA',
    period: '2019.06 ~ 2019.10',
    title: '피트니스 센터 예약 시스템',
    description: '수강/예약/결제/관리자 기능 통합, 다기관 대응',
    bullets: [
      '중복 신청 방지/자동 마감, PG 연동 안정화',
      '공지/갤러리/게시판 등 커뮤니케이션 기능 및 관리자 CRUD',
    ],
    stack: 'Spring Boot · MyBatis · MariaDB · JSP · jQuery · JSTL',
  },
  {
    id: 'legacy-30',
    company: '포디웰컴',
    period: '2019.05 ~ 2019.06',
    title: '주문·재고 관리 웹사이트',
    description: '주문/출고/재고, 회원·임직원 관리 통합 백오피스',
    bullets: [
      '입·출고 이력 추적 및 자동 재고 업데이트',
      '권한 기반 접근제어, 품목/사용자/로그 이력 관리',
    ],
    stack: 'Spring Boot · MyBatis · MariaDB · JSP · jQuery · JSTL',
  },
  {
    id: 'legacy-31',
    company: '사내 프로젝트',
    period: '2019.01 ~ 2019.05',
    title: '그룹웨어 하이브리드앱 & 관리자',
    description: '공지/자산/명함/푸시 통합, 2FA 및 스케줄러 자동화',
    bullets: [
      'WebView 앱, 관리자 공지/갤러리/푸시, 자산/명함 관리',
      'Google OTP 2FA, 스케줄러 기반 자동화',
    ],
    stack: 'Spring Boot · MyBatis · MariaDB · JSP · jQuery · JSTL',
  },
]

export const legacySide = [
  {
    title: 'todo',
    stack: 'React Ts, Spring JPA, QueryDSL, Vercel, Koyeb, Supabase',
    desc: '필자가 매일 강의를 들어서 안들었던 날짜 체크하는 용도로 만듬',
    image: '/assets/img/todo.png',
    demo: 'https://frontend-todo-dusky-delta.vercel.app',
    repo: 'https://github.com/aamoos/frontend-todo',
  },
  {
    title: 'weather',
    stack: 'Vue 3 · Vuetify · TypeScript · OpenWeather · Leaflet',
    desc: 'OpenWeatherMap + Leaflet.js로 주요 도시의 실시간 날씨를 지도 라벨로 시각화. 도시 자동완성 검색 제공.',
    image: '/assets/img/portfolio-weather.png',
    demo: 'https://vue3-typescript-openweather.vercel.app',
    repo: 'https://github.com/aamoos/vue3-typescript-openweather',
  },
  {
    title: 'stock',
    stack: 'Vue 3 · Vuetify (FE) · Spring Boot 3 · JPA (BE)',
    desc: '미국 주식 인기차트/실시간 차트/재무제표 조회.',
    image: '/assets/img/portfolio-stock.png',
    demo: '',
    repo: 'https://github.com/aamoos/vue-stock',
  },
  {
    title: 'lotto',
    stack: 'Spring Boot 3.4.5 · JPA · QueryDSL · Thymeleaf',
    desc: '로또 번호 빈도 분석 및 번호 생성기. 매일 자정 동행복권 API로 최신 회차 수집, 상위 15개 빈출 숫자 기반 추천.',
    image: '/assets/img/portfolio-lotto.png',
    demo: '',
    repo: 'https://github.com/aamoos/lotto',
  },
  {
    title: 'backendTask',
    stack: 'Spring Boot · JPA · JWT',
    desc: '백엔드 과제 모음: REST API, 인증, DB 모델링/CRUD, 게시판 등.',
    image: '/assets/img/portfolio-backendTask.png',
    demo: '',
    repo: 'https://github.com/aamoos/backendTask',
  },
  {
    title: 'favorite-song',
    stack: 'Vue 3 · Tailwind · Spring Boot · JPA · OAuth2/JWT',
    desc: '애창곡 검색/즐겨찾기, OpenAPI 기반 노래 검색, 유튜브 연결, 소셜 로그인. Android WebView 하이브리드 앱.',
    image: '/assets/img/portfolio-favoritesong.png',
    repo: 'https://github.com/aamoos/favorite-song',
  },
  {
    title: 'Hellzzang',
    stack: 'Vue 3 · SCSS · Bootstrap5 · Spring Boot · JPA',
    desc: '헬스 커뮤니티/콘텐츠. 운동 계획/캘린더 기록, 차트, 광고 이미지 스와이퍼, 커뮤니티/상품 화면.',
    image: '/assets/img/portfolio-hellzzang.png',
    demo: '',
    repo: 'https://github.com/aamoos/hellzzang_frontend',
  },
  {
    title: 'Travel',
    stack: 'Spring Boot · JPA · Thymeleaf · Bootstrap',
    desc: '스토리(사진/텍스트) 기록 반응형 웹. 이미지 뷰어, 멀티파일 업로드, CRUD.',
    image: '/assets/img/portfolio-travel.jpg',
    demo: '',
    repo: 'https://github.com/aamoos/travel',
  },
  {
    title: 'Chats',
    stack: 'Spring Boot · JPA · Thymeleaf · Firebase Push',
    desc: '로그인/회원가입, 푸시 알림, 친구 추가, 채팅(실시간 소켓 제외) 기능.',
    image: '/assets/img/portfolio-chats.png',
    demo: '',
    repo: 'https://github.com/aamoos/chats',
  },
  {
    title: 'mathematics-workbook',
    stack: 'JavaScript · jQuery',
    desc: '학원 수업용 랜덤 수학 문제집(덧셈/곱셈 중심). 100문제 제한시간 채점, 오답 감점.',
    image: '/assets/img/portfolio-mathematics-workbook.gif',
    demo: 'https://mathematics-workbook.vercel.app',
    repo: 'https://github.com/aamoos/mathematics-workbook',
  },
]
