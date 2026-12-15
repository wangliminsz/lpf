<script setup lang="ts">
import { onMounted, ref } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import IntroSection from './components/IntroSection.vue'
import AudienceSection from './components/AudienceSection.vue'
import ToolsSection from './components/ToolsSection.vue'
import PathSection from './components/PathSection.vue'
import ValueSection from './components/ValueSection.vue'
import TrustSection from './components/TrustSection.vue'
import ArticleSection from './components/ArticleSection.vue'
import RisksSection from './components/RisksSection.vue'
import SelfTestSection from './components/SelfTestSection.vue'
import ResourcesSection from './components/ResourcesSection.vue'
import AboutSection from './components/AboutSection.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import BackToTop from './components/BackToTop.vue'
import { fallbackContent } from './data/fallback'
import { loadLandingContent } from './lib/cms'
import type { LandingContent, ResourceItem } from './types/content'

const content = ref<LandingContent>(fallbackContent)
const resources = ref<ResourceItem[]>([])
const source = ref<'cms' | 'fallback'>('fallback')


onMounted(async () => {
  const result = await loadLandingContent()
  content.value = result.content
  resources.value = result.resources
  source.value = result.source
})
</script>

<template>
  <a class="skip-link" href="#main">跳到主要内容</a>

  <div id="top">
    <SiteHeader :brand="content.brand" :brand-en="content.brandEn" :links="content.navLinks" />

    <main id="main">
      <HeroSection :hero="content.hero" />
      <IntroSection :intro="content.intro" />
      <AudienceSection :audience="content.audience" />
      <ToolsSection :tools="content.tools" />
      <PathSection :path="content.path" />
      <ValueSection :value="content.value" />
      <TrustSection :trust="content.trust" />
      <ArticleSection :article="content.article" />
      <RisksSection :risks="content.risks" />
      <SelfTestSection />
      <ResourcesSection :resources="content.resources" :items="resources" />
      <AboutSection :about="content.about" />
      <ContactSection :title="content.cta.title" :subtitle="content.cta.subtitle" :button-label="content.cta.buttonLabel" />
    </main>

    <SiteFooter
      :brand="content.brand"
      :brand-en="content.brandEn"
      :columns="content.footerColumns"
      :note="content.footerNote"
    />
  </div>

  <BackToTop />

  <aside v-if="source === 'fallback'" class="cms-hint" aria-label="内容来源">
    <span class="cms-hint__dot" aria-hidden="true"></span>
    静态内容 · 启动 CMS 可在后台编辑
  </aside>
</template>

<style scoped>
.skip-link {
  position: absolute;
  top: -100px;
  left: var(--space-4);
  z-index: 100;
  padding: 10px 16px;
  border-radius: 8px;
  background: var(--gold);
  color: #1b140d;
  font-weight: 500;
  font-size: 15px;
  transition: top var(--transition);
}

.skip-link:focus {
  top: var(--space-4);
}

.cms-hint {
  position: fixed;
  left: var(--space-4);
  bottom: var(--space-4);
  z-index: 40;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border);
  background: rgba(27, 21, 16, 0.9);
  box-shadow: 0 10px 24px -18px rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(12px);
  font-size: 13px;
  color: #a4917c;
}

.cms-hint__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--gold);
}

@media (max-width: 640px) {
  .cms-hint {
    display: none;
  }
}
</style>
