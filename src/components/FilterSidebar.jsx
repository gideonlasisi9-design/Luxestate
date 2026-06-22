import { motion, AnimatePresence } from 'framer-motion'
import { HiX, HiAdjustments } from 'react-icons/hi'
import { useSearch } from '../context/SearchContext'
import { PROPERTY_TYPES, PROPERTY_STATUS, BEDROOMS, LOCATIONS } from '../constants'

export default function FilterSidebar({ isOpen, onClose }) {
  const { filters, updateFilter, resetFilters } = useSearch()

  const content = (
    <div className="space-y-7">
      <div className="flex items-center justify-between lg:hidden">
        <h3 className="font-heading text-lg font-bold text-primary flex items-center gap-2">
          <HiAdjustments className="w-5 h-5 text-accent" /> Filters
        </h3>
        <button onClick={onClose} aria-label="Close filters" className="p-2 hover:bg-surface rounded-lg">
          <HiX className="w-5 h-5" />
        </button>
      </div>

      <div>
        <label htmlFor="filter-type" className="label">Property Type</label>
        <select
          id="filter-type"
          value={filters.type}
          onChange={(e) => updateFilter('type', e.target.value)}
          className="input-field appearance-none cursor-pointer"
        >
          {PROPERTY_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="filter-status" className="label">Status</label>
        <select
          id="filter-status"
          value={filters.status}
          onChange={(e) => updateFilter('status', e.target.value)}
          className="input-field appearance-none cursor-pointer"
        >
          {PROPERTY_STATUS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="filter-location" className="label">Location</label>
        <select
          id="filter-location"
          value={filters.location}
          onChange={(e) => updateFilter('location', e.target.value)}
          className="input-field appearance-none cursor-pointer"
        >
          <option value="all">All Locations</option>
          {LOCATIONS.map(l => <option key={l.name} value={l.name}>{l.name}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="filter-bedrooms" className="label">Bedrooms</label>
        <div className="grid grid-cols-3 gap-2" role="group" aria-label="Bedrooms filter">
          {BEDROOMS.map(b => (
            <button
              key={b.value}
              type="button"
              onClick={() => updateFilter('bedrooms', b.value)}
              aria-pressed={filters.bedrooms === b.value}
              className={`py-2.5 rounded-lg text-sm font-medium font-heading transition-colors duration-200 ${
                filters.bedrooms === b.value
                  ? 'bg-primary text-white'
                  : 'bg-surface text-text-muted hover:bg-border-color'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="label">Price Range</label>
        <div className="grid grid-cols-2 gap-3">
          <input
            type="number"
            placeholder="Min"
            value={filters.priceMin}
            onChange={(e) => updateFilter('priceMin', e.target.value)}
            className="input-field"
            aria-label="Minimum price"
            min="0"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.priceMax}
            onChange={(e) => updateFilter('priceMax', e.target.value)}
            className="input-field"
            aria-label="Maximum price"
            min="0"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={resetFilters}
        className="w-full text-center text-sm text-accent-dark font-heading font-semibold py-2 hover:underline"
      >
        Clear All Filters
      </button>
    </div>
  )

  return (
    <>
      {/* Desktop */}
      <aside className="hidden lg:block w-72 shrink-0">
        <div className="card p-6 sticky top-24">{content}</div>
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-white z-50 lg:hidden overflow-y-auto p-6"
              role="dialog"
              aria-modal="true"
              aria-label="Filter properties"
            >
              {content}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
