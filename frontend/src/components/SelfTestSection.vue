<script setup lang="ts">
import GlossaryButton from './GlossaryButton.vue'
import { computed, reactive, ref } from 'vue'
import AppIcon from './AppIcon.vue'
import { submitSelfTest } from '../lib/cms'
import { evaluateSelfTest, selfTestQuestions, type SelfTestResult } from '../data/selfTest'

const answers = reactive<Record<string, number | null>>(
  Object.fromEntries(selfTestQuestions.map((question) => [question.id, null])),
)

const submitted = ref(false)
const result = ref<SelfTestResult | null>(null)

const sendContact = ref('')
const sendError = ref('')
const sending = ref(false)
const sendStatus = ref<{ ok: boolean; message: string } | null>(null)

const answeredCount = computed(
  () => selfTestQuestions.filter((question) => answers[question.id] !== null).length,
)

const progress = computed(() => Math.round((answeredCount.value / selfTestQuestions.length) * 100))
const canSubmit = computed(() => answeredCount.value === selfTestQuestions.length)
const score = computed(() =>
  selfTestQuestions.reduce((sum, question) => {
    const value = answers[question.id]
    return sum + (typeof value === 'number' ? value : 0)
  }, 0),
)

function choose(questionId: string, value: number) {
  answers[questionId] = value
  if (submitted.value) {
    submitted.value = false
    result.value = null
  }
}

function onSubmit() {
  if (!canSubmit.value) {
    return
  }
  const scores: number[] = []
  const blockers: boolean[] = []

  selfTestQuestions.forEach((question) => {
    const selected = answers[question.id]
    const option = question.options.find((item) => item.score === selected)
    scores.push(option ? option.score : 0)
    blockers.push(Boolean(option?.blockers))
  })

  result.value = evaluateSelfTest(scores, blockers)
  submitted.value = true
}

function reset() {
  selfTestQuestions.forEach((question) => {
    answers[question.id] = null
  })
  submitted.value = false
  result.value = null
  sendStatus.value = null
  sendError.value = ''
}

function answerSummary(): string {
  return selfTestQuestions
    .map((question, index) => {
      const selected = answers[question.id]
      const option = question.options.find((item) => item.score === selected)
      return `${String(index + 1).padStart(2, '0')} ${option ? option.label : '未作答'}`
    })
    .join('\n')
}

async function sendResult() {
  if (!result.value || sending.value) {
    return
  }
  sendStatus.value = null
  if (sendContact.value.trim().length < 5) {
    sendError.value = '请填写邮箱或手机号，便于把解读发给你。'
    return
  }
  sendError.value = ''
  sending.value = true
  const response = await submitSelfTest({
    contact: sendContact.value.trim(),
    score: score.value,
    verdict: result.value.title,
    answers: answerSummary(),
    page: typeof window !== 'undefined' ? window.location.href : '',
  })
  sending.value = false
  sendStatus.value = response
  if (response.ok) {
    sendContact.value = ''
  }
}
</script>

<template>
  <section id="self-test" class="section self-test" aria-labelledby="self-test-title">
    <div class="container">
      <div class="self-test__head reveal">
        <div class="section-head">
          <div class="eyebrow-row">
            <span class="eyebrow">企业自测</span>
            <GlossaryButton section="self-test" />
          </div>
          <h2 id="self-test-title" class="section-title">10 道题，先做一次规则化初筛</h2>
          <p class="section-copy">
            不收集证件与敏感资料。题目只覆盖行业阶段、订单、毛利、资金用途、期限、担保与合规基础，用于判断下一步该谈银行、供应链、股权，还是暂缓。
          </p>
        </div>
        <p class="self-test__time">
          <AppIcon name="clock" :size="15" />
          约 5 分钟
        </p>
      </div>

      <form class="quiz reveal" @submit.prevent="onSubmit">
        <div class="quiz__bar">
          <div class="quiz__bar-track">
            <span :style="{ width: `${progress}%` }"></span>
          </div>
          <span class="quiz__bar-label">已答 {{ answeredCount }} / {{ selfTestQuestions.length }}</span>
        </div>

        <ol class="quiz__list">
          <li v-for="(question, index) in selfTestQuestions" :key="question.id" class="question">
            <fieldset>
              <legend class="question__legend">
                <span class="question__index">{{ String(index + 1).padStart(2, '0') }}</span>
                {{ question.label }}
              </legend>
              <div class="question__options">
                <label
                  v-for="option in question.options"
                  :key="option.label"
                  class="option"
                  :class="{ 'option--checked': answers[question.id] === option.score }"
                >
                  <input
                    type="radio"
                    :name="question.id"
                    :value="option.score"
                    :checked="answers[question.id] === option.score"
                    @change="choose(question.id, option.score)"
                  />
                  <span class="option__dot" aria-hidden="true"></span>
                  <span class="option__label">{{ option.label }}</span>
                </label>
              </div>
            </fieldset>
          </li>
        </ol>

        <div class="quiz__actions">
          <button class="btn btn--primary" type="submit" :disabled="!canSubmit">
            {{ canSubmit ? '查看初筛结果' : `还需回答 ${selfTestQuestions.length - answeredCount} 题` }}
            <AppIcon v-if="canSubmit" name="arrow-right" :size="16" />
          </button>
          <button v-if="submitted || answeredCount > 0" class="quiz__reset" type="button" @click="reset">重新填写</button>
        </div>

        <div v-if="submitted && result" class="result" :class="`result--${result.key}`" role="status" aria-live="polite">
          <div class="result__head">
            <span class="result__score">
              <span class="result__score-value">{{ score }}</span>
              <span class="result__score-total">/ 20</span>
            </span>
            <div>
              <p class="result__kicker">初筛结论</p>
              <h3 class="result__title">{{ result.title }}</h3>
            </div>
          </div>
          <p class="result__copy">{{ result.description }}</p>
          <p class="result__next">{{ result.nextStep }}</p>
          <div class="result__foot">
            <span>本结果仅为规则化初筛，不代表投资、授信或融资批准。</span>
            <a class="text-link" href="#contact">
              带着结果预约沟通
              <AppIcon name="arrow-right" :size="15" />
            </a>
          </div>

          <form class="result__send" @submit.prevent="sendResult">
            <label class="result__send-label" for="selftest-contact">
              想要一份书面解读？留下邮箱或手机号，融通出海按这份结果回复你（可选）
            </label>
            <div class="result__send-row">
              <input
                id="selftest-contact"
                v-model="sendContact"
                type="text"
                autocomplete="email"
                placeholder="邮箱或手机号"
                :aria-invalid="Boolean(sendError)"
              />
              <button class="btn btn--ghost" type="submit" :disabled="sending">
                {{ sending ? '发送中…' : '发送结果' }}
              </button>
            </div>
            <p v-if="sendError" class="result__send-error">{{ sendError }}</p>
            <p
              v-if="sendStatus"
              class="result__send-status"
              :class="{ 'result__send-status--error': !sendStatus.ok }"
              role="status"
            >
              {{ sendStatus.message }}
            </p>
          </form>
        </div>
      </form>
    </div>
  </section>
</template>

<style scoped>
.self-test {
  border-top: 1px solid var(--color-border);
  background:
    radial-gradient(ellipse 60% 60% at 85% 0%, rgba(201, 162, 92, 0.08), transparent 60%),
    #17120e;
}

.self-test__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-6);
  flex-wrap: wrap;
}

.self-test__time {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #c2ae94;
  padding-bottom: 4px;
}

.quiz {
  margin-top: var(--space-10);
  padding: clamp(1.2rem, 1rem + 1.6vw, 2.4rem);
  border-radius: var(--radius-xl);
  border: 1px solid rgba(233, 216, 188, 0.14);
  background: rgba(34, 26, 20, 0.7);
}

.quiz__bar {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding-bottom: var(--space-5);
  border-bottom: 1px solid var(--color-border);
}

.quiz__bar-track {
  flex: 1;
  height: 4px;
  border-radius: 2px;
  background: rgba(233, 216, 188, 0.1);
  overflow: hidden;
}

.quiz__bar-track span {
  display: block;
  height: 100%;
  border-radius: 2px;
  background: linear-gradient(90deg, #a9834a, #e3c07a);
  transition: width 320ms var(--ease-out);
}

.quiz__bar-label {
  font-size: 14px;
  letter-spacing: 0.06em;
  color: #c4b19a;
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}

.quiz__list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-6) var(--space-8);
  margin-block: var(--space-6);
}

.question fieldset {
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;
}

.question__legend {
  display: flex;
  gap: 10px;
  padding: 0;
  margin-bottom: var(--space-3);
  font-size: 15.5px;
  line-height: 1.7;
  color: #ddd0bc;
}

.question__index {
  font-family: var(--font-mono);
  font-size: 13px;
  color: #c9a066;
  padding-top: 4px;
  flex-shrink: 0;
}

.question__options {
  display: grid;
  gap: 6px;
}

.option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 8px;
  border: 1px solid rgba(233, 216, 188, 0.12);
  background: rgba(255, 246, 230, 0.02);
  font-size: 14.5px;
  color: #d8c6b0;
  cursor: pointer;
  transition:
    border-color var(--transition),
    background-color var(--transition),
    color var(--transition);
}

.option:hover {
  border-color: rgba(201, 162, 92, 0.36);
  color: #e2d4bf;
}

.option input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}

.option__dot {
  flex-shrink: 0;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1px solid rgba(233, 216, 188, 0.34);
  transition:
    border-color var(--transition),
    box-shadow var(--transition),
    background-color var(--transition);
}

.option--checked {
  border-color: rgba(201, 162, 92, 0.6);
  background: rgba(201, 162, 92, 0.1);
  color: #f0e2cb;
}

.option--checked .option__dot {
  border-color: var(--gold);
  background: radial-gradient(circle, var(--gold) 0 45%, transparent 48%);
  box-shadow: 0 0 0 3px rgba(201, 162, 92, 0.14);
}

.option:focus-within {
  outline: 2px solid var(--color-ring);
  outline-offset: 2px;
}

.quiz__actions {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  padding-top: var(--space-5);
  border-top: 1px solid var(--color-border);
}

.quiz__actions .btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  transform: none;
}

.quiz__reset {
  font-size: 14.5px;
  color: #c4b19a;
  border-bottom: 1px solid transparent;
}

.quiz__reset:hover {
  color: var(--gold-bright);
  border-bottom-color: rgba(201, 162, 92, 0.4);
}

.result {
  margin-top: var(--space-6);
  padding: var(--space-6);
  border-radius: var(--radius-lg);
  border: 1px solid rgba(201, 162, 92, 0.34);
  background: linear-gradient(160deg, rgba(201, 162, 92, 0.13), rgba(201, 162, 92, 0.04));
}

.result--stop {
  border-color: rgba(224, 122, 106, 0.4);
  background: linear-gradient(160deg, rgba(224, 122, 106, 0.12), rgba(224, 122, 106, 0.03));
}

.result--bank {
  border-color: rgba(233, 216, 188, 0.24);
  background: rgba(255, 246, 230, 0.04);
}

.result__head {
  display: flex;
  align-items: center;
  gap: var(--space-5);
}

.result__score {
  display: flex;
  align-items: baseline;
  gap: 2px;
  padding-right: var(--space-5);
  border-right: 1px solid rgba(233, 216, 188, 0.16);
}

.result__score-value {
  font-family: var(--font-serif);
  font-size: 2.2rem;
  line-height: 1;
  color: var(--gold-bright);
  font-variant-numeric: tabular-nums;
}

.result__score-total {
  font-size: 14px;
  color: #c4b19a;
}

.result__kicker {
  font-size: 13px;
  letter-spacing: 0.16em;
  color: #c4b19a;
  margin-bottom: 4px;
}

.result__title {
  font-size: 1.2rem;
  color: var(--color-ink);
}

.result__copy {
  margin-top: var(--space-4);
  font-size: 15.5px;
  line-height: 1.9;
  color: #d3c5b0;
  max-width: 72ch;
}

.result__next {
  margin-top: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.18);
  font-size: 14.5px;
  line-height: 1.8;
  color: #dccbb5;
}

.result__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  flex-wrap: wrap;
  margin-top: var(--space-5);
  padding-top: var(--space-4);
  border-top: 1px solid rgba(233, 216, 188, 0.12);
  font-size: 14px;
  color: #c2ae94;
}

.result__send {
  display: grid;
  gap: 10px;
  margin-top: var(--space-4);
  padding: 16px 18px;
  border-radius: var(--radius-md);
  border: 1px solid rgba(201, 162, 92, 0.22);
  background: rgba(201, 162, 92, 0.07);
}

.result__send-label {
  font-size: 15px;
  line-height: 1.7;
  color: #eddec4;
}

.result__send-row {
  display: flex;
  gap: 10px;
}

.result__send-row input {
  flex: 1;
  min-width: 0;
  min-height: 46px;
  padding: 0 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border-strong);
  background: rgba(12, 9, 7, 0.45);
  color: var(--color-ink);
  font-size: 16px;
}

.result__send-row input:focus {
  outline: none;
  border-color: rgba(201, 162, 92, 0.65);
}

.result__send-row .btn {
  flex: 0 0 auto;
  white-space: nowrap;
}

.result__send-error {
  font-size: 14px;
  color: #f0b3a6;
}

.result__send-status {
  font-size: 14.5px;
  line-height: 1.7;
  color: #a9d3b9;
}

.result__send-status--error {
  color: #f0b3a6;
}

@media (max-width: 520px) {
  .result__send-row {
    flex-direction: column;
  }
}

@media (max-width: 860px) {
  .quiz__list {
    grid-template-columns: 1fr;
    gap: var(--space-5);
  }
}

@media (max-width: 560px) {
  .result__head {
    align-items: flex-start;
  }

  .result__score {
    padding-right: var(--space-4);
  }

  .quiz__actions {
    flex-wrap: wrap;
  }
}
</style>
