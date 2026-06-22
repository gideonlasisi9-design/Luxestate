import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiOutlineLocationMarker, HiOutlinePhone, HiOutlineMail, HiOutlineClock, HiCheckCircle } from 'react-icons/hi'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const CONTACT_INFO = [
  { icon: HiOutlineLocationMarker, title: 'Visit Us', lines: ['450 Park Avenue, Suite 2100', 'New York, NY 10022'] },
  { icon: HiOutlinePhone, title: 'Call Us', lines: ['+1 (212) 555-0100', 'Mon – Fri, 9am – 7pm EST'] },
  { icon: HiOutlineMail, title: 'Email Us', lines: ['hello@luxestate.com', 'We reply within 24 hours'] },
  { icon: HiOutlineClock, title: 'Office Hours', lines: ['Monday – Friday: 9am – 7pm', 'Saturday: 10am – 4pm'] },
]

const INQUIRY_TYPES = ['Buying', 'Selling', 'Renting', 'Investment', 'Other']

export default function Contact() {
  useDocumentTitle('Contact')
  const [form, setForm] = useState({ name: '', email: '', phone: '', inquiryType: 'Buying', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Enter a valid email address'
    if (!form.message.trim()) newErrors.message = 'Please tell us a bit about what you need'
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setSubmitted(true)
    setForm({ name: '', email: '', phone: '', inquiryType: 'Buying', message: '' })
  }

  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="page-hero">
        <div className="container-custom relative z-10 text-center">
          <p className="overline mb-3">We'd Love to Hear From You</p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white">Get in Touch</h1>
          <p className="text-white/70 max-w-xl mx-auto mt-4">
            Whether you're buying, selling, or simply exploring — our team is here to help you
            navigate every step with confidence.
          </p>
        </div>
      </section>

      <div className="container-custom -mt-10 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CONTACT_INFO.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="card p-6"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <item.icon className="w-6 h-6 text-accent-dark" />
              </div>
              <h3 className="font-heading font-bold text-primary mb-2">{item.title}</h3>
              {item.lines.map(line => (
                <p key={line} className="text-text-muted text-sm">{line}</p>
              ))}
            </motion.div>
          ))}
        </div>
      </div>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-3 card p-8"
            >
              <h2 className="font-heading text-2xl font-bold text-primary mb-2">Send Us a Message</h2>
              <p className="text-text-muted text-sm mb-6">Fill out the form below and a specialist will reach out within one business day.</p>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 bg-emerald-50 text-emerald-700 rounded-lg px-4 py-3 mb-6 text-sm font-medium"
                  role="status"
                >
                  <HiCheckCircle className="w-5 h-5 shrink-0" />
                  Thank you! Your message has been sent — we'll be in touch soon.
                </motion.div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="grid sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label htmlFor="name" className="label">Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="Jane Doe"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && <p id="name-error" className="text-red-600 text-xs mt-1.5" role="alert">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="phone" className="label">Phone Number</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                <div className="mb-5">
                  <label htmlFor="email" className="label">Email Address *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="jane@example.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && <p id="email-error" className="text-red-600 text-xs mt-1.5" role="alert">{errors.email}</p>}
                </div>

                <div className="mb-5">
                  <label className="label">I'm interested in</label>
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Inquiry type">
                    {INQUIRY_TYPES.map(type => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setForm(prev => ({ ...prev, inquiryType: type }))}
                        aria-pressed={form.inquiryType === type}
                        className={`px-4 py-2 rounded-lg text-sm font-medium font-heading transition-colors duration-200 ${
                          form.inquiryType === type
                            ? 'bg-primary text-white'
                            : 'bg-surface text-text-muted hover:bg-border-color'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <label htmlFor="message" className="label">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className="input-field resize-none"
                    placeholder="Tell us about what you're looking for..."
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && <p id="message-error" className="text-red-600 text-xs mt-1.5" role="alert">{errors.message}</p>}
                </div>

                <button type="submit" className="btn-primary w-full justify-center">
                  Send Message
                </button>
              </form>
            </motion.div>

            {/* Map placeholder + info */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-2 space-y-6"
            >
              <div className="rounded-2xl overflow-hidden h-64 relative">
                <img
                  src="https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80"
                  alt="Map view of New York City near LuxEstate headquarters"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-primary/30 flex items-center justify-center">
                  <div className="bg-white rounded-xl px-4 py-3 shadow-luxury flex items-center gap-2">
                    <HiOutlineLocationMarker className="w-5 h-5 text-accent" />
                    <span className="text-sm font-semibold text-primary">450 Park Avenue, NYC</span>
                  </div>
                </div>
              </div>
              <div className="card p-7 bg-primary text-white">
                <h3 className="font-heading text-lg font-bold mb-3">Prefer to talk directly?</h3>
                <p className="text-white/60 text-sm mb-5">
                  Schedule a complimentary consultation with one of our luxury specialists at your convenience.
                </p>
                <a href="tel:+12125550100" className="btn-primary w-full justify-center">
                  Call +1 (212) 555-0100
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
