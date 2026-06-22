import { motion } from 'framer-motion'
import { HiOutlineArrowDown } from 'react-icons/hi'
import Button from './Button'

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
          alt="Luxury estate with infinity pool overlooking the ocean at sunset"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="overline text-accent-light mb-6 inline-block"
        >
          Extraordinary Properties, Extraordinary Lives
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white text-balance max-w-4xl mx-auto leading-tight"
        >
          Find Your Place in the World's
          <span className="block text-accent mt-2">Most Coveted Addresses</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="text-white/80 text-lg max-w-xl mx-auto mt-6 font-body"
        >
          Curated luxury estates, penthouses, and villas across the globe — handpicked
          for those who accept nothing less than extraordinary.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <Button to="/properties" variant="primary" size="lg">
            Explore Properties
          </Button>
          <Button to="/contact" variant="ghost" size="lg" className="border-2 border-white/30">
            Book a Consultation
          </Button>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="flex items-center justify-center gap-8 sm:gap-14 mt-16"
        >
          {[
            { value: '2,400+', label: 'Listings' },
            { value: '$2.4B+', label: 'Sold' },
            { value: '98%', label: 'Satisfaction' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <p className="font-heading text-2xl sm:text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-white/60 text-xs uppercase tracking-wider mt-1 font-heading">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1 }, y: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <HiOutlineArrowDown className="w-6 h-6 text-white/60" aria-hidden="true" />
      </motion.div>
    </section>
  )
}
