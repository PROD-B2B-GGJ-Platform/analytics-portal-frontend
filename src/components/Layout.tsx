import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { 
  LayoutDashboard, 
  Users, 
  Brain, 
  BarChart3, 
  FileText, 
  PieChart, 
  TrendingUp,
  Target,
  Search,
  Bell,
  Settings,
  ChevronRight
} from 'lucide-react'

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/hr-metrics', icon: Users, label: 'HR Metrics' },
  { path: '/predictive', icon: Brain, label: 'Predictive Analytics' },
  { path: '/business-kpis', icon: BarChart3, label: 'Business KPIs' },
  { path: '/reports', icon: FileText, label: 'Reports' },
  { path: '/dashboards', icon: PieChart, label: 'Custom Dashboards' },
  { path: '/trends', icon: TrendingUp, label: 'Trends' },
  { path: '/benchmarks', icon: Target, label: 'Benchmarks' },
]

export default function Layout() {
  const location = useLocation()
  const [servicesStatus, setServicesStatus] = useState({ running: 0, total: 6 })

  useEffect(() => {
    const checkServices = async () => {
      const ports = [8110, 8111, 8112, 8113, 8115, 8116]
      let running = 0
      
      for (const port of ports) {
        try {
          const response = await fetch(`http://localhost:${port}/health`, { 
            method: 'GET',
            mode: 'cors'
          })
          if (response.ok) running++
        } catch {
          // Service not running
        }
      }
      
      setServicesStatus({ running, total: 6 })
    }

    checkServices()
    const interval = setInterval(checkServices, 10000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1e293b] text-white flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-xl font-bold text-cyan-400">Analytics Portal</h1>
          <p className="text-xs text-slate-400 mt-1">Workforce Intelligence</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`flex items-center px-6 py-3 text-sm transition-all ${
                  isActive 
                    ? 'bg-cyan-600/20 text-cyan-400 border-l-4 border-cyan-400' 
                    : 'text-slate-300 hover:bg-slate-700/50 hover:text-white border-l-4 border-transparent'
                }`}
              >
                <Icon size={20} className="mr-3" />
                <span>{item.label}</span>
                {isActive && <ChevronRight size={16} className="ml-auto" />}
              </NavLink>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-cyan-600 flex items-center justify-center text-sm font-medium">
              AD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Admin User</p>
              <p className="text-xs text-slate-400 truncate">admin@gograbjob.com</p>
            </div>
            <Settings size={18} className="text-slate-400 hover:text-white cursor-pointer" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Search */}
            <div className="flex-1 max-w-xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search metrics, reports, dashboards..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center space-x-4 ml-4">
              {/* Services Status */}
              <div className="flex items-center space-x-2 px-3 py-1.5 bg-gray-100 rounded-lg">
                <span className={`w-2 h-2 rounded-full ${servicesStatus.running === servicesStatus.total ? 'bg-emerald-500' : servicesStatus.running > 0 ? 'bg-amber-500' : 'bg-red-500'}`}></span>
                <span className="text-sm text-gray-600">{servicesStatus.running}/{servicesStatus.total} Services</span>
              </div>

              {/* Notifications */}
              <button className="relative p-2 text-gray-400 hover:text-gray-600">
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

