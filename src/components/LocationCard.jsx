import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiArrowRight } from 'react-icons/hi'

export default function LocationCard({ location, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
    >
      <Link
        to={`/properties?location=${encodeURIComponent(location.name)}`}
        className="relative block rounded-2xl overflow-hidden group h-72 sm:h-80"
      >
        <img
          src={location.image}
          alt={`${location.name}, ${location.state}`}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent opacity-90" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <p className="text-accent-light text-xs font-heading font-semibold uppercase tracking-wider mb-1">
            {location.state}
          </p>
          <h3 className="font-heading text-2xl font-bold text-white">{location.name}</h3>
          <div className="flex items-center justify-between mt-3">
            <span className="text-white/70 text-sm">{location.count} Properties</span>
            <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
              <HiArrowRight className="w-4 h-4 text-white group-hover:text-primary transition-colors duration-300" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
