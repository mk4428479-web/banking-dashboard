import { useState } from 'react'
import { Modal } from './index'
import { BENEFICIARIES } from '../../utils/mockData'
import { Send, ChevronRight } from 'lucide-react'
import toast from 'react-hot-toast'

export default function SendMoneyModal({ open, onClose }) {
  const [step, setStep] = useState(1)
  const [selected, setSelected] = useState(null)
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSend = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    toast.success(`PKR ${parseInt(amount).toLocaleString()} sent to ${selected.name}!`)
    onClose()
    setStep(1); setSelected(null); setAmount(''); setNote('')
  }

  return (
    <Modal open={open} onClose={onClose} title="Send Money" size="sm">
      {step === 1 && (
        <div className="space-y-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">Select a beneficiary</p>
          <div className="space-y-2">
            {BENEFICIARIES.map(b => (
              <button
                key={b.id}
                onClick={() => { setSelected(b); setStep(2) }}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left"
              >
                <div className={`w-10 h-10 ${b.color} rounded-full flex items-center justify-center text-white font-bold text-sm`}>
                  {b.avatar}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-slate-900 dark:text-white text-sm">{b.name}</p>
                  <p className="text-xs text-slate-500">{b.bank} • {b.account}</p>
                </div>
                <ChevronRight size={16} className="text-slate-400" />
              </button>
            ))}
          </div>
          <button className="w-full btn-secondary text-sm">+ Add New Beneficiary</button>
        </div>
      )}

      {step === 2 && selected && (
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
            <div className={`w-10 h-10 ${selected.color} rounded-full flex items-center justify-center text-white font-bold text-sm`}>
              {selected.avatar}
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white text-sm">{selected.name}</p>
              <p className="text-xs text-slate-500">{selected.bank} • {selected.account}</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Amount (PKR)</label>
            <input
              type="number"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="0"
              className="input-field text-xl font-bold"
            />
            <div className="flex gap-2 mt-2">
              {[1000, 5000, 10000, 25000].map(v => (
                <button key={v} onClick={() => setAmount(String(v))} className="btn-secondary text-xs py-1 px-3">
                  {v >= 1000 ? `${v/1000}K` : v}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Note (optional)</label>
            <input type="text" value={note} onChange={e => setNote(e.target.value)} placeholder="What's it for?" className="input-field" />
          </div>

          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="btn-secondary flex-1">Back</button>
            <button
              onClick={handleSend}
              disabled={!amount || loading}
              className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : <Send size={16} />}
              {loading ? 'Sending...' : 'Send'}
            </button>
          </div>
        </div>
      )}
    </Modal>
  )
}
