import { useState, FormEvent } from 'react'
import { useAuth } from '@/context/AuthContext'
import { LogIn } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

export default function Login() {
  const { t } = useLanguage()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await login(email, password)
    } catch (err) {
      setError(t('invalid_credentials'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 flex w-screen h-screen overflow-hidden">
      {/* Mitad imagen */}
      <div className="w-1/2 h-full bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80)' }} />
      {/* Mitad login */}
      <div className="w-1/2 h-full flex items-center justify-center">
        <div className="w-full max-w-md p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <LogIn size={32} className="text-gray-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">{t('welcome_back')}</h1>
            <p className="text-gray-600 mt-2">{t('login_subtitle')}</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                {t('username')}
              </label>
              <input
                id="email"
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input"
                placeholder="admin"
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                {t('password')}
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input"
                placeholder="••••••••"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
            >
              {loading ? t('loading') : t('login')}
            </button>
            <div className="text-center text-sm text-gray-600">
              <p className="mt-4">Credenciales de prueba:</p>
              <p className="font-mono text-xs mt-1">admin / 123</p>
            </div>
          </form>
          <div className="text-center text-sm text-gray-600 mt-6">
            <a href="/register" className="text-primary-600 hover:underline">{t('no_account')}</a>
          </div>
        </div>
      </div>
    </div>
  )
}
