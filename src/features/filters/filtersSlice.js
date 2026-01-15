import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  searchQuery: '',
  selectedCategory: 'all',
  sortOrder: 'default',
}

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload
    },
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload
    },
    resetFilters: (state) => {
      state.searchQuery = ''
      state.selectedCategory = 'all'
      state.sortOrder = 'default'
    },
  },
})

export const {
  setSearchQuery,
  setSelectedCategory,
  setSortOrder,
  resetFilters,
} = filtersSlice.actions

export default filtersSlice.reducer
