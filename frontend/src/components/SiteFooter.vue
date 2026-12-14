<script setup lang="ts">
import AppIcon from './AppIcon.vue'
import type { FooterColumn } from '../types/content'

defineProps<{ brand: string; brandEn: string; columns: FooterColumn[]; note: string }>()

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__top">
        <div class="footer__brand">
          <a class="brand" href="#top" aria-label="融通出海 首页">
            <img class="brand__logo" src="/brand/logo-square.jpg" alt="" width="44" height="44" loading="lazy" />
            <span class="brand__text">
              <span class="brand__name">{{ brand }}</span>
              <span class="brand__en">{{ brandEn }}</span>
            </span>
          </a>
          <p class="footer__tagline">
            用实业听得懂的话，讲清香港 LPF 适合谁、怎么运作、钱从哪来、风险在哪里。
          </p>
          <p class="footer__seal">制度科普 · 架构研究 · 项目初筛</p>
        </div>

        <nav class="footer__columns" aria-label="页脚导航">
          <div v-for="column in columns" :key="column.title" class="footer__column">
            <h3>{{ column.title }}</h3>
            <ul>
              <li v-for="link in column.links" :key="link.label">
                <a :href="link.href">{{ link.label }}</a>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div class="footer__legal">
        <p class="footer__note">{{ note }}</p>
      </div>

      <div class="footer__bottom">
        <p>© {{ year }} {{ brand }} · GlobalLink from Hongkong</p>
        <ul class="footer__links">
          <li><a href="#lpf">LPF 入门</a></li>
          <li><a href="#risks">风险与红线</a></li>
          <li><a href="#contact">预约沟通</a></li>
          <li>
            <a class="footer__back" href="#top">
              回到顶部
              <AppIcon name="arrow-right" :size="13" />
            </a>
          </li>
        </ul>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding-block: var(--space-16) var(--space-10);
  background: #100c09;
  border-top: 1px solid var(--color-border);
}

.footer__top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
  gap: var(--space-12);
}

.footer__brand {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  max-width: 36ch;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.brand__logo {
  width: 44px;
  height: 44px;
  border-radius: 9px;
  border: 1px solid rgba(201, 162, 92, 0.4);
  object-fit: cover;
}

.brand__text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.brand__name {
  font-family: var(--font-serif);
  font-size: 1.1rem;
  letter-spacing: 0.16em;
  color: var(--color-ink);
}

.brand__en {
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #c2ae94;
}

.footer__tagline {
  font-size: 14.5px;
  line-height: 1.9;
  color: var(--color-muted-foreground);
}

.footer__seal {
  display: inline-flex;
  align-self: flex-start;
  padding: 4px 10px;
  border: 1px solid rgba(201, 162, 92, 0.26);
  border-radius: 4px;
  font-size: 13px;
  letter-spacing: 0.12em;
  color: #d6c1a5;
}

.footer__columns {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-6);
}

.footer__column h3 {
  font-family: var(--font-sans);
  font-size: 13.5px;
  font-weight: 500;
  letter-spacing: 0.16em;
  color: #cbb99f;
  margin-bottom: var(--space-4);
}

.footer__column ul {
  display: grid;
  gap: 10px;
}

.footer__column a {
  font-size: 14.5px;
  color: var(--color-muted-foreground);
  transition: color var(--transition);
}

.footer__column a:hover {
  color: var(--gold-bright);
}

.footer__legal {
  margin-top: var(--space-12);
  padding-top: var(--space-6);
  border-top: 1px solid var(--color-border);
}

.footer__note {
  font-size: 13.5px;
  line-height: 1.95;
  color: #7f6e5b;
  max-width: 100ch;
}

.footer__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  flex-wrap: wrap;
  margin-top: var(--space-6);
  font-size: 13.5px;
  color: #7f6e5b;
}

.footer__links {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  flex-wrap: wrap;
}

.footer__links a {
  color: #c2ae94;
}

.footer__links a:hover {
  color: var(--gold-bright);
}

.footer__back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #cbb99f !important;
}

.footer__back svg {
  transform: rotate(-90deg);
}

@media (max-width: 900px) {
  .footer__top {
    grid-template-columns: 1fr;
    gap: var(--space-10);
  }
}

@media (max-width: 520px) {
  .footer__bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
