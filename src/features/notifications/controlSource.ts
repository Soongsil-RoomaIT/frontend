import type { AppNotification } from '@/api/types'

export type ControlSource = 'manual' | 'auto'

export interface ControlSourceInfo {
  kind: ControlSource
  /** Badge text */
  label: '수동' | '자동'
  /** Longer description, for the tooltip and screen readers */
  detail: string
}

/**
 * Who issued a device command, from the notification's `data.source` (cloud-server COMMAND.source):
 * MANUAL = the user from the web; AUTO = an automation rule; APPROVED = an approved suggestion;
 * PREDICTION = the AI prediction. REMOTE / AI are the SAD ERD's names for the same thing.
 * Matched case-insensitively; an unknown source shows no badge rather than a guess.
 */
const bySource: Record<string, ControlSourceInfo> = {
  MANUAL: { kind: 'manual', label: '수동', detail: '수동 제어 (사용자 원격 조작)' },
  REMOTE: { kind: 'manual', label: '수동', detail: '수동 제어 (사용자 원격 조작)' },
  AUTO: { kind: 'auto', label: '자동', detail: '자동제어 (규칙)' },
  APPROVED: { kind: 'auto', label: '자동', detail: '자동제어 (추천 승인)' },
  PREDICTION: { kind: 'auto', label: '자동', detail: '자동제어 (AI 예측)' },
  AI: { kind: 'auto', label: '자동', detail: '자동제어 (AI 예측)' },
}

/** The edge acting on its own (offline rules) reports without a source: still automatic */
const EDGE_LOCAL = { kind: 'auto', label: '자동', detail: '자동제어 (기기 자체 판단)' } as const

export function controlSource(n: AppNotification): ControlSourceInfo | null {
  const source = typeof n.data.source === 'string' ? n.data.source.trim().toUpperCase() : ''
  if (source && Object.hasOwn(bySource, source)) return bySource[source]!
  const type = typeof n.data.type === 'string' ? n.data.type : ''
  if (type === 'device.command.requested') return EDGE_LOCAL
  return null
}
