'use client'
import { useEffect, useState, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'next/navigation'
import { useTranslation } from 'react-i18next'
import Image from 'next/image'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Search, Send, Phone, Video, MoreVertical, ArrowLeft, MessageCircle, Smile, Paperclip } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Loader from '@/components/ui/Loader'
import { fetchMe } from '@/redux/authSlice'
import { formatDistanceToNow } from 'date-fns'

// Demo conversations data
const DEMO_CONVERSATIONS = [
  { _id: '1', name: 'Rahim Ahmed', username: 'rahimahmed', avatar: 'https://i.pravatar.cc/64?img=1', isOnline: true, lastMsg: 'Hey! Is the product still available?', time: '2m', unread: 2 },
  { _id: '2', name: 'Nadia Islam', username: 'nadiaislam', avatar: 'https://i.pravatar.cc/64?img=2', isOnline: false, lastMsg: 'Thank you for the fast delivery!', time: '1h', unread: 0 },
  { _id: '3', name: 'Karim Hossain', username: 'karimhossain', avatar: 'https://i.pravatar.cc/64?img=3', isOnline: true, lastMsg: 'Can we negotiate the price?', time: '3h', unread: 1 },
  { _id: '4', name: 'Sara Khan', username: 'sarakhan', avatar: 'https://i.pravatar.cc/64?img=4', isOnline: false, lastMsg: 'What are the specs of the laptop?', time: '1d', unread: 0 },
]

const DEMO_MESSAGES = {
  '1': [
    { _id: 'm1', senderId: '1', text: 'Hello! I saw your listing.', time: '10:30 AM' },
    { _id: 'm2', senderId: 'me', text: 'Hi! Yes, how can I help?', time: '10:31 AM' },
    { _id: 'm3', senderId: '1', text: 'Is the product still available?', time: '10:32 AM' },
    { _id: 'm4', senderId: 'me', text: 'Yes, it is! Are you interested?', time: '10:33 AM' },
    { _id: 'm5', senderId: '1', text: 'Hey! Is the product still available?', time: '2m ago' },
  ],
  '2': [
    { _id: 'm1', senderId: 'me', text: 'Your order has been shipped!', time: 'Yesterday' },
    { _id: 'm2', senderId: '2', text: 'Thank you for the fast delivery!', time: '1h ago' },
  ],
}

export default function MessagesPage() {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { user } = useSelector(state => state.auth)
  const [activeConv, setActiveConv] = useState(null)
  const [messages, setMessages] = useState([])
  const [newMsg, setNewMsg] = useState('')
  const [search, setSearch] = useState('')
  const [showConvList, setShowConvList] = useState(true)
  const messagesEndRef = useRef(null)

  useEffect(() => { dispatch(fetchMe()) }, [dispatch])

  useEffect(() => {
    if (messagesEndRef.current) messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const openConversation = (conv) => {
    setActiveConv(conv)
    setMessages(DEMO_MESSAGES[conv._id] || [])
    setShowConvList(false)
  }

  const sendMessage = (e) => {
    e.preventDefault()
    if (!newMsg.trim()) return
    const msg = { _id: Date.now().toString(), senderId: 'me', text: newMsg, time: 'Just now' }
    setMessages(prev => [...prev, msg])
    setNewMsg('')
  }

  const filtered = DEMO_CONVERSATIONS.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.username.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-surface-secondary dark:bg-slate-950">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 pt-20 pb-4 h-screen flex flex-col">
        <div className="flex flex-1 min-h-0 gap-0 card overflow-hidden">

          {/* Conversation List */}
          <div className={`w-full md:w-80 flex-shrink-0 flex flex-col border-r border-slate-100 dark:border-slate-800 ${!showConvList && activeConv ? 'hidden md:flex' : 'flex'}`}>
            <div className="p-4 border-b border-slate-100 dark:border-slate-800">
              <h2 className="font-black text-lg text-slate-800 dark:text-white mb-3">{t('messages')}</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type="text" value={search} onChange={e => setSearch(e.target.value)}
                  placeholder={t('searchConversations')} className="input-field pl-10 h-10 text-sm" />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-6">
                  <MessageCircle className="w-12 h-12 text-slate-300 mb-3" />
                  <p className="text-sm text-slate-500">{t('noConversations')}</p>
                </div>
              ) : filtered.map(conv => (
                <button key={conv._id} onClick={() => openConversation(conv)}
                  className={`w-full flex items-center gap-3 p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left ${
                    activeConv?._id === conv._id ? 'bg-brand-50 dark:bg-brand-950/30' : ''
                  }`}>
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 rounded-full overflow-hidden">
                      <Image src={conv.avatar} alt={conv.name} width={48} height={48} className="object-cover w-full h-full" />
                    </div>
                    {conv.isOnline && <div className="absolute bottom-0.5 right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-slate-900" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="font-semibold text-sm text-slate-800 dark:text-white truncate">{conv.name}</span>
                      <span className="text-[11px] text-slate-400 flex-shrink-0 ml-1">{conv.time}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-slate-500 truncate">{conv.lastMsg}</p>
                      {conv.unread > 0 && <span className="badge ml-1 flex-shrink-0">{conv.unread}</span>}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className={`flex-1 flex flex-col min-w-0 ${showConvList && !activeConv ? 'hidden md:flex' : 'flex'}`}>
            {!activeConv ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                <div className="w-20 h-20 rounded-3xl bg-brand-50 dark:bg-brand-950/30 flex items-center justify-center mb-4">
                  <MessageCircle className="w-10 h-10 text-brand-500" />
                </div>
                <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-2">Your Messages</h3>
                <p className="text-sm text-slate-500 max-w-xs">{t('startConversation')}</p>
              </div>
            ) : (
              <>
                {/* Chat Header */}
                <div className="flex items-center gap-3 p-4 border-b border-slate-100 dark:border-slate-800">
                  <button onClick={() => { setShowConvList(true); setActiveConv(null) }}
                    className="md:hidden p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                    <ArrowLeft className="w-5 h-5 text-slate-500" />
                  </button>
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full overflow-hidden">
                      <Image src={activeConv.avatar} alt={activeConv.name} width={40} height={40} className="object-cover w-full h-full" />
                    </div>
                    {activeConv.isOnline && <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-slate-900" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-slate-800 dark:text-white">{activeConv.name}</p>
                    <p className={`text-xs ${activeConv.isOnline ? 'text-green-500' : 'text-slate-400'}`}>
                      {activeConv.isOnline ? t('online') : t('offline')}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500">
                      <Phone className="w-5 h-5" />
                    </button>
                    <button className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500">
                      <Video className="w-5 h-5" />
                    </button>
                    <button className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {messages.map(msg => (
                    <div key={msg._id} className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}>
                      {msg.senderId !== 'me' && (
                        <div className="w-8 h-8 rounded-full overflow-hidden mr-2 flex-shrink-0 self-end">
                          <Image src={activeConv.avatar} alt="" width={32} height={32} className="object-cover w-full h-full" />
                        </div>
                      )}
                      <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-sm ${
                        msg.senderId === 'me'
                          ? 'bg-brand-600 text-white rounded-br-sm'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-sm'
                      }`}>
                        <p>{msg.text}</p>
                        <p className={`text-[10px] mt-1 ${msg.senderId === 'me' ? 'text-white/60' : 'text-slate-400'}`}>{msg.time}</p>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input */}
                <form onSubmit={sendMessage} className="p-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <button type="button" className="p-2.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                      <Paperclip className="w-5 h-5" />
                    </button>
                    <input type="text" value={newMsg} onChange={e => setNewMsg(e.target.value)}
                      placeholder={t('typeMessage')}
                      className="flex-1 bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/30 border border-transparent focus:border-brand-500/30 transition-all" />
                    <button type="button" className="p-2.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                      <Smile className="w-5 h-5" />
                    </button>
                    <button type="submit" disabled={!newMsg.trim()}
                      className="p-2.5 rounded-xl bg-brand-600 text-white hover:bg-brand-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-brand">
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}