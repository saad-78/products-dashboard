import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'

const Header = () => {
  const location = useLocation()
  const favorites = useSelector((state) => state.favorites.items)
  const favoritesCount = favorites.length

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <svg
              className="w-8 h-8 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            <span className="text-xl font-bold text-gray-900">ShopDash</span>
          </Link>

          <nav className="flex items-center space-x-6">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors duration-200 ${
                location.pathname === '/'
                  ? 'text-primary'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              Products
            </Link>
            <Link
              to="/favorites"
              className={`relative text-sm font-medium transition-colors duration-200 ${
                location.pathname === '/favorites'
                  ? 'text-primary'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              Favorites
              {favoritesCount > 0 && (
                <span className="absolute -top-2 -right-4 bg-accent text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
