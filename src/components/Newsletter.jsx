import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiMail, HiCheckCircle } from 'react-icons/hi'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address')
      return
    }
    setError('')
    setSubmitted(true)
    setEmail('')
  }

  return (
    <section className="section-padding bg-gradient-luxury relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-accent/15 flex items-center justify-center mx-auto mb-6">
            <HiMail className="w-7 h-7 text-accent" />
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
            Get First Access to New Listings
          </h2>
          <p className="text-white/60 mt-4">
            Join our private list and be the first to know when extraordinary properties hit the market.
          </p>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-center gap-2 mt-8 text-accent font-heading font-semibold"
            >
              <HiCheckCircle className="w-6 h-6" />
              <span>You're subscribed! Welcome to LuxEstate.</span>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 max-w-md mx-auto" noValidate>
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 focus:border-accent focus:ring-2 focus:ring-accent focus:ring-opacity-30 transition-all duration-200 font-body text-sm"
                  aria-describedby={error ? 'newsletter-error' : undefined}
                  aria-invalid={!!error}
                />
                <button type="submit" className="btn-primary justify-center whitespace-nowrap">
                  Subscribe
                </button>
              </div>
              {error && (
                <p id="newsletter-error" className="text-red-400 text-sm mt-2" role="alert">{error}</p>
              )}
              <p className="text-white/40 text-xs mt-4">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
