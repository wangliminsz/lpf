<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import BackToTop from '../components/BackToTop.vue'
import {
  formatDate,
  formatTime,
  groupItems,
  loadBrief,
  loadBriefs,
  type DailyBrief,
} from './api'

const briefs = ref<DailyBrief[]>([])
const current = ref<DailyBrief | null>(null)
const activeDate = ref('')
const loading = ref(true)
const missing = ref(false)
const menuOpen = ref(false)

function closeMenu() {
  menuOpen.value = false
}

const grouped = computed(() => (current.value ? groupItems(current.value.items) : []))

function readDate(): string {
  return new URLSearchParams(window.location.search).get('date') ?? ''
}

async function openDate(date: string) {
  activeDate.value = date
  window.history.pushState({}, '', date ? `?date=${date}` : window.location.pathname)
  loading.value = true
  missing.value = false
  current.value = await loadBrief(date)
  missing.value = !current.value
  loading.value = false
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function backToList() {
  openDate('')
}

function onPopState() {
  const date = readDate()
  if (date) {
    openDate(date)
  } else {
    activeDate.value = ''
    current.value = null
    missing.value = false
  }
}

onMounted(async () => {
  const date = readDate()
  if (date) {
    await openDate(date)
  } else {
    briefs.value = await loadBriefs()
    loading.value = false
  }
  window.addEventListener('popstate', onPopState)
})
</script>

<template>
  <div class="news">
    <header class="news-header">
      <div class="container news-header__inner">
        <a class="news-brand" href="/">
          <img src="/brand/logo-square.jpg" alt="" width="36" height="36" />
          <span>
            <strong>融通出海</strong>
            <em>GLOBALLINK FROM<br />HONGKONG</em>
          </span>
        </a>
        <nav class="news-nav">
          <a href="/">返回首页</a>
          <a class="news-nav__cta" href="/#contact">预约架构初谈</a>
        </nav>

        <button
          class="menu-toggle"
          type="button"
          :aria-expanded="menuOpen"
          aria-controls="news-mobile-nav"
          :aria-label="menuOpen ? '关闭导航' : '打开导航'"
          @click="menuOpen = !menuOpen"
        >
          <AppIcon :name="menuOpen ? 'close' : 'menu'" :size="22" />
        </button>
      </div>

      <div id="news-mobile-nav" class="mobile-nav" :hidden="!menuOpen">
        <nav aria-label="移动端导航">
          <a href="/" @click="closeMenu">返回首页</a>
          <a href="/news.html" @click="closeMenu">出海资讯</a>
          <a href="/insight.html" @click="closeMenu">洞察</a>
        </nav>
        <a class="btn btn--primary mobile-nav__cta" href="/#contact" @click="closeMenu">预约架构初谈</a>
      </div>
    </header>

    <main class="container news-main">
      <!-- 列表 -->
      <template v-if="!activeDate">
        <div class="news-intro">
          <span class="eyebrow">每日简报</span>
          <h1>出海资讯</h1>
          <p>
            每天从公开来源聚合中国出海企业相关的政策、香港 LPF 与基金、跨境融资、市场资金与合规风险，
            每条附来源与原文链接。仅作信息参考，不构成投资、法律或税务建议。
          </p>
        </div>

        <p v-if="loading" class="news-state">正在加载…</p>
        <p v-else-if="briefs.length === 0" class="news-state">
          暂无可展示的简报。启动 CMS 并发布内容后，这里会按日期倒序出现。
        </p>

        <ul v-else class="news-list">
          <li v-for="brief in briefs" :key="brief.id">
            <button type="button" class="news-card" @click="openDate(brief.date)">
              <span class="news-card__date">{{ formatDate(brief.date) }}</span>
              <span class="news-card__title">{{ brief.headline }}</span>
              <span class="news-card__lead">{{ brief.lead }}</span>
              <span class="news-card__meta">
                {{ brief.items.length }} 条
                <template v-if="brief.items.length">
                  · {{ groupItems(brief.items).map((group) => group.label).join(' / ') }}
                </template>
                <AppIcon name="arrow-right" :size="14" />
              </span>
            </button>
          </li>
        </ul>
      </template>

      <!-- 详情 -->
      <template v-else>
        <button type="button" class="news-back" @click="backToList">
          <AppIcon name="arrow-right" :size="14" />
          返回列表
        </button>

        <p v-if="loading" class="news-state">正在加载…</p>
        <p v-else-if="missing" class="news-state">
          没有找到这一天已发布的简报，可能仍在复核中。
        </p>

        <article v-else-if="current" class="brief">
          <header class="brief__head">
            <span class="brief__date">{{ formatDate(current.date) }}</span>
            <h1>{{ current.headline }}</h1>
            <p class="brief__lead">{{ current.lead }}</p>
          </header>

          <section v-for="group in grouped" :key="group.key" class="brief__group">
            <h2>{{ group.label }}</h2>
            <ul>
              <li v-for="item in group.items" :key="item.title">
                <a :href="item.url" target="_blank" rel="noopener noreferrer">{{ item.title }}</a>
                <p v-if="item.note">{{ item.note }}</p>
                <span class="brief__source">
                  {{ item.source }}
                  <template v-if="item.published"> · {{ formatTime(item.published) }}</template>
                </span>
              </li>
            </ul>
          </section>

          <div class="brief__callout">
            <p v-if="current.takeaway"><strong>建议：</strong>{{ current.takeaway }}</p>
            <p v-if="current.riskNote"><strong>风险：</strong>{{ current.riskNote }}</p>
          </div>

          <p class="brief__note">
            本页内容由「融通出海」自动聚合公开来源并辅助整理，仅用于信息参考，不构成法律、税务、投资、募资或放贷建议；
            来源与事实以原文及官方发布为准。香港 LPF 为基金注册载体，本身并非银行牌照、放债人牌照或 SFC 资产管理牌照。
          </p>
        </article>
      </template>
    </main>

    <BackToTop />
  </div>
</template>

<style scoped>
.news {
  min-height: 100vh;
  background:
    radial-gradient(ellipse 70% 50% at 10% 0%, rgba(201, 162, 92, 0.12), transparent 60%),
    #15110d;
}

.news-header {
  position: sticky;
  top: 0;
  z-index: 20;
  border-bottom: 1px solid rgba(233, 216, 188, 0.1);
  background: rgba(21, 17, 13, 0.9);
  backdrop-filter: blur(16px);
}

.news-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  height: 72px;
}

.news-brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.news-brand img {
  width: 40px;
  height: 40px;
  border-radius: 9px;
  border: 1px solid rgba(201, 162, 92, 0.4);
  box-shadow: 0 8px 18px -12px rgba(0, 0, 0, 0.9);
  object-fit: cover;
}

.news-brand span {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.news-brand strong {
  font-family: var(--font-serif);
  font-size: 1.16rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: var(--color-ink);
}

.news-brand em {
  font-style: normal;
  font-size: 12.5px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--color-muted-foreground);
}

.news-nav {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  font-size: 15px;
  color: var(--color-foreground);
}

.news-nav a:hover {
  color: var(--gold-bright);
}

.news-nav__cta {
  padding: 8px 16px;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(201, 162, 92, 0.5);
  color: var(--gold-bright);
}

.menu-toggle {
  display: none;
  width: 42px;
  height: 42px;
  place-items: center;
  border-radius: 10px;
  border: 1px solid var(--color-border-strong);
  color: var(--color-ink);
}

.mobile-nav {
  display: none;
}

.news-main {
  padding-block: clamp(2.5rem, 2rem + 4vw, 4.5rem) var(--space-16);
}

.news-intro h1 {
  margin-top: 14px;
  font-family: var(--font-serif);
  font-size: clamp(2rem, 1.6rem + 1.6vw, 2.8rem);
  color: var(--color-ink);
}

.news-intro p {
  margin-top: var(--space-4);
  max-width: 62ch;
  font-size: 16.5px;
  line-height: 2;
  color: var(--color-muted-foreground);
}

.news-state {
  margin-top: var(--space-8);
  padding: var(--space-5);
  border-radius: var(--radius-md);
  border: 1px dashed rgba(201, 162, 92, 0.3);
  font-size: 15px;
  color: var(--color-muted-foreground);
}

.news-list {
  display: grid;
  gap: var(--space-3);
  margin-top: var(--space-8);
}

.news-card {
  display: grid;
  gap: 8px;
  width: 100%;
  padding: var(--space-5) var(--space-6);
  text-align: left;
  border-radius: var(--radius-lg);
  border: 1px solid rgba(201, 162, 92, 0.18);
  background: linear-gradient(160deg, rgba(201, 162, 92, 0.07), rgba(255, 255, 255, 0.015));
  cursor: pointer;
  transition: border-color var(--transition), transform var(--transition), background var(--transition);
}

.news-card:hover {
  border-color: rgba(201, 162, 92, 0.5);
  background: linear-gradient(160deg, rgba(201, 162, 92, 0.12), rgba(255, 255, 255, 0.02));
  transform: translateY(-2px);
}

.news-card__date {
  font-size: 13px;
  letter-spacing: 0.12em;
  color: var(--gold);
}

.news-card__title {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  color: var(--color-ink);
}

.news-card__lead {
  font-size: 15px;
  line-height: 1.85;
  color: var(--color-muted-foreground);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.news-card__meta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #a8937a;
}

.news-back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: var(--space-5);
  font-size: 14.5px;
  color: var(--gold-bright);
  cursor: pointer;
}

.news-back svg {
  transform: rotate(180deg);
}

.brief__head {
  padding-bottom: var(--space-6);
  border-bottom: 1px solid rgba(233, 216, 188, 0.12);
}

.brief__date {
  font-size: 13px;
  letter-spacing: 0.14em;
  color: var(--gold);
}

.brief__head h1 {
  margin-top: 12px;
  font-family: var(--font-serif);
  font-size: clamp(1.8rem, 1.4rem + 1.4vw, 2.4rem);
  line-height: 1.4;
  color: var(--color-ink);
}

.brief__lead {
  margin-top: var(--space-4);
  max-width: 70ch;
  font-size: 16.5px;
  line-height: 2;
  color: var(--color-muted-foreground);
}

.brief__group {
  margin-top: var(--space-8);
}

.brief__group h2 {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  letter-spacing: 0.06em;
  color: var(--gold-bright);
}

.brief__group ul {
  margin-top: var(--space-4);
  display: grid;
  gap: var(--space-2);
}

.brief__group li {
  padding: var(--space-4) 0;
  border-bottom: 1px solid rgba(233, 216, 188, 0.08);
}

.brief__group a {
  font-size: 16.5px;
  font-weight: 500;
  color: var(--color-ink);
}

.brief__group a:hover {
  color: var(--gold-bright);
}

.brief__group p {
  margin-top: 8px;
  font-size: 15px;
  line-height: 1.9;
  color: var(--color-muted-foreground);
}

.brief__source {
  display: block;
  margin-top: 8px;
  font-size: 12.5px;
  color: #a8937a;
}

.brief__callout {
  display: grid;
  gap: 12px;
  margin-top: var(--space-8);
  padding: var(--space-5);
  border-radius: var(--radius-md);
  border: 1px solid rgba(201, 162, 92, 0.24);
  background: rgba(201, 162, 92, 0.07);
}

.brief__callout p {
  font-size: 15.5px;
  line-height: 1.95;
  color: var(--color-foreground);
}

.brief__callout strong {
  color: var(--gold-bright);
}

.brief__note {
  margin-top: var(--space-6);
  font-size: 13px;
  line-height: 1.9;
  color: #a8937a;
}

@media (max-width: 640px) {
  .news-card {
    padding: var(--space-4) var(--space-5);
  }
}

@media (max-width: 600px) {
  .news-nav {
    display: none;
  }

  .news-header__inner {
    height: var(--header-height);
    justify-content: flex-start;
  }

  .menu-toggle {
    display: grid;
    margin-left: auto;
  }

  .news-brand em {
    display: none;
  }

  .mobile-nav {
    display: grid;
    gap: var(--space-4);
    padding: var(--space-4) var(--space-6) var(--space-6);
    border-bottom: 1px solid var(--color-border);
    background: #1b1510;
    box-shadow: 0 24px 40px -30px rgba(0, 0, 0, 0.9);
  }

  .mobile-nav[hidden] {
    display: none;
  }

  .mobile-nav nav {
    display: grid;
    gap: 2px;
  }

  .mobile-nav nav a {
    padding: var(--space-3) var(--space-2);
    border-radius: 8px;
    font-size: 16px;
    color: var(--color-foreground);
  }

  .mobile-nav nav a:hover {
    background: var(--color-muted);
    color: var(--gold-bright);
  }

  .mobile-nav__cta {
    width: 100%;
  }
}
</style>
