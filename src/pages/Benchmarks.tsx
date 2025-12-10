import { Target, TrendingUp, TrendingDown, Minus, Settings } from 'lucide-react'
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Legend } from 'recharts'

const benchmarkData = [
  { metric: 'Time to Fill', current: 28, target: 25, industry: 35, unit: 'days', better: 'lower' },
  { metric: 'Cost per Hire', current: 3.2, target: 3.0, industry: 4.5, unit: 'L', better: 'lower' },
  { metric: 'Offer Acceptance', current: 87, target: 90, industry: 82, unit: '%', better: 'higher' },
  { metric: 'Quality of Hire', current: 4.2, target: 4.5, industry: 3.8, unit: '/5', better: 'higher' },
  { metric: 'Turnover Rate', current: 15.2, target: 12, industry: 18, unit: '%', better: 'lower' },
  { metric: 'Engagement Score', current: 72, target: 80, industry: 68, unit: '%', better: 'higher' },
]

const radarData = [
  { metric: 'TTF', current: 80, industry: 65 },
  { metric: 'CPH', current: 75, industry: 60 },
  { metric: 'OAR', current: 90, industry: 82 },
  { metric: 'QoH', current: 85, industry: 76 },
  { metric: 'Retention', current: 88, industry: 82 },
  { metric: 'Engagement', current: 72, industry: 68 },
]

export default function Benchmarks() {
  const getStatusColor = (current: number, target: number, better: string) => {
    if (better === 'higher') {
      if (current >= target) return 'text-emerald-600'
      if (current >= target * 0.9) return 'text-amber-600'
      return 'text-red-600'
    } else {
      if (current <= target) return 'text-emerald-600'
      if (current <= target * 1.1) return 'text-amber-600'
      return 'text-red-600'
    }
  }

  const getStatusIcon = (current: number, target: number, better: string) => {
    if (better === 'higher') {
      if (current >= target) return <TrendingUp size={16} />
      if (current < target * 0.9) return <TrendingDown size={16} />
      return <Minus size={16} />
    } else {
      if (current <= target) return <TrendingUp size={16} />
      if (current > target * 1.1) return <TrendingDown size={16} />
      return <Minus size={16} />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Benchmarks</h1>
          <p className="text-gray-500 mt-1">Compare performance against targets and industry standards</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
          <Settings size={16} />
          <span>Configure Targets</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
          <p className="text-sm text-emerald-600 font-medium">Above Target</p>
          <p className="text-4xl font-bold text-emerald-700 mt-2">4</p>
          <p className="text-sm text-emerald-600 mt-1">metrics meeting goals</p>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
          <p className="text-sm text-amber-600 font-medium">Near Target</p>
          <p className="text-4xl font-bold text-amber-700 mt-2">1</p>
          <p className="text-sm text-amber-600 mt-1">within 10% of goal</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <p className="text-sm text-red-600 font-medium">Below Target</p>
          <p className="text-4xl font-bold text-red-700 mt-2">1</p>
          <p className="text-sm text-red-600 mt-1">needs attention</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Radar Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Overview</h3>
          <ResponsiveContainer width="100%" height={350}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="metric" tick={{ fill: '#6b7280', fontSize: 12 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#9ca3af', fontSize: 10 }} />
              <Radar name="Your Company" dataKey="current" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.3} />
              <Radar name="Industry Avg" dataKey="industry" stroke="#9ca3af" fill="#9ca3af" fillOpacity={0.1} />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Benchmark Table */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Detailed Benchmarks</h3>
          <div className="space-y-4">
            {benchmarkData.map((item, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-gray-900">{item.metric}</p>
                  <div className={`flex items-center space-x-1 ${getStatusColor(item.current, item.target, item.better)}`}>
                    {getStatusIcon(item.current, item.target, item.better)}
                    <span className="text-sm font-medium">
                      {item.better === 'higher' 
                        ? item.current >= item.target ? 'On Target' : 'Below Target'
                        : item.current <= item.target ? 'On Target' : 'Above Target'
                      }
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-xs text-gray-500">Current</p>
                    <p className="text-lg font-bold text-gray-900">{item.current}{item.unit}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Target</p>
                    <p className="text-lg font-bold text-cyan-600">{item.target}{item.unit}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Industry</p>
                    <p className="text-lg font-bold text-gray-400">{item.industry}{item.unit}</p>
                  </div>
                </div>
                <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${
                      item.better === 'higher'
                        ? item.current >= item.target ? 'bg-emerald-500' : 'bg-amber-500'
                        : item.current <= item.target ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                    style={{ width: `${Math.min((item.current / item.target) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

