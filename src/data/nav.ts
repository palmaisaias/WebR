import { Beaker, Binary, ChartBarBig, ChartScatter, Grid2x2Plus, Home, Layers2, Percent, Sigma, Target, Waves } from 'lucide-react'
import type { NavItem } from '../types'

export const navItems: NavItem[] = [
  { title: 'Home', path: '/', summary: 'Start here', accent: 'cyan', icon: Home },
  { title: 'Residuals', path: '/residuals', summary: 'Actual minus predicted', accent: 'cyan', icon: ChartScatter },
  { title: 'Absolute Residuals', path: '/absolute-residuals', summary: 'Error without signs', accent: 'violet', icon: Binary },
  { title: 'Squared Residuals', path: '/squared-residuals', summary: 'Big misses grow fast', accent: 'cyan', icon: Layers2 },
  { title: 'Mean / Empty Model', path: '/mean-empty-model', summary: 'One guess for everyone', accent: 'violet', icon: Target },
  { title: 'Variance / Standard Deviation', path: '/variance-standard-deviation', summary: 'Spread around the mean', accent: 'cyan', icon: Sigma },
  { title: 'Histogram', path: '/histogram', summary: 'Shape of the data', accent: 'violet', icon: ChartBarBig },
  { title: 'Tally / Proportion', path: '/tally-proportion', summary: 'Counts and percentages', accent: 'cyan', icon: Percent },
  { title: 'Row Sums', path: '/row-sums', summary: 'Add across rows', accent: 'violet', icon: Grid2x2Plus },
  { title: 'Normal Distribution', path: '/normal-distribution', summary: 'Bell curve and probability', accent: 'cyan', icon: Waves },
  { title: 'Sandbox', path: '/sandbox', summary: 'Free-play lab', accent: 'violet', icon: Beaker },
]
