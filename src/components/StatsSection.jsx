import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { STATS } from '../constants'

function AnimatedNumber({ value }) {
  const ref = useRef(null)
  const [display, setDisplay] = useState(value)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const numeric = parseFloat(value.replace(/[^0-9.]/g, ''))
    const prefix = value.match(/^[^0-9]*/)?.[0] || ''
    const suffix = value.match(/[^0-9.]*$/)?.[0] || ''
    if (!started || isNaN(numeric)) return

    let frame = 0
    const totalFrames = 40
    const counter = setInterval(() => {
      frame++
      const progress = frame / totalFrames
      const current = numeric * Math.min(progress, 1)
      const formatted = numeric % 1 !== 0 ? current.toFixed(1) : Math.floor(current).toLocaleString()
      setDisplay(`${prefix}${formatted}${suffix}`)
      if (frame >= totalFrames) clearInterval(counter)
    }, 30)

    return () => clearInterval(counter)
  }, [started, value])

  return (
    <span
      ref={ref}
      onViewportEnter={() => setStarted(true)}
    >
      {display}
    </span>
  )
}

export default function StatsSection() {
  return (
    <section className="bg-primary py-16 md:py-20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
        backgroundSize: '32px 32px',
      }} />
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              onViewportEnter={() => {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center border-r border-white/10 last:border-r-0 sm:border-r lg:[&:nth-child(2)]:border-r-0 lg:[&:nth-child(2)]:sm:border-r"
            >
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                onViewportEnter={() => {}}
                className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-accent"
              >
                <AnimatedNumber value={stat.value} />
              </motion.p>
              <p className="text-white/60 text-sm mt-2 font-heading tracking-wide">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
