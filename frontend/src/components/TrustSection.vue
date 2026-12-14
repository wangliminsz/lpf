<script setup lang="ts">
import GlossaryButton from './GlossaryButton.vue'
import type { TrustContent } from '../types/content'

defineProps<{ trust: TrustContent }>()
</script>

<template>
  <section class="trust" aria-labelledby="trust-title">
    <div class="container">
      <div class="trust__grid">
        <div class="trust__head reveal">
          <div class="eyebrow-row">
            <span class="eyebrow">信任区</span>
            <GlossaryButton section="trust" />
          </div>
          <h2 id="trust-title" class="trust__title">{{ trust.title }}</h2>
        </div>

        <ul class="trust__points reveal">
          <li v-for="point in trust.points" :key="point.label">
            <p class="trust__label">{{ point.label }}</p>
            <p class="trust__text">{{ point.text }}</p>
          </li>
        </ul>
      </div>

      <p class="trust__quote reveal">
        <span class="trust__quote-rule" aria-hidden="true"></span>
        {{ trust.quote }}
      </p>
    </div>
  </section>
</template>

<style scoped>
.trust {
  padding-block: var(--space-16);
  background: #15110d;
  border-top: 1px solid var(--color-border);
}

.trust__grid {
  display: grid;
  grid-template-columns: minmax(0, 0.72fr) minmax(0, 1.28fr);
  gap: clamp(2rem, 1rem + 4vw, 5rem);
  align-items: start;
}

.trust__head {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.trust__title {
  font-size: clamp(1.35rem, 1.1rem + 0.9vw, 1.85rem);
  line-height: 1.5;
  max-width: 18ch;
}

.trust__points {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-5);
}

.trust__points li {
  padding-top: var(--space-4);
  border-top: 1px solid rgba(201, 162, 92, 0.3);
}

.trust__label {
  font-size: 13.5px;
  letter-spacing: 0.16em;
  color: var(--gold-bright);
  margin-bottom: 8px;
}

.trust__text {
  font-size: 14.5px;
  line-height: 1.85;
  color: var(--color-muted-foreground);
}

.trust__quote {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: var(--space-10);
  padding-top: var(--space-6);
  border-top: 1px solid var(--color-border);
  font-family: var(--font-serif);
  font-size: clamp(1.05rem, 0.95rem + 0.5vw, 1.3rem);
  letter-spacing: 0.06em;
  color: #d9c5a4;
}

.trust__quote-rule {
  width: 40px;
  height: 1px;
  background: linear-gradient(90deg, var(--gold), transparent);
  flex-shrink: 0;
}

@media (max-width: 900px) {
  .trust__grid {
    grid-template-columns: 1fr;
  }

  .trust__points {
    grid-template-columns: 1fr;
  }
}
</style>
