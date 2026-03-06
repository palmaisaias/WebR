import type { BooleanDatum, DataPoint, Scenario } from '../types'

export const samplePoints: DataPoint[] = [
  { id: 'A', x: 1, y: 3.2 },
  { id: 'B', x: 2, y: 4.5 },
  { id: 'C', x: 3, y: 5.3 },
  { id: 'D', x: 4, y: 5.8 },
  { id: 'E', x: 5, y: 7.7 },
  { id: 'F', x: 6, y: 8.1 },
]

export const residualScenarios: Scenario<DataPoint[]>[] = [
  {
    label: 'Steady rise',
    description: 'A neat upward pattern with small misses.',
    data: samplePoints,
  },
  {
    label: 'One big miss',
    description: 'Mostly close points with one clear outlier.',
    data: [
      { id: 'A', x: 1, y: 2.8 },
      { id: 'B', x: 2, y: 4.3 },
      { id: 'C', x: 3, y: 5 },
      { id: 'D', x: 4, y: 9.2 },
      { id: 'E', x: 5, y: 7.3 },
      { id: 'F', x: 6, y: 8 },
    ],
  },
  {
    label: 'Flat-ish',
    description: 'A weak pattern where the line struggles more.',
    data: [
      { id: 'A', x: 1, y: 5.2 },
      { id: 'B', x: 2, y: 5.5 },
      { id: 'C', x: 3, y: 4.7 },
      { id: 'D', x: 4, y: 6.1 },
      { id: 'E', x: 5, y: 5.3 },
      { id: 'F', x: 6, y: 5.9 },
    ],
  },
]

export const spreadValues = [4, 5, 5.5, 6, 6.2, 6.6, 7.4, 8.2]

export const histogramScenarios: Scenario<number[]>[] = [
  {
    label: 'Narrow spread',
    description: 'Values cluster tightly around the center.',
    data: [4.8, 5, 5.1, 5.2, 5.3, 5.4, 5.6, 5.7, 5.8],
  },
  {
    label: 'Wide spread',
    description: 'Values stretch farther from the center.',
    data: [1.2, 2.5, 3.7, 4.9, 6.1, 7.4, 8.8, 9.3, 10.4],
  },
  {
    label: 'Two clusters',
    description: 'Two groups can create two peaks.',
    data: [1.5, 2.1, 2.4, 2.8, 7.1, 7.4, 7.9, 8.1, 8.5],
  },
]

export const booleanScenario: BooleanDatum[] = Array.from({ length: 12 }, (_, index) => ({
  id: `B${index + 1}`,
  value: index % 3 !== 0,
}))

export const normalPreset = {
  mean: 0,
  sd: 1.2,
  marker: 1,
}
