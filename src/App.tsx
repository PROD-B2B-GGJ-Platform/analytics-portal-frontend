import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import HRMetrics from './pages/HRMetrics'
import PredictiveAnalytics from './pages/PredictiveAnalytics'
import BusinessKPIs from './pages/BusinessKPIs'
import Reports from './pages/Reports'
import Dashboards from './pages/Dashboards'
import Trends from './pages/Trends'
import Benchmarks from './pages/Benchmarks'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="hr-metrics" element={<HRMetrics />} />
          <Route path="predictive" element={<PredictiveAnalytics />} />
          <Route path="business-kpis" element={<BusinessKPIs />} />
          <Route path="reports" element={<Reports />} />
          <Route path="dashboards" element={<Dashboards />} />
          <Route path="trends" element={<Trends />} />
          <Route path="benchmarks" element={<Benchmarks />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

