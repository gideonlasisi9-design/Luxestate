import { motion } from 'framer-motion'
import { HiHeart } from 'react-icons/hi'
import { useFavorites } from '../context/FavoritesContext'

export default function FavoriteButton({ property, size = 'md', className = '' }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const active = isFavorite(property.id)

  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  }

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  }

  return (
    <motion.button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggleFavorite(property)
      }}
      whileTap={{ scale: 0.85 }}
      className={`${sizes[size]} rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md hover:bg-white transition-colors duration-200 ${className}`}
      aria-label={active ? `Remove ${property.title} from favorites` : `Add ${property.title} to favorites`}
      aria-pressed={active}
    >
      <motion.div
        animate={active ? { scale: [1, 1.3, 1] } : { scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <HiHeart
          className={`${iconSizes[size]} transition-colors duration-200 ${
            active ? 'text-accent fill-accent' : 'text-primary/40'
          }`}
          style={{ fill: active ? '#D4AF37' : 'none', stroke: active ? '#D4AF37' : 'currentColor', strokeWidth: active ? 0 : 1.5 }}
        />
      </motion.div>
    </motion.button>
  )
}
