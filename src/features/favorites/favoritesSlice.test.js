import favoritesReducer, {
  toggleFavorite,
  removeFavorite,
  clearFavorites,
} from './favoritesSlice'

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}

Object.defineProperty(global, 'localStorage', {
  value: localStorageMock,
  writable: true,
})

describe('favoritesSlice', () => {
  const initialState = {
    items: [],
  }

  beforeEach(() => {
    localStorageMock.getItem.mockReturnValue(null)
    localStorageMock.setItem.mockClear()
    localStorageMock.removeItem.mockClear()
  })

  test('should return initial state', () => {
    expect(favoritesReducer(undefined, {})).toEqual(initialState)
  })

  test('toggleFavorite should add new product to favorites', () => {
    const product = { id: 1, title: 'Test Product', price: 10 }
    const action = toggleFavorite(product)

    const state = favoritesReducer(initialState, action)

    expect(state.items).toHaveLength(1)
    expect(state.items[0]).toEqual(product)
    expect(localStorageMock.setItem).toHaveBeenCalled()
  })

  test('toggleFavorite should remove product if already favorited', () => {
    const product = { id: 1, title: 'Test Product', price: 10 }
    const stateWithFavorites = { items: [product] }

    const action = toggleFavorite(product)
    const newState = favoritesReducer(stateWithFavorites, action)

    expect(newState.items).toHaveLength(0)
    expect(localStorageMock.setItem).toHaveBeenCalled()
  })

  test('removeFavorite should remove product by id', () => {
    const products = [
      { id: 1, title: 'Product 1', price: 10 },
      { id: 2, title: 'Product 2', price: 20 },
    ]
    const stateWithFavorites = { items: products }

    const action = removeFavorite(1)
    const newState = favoritesReducer(stateWithFavorites, action)

    expect(newState.items).toHaveLength(1)
    expect(newState.items[0].id).toBe(2)
    expect(localStorageMock.setItem).toHaveBeenCalled()
  })

  test('clearFavorites should remove all favorites', () => {
    const stateWithFavorites = {
      items: [
        { id: 1, title: 'Product 1', price: 10 },
        { id: 2, title: 'Product 2', price: 20 },
      ],
    }

    const action = clearFavorites()
    const newState = favoritesReducer(stateWithFavorites, action)

    expect(newState.items).toHaveLength(0)
    expect(localStorageMock.removeItem).toHaveBeenCalledWith('favorites')
  })

  test('should handle multiple add/remove operations', () => {
    let state = initialState

    const product1 = { id: 1, title: 'Product 1', price: 10 }
    const product2 = { id: 2, title: 'Product 2', price: 20 }

    state = favoritesReducer(state, toggleFavorite(product1))
    expect(state.items).toHaveLength(1)

    state = favoritesReducer(state, toggleFavorite(product2))
    expect(state.items).toHaveLength(2)

    state = favoritesReducer(state, toggleFavorite(product1))
    expect(state.items).toHaveLength(1)
    expect(state.items[0].id).toBe(2)
  })

  test('should handle localStorage errors gracefully', () => {
    localStorageMock.setItem.mockImplementation(() => {
      throw new Error('Storage error')
    })

    const product = { id: 1, title: 'Test Product', price: 10 }
    const action = toggleFavorite(product)

    // Should not throw, even with localStorage error
    expect(() => favoritesReducer(initialState, action)).not.toThrow()
    expect(favoritesReducer(initialState, action).items).toHaveLength(1)
  })
})
