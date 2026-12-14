<script setup lang="ts">
import GlossaryButton from './GlossaryButton.vue'
import type { ToolsContent } from '../types/content'

defineProps<{ tools: ToolsContent }>()
</script>

<template>
  <section id="tools" class="section tools" aria-labelledby="tools-title">
    <div class="container">
      <div class="tools__head reveal">
        <div class="section-head">
          <div class="eyebrow-row">
            <span class="eyebrow">融资工具箱</span>
            <GlossaryButton section="tools" />
          </div>
          <h2 id="tools-title" class="section-title">{{ tools.title }}</h2>
          <p class="section-copy">{{ tools.intro }}</p>
        </div>
        <p class="tools__legend">
          <span class="tools__legend-mark" aria-hidden="true"></span>
          表格只做工具对照，不构成融资建议
        </p>
      </div>

      <div class="table reveal" role="table" aria-label="融资工具对比">
        <div class="table__row table__row--head" role="row">
          <span role="columnheader">方式</span>
          <span role="columnheader">更适合</span>
          <span role="columnheader">主要特点</span>
          <span role="columnheader">关键问题</span>
        </div>
        <div
          v-for="(row, index) in tools.rows"
          :key="row.name"
          class="table__row"
          :class="{ 'table__row--accent': index === tools.rows.length - 1 }"
          role="row"
        >
          <span class="table__name" role="cell">{{ row.name }}</span>
          <span class="table__cell" role="cell" data-label="更适合">{{ row.bestFor }}</span>
          <span class="table__cell" role="cell" data-label="主要特点">{{ row.feature }}</span>
          <span class="table__cell" role="cell" data-label="关键问题">{{ row.question }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tools {
  background: #15110d;
  border-block: 1px solid var(--color-border);
}

.tools__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-8);
  flex-wrap: wrap;
}

.tools__legend {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #c2ae94;
  padding-bottom: 4px;
}

.tools__legend-mark {
  width: 7px;
  height: 7px;
  transform: rotate(45deg);
  background: var(--gold);
}

.table {
  margin-top: var(--space-10);
  border: 1px solid rgba(233, 216, 188, 0.14);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.table__row {
  display: grid;
  grid-template-columns: 1.1fr 1.2fr 1.2fr 1.2fr;
  gap: var(--space-4);
  padding: var(--space-5) var(--space-6);
  border-top: 1px solid rgba(233, 216, 188, 0.08);
  transition: background-color var(--transition);
}

.table__row:first-child {
  border-top: 0;
}

.table__row--head {
  background: rgba(201, 162, 92, 0.07);
  padding-block: var(--space-4);
}

.table__row--head span {
  font-size: 13px;
  letter-spacing: 0.16em;
  color: #cfbaa1;
}

.table__row:not(.table__row--head):hover {
  background: rgba(255, 246, 230, 0.03);
}

.table__row--accent {
  background: rgba(201, 162, 92, 0.06);
}

.table__name {
  font-family: var(--font-serif);
  font-size: 16px;
  color: var(--color-ink);
  letter-spacing: 0.02em;
}

.table__row--accent .table__name {
  color: var(--gold-bright);
}

.table__cell {
  font-size: 15.5px;
  line-height: 1.7;
  color: var(--color-muted-foreground);
}

@media (max-width: 820px) {
  .table__row--head {
    display: none;
  }

  .table__row {
    grid-template-columns: 1fr;
    gap: 10px;
    padding: var(--space-5);
  }

  .table__name {
    font-size: 17px;
    padding-bottom: 8px;
    border-bottom: 1px solid rgba(233, 216, 188, 0.1);
  }

  .table__cell {
    display: flex;
    gap: 12px;
  }

  .table__cell::before {
    content: attr(data-label);
    flex-shrink: 0;
    width: 72px;
    font-size: 13.5px;
    letter-spacing: 0.08em;
    color: #c2ae94;
    padding-top: 3px;
  }
}
</style>
