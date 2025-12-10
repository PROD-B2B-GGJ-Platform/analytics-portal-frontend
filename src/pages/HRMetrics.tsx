import { useState, useEffect } from 'react'
import { Users, Building, MapPin, Briefcase, TrendingUp, TrendingDown, RefreshCw } from 'lucide-react'
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

interface HeadcountData {
  total_headcount: number
  active_employees: number
  on_leave: number
  contractors: number
  new_hires_mtd: number
  terminations_mtd: number
  net_change: number
  by_department: Record<string, number>
  by_location: Record<string, number>
  by_employment_type: Record<string, number>
}

const COLORS = ['#06b6d4', '#8b5cf6', '#f59e0b', '#10b981', '#ef4444', '#6366f1', '#ec4899', '#84cc16']

export default function HRMetrics() {
  const [data, setData] = useState<HeadcountData | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'headcount' | 'turnover' | 'diversity' | 'compensation'>('headcount')

  const fetchData = async () => {
    setLoading(true)
    try {
      const response = await fetch('http://localhost:8111/api/v1/metrics/headcount')
      if (response.ok) {
        const result = await response.json()
        setData(result)
      }
    } catch (error) {
      console.error('Failed to fetch:', error)
      // Default data
      setData({
        total_headcount: 1250,
        active_employees: 1180,
        on_leave: 45,
        contractors: 25,
        new_hires_mtd: 42,
        terminations_mtd: 18,
        net_change: 24,
        by_department: { Engineering: 420, Sales: 280, Operations: 210, Marketing: 120, HR: 85, Finance: 75, Legal: 35, Admin: 25 },
        by_location: { Bangalore: 580, Mumbai: 320, Delhi: 180, Hyderabad: 120, Remote: 50 },
        by_employment_type: { 'Full-time': 1100, 'Part-time': 80, Contract: 45, Intern: 25 }
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const departmentData = data ? Object.entries(data.by_department).map(([name, value]) => ({ name, value })) : []
  const locationData = data ? Object.entries(data.by_location).map(([name, value]) => ({ name, value })) : []
  const employmentData = data ? Object.entries(data.by_employment_type).map(([name, value]) => ({ name, value })) : []

  const tabs = [
    { id: 'headcount', label: 'Headcount', icon: Users },
    { id: 'turnover', label: 'Turnover', icon: TrendingDown },
    { id: 'diversity', label: 'Diversity', icon: Building },
    { id: 'compensation', label: 'Compensation', icon: Briefcase },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">HR Metrics</h1>
          <p className="text-gray-500 mt-1">Workforce analytics and key HR indicators</p>
        </div>
        <button 
          onClick={fetchData}
          className="flex items-center space-x-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-0">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium border-b-2 transition ${
                    activeTab === tab.id
                      ? 'border-cyan-600 text-cyan-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon size={18} />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'headcount' && (
            <div className="space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-cyan-50 rounded-lg p-4 border border-cyan-200">
                  <p className="text-sm text-cyan-600 font-medium">Total Headcount</p>
                  <p className="text-3xl font-bold text-cyan-700 mt-1">{data?.total_headcount}</p>
                </div>
                <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-200">
                  <p className="text-sm text-emerald-600 font-medium">Active Employees</p>
                  <p className="text-3xl font-bold text-emerald-700 mt-1">{data?.active_employees}</p>
                </div>
                <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                  <p className="text-sm text-amber-600 font-medium">On Leave</p>
                  <p className="text-3xl font-bold text-amber-700 mt-1">{data?.on_leave}</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                  <p className="text-sm text-purple-600 font-medium">Net Change (MTD)</p>
                  <p className="text-3xl font-bold text-purple-700 mt-1">+{data?.net_change}</p>
                </div>
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">By Department</h3>
                  <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={departmentData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis type="number" stroke="#9ca3af" fontSize={12} />
                      <YAxis type="category" dataKey="name" stroke="#9ca3af" fontSize={12} width={100} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: 'white' }} 
                      />
                      <Bar dataKey="value" fill="#06b6d4" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">By Location</h3>
                  <ResponsiveContainer width="100%" height={350}>
                    <PieChart>
                      <Pie
                        data={locationData}
                        cx="50%"
                        cy="50%"
                        innerRadius={70}
                        outerRadius={120}
                        paddingAngle={2}
                        dataKey="value"
                        label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                      >
                        {locationData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: 'white' }} 
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Employment Type Breakdown */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">By Employment Type</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {employmentData.map((item, index) => (
                    <div key={item.name} className="bg-gray-50 rounded-lg p-4 text-center">
                      <div 
                        className="w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center"
                        style={{ backgroundColor: `${COLORS[index]}20` }}
                      >
                        <Briefcase size={24} style={{ color: COLORS[index] }} />
                      </div>
                      <p className="text-2xl font-bold text-gray-900">{item.value}</p>
                      <p className="text-sm text-gray-500">{item.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'turnover' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-500">Monthly Turnover</p>
                  <p className="text-3xl font-bold text-gray-900">1.7%</p>
                  <p className="text-sm text-emerald-600">↓ 0.3% vs last month</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-500">Annual Turnover</p>
                  <p className="text-3xl font-bold text-gray-900">15.2%</p>
                  <p className="text-sm text-emerald-600">↓ 2.1% vs last year</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-500">Voluntary Exits</p>
                  <p className="text-3xl font-bold text-gray-900">14</p>
                  <p className="text-sm text-gray-500">This month</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-500">Involuntary Exits</p>
                  <p className="text-3xl font-bold text-gray-900">4</p>
                  <p className="text-sm text-gray-500">This month</p>
                </div>
              </div>
              <div className="text-center py-12 text-gray-500">
                <TrendingDown size={48} className="mx-auto mb-4 text-gray-300" />
                <p>Detailed turnover analytics coming soon</p>
              </div>
            </div>
          )}

          {activeTab === 'diversity' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-500">Gender Ratio (F/M)</p>
                  <p className="text-3xl font-bold text-gray-900">42/58</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-500">Avg Age</p>
                  <p className="text-3xl font-bold text-gray-900">32.5</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-500">Nationalities</p>
                  <p className="text-3xl font-bold text-gray-900">18</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-500">Diversity Score</p>
                  <p className="text-3xl font-bold text-gray-900">8.2/10</p>
                </div>
              </div>
              <div className="text-center py-12 text-gray-500">
                <Building size={48} className="mx-auto mb-4 text-gray-300" />
                <p>Detailed diversity analytics coming soon</p>
              </div>
            </div>
          )}

          {activeTab === 'compensation' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-500">Avg Salary</p>
                  <p className="text-3xl font-bold text-gray-900">₹12.5L</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-500">Median Salary</p>
                  <p className="text-3xl font-bold text-gray-900">₹10.2L</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-500">Compa Ratio</p>
                  <p className="text-3xl font-bold text-gray-900">1.05</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-500">Salary Budget Used</p>
                  <p className="text-3xl font-bold text-gray-900">87%</p>
                </div>
              </div>
              <div className="text-center py-12 text-gray-500">
                <Briefcase size={48} className="mx-auto mb-4 text-gray-300" />
                <p>Detailed compensation analytics coming soon</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

