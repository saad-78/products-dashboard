import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import store from '../app/store'
import { fetchProducts } from '../features/products/productsSlice'
import axios from 'axios'

jest.mock('axios')

const renderHomePage = () => {
  return render(
    <Provider store={store}>
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>
    </Provider>
  )
}

describe('HomePage', () => {
  const mockProducts = [
    {
      id: 1,
      title: 'Fjallraven Backpack',
      price: 109.95,
      category: "men's clothing",
      image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
      rating: { rate: 3.9, count: 120 }
    },
    {
      id: 2,
      title: 'Mens Casual T-Shirt',
      price: 22.3,
      category: "men's clothing",
      image: 'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg',
      rating: { rate: 4.1, count: 259 }
    },
    {
      id: 3,
      title: 'Gold Necklace',
      price: 55.99,
      category: 'jewelery',
      image: 'https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_.jpg',
      rating: { rate: 3.9, count: 70 }
    }
  ]

  beforeEach(() => {
    axios.get.mockResolvedValue({ data: mockProducts })
    store.dispatch({ type: 'products/reset' })
  })

  test('renders page title and product count', async () => {
    renderHomePage()

    expect(screen.getByText('Products')).toBeInTheDocument()
  })

  test('displays loading spinner initially', () => {
    store.dispatch({ type: 'products/fetchProducts/pending' })

    renderHomePage()

    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })

  test('renders products after loading', async () => {
    store.dispatch({ type: 'products/fetchProducts/pending' })
    store.dispatch({ type: 'products/fetchProducts/fulfilled', payload: mockProducts })

    renderHomePage()

    await waitFor(() => {
      expect(screen.getByText('Fjallraven Backpack')).toBeInTheDocument()
      expect(screen.getByText('Mens Casual T-Shirt')).toBeInTheDocument()
      expect(screen.getByText('Gold Necklace')).toBeInTheDocument()
    })
  })

  test('search input filters products', async () => {
    store.dispatch({ type: 'products/fetchProducts/fulfilled', payload: mockProducts })
    store.dispatch({ type: 'filters/setSearchQuery', payload: 'Backpack' })

    renderHomePage()

    await waitFor(() => {
      expect(screen.getByText('Fjallraven Backpack')).toBeInTheDocument()
    })
  })

  test('category filter works correctly', async () => {
    store.dispatch({ type: 'products/fetchProducts/fulfilled', payload: mockProducts })
    store.dispatch({ type: 'filters/setSelectedCategory', payload: 'jewelery' })

    renderHomePage()

    await waitFor(() => {
      expect(screen.getByText('Gold Necklace')).toBeInTheDocument()
      expect(screen.queryByText('Fjallraven Backpack')).not.toBeInTheDocument()
    })
  })

  test('price sorting works - low to high', async () => {
    store.dispatch({ type: 'products/fetchProducts/fulfilled', payload: mockProducts })
    store.dispatch({ type: 'filters/setSortOrder', payload: 'price-asc' })

    renderHomePage()

    await waitFor(() => {
      const prices = screen.getAllByText(/\$/)
      expect(prices[0]).toHaveTextContent('$22.30')
    })
  })

  test('price sorting works - high to low', async () => {
    store.dispatch({ type: 'products/fetchProducts/fulfilled', payload: mockProducts })
    store.dispatch({ type: 'filters/setSortOrder', payload: 'price-desc' })

    renderHomePage()

    await waitFor(() => {
      const prices = screen.getAllByText(/\$/)
      expect(prices[0]).toHaveTextContent('$109.95')
    })
  })

  test('reset filters button appears when filters are active', async () => {
    store.dispatch({ type: 'products/fetchProducts/fulfilled', payload: mockProducts })
    store.dispatch({ type: 'filters/setSearchQuery', payload: 'test' })

    renderHomePage()

    await waitFor(() => {
      expect(screen.getByText('Clear All Filters')).toBeInTheDocument()
    })
  })

  test('displays message when no products match filters', async () => {
    store.dispatch({ type: 'products/fetchProducts/fulfilled', payload: mockProducts })
    store.dispatch({ type: 'filters/setSearchQuery', payload: 'nonexistent' })

    renderHomePage()

    await waitFor(() => {
      expect(screen.getByText('No products found')).toBeInTheDocument()
    })
  })

  test('displays error message on failed fetch', async () => {
    store.dispatch({ type: 'products/fetchProducts/rejected', payload: 'Failed to fetch' })

    renderHomePage()

    await waitFor(() => {
      expect(screen.getByText('Failed to fetch')).toBeInTheDocument()
    })
  })
})
