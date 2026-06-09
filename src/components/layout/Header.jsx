import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Menu, Search, Bell, Send, ChevronDown, Sun, Moon } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { toggleTheme } from '../../store/slices/themeSlice'
import { useClickOutside } from '../../hooks/useTransactionFilters'

export default function Header({ onMenuClick, onSendMoney }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector(s => s.auth)
  const { mode } = useSelector(s => s.theme)
  const unread = useSelector(s => s.notifications.items.filter(n => !n.read).length)
  const [search, setSearch] = useState('')
  const [showSearch, setShowSearch] = useState(false)
  const searchRef = useRef(null)
  useClickOutside(searchRef, () => setShowSearch(false))

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex items-center px-4 md:px-6 gap-4 sticky top-0 z-10">
      {/* Mobile menu */}
      <button onClick={onMenuClick} className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
        <Menu size={20} className="text-slate-600 dark:text-slate-400" />
      </button>

      {/* Search */}
      <div ref={searchRef} className="flex-1 max-w-md relative">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search transactions, cards..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onFocus={() => setShowSearch(true)}
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-all"
          />
        </div>
        {showSearch && search.length > 0 && (
          <div className="absolute top-full mt-2 left-0 right-0 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shadow-glass p-2 z-50">
            <p className="text-xs text-slate-400 px-3 py-1">Searching for "{search}"...</p>
            <button onClick={() => { navigate('/transactions'); setShowSearch(false) }} className="w-full text-left px-3 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg text-slate-700 dark:text-slate-300">
              View all matching transactions →
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* Quick transfer */}
        <button
          onClick={onSendMoney}
          className="hidden sm:flex items-center gap-2 btn-primary py-2 px-4 text-sm"
        >
          <Send size={14} />
          <span>Transfer</span>
        </button>

        {/* Theme toggle */}
        <button
          onClick={() => dispatch(toggleTheme())}
          className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          {mode === 'dark' ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-slate-600" />}
        </button>

        {/* Notifications */}
        <button
          onClick={() => navigate('/notifications')}
          className="relative p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <Bell size={18} className="text-slate-600 dark:text-slate-400" />
          {unread > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-500 rounded-full ring-2 ring-white dark:ring-slate-900" />
          )}
        </button>

        {/* Avatar */}
        <button
          onClick={() => navigate('/profile')}
          className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-brand-100 dark:bg-brand-950 flex items-center justify-center overflow-hidden">
            {user?.avatar ? (
              <img src={user.avatar} alt={user?.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-brand-600 font-bold text-xs">
                {user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'U'}
              </span>
            )}
          </div>
          <span className="hidden md:block text-sm font-medium text-slate-700 dark:text-slate-300 max-w-[100px] truncate">
            {user?.name?.split(' ')[0] || 'User'}
          </span>
          <ChevronDown size={14} className="hidden md:block text-slate-400" />
        </button>
      </div>
    </header>
  )
}
