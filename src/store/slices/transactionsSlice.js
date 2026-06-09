import { createSlice } from '@reduxjs/toolkit'
import { generateTransactions } from '../../utils/mockData'

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState: {
    items: generateTransactions(80),
    loading: false,
    selectedTransaction: null,
    filters: { search: '', type: 'all', dateFrom: '', dateTo: '', category: 'all' },
    page: 1,
    pageSize: 10,
  },
  reducers: {
    setLoading(state, { payload }) { state.loading = payload },
    setTransactions(state, { payload }) { state.items = payload },
    setSelectedTransaction(state, { payload }) { state.selectedTransaction = payload },
    setFilters(state, { payload }) { state.filters = { ...state.filters, ...payload }; state.page = 1 },
    clearFilters(state) { state.filters = { search: '', type: 'all', dateFrom: '', dateTo: '', category: 'all' } },
    setPage(state, { payload }) { state.page = payload },
  },
})

export const { setLoading, setTransactions, setSelectedTransaction, setFilters, clearFilters, setPage } = transactionsSlice.actions
export default transactionsSlice.reducer
