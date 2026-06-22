import { useParams, Navigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiOutlineLocationMarker, HiCheckCircle, HiOutlineCalendar,
  HiOutlineHome, HiArrowRight,
} from 'react-icons/hi'
import { TbBed, TbBath, TbRulerMeasure, TbCar, TbStack2 } from 'react-icons/tb'
import PropertyGallery from '../components/PropertyGallery'
import PropertyCard from '../components/PropertyCard'
import FavoriteButton from '../components/FavoriteButton'
import AgentCard from '../components/AgentCard'
import { useProperty, useSimilarProperties } from '../hooks/useProperties'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatFullPrice, formatSqft, getStatusColor, getStatusLabel, getTypeLabel } from '../utils'

export default function PropertyDetails() {
  const { slug } = useParams()
  const property = useProperty(slug)
  const similar = useSimilarProperties(property, 3)
  useDocumentTitle(property?.title)

  if (!property) {
    return <Navigate to="/404" replace />
  }

  const specs = [
    { icon: TbBed, label: 'Bedrooms', value: property.bedrooms },
    { icon: TbBath, label: 'Bathrooms', value: property.bathrooms },
    { icon: TbRulerMeasure, label: 'Square Feet', value: formatSqft(property.sqft) },
    { icon: TbCar, label: 'Garage', value: `${property.garage} cars` },
    { icon: TbStack2, label: 'Lot Size', value: property.lotSize ? `${property.lotSize} acres` : 'N/A' },
    { icon: HiOutlineCalendar, label: 'Year Built', value: property.yearBuilt },
  ]

  return (
    <div className="pt-24 md:pt-28 pb-20">
      <div className="container-custom">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-text-muted mb-6">
          <Link to="/" className="hover:text-accent-dark">Home</Link>
          <span>/</span>
          <Link to="/properties" className="hover:text-accent-dark">Properties</Link>
          <span>/</span>
          <span className="text-text-main font-medium line-clamp-1">{property.title}</span>
        </nav>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className={`tag ${getStatusColor(property.status)}`}>{getStatusLabel(property.status)}</span>
              <span className="tag bg-surface text-text-muted">{getTypeLabel(property.type)}</span>
            </div>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary">{property.title}</h1>
            <p className="flex items-center gap-1.5 text-text-muted mt-2">
              <HiOutlineLocationMarker className="w-5 h-5 text-accent shrink-0" />
              {property.address}, {property.city}, {property.state} {property.zip}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <p className="font-heading text-2xl md:text-3xl font-bold text-primary">
              {formatFullPrice(property.price)}{property.priceLabel}
            </p>
            <FavoriteButton property={property} size="lg" className="!bg-surface shadow-none" />
          </div>
        </div>

        {/* Gallery */}
        <PropertyGallery images={property.images} title={property.title} />

        <div className="flex flex-col lg:flex-row gap-10 mt-10">
          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Quick specs */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 mb-10 p-6 bg-surface rounded-2xl">
              {specs.map(spec => (
                <div key={spec.label} className="text-center">
                  <spec.icon className="w-6 h-6 text-accent mx-auto mb-2" />
                  <p className="font-heading font-bold text-primary text-sm sm:text-base">{spec.value}</p>
                  <p className="text-text-light text-xs mt-0.5">{spec.label}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <section className="mb-10" aria-labelledby="about-heading">
              <h2 id="about-heading" className="font-heading text-2xl font-bold text-primary mb-4">About This Property</h2>
              <div className="text-text-muted leading-relaxed space-y-4">
                {property.description.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </section>

            {/* Amenities */}
            <section className="mb-10" aria-labelledby="amenities-heading">
              <h2 id="amenities-heading" className="font-heading text-2xl font-bold text-primary mb-5">Amenities & Features</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {property.amenities.map(amenity => (
                  <div key={amenity} className="flex items-center gap-2.5 p-3 bg-surface rounded-lg">
                    <HiCheckCircle className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-sm text-text-main font-medium">{amenity}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Pricing details */}
            <section className="mb-10 p-6 bg-primary rounded-2xl" aria-labelledby="pricing-heading">
              <h2 id="pricing-heading" className="font-heading text-xl font-bold text-white mb-5 flex items-center gap-2">
                <HiOutlineHome className="w-5 h-5 text-accent" /> Pricing Details
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-wider font-heading mb-1">List Price</p>
                  <p className="font-heading text-lg font-bold text-accent">{formatFullPrice(property.price)}{property.priceLabel}</p>
                </div>
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-wider font-heading mb-1">Price / Sqft</p>
                  <p className="font-heading text-lg font-bold text-white">${property.pricePerSqft.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-wider font-heading mb-1">Property Tax (est.)</p>
                  <p className="font-heading text-lg font-bold text-white">{formatFullPrice(Math.round(property.price * 0.011))}/yr</p>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="w-full lg:w-80 shrink-0 space-y-6">
            <AgentCard agent={property.agent} compact />
            <div className="card p-6">
              <h3 className="font-heading font-bold text-primary mb-4">Schedule a Tour</h3>
              <p className="text-text-muted text-sm mb-4">Request a private showing at a time that works for you.</p>
              <Link to="/contact" className="btn-primary w-full justify-center">
                Request Showing
              </Link>
            </div>
          </aside>
        </div>

        {/* Similar Properties */}
        {similar.length > 0 && (
          <section className="mt-16" aria-labelledby="similar-heading">
            <div className="flex items-center justify-between mb-8">
              <h2 id="similar-heading" className="font-heading text-2xl font-bold text-primary">Similar Properties</h2>
              <Link to="/properties" className="hidden sm:inline-flex items-center gap-2 text-accent-dark font-heading font-semibold text-sm hover:gap-3 transition-all duration-200">
                View All <HiArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similar.map((p, i) => (
                <PropertyCard key={p.id} property={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
