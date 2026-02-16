import { useState, useEffect } from 'react'
import { Mail, Phone, Trash2, CheckCircle, Search, Filter, ChevronLeft, ChevronRight, MessageSquare, Clock, X, Eye, ChevronDown, ChevronUp } from 'lucide-react'
import { ContactMessage } from '@/types'
import { formatDate } from '@/lib/utils'
import { supabase } from '@/lib/supabaseClient'
import { useToast } from '@/components/Toast'
import { useLanguage } from '@/context/LanguageContext'

export default function Messages() {
  const { t } = useLanguage()
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'new' | 'read' | 'replied' | 'unread'>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [expandedMessages, setExpandedMessages] = useState<Set<string>>(new Set())
  const [viewingMessage, setViewingMessage] = useState<ContactMessage | null>(null)
  const messagesPerPage = 10
  const maxMessageLength = 200
  const toast = useToast()

  useEffect(() => {
    fetchMessages()
  }, [])

  const fetchMessages = async () => {
    try {
      const { data, error } = await supabase
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      const mappedData = (data || []).map(msg => ({
        ...msg,
        date: msg.created_at
      }))

      setMessages(mappedData)
    } catch (error) {
      console.error('Error fetching messages:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm(t('confirm_delete_message'))) return

    try {
      const { error } = await supabase
        .from('contact_messages')
        .delete()
        .eq('id', id)

      if (error) throw error

      setMessages(messages.filter(m => m.id !== id))
      toast.success(t('message_deleted_success'))
    } catch (error) {
      console.error('Error deleting message:', error)
      toast.error(t('error_deleting_message'))
    }
  }

  const handleMarkAsReplied = async (id: string) => {
    try {
      const { error } = await supabase
        .from('contact_messages')
        .update({ status: 'replied' })
        .eq('id', id)

      if (error) throw error

      setMessages(messages.map(m =>
        m.id === id ? { ...m, status: 'replied' as const } : m
      ))
      toast.success(t('message_marked_replied'))
    } catch (error) {
      console.error('Error updating message:', error)
      toast.error(t('error_updating_message'))
    }
  }

  const handleMarkAsRead = async (id: string) => {
    try {
      const { error } = await supabase
        .from('contact_messages')
        .update({ status: 'read' })
        .eq('id', id)

      if (error) throw error

      setMessages(messages.map(m =>
        m.id === id ? { ...m, status: 'read' as const } : m
      ))
      toast.success(t('message_marked_read'))
    } catch (error) {
      console.error('Error updating message:', error)
      toast.error(t('error_updating_message'))
    }
  }

  const getStatusStyle = (status: ContactMessage['status']) => {
    const styles = {
      new: 'bg-green-100 text-green-800',
      unread: 'bg-green-100 text-green-800',
      read: 'bg-blue-100 text-blue-800',
      replied: 'bg-gray-100 text-gray-800',
    }
    return styles[status as keyof typeof styles] || styles.new
  }

  const getStatusLabel = (status: ContactMessage['status']) => {
    const labels = {
      new: t('status_new'),
      unread: t('status_unread'),
      read: t('status_read'),
      replied: t('status_replied'),
    }
    return labels[status as keyof typeof labels] || t('status_new')
  }

  const toggleMessageExpansion = (messageId: string) => {
    setExpandedMessages(prev => {
      const newSet = new Set(prev)
      if (newSet.has(messageId)) {
        newSet.delete(messageId)
      } else {
        newSet.add(messageId)
      }
      return newSet
    })
  }

  const isMessageLong = (message: string) => {
    return message.length > maxMessageLength
  }

  const getTruncatedMessage = (message: string) => {
    if (message.length <= maxMessageLength) return message
    return message.substring(0, maxMessageLength) + '...'
  }

  const filteredMessages = messages.filter(msg => {
    let matchesFilter = false
    if (filter === 'all') {
      matchesFilter = true
    } else if (filter === 'unread') {
      matchesFilter = msg.status === 'new' // 'unread' maps to 'new' in the database
    } else {
      matchesFilter = msg.status === filter
    }
    
    const matchesSearch = !searchTerm ||
      msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.message.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const statusCounts = {
    all: messages.length,
    unread: messages.filter(m => m.status === 'new').length,
    read: messages.filter(m => m.status === 'read').length,
    replied: messages.filter(m => m.status === 'replied').length,
  }

  // Pagination
  const totalPages = Math.ceil(filteredMessages.length / messagesPerPage)
  const paginatedMessages = filteredMessages.slice(
    (currentPage - 1) * messagesPerPage,
    currentPage * messagesPerPage
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <toast.ToastContainer />

      {/* Header with Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center justify-between py-4">
            <h1 className="text-xl font-semibold text-gray-900">{t('messages')}</h1>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-6 -mb-px">
            <button
              onClick={() => setFilter('all')}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors ${filter === 'all'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
            >
              {t('all')} ({statusCounts.all})
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors ${filter === 'unread'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
            >
              {t('unread')} ({statusCounts.unread})
            </button>
            <button
              onClick={() => setFilter('replied')}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors ${filter === 'replied'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
            >
              {t('replied')} ({statusCounts.replied})
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-6">

        {/* Search Bar */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar mensajes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                />
              </div>
            </div>
            <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2">
              <Filter size={16} />
              {t('filters')}
            </button>
          </div>
        </div>

        {/* Messages List */}
        {loading ? (
          <div className="bg-white rounded-lg border border-gray-200 p-20 text-center">
            <div className="inline-block w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-500">{t('loading_messages')}</p>
          </div>
        ) : filteredMessages.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-20 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center">
                <MessageSquare size={32} className="text-blue-400" />
              </div>
            </div>
            <p className="text-gray-900 font-medium mb-1">{t('no_messages')}</p>
            <p className="text-sm text-gray-500">
              {searchTerm || filter !== 'all'
                ? t('try_changing_filters_messages')
                : t('contact_messages_will_appear')}
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {paginatedMessages.map((message) => (
                <div key={message.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    {/* Avatar */}
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-600 font-semibold text-lg">
                        {message.name.charAt(0).toUpperCase()}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-base font-semibold text-gray-900">{message.name}</h3>
                          <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                            <div className="flex items-center gap-1">
                              <Mail size={14} />
                              <span>{message.email}</span>
                            </div>
                            {message.phone && (
                              <>
                                <span>•</span>
                                <div className="flex items-center gap-1">
                                  <Phone size={14} />
                                  <span>{message.phone}</span>
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(message.status)}`}>
                            {getStatusLabel(message.status)}
                          </span>
                          <div className="flex items-center gap-1 text-sm text-gray-400">
                            <Clock size={14} />
                            <span>{formatDate(message.date)}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mb-4">
                        <p className="text-gray-700 text-sm leading-relaxed">
                          {expandedMessages.has(message.id) || !isMessageLong(message.message)
                            ? message.message
                            : getTruncatedMessage(message.message)}
                        </p>
                        {isMessageLong(message.message) && (
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() => toggleMessageExpansion(message.id)}
                              className="text-blue-600 hover:text-blue-700 text-xs font-medium flex items-center gap-1"
                            >
                              {expandedMessages.has(message.id) ? (
                                <>
                                  <ChevronUp size={14} />
                                  {t('view_less')}
                                </>
                              ) : (
                                <>
                                  <ChevronDown size={14} />
                                  {t('view_more')}
                                </>
                              )}
                            </button>
                            <span className="text-gray-400">•</span>
                            <button
                              onClick={() => setViewingMessage(message)}
                              className="text-blue-600 hover:text-blue-700 text-xs font-medium flex items-center gap-1"
                            >
                              <Eye size={14} />
                              {t('view_full_message')}
                            </button>
                          </div>
                        )}
                        {!isMessageLong(message.message) && (
                          <button
                            onClick={() => setViewingMessage(message)}
                            className="text-blue-600 hover:text-blue-700 text-xs font-medium flex items-center gap-1 mt-2"
                          >
                            <Eye size={14} />
                            {t('view_details')}
                          </button>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 pt-4 border-t border-gray-100">
                        {message.status !== 'read' && message.status !== 'replied' && (
                          <button
                            onClick={() => handleMarkAsRead(message.id)}
                            className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-md transition-colors text-xs font-medium flex items-center gap-1"
                          >
                            <CheckCircle size={14} />
                            {t('mark_as_read')}
                          </button>
                        )}
                        <button
                          onClick={() => handleMarkAsReplied(message.id)}
                          className="px-3 py-1.5 bg-green-50 hover:bg-green-100 text-green-700 rounded-md transition-colors text-xs font-medium flex items-center gap-1"
                          disabled={message.status === 'replied'}
                        >
                          <CheckCircle size={14} />
                          {message.status === 'replied' ? t('status_replied') : t('mark_as_replied')}
                        </button>
                        <button
                          onClick={() => handleDelete(message.id)}
                          className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 rounded-md transition-colors text-xs font-medium flex items-center gap-1 ml-auto"
                        >
                          <Trash2 size={14} />
                          {t('delete')}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="bg-white rounded-lg border border-gray-200 mt-6 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    {t('showing_messages')} {((currentPage - 1) * messagesPerPage) + 1} - {Math.min(currentPage * messagesPerPage, filteredMessages.length)} {t('of_messages')} {filteredMessages.length} {t('messages_word')}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-sm"
                    >
                      <ChevronLeft size={16} />
                      {t('previous')}
                    </button>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                        let page;
                        if (totalPages <= 5) {
                          page = i + 1;
                        } else if (currentPage <= 3) {
                          page = i + 1;
                        } else if (currentPage >= totalPages - 2) {
                          page = totalPages - 4 + i;
                        } else {
                          page = currentPage - 2 + i;
                        }
                        return (
                          <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`w-10 h-10 rounded-md text-sm font-medium ${currentPage === page
                                ? 'bg-blue-600 text-white'
                                : 'border border-gray-300 hover:bg-gray-50 text-gray-700'
                              }`}
                          >
                            {page}
                          </button>
                        );
                      })}
                    </div>
                    <button
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-sm"
                    >
                      {t('next_word')}
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Message Detail Modal */}
      {viewingMessage && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setViewingMessage(null)} />

            <div className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full p-6 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">{t('message_details')}</h2>
                <button
                  onClick={() => setViewingMessage(null)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6">
                {/* Header Info */}
                <div className="flex items-start gap-4 pb-4 border-b border-gray-200">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-semibold text-lg">
                      {viewingMessage.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{viewingMessage.name}</h3>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Mail size={14} />
                        <span>{viewingMessage.email}</span>
                      </div>
                      {viewingMessage.phone && (
                        <div className="flex items-center gap-2">
                          <Phone size={14} />
                          <span>{viewingMessage.phone}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <Clock size={14} />
                        <span>{formatDate(viewingMessage.date)}</span>
                      </div>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(viewingMessage.status)}`}>
                    {getStatusLabel(viewingMessage.status)}
                  </span>
                </div>

                {/* Message Content */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t('message_label')}</label>
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
                      {viewingMessage.message}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-4 border-t border-gray-200">
                  {viewingMessage.status !== 'read' && viewingMessage.status !== 'replied' && (
                    <button
                      onClick={() => {
                        handleMarkAsRead(viewingMessage.id)
                        setViewingMessage({ ...viewingMessage, status: 'read' })
                      }}
                      className="px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-md transition-colors text-sm font-medium flex items-center gap-2"
                    >
                      <CheckCircle size={16} />
                      {t('mark_as_read_messages')}
                    </button>
                  )}
                  <button
                    onClick={() => {
                      handleMarkAsReplied(viewingMessage.id)
                      setViewingMessage({ ...viewingMessage, status: 'replied' })
                    }}
                    className="px-4 py-2 bg-green-50 hover:bg-green-100 text-green-700 rounded-md transition-colors text-sm font-medium flex items-center gap-2"
                    disabled={viewingMessage.status === 'replied'}
                  >
                    <CheckCircle size={16} />
                    {viewingMessage.status === 'replied' ? t('status_replied') : t('mark_as_replied_messages')}
                  </button>
                  <button
                    onClick={() => {
                      handleDelete(viewingMessage.id)
                      setViewingMessage(null)
                    }}
                    className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-700 rounded-md transition-colors text-sm font-medium flex items-center gap-2 ml-auto"
                  >
                    <Trash2 size={16} />
                    {t('delete')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
