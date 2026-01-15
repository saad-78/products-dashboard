import { createSlice } from '@reduxjs/toolkit'

const loadFavoritesFromStorage = () => {
  try {
    const stored = localStorage.getItem('favorites')
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

const saveFavoritesToStorage = (favorites) => {
  try {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  } catch (error) {
    console.error('Failed to save favorites to localStorage:', error)
  }
}

const initialState = {
  items: loadFavoritesFromStorage(),
}

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const productId = action.payload
      const index = state.items.findIndex((item) => item.id === productId)
      
      if (index !== -1) {
        state.items.splice(index, 1)
      } else {
        state.items.push(action.payload)
      }
      
      saveFavoritesToStorage(state.items)
    },
    removeFavorite: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
      saveFavoritesToStorage(state.items)
    },
    clearFavorites: (state) => {
      state.items = []
      localStorage.removeItem('favorites')
    },
  },
})

export const { toggleFavorite, removeFavorite, clearFavorites } = favoritesSlice.actions
export default favoritesSlice.reducer
