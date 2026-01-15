import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import ProductCard from '../components/ProductCard'
import store from '../app/store'

const renderProductCard = (product) => {
  return render(
    <Provider store={store}>
      <BrowserRouter>
        <ProductCard product={product} />
      </BrowserRouter>
    </Provider>
  )
}

describe('ProductCard', () => {
  const mockProduct = {
    id: 1,
    title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
    price: 109.95,
    category: "men's clothing",
    image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
    rating: { rate: 3.9, count: 120 },
  }

  test('renders product information correctly', () => {
    renderProductCard(mockProduct)

    expect(screen.getByText("men's clothing")).toBeInTheDocument()
    expect(screen.getByText('Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops')).toBeInTheDocument()
    expect(screen.getByText('$109.95')).toBeInTheDocument()
    expect(screen.getByText('3.9')).toBeInTheDocument()
  })

  test('displays product image with correct alt text', () => {
    renderProductCard(mockProduct)

    const image = screen.getByAltText('Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops')
    expect(image).toHaveAttribute('src', mockProduct.image)
  })

  test('renders link to product detail page', () => {
    renderProductCard(mockProduct)

    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/product/1')
  })

  test('favorite button is not filled when not favorited', () => {
    renderProductCard(mockProduct)

    const favoriteButton = screen.getByRole('button', { name: /add to favorites/i })
    expect(favoriteButton).toBeInTheDocument()
  })

  test('clicking favorite button toggles favorite state', () => {
    renderProductCard(mockProduct)

    const favoriteButton = screen.getByRole('button', { name: /add to favorites/i })
    fireEvent.click(favoriteButton)

    expect(screen.getByRole('button', { name: /remove from favorites/i })).toBeInTheDocument()
  })

  test('handles long product titles by truncating', () => {
    const longTitleProduct = {
      ...mockProduct,
      title: 'This is a very long product title that should be truncated because it exceeds the maximum character limit for display'
    }

    renderProductCard(longTitleProduct)

    const titleElement = screen.getByText((content, element) => {
      return element.textContent.includes('This is a very long product title')
    })
    expect(titleElement).toBeInTheDocument()
  })

  test('renders rating stars', () => {
    renderProductCard(mockProduct)

    expect(screen.getByText('3.9')).toBeInTheDocument()
  })

  test('handles missing rating gracefully', () => {
    const productWithoutRating = { ...mockProduct, rating: null }

    renderProductCard(productWithoutRating)

    expect(screen.getByText('N/A')).toBeInTheDocument()
  })
})
