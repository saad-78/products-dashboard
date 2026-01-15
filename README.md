# Product Dashboard

A modern, responsive product dashboard built with React, Redux Toolkit, and testing libraries. This application allows users to browse products, search, filter, sort, and manage their favorites.

## Features

- **Product Listing**: Browse products in a responsive grid layout
- **Search**: Real-time search with debounced input (500ms delay)
- **Filter**: Filter products by category (All, Men's Clothing, Women's Clothing, Jewelery, Electronics)
- **Sort**: Sort by price (low to high, high to low) and rating
- **Product Details**: View detailed product information on a dedicated page
- **Favorites**: Add and remove products from favorites with localStorage persistence
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Accessibility**: Semantic HTML and ARIA labels for screen readers

## Tech Stack

- **React 18** - Modern UI library with functional components and hooks
- **Redux Toolkit** - State management with slices, thunks, and selectors
- **React Router** - Client-side routing
- **Axios** - HTTP client for API requests
- **Tailwind CSS** - Utility-first CSS framework for styling
- **Jest** - Unit and integration testing framework
- **React Testing Library** - Component testing utilities
- **Vite** - Fast build tool and development server

## Project Structure

```
product-dashboard/
├── src/
│   ├── app/
│   │   └── store.js                 # Redux store configuration
│   ├── features/
│   │   ├── products/
│   │   │   ├── productsSlice.js     # Products async thunks and reducers
│   │   │   └── productsSlice.test.js
│   │   ├── filters/
│   │   │   ├── filtersSlice.js      # Filter state management
│   │   │   └── filtersSlice.test.js
│   │   └── favorites/
│   │       ├── favoritesSlice.js    # Favorites with localStorage
│   │       └── favoritesSlice.test.js
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Header.jsx           # Navigation header
│   │   │   └── Footer.jsx           # Site footer
│   │   ├── ProductCard.jsx          # Product card component
│   │   ├── LoadingSpinner.jsx       # Loading indicator
│   │   └── ErrorMessage.jsx         # Error display component
│   ├── pages/
│   │   ├── HomePage.jsx             # Product listing with filters
│   │   ├── ProductDetailPage.jsx    # Individual product view
│   │   └── FavoritesPage.jsx        # User's saved products
│   ├── styles/
│   │   └── index.css                # Global styles with Tailwind
│   ├── utils/
│   │   ├── test-utils.jsx           # Test helpers and utilities
│   │   └── __mocks__/
│   │       └── fileMock.js          # File mock for tests
│   ├── App.jsx                      # Main app component
│   └── main.jsx                     # Entry point
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── jest.config.js
├── jest.setup.js
├── babel.config.json
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd product-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

Build the application for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Testing

Run all tests with coverage:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

### Test Coverage

The project includes:
- **Unit Tests**: Redux slice reducers, actions, and thunks
- **Component Tests**: ProductCard, HomePage, and other components
- **Integration Tests**: Full user flows (search, filter, favorite)

## API

This project uses the [Fake Store API](https://fakestoreapi.com) for product data:

- `GET /products` - Fetch all products
- `GET /products/{id}` - Fetch single product by ID

## Key Implementation Details

### State Management

The application uses Redux Toolkit with three main slices:

1. **productsSlice**: Manages product data, loading states, and errors
2. **filtersSlice**: Handles search query, category, and sort order
3. **favoritesSlice**: Manages favorited products with localStorage persistence

### Performance Optimizations

- **Debounced Search**: 500ms debounce on search input to prevent excessive re-renders
- **Lazy Loading**: Images use lazy loading for better performance
- **Memoized Selectors**: Filtered products are memoized using useMemo

### Accessibility Features

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus indicators
- Screen reader friendly content

## Deployment

This application can be deployed to various platforms:

### Vercel
1. Push code to GitHub
2. Import repository in Vercel
3. Vercel automatically detects Vite configuration
4. Deploy

### Netlify
1. Push code to GitHub
2. Import repository in Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Deploy

### Render
1. Create new Web Service
2. Connect GitHub repository
3. Set build command: `npm run build`
4. Set start command: `npm run preview` (or use the built files)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- [Fake Store API](https://fakestoreapi.com) for providing test product data
- [Tailwind CSS](https://tailwindcss.com) for the utility-first CSS framework
- [React](https://reactjs.org) for the UI library
- [Redux Toolkit](https://redux-toolkit.js.org) for state management
