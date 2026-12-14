<script setup lang="ts">
import GlossaryButton from './GlossaryButton.vue'
import AppIcon from './AppIcon.vue'
import type { ValueContent } from '../types/content'

defineProps<{ value: ValueContent }>()
</script>

<template>
  <section class="section value" aria-labelledby="value-title">
    <div class="container value__inner">
      <div class="value__head reveal">
        <div class="eyebrow-row">
          <span class="eyebrow">判断框架</span>
          <GlossaryButton section="value" />
        </div>
        <h2 id="value-title" class="section-title">{{ value.title }}</h2>
        <p class="section-copy">{{ value.intro }}</p>
        <a class="text-link" href="#self-test">
          用 10 道题做一次初筛
          <AppIcon name="arrow-right" :size="15" />
        </a>
      </div>

      <ul class="value__list reveal">
        <li v-for="(item, index) in value.items" :key="item" class="value-item">
          <span class="value-item__index">{{ String(index + 1).padStart(2, '0') }}</span>
          <span class="value-item__text">{{ item }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.value {
  border-block: 1px solid var(--color-border);
  background: #15110d;
}

.value__inner {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(2rem, 1rem + 4vw, 5rem);
  align-items: start;
}

.value__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-4);
}

.value__list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  background: var(--color-border);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.value-item {
  display: flex;
  gap: 12px;
  padding: var(--space-5);
  background: #1c1611;
  min-height: 104px;
}

.value-item__index {
  font-family: var(--font-mono);
  font-size: 13px;
  color: #c9a066;
  padding-top: 4px;
}

.value-item__text {
  font-size: 15.5px;
  line-height: 1.8;
  color: #d7c9b4;
}

@media (max-width: 900px) {
  .value__inner {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .value__list {
    grid-template-columns: 1fr;
  }

  .value-item {
    min-height: 0;
  }
}
</style>
