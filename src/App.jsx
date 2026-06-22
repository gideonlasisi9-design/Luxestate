import { BrowserRouter } from 'react-router-dom'
import { FavoritesProvider } from './context/FavoritesContext'
import { SearchProvider } from './context/SearchContext'
import AppRoutes from './routes/AppRoutes'
import ScrollToTop from './components/ScrollToTop'

function App() {
  return (
    <BrowserRouter>
      <FavoritesProvider>
        <SearchProvider>
          <ScrollToTop />
          <AppRoutes />
        </SearchProvider>
      </FavoritesProvider>
    </BrowserRouter>
  )
}

export default App
