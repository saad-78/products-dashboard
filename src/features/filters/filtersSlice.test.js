import filtersReducer, {
  setSearchQuery,
  setSelectedCategory,
  setSortOrder,
  resetFilters,
} from './filtersSlice'

describe('filtersSlice', () => {
  const initialState = {
    searchQuery: '',
    selectedCategory: 'all',
    sortOrder: 'default',
  }

  test('should return initial state', () => {
    expect(filtersReducer(undefined, {})).toEqual(initialState)
  })

  test('setSearchQuery should update searchQuery', () => {
    const action = setSearchQuery('test')
    expect(filtersReducer(initialState, action)).toEqual({
      ...initialState,
      searchQuery: 'test',
    })
  })

  test('setSelectedCategory should update selectedCategory', () => {
    const action = setSelectedCategory('electronics')
    expect(filtersReducer(initialState, action)).toEqual({
      ...initialState,
      selectedCategory: 'electronics',
    })
  })

  test('setSortOrder should update sortOrder', () => {
    const action = setSortOrder('price-desc')
    expect(filtersReducer(initialState, action)).toEqual({
      ...initialState,
      sortOrder: 'price-desc',
    })
  })

  test('resetFilters should reset all filters to default', () => {
    const state = {
      searchQuery: 'test',
      selectedCategory: 'electronics',
      sortOrder: 'price-desc',
    }
    expect(filtersReducer(state, resetFilters())).toEqual(initialState)
  })

  test('should handle multiple filter changes', () => {
    let state = initialState
    state = filtersReducer(state, setSearchQuery('shirt'))
    state = filtersReducer(state, setSelectedCategory("men's clothing"))
    state = filtersReducer(state, setSortOrder('price-asc'))

    expect(state).toEqual({
      searchQuery: 'shirt',
      selectedCategory: "men's clothing",
      sortOrder: 'price-asc',
    })
  })

  test('should handle empty search query', () => {
    const state = { ...initialState, searchQuery: 'previous search' }
    const action = setSearchQuery('')
    expect(filtersReducer(state, action)).toEqual({
      ...initialState,
      searchQuery: '',
    })
  })
})
