import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { Sun, Moon, Monitor, Globe, Bell, Lock, Download, Trash2, ChevronRight } from 'lucide-react'
import { setTheme, setLanguage } from '../store/slices/themeSlice'
import { PageHeader } from '../components/common/index'
import toast from 'react-hot-toast'

const LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'ur', label: 'اردو (Urdu)', flag: '🇵🇰' },
  { code: 'ar', label: 'العربية (Arabic)', flag: '🇸🇦' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
]

const THEMES = [
  { id: 'light', label: 'Light', icon: Sun, desc: 'Clean & bright interface' },
  { id: 'dark', label: 'Dark', icon: Moon, desc: 'Easy on the eyes at night' },
  { id: 'system', label: 'System', icon: Monitor, desc: 'Follows your OS setting' },
]

function Section({ title, children }) {
  return (
    <div className="card p-6">
      <h3 className="font-semibold text-slate-900 dark:text-white mb-5 text-base">{title}</h3>
      {children}
    </div>
  )
}

function ToggleRow({ label, desc, value, onChange }) {
  return (
    <div className="flex items-center justify-between py-3.5 border-b border-slate-50 dark:border-slate-800/60 last:border-0">
      <div>
        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{label}</p>
        {desc && <p className="text-xs text-slate-400 mt-0.5">{desc}</p>}
      </div>
      <button
        onClick={() => onChange(!value)}
        className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${value ? 'bg-brand-500' : 'bg-slate-200 dark:bg-slate-700'}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200 ${value ? 'translate-x-5' : ''}`} />
      </button>
    </div>
  )
}

export default function SettingsPage() {
  const dispatch = useDispatch()
  const { mode, language } = useSelector(s => s.theme)
  const [notifications, setNotifications] = useState({ transactions: true, security: true, promos: false, statements: true })
  const [privacy, setPrivacy] = useState({ balanceVisible: true, activityStatus: false, analytics: true })

  const toggleNotif = k => v => { setNotifications(n => ({ ...n, [k]: v })); toast.success('Preference saved') }
  const togglePrivacy = k => v => { setPrivacy(p => ({ ...p, [k]: v })); toast.success('Preference saved') }

  const handleTheme = (id) => {
    if (id === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      dispatch(setTheme(prefersDark ? 'dark' : 'light'))
    } else {
      dispatch(setTheme(id))
    }
    toast.success(`Theme set to ${id}`)
  }

  return (
    <div className="space-y-6 max-w-[800px]">
      <PageHeader title="Settings" subtitle="Customize your NexaBank experience" />

      {/* Appearance */}
      <Section title="Appearance">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {THEMES.map(({ id, label, icon: Icon, desc }) => (
            <button
              key={id}
              onClick={() => handleTheme(id)}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all text-center ${
                mode === id || (id === 'system' && false)
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/30'
                  : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${mode === id ? 'bg-brand-100 dark:bg-brand-900/50' : 'bg-slate-100 dark:bg-slate-800'}`}>
                <Icon size={18} className={mode === id ? 'text-brand-600 dark:text-brand-400' : 'text-slate-500'} />
              </div>
              <div>
                <p className={`text-sm font-semibold ${mode === id ? 'text-brand-700 dark:text-brand-300' : 'text-slate-700 dark:text-slate-300'}`}>{label}</p>
                <p className="text-xs text-slate-400 mt-0.5">{desc}</p>
              </div>
            </button>
          ))}
        </div>
      </Section>

      {/* Language */}
      <Section title="Language & Region">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {LANGUAGES.map(({ code, label, flag }) => (
            <button
              key={code}
              onClick={() => { dispatch(setLanguage(code)); toast.success(`Language set to ${label}`) }}
              className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left ${
                language === code
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/30'
                  : 'border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700'
              }`}
            >
              <span className="text-xl">{flag}</span>
              <span className={`text-sm font-medium ${language === code ? 'text-brand-700 dark:text-brand-300' : 'text-slate-700 dark:text-slate-300'}`}>{label}</span>
              {language === code && <span className="ml-auto text-brand-500 text-xs font-bold">✓</span>}
            </button>
          ))}
        </div>
      </Section>

      {/* Notifications */}
      <Section title="Notification Preferences">
        <ToggleRow label="Transaction Alerts" desc="Get notified for every debit/credit" value={notifications.transactions} onChange={toggleNotif('transactions')} />
        <ToggleRow label="Security Alerts" desc="Login, password, and device alerts" value={notifications.security} onChange={toggleNotif('security')} />
        <ToggleRow label="Monthly Statements" desc="Receive monthly account statements" value={notifications.statements} onChange={toggleNotif('statements')} />
        <ToggleRow label="Promotions & Offers" desc="Special deals and cashback offers" value={notifications.promos} onChange={toggleNotif('promos')} />
      </Section>

      {/* Privacy */}
      <Section title="Privacy">
        <ToggleRow label="Show Balance on Dashboard" desc="Hide balance for more privacy" value={privacy.balanceVisible} onChange={togglePrivacy('balanceVisible')} />
        <ToggleRow label="Show Activity Status" desc="Let others see when you're online" value={privacy.activityStatus} onChange={togglePrivacy('activityStatus')} />
        <ToggleRow label="Analytics & Insights" desc="Allow anonymous usage analytics" value={privacy.analytics} onChange={togglePrivacy('analytics')} />
      </Section>

      {/* Data */}
      <Section title="Data & Account">
        {[
          { icon: Download, label: 'Download My Data', desc: 'Export all your account data as JSON', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-950/40', action: () => toast.success('Data export started — you will receive an email') },
          { icon: Download, label: 'Download Statement (PDF)', desc: 'Get full year bank statement', color: 'text-brand-500', bg: 'bg-brand-50 dark:bg-brand-950/40', action: () => toast.success('Statement is being generated...') },
          { icon: Trash2, label: 'Delete Account', desc: 'Permanently delete your NexaBank account', color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-950/40', action: () => toast.error('This action requires email verification') },
        ].map(({ icon: Icon, label, desc, color, bg, action }) => (
          <button key={label} onClick={action} className="w-full flex items-center gap-4 py-3.5 border-b border-slate-50 dark:border-slate-800/60 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/30 -mx-2 px-2 rounded-xl transition-colors text-left">
            <div className={`w-9 h-9 ${bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
              <Icon size={16} className={color} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{label}</p>
              <p className="text-xs text-slate-400">{desc}</p>
            </div>
            <ChevronRight size={16} className="text-slate-300 dark:text-slate-600" />
          </button>
        ))}
      </Section>
    </div>
  )
}
