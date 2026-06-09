import { createSlice } from '@reduxjs/toolkit'

const stored = localStorage.getItem('banking_theme') || 'dark'
if (stored === 'dark') document.documentElement.classList.add('dark')

const themeSlice = createSlice({
  name: 'theme',
  initialState: { mode: stored, language: localStorage.getItem('banking_lang') || 'en' },
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === 'dark' ? 'light' : 'dark'
      localStorage.setItem('banking_theme', state.mode)
      if (state.mode === 'dark') document.documentElement.classList.add('dark')
      else document.documentElement.classList.remove('dark')
    },
    setTheme(state, { payload }) {
      state.mode = payload
      localStorage.setItem('banking_theme', payload)
      if (payload === 'dark') document.documentElement.classList.add('dark')
      else document.documentElement.classList.remove('dark')
    },
    setLanguage(state, { payload }) {
      state.language = payload
      localStorage.setItem('banking_lang', payload)
    },
  },
})

export const { toggleTheme, setTheme, setLanguage } = themeSlice.actions
export default themeSlice.reducer
