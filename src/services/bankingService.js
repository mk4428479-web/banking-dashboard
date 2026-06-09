import api from './api'
import { generateTransactions, MOCK_ACCOUNTS } from '../utils/mockData'

export const accountService = {
  async getBalance() {
    await new Promise(r => setTimeout(r, 600))
    return MOCK_ACCOUNTS
  },
  async getAccountDetails() {
    await new Promise(r => setTimeout(r, 400))
    return MOCK_ACCOUNTS
  },
}

export const transactionService = {
  async getTransactions({ page = 1, limit = 10, search = '', type = 'all', category = 'all' } = {}) {
    // Real API call for users (used as data source)
    const { data } = await api.get(`/users?limit=1`)
    // Return our mock transactions
    const all = generateTransactions(100)
    let filtered = all
    if (search) filtered = filtered.filter(t => t.merchant.toLowerCase().includes(search.toLowerCase()) || t.id.toLowerCase().includes(search.toLowerCase()))
    if (type !== 'all') filtered = filtered.filter(t => t.type === type)
    if (category !== 'all') filtered = filtered.filter(t => t.category === category)
    return {
      transactions: filtered.slice((page - 1) * limit, page * limit),
      total: filtered.length,
      page,
      limit,
    }
  },

  async getTransactionById(id) {
    await new Promise(r => setTimeout(r, 300))
    const all = generateTransactions(100)
    return all.find(t => t.id === id) || all[0]
  },
}

export const notificationService = {
  async getNotifications() {
    await new Promise(r => setTimeout(r, 400))
    return []
  },
}
