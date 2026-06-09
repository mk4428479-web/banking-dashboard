import { subDays, subHours, format } from 'date-fns'

export const CATEGORIES = ['Food & Dining', 'Shopping', 'Transport', 'Entertainment', 'Healthcare', 'Utilities', 'Travel', 'Education', 'Salary', 'Investment', 'Freelance', 'Transfer']

export const CATEGORY_ICONS = {
  'Food & Dining': '🍽️',
  'Shopping': '🛍️',
  'Transport': '🚗',
  'Entertainment': '🎬',
  'Healthcare': '💊',
  'Utilities': '⚡',
  'Travel': '✈️',
  'Education': '📚',
  'Salary': '💼',
  'Investment': '📈',
  'Freelance': '💻',
  'Transfer': '↔️',
}

export const CATEGORY_COLORS = {
  'Food & Dining': '#f97316',
  'Shopping': '#8b5cf6',
  'Transport': '#06b6d4',
  'Entertainment': '#ec4899',
  'Healthcare': '#ef4444',
  'Utilities': '#f59e0b',
  'Travel': '#3b82f6',
  'Education': '#10b981',
  'Salary': '#25a86c',
  'Investment': '#6366f1',
  'Freelance': '#14b8a6',
  'Transfer': '#94a3b8',
}

const MERCHANTS = {
  'Food & Dining': ['Starbucks', 'McDonald\'s', 'Pizza Hut', 'KFC', 'Subway', 'Domino\'s', 'The Grand Café'],
  'Shopping': ['Amazon', 'H&M', 'Zara', 'Nike', 'Apple Store', 'IKEA', 'Decathlon'],
  'Transport': ['Uber', 'Careem', 'Bolt', 'Shell', 'PSO Fuel', 'Metro Card'],
  'Entertainment': ['Netflix', 'Spotify', 'Cinema', 'Steam', 'PlayStation', 'Disney+'],
  'Healthcare': ['City Hospital', 'Pharmacy Plus', 'LabCorp', 'Dr. Ahmed Clinic'],
  'Utilities': ['HESCO', 'SNGPL', 'Jazz', 'Telenor', 'PTCL Broadband'],
  'Travel': ['Booking.com', 'PIA Airline', 'Serena Hotel', 'Marriott'],
  'Education': ['Coursera', 'Udemy', 'MIT OpenCourse', 'British Council'],
  'Salary': ['Employer Co.', 'Payroll Deposit', 'Monthly Salary'],
  'Investment': ['Meezan Bank Fund', 'PSX Portfolio', 'Gold Purchase'],
  'Freelance': ['Upwork', 'Fiverr', 'Toptal', 'Client Payment'],
  'Transfer': ['Bank Transfer', 'Wire Transfer', 'Internal Transfer'],
}

let txId = 1000
export function generateTransactions(count = 80) {
  const txs = []
  for (let i = 0; i < count; i++) {
    const isIncome = ['Salary', 'Investment', 'Freelance', 'Transfer'].includes
    const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)]
    const isCredit = ['Salary', 'Investment', 'Freelance'].includes(category)
    const merchants = MERCHANTS[category]
    const merchant = merchants[Math.floor(Math.random() * merchants.length)]
    const amount = isCredit
      ? (Math.random() * 150000 + 5000).toFixed(2)
      : (Math.random() * 15000 + 100).toFixed(2)

    txs.push({
      id: `TX-${++txId}`,
      merchant,
      category,
      amount: parseFloat(amount),
      type: isCredit ? 'credit' : 'debit',
      status: Math.random() > 0.05 ? 'completed' : Math.random() > 0.5 ? 'pending' : 'failed',
      date: subDays(new Date(), i * 0.5 + Math.random()).toISOString(),
      description: `${merchant} payment`,
      reference: `REF${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
      cardLast4: ['4521', '8834', '2267'][Math.floor(Math.random() * 3)],
      location: ['Karachi', 'Lahore', 'Islamabad', 'Online'][Math.floor(Math.random() * 4)],
    })
  }
  return txs
}

export function generateNotifications() {
  return [
    { id: 'n1', type: 'transaction', title: 'Payment Received', message: 'Salary of PKR 245,000 credited to your account', time: subHours(new Date(), 2).toISOString(), read: false, icon: '💰' },
    { id: 'n2', type: 'security', title: 'New Login Detected', message: 'A new device logged in from Karachi, Pakistan', time: subHours(new Date(), 5).toISOString(), read: false, icon: '🔐' },
    { id: 'n3', type: 'alert', title: 'Low Balance Alert', message: 'Your savings account balance is below PKR 10,000', time: subHours(new Date(), 12).toISOString(), read: true, icon: '⚠️' },
    { id: 'n4', type: 'transaction', title: 'Bill Payment', message: 'HESCO electricity bill PKR 8,500 paid successfully', time: subDays(new Date(), 1).toISOString(), read: true, icon: '⚡' },
    { id: 'n5', type: 'promo', title: 'Special Offer', message: 'Get 5% cashback on all online shopping this weekend', time: subDays(new Date(), 2).toISOString(), read: true, icon: '🎁' },
    { id: 'n6', type: 'transaction', title: 'Transfer Successful', message: 'PKR 25,000 transferred to Ahmed Ali successfully', time: subDays(new Date(), 2).toISOString(), read: true, icon: '↗️' },
    { id: 'n7', type: 'security', title: 'Password Changed', message: 'Your account password was changed successfully', time: subDays(new Date(), 5).toISOString(), read: true, icon: '🔒' },
    { id: 'n8', type: 'promo', title: 'Investment Opportunity', message: 'New mutual fund available with 12% expected annual return', time: subDays(new Date(), 7).toISOString(), read: true, icon: '📈' },
  ]
}

export const MOCK_USER = {
  id: 'usr_001',
  name: 'Ali Hassan',
  email: 'ali.hassan@nexabank.pk',
  phone: '+92 301 2345678',
  avatar: null,
  accountNumber: '3847-****-****-9201',
  accountType: 'Premium Checking',
  memberSince: '2021-03-15',
  address: 'Plot 42, Block 7, Clifton, Karachi',
  cnic: '42201-*******-1',
  occupation: 'Software Engineer',
}

export const MOCK_ACCOUNTS = {
  checking: { balance: 485320.50, accountNumber: '3847-9201-4432-1123', currency: 'PKR' },
  savings: { balance: 1250800.00, accountNumber: '3847-9201-4432-2234', currency: 'PKR' },
  investment: { balance: 2840000.00, accountNumber: '3847-9201-4432-3345', currency: 'PKR' },
  totalAssets: 4576120.50,
  income: 245000,
  expenses: 68450,
  savings: 176550,
}

export const MOCK_CARDS = [
  {
    id: 'card_001',
    type: 'visa',
    label: 'Primary Debit',
    cardType: 'debit',
    last4: '4521',
    expiry: '09/27',
    holder: 'ALI HASSAN',
    limit: 500000,
    used: 68450,
    color: 'from-brand-600 to-brand-800',
    frozen: false,
    contactless: true,
  },
  {
    id: 'card_002',
    type: 'mastercard',
    label: 'Platinum Credit',
    cardType: 'credit',
    last4: '8834',
    expiry: '03/26',
    holder: 'ALI HASSAN',
    limit: 1000000,
    used: 234500,
    color: 'from-slate-700 to-slate-900',
    frozen: false,
    contactless: true,
  },
  {
    id: 'card_003',
    type: 'virtual',
    label: 'Virtual Card',
    cardType: 'virtual',
    last4: '2267',
    expiry: '12/25',
    holder: 'ALI HASSAN',
    limit: 100000,
    used: 12300,
    color: 'from-violet-600 to-purple-900',
    frozen: false,
    contactless: false,
  },
]

export const MONTHLY_DATA = [
  { month: 'Jan', income: 245000, expenses: 72000, savings: 173000 },
  { month: 'Feb', income: 245000, expenses: 68000, savings: 177000 },
  { month: 'Mar', income: 260000, expenses: 85000, savings: 175000 },
  { month: 'Apr', income: 245000, expenses: 61000, savings: 184000 },
  { month: 'May', income: 280000, expenses: 90000, savings: 190000 },
  { month: 'Jun', income: 245000, expenses: 75000, savings: 170000 },
  { month: 'Jul', income: 245000, expenses: 68000, savings: 177000 },
  { month: 'Aug', income: 295000, expenses: 95000, savings: 200000 },
  { month: 'Sep', income: 245000, expenses: 70000, savings: 175000 },
  { month: 'Oct', income: 245000, expenses: 65000, savings: 180000 },
  { month: 'Nov', income: 310000, expenses: 110000, savings: 200000 },
  { month: 'Dec', income: 245000, expenses: 68450, savings: 176550 },
]

export const SAVINGS_GROWTH = [
  { month: 'Jan', amount: 850000 },
  { month: 'Feb', amount: 1027000 },
  { month: 'Mar', month2: 'Mar', amount: 1202000 },
  { month: 'Apr', amount: 1386000 },
  { month: 'May', amount: 1576000 },
  { month: 'Jun', amount: 1746000 },
  { month: 'Jul', amount: 1923000 },
  { month: 'Aug', amount: 2123000 },
  { month: 'Sep', amount: 2298000 },
  { month: 'Oct', amount: 2478000 },
  { month: 'Nov', amount: 2678000 },
  { month: 'Dec', amount: 2840000 },
]

export const BENEFICIARIES = [
  { id: 'b1', name: 'Ahmed Ali', bank: 'HBL', account: '****4521', avatar: 'AA', color: 'bg-blue-500' },
  { id: 'b2', name: 'Sara Khan', bank: 'Meezan', account: '****8834', avatar: 'SK', color: 'bg-pink-500' },
  { id: 'b3', name: 'Usman Raza', bank: 'UBL', account: '****2267', avatar: 'UR', color: 'bg-purple-500' },
  { id: 'b4', name: 'Fatima Noor', bank: 'MCB', account: '****6691', avatar: 'FN', color: 'bg-amber-500' },
  { id: 'b5', name: 'Bilal Sheikh', bank: 'Allied', account: '****3312', avatar: 'BS', color: 'bg-teal-500' },
]

export function formatPKR(amount) {
  return new Intl.NumberFormat('en-PK', { style: 'currency', currency: 'PKR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount)
}

export function getCategorySpending(transactions) {
  const spending = {}
  transactions
    .filter(t => t.type === 'debit' && t.status === 'completed')
    .forEach(t => {
      spending[t.category] = (spending[t.category] || 0) + t.amount
    })
  return Object.entries(spending)
    .map(([name, value]) => ({ name, value: Math.round(value), color: CATEGORY_COLORS[name] || '#94a3b8' }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 8)
}
