import { describe, expect, it } from 'vitest'
import type { AppNotification } from '@/api/types'
import { controlSource } from './controlSource'

const n = (data: Record<string, unknown>): AppNotification => ({ id: 'n', title: '창문 동작 완료', body: 'x', createdAt: null, read: null, data })

describe('controlSource', () => {
  it.each([
    [{ type: 'device.command', source: 'MANUAL' }, 'manual', '수동'],
    [{ type: 'device.command', source: 'AUTO' }, 'auto', '자동'],
    [{ type: 'device.command', source: 'APPROVED' }, 'auto', '자동'],
    [{ type: 'prediction.command', source: 'PREDICTION' }, 'auto', '자동'],
    [{ type: 'device.command', source: 'remote' }, 'manual', '수동'],
    [{ type: 'device.command', source: 'AI' }, 'auto', '자동'],
    [{ type: 'device.command.requested', deviceId: 'window-1' }, 'auto', '자동'],
  ])('%j → %s', (data, kind, label) => {
    expect(controlSource(n(data))).toMatchObject({ kind, label })
  })

  it('says why in the detail text', () => {
    expect(controlSource(n({ source: 'APPROVED' }))?.detail).toBe('자동제어 (추천 승인)')
    expect(controlSource(n({ source: 'MANUAL' }))?.detail).toBe('수동 제어 (사용자 원격 조작)')
  })

  it.each([[{ type: 'device.command' }], [{ type: 'device.command', source: 'SOMEONE' }], [{ source: 42 }], [{ type: 'gas.detected' }], [{}]])(
    'shows no badge for %j',
    (data) => {
      expect(controlSource(n(data))).toBeNull()
    },
  )
})
