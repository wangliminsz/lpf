<script setup lang="ts">
import GlossaryButton from './GlossaryButton.vue'
import type { RisksContent } from '../types/content'

defineProps<{ risks: RisksContent }>()
</script>

<template>
  <section id="risks" class="section section--light risks" aria-labelledby="risks-title">
    <div class="container">
      <div class="risks__head reveal">
        <div class="section-head">
          <div class="eyebrow-row">
            <span class="eyebrow risks__eyebrow">风险与红线</span>
            <GlossaryButton section="risks" tone="light" />
          </div>
          <h2 id="risks-title" class="section-title">{{ risks.title }}</h2>
          <p class="section-copy">{{ risks.intro }}</p>
        </div>
        <p class="risks__stamp" aria-hidden="true">红线<br />清单</p>
      </div>

      <ol class="risks__grid">
        <li v-for="(item, index) in risks.items" :key="item.title" class="risk">
          <span class="risk__index">{{ String(index + 1).padStart(2, '0') }}</span>
          <div class="risk__body">
            <h3 class="risk__title">{{ item.title }}</h3>
            <p class="risk__copy">{{ item.description }}</p>
          </div>
        </li>
      </ol>

      <p class="risks__foot reveal">
        以上任一条没有想清楚，都不应该急着谈结构。网站负责把风险讲明白，而不是把它藏起来。
      </p>
    </div>
  </section>
</template>

<style scoped>
.risks__eyebrow {
  color: #a3503f;
  border-color: rgba(154, 74, 60, 0.3);
  background: rgba(154, 74, 60, 0.07);
}

.risks__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-8);
}

.risks__stamp {
  flex-shrink: 0;
  padding: 10px 16px;
  border: 1px solid rgba(154, 74, 60, 0.5);
  border-radius: 4px;
  font-family: var(--font-serif);
  font-size: 15px;
  line-height: 1.25;
  letter-spacing: 0.18em;
  color: #a3503f;
  text-align: center;
  transform: rotate(2deg);
}

.risks__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  margin-top: var(--space-10);
  background: rgba(36, 27, 18, 0.12);
  border: 1px solid rgba(36, 27, 18, 0.12);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.risk {
  display: flex;
  gap: var(--space-4);
  padding: var(--space-5) var(--space-6);
  background: #fffaf1;
}

.risk__index {
  font-family: var(--font-mono);
  font-size: 13.5px;
  color: #97702f;
  padding-top: 4px;
  flex-shrink: 0;
}

.risk__body {
  display: grid;
  gap: 4px;
}

.risk__title {
  font-size: 1rem;
  color: #241b12;
  letter-spacing: 0.03em;
}

.risk__copy {
  font-size: 14.5px;
  line-height: 1.8;
  color: #6f5c47;
}

.risks__foot {
  margin-top: var(--space-8);
  padding-top: var(--space-5);
  border-top: 1px solid rgba(36, 27, 18, 0.12);
  font-size: 14.5px;
  line-height: 1.8;
  color: #7c6750;
}

@media (max-width: 820px) {
  .risks__stamp {
    display: none;
  }

  .risks__grid {
    grid-template-columns: 1fr;
    margin-top: var(--space-8);
  }
}
</style>
