import { useMemo } from 'react'
import { properties } from '../data/properties'
import { useSearch } from '../context/SearchContext'

function matchesBedrooms(propBeds, filterBeds) {
  if (filterBeds === 'any') return true
  return propBeds >= parseInt(filterBeds)
}

function matchesPrice(price, min, max) {
  if (!min && !max) return true
  const numMin = min ? parseFloat(min) : 0
  const numMax = max ? parseFloat(max) : Infinity
  return price >= numMin && price <= numMax
}

function sortProperties(list, sort) {
  const sorted = [...list]
  switch (sort) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price)
    case 'size-desc':
      return sorted.sort((a, b) => b.sqft - a.sqft)
    case 'featured':
      return sorted.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    case 'newest':
    default:
      return sorted.sort((a, b) => b.id - a.id)
  }
}

export function useProperties() {
  const { filters } = useSearch()

  const filtered = useMemo(() => {
    let result = [...properties]

    if (filters.query) {
      const q = filters.query.toLowerCase()
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      )
    }

    if (filters.type && filters.type !== 'all') {
      result = result.filter(p => p.type === filters.type)
    }

    if (filters.status && filters.status !== 'all') {
      result = result.filter(p => p.status === filters.status)
    }

    if (filters.location && filters.location !== 'all') {
      result = result.filter(p =>
        p.location.toLowerCase().replace(/\s+/g, '-') === filters.location ||
        p.location === filters.location
      )
    }

    if (filters.bedrooms && filters.bedrooms !== 'any') {
      result = result.filter(p => matchesBedrooms(p.bedrooms, filters.bedrooms))
    }

    if (filters.priceMin || filters.priceMax) {
      result = result.filter(p => matchesPrice(p.price, filters.priceMin, filters.priceMax))
    }

    return sortProperties(result, filters.sort)
  }, [filters])

  const featured = useMemo(() => properties.filter(p => p.featured), [])
  const newListings = useMemo(() => properties.filter(p => p.newListing), [])

  return { properties: filtered, featured, newListings, all: properties }
}

export function useProperty(slug) {
  return useMemo(() => {
    return properties.find(p => p.slug === slug || p.id === parseInt(slug)) || null
  }, [slug])
}

export function useSimilarProperties(property, limit = 3) {
  return useMemo(() => {
    if (!property) return []
    return properties
      .filter(p => p.id !== property.id && (p.type === property.type || p.location === property.location))
      .slice(0, limit)
  }, [property, limit])
}
