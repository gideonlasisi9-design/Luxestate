import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiAdjustments, HiViewGrid, HiViewList, HiX } from 'react-icons/hi'
import PropertyGrid from '../components/PropertyGrid'
import FilterSidebar from '../components/FilterSidebar'
import { useSearch } from '../context/SearchContext'
import { useProperties } from '../hooks/useProperties'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { SORT_OPTIONS } from '../constants'

export default function Properties() {
  useDocumentTitle('Properties')
  const { filters, updateFilter, view, setView } = useSearch()
  const { properties } = useProperties()
  const [searchParams] = useSearchParams()
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  useEffect(() => {
    const q = searchParams.get('q')
    const type = searchParams.get('type')
    const location = searchParams.get('location')
    const updates = {}
    if (q) updates.query = q
    if (type) updates.type = type
    if (location) updates.location = location
    if (Object.keys(updates).length) updateFilter && Object.entries(updates).forEach(([k, v]) => updateFilter(k, v))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <div className="page-hero">
        <div className="container-custom relative z-10 text-center">
          <p className="overline mb-3">{properties.length} Properties Available</p>
          <h1 className="font-heading text-3xl md:text-5xl font-bold text-white">
            Discover Your Next Address
          </h1>
        </div>
      </div>

      <div className="container-custom py-10 md:py-14">
        <div className="flex gap-8">
          <FilterSidebar isOpen={mobileFiltersOpen} onClose={() => setMobileFiltersOpen(false)} />

          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-white border border-border-color rounded-lg text-sm font-medium text-text-main"
              >
                <HiAdjustments className="w-4 h-4 text-accent" /> Filters
              </button>

              <p className="text-text-muted text-sm hidden sm:block">
                Showing <span className="font-semibold text-primary">{properties.length}</span> results
              </p>

              <div className="flex items-center gap-3 ml-auto">
                <label htmlFor="sort-select" className="sr-only">Sort by</label>
                <select
                  id="sort-select"
                  value={filters.sort}
                  onChange={(e) => updateFilter('sort', e.target.value)}
                  className="px-3 py-2.5 bg-white border border-border-color rounded-lg text-sm font-medium text-text-main appearance-none cursor-pointer focus:border-accent transition-colors"
                >
                  {SORT_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>

                <div className="flex items-center bg-white border border-border-color rounded-lg p-1">
                  <button
                    onClick={() => setView('grid')}
                    aria-label="Grid view"
                    aria-pressed={view === 'grid'}
                    className={`p-2 rounded-md transition-colors ${view === 'grid' ? 'bg-primary text-white' : 'text-text-muted hover:bg-surface'}`}
                  >
                    <HiViewGrid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setView('list')}
                    aria-label="List view"
                    aria-pressed={view === 'list'}
                    className={`p-2 rounded-md transition-colors ${view === 'list' ? 'bg-primary text-white' : 'text-text-muted hover:bg-surface'}`}
                  >
                    <HiViewList className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active filter chips */}
            {(filters.query || filters.type !== 'all' || filters.location !== 'all') && (
              <div className="flex items-center gap-2 mb-6 flex-wrap">
                {filters.query && (
                  <Chip label={`"${filters.query}"`} onRemove={() => updateFilter('query', '')} />
                )}
                {filters.type !== 'all' && (
                  <Chip label={filters.type} onRemove={() => updateFilter('type', 'all')} />
                )}
                {filters.location !== 'all' && (
                  <Chip label={filters.location} onRemove={() => updateFilter('location', 'all')} />
                )}
              </div>
            )}

            <motion.div
              key={view}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <PropertyGrid properties={properties} view={view} />
            </motion.div>
          </div>
        </div>
      </div>
    </>
  )
}

function Chip({ label, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent/10 text-accent-dark rounded-full text-xs font-semibold font-heading capitalize">
      {label}
      <button onClick={onRemove} aria-label={`Remove filter ${label}`}>
        <HiX className="w-3.5 h-3.5" />
      </button>
    </span>
  )
}
