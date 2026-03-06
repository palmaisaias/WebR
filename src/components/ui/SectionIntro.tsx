import type { ReactNode } from 'react'

export function SectionIntro({ eyebrow, title, summary, actions }: { eyebrow: string; title: string; summary: string; actions?: ReactNode }) {
  return (
    <div className="space-y-4">
      <p className="text-xs uppercase tracking-[0.35em] text-cyan-200">{eyebrow}</p>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl space-y-3">
          <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">{title}</h1>
          <p className="max-w-2xl text-base text-slate-300 md:text-lg">{summary}</p>
        </div>
        {actions}
      </div>
    </div>
  )
}
