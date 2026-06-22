import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiOutlineLocationMarker } from 'react-icons/hi'
import { TbBed, TbBath, TbRulerMeasure } from 'react-icons/tb'
import FavoriteButton from './FavoriteButton'
import { formatPrice, getStatusColor, getStatusLabel, formatSqft } from '../utils'

export default function PropertyCard({ property, index = 0, listView = false }) {
  if (listView) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
      >
        <Link
          to={`/properties/${property.slug}`}
          className="card flex flex-col sm:flex-row overflow-hidden group"
        >
          <div className="relative sm:w-72 shrink-0 overflow-hidden">
            <img
              src={property.images[0]}
              alt={`${property.title} exterior view`}
              loading="lazy"
              className="w-full h-56 sm:h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className={`tag absolute top-3 left-3 ${getStatusColor(property.status)}`}>
              {getStatusLabel(property.status)}
            </span>
            <FavoriteButton property={property} size="sm" className="absolute top-3 right-3" />
          </div>
          <div className="flex-1 p-6 flex flex-col">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="overline mb-1">{property.type.toUpperCase()}</p>
                <h3 className="font-heading text-xl font-bold text-primary group-hover:text-accent-dark transition-colors duration-200">
                  {property.title}
                </h3>
              </div>
              <p className="font-heading text-xl font-bold text-primary shrink-0">
                {formatPrice(property.price, property.priceLabel)}
              </p>
            </div>
            <p className="flex items-center gap-1.5 text-text-muted text-sm mt-2">
              <HiOutlineLocationMarker className="w-4 h-4 text-accent shrink-0" />
              {property.address}, {property.city}, {property.state}
            </p>
            <p className="text-text-muted text-sm mt-3 line-clamp-2 flex-1">
              {property.description.split('\n')[0]}
            </p>
            <div className="flex items-center gap-6 mt-4 pt-4 border-t border-border-color text-sm text-text-main">
              <span className="flex items-center gap-1.5"><TbBed className="w-4 h-4 text-accent" />{property.bedrooms} Beds</span>
              <span className="flex items-center gap-1.5"><TbBath className="w-4 h-4 text-accent" />{property.bathrooms} Baths</span>
              <span className="flex items-center gap-1.5"><TbRulerMeasure className="w-4 h-4 text-accent" />{formatSqft(property.sqft)} sqft</span>
            </div>
          </div>
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
    >
      <Link
        to={`/properties/${property.slug}`}
        className="card overflow-hidden group block h-full flex flex-col"
      >
        <div className="relative overflow-hidden aspect-[4/3]">
          <img
            src={property.images[0]}
            alt={`${property.title} exterior view`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <span className={`tag absolute top-3 left-3 ${getStatusColor(property.status)}`}>
            {getStatusLabel(property.status)}
          </span>
          <FavoriteButton property={property} size="sm" className="absolute top-3 right-3" />
          {property.newListing && (
            <span className="tag absolute bottom-3 left-3 bg-primary text-white">
              New
            </span>
          )}
        </div>
        <div className="p-5 flex flex-col flex-1">
          <p className="overline mb-1.5">{property.location}</p>
          <h3 className="font-heading text-lg font-bold text-primary group-hover:text-accent-dark transition-colors duration-200 line-clamp-1">
            {property.title}
          </h3>
          <p className="flex items-center gap-1.5 text-text-muted text-sm mt-1.5">
            <HiOutlineLocationMarker className="w-4 h-4 text-accent shrink-0" />
            <span className="line-clamp-1">{property.city}, {property.state}</span>
          </p>
          <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border-color text-sm text-text-main">
            <span className="flex items-center gap-1.5"><TbBed className="w-4 h-4 text-accent" />{property.bedrooms}</span>
            <span className="flex items-center gap-1.5"><TbBath className="w-4 h-4 text-accent" />{property.bathrooms}</span>
            <span className="flex items-center gap-1.5"><TbRulerMeasure className="w-4 h-4 text-accent" />{formatSqft(property.sqft)}</span>
          </div>
          <p className="font-heading text-xl font-bold text-primary mt-3">
            {formatPrice(property.price, property.priceLabel)}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}
