import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiArrowRight, HiShieldCheck, HiSparkles, HiGlobeAlt, HiOutlineUserGroup } from 'react-icons/hi'
import Hero from '../components/Hero'
import SearchBar from '../components/SearchBar'
import PropertyGrid from '../components/PropertyGrid'
import LocationCard from '../components/LocationCard'
import StatsSection from '../components/StatsSection'
import Testimonials from '../components/Testimonials'
import Newsletter from '../components/Newsletter'
import Button from '../components/Button'
import { useProperties } from '../hooks/useProperties'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { LOCATIONS, CATEGORIES } from '../constants'

const WHY_CHOOSE_US = [
  {
    icon: HiShieldCheck,
    title: 'Verified Listings',
    text: 'Every property is personally vetted and verified by our team before it ever reaches you.',
  },
  {
    icon: HiSparkles,
    title: 'Curated Excellence',
    text: 'We accept only properties that meet our exacting standards for quality and distinction.',
  },
  {
    icon: HiGlobeAlt,
    title: 'Global Reach',
    text: 'Access to exclusive listings across major luxury markets worldwide, including off-market gems.',
  },
  {
    icon: HiOutlineUserGroup,
    title: 'Dedicated Experts',
    text: 'Work with seasoned specialists who understand the nuance of high-value transactions.',
  },
]

export default function Home() {
  useDocumentTitle('Home')
  const { featured } = useProperties()

  return (
    <>
      <Hero />
      <SearchBar />

      {/* Featured Properties */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="overline mb-3">Handpicked Selection</p>
              <h2 className="section-title">Featured Properties</h2>
              <p className="section-subtitle">
                A curated showcase of our most extraordinary current listings, selected for their
                architecture, location, and lifestyle.
              </p>
            </div>
            <Link to="/properties" className="hidden sm:inline-flex items-center gap-2 text-accent-dark font-heading font-semibold text-sm hover:gap-3 transition-all duration-200 shrink-0">
              View All Properties <HiArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <PropertyGrid properties={featured} />
          <div className="text-center mt-10 sm:hidden">
            <Button to="/properties" variant="secondary">View All Properties</Button>
          </div>
        </div>
      </section>

      {/* Popular Locations */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="overline mb-3">Where to Look</p>
            <h2 className="section-title">Popular Locations</h2>
            <p className="section-subtitle mx-auto">
              Explore the world's most desirable addresses, each offering a distinct lifestyle and character.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOCATIONS.map((location, i) => (
              <LocationCard key={location.name} location={location} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="overline mb-3">Browse by Type</p>
            <h2 className="section-title">Property Categories</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <Link
                  to={`/properties?type=${cat.name.toLowerCase().replace(/s$/, '')}`}
                  className="card flex flex-col items-center text-center p-6 hover-lift group"
                >
                  <span className="text-3xl mb-3" aria-hidden="true">{cat.icon}</span>
                  <p className="font-heading font-semibold text-primary text-sm group-hover:text-accent-dark transition-colors">{cat.name}</p>
                  <p className="text-text-light text-xs mt-1">{cat.count} listings</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-primary relative overflow-hidden">
        <div className="absolute top-1/2 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="container-custom relative z-10">
          <div className="text-center mb-14">
            <p className="overline mb-3">The LuxEstate Difference</p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white">Why Choose Us</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_CHOOSE_US.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-accent/15 flex items-center justify-center mx-auto mb-5">
                  <item.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-heading text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />
      <Testimonials />
      <Newsletter />
    </>
  )
}
