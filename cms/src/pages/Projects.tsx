import { useState, useEffect } from 'react'
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  X,
  DollarSign,
  Image as ImageIcon,
  Video,
  Home
} from 'lucide-react'
import { supabase } from '@/lib/supabaseClient'
import { useToast } from '@/components/Toast'
import { useLanguage } from '@/context/LanguageContext'
import { useCurrency } from '@/context/CurrencyContext'

interface Project {
  id: string
  name: string
  description?: string | null
  value: number
  status: 'open' | 'won' | 'lost' | 'abandoned'
  photos?: string[] | null
  videos?: string[] | null
  created_at: string
}

export default function Projects() {
  const toast = useToast()
  const { t } = useLanguage()
  const { formatCurrency } = useCurrency()
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [saving, setSaving] = useState(false)
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [activeTab, setActiveTab] = useState('projects')

  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    value: '',
    status: 'open',
    photos: [] as string[],
    videos: [] as string[]
  })

  const tabs = [
    { id: 'projects', label: t('projects'), active: true }
  ]

  const statusColors = {
    open: 'bg-blue-100 text-blue-700',
    won: 'bg-green-100 text-green-700',
    lost: 'bg-red-100 text-red-700',
    abandoned: 'bg-gray-100 text-gray-700'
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
        .order('created_at', { ascending: false })

      if (error) throw error
      setProjects(data || [])
    } catch (error) {
      console.error('Error fetching projects:', error)
      toast.error(t('error_loading_projects'))
    } finally {
      setLoading(false)
    }
  }

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newProject.name) {
      toast.error('El nombre del inmueble es requerido')
      return
    }

    setSaving(true)
    try {
      const { data, error } = await supabase
        .from('projects')
        .insert([{
          name: newProject.name,
          description: newProject.description,
          value: parseFloat(newProject.value) || 0,
          status: newProject.status,
          photos: newProject.photos.length > 0 ? newProject.photos : null,
          videos: newProject.videos.length > 0 ? newProject.videos : null,
          created_at: new Date().toISOString()
        }])
        .select()

      if (error) throw error

      if (data) {
        setProjects([data[0], ...projects])
        toast.success('Inmueble creado exitosamente')
        setShowAddModal(false)
        setNewProject({
          name: '',
          description: '',
          value: '',
          status: 'open',
          photos: [],
          videos: []
        })
      }
    } catch (error: any) {
      console.error('Error adding project:', error)
      toast.error(`Error: ${error.message}`)
    } finally {
      setSaving(false)
    }
  }

  const updateProjectStatus = async (id: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('projects')
        .update({ status: newStatus })
        .eq('id', id)

      if (error) throw error

      setProjects(projects.map(p => p.id === id ? { ...p, status: newStatus as any } : p))
      toast.success('Status updated')
    } catch (error) {
      toast.error('Error updating status')
    }
  }

  const deleteProject = async (id: string) => {
    if (!confirm(t('confirm_delete_project'))) return

    try {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', id)

      if (error) throw error

      setProjects(projects.filter(p => p.id !== id))
      toast.success(t('project_deleted'))
    } catch (error) {
      toast.error(t('error_deleting_project'))
    }
  }

  const filteredProjects = projects.filter(project => {
    const matchesSearch = (project.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (project.description || '').toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || project.status === filterStatus
    return matchesSearch && matchesStatus
  })

  return (
    <div className="min-h-screen bg-white">
      {/* Top Header Navigation */}
      <div className="flex items-center justify-between border-b border-gray-100 px-4 md:px-8 py-2 overflow-x-auto">
        <div className="flex items-center gap-6">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`text-xs md:text-sm font-medium whitespace-nowrap py-2 relative ${activeTab === tab.id ? 'text-[#2e86de]' : 'text-gray-500 hover:text-gray-900'
                }`}
            >
              {tab.label}
              {activeTab === tab.id && <div className="absolute bottom-[-9px] left-0 w-full h-0.5 bg-[#2e86de]"></div>}
            </button>
          ))}
        </div>
      </div>

      {/* Title Area */}
      <div className="px-4 md:px-8 py-4 md:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2 md:gap-4 flex-wrap">
          <h1 className="text-xl md:text-2xl font-bold text-gray-800">Inmuebles</h1>
          <div className="bg-[#ebf5ff] text-[#2e86de] text-[11px] font-bold px-3 py-1 rounded-full">
            {filteredProjects.length} propiedades
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-[#2e86de] text-white px-3 md:px-5 py-2 rounded-lg text-xs md:text-sm font-bold hover:bg-[#2573c1] transition-all shadow-lg shadow-blue-500/20"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">Nuevo Inmueble</span>
          </button>
          <button className="p-2 text-gray-400 hover:text-gray-600">
            <MoreVertical size={18} />
          </button>
        </div>
      </div>

      {/* Content based on active tab */}
      {activeTab === 'projects' && (
        <>
          {/* Filter Tabs */}
          <div className="px-4 md:px-8 border-b border-gray-100 flex items-center gap-3 md:gap-6 overflow-x-auto">
            <button
              onClick={() => setFilterStatus('all')}
              className={`text-xs md:text-sm font-bold py-3 whitespace-nowrap ${filterStatus === 'all' ? 'text-[#2e86de] border-b-2 border-[#2e86de]' : 'text-gray-500 hover:text-gray-800'}`}
            >
              Todos
            </button>
            <button
              onClick={() => setFilterStatus('open')}
              className={`text-xs md:text-sm font-bold py-3 whitespace-nowrap ${filterStatus === 'open' ? 'text-[#2e86de] border-b-2 border-[#2e86de]' : 'text-gray-500 hover:text-gray-800'}`}
            >
              Disponibles
            </button>
          </div>

          {/* Filter Row */}
          <div className="px-4 md:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gray-50/20">
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 text-gray-600 text-xs md:text-sm font-medium px-3 py-2 hover:bg-white rounded-lg transition-all">
                <Filter size={14} />
                <span className="hidden sm:inline">{t('advanced_filters')}</span>
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative w-full md:w-64 lg:w-80">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar inmuebles..."
                  className="w-full pl-10 pr-4 py-2 text-xs md:text-sm border border-gray-100 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Properties Grid */}
          <div className="px-4 md:px-8 py-6">
            {loading ? (
              <div className="text-center py-20 text-gray-400 italic">Cargando inmuebles...</div>
            ) : filteredProjects.length === 0 ? (
              <div className="text-center py-20">
                <div className="flex flex-col items-center gap-4">
                  <Home size={48} className="text-gray-300" />
                  <div>
                    <h3 className="text-lg font-bold text-gray-700">No hay inmuebles</h3>
                    <p className="text-sm text-gray-500 mt-1">Crea tu primer inmueble para empezar</p>
                  </div>
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="flex items-center gap-2 bg-[#2e86de] text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-[#2573c1] transition-all"
                  >
                    <Plus size={18} />
                    Nuevo Inmueble
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                  <div key={project.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                    {/* Image placeholder */}
                    <div className="w-full h-48 bg-gray-100 flex items-center justify-center">
                      {project.photos && project.photos.length > 0 ? (
                        <img src={project.photos[0]} alt={project.name} className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon size={48} className="text-gray-300" />
                      )}
                    </div>
                    
                    <div className="p-4">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{project.name}</h3>
                      {project.description && (
                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{project.description}</p>
                      )}
                      
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-1 text-lg font-bold text-gray-900">
                          <DollarSign size={18} className="text-green-600" />
                          {formatCurrency(project.value)}
                        </div>
                        <select
                          value={project.status}
                          onChange={(e) => updateProjectStatus(project.id, e.target.value)}
                          className={`text-xs font-bold px-2 py-1 rounded ${statusColors[project.status]} border-0 cursor-pointer`}
                        >
                          <option value="open">Disponible</option>
                          <option value="won">Vendido</option>
                          <option value="lost">No disponible</option>
                        </select>
                      </div>

                      <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                        {project.photos && project.photos.length > 0 && (
                          <div className="flex items-center gap-1">
                            <ImageIcon size={14} />
                            <span>{project.photos.length} fotos</span>
                          </div>
                        )}
                        {project.videos && project.videos.length > 0 && (
                          <div className="flex items-center gap-1">
                            <Video size={14} />
                            <span>{project.videos.length} videos</span>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => deleteProject(project.id)}
                          className="flex-1 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg text-sm font-medium transition-colors"
                        >
                          Eliminar
                        </button>
                        <button
                          className="flex-1 px-3 py-2 bg-[#2e86de] text-white rounded-lg text-sm font-medium hover:bg-[#2573c1] transition-colors"
                        >
                          Ver detalles
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {activeTab === 'pipeline' && (
        <div className="p-8 text-center">
          <div className="inline-flex flex-col items-center">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
              <Target size={32} className="text-blue-500" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Pipeline View</h2>
            <p className="text-gray-500 mb-6">Esta sección está en desarrollo</p>
            <button
              onClick={() => setActiveTab('projects')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
            >
              Volver a Proyectos
            </button>
          </div>
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="p-8 text-center">
          <div className="inline-flex flex-col items-center">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
              <Briefcase size={32} className="text-blue-500" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Reports</h2>
            <p className="text-gray-500 mb-6">Esta sección está en desarrollo</p>
            <button
              onClick={() => setActiveTab('projects')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
            >
              Volver a Proyectos
            </button>
          </div>
        </div>
      )}

      {/* Add Project Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-2 md:p-4">
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />

            <div className="relative bg-white rounded-xl md:rounded-2xl shadow-2xl max-w-2xl w-full p-4 md:p-8 animate-in fade-in zoom-in-95 duration-200 max-h-[95vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4 md:mb-8">
                <div>
                  <h2 className="text-lg md:text-2xl font-bold text-gray-900 tracking-tight">Nuevo Inmueble</h2>
                  <p className="text-sm text-gray-500 mt-1">Completa los detalles para agregar un nuevo inmueble</p>
                </div>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleAddProject} className="space-y-6">
                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                    Nombre del Inmueble <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={newProject.name}
                    onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-500/20 focus:bg-white outline-none transition-all"
                    required
                    placeholder="Ej: Apartamento en el centro"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                    Descripción
                  </label>
                  <textarea
                    value={newProject.description}
                    onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-500/20 focus:bg-white outline-none transition-all min-h-[100px]"
                    placeholder="Describe las características del inmueble..."
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                    Precio
                  </label>
                  <input
                    type="number"
                    value={newProject.value}
                    onChange={(e) => setNewProject({ ...newProject, value: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-500/20 focus:bg-white outline-none transition-all"
                    placeholder="0"
                    min="0"
                    step="100"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                    Estado
                  </label>
                  <select
                    value={newProject.status}
                    onChange={(e) => setNewProject({ ...newProject, status: e.target.value as any })}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                  >
                    <option value="open">Disponible</option>
                    <option value="won">Vendido</option>
                    <option value="lost">No disponible</option>
                  </select>
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-6 py-3 bg-gray-50 text-gray-600 rounded-xl font-bold text-sm hover:bg-gray-100 transition-all"
                    disabled={saving}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3 bg-[#2e86de] text-white rounded-xl font-bold text-sm shadow-xl shadow-blue-500/20 hover:bg-[#2573c1] transition-all flex items-center gap-2 disabled:opacity-50"
                    disabled={saving}
                  >
                    {saving ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Creando...
                      </>
                    ) : (
                      <>
                        <Plus size={18} />
                        Crear Inmueble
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
