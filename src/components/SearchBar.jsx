import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiSearch, HiLocationMarker, HiHome, HiCurrencyDollar } from 'react-icons/hi'
import { PROPERTY_TYPES, PRICE_RANGES } from '../constants'

export default function SearchBar({ floating = true }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [type, setType] = useState('all')
  const [priceRange, setPriceRange] = useState('any')

  const handleSubmit = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (query) params.set('q', query)
    if (type !== 'all') params.set('type', type)
    if (priceRange !== 'any') params.set('price', priceRange)
    navigate(`/properties?${params.toString()}`)
  }

  return (
    <motion.div
      initial={floating ? { opacity: 0, y: 40 } : false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={floating ? '-mt-20 relative z-20' : ''}
    >
      <div className="container-custom">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-luxury p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto] gap-3 items-end"
          role="search"
          aria-label="Property search"
        >
          <div>
            <label htmlFor="search-query" className="label">Location or Keyword</label>
            <div className="relative">
              <HiLocationMarker className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-accent" />
              <input
                id="search-query"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="City, neighborhood, or property name"
                className="input-field pl-11"
              />
            </div>
          </div>

          <div>
            <label htmlFor="search-type" className="label">Property Type</label>
            <div className="relative">
              <HiHome className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-accent pointer-events-none" />
              <select
                id="search-type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="input-field pl-11 appearance-none cursor-pointer"
              >
                {PROPERTY_TYPES.map(t => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="search-price" className="label">Price Range</label>
            <div className="relative">
              <HiCurrencyDollar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-accent pointer-events-none" />
              <select
                id="search-price"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="input-field pl-11 appearance-none cursor-pointer"
              >
                {PRICE_RANGES.map(p => (
                  <option key={p.value} value={p.value}>{p.label}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary justify-center h-[46px] sm:col-span-2 lg:col-span-1"
            aria-label="Search properties"
          >
            <HiSearch className="w-5 h-5" />
            <span>Search</span>
          </button>
        </form>
      </div>
    </motion.div>
  )
}
