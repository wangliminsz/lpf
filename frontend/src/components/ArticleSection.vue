<script setup lang="ts">
import GlossaryButton from './GlossaryButton.vue'
import AppIcon from './AppIcon.vue'
import type { ArticleContent } from '../types/content'

defineProps<{ article: ArticleContent }>()
</script>

<template>
  <section id="article" class="section article" aria-labelledby="article-title">
    <div class="container">
      <article class="paper reveal">
        <div class="paper__head">
          <div class="paper__intro">
            <div class="eyebrow-row">
              <span class="eyebrow paper__eyebrow">
                <AppIcon name="book" :size="13" />
                {{ article.subtitle }}
              </span>
              <GlossaryButton section="article" tone="light" />
            </div>
            <h2 id="article-title" class="paper__title">{{ article.title }}</h2>
            <p class="paper__note">
              完整正文正在做事实核对与合规复核，将按下列结构发布。这里先公开结构，方便你判断是否值得读。
            </p>
            <a class="btn btn--dark paper__cta" href="/insight.html?slug=lpf-can-help-going-global">
              阅读全文
              <AppIcon name="arrow-right" :size="16" />
            </a>
          </div>

          <ol class="paper__outline">
            <li v-for="(item, index) in article.outline" :key="item">
              <span class="paper__index">{{ String(index + 1).padStart(2, '0') }}</span>
              <span>{{ item }}</span>
            </li>
          </ol>
        </div>

        <blockquote class="paper__quote">
          <span class="paper__quote-mark" aria-hidden="true">「</span>
          {{ article.conclusion }}
        </blockquote>
      </article>
    </div>
  </section>
</template>

<style scoped>
.article {
  background:
    radial-gradient(ellipse 70% 80% at 0% 50%, rgba(201, 162, 92, 0.07), transparent 65%),
    #17120e;
}

.paper {
  position: relative;
  padding: clamp(1.6rem, 1.2rem + 2.4vw, 3.4rem);
  border-radius: var(--radius-xl);
  background:
    linear-gradient(160deg, #fbf5e9, #f2e8d6);
  border: 1px solid rgba(255, 244, 224, 0.5);
  box-shadow: 0 50px 90px -60px rgba(0, 0, 0, 0.95);
  color: #3f3225;
}

.paper::after {
  content: '';
  position: absolute;
  inset: 10px;
  border: 1px solid rgba(64, 48, 30, 0.12);
  border-radius: calc(var(--radius-xl) - 8px);
  pointer-events: none;
}

.paper__head {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  gap: clamp(1.5rem, 1rem + 3vw, 4rem);
}

.paper__intro {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-4);
}

.paper__eyebrow {
  color: #7d5c20;
  border-color: rgba(125, 92, 32, 0.28);
  background: rgba(125, 92, 32, 0.07);
}

.paper__title {
  font-size: clamp(1.5rem, 1.2rem + 1.1vw, 2rem);
  line-height: 1.45;
  color: #241b12;
  text-wrap: pretty;
  max-width: 26ch;
}

.paper__note {
  font-size: 15px;
  line-height: 1.9;
  color: #6f5c47;
  max-width: 40ch;
}

.paper__cta {
  margin-top: var(--space-2);
}

.paper__outline {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 var(--space-5);
  align-content: start;
}

.paper__outline li {
  display: flex;
  gap: 10px;
  padding: 11px 0;
  border-bottom: 1px solid rgba(64, 48, 30, 0.12);
  font-size: 14.5px;
  line-height: 1.7;
  color: #4e3f2e;
}

.paper__index {
  font-family: var(--font-mono);
  font-size: 13px;
  color: #d5ac73;
  padding-top: 3px;
  flex-shrink: 0;
}

.paper__quote {
  position: relative;
  z-index: 1;
  margin: var(--space-8) 0 0;
  padding-top: var(--space-6);
  border-top: 1px solid rgba(64, 48, 30, 0.16);
  font-family: var(--font-serif);
  font-size: clamp(1rem, 0.9rem + 0.5vw, 1.18rem);
  line-height: 1.9;
  letter-spacing: 0.02em;
  color: #3a2c1e;
}

.paper__quote-mark {
  color: #dcb877;
  margin-right: 4px;
}

@media (max-width: 860px) {
  .paper__head {
    grid-template-columns: 1fr;
  }

  .paper__outline {
    margin-top: var(--space-2);
  }
}

@media (max-width: 520px) {
  .paper__outline {
    grid-template-columns: 1fr;
  }
}
</style>
