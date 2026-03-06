import { Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'

const HomePage = lazy(() => import('./pages/HomePage').then((module) => ({ default: module.HomePage })))
const ResidualsPage = lazy(() => import('./pages/ResidualsPage').then((module) => ({ default: module.ResidualsPage })))
const AbsoluteResidualsPage = lazy(() => import('./pages/AbsoluteResidualsPage').then((module) => ({ default: module.AbsoluteResidualsPage })))
const SquaredResidualsPage = lazy(() => import('./pages/SquaredResidualsPage').then((module) => ({ default: module.SquaredResidualsPage })))
const MeanEmptyModelPage = lazy(() => import('./pages/MeanEmptyModelPage').then((module) => ({ default: module.MeanEmptyModelPage })))
const VarianceStandardDeviationPage = lazy(() =>
  import('./pages/VarianceStandardDeviationPage').then((module) => ({ default: module.VarianceStandardDeviationPage })),
)
const HistogramPage = lazy(() => import('./pages/HistogramPage').then((module) => ({ default: module.HistogramPage })))
const TallyProportionPage = lazy(() => import('./pages/TallyProportionPage').then((module) => ({ default: module.TallyProportionPage })))
const RowSumsPage = lazy(() => import('./pages/RowSumsPage').then((module) => ({ default: module.RowSumsPage })))
const NormalDistributionPage = lazy(() =>
  import('./pages/NormalDistributionPage').then((module) => ({ default: module.NormalDistributionPage })),
)
const SandboxPage = lazy(() => import('./pages/SandboxPage').then((module) => ({ default: module.SandboxPage })))

function App() {
  return (
    <BrowserRouter>
      <Suspense
        fallback={<div className="flex min-h-screen items-center justify-center bg-lab-950 text-sm tracking-[0.3em] text-cyan-200">LOADING LAB MODULE</div>}
      >
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/residuals" element={<ResidualsPage />} />
            <Route path="/absolute-residuals" element={<AbsoluteResidualsPage />} />
            <Route path="/squared-residuals" element={<SquaredResidualsPage />} />
            <Route path="/mean-empty-model" element={<MeanEmptyModelPage />} />
            <Route path="/variance-standard-deviation" element={<VarianceStandardDeviationPage />} />
            <Route path="/histogram" element={<HistogramPage />} />
            <Route path="/tally-proportion" element={<TallyProportionPage />} />
            <Route path="/row-sums" element={<RowSumsPage />} />
            <Route path="/normal-distribution" element={<NormalDistributionPage />} />
            <Route path="/sandbox" element={<SandboxPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
