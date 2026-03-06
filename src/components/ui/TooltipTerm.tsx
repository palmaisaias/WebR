type TooltipTermProps = {
  term: string
  tip: string
}

export function TooltipTerm({ term, tip }: TooltipTermProps) {
  return (
    <span className="group relative inline-flex cursor-help items-center border-b border-dashed border-cyan-400/50 text-cyan-200">
      {term}
      <span className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 hidden w-52 -translate-x-1/2 rounded-xl border border-white/10 bg-slate-950/95 px-3 py-2 text-xs text-slate-200 shadow-panel group-hover:block">
        {tip}
      </span>
    </span>
  )
}
