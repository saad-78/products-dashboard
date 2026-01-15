import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../features/products/productsSlice'
import {
  setSearchQuery,
  setSelectedCategory,
  setSortOrder,
  resetFilters,
} from '../features/filters/filtersSlice'
import ProductCard from '../components/ProductCard'
import LoadingSpinner from '../components/UI/LoadingSpinner'
import ErrorMessage from '../components/UI/ErrorMessage'
import debounce from 'lodash.debounce'

const CATEGORIES = [
  { value: 'all', label: 'All Categories' },
  { value: "men's clothing", label: "Men's Clothing" },
  { value: "women's clothing", label: "Women's Clothing" },
  { value: 'jewelery', label: 'Jewelery' },
  { value: 'electronics', label: 'Electronics' },
]

const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating-desc', label: 'Rating: High to Low' },
]

const HomePage = () => {
  const dispatch = useDispatch()
  const { items: products, status, error } = useSelector((state) => state.products)
  const { searchQuery, selectedCategory, sortOrder } = useSelector((state) => state.filters)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts())
    }
  }, [status, dispatch])

  const handleSearchChange = useMemo(
    () =>
      debounce((query) => {
        dispatch(setSearchQuery(query))
      }, 500),
    [dispatch]
  )

  const handleRetry = () => {
    dispatch(fetchProducts())
  }

  const filteredProducts = useMemo(() => {
    let result = [...products]

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (product) =>
          product.title.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query)
      )
    }

    if (selectedCategory !== 'all') {
      result = result.filter((product) => product.category === selectedCategory)
    }

    if (sortOrder === 'price-asc') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortOrder === 'price-desc') {
      result.sort((a, b) => b.price - a.price)
    } else if (sortOrder === 'rating-desc') {
      result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
    }

    return result
  }, [products, searchQuery, selectedCategory, sortOrder])

  const handleResetFilters = () => {
    dispatch(resetFilters())
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Products</h1>
        <p className="text-gray-500">
          Browse our collection of {products.length} products
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-4 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
              Search
            </label>
            <input
              type="text"
              id="search"
              placeholder="Search products..."
              className="input-field"
              onChange={(e) => handleSearchChange(e.target.value)}
              defaultValue={searchQuery}
            />
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              id="category"
              className="input-field"
              value={selectedCategory}
              onChange={(e) => dispatch(setSelectedCategory(e.target.value))}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sort" className="block text-sm font-medium text-gray-700 mb-1">
              Sort By
            </label>
            <select
              id="sort"
              className="input-field"
              value={sortOrder}
              onChange={(e) => dispatch(setSortOrder(e.target.value))}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {(searchQuery || selectedCategory !== 'all' || sortOrder !== 'default') && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <button
              onClick={handleResetFilters}
              className="text-sm text-primary hover:text-blue-700 font-medium"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {status === 'loading' && <LoadingSpinner />}

      {status === 'failed' && (
        <ErrorMessage message={error || 'Failed to load products'} onRetry={handleRetry} />
      )}

      {status === 'succeeded' && (
        <>
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <svg
                className="w-16 h-16 text-gray-300 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-500">
                Try adjusting your search or filter criteria
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default HomePage
