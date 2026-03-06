import type { DataPoint, StatSummary } from '../types'

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

export const round = (value: number, places = 2) =>
  Number(value.toFixed(places))

export const mean = (values: number[]) =>
  values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0

export const variance = (values: number[]) => {
  if (!values.length) return 0
  const m = mean(values)
  return mean(values.map((value) => (value - m) ** 2))
}

export const standardDeviation = (values: number[]) => Math.sqrt(variance(values))

export const summarize = (values: number[]): StatSummary => ({
  mean: round(mean(values)),
  variance: round(variance(values)),
  sd: round(standardDeviation(values)),
})

export const residual = (actual: number, predicted: number) => actual - predicted

export const linearPrediction = (point: DataPoint, slope: number, intercept: number) =>
  slope * point.x + intercept

export const gaussian = (x: number, meanValue: number, sdValue: number) => {
  const safeSd = Math.max(sdValue, 0.15)
  const coefficient = 1 / (safeSd * Math.sqrt(2 * Math.PI))
  const exponent = -((x - meanValue) ** 2) / (2 * safeSd ** 2)
  return coefficient * Math.exp(exponent)
}

export const normalCdf = (x: number, meanValue: number, sdValue: number) => {
  const z = (x - meanValue) / (Math.max(sdValue, 0.15) * Math.sqrt(2))
  const sign = z < 0 ? -1 : 1
  const absZ = Math.abs(z)
  const t = 1 / (1 + 0.3275911 * absZ)
  const a1 = 0.254829592
  const a2 = -0.284496736
  const a3 = 1.421413741
  const a4 = -1.453152027
  const a5 = 1.061405429
  const erf =
    1 -
    (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-absZ * absZ))
  return 0.5 * (1 + sign * erf)
}

// Build simple equal-width histogram bins for beginner-friendly visuals.
export const histogramBins = (values: number[], binCount: number) => {
  if (!values.length) return []
  const min = Math.min(...values)
  const max = Math.max(...values)
  const width = (max - min || 1) / binCount

  return Array.from({ length: binCount }, (_, index) => {
    const start = min + index * width
    const end = index === binCount - 1 ? max + 0.0001 : start + width
    const count = values.filter((value) => value >= start && value < end).length
    return {
      name: `${round(start, 1)}-${round(end, 1)}`,
      count,
      start,
      end,
    }
  })
}

export const rowSums = (rows: number[][]) => rows.map((row) => row.reduce((sum, value) => sum + value, 0))
