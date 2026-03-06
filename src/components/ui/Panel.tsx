import type { ReactNode } from 'react'
import clsx from 'clsx'

type PanelProps = {
  children: ReactNode
  className?: string
  contentClassName?: string
}

export function Panel({ children, className, contentClassName }: PanelProps) {
  return (
    <div
      className={clsx(
        'relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-5 shadow-panel backdrop-blur-xl',
        'before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_top_right,rgba(96,165,250,0.16),transparent_35%)] before:content-[""]',
        className,
      )}
    >
      <div className={clsx('relative z-10', contentClassName)}>{children}</div>
    </div>
  )
}
