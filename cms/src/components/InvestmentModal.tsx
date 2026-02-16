import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { Investment } from '@/types'

interface InvestmentModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (investment: Partial<Investment>) => Promise<void>
  investment?: Investment | null
}

export default function InvestmentModal({ isOpen, onClose, onSave, investment }: InvestmentModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    amount: '',
    return_rate: '',
    duration: '',
    risk_level: 'medium' as 'low' | 'medium' | 'high',
    min_investment: '',
    status: 'open' as 'open' | 'closed',
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (investment) {
      setFormData({
        title: investment.title || '',
        description: investment.description || '',
        image: investment.image || '',
        amount: investment.amount?.toString() || '',
        return_rate: investment.returnRate?.toString() || '',
        duration: investment.duration || '',
        risk_level: investment.riskLevel || 'medium',
        min_investment: investment.minInvestment?.toString() || '',
        status: investment.status || 'open',
      })
    } else {
      setFormData({
        title: '',
        description: '',
        image: '',
        amount: '',
        return_rate: '',
        duration: '',
        risk_level: 'medium',
        min_investment: '',
        status: 'open',
      })
    }
  }, [investment])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validaciones
    if (!formData.title.trim()) {
      alert('El título es requerido')
      return
    }
    
    if (!formData.description.trim()) {
      alert('La descripción es requerida')
      return
    }
    
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      alert('El monto debe ser mayor a 0')
      return
    }
    
    if (!formData.min_investment || parseFloat(formData.min_investment) <= 0) {
      alert('La inversión mínima debe ser mayor a 0')
      return
    }
    
    if (!formData.return_rate || parseFloat(formData.return_rate) <= 0) {
      alert('El retorno anual debe ser mayor a 0')
      return
    }

    setSaving(true)

    try {
      await onSave({
        ...formData,
        amount: parseFloat(formData.amount) || 0,
        returnRate: parseFloat(formData.return_rate) || 0,
        riskLevel: formData.risk_level,
        minInvestment: parseFloat(formData.min_investment) || 0,
      })
      onClose()
    } catch (error) {
      console.error('Error saving investment:', error)
    } finally {
      setSaving(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">
            {investment ? 'Editar Inversión' : 'Nueva Inversión'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Título *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descripción *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Monto Total (€) *
              </label>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                min="0"
                step="1000"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Inversión Mínima (€) *
              </label>
              <input
                type="number"
                value={formData.min_investment}
                onChange={(e) => setFormData({ ...formData, min_investment: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                min="0"
                step="1000"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Retorno Anual (%) *
              </label>
              <input
                type="number"
                value={formData.return_rate}
                onChange={(e) => setFormData({ ...formData, return_rate: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                min="0"
                max="100"
                step="0.1"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Duración *
              </label>
              <input
                type="text"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="ej: 12 meses"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nivel de Riesgo *
              </label>
              <select
                value={formData.risk_level}
                onChange={(e) => setFormData({ ...formData, risk_level: e.target.value as any })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="low">Bajo</option>
                <option value="medium">Medio</option>
                <option value="high">Alto</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Estado *
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="open">Abierta</option>
                <option value="closed">Cerrada</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              URL de Imagen
            </label>
            <input
              type="url"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="https://ejemplo.com/imagen.jpg"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              disabled={saving}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50"
              disabled={saving}
            >
              {saving ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
