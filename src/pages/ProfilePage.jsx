import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { Camera, Save, Shield, Key, Smartphone, User, Mail, Phone, MapPin, Briefcase } from 'lucide-react'
import { updateUser } from '../store/slices/authSlice'
import { PageHeader } from '../components/common/index'
import { MOCK_USER } from '../utils/mockData'
import toast from 'react-hot-toast'

export default function ProfilePage() {
  const dispatch = useDispatch()
  const { user } = useSelector(s => s.auth)
  const [activeTab, setActiveTab] = useState('profile')
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: user?.name || MOCK_USER.name,
    email: user?.email || MOCK_USER.email,
    phone: user?.phone || MOCK_USER.phone,
    address: MOCK_USER.address,
    occupation: MOCK_USER.occupation,
  })
  const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' })
  const [pwErrors, setPwErrors] = useState({})

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))
  const setPw = k => e => setPasswords(p => ({ ...p, [k]: e.target.value }))

  const handleSaveProfile = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    dispatch(updateUser({ name: form.name, email: form.email, phone: form.phone }))
    setLoading(false)
    toast.success('Profile updated successfully!')
  }

  const handleChangePassword = async () => {
    const e = {}
    if (!passwords.current) e.current = 'Required'
    if (passwords.newPass.length < 8) e.newPass = 'Min 8 characters'
    if (passwords.newPass !== passwords.confirm) e.confirm = 'Passwords do not match'
    setPwErrors(e)
    if (Object.keys(e).length) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setLoading(false)
    setPasswords({ current: '', newPass: '', confirm: '' })
    toast.success('Password changed successfully!')
  }

  const initials = user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'AH'

  const TABS = [
    { id: 'profile', label: 'Edit Profile', icon: User },
    { id: 'security', label: 'Security', icon: Shield },
  ]

  return (
    <div className="space-y-6 max-w-[900px]">
      <PageHeader title="My Profile" subtitle="Manage your personal information and security settings" />

      {/* Profile Hero */}
      <div className="card p-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div className="relative group">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 flex items-center justify-center text-white font-bold text-2xl shadow-glow overflow-hidden">
              {user?.avatar ? <img src={user.avatar} alt="" className="w-full h-full object-cover" /> : initials}
            </div>
            <button className="absolute inset-0 bg-black/40 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera size={18} className="text-white" />
            </button>
            <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-brand-500 rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center">
              <span className="w-1.5 h-1.5 bg-white rounded-full" />
            </span>
          </div>
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">{user?.name || MOCK_USER.name}</h2>
            <p className="text-slate-500 text-sm">{user?.email || MOCK_USER.email}</p>
            <div className="flex flex-wrap gap-2 mt-3 justify-center sm:justify-start">
              <span className="badge badge-green">Premium Member</span>
              <span className="badge badge-blue">Verified ✓</span>
              <span className="text-xs text-slate-400">Member since {MOCK_USER.memberSince}</span>
            </div>
          </div>
          <div className="sm:ml-auto grid grid-cols-3 gap-4 text-center">
            {[['PKR 4.5M', 'Total Assets'], ['80', 'Transactions'], ['3', 'Cards']].map(([v, l]) => (
              <div key={l}>
                <p className="font-bold text-slate-900 dark:text-white">{v}</p>
                <p className="text-xs text-slate-400">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 dark:bg-slate-800/60 p-1 rounded-xl w-fit">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === id
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <Icon size={15} />
            {label}
          </button>
        ))}
      </div>

      {activeTab === 'profile' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card p-6">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-6">Personal Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { key: 'name', label: 'Full Name', icon: User, type: 'text', placeholder: 'Your full name' },
              { key: 'email', label: 'Email Address', icon: Mail, type: 'email', placeholder: 'you@example.com' },
              { key: 'phone', label: 'Phone Number', icon: Phone, type: 'tel', placeholder: '+92 300 0000000' },
              { key: 'occupation', label: 'Occupation', icon: Briefcase, type: 'text', placeholder: 'Your job title' },
            ].map(({ key, label, icon: Icon, type, placeholder }) => (
              <div key={key}>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{label}</label>
                <div className="relative">
                  <Icon size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type={type} value={form[key]} onChange={set(key)} placeholder={placeholder} className="input-field pl-10" />
                </div>
              </div>
            ))}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Address</label>
              <div className="relative">
                <MapPin size={15} className="absolute left-3.5 top-3.5 text-slate-400" />
                <textarea value={form.address} onChange={set('address')} rows={2} className="input-field pl-10 resize-none" />
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 flex gap-3">
            <button onClick={handleSaveProfile} disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-60">
              {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save size={16} />}
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
            <button onClick={() => setForm({ name: user?.name || MOCK_USER.name, email: user?.email || MOCK_USER.email, phone: user?.phone || MOCK_USER.phone, address: MOCK_USER.address, occupation: MOCK_USER.occupation })} className="btn-secondary">
              Cancel
            </button>
          </div>
        </motion.div>
      )}

      {activeTab === 'security' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          {/* Change Password */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-6">
              <Key size={18} className="text-brand-500" />
              <h3 className="font-semibold text-slate-900 dark:text-white">Change Password</h3>
            </div>
            <div className="space-y-4 max-w-md">
              {[
                { key: 'current', label: 'Current Password', placeholder: '••••••••' },
                { key: 'newPass', label: 'New Password', placeholder: 'Min. 8 characters' },
                { key: 'confirm', label: 'Confirm New Password', placeholder: 'Repeat new password' },
              ].map(({ key, label, placeholder }) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{label}</label>
                  <input type="password" value={passwords[key]} onChange={setPw(key)} placeholder={placeholder} className="input-field" />
                  {pwErrors[key] && <p className="text-red-400 text-xs mt-1">{pwErrors[key]}</p>}
                </div>
              ))}
              <button onClick={handleChangePassword} disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-60">
                {loading && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                Update Password
              </button>
            </div>
          </div>

          {/* Security Options */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-6">
              <Smartphone size={18} className="text-brand-500" />
              <h3 className="font-semibold text-slate-900 dark:text-white">Security Settings</h3>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Two-Factor Authentication', desc: 'Add extra security to your account', enabled: false },
                { label: 'Login Notifications', desc: 'Get notified on new device logins', enabled: true },
                { label: 'Transaction Alerts', desc: 'SMS alerts for every transaction', enabled: true },
                { label: 'Biometric Login', desc: 'Use fingerprint or face to log in', enabled: false },
              ].map(({ label, desc, enabled }) => (
                <div key={label} className="flex items-center justify-between py-3 border-b border-slate-50 dark:border-slate-800 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{label}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
                  </div>
                  <button
                    className={`relative w-11 h-6 rounded-full transition-colors ${enabled ? 'bg-brand-500' : 'bg-slate-200 dark:bg-slate-700'}`}
                    onClick={() => toast.success(`${label} ${enabled ? 'disabled' : 'enabled'}`)}
                  >
                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${enabled ? 'translate-x-5' : ''}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
