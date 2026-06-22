import { createContext, useContext, useState, useCallback } from 'react'

const SearchContext = createContext(null)

export const defaultFilters = {
  query: '',
  type: 'all',
  status: 'all',
  location: 'all',
  bedrooms: 'any',
  bathrooms: 'any',
  priceMin: '',
  priceMax: '',
  sort: 'newest',
}

export function SearchProvider({ children }) {
  const [filters, setFilters] = useState(defaultFilters)
  const [view, setView] = useState('grid') // 'grid' | 'list'

  const updateFilter = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }, [])

  const updateFilters = useCallback((newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
  }, [])

  const resetFilters = useCallback(() => {
    setFilters(defaultFilters)
  }, [])

  const setSort = useCallback((sort) => {
    setFilters(prev => ({ ...prev, sort }))
  }, [])

  return (
    <SearchContext.Provider value={{
      filters,
      view,
      setView,
      updateFilter,
      updateFilters,
      resetFilters,
      setSort,
    }}>
      {children}
    </SearchContext.Provider>
  )
}

export function useSearch() {
  const ctx = useContext(SearchContext)
  if (!ctx) throw new Error('useSearch must be used within SearchProvider')
  return ctx
}
