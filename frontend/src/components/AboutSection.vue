<script setup lang="ts">
import GlossaryButton from './GlossaryButton.vue'
import AppIcon from './AppIcon.vue'
import type { AboutContent } from '../types/content'

defineProps<{ about: AboutContent }>()
</script>

<template>
  <section id="about" class="section about" aria-labelledby="about-title">
    <div class="container about__inner">
      <div class="about__copy reveal">
        <div class="eyebrow-row">
          <span class="eyebrow">关于与合作</span>
          <GlossaryButton section="about" />
        </div>
        <h2 id="about-title" class="section-title">{{ about.title }}</h2>
        <p v-for="(paragraph, index) in about.paragraphs" :key="index" class="about__paragraph">{{ paragraph }}</p>
        <a class="text-link" href="#contact">
          了解合作方式
          <AppIcon name="arrow-right" :size="15" />
        </a>
      </div>

      <div class="about__side reveal">
        <div class="about__brand">
          <img src="/brand/logo-rect.jpg" alt="融通出海" loading="lazy" />
          <p>GlobalLink from Hongkong</p>
        </div>

        <div class="about__block">
          <h3>合作原则</h3>
          <ul class="about__principles">
            <li v-for="principle in about.principles" :key="principle">
              <span class="about__check"><AppIcon name="check" :size="11" /></span>
              {{ principle }}
            </li>
          </ul>
        </div>

        <div class="about__block">
          <h3>合作对象</h3>
          <ul class="about__partners">
            <li v-for="partner in about.partners" :key="partner">{{ partner }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  border-top: 1px solid var(--color-border);
  background:
    radial-gradient(ellipse 50% 70% at 100% 50%, rgba(201, 162, 92, 0.07), transparent 65%),
    #17120e;
}

.about__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(2rem, 1rem + 4vw, 5rem);
  align-items: start;
}

.about__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-4);
}

.about__paragraph {
  font-size: 15.5px;
  line-height: 2;
  color: var(--color-muted-foreground);
  max-width: 52ch;
}

.about__side {
  display: grid;
  gap: var(--space-6);
}

.about__brand {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  padding: var(--space-5);
  border-radius: var(--radius-lg);
  border: 1px solid rgba(233, 216, 188, 0.12);
  background: rgba(255, 246, 230, 0.03);
}

.about__brand img {
  width: 148px;
  border-radius: 6px;
  border: 1px solid rgba(201, 162, 92, 0.24);
  object-fit: cover;
}

.about__brand p {
  font-size: 13px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #c2ae94;
  line-height: 1.9;
}

.about__block {
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border);
}

.about__block h3 {
  font-size: 14.5px;
  letter-spacing: 0.12em;
  color: #cbb99f;
  margin-bottom: var(--space-3);
  font-family: var(--font-sans);
  font-weight: 500;
}

.about__principles {
  display: grid;
  gap: 10px;
}

.about__principles li {
  display: flex;
  gap: 10px;
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--color-muted-foreground);
}

.about__check {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  margin-top: 2px;
  border-radius: 50%;
  border: 1px solid rgba(201, 162, 92, 0.32);
  color: var(--gold);
}

.about__partners {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.about__partners li {
  padding: 5px 11px;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(233, 216, 188, 0.14);
  background: rgba(255, 246, 230, 0.03);
  font-size: 14px;
  color: #d5c3ac;
}

@media (max-width: 860px) {
  .about__inner {
    grid-template-columns: 1fr;
  }

  .about__brand img {
    width: 120px;
  }
}
</style>
