import { legacySide, legacyWork } from './legacy'

export interface CaseStudy {
  title: string
  problem: string
  cause?: string
  solution: string
  result: string
}
export interface WorkProject {
  id: string
  title: string
  company: string
  period: string
  description: string
  bullets: string[]
  stack: string
  outcomes?: string[]
  cases?: CaseStudy[]
}
export const links = {
  github: 'https://github.com/aamoos',
  blog: 'https://aamoos.tistory.com',
  email: 'mailto:aamoos@naver.com',
}
export const navigation = [
  { id: 'home', label: 'Home', title: '메인' },
  { id: 'about', label: 'About', title: '소개' },
  { id: 'highlights', label: 'Highlights', title: '핵심 성과' },
  { id: 'skills', label: 'Skills', title: '기술 스택' },
  { id: 'career', label: 'Career', title: '회사 경력' },
  { id: 'work', label: 'Work Projects', title: '실무 프로젝트' },
  { id: 'side', label: 'Side Projects', title: '개인 프로젝트' },
  { id: 'contact', label: 'Contact', title: '연락처' },
]
export const heroSkills = [
  'Java',
  'Spring Boot',
  'JPA',
  'PostgreSQL',
  'Docker',
  'OIDC',
  'AI / LLM',
]
export const about = [
  'Java/Spring 기반의 백엔드 개발자로 공공기관 및 대기업 업무 시스템, GIS 상권분석 플랫폼, AI 서비스 등 다양한 프로젝트를 수행했습니다.',
  '요구사항 분석부터 DB 설계, API 개발, 배포 및 운영까지 서비스 개발 전반을 경험했으며, 대용량 데이터 처리와 성능 최적화, 외부 시스템 연동 및 운영 장애 해결에 강점을 가지고 있습니다.',
  '최근에는 LLM 기반 AI 매칭 서비스와 벡터 검색 시스템을 개발하고, OIDC 기반 통합인증 서버 및 공통 인증 라이브러리를 설계·구축했습니다.',
  'Docker, Jenkins, Nginx 기반의 배포 환경 구축 및 운영 경험을 바탕으로 서비스의 안정성과 유지보수성을 함께 고려하며 개발합니다.',
]
export const highlights = [
  {
    value: '4배',
    title: '대용량 데이터 처리 성능 개선',
    description: '50만 건 이상의 주소 데이터 정제 및 처리 구조 개선',
    project: 'address',
  },
  {
    value: '50%',
    title: '서비스 배포 시간 단축',
    description:
      'Spring MVC → Spring Boot 마이그레이션과 WAR → 실행형 JAR 배포 구조 전환',
    project: 'migration',
  },
  {
    value: '3개 → 1개',
    title: 'AI 모델 중복 제거',
    description: 'AI 매칭 및 추천근거 서비스 통합으로 중복 SBERT 모델 축소',
    project: 'apollo',
  },
  {
    value: 'OIDC',
    title: '통합인증 시스템 구축',
    description:
      'Spring Authorization Server 기반 인가 서버 및 외부 시스템 연계 구조 설계',
    project: 'oidc',
  },
  {
    value: 'Java 8~21',
    title: '공통 인증 라이브러리 개발',
    description:
      '레거시부터 최신 Spring Boot 환경까지 지원하는 인증 모듈 설계 및 배포',
    project: 'oidc',
  },
  {
    value: 'CI/CD',
    title: '배포 자동화 및 운영 환경 구축',
    description:
      'Docker, Podman, Jenkins, Nginx 기반 개발·운영 환경 구성 및 배포 자동화',
    project: 'apollo',
  },
]
export const skillGroups = [
  {
    title: 'Backend',
    skills: [
      'Java',
      'Spring Boot',
      'Spring MVC',
      'Spring Security',
      'Spring Data JPA',
      'QueryDSL',
      'MyBatis',
      'Python',
      'FastAPI',
    ],
  },
  {
    title: 'Database',
    skills: [
      'PostgreSQL',
      'PostGIS',
      'MySQL',
      'MariaDB',
      'Oracle',
      'Tibero',
      'Milvus',
    ],
  },
  {
    title: 'Infrastructure / DevOps',
    skills: [
      'Linux',
      'Docker',
      'Docker Compose',
      'Podman',
      'Jenkins',
      'Nginx',
      'Git',
      'SVN',
    ],
  },
  {
    title: 'Authentication / Security',
    skills: ['OAuth2', 'OIDC', 'JWT', 'SSO', 'Spring Authorization Server'],
  },
  {
    title: 'AI / Search',
    skills: ['vLLM', 'SBERT', 'Embedding', 'Vector Search'],
  },
  {
    title: 'Frontend',
    skills: [
      'React',
      'Next.js',
      'Vue.js',
      'TypeScript',
      'JavaScript',
      'JSP',
      'jQuery',
    ],
  },
  {
    title: 'GIS',
    skills: ['GeoServer', 'OpenLayers', 'Leaflet.js', 'Kakao Maps API'],
  },
  {
    title: 'Certificates',
    skills: ['정보처리기사 (2021.06)', 'SQLD (2022.06)'],
  },
]
export const companies = [
  {
    name: '주식회사 오픈메이트',
    start: '2021-09',
    end: null,
    role: '솔루션개발팀 / 책임연구원',
    duties: [
      'Java/Spring 기반 백엔드 서비스 설계 및 개발',
      'AI 플랫폼 및 OIDC 통합인증 시스템 구축',
      '대용량 데이터 처리 및 SQL 성능 최적화',
      'GIS 기반 상권분석 및 점포관리 솔루션 개발',
      'CI/CD 구축 및 서비스 운영',
      '사내 개발 인프라 및 형상관리 서버 관리',
    ],
  },
  {
    name: '주식회사 씽크트리',
    start: '2018-01',
    end: '2021-06',
    role: '개발사업본부 / 매니저',
    duties: [
      '기업용 웹 서비스 및 백엔드 API 개발',
      '전자계약 및 이커머스 시스템 구축',
      '외부 API, PG 결제 및 인증 시스템 연동',
      '하이브리드 모바일 앱 및 관리자 시스템 개발',
      '레거시 시스템 리팩토링 및 성능 개선',
    ],
  },
]

// Count employment calendar months inclusively, excluding gaps.
// 2026-12: 42 months at ThinkTree + 64 at Openmate = 8 years 10 months.
export function careerDuration(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: 'numeric',
  }).formatToParts(date)
  const year = Number(parts.find((p) => p.type === 'year')!.value)
  const month = Number(parts.find((p) => p.type === 'month')!.value)
  const current = year * 12 + month - 1
  const index = (value: string) => {
    const [y, m] = value.split('-').map(Number)
    return y! * 12 + m! - 1
  }
  const months = companies.reduce(
    (sum, c) =>
      sum +
      Math.max(
        0,
        Math.min(c.end ? index(c.end) : current, current) - index(c.start) + 1,
      ),
    0,
  )
  return {
    years: Math.floor(months / 12),
    months: months % 12,
    yearNumber: Math.floor(months / 12) + 1,
    asOf: `${year}.${String(month).padStart(2, '0')}`,
  }
}

const existing = (title: string) => legacyWork.find((p) => p.title === title)!
export const featuredWork: WorkProject[] = [
  {
    id: 'oidc',
    title: 'ASK OIDC 통합인증 시스템',
    company: '한국과학기술정보연구원(KISTI)',
    period: '상위 APOLLO 고도화 프로젝트: 2026.05 ~ 진행 중',
    description:
      'KISTI APOLLO 고도화 프로젝트의 통합인증 업무. 서로 다른 Java·Spring 환경의 외부 시스템을 공통 인증 체계로 연계합니다.',
    stack:
      'Java · Spring Boot · Spring Security · Spring Authorization Server · OAuth2 · OIDC · JWT',
    bullets: [
      'Spring Authorization Server 기반 OIDC 인가 서버 설계 및 구현',
      'ID Token 발급 및 사용자 인증 정보 연계',
      'Back-Channel Logout 및 Outbox 기반 통지 재시도 구현',
      '통합인증 데이터 모델 설계',
      'Java 8 기반 공통 인증 Core와 Spring MVC·Spring Boot Starter 라이브러리 분리',
      'Spring Boot 2.7~4.x 환경 연계 지원',
      '외부 기관 연동 가이드 작성 및 공통 라이브러리 배포',
      '브라우저·서버 통신 경로 분리 및 토큰 발급자 검증 유지',
      '통합 회원탈퇴 및 외부 연계 시스템 탈퇴 통지 구현',
    ],
    cases: [
      {
        title: '레거시와 최신 환경의 인증 호환성',
        problem:
          '서로 다른 Java·Spring 버전의 연계 시스템에 동일한 인증 체계가 필요했습니다.',
        cause: '연계 시스템별 Java·Spring 실행 환경의 차이',
        solution:
          '공통 Core 모듈과 프레임워크별 연계 모듈을 분리하고 Spring MVC 및 Spring Boot Starter 라이브러리로 배포했습니다.',
        result:
          '레거시 Java 8부터 최신 Spring Boot 환경까지 공통 인증 체계를 연계했습니다.',
      },
    ],
  },
  {
    id: 'apollo',
    title: 'KISTI APOLLO AI 플랫폼 구축 및 고도화',
    company: '한국과학기술정보연구원(KISTI)',
    period: '2025.08 ~ 2025.09 / 2026.05 ~ 진행 중',
    description:
      '공공 R&D 사업화 유망성 분석과 기업·과제·특허 매칭을 지원하는 AI 플랫폼입니다.',
    stack:
      'Spring Boot · Spring Security · JPA · QueryDSL · MySQL · Python · FastAPI · vLLM · Milvus · React · TypeScript · Vite · Jenkins · Podman',
    bullets: [
      'Milvus 기반 기업·과제·특허 벡터 검색 및 LLM 재채점 추천 시스템 개발',
      '기존 임베딩 재사용 및 사용자 입력에 따른 재임베딩 처리',
      'LLM 프롬프트·입력 데이터 최적화 및 구조화 출력 방식 개선',
      'FastAPI 기반 AI 추론 서버 인증 프록시 개발',
      'RSA 기반 JWT 발급·검증',
      'AI 분석 진행 상태 조회 API 및 화면 구현',
      'Open API 개발자 포털 및 API Key 관리',
      'AI 분석 설정 DB화, 캐시 무효화, DB 커넥션 풀 및 TTL 캐시 적용',
      'Jenkins 기반 개발·운영 배포 자동화',
      'GPU 환경 CUDA 라이브러리 의존성 충돌 해결',
      'AI 분석 중복 호출 및 PDF 뷰어 워커 로딩 오류 해결',
    ],
    outcomes: ['중복 SBERT 모델 3개 → 1개 축소'],
    cases: [
      {
        title: 'AI 매칭 서비스의 중복 모델',
        problem: 'AI 매칭과 추천근거 서비스가 SBERT 모델을 중복 사용했습니다.',
        cause: '분리 운영되는 서비스의 중복 모델 로딩',
        solution: 'AI 매칭 및 추천근거 서비스를 통합했습니다.',
        result: '중복 SBERT 모델을 3개에서 1개로 축소했습니다.',
      },
      {
        title: 'Nginx·Node.js 응답 데이터 유실',
        problem:
          '이중화 서버 전환 중 일부 이미지가 정상적으로 표시되지 않았습니다.',
        cause:
          'WAS 직접 요청과 Nginx 경유 요청의 응답 크기를 비교하고 Node.js·Nginx의 연결 유지 설정 문제를 확인했습니다.',
        solution: 'Node.js와 Nginx 간 연결 유지 설정을 개선했습니다.',
        result: '응답 데이터 유실을 해결하고 정상 응답을 확인했습니다.',
      },
    ],
  },
  {
    id: 'hr',
    title: '오픈메이트 HR 시스템',
    company: '오픈메이트',
    period: '2026.06 ~ 2026.08',
    description:
      '사내 근태·연차·전자결재 업무를 통합하고 BrityWorks와 연동하는 HR 시스템입니다.',
    stack:
      'Spring Boot · MyBatis · PostgreSQL · React · Next.js · TypeScript · TanStack Query · BrityWorks Open API',
    bullets: [
      '사내 근태·연차·전자결재 시스템 개발',
      'BrityWorks 전자결재 API 연동',
      '결재선 유효성 및 재직 상태 검증',
      '외부 API 호출 실패 시 트랜잭션 롤백 처리',
      '연차 자동 부여 배치 멱등성 분석',
      '연차사용촉진 대상자 관리 및 자동 배정 알고리즘 개발',
      '주말·공휴일·기존 휴가 계획을 고려한 연차 자동 배정',
      '스케줄러 기반 전자결재 자동 상신',
      '직원별 통지서 발송 및 열람 이력 관리',
    ],
    cases: [
      {
        title: '전자결재 실패 시 연차 정합성',
        problem:
          '외부 전자결재 실패 후에도 휴가 신청·예약 데이터가 남아 잔여 연차가 불일치했습니다.',
        cause: '기존 예외 처리 방식과 트랜잭션 범위를 분석했습니다.',
        solution:
          '결재 API 요청 실패 시 관련 데이터가 함께 롤백되도록 트랜잭션 예외 처리를 개선했습니다.',
        result: '결재 실패에 따른 잔여 연차 불일치 문제를 해결했습니다.',
      },
    ],
  },
  {
    ...existing('GS 리테일 GIS Backend System API'),
    id: 'address',
    title: 'GS리테일 대용량 주소정제 API',
    description: '대용량 주소 데이터의 정제 및 처리를 위한 백엔드 API입니다.',
    bullets: [
      '대용량 주소정제 API 개발',
      '외부 JAR 의존성 제거',
      '주소 전처리 및 파싱 알고리즘 개선',
      '소켓 통신 모듈 구축',
      '임베디드 방식으로 처리 구조 개선',
    ],
    outcomes: ['50만 건 이상 주소 데이터 처리 속도 기존 대비 4배 이상 향상'],
    cases: [
      {
        title: '대용량 주소 데이터 처리 성능',
        problem: '50만 건 이상 주소 데이터의 처리 성능 개선이 필요했습니다.',
        solution:
          '외부 JAR 의존성을 제거하고 주소 전처리·파싱, 소켓 통신 및 임베디드 처리 구조를 개선했습니다.',
        result: '기존 대비 처리 속도를 4배 이상 향상했습니다.',
      },
    ],
  },
  {
    ...existing('경찰청 국유재산 정보시스템'),
    id: 'police',
    period: '2025.10 ~ 2026.05',
    description:
      '경찰청 소관 국유재산의 취득·처분·관리를 지원하는 업무 시스템입니다.',
    bullets: [
      '국유재산 취득·처분·관리 업무 개발',
      '복잡한 업무 규칙 및 데이터 정합성 검증',
      'RAONK 기반 대용량 다중 파일 관리',
      'TOAST UI Grid 기반 대규모 데이터 렌더링 최적화',
      '시스템 고도화 및 안정화',
    ],
  },
  {
    ...existing('주소정제 지오코딩 서비스 마이그레이션'),
    id: 'migration',
    bullets: [
      'Spring MVC에서 Spring Boot로 마이그레이션',
      'XML 설정을 Java Config로 전환',
      'MyBatis 구조 리팩토링 및 SQL 성능 점검',
      'WAR 기반 배포에서 실행형 JAR 방식으로 전환',
      '주소 자동완성·좌표 변환 기능 이전 및 예외 처리 개선',
    ],
    outcomes: ['배포 소요 시간 50% 이상 단축'],
  },
]
const replaced = [
  '경찰청 국유재산 정보시스템',
  '한국과학기술정보연구원(KISTI) APOLLO LLM',
  'GS 리테일 GIS Backend System API',
  '주소정제 지오코딩 서비스 마이그레이션',
]
export const otherWork: WorkProject[] = legacyWork.filter(
  (p) => !replaced.includes(p.title),
)
export interface SideProject {
  title: string
  stack: string
  desc: string
  image: string
  imageNote?: string
  demo?: string
  repo: string
  id: string
}
const titles: Record<string, string> = {
  stock: '미국 주식 정보 조회 서비스',
  'favorite-song': '애창곡 검색 및 관리 서비스',
  Hellzzang: '운동 기록 및 헬스 커뮤니티',
  weather: '지도 기반 실시간 날씨 서비스',
  todo: '학습 일정 기록 서비스',
  lotto: '로또 번호 통계 분석',
  backendTask: '백엔드 API 구현 모음',
  Travel: '여행 이야기 기록 서비스',
  Chats: '친구 관리 및 메시지 서비스',
  'mathematics-workbook': '랜덤 수학 문제집',
}
const side = legacySide.map((p) => ({
  ...p,
  id: p.title,
  title: titles[p.title] ?? p.title,
  desc:
    p.title === 'todo'
      ? '일별 학습 여부를 기록하고 수강 일정을 관리하는 서비스'
      : p.desc,
}))
export const featuredSide: SideProject[] = [
  {
    id: 'dividend',
    title: '월배당 자산 시뮬레이터',
    desc: '월 적립금, 배당 재투자, 계좌별 세율, ETF 분배율 등을 반영하여 장기 자산 변화를 시뮬레이션하고 비교하는 웹 서비스',
    stack: '',
    image: '/assets/img/portfolio-dividend.png',
    imageNote: '실제 서비스 화면 · 기본 예시 값으로 계산한 결과',
    repo: 'https://github.com/aamoos/stock',
    demo: 'https://stock-ten-iota.vercel.app/',
  },
  {
    id: 'cookly',
    title: '둘만의 요리 레시피',
    desc: '재료·카테고리로 레시피를 검색하고 사진, 재료, 조리 순서를 기록하는 모바일 레시피북. IndexedDB 기반 로컬 저장, 작성 중 초안 복원, JSON 백업과 PWA 오프라인 사용을 지원합니다.',
    stack:
      'React · TypeScript · Vite · Tailwind CSS · Zustand · IndexedDB · PWA',
    image: '/assets/img/portfolio-cookly.png',
    imageNote: '실제 서비스 화면 · 샘플 레시피',
    repo: 'https://github.com/aamoos/cookly',
    demo: 'https://cookly-mu.vercel.app/',
  },
  {
    id: 'money-note',
    title: '생활가계부',
    desc: '수입·지출과 고정 지출을 기록하고 차트로 소비 흐름을 확인하는 가계부. 주식 관리와 가족 공간을 함께 제공해 가계의 재무 현황을 한곳에서 관리합니다.',
    stack:
      'Next.js · React · TypeScript · Tailwind CSS · Supabase · TanStack Query · Recharts',
    image: '/assets/img/portfolio-money-note.svg',
    imageNote: '가상 데이터로 구성한 예시 화면 · 실제 자산과 무관',
    repo: 'https://github.com/aamoos/MoneyNote',
    demo: 'https://money-note-sandy.vercel.app/',
  },
  ...['stock', 'favorite-song', 'Hellzzang', 'weather'].map((id) =>
    side.find((p) => p.id === id)!,
  ),
]
export const otherSide: SideProject[] = side.filter(
  (p) => !featuredSide.some((f) => f.id === p.id),
)
// Preserve the original address; hide its button until the repository is public or corrected.
const unavailableUrls = new Set([
  'https://github.com/aamoos/frontend-todo',
]) // HTTP 404 for unauthenticated visitors, checked 2026-12-16
export function isWebUrl(value?: string): value is string {
  return !!value && /^https?:\/\//.test(value) && !unavailableUrls.has(value)
}
