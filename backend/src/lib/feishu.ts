import type { Payload } from 'payload'

export function getFeishuWebhook(): string {
  return process.env.FEISHU_WEBHOOK_URL ?? ''
}

export async function sendFeishuText(payload: Payload, text: string): Promise<void> {
  const webhook = getFeishuWebhook()
  if (!webhook) return
  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ msg_type: 'text', content: { text } }),
    })
    if (!res.ok) {
      payload.logger.error(`飞书通知失败：HTTP ${res.status}`)
      return
    }
    const data = (await res.json().catch(() => null)) as { code?: number } | null
    if (data && typeof data.code === 'number' && data.code !== 0) {
      payload.logger.error(`飞书通知失败：code ${data.code}`)
    }
  } catch (error) {
    payload.logger.error({ err: error }, '飞书通知请求异常')
  }
}

export function joinFeishuRows(title: string, rows: Array<[string, unknown]>): string {
  const lines = rows
    .filter(([, value]) => value !== undefined && value !== null && String(value).trim() !== '')
    .map(([label, value]) => `${label}：${String(value)}`)
  return [title, ...lines].join('\n')
}
