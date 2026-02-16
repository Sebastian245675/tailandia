import { useState, useEffect } from 'react'
import {
  ChevronDown,
  Calendar,
  Layout,
  Plus,
  ArrowUp,
  CheckCircle2,
  HelpCircle
} from 'lucide-react'
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts'
import { useLanguage } from '@/context/LanguageContext'
import { useCurrency } from '@/context/CurrencyContext'
import { supabase } from '@/lib/supabaseClient'

interface Project {
  id: string
  name: string
  value: number
  status: 'open' | 'won' | 'lost' | 'abandoned'
  created_at: string
}

interface DashboardStats {
  totalProjects: number
  openProjects: number
  wonProjects: number
  abandonedProjects: number
  lostProjects: number
  totalValue: number
  openValue: number
  wonValue: number
  abandonedValue: number
  conversionRate: number
  wonRevenue: number
}

export default function Dashboard() {
  const { t } = useLanguage()
  const { formatCurrency: formatCurrencyFromContext } = useCurrency()
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<DashboardStats>({
    totalProjects: 0,
    openProjects: 0,
    wonProjects: 0,
    abandonedProjects: 0,
    lostProjects: 0,
    totalValue: 0,
    openValue: 0,
    wonValue: 0,
    abandonedValue: 0,
    conversionRate: 0,
    wonRevenue: 0
  })

  // Date range (last 31 days)
  const dateRange = {
    start: new Date(Date.now() - 31 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  }

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .gte('created_at', dateRange.start)
        .lte('created_at', dateRange.end + 'T23:59:59')
        .order('created_at', { ascending: false })

      if (error) throw error

      const projectsData = data || []
      setProjects(projectsData)

      // Calculate statistics
      const totalProjects = projectsData.length
      const openProjects = projectsData.filter(p => p.status === 'open').length
      const wonProjects = projectsData.filter(p => p.status === 'won').length
      const abandonedProjects = projectsData.filter(p => p.status === 'abandoned').length
      const lostProjects = projectsData.filter(p => p.status === 'lost').length

      const totalValue = projectsData.reduce((sum, p) => sum + (Number(p.value) || 0), 0)
      const openValue = projectsData.filter(p => p.status === 'open').reduce((sum, p) => sum + (Number(p.value) || 0), 0)
      const wonValue = projectsData.filter(p => p.status === 'won').reduce((sum, p) => sum + (Number(p.value) || 0), 0)
      const abandonedValue = projectsData.filter(p => p.status === 'abandoned').reduce((sum, p) => sum + (Number(p.value) || 0), 0)

      const conversionRate = totalProjects > 0 ? (wonProjects / totalProjects) * 100 : 0

      setStats({
        totalProjects,
        openProjects,
        wonProjects,
        abandonedProjects,
        lostProjects,
        totalValue,
        openValue,
        wonValue,
        abandonedValue,
        conversionRate,
        wonRevenue: wonValue
      })
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
    }
  }

  // Data for charts
  const statusData = [
    { name: 'Open', value: stats.openProjects, color: '#3498db' },
    { name: 'Abandoned', value: stats.abandonedProjects, color: '#e74c3c' },
    { name: 'Lost', value: stats.lostProjects, color: '#95a5a6' },
  ].filter(item => item.value > 0)

  const valueData = [
    { name: 'Open', value: stats.openValue, color: '#3498db' },
    { name: 'Abandoned', value: stats.abandonedValue, color: '#e74c3c' },
  ].filter(item => item.value > 0)

  const formatCurrency = (value: number | undefined | null) => {
    const numValue = Number(value) || 0
    if (numValue >= 1000000) {
      const formatted = formatCurrencyFromContext(numValue / 1000000)
      return formatted.replace(/[\d,\.]+/, (numValue / 1000000).toFixed(1)) + 'M'
    } else if (numValue >= 1000) {
      const formatted = formatCurrencyFromContext(numValue / 1000)
      return formatted.replace(/[\d,\.]+/, (numValue / 1000).toFixed(0)) + 'K'
    }
    return formatCurrencyFromContext(numValue)
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toISOString().split('T')[0]
  }

  return (
    <div className="min-h-screen bg-[#f4f6f8]">
      {/* Dashboard Top Header */}
      <div className="bg-white px-4 md:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gray-50 border border-gray-100 rounded-lg flex items-center gap-2 text-gray-400 group cursor-pointer hover:bg-gray-100 transition-all">
            <Layout size={18} />
            <ChevronDown size={14} />
          </div>
          <h1 className="text-xl md:text-2xl font-semibold text-gray-800 tracking-tight">{t('dashboard')}</h1>
        </div>

        <div className="flex items-center gap-2 md:gap-3 flex-wrap">
          <div className="flex items-center bg-white border border-gray-200 rounded-lg px-2 md:px-4 py-2 gap-2 md:gap-3 text-xs md:text-sm font-medium text-gray-500 shadow-sm">
            <span className="hidden sm:inline">{formatDate(dateRange.start)}</span>
            <ArrowUp size={14} className="rotate-90 text-gray-300" />
            <span className="hidden sm:inline">{formatDate(dateRange.end)}</span>
            <Calendar size={16} className="text-gray-400" />
          </div>

          <button
            onClick={fetchProjects}
            className="p-2 bg-white border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 transition-all shadow-sm"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="p-4 md:p-8 text-center">
          <div className="inline-block w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-500 font-medium">{t('loading_dashboard')}</p>
        </div>
      ) : (
        <>
          {/* Charts Grid */}
          <div className="p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">

            {/* Card 1: Opportunity Status */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col p-4 md:p-6 h-auto md:h-[450px]">
              <div className="flex items-center justify-between mb-4 md:mb-8">
                <div className="flex items-center gap-2 md:gap-3 flex-wrap">
                  <h2 className="text-base md:text-lg font-bold text-gray-800">{t('opportunity_status')}</h2>
                  <div className="bg-gray-50 border border-gray-100 rounded-md px-2 md:px-3 py-1 text-xs md:text-sm font-medium text-gray-500 flex items-center gap-2">
                    {t('all_pipelines')} <ChevronDown size={14} />
                  </div>
                </div>
                <button className="p-1.5 text-gray-400 hover:text-gray-600">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line></svg>
                </button>
              </div>

              <div className="mb-4">
                <span className="text-3xl md:text-4xl font-bold text-gray-900">{stats.totalProjects}</span>
                <div className="mt-2 flex items-center gap-2 text-green-500 text-xs md:text-sm font-bold bg-green-50 px-2 py-0.5 rounded-full w-fit">
                  <ArrowUp size={14} /> {stats.totalProjects > 0 ? '✓' : '-'} <span className="text-gray-400 font-medium">en los últimos 31 días</span>
                </div>
              </div>

              <div className="flex-1 flex flex-col md:flex-row items-center justify-between mt-4 gap-4">
                <div className="w-[180px] md:w-[220px] h-[180px] md:h-[220px] relative">
                  {stats.totalProjects > 0 ? (
                    statusData.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={statusData}
                            cx="50%"
                            cy="50%"
                            innerRadius={70}
                            outerRadius={95}
                            paddingAngle={2}
                            dataKey="value"
                          >
                            {statusData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="text-center text-gray-400">
                          <p className="text-sm font-medium">{t('no_data')}</p>
                        </div>
                      </div>
                    )
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg">
                      <div className="text-center text-gray-400">
                        <CheckCircle2 size={40} className="mx-auto mb-2 opacity-50" />
                        <p className="text-sm font-medium">{t('create_first_project')}</p>
                      </div>
                    </div>
                  )}
                  {stats.totalProjects > 0 && (
                    <div className="absolute inset-0 flex items-center justify-center font-bold text-3xl text-gray-700">
                      {stats.totalProjects}
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-2 rounded-full bg-[#3498db]"></div>
                    <span className="text-xs font-bold text-gray-500">{t('open_label')} - {stats.openProjects}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-2 rounded-full bg-[#2ecc71]"></div>
                    <span className="text-xs font-bold text-gray-500">{t('won_label')} - {stats.wonProjects}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-2 rounded-full bg-[#e74c3c]"></div>
                    <span className="text-xs font-bold text-gray-500">{t('abandoned_label')} - {stats.abandonedProjects}</span>
                  </div>
                  {stats.lostProjects > 0 && (
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-2 rounded-full bg-[#95a5a6]"></div>
                      <span className="text-xs font-bold text-gray-500">{t('lost_label')} - {stats.lostProjects}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Card 2: Opportunity Value */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-[450px]">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <h2 className="text-lg font-bold text-gray-800">{t('total_value')}</h2>
                  <div className="bg-gray-50 border border-gray-100 rounded-md px-3 py-1 text-sm font-medium text-gray-500 flex items-center gap-2">
                    {t('all_pipelines')} <ChevronDown size={14} />
                  </div>
                </div>
                <button className="p-1.5 text-gray-400 hover:text-gray-600">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line></svg>
                </button>
              </div>

              <div className="mb-4">
                <span className="text-4xl font-bold text-gray-900">{formatCurrency(stats.totalValue)}</span>
                <div className="mt-2 flex items-center gap-2 text-green-500 text-sm font-bold bg-green-50 px-2 py-0.5 rounded-full w-fit">
                  <ArrowUp size={14} /> {stats.openValue > 0 ? `$${stats.openValue.toFixed(0)}` : '$0'} <span className="text-gray-400 font-medium">{t('in_progress')}</span>
                </div>
              </div>

              <div className="flex-1 flex flex-col mt-6 h-[220px]">
                {stats.totalValue > 0 && valueData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={valueData} layout="vertical" margin={{ left: 60, right: 30 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
                      <XAxis type="number" hide />
                      <YAxis
                        dataKey="name"
                        type="category"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fontWeight: 600, fill: '#888' }}
                      />
                      <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={30}>
                        {valueData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center bg-gray-50 rounded-lg">
                    <p className="text-sm font-medium text-gray-400">{t('no_value_data')}</p>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                <div className="text-center">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">{t('total_revenue')}</span>
                  <span className="text-lg font-bold text-gray-800">{formatCurrency(stats.wonValue)}</span>
                </div>
              </div>
            </div>

            {/* Card 3: Conversion Rate */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-[450px]">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <h2 className="text-lg font-bold text-gray-800">{t('conversion_rate')}</h2>
                  <div className="bg-gray-50 border border-gray-100 rounded-md px-3 py-1 text-sm font-medium text-gray-500 flex items-center gap-2">
                    {t('all_pipelines')} <ChevronDown size={14} />
                  </div>
                </div>
                <button className="p-1.5 text-gray-400 hover:text-gray-600">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line></svg>
                </button>
              </div>

              <div className="mb-4">
                <span className="text-4xl font-bold text-gray-900">{stats.conversionRate.toFixed(1)}%</span>
                <div className="mt-2 flex items-center gap-2 text-green-500 text-sm font-bold bg-green-50 px-2 py-0.5 rounded-full w-fit">
                  <ArrowUp size={14} /> {stats.wonProjects}/{stats.totalProjects} <span className="text-gray-400 font-medium">convertidos</span>
                </div>
              </div>

              <div className="flex-1 flex flex-col items-center justify-center mt-10 h-[220px]">
                {stats.totalProjects > 0 ? (
                  <div className="relative w-48 h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[{ value: 100 }]}
                          cx="50%"
                          cy="50%"
                          innerRadius={70}
                          outerRadius={90}
                          fill="#f4f6f8"
                          dataKey="value"
                          stroke="none"
                        />
                        <Pie
                          data={[{ value: stats.conversionRate }, { value: 100 - stats.conversionRate }]}
                          cx="50%"
                          cy="50%"
                          innerRadius={70}
                          outerRadius={90}
                          startAngle={90}
                          endAngle={90 + (stats.conversionRate * 3.6)}
                          dataKey="value"
                          stroke="none"
                        >
                          <Cell fill="#3498db" />
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-gray-700">
                      {stats.conversionRate.toFixed(0)}%
                    </div>
                  </div>
                ) : (
                  <div className="w-48 h-48 bg-gray-50 rounded-lg flex items-center justify-center">
                    <div className="text-center text-gray-400">
                      <HelpCircle size={40} className="mx-auto mb-2 opacity-50" />
                      <p className="text-sm font-medium">{t('no_data')}</p>
                    </div>
                  </div>
                )}

                <div className="mt-6 text-center">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">{t('earned_revenue')}</span>
                  <span className="text-xl font-bold text-gray-800">{formatCurrency(stats.wonValue)}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Recent Projects Table */}
          {projects.length > 0 && (
            <div className="p-8 pt-0">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-gray-800 mb-4">Proyectos Recientes</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100">
                        <th className="text-left py-3 px-4 font-semibold text-gray-600">Nombre</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-600">Valor</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-600">Estado</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-600">Fecha</th>
                      </tr>
                    </thead>
                    <tbody>
                      {projects.slice(0, 5).map(project => (
                        <tr key={project.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                          <td className="py-3 px-4 font-medium text-gray-900">{project.name}</td>
                          <td className="py-3 px-4 text-gray-700">{formatCurrency(project.value)}</td>
                          <td className="py-3 px-4">
                            <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                              project.status === 'won' ? 'bg-green-100 text-green-800' :
                              project.status === 'open' ? 'bg-blue-100 text-blue-800' :
                              project.status === 'abandoned' ? 'bg-red-100 text-red-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {project.status === 'won' ? t('won_status') :
                               project.status === 'open' ? t('open_status') :
                               project.status === 'abandoned' ? t('abandoned_status') :
                               t('lost_status')}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{formatDate(project.created_at)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
