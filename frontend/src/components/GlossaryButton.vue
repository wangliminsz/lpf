<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import AppIcon from './AppIcon.vue'
import { glossary } from '../data/glossary'

const props = withDefaults(defineProps<{ section: string; tone?: 'dark' | 'light' }>(), {
  tone: 'dark',
})

const terms = computed(() => glossary[props.section] ?? [])
const open = ref(false)

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    close()
  }
}

function lockScroll(lock: boolean) {
  if (typeof document === 'undefined') return
  document.body.style.overflow = lock ? 'hidden' : ''
}

function show() {
  if (!terms.value.length) return
  open.value = true
  lockScroll(true)
  window.addEventListener('keydown', onKeydown)
}

function close() {
  open.value = false
  lockScroll(false)
  window.removeEventListener('keydown', onKeydown)
}

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  lockScroll(false)
})
</script>

<template>
  <button
    v-if="terms.length"
    type="button"
    class="glossary-btn"
    :class="`glossary-btn--${tone}`"
    :aria-haspopup="'dialog'"
    @click="show"
  >
    <AppIcon name="book" :size="15" />
    名词解释
    <span class="glossary-btn__count">{{ terms.length }}</span>
  </button>

  <Teleport to="body">
    <div v-if="open" class="glossary-modal" @click.self="close">
      <div class="glossary-modal__panel" role="dialog" aria-modal="true" aria-labelledby="glossary-modal-title">
        <div class="glossary-modal__head">
          <div>
            <p class="glossary-modal__kicker">本区专业名词</p>
            <h3 id="glossary-modal-title" class="glossary-modal__title">名词解释</h3>
          </div>
          <button type="button" class="glossary-modal__close" aria-label="关闭" @click="close">
            <AppIcon name="close" :size="18" />
          </button>
        </div>

        <dl class="glossary-modal__list">
          <div v-for="item in terms" :key="item.term" class="glossary-modal__item">
            <dt>
              <span class="glossary-modal__term">{{ item.term }}</span>
              <span class="glossary-modal__full">{{ item.full }}</span>
            </dt>
            <dd>{{ item.desc }}</dd>
          </div>
        </dl>

        <p class="glossary-modal__foot">
          以上为通俗解释，不构成法律、税务或投资意见；具体以正式文件与监管口径为准。
        </p>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.glossary-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 13px;
  border-radius: var(--radius-pill);
  font-size: 13.5px;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition: border-color var(--transition), background var(--transition), color var(--transition);
}

.glossary-btn__count {
  padding: 0 6px;
  border-radius: var(--radius-pill);
  font-size: 12px;
  line-height: 18px;
  background: rgba(201, 162, 92, 0.2);
}

.glossary-btn--dark {
  border: 1px solid rgba(201, 162, 92, 0.35);
  background: rgba(201, 162, 92, 0.08);
  color: #e6cfa4;
}

.glossary-btn--dark:hover {
  border-color: rgba(201, 162, 92, 0.7);
  background: rgba(201, 162, 92, 0.16);
  color: #f6e3bd;
}

.glossary-btn--light {
  border: 1px solid rgba(148, 104, 42, 0.4);
  background: rgba(148, 104, 42, 0.08);
  color: #8a6428;
}

.glossary-btn--light:hover {
  border-color: rgba(148, 104, 42, 0.7);
  background: rgba(148, 104, 42, 0.14);
  color: #6f4f1d;
}

.glossary-modal {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(16px, 4vw, 48px);
  background: rgba(8, 6, 4, 0.72);
  backdrop-filter: blur(8px);
}

.glossary-modal__panel {
  width: min(760px, 100%);
  max-height: min(78vh, 720px);
  overflow-y: auto;
  padding: clamp(20px, 3vw, 32px);
  border-radius: var(--radius-lg);
  border: 1px solid rgba(201, 162, 92, 0.28);
  background: linear-gradient(170deg, #1d1712, #14100c);
  box-shadow: 0 40px 90px -40px rgba(0, 0, 0, 0.9);
}

.glossary-modal__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
}

.glossary-modal__kicker {
  font-size: 12.5px;
  letter-spacing: 0.18em;
  color: #b79a6b;
}

.glossary-modal__title {
  margin-top: 4px;
  font-family: var(--font-serif);
  font-size: clamp(1.35rem, 1.1rem + 0.8vw, 1.65rem);
  color: #f4e8d3;
}

.glossary-modal__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(201, 162, 92, 0.3);
  background: rgba(255, 255, 255, 0.04);
  color: #e6cfa4;
  cursor: pointer;
  flex: 0 0 auto;
}

.glossary-modal__close:hover {
  background: rgba(201, 162, 92, 0.16);
}

.glossary-modal__list {
  display: grid;
  gap: 14px;
}

.glossary-modal__item {
  padding: 14px 16px;
  border-radius: var(--radius-md);
  border: 1px solid rgba(201, 162, 92, 0.14);
  background: rgba(255, 255, 255, 0.025);
}

.glossary-modal__term {
  font-family: var(--font-serif);
  font-size: 16.5px;
  font-weight: 600;
  color: #f0d7a6;
}

.glossary-modal__full {
  margin-left: 10px;
  font-size: 13.5px;
  color: #bda88a;
}

.glossary-modal__item dd {
  margin: 6px 0 0;
  font-size: 15px;
  line-height: 1.85;
  color: #ddcdb6;
}

.glossary-modal__foot {
  margin-top: var(--space-4);
  padding-top: var(--space-3);
  border-top: 1px solid rgba(233, 216, 188, 0.1);
  font-size: 13px;
  line-height: 1.8;
  color: #a8937a;
}
</style>
