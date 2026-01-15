import productsReducer, { fetchProducts, fetchProductById, clearSelectedProduct } from './productsSlice'
import axios from 'axios'

jest.mock('axios')

describe('productsSlice', () => {
  const initialState = {
    items: [],
    selectedProduct: null,
    status: 'idle',
    error: null,
  }

  describe('reducers', () => {
    test('should return initial state', () => {
      expect(productsReducer(undefined, {})).toEqual(initialState)
    })

    test('clearSelectedProduct should set selectedProduct to null', () => {
      const state = {
        ...initialState,
        selectedProduct: { id: 1, title: 'Test Product' }
      }
      expect(productsReducer(state, clearSelectedProduct())).toEqual(initialState)
    })
  })

  describe('async thunks', () => {
    test('fetchProducts should fetch products successfully', async () => {
      const mockProducts = [
        { id: 1, title: 'Product 1', price: 10 },
        { id: 2, title: 'Product 2', price: 20 },
      ]
      axios.get.mockResolvedValue({ data: mockProducts })

      const dispatch = jest.fn()
      const thunk = fetchProducts()

      await thunk(dispatch)

      const { calls } = dispatch.mock
      expect(calls.length).toBe(2)
      expect(calls[0][0].type).toBe('products/fetchProducts/pending')
      expect(calls[1][0].type).toBe('products/fetchProducts/fulfilled')
      expect(calls[1][0].payload).toEqual(mockProducts)
    })

    test('fetchProducts should handle errors', async () => {
      axios.get.mockRejectedValue(new Error('Network error'))

      const dispatch = jest.fn()
      const thunk = fetchProducts()

      await thunk(dispatch)

      const { calls } = dispatch.mock
      expect(calls.length).toBe(2)
      expect(calls[0][0].type).toBe('products/fetchProducts/pending')
      expect(calls[1][0].type).toBe('products/fetchProducts/rejected')
    })

    test('fetchProductById should fetch single product successfully', async () => {
      const mockProduct = { id: 1, title: 'Product 1', price: 10 }
      axios.get.mockResolvedValue({ data: mockProduct })

      const dispatch = jest.fn()
      const thunk = fetchProductById(1)

      await thunk(dispatch)

      const { calls } = dispatch.mock
      expect(calls.length).toBe(2)
      expect(calls[0][0].type).toBe('products/fetchProductById/pending')
      expect(calls[1][0].type).toBe('products/fetchProductById/fulfilled')
      expect(calls[1][0].payload).toEqual(mockProduct)
    })

    test('fetchProductById should handle errors', async () => {
      axios.get.mockRejectedValue(new Error('Network error'))

      const dispatch = jest.fn()
      const thunk = fetchProductById(1)

      await thunk(dispatch)

      const { calls } = dispatch.mock
      expect(calls.length).toBe(2)
      expect(calls[0][0].type).toBe('products/fetchProductById/pending')
      expect(calls[1][0].type).toBe('products/fetchProductById/rejected')
    })
  })

  describe('state transitions', () => {
    test('should handle fetchProducts pending', () => {
      const action = { type: fetchProducts.pending.type }
      expect(productsReducer(initialState, action)).toEqual({
        ...initialState,
        status: 'loading',
        error: null,
      })
    })

    test('should handle fetchProducts fulfilled', () => {
      const products = [{ id: 1, title: 'Product 1' }]
      const action = { type: fetchProducts.fulfilled.type, payload: products }
      expect(productsReducer(initialState, action)).toEqual({
        ...initialState,
        items: products,
        status: 'succeeded',
      })
    })

    test('should handle fetchProducts rejected', () => {
      const action = { type: fetchProducts.rejected.type, payload: 'Error' }
      expect(productsReducer(initialState, action)).toEqual({
        ...initialState,
        status: 'failed',
        error: 'Error',
      })
    })
  })
})
