import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiChevronLeft, HiChevronRight, HiX, HiOutlinePhotograph } from 'react-icons/hi'

export default function PropertyGallery({ images, title }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const next = useCallback(() => setActiveIndex(i => (i + 1) % images.length), [images.length])
  const prev = useCallback(() => setActiveIndex(i => (i - 1 + images.length) % images.length), [images.length])

  useEffect(() => {
    if (!lightboxOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [lightboxOpen, next, prev])

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 rounded-2xl overflow-hidden">
        <button
          onClick={() => { setActiveIndex(0); setLightboxOpen(true) }}
          className="sm:col-span-2 sm:row-span-2 relative aspect-[4/3] sm:aspect-auto sm:h-full overflow-hidden group"
          aria-label={`View ${title} main photo`}
        >
          <img
            src={images[0]}
            alt={`${title} - main view`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="eager"
          />
          <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
        </button>
        {images.slice(1, 5).map((img, i) => (
          <button
            key={i}
            onClick={() => { setActiveIndex(i + 1); setLightboxOpen(true) }}
            className="relative aspect-square overflow-hidden group"
            aria-label={`View ${title} photo ${i + 2}`}
          >
            <img
              src={img}
              alt={`${title} - view ${i + 2}`}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
            {i === 3 && images.length > 5 && (
              <div className="absolute inset-0 bg-primary/60 flex items-center justify-center text-white font-heading font-bold gap-1.5">
                <HiOutlinePhotograph className="w-5 h-5" />
                +{images.length - 5}
              </div>
            )}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label={`${title} photo gallery`}
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white z-10"
              aria-label="Close gallery"
            >
              <HiX className="w-6 h-6" />
            </button>

            <button
              onClick={prev}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white z-10"
              aria-label="Previous photo"
            >
              <HiChevronLeft className="w-6 h-6" />
            </button>

            <motion.img
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              src={images[activeIndex]}
              alt={`${title} - photo ${activeIndex + 1} of ${images.length}`}
              className="max-w-[90vw] max-h-[80vh] object-contain rounded-lg"
            />

            <button
              onClick={next}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white z-10"
              aria-label="Next photo"
            >
              <HiChevronRight className="w-6 h-6" />
            </button>

            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 text-sm font-heading">
              {activeIndex + 1} / {images.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
