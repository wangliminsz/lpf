<script setup lang="ts">
import GlossaryButton from './GlossaryButton.vue'
import AppIcon from './AppIcon.vue'
import type { AudienceContent } from '../types/content'

defineProps<{ audience: AudienceContent }>()
</script>

<template>
  <section id="audience" class="section section--light audience" aria-labelledby="audience-title">
    <div class="container">
      <div class="section-head reveal">
        <div class="eyebrow-row">
          <span class="eyebrow audience__eyebrow">出海场景</span>
          <GlossaryButton section="audience" tone="light" />
        </div>
        <h2 id="audience-title" class="section-title">{{ audience.title }}</h2>
        <p class="section-copy">{{ audience.intro }}</p>
      </div>

      <div class="audience__grid">
        <article class="panel panel--fit reveal">
          <header class="panel__head">
            <span class="panel__icon panel__icon--fit">
              <AppIcon name="check" :size="16" />
            </span>
            <h3>{{ audience.fitTitle }}</h3>
          </header>
          <ul class="panel__list">
            <li v-for="item in audience.fit" :key="item">
              <span class="panel__mark panel__mark--fit" aria-hidden="true"></span>
              {{ item }}
            </li>
          </ul>
        </article>

        <article class="panel panel--caution reveal">
          <header class="panel__head">
            <span class="panel__icon panel__icon--caution">
              <AppIcon name="alert" :size="16" />
            </span>
            <h3>{{ audience.cautionTitle }}</h3>
          </header>
          <ul class="panel__list">
            <li v-for="item in audience.caution" :key="item">
              <span class="panel__mark panel__mark--caution" aria-hidden="true"></span>
              {{ item }}
            </li>
          </ul>
          <p class="panel__foot">出现右侧情况时，先补经营与担保，再谈任何外部资金。</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.audience__eyebrow {
  color: #94682a;
  border-color: rgba(138, 101, 38, 0.3);
  background: rgba(138, 101, 38, 0.07);
}

.audience__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4);
  margin-top: var(--space-10);
}

.panel {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding: var(--space-6);
  border-radius: var(--radius-lg);
  background: #fffaf1;
  border: 1px solid rgba(36, 27, 18, 0.12);
}

.panel--fit {
  border-top: 2px solid #b08a46;
}

.panel--caution {
  border-top: 2px solid #a8543f;
  background: #fdf6ec;
}

.panel__head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.panel__head h3 {
  font-size: 1.08rem;
  color: #241b12;
}

.panel__icon {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
}

.panel__icon--fit {
  background: rgba(176, 138, 70, 0.14);
  color: #94682a;
}

.panel__icon--caution {
  background: rgba(168, 84, 63, 0.12);
  color: #a8543f;
}

.panel__list {
  display: grid;
  gap: 12px;
}

.panel__list li {
  display: flex;
  gap: 11px;
  font-size: 15.5px;
  line-height: 1.75;
  color: #4a3b2b;
}

.panel__mark {
  flex-shrink: 0;
  width: 6px;
  height: 6px;
  margin-top: 10px;
  border-radius: 1px;
  transform: rotate(45deg);
}

.panel__mark--fit {
  background: #b08a46;
}

.panel__mark--caution {
  background: #a8543f;
}

.panel__foot {
  margin-top: auto;
  padding-top: var(--space-4);
  border-top: 1px solid rgba(36, 27, 18, 0.1);
  font-size: 14.5px;
  line-height: 1.7;
  color: #7c6750;
}

@media (max-width: 800px) {
  .audience__grid {
    grid-template-columns: 1fr;
    margin-top: var(--space-8);
  }
}
</style>
