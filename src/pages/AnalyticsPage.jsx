import { useSelector } from 'react-redux'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { MONTHLY_DATA, SAVINGS_GROWTH, getCategorySpending, formatPKR } from '../utils/mockData'
import { PageHeader } from '../components/common/index'
import { TrendingUp, TrendingDown } from 'lucide-react'

const RCOLORS = ['#25a86c', '#3b82f6', '#f97316', '#8b5cf6', '#ec4899', '#06b6d4', '#f59e0b', '#ef4444']

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl p-3 shadow-glass text-xs">
      {label && <p className="font-semibold text-slate-700 dark:text-slate-200 mb-2">{label}</p>}
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color || p.fill }} />
          <span className="text-slate-500 capitalize">{p.name}:</span>
          <span className="font-semibold text-slate-700 dark:text-slate-200">{formatPKR(p.value)}</span>
        </div>
      ))}
    </div>
  )
}

const RADIAN = Math.PI / 180
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.06) return null
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)
  return <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight="600">{`${(percent * 100).toFixed(0)}%`}</text>
}

export default function AnalyticsPage() {
  const transactions = useSelector(s => s.transactions.items)
  const categoryData = getCategorySpending(transactions)

  const totalIncome = MONTHLY_DATA.reduce((s, m) => s + m.income, 0)
  const totalExpenses = MONTHLY_DATA.reduce((s, m) => s + m.expenses, 0)
  const savingsRate = Math.round(((totalIncome - totalExpenses) / totalIncome) * 100)

  return (
    <div className="space-y-6 max-w-[1400px]">
      <PageHeader title="Analytics" subtitle="Deep insights into your financial health" />

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Annual Income', value: totalIncome, icon: TrendingUp, color: 'text-brand-500', bg: 'bg-brand-50 dark:bg-brand-950/40' },
          { label: 'Annual Expenses', value: totalExpenses, icon: TrendingDown, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-950/40' },
          { label: 'Annual Savings', value: totalIncome - totalExpenses, icon: TrendingUp, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-950/40' },
          { label: 'Savings Rate', value: null, rate: savingsRate, icon: TrendingUp, color: 'text-violet-500', bg: 'bg-violet-50 dark:bg-violet-950/40' },
        ].map(({ label, value, rate, icon: Icon, color, bg }) => (
          <div key={label} className="card p-5">
            <div className={`w-9 h-9 ${bg} rounded-xl flex items-center justify-center mb-3`}>
              <Icon size={16} className={color} />
            </div>
            <p className="text-xs text-slate-500 uppercase tracking-wider">{label}</p>
            <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">
              {rate !== undefined ? `${rate}%` : formatPKR(value)}
            </p>
          </div>
        ))}
      </div>

      {/* Income vs Expenses Bar */}
      <div className="card p-6">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Monthly Income vs Expenses</h3>
        <p className="text-xs text-slate-400 mb-6">Full year comparison</p>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={MONTHLY_DATA} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}K`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend formatter={v => <span className="text-xs text-slate-500 capitalize">{v}</span>} />
            <Bar dataKey="income" fill="#25a86c" radius={[4, 4, 0, 0]} name="income" />
            <Bar dataKey="expenses" fill="#f87171" radius={[4, 4, 0, 0]} name="expenses" />
            <Bar dataKey="savings" fill="#6366f1" radius={[4, 4, 0, 0]} name="savings" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Savings Growth */}
        <div className="card p-6">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Savings Growth</h3>
          <p className="text-xs text-slate-400 mb-6">Cumulative investment portfolio</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={SAVINGS_GROWTH} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000000}M`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="amount" stroke="#6366f1" strokeWidth={2.5} fill="url(#savingsGrad)" name="savings" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category Spending Pie */}
        <div className="card p-6">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Spending by Category</h3>
          <p className="text-xs text-slate-400 mb-4">Based on all debit transactions</p>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="55%" height={200}>
              <PieChart>
                <Pie data={categoryData.slice(0, 6)} cx="50%" cy="50%" outerRadius={90} innerRadius={45} dataKey="value" labelLine={false} label={renderCustomLabel}>
                  {categoryData.slice(0, 6).map((entry, i) => (
                    <Cell key={i} fill={entry.color || RCOLORS[i % RCOLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={v => formatPKR(v)} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {categoryData.slice(0, 6).map((cat, i) => (
                <div key={cat.name} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: cat.color || RCOLORS[i] }} />
                  <span className="text-xs text-slate-600 dark:text-slate-400 flex-1 truncate">{cat.name}</span>
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{formatPKR(cat.value)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Monthly Spending Trend */}
      <div className="card p-6">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Monthly Spending Trend</h3>
        <p className="text-xs text-slate-400 mb-6">Net savings over the year</p>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={MONTHLY_DATA} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}K`} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="expenses" stroke="#f87171" strokeWidth={2} dot={{ r: 3 }} name="expenses" />
            <Line type="monotone" dataKey="savings" stroke="#25a86c" strokeWidth={2.5} dot={{ r: 3 }} name="savings" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
