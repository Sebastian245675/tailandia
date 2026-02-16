import { useState, useEffect } from 'react'
import {
  Mail,
  Phone,
  Filter,
  Search,
  Plus,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  ArrowUpDown,
  X,
  FileText
} from 'lucide-react'
import { supabase } from '@/lib/supabaseClient'
import { useToast } from '@/components/Toast'
import { useLanguage } from '@/context/LanguageContext'

interface Lead {
  id: string
  name: string
  email: string
  phone?: string
  message: string
  source: string
  status: string
  priority: string
  notes?: string
  created_at: string
  last_activity?: string
  tags?: string[]
}

interface NewLead {
  name: string
  email: string
  phone: string
  message: string
  status: string
  priority: string
}

export default function Leads() {
  const { t } = useLanguage()
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [saving, setSaving] = useState(false)
  const [newLead, setNewLead] = useState<NewLead>({
    name: '',
    email: '',
    phone: '',
    message: '',
    status: 'new',
    priority: 'medium'
  })

  const toast = useToast()

  const tabs = [
    { id: 'contacts', label: t('contacts'), active: true },
  ]

  useEffect(() => {
    fetchLeads()
  }, [])

  const fetchLeads = async () => {
    try {
      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      const processedData = (data || []).map(lead => ({
        ...lead,
        last_activity: t('recently_active'),
        tags: ['info']
      }))

      setLeads(processedData)
    } catch (error) {
      console.error('Error fetching leads:', error)
      toast.error(t('error_loading'))
    } finally {
      setLoading(false)
    }
  }

  const handleAddLead = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newLead.name || !newLead.email) {
      toast.error(t('name_email_required'))
      return
    }

    setSaving(true)
    try {
      const { data, error } = await supabase
        .from('leads')
        .insert([{
          ...newLead,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          source: 'manual'
        }])
        .select()

      if (error) {
        console.error('Error adding lead:', error)
        throw error
      }

      if (data) {
        setLeads([{ ...data[0], last_activity: t('just_created'), tags: ['info'] }, ...leads])
        toast.success(t('contact_added_success'))
        setShowAddModal(false)
        setNewLead({ name: '', email: '', phone: '', message: '', status: 'new', priority: 'medium' })
      }
    } catch (error: any) {
      console.error('Catch block error adding lead:', error)
      toast.error(`Error: ${error.message || 'Check database columns'}`)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Top Header Navigation */}
      <div className="flex items-center justify-between border-b border-gray-100 px-4 md:px-8 py-2 overflow-x-auto">
        <div className="flex items-center gap-6">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`text-sm font-medium whitespace-nowrap py-2 relative ${tab.active ? 'text-[#2e86de]' : 'text-gray-500 hover:text-gray-900'
                }`}
            >
              {tab.label}
              {tab.active && <div className="absolute bottom-[-9px] left-0 w-full h-0.5 bg-[#2e86de]"></div>}
            </button>
          ))}
        </div>
      </div>

      {/* ...existing code... */}

      {/* Title Area */}
      <div className="px-4 md:px-8 py-4 md:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2 md:gap-4 flex-wrap">
          <h1 className="text-xl md:text-2xl font-bold text-gray-800">{t('contacts')}</h1>
          <div className="bg-[#ebf5ff] text-[#2e86de] text-[11px] font-bold px-3 py-1 rounded-full">
            {leads.length} {t('contacts')}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-[#2e86de] text-white px-3 md:px-5 py-2 rounded-lg text-xs md:text-sm font-bold hover:bg-[#2573c1] transition-all shadow-lg shadow-blue-500/20"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">{t('add_contact')}</span>
          </button>
        </div>
      </div>

      {/* Secondary Tabs */}
      <div className="px-8 border-b border-gray-100 flex items-center gap-6">
        <button className="text-sm font-bold text-[#2e86de] py-3 border-b-2 border-[#2e86de] flex items-center gap-2">
          <SlidersHorizontal size={14} />
          {t('all')}
        </button>
      </div>

      {/* Filter Bar */}
      <div className="px-4 md:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gray-50/30">
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 text-gray-600 text-sm font-medium px-3 py-2 border border-transparent hover:border-gray-200 hover:bg-white rounded-lg transition-all">
            <Filter size={14} />
            {t('advanced_filters')}
          </button>
          <button className="flex items-center gap-2 text-gray-600 text-sm font-medium px-3 py-2 border border-transparent hover:border-gray-200 hover:bg-white rounded-lg transition-all">
            <ArrowUpDown size={14} />
            {t('sort')}
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative w-64 md:w-80">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder={t('search_contacts')}
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-100 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto px-2 md:px-0">
        <table className="w-full border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-white border-b border-gray-100">
              <th className="w-8 md:w-12 px-2 md:px-8 py-3 md:py-4 text-left">
                <div className="w-4 h-4 border border-gray-300 rounded cursor-pointer"></div>
              </th>
              <th className="px-2 md:px-4 py-3 md:py-4 text-left text-[10px] md:text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center gap-1 md:gap-2 cursor-pointer hover:text-gray-800">
                  {t('contact_name')} <ArrowUpDown size={12} />
                </div>
              </th>
              <th className="px-4 py-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center gap-2 cursor-pointer hover:text-gray-800">
                  {t('phone')} <ArrowUpDown size={12} />
                </div>
              </th>
              <th className="px-4 py-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center gap-2 cursor-pointer hover:text-gray-800">
                  {t('email')} <ArrowUpDown size={12} />
                </div>
              </th>
              <th className="px-4 py-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center gap-2 cursor-pointer hover:text-gray-800">
                  {t('primary_notes')} <ArrowUpDown size={12} />
                </div>
              </th>
              <th className="px-4 py-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center gap-2 cursor-pointer hover:text-gray-800">
                  {t('created')} (-05) <ArrowUpDown size={12} />
                </div>
              </th>
              <th className="px-4 py-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center gap-2 cursor-pointer hover:text-gray-800">
                  {t('last_activity')}... <ArrowUpDown size={12} />
                </div>
              </th>
              <th className="px-4 py-4 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                {t('tags')}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading ? (
              <tr>
                <td colSpan={8} className="px-8 py-20 text-center text-gray-400 italic">{t('loading_contacts')}</td>
              </tr>
            ) : leads.filter(l => l.name.toLowerCase().includes(searchTerm.toLowerCase()) || l.email.toLowerCase().includes(searchTerm.toLowerCase())).map((lead, i) => {
              const initial = lead.name.charAt(0).toUpperCase()
              const colors = ['bg-orange-100 text-orange-600', 'bg-blue-100 text-blue-600', 'bg-purple-100 text-purple-600', 'bg-green-100 text-green-600']
              const colorClass = colors[i % colors.length]

              return (
                <tr key={lead.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-8 py-4">
                    <div className="w-4 h-4 border border-gray-300 rounded cursor-pointer group-hover:border-blue-400"></div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${colorClass}`}>
                        {initial}
                      </div>
                      <span className="text-sm font-bold text-gray-700 tracking-tight">{lead.name.toUpperCase()}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    {lead.phone && (
                      <div className="flex items-center gap-2 text-gray-600 text-[13px]">
                        <Phone size={14} className="text-gray-400" />
                        {lead.phone}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2 text-gray-600 text-[13px]">
                      {lead.email && <Mail size={14} className="text-gray-400" />}
                      <span className="truncate max-w-[150px]">{lead.email}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-[13px] text-gray-500">
                    <div className="flex items-center gap-2">
                      <FileText size={14} className="text-gray-300" />
                      <span className="truncate max-w-[150px]">{lead.message}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="text-[13px] text-gray-600 font-medium">
                      {new Date(lead.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                    <div className="text-[11px] text-gray-400 uppercase font-bold">
                      {new Date(lead.created_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2 text-gray-600 text-[13px]">
                      <MessageSquare size={14} className="text-gray-400" />
                      {lead.last_activity}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-1">
                      {lead.tags?.map(tag => (
                        <span key={tag} className="bg-gray-100 text-gray-500 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="px-8 py-4 flex items-center justify-between border-t border-gray-100 bg-white sticky bottom-0">
        <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">
          {t('page_of').replace('{current}', '1').replace('{total}', String(Math.ceil(leads.length / 20) || 1))}
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <select className="text-xs font-bold text-gray-600 border border-gray-200 rounded px-2 py-1 focus:outline-none">
              <option>20</option>
              <option>50</option>
              <option>100</option>
            </select>
          </div>

          <div className="flex items-center gap-1">
            <button className="p-1 px-3 text-sm font-bold text-gray-400 hover:text-gray-800 flex items-center gap-1">
              <ChevronLeft size={16} /> {t('prev')}
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded border border-blue-500 text-blue-500 font-bold text-xs bg-blue-50 shadow-sm">
              1
            </button>
            <button className="p-1 px-3 text-sm font-bold text-gray-400 hover:text-gray-800 flex items-center gap-1">
              {t('next')} <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Add Contact Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />

            <div className="relative bg-white rounded-2xl shadow-2xl max-w-xl w-full p-8 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 tracking-tight">{t('add_new_contact')}</h2>
                  <p className="text-sm text-gray-500 mt-1">{t('fill_contact_info')}</p>
                </div>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleAddLead} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                      {t('full_name')} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={newLead.name}
                      onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-500/20 focus:bg-white outline-none transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                      {t('email_address')} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={newLead.email}
                      onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-500/20 focus:bg-white outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                      {t('phone_number')}
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                      <input
                        type="tel"
                        value={newLead.phone}
                        onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-100 rounded-xl pl-12 pr-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-500/20 focus:bg-white outline-none transition-all"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                      {t('priority')}
                    </label>
                    <select
                      value={newLead.priority}
                      onChange={(e) => setNewLead({ ...newLead, priority: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-500/20 focus:bg-white outline-none transition-all"
                    >
                      <option value="low">{t('low')}</option>
                      <option value="medium">{t('medium')}</option>
                      <option value="high">{t('high')}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                    {t('primary_message')}
                  </label>
                  <textarea
                    value={newLead.message}
                    onChange={(e) => setNewLead({ ...newLead, message: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-500/20 focus:bg-white outline-none transition-all min-h-[100px]"
                    placeholder={t('details_placeholder')}
                  />
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-6 py-3 bg-gray-50 text-gray-600 rounded-xl font-bold text-sm hover:bg-gray-100 transition-all"
                    disabled={saving}
                  >
                    {t('cancel')}
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3 bg-[#2e86de] text-white rounded-xl font-bold text-sm shadow-xl shadow-blue-500/20 hover:bg-[#2573c1] transition-all flex items-center gap-2 disabled:opacity-50"
                    disabled={saving}
                  >
                    {saving ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        {t('saving')}
                      </>
                    ) : (
                      <>
                        <Plus size={18} />
                        {t('save_contact')}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <toast.ToastContainer />
    </div>
  )
}
