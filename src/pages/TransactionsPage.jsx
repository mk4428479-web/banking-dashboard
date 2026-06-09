import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Search, Filter, Download, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { setSelectedTransaction } from '../store/slices/transactionsSlice'
import { useTransactionFilters } from '../hooks/useTransactionFilters'
import { CATEGORIES, formatPKR } from '../utils/mockData'
import { PageHeader, EmptyState, TableSkeleton } from '../components/common/index'
import TransactionRow from '../components/transactions/TransactionRow'
import TransactionDetailModal from '../components/transactions/TransactionDetailModal'
import { format } from 'date-fns'

function exportCSV(transactions) {
  const headers = ['ID', 'Date', 'Merchant', 'Category', 'Type', 'Amount', 'Status', 'Reference', 'Card', 'Location']
  const rows = transactions.map(tx => [
    tx.id, format(new Date(tx.date), 'yyyy-MM-dd HH:mm'), tx.merchant, tx.category,
    tx.type, tx.amount, tx.status, tx.reference, `****${tx.cardLast4}`, tx.location
  ])
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = `transactions_${format(new Date(), 'yyyy-MM-dd')}.csv`; a.click()
  URL.revokeObjectURL(url)
}

export default function TransactionsPage() {
  const dispatch = useDispatch()
  const [selectedTx, setSelectedTx] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [loading] = useState(false)

  const {
    transactions, totalTransactions, totalPages, page, filters,
    setFilters, setPage,
  } = useTransactionFilters()

  const handleTxClick = (tx) => {
    setSelectedTx(tx)
    setModalOpen(true)
    dispatch(setSelectedTransaction(tx))
  }

  const clearFilters = () => setFilters({ search: '', type: 'all', dateFrom: '', dateTo: '', category: 'all' })
  const hasActiveFilters = filters.search || filters.type !== 'all' || filters.category !== 'all' || filters.dateFrom || filters.dateTo

  return (
    <div className="space-y-6 max-w-[1200px]">
      <PageHeader
        title="Transactions"
        subtitle={`${totalTransactions} transactions found`}
        action={
          <button onClick={() => exportCSV(transactions)} className="btn-secondary flex items-center gap-2 text-sm py-2.5">
            <Download size={15} /> Export CSV
          </button>
        }
      />

      {/* Search & Filter Bar */}
      <div className="card p-4 space-y-4">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={filters.search}
              onChange={e => setFilters({ search: e.target.value })}
              placeholder="Search by merchant, category, reference..."
              className="input-field pl-10"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border font-medium text-sm transition-all ${
              showFilters || hasActiveFilters
                ? 'bg-brand-50 dark:bg-brand-950/40 border-brand-300 dark:border-brand-700 text-brand-600 dark:text-brand-400'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            <Filter size={16} /> Filters
            {hasActiveFilters && <span className="w-1.5 h-1.5 bg-brand-500 rounded-full" />}
          </button>
          {hasActiveFilters && (
            <button onClick={clearFilters} className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-500 text-sm font-medium">
              <X size={14} /> Clear
            </button>
          )}
        </div>

        {showFilters && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">Type</label>
              <select value={filters.type} onChange={e => setFilters({ type: e.target.value })} className="input-field py-2.5 text-sm">
                <option value="all">All Types</option>
                <option value="credit">Credit (In)</option>
                <option value="debit">Debit (Out)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">Category</label>
              <select value={filters.category} onChange={e => setFilters({ category: e.target.value })} className="input-field py-2.5 text-sm">
                <option value="all">All Categories</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">From Date</label>
              <input type="date" value={filters.dateFrom} onChange={e => setFilters({ dateFrom: e.target.value })} className="input-field py-2.5 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">To Date</label>
              <input type="date" value={filters.dateTo} onChange={e => setFilters({ dateTo: e.target.value })} className="input-field py-2.5 text-sm" />
            </div>
          </motion.div>
        )}
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="hidden md:grid grid-cols-[40px_1fr_140px_120px_120px_100px] gap-4 px-6 py-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
          {['', 'Merchant', 'Category', 'Date', 'Amount', 'Status'].map(h => (
            <p key={h} className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{h}</p>
          ))}
        </div>

        {loading ? (
          <div className="p-6"><TableSkeleton rows={8} /></div>
        ) : transactions.length === 0 ? (
          <EmptyState
            title="No transactions found"
            description="Try adjusting your search or filters to find what you're looking for."
          />
        ) : (
          <div className="divide-y divide-slate-50 dark:divide-slate-800/60">
            {transactions.map(tx => (
              <TransactionRow key={tx.id} transaction={tx} onClick={handleTxClick} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 dark:border-slate-800">
            <p className="text-sm text-slate-500">
              Showing {((page - 1) * 10) + 1}–{Math.min(page * 10, totalTransactions)} of {totalTransactions}
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <ChevronLeft size={16} className="text-slate-600 dark:text-slate-400" />
              </button>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                const p = totalPages <= 5 ? i + 1 : Math.max(1, page - 2) + i
                return p <= totalPages ? (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                      p === page
                        ? 'bg-brand-500 text-white'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {p}
                  </button>
                ) : null
              })}
              <button
                onClick={() => setPage(page + 1)}
                disabled={page === totalPages}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <ChevronRight size={16} className="text-slate-600 dark:text-slate-400" />
              </button>
            </div>
          </div>
        )}
      </div>

      <TransactionDetailModal transaction={selectedTx} open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  )
}
