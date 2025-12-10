import { useState, useEffect } from 'react'
import { 
  Users, 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  DollarSign, 
  Target,
  Brain,
  BarChart3,
  FileText,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw
} from 'lucide-react'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart as RePieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

interface MetricData {
  total_headcount: number
  active_employees: number
  new_hires_mtd: number
  terminations_mtd: number
  by_department: Record<string, number>
}

const COLORS = ['#06b6d4', '#8b5cf6', '#f59e0b', '#10b981', '#ef4444', '#6366f1']

const trendData = [
  { month: 'Jul', headcount: 1180, turnover: 2.1, hires: 35 },
  { month: 'Aug', headcount: 1195, turnover: 1.8, hires: 42 },
  { month: 'Sep', headcount: 1210, turnover: 2.3, hires: 38 },
  { month: 'Oct', headcount: 1225, turnover: 1.5, hires: 45 },
  { month: 'Nov', headcount: 1240, turnover: 1.9, hires: 40 },
  { month: 'Dec', headcount: 1250, turnover: 1.7, hires: 42 },
]

const departmentData = [
  { name: 'Engineering', value: 420, color: '#06b6d4' },
  { name: 'Sales', value: 280, color: '#8b5cf6' },
  { name: 'Operations', value: 210, color: '#f59e0b' },
  { name: 'Marketing', value: 120, color: '#10b981' },
  { name: 'HR', value: 85, color: '#ef4444' },
  { name: 'Finance', value: 75, color: '#6366f1' },
]

const recruitingKPIs = [
  { metric: 'Time to Fill', value: '28', unit: 'days', change: -12, trend: 'down' },
  { metric: 'Cost per Hire', value: '$4,250', unit: '', change: -8, trend: 'down' },
  { metric: 'Offer Acceptance', value: '87', unit: '%', change: 5, trend: 'up' },
  { metric: 'Quality of Hire', value: '4.2', unit: '/5', change: 2, trend: 'up' },
]

export default function Dashboard() {
  const [metrics, setMetrics] = useState<MetricData | null>(null)
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState(new Date())

  const fetchMetrics = async () => {
    setLoading(true)
    try {
      const response = await fetch('http://localhost:8111/api/v1/metrics/headcount')
      if (response.ok) {
        const data = await response.json()
        setMetrics(data)
      }
    } catch (error) {
      console.error('Failed to fetch metrics:', error)
      // Use default data
      setMetrics({
        total_headcount: 1250,
        active_employees: 1180,
        new_hires_mtd: 42,
        terminations_mtd: 18,
        by_department: { Engineering: 420, Sales: 280, Operations: 210, Marketing: 120, HR: 85, Finance: 75 }
      })
    } finally {
      setLoading(false)
      setLastUpdated(new Date())
    }
  }

  useEffect(() => {
    fetchMetrics()
    const interval = setInterval(fetchMetrics, 30000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-500 mt-1">Comprehensive workforce intelligence and insights</p>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-sm text-gray-500">
            Last updated: {lastUpdated.toLocaleTimeString()}
          </span>
          <button 
            onClick={fetchMetrics}
            className="flex items-center space-x-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Headcount</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{metrics?.total_headcount || 1250}</p>
              <div className="flex items-center mt-2 text-emerald-600">
                <ArrowUpRight size={16} />
                <span className="text-sm ml-1">+2.4% from last month</span>
              </div>
            </div>
            <div className="p-3 bg-cyan-100 rounded-lg">
              <Users className="text-cyan-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">New Hires (MTD)</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{metrics?.new_hires_mtd || 42}</p>
              <div className="flex items-center mt-2 text-emerald-600">
                <ArrowUpRight size={16} />
                <span className="text-sm ml-1">+15% vs target</span>
              </div>
            </div>
            <div className="p-3 bg-emerald-100 rounded-lg">
              <TrendingUp className="text-emerald-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">Turnover Rate</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">1.7%</p>
              <div className="flex items-center mt-2 text-emerald-600">
                <ArrowDownRight size={16} />
                <span className="text-sm ml-1">-0.3% from last month</span>
              </div>
            </div>
            <div className="p-3 bg-amber-100 rounded-lg">
              <TrendingDown className="text-amber-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">Attrition Risk</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">23</p>
              <div className="flex items-center mt-2 text-amber-600">
                <span className="text-sm">employees at high risk</span>
              </div>
            </div>
            <div className="p-3 bg-red-100 rounded-lg">
              <Brain className="text-red-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg hover:bg-cyan-50 hover:border-cyan-200 border border-transparent transition group">
            <div className="p-2 bg-cyan-600 rounded-lg group-hover:bg-cyan-700 transition">
              <Brain className="text-white" size={20} />
            </div>
            <div className="text-left">
              <p className="font-medium text-gray-900">Run Prediction</p>
              <p className="text-xs text-gray-500">Attrition analysis</p>
            </div>
          </button>

          <button className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg hover:bg-emerald-50 hover:border-emerald-200 border border-transparent transition group">
            <div className="p-2 bg-emerald-600 rounded-lg group-hover:bg-emerald-700 transition">
              <FileText className="text-white" size={20} />
            </div>
            <div className="text-left">
              <p className="font-medium text-gray-900">Generate Report</p>
              <p className="text-xs text-gray-500">Export analytics</p>
            </div>
          </button>

          <button className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg hover:bg-purple-50 hover:border-purple-200 border border-transparent transition group">
            <div className="p-2 bg-purple-600 rounded-lg group-hover:bg-purple-700 transition">
              <PieChart className="text-white" size={20} />
            </div>
            <div className="text-left">
              <p className="font-medium text-gray-900">Build Dashboard</p>
              <p className="text-xs text-gray-500">Custom widgets</p>
            </div>
          </button>

          <button className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg hover:bg-amber-50 hover:border-amber-200 border border-transparent transition group">
            <div className="p-2 bg-amber-600 rounded-lg group-hover:bg-amber-700 transition">
              <Target className="text-white" size={20} />
            </div>
            <div className="text-left">
              <p className="font-medium text-gray-900">Set Benchmark</p>
              <p className="text-xs text-gray-500">Define targets</p>
            </div>
          </button>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Headcount Trend */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Headcount Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="colorHeadcount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: 'white'
                }} 
              />
              <Area 
                type="monotone" 
                dataKey="headcount" 
                stroke="#06b6d4" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorHeadcount)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Department Distribution */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Department Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RePieChart>
              <Pie
                data={departmentData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {departmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: 'white'
                }} 
              />
              <Legend />
            </RePieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recruiting KPIs */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Recruiting KPIs</h3>
          <a href="/business-kpis" className="text-sm text-cyan-600 hover:text-cyan-700">View all →</a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {recruitingKPIs.map((kpi, index) => (
            <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500 mb-1">{kpi.metric}</p>
              <p className="text-2xl font-bold text-gray-900">
                {kpi.value}<span className="text-sm font-normal text-gray-500">{kpi.unit}</span>
              </p>
              <div className={`flex items-center justify-center mt-2 ${kpi.trend === 'up' ? 'text-emerald-600' : 'text-emerald-600'}`}>
                {kpi.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                <span className="text-xs ml-1">{Math.abs(kpi.change)}% {kpi.trend === 'down' && kpi.metric.includes('Cost') ? 'saved' : 'improved'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Predictions & Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Predictions */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Predictions</h3>
            <a href="/predictive" className="text-sm text-cyan-600 hover:text-cyan-700">View all →</a>
          </div>
          <div className="space-y-4">
            {[
              { type: 'Attrition Risk', entity: 'Engineering Team', score: 0.72, status: 'high' },
              { type: 'Time to Fill', entity: 'Senior Developer', score: 35, status: 'medium', unit: 'days' },
              { type: 'Quality of Hire', entity: 'Sales Rep Batch', score: 4.1, status: 'good', unit: '/5' },
            ].map((prediction, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Brain size={20} className="text-purple-600" />
                  <div>
                    <p className="font-medium text-gray-900">{prediction.type}</p>
                    <p className="text-sm text-gray-500">{prediction.entity}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">
                    {prediction.score}{prediction.unit || ''}
                  </p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    prediction.status === 'high' ? 'bg-red-100 text-red-700' :
                    prediction.status === 'medium' ? 'bg-amber-100 text-amber-700' :
                    'bg-emerald-100 text-emerald-700'
                  }`}>
                    {prediction.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">AI Insights</h3>
            <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">Powered by ML</span>
          </div>
          <div className="space-y-4">
            {[
              { insight: 'Engineering turnover is 40% lower than industry average', type: 'positive' },
              { insight: '23 employees show high attrition risk signals', type: 'warning' },
              { insight: 'Time-to-fill improved by 18% this quarter', type: 'positive' },
              { insight: 'Consider salary adjustment for 12 high performers', type: 'suggestion' },
            ].map((item, index) => (
              <div key={index} className={`p-4 rounded-lg border-l-4 ${
                item.type === 'positive' ? 'bg-emerald-50 border-emerald-500' :
                item.type === 'warning' ? 'bg-amber-50 border-amber-500' :
                'bg-blue-50 border-blue-500'
              }`}>
                <p className="text-sm text-gray-700">{item.insight}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

