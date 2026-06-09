import { format } from 'date-fns'
import { Modal, StatusBadge } from '../common/index'
import { CATEGORY_ICONS, formatPKR } from '../../utils/mockData'
import { MapPin, Hash, CreditCard, Calendar } from 'lucide-react'

export default function TransactionDetailModal({ transaction: tx, open, onClose }) {
  if (!tx) return null
  const isCredit = tx.type === 'credit'

  return (
    <Modal open={open} onClose={onClose} title="Transaction Details" size="sm">
      <div className="space-y-5">
        {/* Amount hero */}
        <div className="text-center py-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
          <div className="text-4xl mb-2">{CATEGORY_ICONS[tx.category] || '💳'}</div>
          <p className={`text-3xl font-bold ${isCredit ? 'text-brand-500' : 'text-slate-900 dark:text-white'}`}>
            {isCredit ? '+' : '-'}{formatPKR(tx.amount)}
          </p>
          <p className="text-slate-500 text-sm mt-1">{tx.merchant}</p>
          <div className="flex justify-center mt-2"><StatusBadge status={tx.status} /></div>
        </div>

        {/* Details */}
        <div className="space-y-3">
          {[
            { icon: Hash, label: 'Reference', value: tx.reference },
            { icon: CreditCard, label: 'Card', value: `**** **** **** ${tx.cardLast4}` },
            { icon: Calendar, label: 'Date & Time', value: format(new Date(tx.date), 'MMM d, yyyy • h:mm a') },
            { icon: MapPin, label: 'Location', value: tx.location },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                <Icon size={14} className="text-slate-500" />
              </div>
              <div>
                <p className="text-xs text-slate-400">{label}</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white font-mono">{value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 pt-2">
          <button onClick={onClose} className="btn-secondary flex-1 text-sm py-2.5">Close</button>
          <button className="btn-primary flex-1 text-sm py-2.5">Download Receipt</button>
        </div>
      </div>
    </Modal>
  )
}
