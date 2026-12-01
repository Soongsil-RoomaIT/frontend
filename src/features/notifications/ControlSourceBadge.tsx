import { Bot, Hand } from 'lucide-react'
import type { ControlSourceInfo } from './controlSource'

/** "수동" / "자동" pill: who moved the device. Icon + text, so it never relies on color alone. */
export function ControlSourceBadge({ source }: { source: ControlSourceInfo }) {
  const Icon = source.kind === 'auto' ? Bot : Hand
  return (
    <span
      title={source.detail}
      aria-label={source.detail}
      className={`inline-flex shrink-0 items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] leading-none font-medium ${
        source.kind === 'auto' ? 'bg-primary-soft text-primary' : 'border border-border text-muted'
      }`}
    >
      <Icon className="size-3" aria-hidden />
      {source.label}
    </span>
  )
}
