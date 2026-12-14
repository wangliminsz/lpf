<script setup lang="ts">
import GlossaryButton from './GlossaryButton.vue'
import AppIcon from './AppIcon.vue'
import StructurePanel from './StructurePanel.vue'
import type { HeroContent } from '../types/content'

defineProps<{ hero: HeroContent }>()
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero__backdrop" aria-hidden="true">
      <div class="hero__texture"></div>
      <div class="hero__glow hero__glow--one"></div>
      <div class="hero__glow hero__glow--two"></div>
    </div>

    <div class="container hero__inner">
      <div class="hero__copy">
        <div class="eyebrow-row">
          <span class="eyebrow hero__eyebrow">
            <span class="hero__eyebrow-dot" aria-hidden="true"></span>
            {{ hero.eyebrow }}
          </span>
          <GlossaryButton section="hero" />
        </div>

        <h1 id="hero-title" class="hero__title">
          {{ hero.title }}
          <span class="hero__accent">{{ hero.titleAccent }}</span>
        </h1>

        <p class="hero__slogan">
          <span class="hero__rule" aria-hidden="true"></span>
          {{ hero.slogan }}
        </p>

        <p class="hero__subtitle">{{ hero.subtitle }}</p>

        <div class="hero__actions">
          <a class="btn btn--primary" :href="hero.primaryCta.href">
            {{ hero.primaryCta.label }}
            <AppIcon name="arrow-right" :size="17" />
          </a>
          <a class="btn btn--ghost" :href="hero.secondaryCta.href">{{ hero.secondaryCta.label }}</a>
        </div>

        <a class="hero__tertiary" :href="hero.tertiaryCta.href">
          {{ hero.tertiaryCta.label }}
          <AppIcon name="arrow-right" :size="15" />
        </a>

        <p class="hero__note">
          <AppIcon name="lock" :size="13" />
          {{ hero.note }}
        </p>
      </div>

      <div class="hero__visual">
        <StructurePanel />
      </div>
    </div>

    <div class="container hero__strip">
      <div class="hero__strip-item">
        <span class="hero__strip-label">制度生效</span>
        <span class="hero__strip-value">2020.08.31</span>
      </div>
      <div class="hero__strip-item">
        <span class="hero__strip-label">载体性质</span>
        <span class="hero__strip-value">私募基金 · 有限合伙</span>
      </div>
      <div class="hero__strip-item">
        <span class="hero__strip-label">内容边界</span>
        <span class="hero__strip-value">科普 · 初筛 · 专业沟通</span>
      </div>
      <div class="hero__strip-item">
        <span class="hero__strip-label">适用对象</span>
        <span class="hero__strip-value">有真实订单的出海企业</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding-block: clamp(2.5rem, 1.5rem + 4vw, 4.5rem) 0;
}

.hero__backdrop {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}

.hero__texture {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(233, 216, 188, 0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(233, 216, 188, 0.04) 1px, transparent 1px);
  background-size: 88px 88px;
  mask-image: radial-gradient(ellipse 80% 70% at 50% 0%, #000 25%, transparent 80%);
  -webkit-mask-image: radial-gradient(ellipse 80% 70% at 50% 0%, #000 25%, transparent 80%);
}

.hero__glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(20px);
}

.hero__glow--one {
  width: 720px;
  height: 720px;
  top: -380px;
  left: -160px;
  background: radial-gradient(circle, rgba(201, 162, 92, 0.18), transparent 65%);
}

.hero__glow--two {
  width: 620px;
  height: 620px;
  top: -120px;
  right: -260px;
  background: radial-gradient(circle, rgba(141, 112, 67, 0.16), transparent 68%);
}

.hero__inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  align-items: center;
  gap: clamp(2rem, 1rem + 4vw, 4.5rem);
  padding-bottom: clamp(3rem, 2rem + 4vw, 5rem);
}

.hero__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-5);
  animation: copy-in 750ms var(--ease-out) both;
}

@keyframes copy-in {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
}

.hero__title {
  font-size: clamp(2rem, 1.4rem + 2.2vw, 2.95rem);
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: 0.03em;
  color: var(--color-ink);
  white-space: pre-line;
  max-width: 24ch;
}

.hero__accent {
  display: block;
  margin-top: 6px;
  white-space: nowrap;
  color: #f3dba9;
}

.hero__slogan {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--font-serif);
  font-size: clamp(0.95rem, 0.9rem + 0.3vw, 1.1rem);
  letter-spacing: 0.06em;
  color: #d8c3a0;
}

.hero__rule {
  width: 26px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--gold));
  flex-shrink: 0;
}

.hero__subtitle {
  max-width: 56ch;
  font-size: 0.95rem;
  line-height: 2;
  color: var(--color-muted-foreground);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-1);
}

.hero__actions .btn {
  min-height: 48px;
}

.hero__tertiary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 15.5px;
  color: var(--gold-bright);
  border-bottom: 1px solid rgba(201, 162, 92, 0.35);
  padding-bottom: 2px;
}

.hero__tertiary:hover {
  color: #f4dfb8;
}

.hero__tertiary svg {
  transition: transform var(--transition);
}

.hero__tertiary:hover svg {
  transform: translateX(3px);
}

.hero__note {
  display: inline-flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  line-height: 1.7;
  color: #ddcdb6;
}

.hero__note svg {
  flex-shrink: 0;
  margin-top: 4px;
}

.hero__visual {
  min-width: 0;
  max-width: 480px;
  width: 100%;
  margin-left: auto;
}

.hero__strip {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid var(--color-border);
}

.hero__strip-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: var(--space-5) var(--space-5) var(--space-6);
}

.hero__strip-item + .hero__strip-item {
  border-left: 1px solid var(--color-border);
}

.hero__strip-label {
  font-size: 13px;
  letter-spacing: 0.14em;
  color: #c0ad95;
}

.hero__strip-value {
  font-family: var(--font-serif);
  font-size: 15.5px;
  letter-spacing: 0.03em;
  color: #d9c9b2;
}

@media (max-width: 1000px) {
  .hero__inner {
    grid-template-columns: 1fr;
    gap: var(--space-10);
  }

  .hero__visual {
    max-width: 480px;
    margin-inline: auto;
  }

  .hero__strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .hero__strip-item:nth-child(3) {
    border-left: 0;
    border-top: 1px solid var(--color-border);
  }

  .hero__strip-item:nth-child(4) {
    border-top: 1px solid var(--color-border);
  }
}

.hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  border-radius: var(--radius-pill);
  border: 1.5px solid rgba(201, 162, 92, 0.6);
  background: linear-gradient(100deg, rgba(201, 162, 92, 0.26), rgba(201, 162, 92, 0.06));
  box-shadow: 0 12px 34px -22px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(255, 244, 224, 0.16);
  color: var(--gold-bright);
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-align: left;
}

.hero__eyebrow-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--gold-bright);
  box-shadow: 0 0 12px rgba(227, 192, 122, 0.9);
  flex: 0 0 auto;
}

.hero__eyebrow::after {
  content: '';
  width: 34px;
  height: 1px;
  background: linear-gradient(90deg, rgba(201, 162, 92, 0.8), rgba(201, 162, 92, 0));
  flex: 0 0 auto;
}

@media (max-width: 560px) {
  .hero__eyebrow {
    padding: 10px 18px;
    font-size: 14.5px;
    letter-spacing: 0.1em;
    gap: 8px;
  }

  .hero__eyebrow::after {
    width: 18px;
  }

  .hero__title {
    font-size: 1.78rem;
    letter-spacing: 0.02em;
  }

  .hero__accent {
    white-space: normal;
    font-size: 0.94em;
  }

  .hero__actions {
    width: 100%;
  }

  .hero__actions .btn {
    width: 100%;
  }

  .hero__strip-item {
    padding-inline: var(--space-3);
  }
}
</style>