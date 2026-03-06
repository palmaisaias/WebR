import type { ReactNode } from 'react'

type SliderControlProps = {
  label: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
  renderValue?: (value: number) => ReactNode
}

export function SliderControl({
  label,
  value,
  min,
  max,
  step = 0.1,
  onChange,
  renderValue,
}: SliderControlProps) {
  return (
    <label className="block space-y-3">
      <div className="flex items-center justify-between gap-3 text-sm text-slate-200">
        <span>{label}</span>
        <span className="rounded-full border border-white/10 bg-black/20 px-2 py-1 font-mono text-xs text-cyan-200">
          {renderValue ? renderValue(value) : value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-cyan-400"
      />
    </label>
  )
}
