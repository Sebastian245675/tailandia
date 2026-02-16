import { useState, useEffect } from 'react'
import { 
  TrendingUp, 
  Eye, 
  Globe,
  Smartphone,
  Monitor,
  Tablet,
  Calendar,
  RefreshCw,
  Download,
  BarChart3
} from 'lucide-react'
import { supabase } from '@/lib/supabaseClient'
import { useToast } from '@/components/Toast'

interface VisitStats {
  total_visits: number
  unique_visits: number
  today_visits: number
  today_unique: number
  this_week_visits: number
  this_week_unique: number
  this_month_visits: number
  this_month_unique: number
}

interface PageStats {
  page_path: string
  visits: number
  unique_visits: number
}

interface DeviceStats {
  device_type: string
  count: number
}

interface BrowserStats {
  browser: string
  count: number
}

interface DailyStats {
  date: string
  visits: number
  unique_visits: number
}

export default function Metrics() {
  const toast = useToast()
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [stats, setStats] = useState<VisitStats | null>(null)
  const [pageStats, setPageStats] = useState<PageStats[]>([])
  const [deviceStats, setDeviceStats] = useState<DeviceStats[]>([])
  const [browserStats, setBrowserStats] = useState<BrowserStats[]>([])
  const [dailyStats, setDailyStats] = useState<DailyStats[]>([])
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d' | 'all'>('30d')

  useEffect(() => {
    fetchMetrics()
  }, [selectedPeriod])

  const fetchMetrics = async () => {
    setRefreshing(true)
    try {
      // Calcular fechas
      const now = new Date()
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
      const weekAgo = new Date(today)
      weekAgo.setDate(weekAgo.getDate() - 7)
      const monthAgo = new Date(today)
      monthAgo.setMonth(monthAgo.getMonth() - 1)

      // Obtener todas las visitas
      const { data: allVisits, error: allError } = await supabase
        .from('website_visits')
        .select('*')
        .order('visited_at', { ascending: false })

      if (allError) throw allError

      // Calcular estadísticas generales
      const totalVisits = allVisits?.length || 0
      const uniqueVisits = allVisits?.filter(v => v.is_unique).length || 0
      
      const todayVisits = allVisits?.filter(v => new Date(v.visited_at) >= today).length || 0
      const todayUnique = allVisits?.filter(v => new Date(v.visited_at) >= today && v.is_unique).length || 0
      
      const weekVisits = allVisits?.filter(v => new Date(v.visited_at) >= weekAgo).length || 0
      const weekUnique = allVisits?.filter(v => new Date(v.visited_at) >= weekAgo && v.is_unique).length || 0
      
      const monthVisits = allVisits?.filter(v => new Date(v.visited_at) >= monthAgo).length || 0
      const monthUnique = allVisits?.filter(v => new Date(v.visited_at) >= monthAgo && v.is_unique).length || 0

      setStats({
        total_visits: totalVisits,
        unique_visits: uniqueVisits,
        today_visits: todayVisits,
        today_unique: todayUnique,
        this_week_visits: weekVisits,
        this_week_unique: weekUnique,
        this_month_visits: monthVisits,
        this_month_unique: monthUnique,
      })

      // Estadísticas por página
      const pageMap = new Map<string, { total: number; unique: number }>()
      allVisits?.forEach(visit => {
        const current = pageMap.get(visit.page_path) || { total: 0, unique: 0 }
        current.total++
        if (visit.is_unique) current.unique++
        pageMap.set(visit.page_path, current)
      })
      
      const pages: PageStats[] = Array.from(pageMap.entries())
        .map(([page_path, counts]) => ({
          page_path,
          visits: counts.total,
          unique_visits: counts.unique,
        }))
        .sort((a, b) => b.visits - a.visits)
        .slice(0, 10)

      setPageStats(pages)

      // Estadísticas por dispositivo
      const deviceMap = new Map<string, number>()
      allVisits?.forEach(visit => {
        const device = visit.device_type || 'unknown'
        deviceMap.set(device, (deviceMap.get(device) || 0) + 1)
      })
      
      const devices: DeviceStats[] = Array.from(deviceMap.entries())
        .map(([device_type, count]) => ({ device_type, count }))
        .sort((a, b) => b.count - a.count)

      setDeviceStats(devices)

      // Estadísticas por navegador
      const browserMap = new Map<string, number>()
      allVisits?.forEach(visit => {
        const browser = visit.browser || 'unknown'
        browserMap.set(browser, (browserMap.get(browser) || 0) + 1)
      })
      
      const browsers: BrowserStats[] = Array.from(browserMap.entries())
        .map(([browser, count]) => ({ browser, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5)

      setBrowserStats(browsers)

      // Estadísticas diarias
      const periodDays = selectedPeriod === '7d' ? 7 : selectedPeriod === '30d' ? 30 : selectedPeriod === '90d' ? 90 : 365
      const periodStart = new Date(today)
      periodStart.setDate(periodStart.getDate() - periodDays)

      const dailyMap = new Map<string, { total: number; unique: number }>()
      allVisits?.forEach(visit => {
        const visitDate = new Date(visit.visited_at)
        if (visitDate >= periodStart) {
          const dateKey = visitDate.toISOString().split('T')[0]
          const current = dailyMap.get(dateKey) || { total: 0, unique: 0 }
          current.total++
          if (visit.is_unique) current.unique++
          dailyMap.set(dateKey, current)
        }
      })

      const daily: DailyStats[] = Array.from(dailyMap.entries())
        .map(([date, counts]) => ({
          date,
          visits: counts.total,
          unique_visits: counts.unique,
        }))
        .sort((a, b) => a.date.localeCompare(b.date))

      setDailyStats(daily)

    } catch (error: any) {
      console.error('Error fetching metrics:', error)
      toast.error(`Error: ${error.message}`)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  const exportData = () => {
    const data = {
      stats,
      pageStats,
      deviceStats,
      browserStats,
      dailyStats,
      exported_at: new Date().toISOString(),
    }
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `metrics_${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Datos exportados correctamente')
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Métricas de Visitas</h1>
          <p className="text-sm text-gray-600 mt-1">Estadísticas de visitas a la landing page</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value as any)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm"
          >
            <option value="7d">Últimos 7 días</option>
            <option value="30d">Últimos 30 días</option>
            <option value="90d">Últimos 90 días</option>
            <option value="all">Todo el tiempo</option>
          </select>
          <button
            onClick={fetchMetrics}
            disabled={refreshing}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
          >
            <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
            Actualizar
          </button>
          <button
            onClick={exportData}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 flex items-center gap-2"
          >
            <Download size={16} />
            Exportar
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total de Visitas</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats?.total_visits || 0}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <Eye className="text-blue-600" size={24} />
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {stats?.unique_visits || 0} visitas únicas
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Hoy</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats?.today_visits || 0}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <Calendar className="text-green-600" size={24} />
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {stats?.today_unique || 0} únicas
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Esta Semana</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats?.this_week_visits || 0}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <TrendingUp className="text-purple-600" size={24} />
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {stats?.this_week_unique || 0} únicas
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Este Mes</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats?.this_month_visits || 0}</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-full">
              <BarChart3 className="text-orange-600" size={24} />
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {stats?.this_month_unique || 0} únicas
          </p>
        </div>
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Páginas más visitadas */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Globe size={20} />
            Páginas Más Visitadas
          </h2>
          <div className="space-y-3">
            {pageStats.length > 0 ? (
              pageStats.map((page, index) => (
                <div key={page.page_path} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                    <span className="text-sm text-gray-900">{page.page_path || '/'}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">{page.visits}</p>
                    <p className="text-xs text-gray-500">{page.unique_visits} únicas</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">No hay datos disponibles</p>
            )}
          </div>
        </div>

        {/* Dispositivos */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Smartphone size={20} />
            Dispositivos
          </h2>
          <div className="space-y-3">
            {deviceStats.length > 0 ? (
              deviceStats.map((device) => {
                const Icon = device.device_type === 'mobile' ? Smartphone : 
                            device.device_type === 'tablet' ? Tablet : Monitor
                return (
                  <div key={device.device_type} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                    <div className="flex items-center gap-3">
                      <Icon size={20} className="text-gray-600" />
                      <span className="text-sm text-gray-900 capitalize">{device.device_type}</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-900">{device.count}</span>
                  </div>
                )
              })
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">No hay datos disponibles</p>
            )}
          </div>
        </div>

        {/* Navegadores */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Globe size={20} />
            Navegadores
          </h2>
          <div className="space-y-3">
            {browserStats.length > 0 ? (
              browserStats.map((browser) => (
                <div key={browser.browser} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <span className="text-sm text-gray-900 capitalize">{browser.browser}</span>
                  <span className="text-sm font-semibold text-gray-900">{browser.count}</span>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">No hay datos disponibles</p>
            )}
          </div>
        </div>

        {/* Gráfico de visitas diarias */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <BarChart3 size={20} />
            Visitas por Día
          </h2>
          <div className="space-y-2">
            {dailyStats.length > 0 ? (
              dailyStats.map((day) => {
                const maxVisits = Math.max(...dailyStats.map(d => d.visits), 1)
                const barWidth = (day.visits / maxVisits) * 100
                return (
                  <div key={day.date} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">{new Date(day.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}</span>
                      <span className="text-gray-900 font-medium">{day.visits} ({day.unique_visits} únicas)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                  </div>
                )
              })
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">No hay datos disponibles</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
