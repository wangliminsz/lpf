<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from './AppIcon.vue'
import type { NavLink } from '../types/content'

defineProps<{ brand: string; brandEn: string; links: NavLink[] }>()

const scrolled = ref(false)
const menuOpen = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 12
}

function closeMenu() {
  menuOpen.value = false
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header class="header" :class="{ 'header--scrolled': scrolled, 'header--open': menuOpen }">
    <div class="container header__inner">
      <a class="brand" href="#top" aria-label="融通出海 首页">
        <img class="brand__logo" src="/brand/logo-square.jpg" alt="" width="40" height="40" />
        <span class="brand__text">
          <span class="brand__name">{{ brand }}</span>
          <span class="brand__en">GLOBALLINK FROM<br />HONGKONG</span>
        </span>
      </a>

      <nav class="nav" aria-label="主导航">
        <a v-for="link in links" :key="link.href" class="nav__link" :href="link.href">{{ link.label }}</a>
      </nav>

      <div class="header__actions">
        <a class="btn btn--primary header__cta" href="#contact">
          预约架构初谈
          <AppIcon name="arrow-right" :size="16" />
        </a>
      </div>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="mobile-nav"
        :aria-label="menuOpen ? '关闭导航' : '打开导航'"
        @click="menuOpen = !menuOpen"
      >
        <AppIcon :name="menuOpen ? 'close' : 'menu'" :size="22" />
      </button>
    </div>

    <div id="mobile-nav" class="mobile-nav" :hidden="!menuOpen">
      <nav aria-label="移动端导航">
        <a v-for="link in links" :key="link.href" :href="link.href" @click="closeMenu">{{ link.label }}</a>
      </nav>
      <a class="btn btn--primary mobile-nav__cta" href="#contact" @click="closeMenu">预约架构初谈</a>
      <p class="mobile-nav__note">制度科普与项目初筛 · 不公开募资、不代收资金</p>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  border-bottom: 1px solid transparent;
  transition:
    background-color var(--transition),
    border-color var(--transition),
    box-shadow var(--transition);
}

.header--scrolled {
  background: rgba(21, 17, 13, 0.86);
  border-bottom-color: rgba(233, 216, 188, 0.1);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  box-shadow: 0 18px 40px -30px rgba(0, 0, 0, 0.9);
}

.header__inner {
  display: flex;
  align-items: center;
  gap: var(--space-8);
  height: var(--header-height);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.brand__logo {
  width: 40px;
  height: 40px;
  border-radius: 9px;
  border: 1px solid rgba(201, 162, 92, 0.4);
  box-shadow: 0 8px 18px -12px rgba(0, 0, 0, 0.9);
  object-fit: cover;
}

.brand__text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.brand__name {
  font-family: var(--font-serif);
  font-size: 1.16rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: var(--color-ink);
}

.brand__en {
  font-size: 12.5px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--color-muted-foreground);
}

.nav {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  margin-left: var(--space-4);
}

.nav__link {
  position: relative;
  font-size: 15.5px;
  font-weight: 400;
  color: var(--color-foreground);
  padding-block: 6px;
  white-space: nowrap;
  transition: color var(--transition);
}

.nav__link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--gold);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform var(--transition);
}

.nav__link:hover {
  color: var(--gold-bright);
}

.nav__link:hover::after {
  transform: scaleX(1);
}

.header__actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: var(--space-4);
  flex-shrink: 0;
}

.header__cta {
  min-height: 40px;
  padding-inline: 16px;
  font-size: 14.5px;
  white-space: nowrap;
  flex-shrink: 0;
}

.menu-toggle {
  display: none;
  margin-left: auto;
  width: 42px;
  height: 42px;
  place-items: center;
  border-radius: 10px;
  border: 1px solid var(--color-border-strong);
  color: var(--color-ink);
}

.mobile-nav {
  display: none;
}

@media (max-width: 1120px) {
  .nav {
    display: none;
  }

  .header__actions {
    margin-left: auto;
  }

  .menu-toggle {
    display: grid;
    margin-left: 0;
  }
}

@media (max-width: 560px) {
  .header__actions {
    display: none;
  }

  .menu-toggle {
    margin-left: auto;
  }

  .header {
    background: rgba(21, 17, 13, 0.94);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-bottom-color: rgba(233, 216, 188, 0.1);
  }

  .brand__en {
    display: none;
  }

  .mobile-nav {
    display: grid;
    gap: var(--space-4);
    padding: var(--space-4) var(--space-6) var(--space-6);
    border-bottom: 1px solid var(--color-border);
    background: #1b1510;
    box-shadow: 0 24px 40px -30px rgba(0, 0, 0, 0.9);
  }

  .mobile-nav[hidden] {
    display: none;
  }

  .mobile-nav nav {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2px;
  }

  .mobile-nav nav a {
    padding: var(--space-3) var(--space-2);
    border-radius: 8px;
    font-size: 16px;
    color: var(--color-foreground);
  }

  .mobile-nav nav a:hover {
    background: var(--color-muted);
    color: var(--gold-bright);
  }

  .mobile-nav__cta {
    width: 100%;
  }

  .mobile-nav__note {
    font-size: 14px;
    color: var(--color-muted-foreground);
    text-align: center;
    line-height: 1.6;
  }
}
</style>
