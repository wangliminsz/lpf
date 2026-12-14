<script setup lang="ts">
import GlossaryButton from './GlossaryButton.vue'
import { computed } from 'vue'
import AppIcon from './AppIcon.vue'
import type { ResourceItem, ResourcesContent } from '../types/content'

const props = defineProps<{ resources: ResourcesContent; items: ResourceItem[] }>()

const categoryIcons = ['bank', 'briefcase', 'globe', 'search', 'users', 'scale']

const grouped = computed(() =>
  props.resources.categories.map((category) => ({
    ...category,
    entries: props.items.filter((item) => item.category === category.name),
  })),
)
</script>

<template>
  <section id="resources" class="section section--light resources" aria-labelledby="resources-title">
    <div class="container">
      <div class="resources__head reveal">
        <div class="section-head">
          <div class="eyebrow-row">
            <span class="eyebrow resources__eyebrow">资源导航 · 第二批</span>
            <GlossaryButton section="resources" tone="light" />
          </div>
          <h2 id="resources-title" class="section-title">{{ resources.title }}</h2>
          <p class="section-copy">{{ resources.intro }}</p>
        </div>
        <p class="resources__status">
          <span class="resources__status-dot" aria-hidden="true"></span>
          {{ resources.note }}
        </p>
      </div>

      <ul class="resources__grid">
        <li v-for="(category, index) in grouped" :key="category.name" class="resource">
          <div class="resource__head">
            <span class="resource__icon">
              <AppIcon :name="categoryIcons[index] ?? 'link'" :size="19" />
            </span>
            <span class="resource__state" :class="{ 'resource__state--ready': category.entries.length > 0 }">
              {{ category.entries.length > 0 ? `${category.entries.length} 条` : '整理中' }}
            </span>
          </div>

          <h3 class="resource__title">{{ category.name }}</h3>
          <p class="resource__copy">{{ category.description }}</p>

          <ul v-if="category.entries.length > 0" class="resource__entries">
            <li v-for="entry in category.entries" :key="entry.title">
              <a :href="entry.url" target="_blank" rel="noopener noreferrer">
                <span>{{ entry.title }}</span>
                <AppIcon name="arrow-right" :size="13" />
              </a>
              <p v-if="entry.description">{{ entry.description }}</p>
            </li>
          </ul>
          <p v-else class="resource__placeholder">
            <span class="resource__placeholder-line"></span>
            条目将在复核后按公开来源补充
          </p>
        </li>
      </ul>

      <p class="resources__foot reveal">
        只收录公开官方与行业来源，不收录需付费导流的软文；每条注明用途与适用阶段，方便判断何时使用。
      </p>
    </div>
  </section>
</template>

<style scoped>
.resources__eyebrow {
  color: #94682a;
  border-color: rgba(138, 101, 38, 0.3);
  background: rgba(138, 101, 38, 0.07);
}

.resources__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-6);
  flex-wrap: wrap;
}

.resources__status {
  display: inline-flex;
  align-items: flex-start;
  gap: 8px;
  max-width: 34ch;
  padding-bottom: 4px;
  font-size: 14px;
  line-height: 1.7;
  color: #7c6750;
}

.resources__status-dot {
  width: 6px;
  height: 6px;
  margin-top: 7px;
  flex-shrink: 0;
  border-radius: 50%;
  background: #b08a46;
  box-shadow: 0 0 0 3px rgba(176, 138, 70, 0.16);
}

.resources__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-4);
  margin-top: var(--space-10);
}

.resource {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-6);
  border-radius: var(--radius-lg);
  background: #fffaf1;
  border: 1px solid rgba(36, 27, 18, 0.12);
  box-shadow: 0 20px 40px -38px rgba(36, 27, 18, 0.5);
}

.resource__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.resource__icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  color: #94682a;
  background: rgba(176, 138, 70, 0.11);
  border: 1px solid rgba(176, 138, 70, 0.22);
}

.resource__state {
  font-size: 13px;
  letter-spacing: 0.08em;
  padding: 3px 8px;
  border-radius: var(--radius-pill);
  color: #6f5c47;
  border: 1px dashed rgba(36, 27, 18, 0.2);
}

.resource__state--ready {
  color: #5f6f3a;
  border-style: solid;
  border-color: rgba(95, 111, 58, 0.3);
  background: rgba(95, 111, 58, 0.08);
}

.resource__title {
  font-size: 1.02rem;
  color: #241b12;
  letter-spacing: 0.03em;
}

.resource__copy {
  font-size: 14.5px;
  line-height: 1.85;
  color: #6f5c47;
}

.resource__entries {
  display: grid;
  gap: 10px;
  margin-top: var(--space-2);
  padding-top: var(--space-3);
  border-top: 1px solid rgba(36, 27, 18, 0.1);
}

.resource__entries a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 14.5px;
  font-weight: 500;
  color: #7d5c20;
}

.resource__entries a:hover {
  color: #54390d;
}

.resource__entries p {
  font-size: 14px;
  line-height: 1.7;
  color: #6f5c47;
  margin-top: 2px;
}

.resource__placeholder {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: auto;
  padding-top: var(--space-4);
  border-top: 1px dashed rgba(36, 27, 18, 0.16);
  font-size: 13.5px;
  letter-spacing: 0.02em;
  color: #7a6650;
}

.resource__placeholder-line {
  flex: 1;
  height: 1px;
  background: repeating-linear-gradient(90deg, rgba(36, 27, 18, 0.16) 0 4px, transparent 4px 8px);
}

.resources__foot {
  margin-top: var(--space-6);
  font-size: 14px;
  line-height: 1.8;
  color: #6f5c47;
}

@media (max-width: 900px) {
  .resources__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .resources__grid {
    grid-template-columns: 1fr;
    margin-top: var(--space-8);
  }
}
</style>
