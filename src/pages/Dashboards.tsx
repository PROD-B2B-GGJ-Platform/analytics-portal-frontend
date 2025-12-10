import { useState } from 'react'
import { PieChart, Plus, Grid, Settings, Share2, Copy, Trash2 } from 'lucide-react'

const dashboards = [
  { id: 1, name: 'Executive Overview', widgets: 8, lastModified: '2 hours ago', shared: true, owner: 'Admin' },
  { id: 2, name: 'Recruiting Metrics', widgets: 6, lastModified: '1 day ago', shared: true, owner: 'HR Team' },
  { id: 3, name: 'Department Analysis', widgets: 10, lastModified: '3 days ago', shared: false, owner: 'You' },
  { id: 4, name: 'Turnover Dashboard', widgets: 5, lastModified: '1 week ago', shared: true, owner: 'Analytics' },
]

const widgetTypes = [
  { name: 'KPI Card', description: 'Single metric display', icon: '📊' },
  { name: 'Line Chart', description: 'Trend visualization', icon: '📈' },
  { name: 'Bar Chart', description: 'Comparison view', icon: '📊' },
  { name: 'Pie Chart', description: 'Distribution display', icon: '🥧' },
  { name: 'Data Table', description: 'Tabular data', icon: '📋' },
  { name: 'Gauge', description: 'Progress indicator', icon: '⏱️' },
]

export default function Dashboards() {
  const [showBuilder, setShowBuilder] = useState(false)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Custom Dashboards</h1>
          <p className="text-gray-500 mt-1">Build and manage your analytics dashboards</p>
        </div>
        <button 
          onClick={() => setShowBuilder(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition"
        >
          <Plus size={16} />
          <span>New Dashboard</span>
        </button>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dashboards.map((dashboard) => (
          <div key={dashboard.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow group">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-cyan-100 rounded-lg">
                <PieChart size={24} className="text-cyan-600" />
              </div>
              <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition">
                <button className="p-1 text-gray-400 hover:text-gray-600">
                  <Settings size={16} />
                </button>
                <button className="p-1 text-gray-400 hover:text-gray-600">
                  <Share2 size={16} />
                </button>
                <button className="p-1 text-gray-400 hover:text-gray-600">
                  <Copy size={16} />
                </button>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900">{dashboard.name}</h3>
            <p className="text-sm text-gray-500 mt-1">{dashboard.widgets} widgets • Modified {dashboard.lastModified}</p>
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center space-x-2">
                <span className={`text-xs px-2 py-1 rounded-full ${dashboard.shared ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
                  {dashboard.shared ? 'Shared' : 'Private'}
                </span>
                <span className="text-xs text-gray-500">{dashboard.owner}</span>
              </div>
              <button className="text-sm text-cyan-600 hover:text-cyan-700 font-medium">
                Open →
              </button>
            </div>
          </div>
        ))}

        {/* Create New Card */}
        <button 
          onClick={() => setShowBuilder(true)}
          className="bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 p-6 hover:border-cyan-400 hover:bg-cyan-50 transition flex flex-col items-center justify-center min-h-[200px]"
        >
          <div className="p-3 bg-gray-200 rounded-full mb-3">
            <Plus size={24} className="text-gray-500" />
          </div>
          <p className="font-medium text-gray-600">Create New Dashboard</p>
          <p className="text-sm text-gray-400 mt-1">Start from scratch or template</p>
        </button>
      </div>

      {/* Widget Library */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Widget Library</h3>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {widgetTypes.map((widget, index) => (
            <div key={index} className="p-4 bg-gray-50 rounded-lg text-center hover:bg-cyan-50 cursor-pointer transition">
              <span className="text-2xl mb-2 block">{widget.icon}</span>
              <p className="text-sm font-medium text-gray-900">{widget.name}</p>
              <p className="text-xs text-gray-500 mt-1">{widget.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

