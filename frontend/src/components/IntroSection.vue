<script setup lang="ts">
import GlossaryButton from './GlossaryButton.vue'
import type { IntroContent } from '../types/content'

defineProps<{ intro: IntroContent }>()
</script>

<template>
  <section id="lpf" class="section intro" aria-labelledby="intro-title">
    <div class="container intro__inner">
      <div class="intro__copy reveal">
        <div class="eyebrow-row">
          <span class="eyebrow">LPF 入门</span>
          <GlossaryButton section="lpf" />
        </div>
        <h2 id="intro-title" class="section-title">{{ intro.title }}</h2>
        <div class="intro__body">
          <p v-for="(paragraph, index) in intro.paragraphs" :key="index" :class="{ 'intro__lead': index === 0 }">
            {{ paragraph }}
          </p>
        </div>
        <p class="intro__aside">
          <span class="intro__aside-mark" aria-hidden="true">註</span>
          制度本身较新，但有限合伙并不新。LPF 的意义，是给香港一个本地现代私募载体，而不是新增一张放贷牌照。
        </p>
      </div>

      <ul class="intro__facts reveal">
        <li v-for="(fact, index) in intro.facts" :key="fact.label" class="fact">
          <span class="fact__index">{{ String(index + 1).padStart(2, '0') }}</span>
          <div>
            <p class="fact__label">{{ fact.label }}</p>
            <p class="fact__value">{{ fact.value }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.intro {
  border-top: 1px solid var(--color-border);
  background:
    radial-gradient(ellipse 60% 80% at 100% 30%, rgba(201, 162, 92, 0.06), transparent 60%),
    #17120e;
}

.intro__inner {
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
  gap: clamp(2rem, 1rem + 4vw, 5rem);
  align-items: start;
}

.intro__copy {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.intro__body {
  display: grid;
  gap: var(--space-4);
}

.intro__body p {
  font-size: 0.95rem;
  line-height: 2;
  color: var(--color-muted-foreground);
}

.intro__lead {
  color: #e0d3c0 !important;
}

.intro__aside {
  position: relative;
  margin-top: var(--space-3);
  padding: var(--space-4) var(--space-5) var(--space-4) 56px;
  border-radius: var(--radius-md);
  border: 1px solid rgba(201, 162, 92, 0.22);
  background: rgba(201, 162, 92, 0.06);
  font-family: var(--font-serif);
  font-size: 0.9rem;
  line-height: 1.95;
  color: #cbb99f;
}

.intro__aside-mark {
  position: absolute;
  top: 50%;
  left: var(--space-4);
  transform: translateY(-50%);
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid rgba(201, 162, 92, 0.4);
  color: var(--gold-bright);
  font-size: 14px;
}

.intro__facts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  background: var(--color-border);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.fact {
  display: flex;
  gap: var(--space-3);
  padding: var(--space-5);
  background: #1c1611;
  min-height: 118px;
}

.fact__index {
  font-family: var(--font-mono);
  font-size: 13px;
  color: #7d6a54;
  padding-top: 2px;
}

.fact__label {
  font-size: 13.5px;
  letter-spacing: 0.12em;
  color: #c4b19a;
  margin-bottom: 6px;
}

.fact__value {
  font-size: 15.5px;
  line-height: 1.8;
  color: #ded1bd;
}

@media (max-width: 900px) {
  .intro__inner {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .intro__facts {
    grid-template-columns: 1fr;
  }

  .fact {
    min-height: 0;
  }
}
</style>
