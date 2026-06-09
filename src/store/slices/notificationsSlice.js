import { createSlice } from '@reduxjs/toolkit'
import { generateNotifications } from '../../utils/mockData'

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: { items: generateNotifications(), loading: false },
  reducers: {
    markAsRead(state, { payload }) {
      const n = state.items.find(i => i.id === payload)
      if (n) n.read = true
    },
    markAllAsRead(state) { state.items.forEach(n => (n.read = true)) },
    addNotification(state, { payload }) { state.items.unshift(payload) },
    removeNotification(state, { payload }) {
      state.items = state.items.filter(i => i.id !== payload)
    },
  },
})

export const { markAsRead, markAllAsRead, addNotification, removeNotification } = notificationsSlice.actions
export default notificationsSlice.reducer
