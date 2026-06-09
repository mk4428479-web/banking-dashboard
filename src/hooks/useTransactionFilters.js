import { useState, useEffect, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setFilters, setPage } from '../store/slices/transactionsSlice'

export function useTransactionFilters() {
  const dispatch = useDispatch()
  const { filters, page, pageSize, items } = useSelector(s => s.transactions)

  const filtered = items.filter(t => {
    const matchSearch = !filters.search || 
      t.merchant.toLowerCase().includes(filters.search.toLowerCase()) ||
      t.id.toLowerCase().includes(filters.search.toLowerCase()) ||
      t.category.toLowerCase().includes(filters.search.toLowerCase())
    const matchType = filters.type === 'all' || t.type === filters.type
    const matchCategory = filters.category === 'all' || t.category === filters.category
    const matchDateFrom = !filters.dateFrom || new Date(t.date) >= new Date(filters.dateFrom)
    const matchDateTo = !filters.dateTo || new Date(t.date) <= new Date(filters.dateTo + 'T23:59:59')
    return matchSearch && matchType && matchCategory && matchDateFrom && matchDateTo
  })

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize)
  const totalPages = Math.ceil(filtered.length / pageSize)

  return {
    transactions: paginated,
    totalTransactions: filtered.length,
    totalPages,
    page,
    pageSize,
    filters,
    setFilters: (f) => dispatch(setFilters(f)),
    setPage: (p) => dispatch(setPage(p)),
  }
}

export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debouncedValue
}

export function useLocalStorage(key, initialValue) {
  const [stored, setStored] = useState(() => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch { return initialValue }
  })
  const setValue = useCallback(value => {
    try {
      setStored(value)
      localStorage.setItem(key, JSON.stringify(value))
    } catch {}
  }, [key])
  return [stored, setValue]
}

export function useClickOutside(ref, handler) {
  useEffect(() => {
    const listener = e => {
      if (!ref.current || ref.current.contains(e.target)) return
      handler(e)
    }
    document.addEventListener('mousedown', listener)
    return () => document.removeEventListener('mousedown', listener)
  }, [ref, handler])
}
