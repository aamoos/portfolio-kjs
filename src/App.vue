<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useTheme } from 'vuetify'
import {
  about,
  careerDuration,
  companies,
  featuredSide,
  featuredWork,
  heroSkills,
  highlights,
  isWebUrl,
  links,
  navigation,
  otherSide,
  otherWork,
  skillGroups,
} from './data/portfolio'
import type { WorkProject } from './data/portfolio'

const theme = useTheme()
const isDark = computed(() => theme.global.current.value.dark)
const menuOpen = ref(false)
const active = ref('home')
const showWork = ref(false)
const showSide = ref(false)
const selected = ref<WorkProject | null>(null)
const dialog = ref(false)
const duration = ref(careerDuration())
const work = computed(() =>
  showWork.value ? [...featuredWork, ...otherWork] : featuredWork,
)
const side = computed(() =>
  showSide.value ? [...featuredSide, ...otherSide] : featuredSide,
)
let observer: IntersectionObserver | undefined
let timer: ReturnType<typeof setInterval> | undefined
let frame = 0
let projectTrigger: HTMLElement | null = null
const reduceMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function navigate(id: string) {
  menuOpen.value = false
  const section = document.getElementById(id)
  section?.focus({ preventScroll: true })
  section?.scrollIntoView({
    behavior: reduceMotion() ? 'instant' : 'smooth',
    block: 'start',
  })
  history.replaceState(null, '', `#${id}`)
  active.value = id
}
function updateActive() {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = 0
    const threshold = window.innerHeight * 0.3
    const current = [...navigation]
      .reverse()
      .find(
        (n) =>
          (document.getElementById(n.id)?.getBoundingClientRect().top ??
            Infinity) <= threshold,
      )
    active.value =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4
        ? 'contact'
        : (current?.id ?? 'home')
  })
}
function openProject(project: WorkProject) {
  projectTrigger =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null
  selected.value = project
  dialog.value = true
}
function restoreProjectFocus() {
  projectTrigger?.focus({ preventScroll: true })
}
function showHighlight(id: string) {
  const project = featuredWork.find((p) => p.id === id)
  if (project) openProject(project)
}
function toggleTheme() {
  const name = isDark.value ? 'light' : 'dark'
  theme.change(name)
  try {
    localStorage.setItem('portfolio-theme', name)
  } catch {
    /* Storage may be unavailable. */
  }
}
async function toggleMore(kind: 'work' | 'side') {
  const flag = kind === 'work' ? showWork : showSide
  const collapsing = flag.value
  flag.value = !flag.value
  await nextTick()
  if (collapsing) navigate(kind)
}
onMounted(() => {
  try {
    const saved = localStorage.getItem('portfolio-theme')
    theme.change(
      saved === 'dark' || saved === 'light'
        ? saved
        : window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light',
    )
  } catch {
    /* Use the configured default theme. */
  }
  observer = new IntersectionObserver(updateActive, {
    threshold: [0, 0.25, 0.5, 1],
  })
  navigation.forEach((n) => {
    const el = document.getElementById(n.id)
    if (el) observer!.observe(el)
  })
  window.addEventListener('scroll', updateActive, { passive: true })
  window.addEventListener('resize', updateActive)
  timer = setInterval(() => {
    duration.value = careerDuration()
  }, 60_000)
  const hash = location.hash.slice(1)
  if (navigation.some((n) => n.id === hash)) nextTick(() => navigate(hash))
  updateActive()
})
onUnmounted(() => {
  observer?.disconnect()
  window.removeEventListener('scroll', updateActive)
  window.removeEventListener('resize', updateActive)
  if (timer) clearInterval(timer)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <v-app>
    <a href="#main" class="skip-link">본문 바로가기</a>
    <v-app-bar elevation="0" class="app-header" height="72">
      <div class="header-inner">
        <a class="brand" href="#home" @click.prevent="navigate('home')"
          >김재성<span>BACKEND DEVELOPER</span></a
        >
        <nav class="desktop-nav" aria-label="주요 메뉴">
          <a
            v-for="item in navigation"
            :key="item.id"
            :href="`#${item.id}`"
            :aria-current="active === item.id ? 'location' : undefined"
            @click.prevent="navigate(item.id)"
            >{{ item.label }}</a
          >
        </nav>
        <div class="header-actions">
          <v-btn
            :icon="isDark ? 'mdi-weather-sunny' : 'mdi-weather-night'"
            variant="text"
            :aria-label="isDark ? '라이트 모드로 전환' : '다크 모드로 전환'"
            @click="toggleTheme"
          />
          <v-btn
            class="mobile-menu"
            icon="mdi-menu"
            variant="text"
            aria-label="메뉴 열기"
            aria-controls="mobile-navigation"
            :aria-expanded="menuOpen"
            @click="menuOpen = true"
          />
        </div>
      </div>
    </v-app-bar>
    <v-dialog v-model="menuOpen" max-width="420" aria-label="주요 메뉴">
      <v-card>
        <v-card-title class="d-flex align-center justify-space-between"
          >메뉴<v-btn
            icon="mdi-close"
            variant="text"
            aria-label="메뉴 닫기"
            @click="menuOpen = false"
        /></v-card-title>
        <nav
          id="mobile-navigation"
          aria-label="모바일 주요 메뉴"
          class="mobile-links"
        >
          <a
            v-for="item in navigation"
            :key="item.id"
            :href="`#${item.id}`"
            :aria-current="active === item.id ? 'location' : undefined"
            @click.prevent="navigate(item.id)"
            >{{ item.label }}<span>{{ item.title }}</span></a
          >
        </nav>
      </v-card>
    </v-dialog>

    <v-main id="main" tabindex="-1">
      <section
        id="home"
        class="hero section"
        tabindex="-1"
        aria-labelledby="hero-title"
      >
        <v-container class="content-width">
          <div class="hero-layout">
            <div>
              <p class="eyebrow">JAVA / SPRING BACKEND DEVELOPER</p>
              <h1 id="hero-title">
                안녕하세요,<br /><span class="text-primary">김재성</span>입니다.
              </h1>
              <p class="hero-role">Java / Spring Backend Developer</p>
              <p class="hero-copy">
                Java/Spring 기반 {{ duration.yearNumber }}년 차 백엔드
                개발자입니다.<br />대용량 데이터 처리, 통합인증 시스템, AI
                서비스 및 GIS 플랫폼 개발 경험을 바탕으로 안정적이고 확장 가능한
                서비스를 설계하고 구축합니다.
              </p>
              <div class="tags">
                <span v-for="skill in heroSkills" :key="skill" class="tag">{{
                  skill
                }}</span>
              </div>
              <div class="hero-actions">
                <v-btn
                  color="primary"
                  size="large"
                  href="#work"
                  @click.prevent="navigate('work')"
                  >주요 프로젝트 보기 <v-icon end icon="mdi-arrow-down"
                /></v-btn>
                <v-btn
                  variant="outlined"
                  size="large"
                  :href="links.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  prepend-icon="mdi-github"
                  >GitHub</v-btn
                >
                <v-btn
                  variant="text"
                  size="large"
                  href="#contact"
                  @click.prevent="navigate('contact')"
                  >연락하기</v-btn
                >
              </div>
            </div>
            <aside class="profile-panel" aria-label="프로필">
              <img
                src="/assets/img/me.JPG"
                alt="김재성 프로필 사진"
                class="profile-photo"
                width="240"
                height="280"
                fetchpriority="high"
              />
              <p class="profile-name">김재성 <span>Backend Developer</span></p>
              <div class="profile-stat">
                <strong>{{ duration.years }}년 {{ duration.months }}개월</strong
                ><span>Java / Spring 개발 경력</span>
              </div>
              <p class="profile-caption">Backend · Authentication · AI · GIS</p>
            </aside>
          </div>
        </v-container>
      </section>

      <section
        id="about"
        class="section"
        tabindex="-1"
        aria-labelledby="about-title"
      >
        <v-container class="content-width section-split">
          <div>
            <p class="eyebrow">01 / ABOUT</p>
            <h2 id="about-title">설계부터 운영까지</h2>
            <p class="section-intro">
              서비스 전체 흐름을 이해하고<br />안정적인 시스템을 만듭니다.
            </p>
          </div>
          <div class="about-copy">
            <p v-for="paragraph in about" :key="paragraph">{{ paragraph }}</p>
          </div>
        </v-container>
      </section>

      <section
        id="highlights"
        class="section section-muted"
        tabindex="-1"
        aria-labelledby="highlights-title"
      >
        <v-container class="content-width">
          <p class="eyebrow">02 / HIGHLIGHTS</p>
          <h2 id="highlights-title">핵심 성과</h2>
          <p class="section-intro">
            데이터 처리, 인증, AI 서비스에서 만든 변화
          </p>
          <div class="grid grid-three">
            <v-card
              v-for="item in highlights"
              :key="item.title"
              variant="outlined"
              class="feature-card"
            >
              <strong class="metric text-primary">{{ item.value }}</strong>
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
              <v-btn
                variant="text"
                color="primary"
                class="card-link"
                @click="showHighlight(item.project)"
                :aria-label="`${item.title} 프로젝트 상세보기`"
                >사례 보기<v-icon end icon="mdi-arrow-top-right"
              /></v-btn>
            </v-card>
          </div>
        </v-container>
      </section>

      <section
        id="skills"
        class="section"
        tabindex="-1"
        aria-labelledby="skills-title"
      >
        <v-container class="content-width">
          <p class="eyebrow">03 / SKILLS</p>
          <h2 id="skills-title">기술 스택</h2>
          <p class="section-intro">서비스 개발과 운영에 활용한 기술</p>
          <div class="grid grid-two">
            <v-card
              v-for="(group, i) in skillGroups"
              :key="group.title"
              variant="outlined"
              class="skill-card"
              ><div class="skill-heading">
                <span class="text-primary">{{
                  String(i + 1).padStart(2, '0')
                }}</span>
                <h3>{{ group.title }}</h3>
              </div>
              <div class="tags">
                <span v-for="skill in group.skills" :key="skill" class="tag">{{
                  skill
                }}</span>
              </div></v-card
            >
          </div>
        </v-container>
      </section>

      <section
        id="career"
        class="section section-muted"
        tabindex="-1"
        aria-labelledby="career-title"
      >
        <v-container class="content-width section-split">
          <div>
            <p class="eyebrow">04 / CAREER</p>
            <h2 id="career-title">회사 경력</h2>
            <p class="section-intro">
              총 {{ duration.years }}년 {{ duration.months }}개월 ·
              {{ duration.yearNumber }}년 차
            </p>
            <p class="small-note">
              {{ duration.asOf }} 기준 · 재직 월 포함, 공백 제외
            </p>
          </div>
          <ol class="career-timeline">
            <li v-for="company in companies" :key="company.name">
              <p class="eyebrow">
                {{ company.start.replace('-', '.') }} ~
                {{ company.end?.replace('-', '.') ?? '현재' }}
              </p>
              <h3>{{ company.name }}</h3>
              <p class="career-role">{{ company.role }}</p>
              <ul class="detail-list">
                <li v-for="duty in company.duties" :key="duty">{{ duty }}</li>
              </ul>
            </li>
          </ol>
        </v-container>
      </section>

      <section
        id="work"
        class="section"
        tabindex="-1"
        aria-labelledby="work-title"
      >
        <v-container class="content-width">
          <p class="eyebrow">05 / WORK PROJECTS</p>
          <h2 id="work-title">주요 실무 프로젝트</h2>
          <p class="section-intro">
            업무의 복잡함을 풀고, 운영의 안정성을 높인 경험
          </p>
          <div id="work-projects" class="grid grid-three">
            <button
              v-for="(project, i) in work"
              :key="project.id"
              class="project-card"
              @click="openProject(project)"
              :aria-label="`${project.title} 상세보기`"
            >
              <span class="project-index"
                >{{ String(i + 1).padStart(2, '0') }} /
                {{ project.company }}</span
              >
              <h3>{{ project.title }}</h3>
              <span class="project-period">{{ project.period }}</span>
              <p>{{ project.description }}</p>
              <div class="tags">
                <span
                  v-for="skill in project.stack.split(' · ').slice(0, 4)"
                  :key="skill"
                  class="tag"
                  >{{ skill }}</span
                >
              </div>
              <span class="project-more text-primary"
                >상세보기 <v-icon icon="mdi-arrow-top-right" size="18"
              /></span>
            </button>
          </div>
          <div class="more-action">
            <v-btn
              variant="outlined"
              :aria-expanded="showWork"
              aria-controls="work-projects"
              @click="toggleMore('work')"
              >{{
                showWork
                  ? '대표 프로젝트만 보기'
                  : `전체 프로젝트 보기 (+${otherWork.length})`
              }}</v-btn
            >
          </div>
        </v-container>
      </section>

      <section
        id="side"
        class="section section-muted"
        tabindex="-1"
        aria-labelledby="side-title"
      >
        <v-container class="content-width">
          <p class="eyebrow">06 / SIDE PROJECTS</p>
          <h2 id="side-title">개인 프로젝트</h2>
          <p class="section-intro">일상의 아이디어를 실제 서비스로</p>
          <div id="side-projects" class="grid grid-three">
            <v-card
              v-for="project in side"
              :key="project.id"
              variant="outlined"
              class="side-card"
            >
              <img
                v-if="project.image"
                :src="project.image"
                :alt="`${project.title} ${project.imageNote ?? '화면'}`"
                loading="lazy"
                width="600"
                height="320"
                class="side-image"
              />
              <div v-else class="side-placeholder" aria-hidden="true">
                <v-icon icon="mdi-chart-timeline-variant" size="64" /><span
                  >월배당 자산 시뮬레이터</span
                >
              </div>
              <div class="side-body">
                <p v-if="project.imageNote" class="small-note">
                  {{ project.imageNote }}
                </p>
                <h3>{{ project.title }}</h3>
                <p>{{ project.desc }}</p>
                <p v-if="project.stack" class="small-note">
                  {{ project.stack }}
                </p>
                <div
                  v-if="isWebUrl(project.demo) || isWebUrl(project.repo)"
                  class="side-links"
                >
                  <v-btn
                    v-if="isWebUrl(project.demo)"
                    :href="project.demo"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="tonal"
                    color="primary"
                    :aria-label="`${project.title} 데모 (새 창)`"
                    >데모<v-icon end icon="mdi-open-in-new" /></v-btn
                  ><v-btn
                    v-if="isWebUrl(project.repo)"
                    :href="project.repo"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="text"
                    prepend-icon="mdi-github"
                    :aria-label="`${project.title} GitHub (새 창)`"
                    >코드</v-btn
                  >
                </div>
              </div>
            </v-card>
          </div>
          <div class="more-action">
            <v-btn
              variant="outlined"
              :aria-expanded="showSide"
              aria-controls="side-projects"
              @click="toggleMore('side')"
              >{{
                showSide
                  ? '주요 개인 프로젝트만 보기'
                  : `개인 프로젝트 더보기 (+${otherSide.length})`
              }}</v-btn
            >
          </div>
        </v-container>
      </section>

      <section
        id="contact"
        class="section"
        tabindex="-1"
        aria-labelledby="contact-title"
      >
        <v-container class="content-width section-split">
          <div>
            <p class="eyebrow">07 / CONTACT</p>
            <h2 id="contact-title">함께 만드는 다음 서비스</h2>
            <p class="section-intro">
              협업 제안이나 문의가 있다면 연락 주세요.
            </p>
          </div>
          <div class="contact-links">
            <a :href="links.email"
              ><v-icon icon="mdi-email-outline" /><span
                >이메일<strong>aamoos@naver.com</strong></span
              ><v-icon icon="mdi-arrow-top-right" /></a
            ><a :href="links.github" target="_blank" rel="noopener noreferrer"
              ><v-icon icon="mdi-github" /><span
                >GitHub<strong>github.com/aamoos</strong></span
              ><v-icon icon="mdi-arrow-top-right" /></a
            ><a :href="links.blog" target="_blank" rel="noopener noreferrer"
              ><v-icon icon="mdi-post-outline" /><span
                >기술 블로그<strong>aamoos.tistory.com</strong></span
              ><v-icon icon="mdi-arrow-top-right"
            /></a>
          </div>
        </v-container>
      </section>
    </v-main>
    <v-footer class="footer"
      ><v-container class="content-width"
        >© {{ duration.asOf.slice(0, 4) }} 김재성 · Backend
        Developer</v-container
      ></v-footer
    >
    <v-btn
      v-show="active !== 'home'"
      class="back-top"
      color="primary"
      icon="mdi-arrow-up"
      aria-label="맨 위로 이동"
      @click="navigate('home')"
    />

    <v-dialog
      v-model="dialog"
      max-width="900"
      scrollable
      aria-labelledby="project-dialog-title"
      @after-leave="restoreProjectFocus"
    >
      <v-card v-if="selected" class="project-dialog">
        <div class="dialog-header">
          <div>
            <p class="eyebrow">{{ selected.company }}</p>
            <h2 id="project-dialog-title">{{ selected.title }}</h2>
            <p class="project-period">{{ selected.period }}</p>
          </div>
          <v-btn
            icon="mdi-close"
            variant="text"
            aria-label="프로젝트 상세 닫기"
            @click="dialog = false"
          />
        </div>
        <v-card-text
          class="dialog-body"
          tabindex="0"
          role="region"
          aria-label="프로젝트 상세 내용"
          ><h3>프로젝트 개요</h3>
          <p>{{ selected.description }}</p>
          <h3>담당 업무</h3>
          <ul class="detail-list">
            <li v-for="bullet in selected.bullets" :key="bullet">
              {{ bullet }}
            </li>
          </ul>
          <template v-if="selected.cases?.length"
            ><h3>기술적 문제 및 해결 과정</h3>
            <article
              v-for="study in selected.cases"
              :key="study.title"
              class="case-study"
            >
              <h4>{{ study.title }}</h4>
              <dl>
                <dt>문제 상황</dt>
                <dd>{{ study.problem }}</dd>
                <template v-if="study.cause"
                  ><dt>원인 분석</dt>
                  <dd>{{ study.cause }}</dd></template
                >
                <dt>해결 방법</dt>
                <dd>{{ study.solution }}</dd>
                <dt>개선 결과</dt>
                <dd>{{ study.result }}</dd>
              </dl>
            </article></template
          >
          <template v-if="selected.outcomes?.length"
            ><h3>주요 성과</h3>
            <ul class="detail-list">
              <li v-for="outcome in selected.outcomes" :key="outcome">
                {{ outcome }}
              </li>
            </ul></template
          >
          <h3>기술 스택</h3>
          <div class="tags">
            <span
              v-for="skill in selected.stack.split(' · ')"
              :key="skill"
              class="tag"
              >{{ skill }}</span
            >
          </div>
        </v-card-text>
        <v-card-actions class="dialog-actions"
          ><v-btn variant="tonal" color="primary" @click="dialog = false"
            >닫기</v-btn
          ></v-card-actions
        >
      </v-card>
    </v-dialog>
  </v-app>
</template>
