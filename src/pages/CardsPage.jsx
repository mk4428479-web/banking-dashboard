import { useState } from 'react'
import { motion } from 'framer-motion'
import { Snowflake, Wifi, Eye, EyeOff, Plus, BarChart2 } from 'lucide-react'
import { MOCK_CARDS, formatPKR } from '../utils/mockData'
import { PageHeader } from '../components/common/index'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import toast from 'react-hot-toast'

const usageData = [
  { month: 'Jul', spent: 45000 }, { month: 'Aug', spent: 72000 },
  { month: 'Sep', spent: 38000 }, { month: 'Oct', spent: 91000 },
  { month: 'Nov', spent: 68000 }, { month: 'Dec', spent: 68450 },
]

function BankCard({ card, selected, onSelect }) {
  const [showNumber, setShowNumber] = useState(false)
  const usedPercent = Math.round((card.used / card.limit) * 100)

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(card)}
      className={`relative cursor-pointer rounded-2xl p-6 bg-gradient-to-br ${card.color} overflow-hidden transition-all duration-200 ${
        selected?.id === card.id ? 'ring-2 ring-brand-400 ring-offset-2 dark:ring-offset-slate-900 shadow-glow' : 'shadow-lg'
      }`}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-8 -top-8 w-40 h-40 border-4 border-white rounded-full" />
        <div className="absolute -right-4 -top-4 w-24 h-24 border-4 border-white rounded-full" />
      </div>

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div>
            <p className="text-white/70 text-xs font-medium uppercase tracking-wider">{card.cardType} Card</p>
            <p className="text-white font-semibold mt-0.5">{card.label}</p>
          </div>
          <div className="flex items-center gap-2">
            {card.contactless && <Wifi size={16} className="text-white/60" />}
            <div className={`px-2.5 py-1 rounded-full text-xs font-semibold ${card.frozen ? 'bg-blue-500/30 text-blue-200' : 'bg-white/20 text-white'}`}>
              {card.frozen ? '❄️ Frozen' : '● Active'}
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center gap-2">
            <p className="text-white font-mono text-lg tracking-widest">
              {showNumber ? '4521 8291 3847 ' : '•••• •••• •••• '}
              <span>{card.last4}</span>
            </p>
            <button onClick={e => { e.stopPropagation(); setShowNumber(!showNumber) }} className="text-white/50 hover:text-white/80">
              {showNumber ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <p className="text-white/60 text-xs">Card Holder</p>
            <p className="text-white font-medium text-sm">{card.holder}</p>
          </div>
          <div className="text-right">
            <p className="text-white/60 text-xs">Expires</p>
            <p className="text-white font-mono text-sm">{card.expiry}</p>
          </div>
          <div className="text-right">
            <div className="flex gap-0.5 items-center">
              {card.type === 'visa' && <span className="text-white font-bold italic text-xl">VISA</span>}
              {card.type === 'mastercard' && (
                <div className="flex">
                  <div className="w-7 h-7 bg-red-500 rounded-full opacity-90" />
                  <div className="w-7 h-7 bg-amber-400 rounded-full -ml-3 opacity-90" />
                </div>
              )}
              {card.type === 'virtual' && <span className="text-white/80 text-xs font-bold">VIRTUAL</span>}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function CardsPage() {
  const [cards, setCards] = useState(MOCK_CARDS)
  const [selectedCard, setSelectedCard] = useState(MOCK_CARDS[0])

  const toggleFreeze = (cardId) => {
    setCards(prev => prev.map(c => c.id === cardId ? { ...c, frozen: !c.frozen } : c))
    const card = cards.find(c => c.id === cardId)
    toast.success(card?.frozen ? 'Card unfrozen successfully' : 'Card frozen successfully')
    if (selectedCard?.id === cardId) setSelectedCard(prev => ({ ...prev, frozen: !prev.frozen }))
  }

  const usedPercent = selectedCard ? Math.round((selectedCard.used / selectedCard.limit) * 100) : 0

  return (
    <div className="space-y-6 max-w-[1200px]">
      <PageHeader
        title="My Cards"
        subtitle="Manage your debit, credit & virtual cards"
        action={
          <button className="btn-primary flex items-center gap-2 text-sm py-2.5">
            <Plus size={15} /> Add New Card
          </button>
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Cards list */}
        <div className="xl:col-span-2 space-y-4">
          <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Select a card</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cards.map(card => (
              <BankCard key={card.id} card={card} selected={selectedCard} onSelect={setSelectedCard} />
            ))}
          </div>

          {/* Card stats */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-4">
              <BarChart2 size={16} className="text-slate-500" />
              <h3 className="font-semibold text-slate-900 dark:text-white text-sm">6-Month Spending</h3>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={usageData} margin={{ top: 0, right: 0, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}K`} />
                <Tooltip formatter={v => formatPKR(v)} contentStyle={{ background: 'var(--tw-bg)', border: 'none', borderRadius: '12px' }} />
                <Bar dataKey="spent" fill="#25a86c" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Card details panel */}
        {selectedCard && (
          <motion.div key={selectedCard.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Card Details</h3>

            <div className="card p-6 space-y-5">
              <div>
                <p className="text-xs text-slate-400 mb-1">Card Name</p>
                <p className="font-semibold text-slate-900 dark:text-white">{selectedCard.label}</p>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-500">Spending Limit</span>
                  <span className="font-medium text-slate-900 dark:text-white">{usedPercent}% used</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${usedPercent}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className={`h-full rounded-full ${usedPercent > 80 ? 'bg-red-500' : usedPercent > 60 ? 'bg-amber-400' : 'bg-brand-500'}`}
                  />
                </div>
                <div className="flex justify-between text-xs text-slate-400 mt-1.5">
                  <span>{formatPKR(selectedCard.used)} spent</span>
                  <span>{formatPKR(selectedCard.limit)} limit</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3">
                  <p className="text-xs text-slate-400">Available</p>
                  <p className="font-semibold text-slate-900 dark:text-white text-sm mt-0.5">{formatPKR(selectedCard.limit - selectedCard.used)}</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3">
                  <p className="text-xs text-slate-400">Card Type</p>
                  <p className="font-semibold text-slate-900 dark:text-white text-sm mt-0.5 capitalize">{selectedCard.cardType}</p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Card Features</p>
                {[
                  ['Contactless Payments', selectedCard.contactless ? '✓ Enabled' : '✗ Not available', selectedCard.contactless],
                  ['Online Transactions', '✓ Enabled', true],
                  ['International Use', '✓ Enabled', true],
                  ['Card Status', selectedCard.frozen ? '❄️ Frozen' : '● Active', !selectedCard.frozen],
                ].map(([label, value, ok]) => (
                  <div key={label} className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">{label}</span>
                    <span className={`font-medium ${ok ? 'text-brand-500' : 'text-slate-400'}`}>{value}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => toggleFreeze(selectedCard.id)}
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all ${
                  selectedCard.frozen
                    ? 'bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 hover:bg-brand-100'
                    : 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 hover:bg-blue-100'
                }`}
              >
                <Snowflake size={16} />
                {selectedCard.frozen ? 'Unfreeze Card' : 'Freeze Card'}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
