<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import BackToTop from '../components/BackToTop.vue'
import {
  estimateMinutes,
  formatDate,
  loadPost,
  loadPosts,
  type Post,
} from './api'

const posts = ref<Post[]>([])
const current = ref<Post | null>(null)
const activeSlug = ref('')
const loading = ref(true)
const missing = ref(false)
const menuOpen = ref(false)

const bodyHtml = computed(() =>
  String(current.value?.html ?? '').replace(/<p(\s[^>]*)?>(\s*图[:：])/g, '<p class="figcaption">$2'),
)

function closeMenu() {
  menuOpen.value = false
}

function readSlug(): string {
  return new URLSearchParams(window.location.search).get('slug') ?? ''
}

async function openSlug(slug: string) {
  activeSlug.value = slug
  window.history.pushState({}, '', slug ? `?slug=${encodeURIComponent(slug)}` : window.location.pathname)
  loading.value = true
  missing.value = false
  current.value = slug ? await loadPost(slug) : null
  missing.value = Boolean(slug) && !current.value
  loading.value = false
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function backToList() {
  openSlug('')
}

function onPopState() {
  const slug = readSlug()
  if (slug) {
    openSlug(slug)
  } else {
    activeSlug.value = ''
    current.value = null
    missing.value = false
  }
}

onMounted(async () => {
  const slug = readSlug()
  if (slug) {
    await openSlug(slug)
  } else {
    posts.value = await loadPosts()
    loading.value = false
  }
  window.addEventListener('popstate', onPopState)
})
</script>

<template>
  <div class="insight">
    <header class="insight-header">
      <div class="container insight-header__inner">
        <a class="insight-brand" href="/">
          <img src="/brand/logo-square.jpg" alt="" width="36" height="36" />
          <span>
            <strong>融通出海</strong>
            <em>GLOBALLINK FROM<br />HONGKONG</em>
          </span>
        </a>
        <nav class="insight-nav">
          <a href="/">返回首页</a>
          <a class="insight-nav__cta" href="/#contact">预约架构初谈</a>
        </nav>

        <button
          class="menu-toggle"
          type="button"
          :aria-expanded="menuOpen"
          aria-controls="insight-mobile-nav"
          :aria-label="menuOpen ? '关闭导航' : '打开导航'"
          @click="menuOpen = !menuOpen"
        >
          <AppIcon :name="menuOpen ? 'close' : 'menu'" :size="22" />
        </button>
      </div>

      <div id="insight-mobile-nav" class="mobile-nav" :hidden="!menuOpen">
        <nav aria-label="移动端导航">
          <a href="/" @click="closeMenu">返回首页</a>
          <a href="/news.html" @click="closeMenu">出海资讯</a>
          <a href="/insight.html" @click="closeMenu">洞察</a>
        </nav>
        <a class="btn btn--primary mobile-nav__cta" href="/#contact" @click="closeMenu">预约架构初谈</a>
      </div>
    </header>

    <main class="container insight-main">
      <template v-if="!activeSlug">
        <div class="insight-intro">
          <span class="eyebrow">深度与复盘</span>
          <h1>洞察</h1>
          <p>
            把香港 LPF、跨境融资与合规边界讲清楚：结构为什么这样设计、钱从哪来、风险落在哪。
            每篇都经合规复核，写给实业老板和财务负责人，不堆术语，也不承诺结果。
          </p>
        </div>

        <p v-if="loading" class="insight-state">正在加载…</p>
        <p v-else-if="posts.length === 0" class="insight-state">
          文章正在整理与复核中，发布后会出现在这里。
        </p>

        <ul v-else class="post-list">
          <li v-for="post in posts" :key="post.id">
            <button type="button" class="post-card" @click="openSlug(post.slug)">
              <span v-if="post.coverUrl" class="post-card__cover">
                <img :src="post.coverUrl" :alt="post.title" loading="lazy" />
              </span>
              <span class="post-card__body">
                <span class="post-card__meta">
                  <span v-if="post.featured" class="post-card__pin">置顶</span>
                  <span class="post-card__tag">{{ post.categoryLabel }}</span>
                  <span>{{ formatDate(post.publishedAt) }}</span>
                </span>
                <span class="post-card__title">{{ post.title }}</span>
                <span class="post-card__excerpt">{{ post.excerpt }}</span>
                <span class="post-card__foot">
                  {{ post.readingTime || estimateMinutes(post.html) }}
                  <template v-if="post.author">· {{ post.author }}</template>
                  <AppIcon name="arrow-right" :size="14" />
                </span>
              </span>
            </button>
          </li>
        </ul>
      </template>

      <template v-else>
        <button type="button" class="insight-back" @click="backToList">
          <AppIcon name="arrow-right" :size="14" />
          返回列表
        </button>

        <p v-if="loading" class="insight-state">正在加载…</p>
        <p v-else-if="missing" class="insight-state">文章不存在或尚未发布。</p>

        <article v-else-if="current" class="article">
          <header class="article__head">
            <span class="article__tag">{{ current.categoryLabel }}</span>
            <h1>{{ current.title }}</h1>
            <p v-if="current.excerpt" class="article__excerpt">{{ current.excerpt }}</p>
            <p class="article__meta">
              {{ formatDate(current.publishedAt) }}
              · {{ current.readingTime || estimateMinutes(current.html) }}
              <template v-if="current.author"> · 作者：{{ current.author }}</template>
              <template v-if="current.reviewer"> · 审校：{{ current.reviewer }}</template>
            </p>
          </header>

          <img v-if="current.coverUrl" class="article__cover" :src="current.coverUrl" :alt="current.title" />

          <div class="article__body" v-html="bodyHtml"></div>

          <section v-if="current.references.length" class="article__refs">
            <h2>参考链接</h2>
            <ul>
              <li v-for="ref in current.references" :key="ref.url">
                <a :href="ref.url" target="_blank" rel="noopener noreferrer">
                  <span>{{ ref.label }}</span>
                  <AppIcon name="arrow-right" :size="14" />
                </a>
              </li>
            </ul>
          </section>

          <div class="article__foot">
            <p v-if="current.tags">标签：{{ current.tags }}</p>
            <p class="article__note">
              本文为一般信息与结构说明，不构成法律、税务、投资、募资或放贷建议，也不构成对任何基金份额或融资项目的要约。
              具体安排须由持牌机构、香港律师与合规专业人士审核。
            </p>
            <a class="btn btn--primary" href="/#contact">带着问题来谈</a>
          </div>
        </article>
      </template>
    </main>

    <BackToTop />
  </div>
</template>

<style scoped>
.insight {
  min-height: 100vh;
  background:
    radial-gradient(ellipse 70% 50% at 10% 0%, rgba(201, 162, 92, 0.12), transparent 60%),
    #15110d;
}

.insight-header {
  position: sticky;
  top: 0;
  z-index: 20;
  border-bottom: 1px solid rgba(233, 216, 188, 0.1);
  background: rgba(21, 17, 13, 0.9);
  backdrop-filter: blur(16px);
}

.insight-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  height: 72px;
}

.insight-brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.insight-brand img {
  width: 40px;
  height: 40px;
  border-radius: 9px;
  border: 1px solid rgba(201, 162, 92, 0.4);
  box-shadow: 0 8px 18px -12px rgba(0, 0, 0, 0.9);
  object-fit: cover;
}

.insight-brand span {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.insight-brand strong {
  font-family: var(--font-serif);
  font-size: 1.16rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: var(--color-ink);
}

.insight-brand em {
  font-style: normal;
  font-size: 12.5px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--color-muted-foreground);
}

.insight-nav {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  font-size: 15px;
  color: var(--color-foreground);
}

.insight-nav a:hover {
  color: var(--gold-bright);
}

.insight-nav__cta {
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

.insight-main {
  padding-block: clamp(2.5rem, 2rem + 4vw, 4.5rem) var(--space-16);
}

.insight-intro h1 {
  margin-top: 14px;
  font-family: var(--font-serif);
  font-size: clamp(2rem, 1.6rem + 1.6vw, 2.8rem);
  color: var(--color-ink);
}

.insight-intro p {
  margin-top: var(--space-4);
  max-width: 64ch;
  font-size: 16.5px;
  line-height: 2;
  color: var(--color-muted-foreground);
}

.insight-state {
  margin-top: var(--space-8);
  padding: var(--space-5);
  border-radius: var(--radius-md);
  border: 1px dashed rgba(201, 162, 92, 0.3);
  font-size: 15px;
  color: var(--color-muted-foreground);
}

.post-list {
  display: grid;
  gap: var(--space-3);
  margin-top: var(--space-8);
}

.post-card {
  display: flex;
  gap: var(--space-5);
  width: 100%;
  padding: var(--space-5);
  text-align: left;
  border-radius: var(--radius-lg);
  border: 1px solid rgba(201, 162, 92, 0.18);
  background: linear-gradient(160deg, rgba(201, 162, 92, 0.07), rgba(255, 255, 255, 0.015));
  cursor: pointer;
  transition: border-color var(--transition), transform var(--transition);
}

.post-card:hover {
  border-color: rgba(201, 162, 92, 0.5);
  transform: translateY(-2px);
}

.post-card__cover {
  flex: 0 0 220px;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: rgba(255, 255, 255, 0.03);
}

.post-card__cover img {
  width: 100%;
  height: 100%;
  min-height: 140px;
  object-fit: cover;
  display: block;
}

.post-card__body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.post-card__meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: #a8937a;
}

.post-card__tag {
  padding: 2px 9px;
  border-radius: 999px;
  border: 1px solid rgba(201, 162, 92, 0.35);
  color: var(--gold-bright);
}

.post-card__pin {
  padding: 2px 8px;
  border-radius: 4px;
  border: 1px solid rgba(201, 162, 92, 0.55);
  background: rgba(201, 162, 92, 0.22);
  color: var(--gold-bright);
  font-size: 11.5px;
  letter-spacing: 1px;
}

.post-card__title {
  font-family: var(--font-serif);
  font-size: 1.28rem;
  line-height: 1.5;
  color: var(--color-ink);
}

.post-card__excerpt {
  font-size: 15px;
  line-height: 1.85;
  color: var(--color-muted-foreground);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post-card__foot {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 2px;
  font-size: 13px;
  color: #a8937a;
}

.insight-back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: var(--space-5);
  font-size: 14.5px;
  color: var(--gold-bright);
  cursor: pointer;
}

.insight-back svg {
  transform: rotate(180deg);
}

.article__head {
  padding-bottom: var(--space-6);
  border-bottom: 1px solid rgba(233, 216, 188, 0.12);
}

.article__tag {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid rgba(201, 162, 92, 0.35);
  font-size: 12.5px;
  color: var(--gold-bright);
}

.article__head h1 {
  margin-top: 16px;
  font-family: var(--font-serif);
  font-size: clamp(1.9rem, 1.5rem + 1.6vw, 2.6rem);
  line-height: 1.45;
  color: var(--color-ink);
}

.article__excerpt {
  margin-top: var(--space-4);
  max-width: 72ch;
  font-size: 16.5px;
  line-height: 2;
  color: var(--color-muted-foreground);
}

.article__meta {
  margin-top: var(--space-4);
  font-size: 13px;
  color: #a8937a;
}

.article__cover {
  width: 100%;
  margin-top: var(--space-6);
  border-radius: var(--radius-lg);
  border: 1px solid rgba(233, 216, 188, 0.12);
}

.article__body {
  margin-top: var(--space-8);
  max-width: 76ch;
  font-size: 17px;
  line-height: 2;
  color: var(--color-foreground);
}

.article__body :deep(h2) {
  margin: var(--space-8) 0 var(--space-3);
  font-family: var(--font-serif);
  font-size: 1.5rem;
  color: var(--color-ink);
}

.article__body :deep(h3) {
  margin: var(--space-6) 0 var(--space-2);
  font-size: 1.18rem;
  color: var(--gold-bright);
}

.article__body :deep(p) {
  margin-bottom: 1.15em;
}

.article__body :deep(p:last-child) {
  margin-bottom: 0;
}

.article__body :deep(p.figcaption) {
  margin: -0.5em 0 1.6em;
  font-size: 0.86rem;
  line-height: 1.75;
  font-style: italic;
  color: var(--color-muted-foreground);
}

.article__body :deep(ul),
.article__body :deep(ol) {
  margin: 0 0 var(--space-4) 1.2em;
  display: grid;
  gap: 8px;
}

.article__body :deep(li) {
  list-style: disc;
}

.article__body :deep(a) {
  color: var(--gold-bright);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.article__body :deep(blockquote) {
  margin: var(--space-5) 0;
  padding: 12px 20px;
  border-left: 2px solid var(--gold);
  background: rgba(201, 162, 92, 0.07);
  color: var(--color-muted-foreground);
}

.article__body :deep(img) {
  max-width: 100%;
  border-radius: var(--radius-md);
}

.article__refs {
  max-width: 76ch;
  margin-top: var(--space-10);
  padding: var(--space-5) var(--space-6);
  border-radius: var(--radius-md);
  border: 1px solid rgba(201, 162, 92, 0.24);
  background: rgba(201, 162, 92, 0.06);
}

.article__refs h2 {
  font-family: var(--font-serif);
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--gold-bright);
}

.article__refs ul {
  margin-top: var(--space-4);
  display: grid;
  gap: 10px;
}

.article__refs a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid rgba(233, 216, 188, 0.14);
  font-size: 15px;
  color: var(--color-foreground);
  transition:
    border-color var(--transition),
    background-color var(--transition),
    color var(--transition);
}

.article__refs a:hover {
  border-color: rgba(201, 162, 92, 0.5);
  background: rgba(201, 162, 92, 0.1);
  color: var(--gold-bright);
}

.article__foot {
  max-width: 76ch;
  margin-top: var(--space-10);
  padding-top: var(--space-5);
  border-top: 1px solid rgba(233, 216, 188, 0.12);
  display: grid;
  gap: var(--space-4);
  justify-items: start;
}

.article__foot p {
  font-size: 13px;
  line-height: 1.9;
  color: #a8937a;
}

@media (max-width: 760px) {
  .post-card {
    flex-direction: column;
    padding: var(--space-4);
  }

  .post-card__cover {
    flex: none;
    max-height: 180px;
  }

  .article__body {
    font-size: 16px;
  }
}

@media (max-width: 600px) {
  .insight-nav {
    display: none;
  }

  .insight-header__inner {
    height: var(--header-height);
    justify-content: flex-start;
  }

  .menu-toggle {
    display: grid;
    margin-left: auto;
  }

  .insight-brand em {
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
