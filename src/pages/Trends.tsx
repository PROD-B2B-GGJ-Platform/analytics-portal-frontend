import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const headcountTrend = [
  { month: 'Jan', headcount: 1050, hires: 45, exits: 25 },
  { month: 'Feb', headcount: 1070, hires: 38, exits: 18 },
  { month: 'Mar', headcount: 1095, hires: 42, exits: 17 },
  { month: 'Apr', headcount: 1120, hires: 40, exits: 15 },
  { month: 'May', headcount: 1145, hires: 48, exits: 23 },
  { month: 'Jun', headcount: 1175, hires: 52, exits: 22 },
  { month: 'Jul', headcount: 1180, hires: 35, exits: 30 },
  { month: 'Aug', headcount: 1195, hires: 42, exits: 27 },
  { month: 'Sep', headcount: 1210, hires: 38, exits: 23 },
  { month: 'Oct', headcount: 1225, hires: 45, exits: 30 },
  { month: 'Nov', headcount: 1240, hires: 40, exits: 25 },
  { month: 'Dec', headcount: 1250, hires: 42, exits: 32 },
]

const turnoverTrend = [
  { month: 'Jan', rate: 2.4, industry: 3.1 },
  { month: 'Feb', rate: 1.7, industry: 2.9 },
  { month: 'Mar', rate: 1.5, industry: 3.0 },
  { month: 'Apr', rate: 1.3, industry: 2.8 },
  { month: 'May', rate: 2.0, industry: 3.2 },
  { month: 'Jun', rate: 1.9, industry: 3.1 },
  { month: 'Jul', rate: 2.5, industry: 3.4 },
  { month: 'Aug', rate: 2.3, industry: 3.2 },
  { month: 'Sep', rate: 1.9, industry: 3.0 },
  { month: 'Oct', rate: 2.4, industry: 3.3 },
  { month: 'Nov', rate: 2.0, industry: 3.1 },
  { month: 'Dec', rate: 2.6, industry: 3.5 },
]

export default function Trends() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Trends</h1>
        <p className="text-gray-500 mt-1">Historical analysis and trend patterns</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-sm text-gray-500">YoY Growth</p>
          <p className="text-2xl font-bold text-emerald-600">+19%</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-sm text-gray-500">Avg Monthly Hires</p>
          <p className="text-2xl font-bold text-gray-900">42</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-sm text-gray-500">Avg Turnover</p>
          <p className="text-2xl font-bold text-gray-900">2.0%</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-sm text-gray-500">Net Growth (YTD)</p>
          <p className="text-2xl font-bold text-emerald-600">+200</p>
        </div>
      </div>

      {/* Headcount Trend */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Headcount Trend (12 Months)</h3>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={headcountTrend}>
            <defs>
              <linearGradient id="colorHeadcount" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
            <YAxis stroke="#9ca3af" fontSize={12} />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: 'white' }} />
            <Legend />
            <Area type="monotone" dataKey="headcount" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#colorHeadcount)" name="Headcount" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Hires vs Exits */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Hires vs Exits</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={headcountTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
            <YAxis stroke="#9ca3af" fontSize={12} />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: 'white' }} />
            <Legend />
            <Line type="monotone" dataKey="hires" stroke="#10b981" strokeWidth={2} name="Hires" dot={{ fill: '#10b981' }} />
            <Line type="monotone" dataKey="exits" stroke="#ef4444" strokeWidth={2} name="Exits" dot={{ fill: '#ef4444' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Turnover Comparison */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Turnover Rate vs Industry</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={turnoverTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
            <YAxis stroke="#9ca3af" fontSize={12} unit="%" />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: 'white' }} />
            <Legend />
            <Line type="monotone" dataKey="rate" stroke="#06b6d4" strokeWidth={2} name="Our Rate" dot={{ fill: '#06b6d4' }} />
            <Line type="monotone" dataKey="industry" stroke="#9ca3af" strokeWidth={2} strokeDasharray="5 5" name="Industry Avg" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

