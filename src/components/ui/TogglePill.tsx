type TogglePillProps = {
  label: string
  active: boolean
  onClick: () => void
}

export function TogglePill({ label, active, onClick }: TogglePillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-2 text-sm transition ${
        active
          ? 'border-cyan-300/60 bg-cyan-400/15 text-cyan-100 shadow-glow'
          : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/20'
      }`}
    >
      {label}
    </button>
  )
}
