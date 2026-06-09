import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import themeReducer from './slices/themeSlice'
import notificationsReducer from './slices/notificationsSlice'
import transactionsReducer from './slices/transactionsSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
    notifications: notificationsReducer,
    transactions: transactionsReducer,
  },
})
