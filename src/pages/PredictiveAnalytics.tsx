import { useState } from 'react'
import { Brain, AlertTriangle, Clock, Star, Users, TrendingUp, Play, RefreshCw } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter, ZAxis } from 'recharts'

const attritionRiskData = [
  { name: 'Engineering', lowRisk: 350, mediumRisk: 45, highRisk: 25 },
  { name: 'Sales', lowRisk: 220, mediumRisk: 40, highRisk: 20 },
  { name: 'Operations', lowRisk: 170, mediumRisk: 28, highRisk: 12 },
  { name: 'Marketing', lowRisk: 95, mediumRisk: 18, highRisk: 7 },
  { name: 'HR', lowRisk: 70, mediumRisk: 10, highRisk: 5 },
]

const highRiskEmployees = [
  { id: 'EMP001', name: 'John Smith', department: 'Engineering', tenure: '2.5 years', risk: 0.82, factors: ['Low engagement', 'No promotion in 2 years'] },
  { id: 'EMP042', name: 'Sarah Johnson', department: 'Sales', tenure: '1.8 years', risk: 0.78, factors: ['Below market salary', 'Manager change'] },
  { id: 'EMP089', name: 'Mike Chen', department: 'Operations', tenure: '3.2 years', risk: 0.75, factors: ['Skill mismatch', 'Remote work denied'] },
  { id: 'EMP156', name: 'Emily Davis', department: 'Marketing', tenure: '1.2 years', risk: 0.71, factors: ['Limited growth opportunities'] },
  { id: 'EMP203', name: 'David Wilson', department: 'Engineering', tenure: '4.1 years', risk: 0.68, factors: ['Burnout indicators', 'Team conflict'] },
]

const predictionTypes = [
  { id: 'attrition', name: 'Attrition Risk', icon: AlertTriangle, description: 'Predict employee turnover probability', color: 'red' },
  { id: 'ttf', name: 'Time to Fill', icon: Clock, description: 'Forecast hiring duration for roles', color: 'amber' },
  { id: 'qoh', name: 'Quality of Hire', icon: Star, description: 'Predict new hire success rate', color: 'purple' },
  { id: 'offer', name: 'Offer Acceptance', icon: Users, description: 'Predict candidate offer decisions', color: 'cyan' },
]

export default function PredictiveAnalytics() {
  const [selectedType, setSelectedType] = useState('attrition')
  const [isRunning, setIsRunning] = useState(false)

  const runPrediction = () => {
    setIsRunning(true)
    setTimeout(() => setIsRunning(false), 2000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Predictive Analytics</h1>
          <p className="text-gray-500 mt-1">AI-powered workforce predictions and insights</p>
        </div>
        <button 
          onClick={runPrediction}
          disabled={isRunning}
          className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition disabled:opacity-50"
        >
          {isRunning ? <RefreshCw size={16} className="animate-spin" /> : <Play size={16} />}
          <span>{isRunning ? 'Running...' : 'Run All Predictions'}</span>
        </button>
      </div>

      {/* Prediction Types */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {predictionTypes.map((type) => {
          const Icon = type.icon
          const isSelected = selectedType === type.id
          return (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`p-4 rounded-xl border-2 transition text-left ${
                isSelected 
                  ? `border-${type.color}-500 bg-${type.color}-50` 
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${
                isSelected ? `bg-${type.color}-100` : 'bg-gray-100'
              }`}>
                <Icon size={20} className={isSelected ? `text-${type.color}-600` : 'text-gray-600'} />
              </div>
              <p className="font-semibold text-gray-900">{type.name}</p>
              <p className="text-sm text-gray-500 mt-1">{type.description}</p>
            </button>
          )
        })}
      </div>

      {/* Attrition Risk Analysis */}
      {selectedType === 'attrition' && (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
              <p className="text-sm text-emerald-600 font-medium">Low Risk</p>
              <p className="text-4xl font-bold text-emerald-700 mt-2">905</p>
              <p className="text-sm text-emerald-600 mt-1">72.4% of workforce</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
              <p className="text-sm text-amber-600 font-medium">Medium Risk</p>
              <p className="text-4xl font-bold text-amber-700 mt-2">141</p>
              <p className="text-sm text-amber-600 mt-1">11.3% of workforce</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-xl p-6">
              <p className="text-sm text-red-600 font-medium">High Risk</p>
              <p className="text-4xl font-bold text-red-700 mt-2">69</p>
              <p className="text-sm text-red-600 mt-1">5.5% of workforce</p>
            </div>
          </div>

          {/* Risk by Department Chart */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Attrition Risk by Department</h3>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={attritionRiskData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: 'white' }} 
                />
                <Bar dataKey="lowRisk" stackId="a" fill="#10b981" name="Low Risk" />
                <Bar dataKey="mediumRisk" stackId="a" fill="#f59e0b" name="Medium Risk" />
                <Bar dataKey="highRisk" stackId="a" fill="#ef4444" name="High Risk" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* High Risk Employees Table */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">High Risk Employees</h3>
              <span className="text-sm bg-red-100 text-red-700 px-3 py-1 rounded-full">
                {highRiskEmployees.length} employees need attention
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Employee</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Department</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Tenure</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Risk Score</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Key Factors</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {highRiskEmployees.map((employee) => (
                    <tr key={employee.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-gray-900">{employee.name}</p>
                          <p className="text-sm text-gray-500">{employee.id}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-600">{employee.department}</td>
                      <td className="py-3 px-4 text-gray-600">{employee.tenure}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-red-500 rounded-full"
                              style={{ width: `${employee.risk * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-red-600">{(employee.risk * 100).toFixed(0)}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap gap-1">
                          {employee.factors.map((factor, idx) => (
                            <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                              {factor}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button className="text-sm text-cyan-600 hover:text-cyan-700 font-medium">
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Time to Fill Prediction */}
      {selectedType === 'ttf' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Time to Fill Predictions</h3>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500">Avg Predicted TTF</p>
              <p className="text-3xl font-bold text-gray-900">32 days</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500">Open Requisitions</p>
              <p className="text-3xl font-bold text-gray-900">47</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500">Prediction Accuracy</p>
              <p className="text-3xl font-bold text-gray-900">87%</p>
            </div>
          </div>
          <div className="text-center py-12 text-gray-500">
            <Clock size={48} className="mx-auto mb-4 text-gray-300" />
            <p>Select a requisition to see detailed TTF prediction</p>
          </div>
        </div>
      )}

      {/* Quality of Hire */}
      {selectedType === 'qoh' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quality of Hire Predictions</h3>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500">Avg Predicted Score</p>
              <p className="text-3xl font-bold text-gray-900">4.1/5</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500">High Potential Candidates</p>
              <p className="text-3xl font-bold text-gray-900">23</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500">Model Accuracy</p>
              <p className="text-3xl font-bold text-gray-900">82%</p>
            </div>
          </div>
          <div className="text-center py-12 text-gray-500">
            <Star size={48} className="mx-auto mb-4 text-gray-300" />
            <p>Upload candidate data to predict quality of hire</p>
          </div>
        </div>
      )}

      {/* Offer Acceptance */}
      {selectedType === 'offer' && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Offer Acceptance Predictions</h3>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500">Predicted Acceptance Rate</p>
              <p className="text-3xl font-bold text-gray-900">78%</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500">Pending Offers</p>
              <p className="text-3xl font-bold text-gray-900">12</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500">At Risk Offers</p>
              <p className="text-3xl font-bold text-red-600">3</p>
            </div>
          </div>
          <div className="text-center py-12 text-gray-500">
            <Users size={48} className="mx-auto mb-4 text-gray-300" />
            <p>View pending offers to see acceptance probability</p>
          </div>
        </div>
      )}
    </div>
  )
}

