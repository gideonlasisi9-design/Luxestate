import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiStar, HiChevronLeft, HiChevronRight, HiOutlineChatAlt2 } from 'react-icons/hi'
import { testimonials } from '../data/properties'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const total = testimonials.length

  const next = () => setIndex((i) => (i + 1) % total)
  const prev = () => setIndex((i) => (i - 1 + total) % total)

  const current = testimonials[index]

  return (
    <section className="section-padding bg-surface relative overflow-hidden">
      <div className="container-custom">
        <div className="text-center mb-12">
          <p className="overline mb-3">Client Stories</p>
          <h2 className="section-title">What Our Clients Say</h2>
          <div className="divider mx-auto mt-5" />
        </div>

        <div className="max-w-3xl mx-auto relative">
          <HiOutlineChatAlt2 className="w-16 h-16 text-accent/15 absolute -top-6 left-0 sm:-left-4" aria-hidden="true" />
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35 }}
              className="bg-white rounded-3xl shadow-card p-8 sm:p-12 relative z-10 text-center"
            >
              <div className="flex items-center justify-center gap-1 mb-5">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <HiStar key={i} className="w-5 h-5 text-accent" />
                ))}
              </div>
              <p className="text-text-main text-lg leading-relaxed font-body italic mb-8">
                "{current.text}"
              </p>
              <div className="flex items-center justify-center gap-4">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-accent"
                  loading="lazy"
                />
                <div className="text-left">
                  <p className="font-heading font-bold text-primary">{current.name}</p>
                  <p className="text-text-muted text-sm">{current.role}</p>
                </div>
              </div>
              <p className="text-accent text-xs font-heading font-semibold uppercase tracking-wider mt-4">
                {current.property}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Nav */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full bg-white shadow-card flex items-center justify-center text-primary hover:bg-accent hover:text-primary transition-colors duration-200"
              aria-label="Previous testimonial"
            >
              <HiChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial navigation">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => setIndex(i)}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index ? 'w-8 bg-accent' : 'w-2 bg-border-color'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full bg-white shadow-card flex items-center justify-center text-primary hover:bg-accent hover:text-primary transition-colors duration-200"
              aria-label="Next testimonial"
            >
              <HiChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
