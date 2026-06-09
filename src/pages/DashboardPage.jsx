import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowDownRight, TrendingUp, Wallet, Send, Plus, Eye, EyeOff } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { format } from 'date-fns'
import { MOCK_ACCOUNTS, MONTHLY_DATA, BENEFICIARIES, formatPKR, CATEGORY_ICONS } from '../utils/mockData'
import { CardSkeleton, PageHeader } from '../components/common/index'
import TransactionRow from '../components/transactions/TransactionRow'
import SendMoneyModal from '../components/common/SendMoneyModal'

const MotionDiv = ({ children, delay = 0, ...props }) => (
  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.4 }} {...props}>
    {children}
  </motion.div>
)

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl p-3 shadow-glass text-xs">
      <p className="font-semibold text-slate-700 dark:text-slate-200 mb-2">{label}</p>
      {payload.map(p => (
        <div key={p.name} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
          <span className="text-slate-500 dark:text-slate-400 capitalize">{p.name}:</span>
          <span className="font-semibold text-slate-700 dark:text-slate-200">{formatPKR(p.value)}</span>
        </div>
      ))}
    </div>
  )
}

export default function DashboardPage() {
  const { user } = useSelector(s => s.auth)
  const transactions = useSelector(s => s.transactions.items.slice(0, 6))
  const [showBalance, setShowBalance] = useState(true)
  const [sendMoneyOpen, setSendMoneyOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900)
    return () => clearTimeout(t)
  }, [])

  const statCards = [
    {
      label: 'Total Balance',
      value: MOCK_ACCOUNTS.totalAssets,
      change: '+12.4%',
      positive: true,
      icon: Wallet,
      color: 'text-brand-500',
      bg: 'bg-brand-50 dark:bg-brand-950/40',
    },
    {
      label: 'Monthly Income',
      value: MOCK_ACCOUNTS.income,
      change: '+3.2%',
      positive: true,
      icon: ArrowDownRight,
      color: 'text-blue-500',
      bg: 'bg-blue-50 dark:bg-blue-950/40',
    },
    {
      label: 'Monthly Expenses',
      value: MOCK_ACCOUNTS.expenses,
      change: '-8.1%',
      positive: false,
      icon: ArrowUpRight,
      color: 'text-red-500',
      bg: 'bg-red-50 dark:bg-red-950/40',
    },
    {
      label: 'Net Savings',
      value: MOCK_ACCOUNTS.savings,
      change: '+5.6%',
      positive: true,
      icon: TrendingUp,
      color: 'text-violet-500',
      bg: 'bg-violet-50 dark:bg-violet-950/40',
    },
  ]

  return (
    <div className="space-y-6 max-w-[1400px]">
      {/* Welcome */}
      <MotionDiv>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Good morning, {user?.name?.split(' ')[0] || 'Ali'} 👋
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
              {format(new Date(), 'EEEE, MMMM d, yyyy')} — Here's your financial overview
            </p>
          </div>
          <button
            onClick={() => setShowBalance(!showBalance)}
            className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {showBalance ? <Eye size={18} className="text-slate-500" /> : <EyeOff size={18} className="text-slate-500" />}
          </button>
        </div>
      </MotionDiv>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)
          : statCards.map((card, i) => (
              <MotionDiv key={card.label} delay={i * 0.08}>
                <div className="card p-5 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">{card.label}</p>
                      <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                        {showBalance ? formatPKR(card.value) : '••••••'}
                      </p>
                    </div>
                    <div className={`w-10 h-10 ${card.bg} rounded-xl flex items-center justify-center`}>
                      <card.icon size={18} className={card.color} />
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`text-xs font-semibold ${card.positive ? 'text-brand-600 dark:text-brand-400' : 'text-red-500'}`}>
                      {card.change}
                    </span>
                    <span className="text-xs text-slate-400">vs last month</span>
                  </div>
                </div>
              </MotionDiv>
            ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Monthly Chart */}
        <MotionDiv delay={0.2} className="xl:col-span-2">
          <div className="card p-6 h-full">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-semibold text-slate-900 dark:text-white">Financial Overview</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Income vs Expenses — 2024</p>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-brand-500" /><span className="text-slate-500">Income</span></div>
                <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-400" /><span className="text-slate-500">Expenses</span></div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={MONTHLY_DATA} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="income" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#25a86c" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#25a86c" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="expenses" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f87171" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#f87171" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}K`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="income" stroke="#25a86c" strokeWidth={2} fill="url(#income)" name="income" />
                <Area type="monotone" dataKey="expenses" stroke="#f87171" strokeWidth={2} fill="url(#expenses)" name="expenses" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </MotionDiv>

        {/* Quick Actions + Beneficiaries */}
        <MotionDiv delay={0.25}>
          <div className="card p-6 h-full flex flex-col gap-6">
            <div>
              <h2 className="font-semibold text-slate-900 dark:text-white mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Send Money', icon: Send, action: () => setSendMoneyOpen(true), color: 'bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400' },
                  { label: 'Top Up', icon: Plus, action: () => {}, color: 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400' },
                  { label: 'Investments', icon: TrendingUp, action: () => {}, color: 'bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400' },
                  { label: 'Statement', icon: Wallet, action: () => {}, color: 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400' },
                ].map(({ label, icon: Icon, action, color }) => (
                  <button key={label} onClick={action} className="flex flex-col items-center gap-2 p-4 rounded-xl hover:scale-105 transition-transform bg-slate-50 dark:bg-slate-800/50 group">
                    <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center`}>
                      <Icon size={16} />
                    </div>
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-semibold text-slate-900 dark:text-white mb-4">Recent Beneficiaries</h2>
              <div className="flex gap-3 flex-wrap">
                {BENEFICIARIES.map(b => (
                  <button key={b.id} onClick={() => setSendMoneyOpen(true)} className="flex flex-col items-center gap-1.5 group">
                    <div className={`w-10 h-10 ${b.color} rounded-full flex items-center justify-center text-white font-bold text-xs group-hover:scale-110 transition-transform`}>
                      {b.avatar}
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{b.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </MotionDiv>
      </div>

      {/* Recent Transactions */}
      <MotionDiv delay={0.3}>
        <div className="card">
          <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
            <h2 className="font-semibold text-slate-900 dark:text-white">Recent Transactions</h2>
            <a href="/transactions" className="text-sm text-brand-500 hover:text-brand-600 font-medium">View all →</a>
          </div>
          <div className="divide-y divide-slate-50 dark:divide-slate-800">
            {transactions.map(tx => (
              <TransactionRow key={tx.id} transaction={tx} />
            ))}
          </div>
        </div>
      </MotionDiv>

      <SendMoneyModal open={sendMoneyOpen} onClose={() => setSendMoneyOpen(false)} />
    </div>
  )
}
