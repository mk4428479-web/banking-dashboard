import { format } from 'date-fns'
import { CATEGORY_ICONS, formatPKR } from '../../utils/mockData'
import { StatusBadge } from '../common/index'

export default function TransactionRow({ transaction: tx, onClick }) {
  const icon = CATEGORY_ICONS[tx.category] || '💳'
  const isCredit = tx.type === 'credit'

  return (
    <div
      onClick={() => onClick?.(tx)}
      className={`flex items-center gap-4 px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors ${onClick ? 'cursor-pointer' : ''}`}
    >
      <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-lg flex-shrink-0">
        {icon}
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-medium text-slate-900 dark:text-white text-sm truncate">{tx.merchant}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <p className="text-xs text-slate-400">{tx.category}</p>
          <span className="text-slate-200 dark:text-slate-700">•</span>
          <p className="text-xs text-slate-400">{format(new Date(tx.date), 'MMM d, h:mm a')}</p>
        </div>
      </div>

      <div className="hidden md:block">
        <StatusBadge status={tx.status} />
      </div>

      <div className="text-right flex-shrink-0">
        <p className={`font-semibold text-sm ${isCredit ? 'text-brand-600 dark:text-brand-400' : 'text-slate-900 dark:text-white'}`}>
          {isCredit ? '+' : '-'}{formatPKR(tx.amount)}
        </p>
        <p className="text-xs text-slate-400 mt-0.5 font-mono">••{tx.cardLast4}</p>
      </div>
    </div>
  )
}
