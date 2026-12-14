<script setup lang="ts">
import AppIcon from './AppIcon.vue'
</script>

<template>
  <div class="structure">
    <div class="structure__head">
      <p class="structure__title">LPF 典型结构（示意）</p>
      <span class="structure__tag">私募载体</span>
    </div>

    <div class="node node--lp">
      <div class="node__main">
        <span class="node__icon"><AppIcon name="users" :size="16" /></span>
        <div>
          <p class="node__name">LP · 有限合伙人</p>
          <p class="node__meta">至少一名 · 以出资为限承担责任</p>
        </div>
      </div>
    </div>

    <div class="connector" aria-hidden="true"><span></span></div>

    <div class="node node--fund">
      <div class="node__main">
        <span class="node__icon node__icon--gold"><AppIcon name="layers" :size="16" /></span>
        <div>
          <p class="node__name">LPF · 香港有限合伙基金</p>
          <p class="node__meta">GP + 书面 LPA + 香港注册地址 + AML 安排</p>
        </div>
      </div>
      <ul class="fund__roles">
        <li>GP · 无限责任</li>
        <li>投资经理</li>
        <li>托管 / 审计</li>
      </ul>
    </div>

    <div class="connector" aria-hidden="true"><span></span></div>

    <div class="node node--project">
      <div class="node__main">
        <span class="node__icon"><AppIcon name="building" :size="16" /></span>
        <div>
          <p class="node__name">项目 SPV / 被投企业</p>
          <p class="node__meta">股权、可转债、优先股、夹层或封闭订单</p>
        </div>
      </div>
    </div>

    <div class="structure__foot">
      <span class="structure__dot"></span>
      结构示意，不构成任何基金份额的要约或承诺
    </div>
  </div>
</template>

<style scoped>
.structure {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: var(--space-6);
  border-radius: var(--radius-xl);
  border: 1px solid rgba(233, 216, 188, 0.16);
  background:
    radial-gradient(ellipse 90% 60% at 100% 0%, rgba(201, 162, 92, 0.14), transparent 60%),
    linear-gradient(165deg, rgba(45, 35, 26, 0.92), rgba(28, 22, 17, 0.94));
  box-shadow: 0 40px 80px -50px rgba(0, 0, 0, 0.95), inset 0 1px 0 rgba(255, 240, 214, 0.06);
  animation: card-in 900ms var(--ease-out) both;
}

@keyframes card-in {
  from {
    opacity: 0;
    transform: translateY(22px);
  }
}

.structure__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--color-border);
}

.structure__title {
  font-size: 15px;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: var(--color-ink);
}

.structure__tag {
  font-size: 13px;
  letter-spacing: 0.12em;
  color: var(--gold-bright);
  padding: 3px 9px;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(201, 162, 92, 0.3);
  background: rgba(201, 162, 92, 0.08);
}

.node {
  border-radius: var(--radius-md);
  border: 1px solid rgba(233, 216, 188, 0.12);
  background: rgba(255, 246, 230, 0.03);
  padding: 12px 14px;
}

.node--fund {
  border-color: rgba(201, 162, 92, 0.4);
  background: rgba(201, 162, 92, 0.07);
  box-shadow: inset 0 0 0 1px rgba(201, 162, 92, 0.06);
}

.node__main {
  display: flex;
  align-items: center;
  gap: 12px;
}

.node__icon {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  color: #cbb596;
  background: rgba(255, 245, 228, 0.06);
  border: 1px solid rgba(233, 216, 188, 0.12);
}

.node__icon--gold {
  color: var(--gold-bright);
  background: rgba(201, 162, 92, 0.14);
  border-color: rgba(201, 162, 92, 0.32);
}

.node__name {
  font-size: 15.5px;
  font-weight: 500;
  color: var(--color-ink);
  line-height: 1.4;
}

.node__meta {
  font-size: 14px;
  line-height: 1.5;
  color: var(--color-muted-foreground);
  margin-top: 2px;
}

.fund__roles {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-left: 44px;
}

.fund__roles li {
  font-size: 13px;
  letter-spacing: 0.02em;
  padding: 3px 8px;
  border-radius: 5px;
  background: rgba(255, 245, 228, 0.05);
  border: 1px solid rgba(233, 216, 188, 0.1);
  color: #c3b198;
}

.connector {
  height: 16px;
  display: grid;
  place-items: center;
}

.connector span {
  width: 1px;
  height: 100%;
  background: linear-gradient(180deg, rgba(201, 162, 92, 0.12), rgba(201, 162, 92, 0.5));
}

.structure__foot {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: var(--space-2);
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border);
  font-size: 13px;
  color: var(--color-muted-foreground);
}

.structure__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--gold);
}

@media (max-width: 520px) {
  .structure {
    padding: var(--space-5);
  }

  .fund__roles {
    padding-left: 0;
  }
}
</style>
