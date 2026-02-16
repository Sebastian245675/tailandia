import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { supabase } from '@/lib/supabaseClient'

type Currency = 'USD' | 'EUR' | 'COP' | 'MXN'

interface CurrencyConfig {
  code: Currency
  symbol: string
  name: string
}

const currencies: Record<Currency, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', name: 'Dólar' },
  EUR: { code: 'EUR', symbol: '€', name: 'Euro' },
  COP: { code: 'COP', symbol: '$', name: 'Peso Colombiano' },
  MXN: { code: 'MXN', symbol: '$', name: 'Peso Mexicano' }
}

interface CurrencyContextType {
  currency: Currency
  currencyConfig: CurrencyConfig
  formatCurrency: (value: number) => string
  setCurrency: (currency: Currency) => void
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined)

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>('USD')

  useEffect(() => {
    loadCurrency()
  }, [])

  const loadCurrency = async () => {
    try {
      const { data } = await supabase
        .from('settings')
        .select('currency')
        .single()
      
      if (data?.currency) {
        setCurrencyState(data.currency as Currency)
      }
    } catch (error) {
      console.error('Error loading currency:', error)
    }
  }

  const setCurrency = (newCurrency: Currency) => {
    setCurrencyState(newCurrency)
  }

  const formatCurrency = (value: number): string => {
    const config = currencies[currency]
    const formatted = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value)
    
    if (currency === 'EUR') {
      return `${formatted}${config.symbol}`
    }
    return `${config.symbol}${formatted}`
  }

  const currencyConfig = currencies[currency]

  return (
    <CurrencyContext.Provider value={{ currency, currencyConfig, formatCurrency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  const context = useContext(CurrencyContext)
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider')
  }
  return context
}
