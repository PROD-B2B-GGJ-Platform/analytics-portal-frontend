import { useState, useEffect } from 'react'
import { Clock, DollarSign, Target, TrendingUp, Users, Briefcase, RefreshCw } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const ttfData = [
  { month: 'Jul', days: 35, target: 30 },
  { month: 'Aug', days: 32, target: 30 },
  { month: 'Sep', days: 29, target: 30 },
  { month: 'Oct', days: 31, target: 28 },
  { month: 'Nov', days: 27, target: 28 },
  { month: 'Dec', days: 28, target: 28 },
]

const sourceData = [
  { source: 'LinkedIn', hires: 45, cost: 3200, quality: 4.2 },
  { source: 'Indeed', hires: 32, cost: 2100, quality: 3.8 },
  { source: 'Referrals', hires: 28, cost: 1500, quality: 4.5 },
  { source: 'Naukri', hires: 22, cost: 1800, quality: 3.9 },
  { source: 'Direct', hires: 15, cost: 800, quality: 4.0 },
]

const kpiCards = [
  { label: 'Time to Fill', value: '28', unit: 'days', change: -12, icon: Clock, color: 'cyan' },
  { label: 'Cost per Hire', value: '₹3.2L', unit: '', change: -8, icon: DollarSign, color: 'emerald' },
  { label: 'Offer Acceptance', value: '87', unit: '%', change: 5, icon: Target, color: 'purple' },
  { label: 'Quality of Hire', value: '4.2', unit: '/5', change: 3, icon: TrendingUp, color: 'amber' },
  { label: 'Open Requisitions', value: '47', unit: '', change: 12, icon: Briefcase, color: 'blue' },
  { label: 'Pipeline Strength', value: '156', unit: 'candidates', change: 23, icon: Users, color: 'pink' },
]

export default function BusinessKPIs() {
  const [loading, setLoading] = useState(false)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Business KPIs</h1>
          <p className="text-gray-500 mt-1">Recruiting metrics and business performance indicators</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition">
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          <span>Refresh</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpiCards.map((kpi, index) => {
          const Icon = kpi.icon
          return (
            <div key={index} className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-shadow">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 bg-${kpi.color}-100`}>
                <Icon size={20} className={`text-${kpi.color}-600`} />
              </div>
              <p className="text-sm text-gray-500">{kpi.label}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {kpi.value}<span className="text-sm font-normal text-gray-500">{kpi.unit}</span>
              </p>
              <p className={`text-sm mt-1 ${kpi.change > 0 ? 'text-emerald-600' : 'text-emerald-600'}`}>
                {kpi.change > 0 ? '↑' : '↓'} {Math.abs(kpi.change)}% vs last month
              </p>
            </div>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Time to Fill Trend */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Time to Fill Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={ttfData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: 'white' }} 
              />
              <Legend />
              <Line type="monotone" dataKey="days" stroke="#06b6d4" strokeWidth={2} name="Actual TTF" dot={{ fill: '#06b6d4' }} />
              <Line type="monotone" dataKey="target" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" name="Target" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Source Effectiveness */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Source Effectiveness</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={sourceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="source" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: 'white' }} 
              />
              <Bar dataKey="hires" fill="#06b6d4" name="Hires" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Source Details Table */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Source Performance Details</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Source</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-gray-500">Total Hires</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-gray-500">Cost per Hire</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-gray-500">Quality Score</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-gray-500">ROI</th>
              </tr>
            </thead>
            <tbody>
              {sourceData.map((source, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-900">{source.source}</td>
                  <td className="py-3 px-4 text-center text-gray-600">{source.hires}</td>
                  <td className="py-3 px-4 text-center text-gray-600">₹{source.cost.toLocaleString()}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`px-2 py-1 rounded-full text-sm ${
                      source.quality >= 4.2 ? 'bg-emerald-100 text-emerald-700' :
                      source.quality >= 4.0 ? 'bg-cyan-100 text-cyan-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {source.quality}/5
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`font-medium ${
                      (source.quality / source.cost) * 10000 > 2 ? 'text-emerald-600' : 'text-amber-600'
                    }`}>
                      {((source.quality / source.cost) * 10000).toFixed(1)}x
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

