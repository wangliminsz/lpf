<script setup lang="ts">
import GlossaryButton from './GlossaryButton.vue'
import { reactive, ref } from 'vue'
import AppIcon from './AppIcon.vue'
import { submitLead } from '../lib/cms'

defineProps<{ title: string; subtitle: string; buttonLabel: string }>()

const form = reactive({
  name: '',
  company: '',
  role: '',
  contact: '',
  region: '',
  needType: '架构初谈',
  project: '',
  hasOrders: '已有稳定订单',
  message: '',
})

const errors = reactive({ name: '', company: '', contact: '', project: '' })
const submitting = ref(false)
const status = ref<{ ok: boolean; message: string } | null>(null)

const needOptions = ['架构初谈', '自测结果解读', '资源与内容合作', '其他']
const orderOptions = ['已有稳定订单', '有订单，尚未放量', '暂无订单，准备中']

function validate(): boolean {
  errors.name = form.name.trim().length < 2 ? '请填写姓名。' : ''
  errors.company = form.company.trim().length < 2 ? '请填写公司名称。' : ''
  errors.contact = form.contact.trim().length < 5 ? '请填写邮箱或手机号，便于回复。' : ''
  errors.project = form.project.trim().length < 6 ? '请用一句话说明项目与资金用途。' : ''
  return !errors.name && !errors.company && !errors.contact && !errors.project
}

async function onSubmit() {
  status.value = null
  if (!validate()) {
    return
  }

  submitting.value = true
  const result = await submitLead({
    name: form.name.trim(),
    company: form.company.trim(),
    role: form.role.trim(),
    contact: form.contact.trim(),
    region: form.region.trim(),
    needType: form.needType,
    project: form.project.trim(),
    hasOrders: form.hasOrders,
    message: form.message.trim(),
  })
  submitting.value = false
  status.value = result

  if (result.ok) {
    form.name = ''
    form.company = ''
    form.role = ''
    form.contact = ''
    form.region = ''
    form.project = ''
    form.message = ''
  }
}
</script>

<template>
  <section id="contact" class="section contact" aria-labelledby="contact-title">
    <div class="container">
      <div class="contact__panel reveal">
        <div class="contact__backdrop" aria-hidden="true"></div>

        <div class="contact__copy">
          <div class="eyebrow-row">
            <span class="eyebrow contact__eyebrow">
              <AppIcon name="mail" :size="13" />
              预约沟通
            </span>
            <GlossaryButton section="contact" />
          </div>
          <h2 id="contact-title" class="contact__title">{{ title }}</h2>
          <p class="contact__subtitle">{{ subtitle }}</p>

          <ul class="contact__points">
            <li>
              <AppIcon name="check" :size="14" />
              初谈只讨论问题、条件与下一步
            </li>
            <li>
              <AppIcon name="check" :size="14" />
              不收款、不签约、不承诺结果
            </li>
            <li>
              <AppIcon name="check" :size="14" />
              信息仅用于判断是否适合进入初谈
            </li>
          </ul>

          <p class="contact__privacy">
            <AppIcon name="lock" :size="13" />
            请勿提交证件、银行账户、合同全文或商业秘密；本站不会索要这些材料。
          </p>
        </div>

        <form class="contact__form" novalidate @submit.prevent="onSubmit">
          <div class="field">
            <label for="lead-name">姓名 <span aria-hidden="true">*</span></label>
            <input
              id="lead-name"
              v-model="form.name"
              type="text"
              autocomplete="name"
              placeholder="您的姓名"
              :aria-invalid="Boolean(errors.name)"
              aria-describedby="lead-name-error"
            />
            <p v-if="errors.name" id="lead-name-error" class="field__error">{{ errors.name }}</p>
          </div>

          <div class="field">
            <label for="lead-company">公司 <span aria-hidden="true">*</span></label>
            <input
              id="lead-company"
              v-model="form.company"
              type="text"
              autocomplete="organization"
              placeholder="公司全称"
              :aria-invalid="Boolean(errors.company)"
              aria-describedby="lead-company-error"
            />
            <p v-if="errors.company" id="lead-company-error" class="field__error">{{ errors.company }}</p>
          </div>

          <div class="field">
            <label for="lead-role">职务</label>
            <input id="lead-role" v-model="form.role" type="text" autocomplete="organization-title" placeholder="如：董事长 / 财务负责人" />
          </div>

          <div class="field">
            <label for="lead-contact">联系方式 <span aria-hidden="true">*</span></label>
            <input
              id="lead-contact"
              v-model="form.contact"
              type="text"
              autocomplete="email"
              placeholder="邮箱或手机号"
              :aria-invalid="Boolean(errors.contact)"
              aria-describedby="lead-contact-error"
            />
            <p v-if="errors.contact" id="lead-contact-error" class="field__error">{{ errors.contact }}</p>
          </div>

          <div class="field">
            <label for="lead-region">所在地区</label>
            <input id="lead-region" v-model="form.region" type="text" placeholder="如：深圳 / 香港 / 越南" />
          </div>

          <div class="field">
            <label for="lead-need">需求类型</label>
            <select id="lead-need" v-model="form.needType">
              <option v-for="option in needOptions" :key="option" :value="option">{{ option }}</option>
            </select>
          </div>

          <div class="field field--wide">
            <label for="lead-project">项目一句话 <span aria-hidden="true">*</span></label>
            <textarea
              id="lead-project"
              v-model="form.project"
              rows="3"
              placeholder="做什么、卖到哪里、现在缺多少、钱用在哪"
              :aria-invalid="Boolean(errors.project)"
              aria-describedby="lead-project-error"
            ></textarea>
            <p v-if="errors.project" id="lead-project-error" class="field__error">{{ errors.project }}</p>
          </div>

          <div class="field">
            <label for="lead-orders">订单情况</label>
            <select id="lead-orders" v-model="form.hasOrders">
              <option v-for="option in orderOptions" :key="option" :value="option">{{ option }}</option>
            </select>
          </div>

          <div class="field">
            <label for="lead-message">希望沟通的内容</label>
            <input id="lead-message" v-model="form.message" type="text" placeholder="可选" />
          </div>

          <button class="btn btn--primary contact__submit" type="submit" :disabled="submitting">
            {{ submitting ? '提交中…' : buttonLabel }}
            <AppIcon v-if="!submitting" name="arrow-right" :size="16" />
          </button>

          <p class="contact__legal">提交信息不等于接受委托，也不构成融资承诺。</p>

          <p v-if="status" class="contact__status" :class="{ 'contact__status--error': !status.ok }" role="status">
            {{ status.message }}
          </p>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  padding-block: var(--space-16) var(--space-20);
  background: #15110d;
}

.contact__panel {
  position: relative;
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  gap: clamp(2rem, 1rem + 3vw, 4rem);
  padding: clamp(1.8rem, 1.2rem + 2.4vw, 3.2rem);
  border-radius: var(--radius-xl);
  border: 1px solid rgba(201, 162, 92, 0.24);
  background:
    radial-gradient(ellipse 80% 110% at 100% 0%, rgba(201, 162, 92, 0.16), transparent 58%),
    linear-gradient(155deg, #241b14, #1a140f 60%, #1b1510);
  box-shadow: 0 50px 90px -64px rgba(0, 0, 0, 0.95);
}

.contact__backdrop {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(233, 216, 188, 0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(233, 216, 188, 0.04) 1px, transparent 1px);
  background-size: 64px 64px;
  mask-image: radial-gradient(ellipse 70% 90% at 10% 20%, #000, transparent 75%);
  -webkit-mask-image: radial-gradient(ellipse 70% 90% at 10% 20%, #000, transparent 75%);
  pointer-events: none;
}

.contact__copy {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-4);
}

.contact__title {
  font-size: clamp(1.6rem, 1.3rem + 1.2vw, 2.2rem);
  line-height: 1.45;
  max-width: 16ch;
}

.contact__subtitle {
  max-width: 42ch;
  font-size: 15.5px;
  line-height: 1.95;
  color: var(--color-muted-foreground);
}

.contact__points {
  display: grid;
  gap: 10px;
  margin-top: var(--space-2);
}

.contact__points li {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 14.5px;
  color: #c6b49b;
}

.contact__points svg {
  color: var(--gold);
  flex-shrink: 0;
}

.contact__privacy {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: var(--space-2);
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border);
  font-size: 13.5px;
  line-height: 1.7;
  color: #c2ae94;
}

.contact__privacy svg {
  flex-shrink: 0;
  margin-top: 3px;
}

.contact__form {
  position: relative;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4);
  align-content: start;
  padding: var(--space-6);
  border-radius: var(--radius-lg);
  border: 1px solid rgba(233, 216, 188, 0.14);
  background: rgba(14, 11, 8, 0.42);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}

.field {
  display: grid;
  gap: 6px;
  min-width: 0;
}

.field--wide {
  grid-column: 1 / -1;
}

.field label {
  font-size: 14px;
  letter-spacing: 0.04em;
  color: #cbb8a0;
}

.field label span {
  color: #c1846c;
}

.field input,
.field select,
.field textarea {
  width: 100%;
  min-height: 42px;
  padding: 0 13px;
  border-radius: 8px;
  border: 1px solid rgba(233, 216, 188, 0.16);
  background: rgba(255, 248, 236, 0.04);
  color: #f1e5d2;
  font-family: inherit;
  font-size: 15px;
  transition:
    border-color var(--transition),
    background-color var(--transition),
    box-shadow var(--transition);
}

.field textarea {
  padding-block: 10px;
  resize: vertical;
  min-height: 84px;
  line-height: 1.7;
}

.field input::placeholder,
.field textarea::placeholder {
  color: #7d6c58;
}

.field input:focus,
.field select:focus,
.field textarea:focus {
  outline: none;
  border-color: rgba(201, 162, 92, 0.64);
  background: rgba(255, 248, 236, 0.07);
  box-shadow: 0 0 0 3px rgba(201, 162, 92, 0.14);
}

.field select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23c9a25c' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 13px center;
  padding-right: 34px;
}

.field select option {
  background: #241b14;
  color: #f1e5d2;
}

.field input[aria-invalid='true'],
.field textarea[aria-invalid='true'] {
  border-color: rgba(224, 122, 106, 0.7);
}

.field__error {
  font-size: 14px;
  color: #e0917f;
}

.contact__submit {
  grid-column: 1 / -1;
  width: 100%;
  min-height: 46px;
  margin-top: var(--space-1);
}

.contact__submit:disabled {
  opacity: 0.7;
  cursor: progress;
}

.contact__legal {
  grid-column: 1 / -1;
  font-size: 13.5px;
  line-height: 1.6;
  color: #c2ae94;
}

.contact__status {
  grid-column: 1 / -1;
  padding: 12px 14px;
  border-radius: 8px;
  background: rgba(127, 191, 154, 0.12);
  border: 1px solid rgba(127, 191, 154, 0.24);
  font-size: 14.5px;
  line-height: 1.8;
  color: #b8e0c9;
}

.contact__status--error {
  background: rgba(224, 122, 106, 0.12);
  border-color: rgba(224, 122, 106, 0.3);
  color: #f0b3a6;
}

@media (max-width: 900px) {
  .contact__panel {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .contact__form {
    grid-template-columns: 1fr;
    padding: var(--space-5);
  }
}
</style>
