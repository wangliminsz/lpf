<script setup lang="ts">
import GlossaryButton from './GlossaryButton.vue'
import AppIcon from './AppIcon.vue'
import type { PathContent } from '../types/content'

defineProps<{ path: PathContent }>()
</script>

<template>
  <section id="process" class="section process" aria-labelledby="process-title">
    <div class="container">
      <div class="process__head reveal">
        <div class="eyebrow-row">
          <span class="eyebrow">运作流程</span>
          <GlossaryButton section="process" />
        </div>
        <h2 id="process-title" class="section-title">{{ path.title }}</h2>
        <p class="section-copy">{{ path.intro }}</p>
      </div>

      <ol class="process__grid">
        <li
          v-for="(step, index) in path.steps"
          :key="step.title"
          class="step reveal"
          :style="{ transitionDelay: `${(index % 4) * 60}ms` }"
        >
          <span class="step__index">{{ String(index + 1).padStart(2, '0') }}</span>
          <h3 class="step__title">{{ step.title }}</h3>
          <p class="step__copy">{{ step.description }}</p>
        </li>
      </ol>

      <p class="process__caveat reveal">
        <span class="process__caveat-icon"><AppIcon name="alert" :size="16" /></span>
        {{ path.caveat }}
      </p>
    </div>
  </section>
</template>

<style scoped>
.process {
  background:
    linear-gradient(180deg, rgba(201, 162, 92, 0.04), transparent 40%),
    #17120e;
}

.process__head {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  max-width: 720px;
}

.process__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin-top: var(--space-10);
  border-top: 1px solid var(--color-border);
  border-left: 1px solid var(--color-border);
}

.step {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: var(--space-6) var(--space-5);
  border-right: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
  transition: background-color var(--transition);
}

.step:hover {
  background: rgba(201, 162, 92, 0.05);
}

.step__index {
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.1em;
  color: #c9a066;
  margin-bottom: var(--space-2);
}

.step__title {
  font-size: 1rem;
  letter-spacing: 0.04em;
}

.step__copy {
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--color-muted-foreground);
}

.process__caveat {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  max-width: 760px;
  margin-top: var(--space-8);
  padding: var(--space-4) var(--space-5);
  border-radius: var(--radius-md);
  border: 1px solid rgba(201, 162, 92, 0.22);
  background: rgba(201, 162, 92, 0.05);
  font-size: 15px;
  line-height: 1.8;
  color: #cbb99f;
}

.process__caveat-icon {
  flex-shrink: 0;
  color: var(--gold);
  margin-top: 2px;
}

@media (max-width: 900px) {
  .process__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .process__grid {
    grid-template-columns: 1fr;
    margin-top: var(--space-8);
  }
}
</style>
