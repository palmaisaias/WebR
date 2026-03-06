import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export type NavItem = {
  title: string
  path: string
  summary: string
  accent: string
  icon: LucideIcon
}

export type DataPoint = {
  id: string
  x: number
  y: number
}

export type BooleanDatum = {
  id: string
  value: boolean
}

export type Scenario<T> = {
  label: string
  description: string
  data: T
}

export type StatSummary = {
  mean: number
  variance: number
  sd: number
}

export type ValueCard = {
  label: string
  value: string
  tone?: 'cyan' | 'violet' | 'emerald' | 'amber'
}

export type ConceptSection = {
  title: string
  body: string
}

export type ConceptPageProps = {
  title: string
  eyebrow: string
  summary: string
  formula: string[]
  whyItMatters: string
  sections: ConceptSection[]
  valueCards: ValueCard[]
  controls: ReactNode
  visual: ReactNode
  guidedSteps?: string[]
}
