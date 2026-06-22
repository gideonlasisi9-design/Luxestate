import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem('luxestate_favorites')
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('luxestate_favorites', JSON.stringify(favorites))
    } catch {
      // localStorage unavailable
    }
  }, [favorites])

  const addFavorite = useCallback((property) => {
    setFavorites(prev => {
      if (prev.find(p => p.id === property.id)) return prev
      return [...prev, property]
    })
  }, [])

  const removeFavorite = useCallback((propertyId) => {
    setFavorites(prev => prev.filter(p => p.id !== propertyId))
  }, [])

  const toggleFavorite = useCallback((property) => {
    setFavorites(prev => {
      const exists = prev.find(p => p.id === property.id)
      if (exists) return prev.filter(p => p.id !== property.id)
      return [...prev, property]
    })
  }, [])

  const isFavorite = useCallback((propertyId) => {
    return favorites.some(p => p.id === propertyId)
  }, [favorites])

  const clearFavorites = useCallback(() => {
    setFavorites([])
  }, [])

  return (
    <FavoritesContext.Provider value={{
      favorites,
      addFavorite,
      removeFavorite,
      toggleFavorite,
      isFavorite,
      clearFavorites,
      count: favorites.length,
    }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider')
  return ctx
}
