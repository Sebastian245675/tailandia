import { TrendingUp, TrendingDown, DollarSign, Activity } from 'lucide-react'

interface StatsCardProps {
  title: string
  value: string | number
  change?: number
  changeLabel?: string
  icon: 'trending-up' | 'trending-down' | 'dollar' | 'activity'
  color?: 'blue' | 'green' | 'purple' | 'amber'
}

export default function StatsCard({ 
  title, 
  value, 
  change, 
  changeLabel,
  icon,
  color = 'blue' 
}: StatsCardProps) {
  const icons = {
    'trending-up': TrendingUp,
    'trending-down': TrendingDown,
    'dollar': DollarSign,
    'activity': Activity
  }

  const colors = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
    amber: 'bg-amber-500'
  }

  const Icon = icons[icon]

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${colors[color]}`}>
          <Icon size={24} className="text-white" />
        </div>
        {change !== undefined && (
          <div className={`flex items-center gap-1 text-sm font-medium ${
            change >= 0 ? 'text-green-600' : 'text-red-600'
          }`}>
            {change >= 0 ? '+' : ''}{change}%
            {change >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          </div>
        )}
      </div>
      
      <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
      <p className="text-gray-600 text-sm">{title}</p>
      {changeLabel && (
        <p className="text-xs text-gray-500 mt-2">{changeLabel}</p>
      )}
    </div>
  )
}
