import { useState } from 'react'
import { Plus, Trash2, Mail, Shield } from 'lucide-react'

export default function SubAccounts() {
  const [accounts, setAccounts] = useState<any[]>([])
  const [showForm, setShowForm] = useState(false)
  const [newAccount, setNewAccount] = useState({ name: '', email: '', role: 'user' })

  const handleAddAccount = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newAccount.name || !newAccount.email) {
      return
    }

    const accountData = {
      id: `account-${Date.now()}`,
      name: newAccount.name,
      email: newAccount.email,
      role: newAccount.role,
      created_at: new Date().toISOString()
    }

    setAccounts([...accounts, accountData])
    setNewAccount({ name: '', email: '', role: 'user' })
    setShowForm(false)
  }

  const handleDeleteAccount = (id: string) => {
    setAccounts(accounts.filter(acc => acc.id !== id))
  }

  const roleLabels: Record<string, string> = {
    admin: 'Administrador',
    user: 'Usuario',
    viewer: 'Visualizador'
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Sub-cuentas</h1>
        <p className="text-gray-600">Crea y administra las sub-cuentas de tu empresa</p>
      </div>

      {/* Create New Account Button */}
      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="mb-6 inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
        >
          <Plus size={18} />
          Nueva sub-cuenta
        </button>
      )}

      {/* New Account Form */}
      {showForm && (
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Crear nueva sub-cuenta</h2>
          <form onSubmit={handleAddAccount} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre de la cuenta
                </label>
                <input
                  type="text"
                  value={newAccount.name}
                  onChange={e => setNewAccount({ ...newAccount, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Nombre de la sub-cuenta"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={newAccount.email}
                  onChange={e => setNewAccount({ ...newAccount, email: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="correo@ejemplo.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rol
              </label>
              <select
                value={newAccount.role}
                onChange={e => setNewAccount({ ...newAccount, role: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="admin">Administrador</option>
                <option value="user">Usuario</option>
                <option value="viewer">Visualizador</option>
              </select>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
              >
                Crear sub-cuenta
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false)
                  setNewAccount({ name: '', email: '', role: 'user' })
                }}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Accounts List */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {accounts.length === 0 ? (
          <div className="p-12 text-center">
            <Shield size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 font-medium">No hay sub-cuentas creadas</p>
            <p className="text-gray-500 text-sm mt-1">Crea una nueva sub-cuenta para empezar</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {accounts.map(account => (
              <div key={account.id} className="p-6 flex items-start justify-between hover:bg-gray-50 transition-colors">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{account.name}</h3>
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <div className="flex items-center gap-1 text-gray-600">
                      <Mail size={16} />
                      {account.email}
                    </div>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      {roleLabels[account.role] || account.role}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Creada: {new Date(account.created_at).toLocaleDateString()}
                  </p>
                </div>
                <button
                  onClick={() => handleDeleteAccount(account.id)}
                  className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Eliminar"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
