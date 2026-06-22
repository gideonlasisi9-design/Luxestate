import { motion } from 'framer-motion'
import { HiHeart, HiOutlineTrash } from 'react-icons/hi'
import PropertyGrid from '../components/PropertyGrid'
import EmptyState from '../components/EmptyState'
import { useFavorites } from '../context/FavoritesContext'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Favorites() {
  useDocumentTitle('Favorites')
  const { favorites, clearFavorites } = useFavorites()

  return (
    <div className="pt-24 md:pt-28 pb-20">
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <p className="overline mb-3">Your Collection</p>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary flex items-center gap-3">
              <HiHeart className="w-8 h-8 text-accent" /> Saved Properties
            </h1>
            <p className="text-text-muted mt-2">
              {favorites.length} {favorites.length === 1 ? 'property' : 'properties'} saved for later
            </p>
          </div>
          {favorites.length > 0 && (
            <button
              onClick={clearFavorites}
              className="flex items-center gap-2 px-5 py-2.5 border border-border-color rounded-lg text-sm font-medium text-text-muted hover:text-red-600 hover:border-red-200 transition-colors duration-200 shrink-0"
            >
              <HiOutlineTrash className="w-4 h-4" /> Clear All
            </button>
          )}
        </div>

        {favorites.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <EmptyState
              icon={HiHeart}
              title="No saved properties yet"
              message="Browse our collection of extraordinary properties and tap the heart icon to save your favorites here."
              actionLabel="Browse Properties"
              actionTo="/properties"
            />
          </motion.div>
        ) : (
          <PropertyGrid properties={favorites} />
        )}
      </div>
    </div>
  )
}
