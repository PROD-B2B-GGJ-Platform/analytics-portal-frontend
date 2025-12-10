import { useState } from 'react'
import { FileText, Download, Calendar, Clock, Plus, Filter, Search } from 'lucide-react'

const reports = [
  { id: 1, name: 'Monthly HR Report', type: 'HR Metrics', lastRun: '2 hours ago', schedule: 'Monthly', status: 'completed' },
  { id: 2, name: 'Recruiting Pipeline', type: 'Recruiting', lastRun: '1 day ago', schedule: 'Weekly', status: 'completed' },
  { id: 3, name: 'Turnover Analysis', type: 'Analytics', lastRun: '3 days ago', schedule: 'Quarterly', status: 'completed' },
  { id: 4, name: 'Compensation Report', type: 'Compensation', lastRun: '1 week ago', schedule: 'Monthly', status: 'completed' },
  { id: 5, name: 'Diversity Dashboard', type: 'Diversity', lastRun: '5 days ago', schedule: 'Quarterly', status: 'scheduled' },
  { id: 6, name: 'Attrition Risk Report', type: 'Predictive', lastRun: 'Running...', schedule: 'Daily', status: 'running' },
]

const reportTemplates = [
  { name: 'Executive Summary', description: 'High-level overview for leadership', icon: '📊' },
  { name: 'Department Deep Dive', description: 'Detailed metrics by department', icon: '🔍' },
  { name: 'Trend Analysis', description: 'Historical trends and patterns', icon: '📈' },
  { name: 'Compliance Report', description: 'Regulatory and compliance metrics', icon: '✅' },
]

export default function Reports() {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
          <p className="text-gray-500 mt-1">Generate, schedule, and export analytics reports</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition">
          <Plus size={16} />
          <span>Create Report</span>
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex items-center space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search reports..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
          <Filter size={16} />
          <span>Filter</span>
        </button>
      </div>

      {/* Report Templates */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Start Templates</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {reportTemplates.map((template, index) => (
            <button key={index} className="p-4 bg-gray-50 rounded-lg hover:bg-cyan-50 hover:border-cyan-200 border border-transparent transition text-left">
              <span className="text-2xl mb-2 block">{template.icon}</span>
              <p className="font-medium text-gray-900">{template.name}</p>
              <p className="text-sm text-gray-500 mt-1">{template.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Reports List */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Reports</h3>
        <div className="space-y-3">
          {reports.map((report) => (
            <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-white rounded-lg border border-gray-200">
                  <FileText size={24} className="text-cyan-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{report.name}</p>
                  <p className="text-sm text-gray-500">{report.type} • {report.schedule}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm text-gray-500">{report.lastRun}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    report.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                    report.status === 'running' ? 'bg-amber-100 text-amber-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {report.status}
                  </span>
                </div>
                <button className="p-2 text-gray-400 hover:text-cyan-600 transition">
                  <Download size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

