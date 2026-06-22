import { motion } from 'framer-motion'
import { HiOutlineSparkles, HiOutlineShieldCheck, HiOutlineHeart, HiOutlineGlobe } from 'react-icons/hi'
import AgentCard from '../components/AgentCard'
import StatsSection from '../components/StatsSection'
import Button from '../components/Button'
import { agents } from '../data/properties'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const VALUES = [
  { icon: HiOutlineSparkles, title: 'Excellence', text: 'We hold every property, every client interaction, and every transaction to the highest standard.' },
  { icon: HiOutlineShieldCheck, title: 'Integrity', text: 'Transparency and honesty guide every recommendation we make, even when it is not the easy answer.' },
  { icon: HiOutlineHeart, title: 'Discretion', text: 'We understand the value of privacy and handle every relationship with the utmost confidentiality.' },
  { icon: HiOutlineGlobe, title: 'Global Vision', text: 'Our network spans the world\'s premier luxury markets, opening doors others cannot.' },
]

const TIMELINE = [
  { year: '2009', text: 'LuxEstate founded in New York with a single office and a singular vision: redefine luxury real estate.' },
  { year: '2014', text: 'Expanded to Los Angeles and Miami, becoming a coast-to-coast presence in the US luxury market.' },
  { year: '2018', text: 'Surpassed $1 billion in cumulative property sales, cementing our reputation among elite clientele.' },
  { year: '2023', text: 'Launched our digital platform, bringing the LuxEstate experience to a global audience.' },
]

export default function About() {
  useDocumentTitle('About Us')

  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="page-hero pt-32 pb-24">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80"
            alt=""
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary/95 to-primary" />
        </div>
        <div className="container-custom relative z-10 text-center">
          <p className="overline mb-4">Established 2009</p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-white max-w-3xl mx-auto text-balance">
            Redefining What It Means to Find Home
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto mt-6">
            For over fifteen years, LuxEstate has connected discerning clients with the world's
            most extraordinary properties, built on trust, expertise, and an unrelenting pursuit of excellence.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="overline mb-3">Our Story</p>
              <h2 className="section-title mb-6">Built on Relationships, Defined by Results</h2>
              <p className="text-text-muted leading-relaxed mb-4">
                LuxEstate began with a simple observation: the luxury real estate market deserved
                a different kind of partner — one who understood that a $10 million transaction is
                never just a transaction. It is a life decision, a legacy, and often, a deeply personal milestone.
              </p>
              <p className="text-text-muted leading-relaxed mb-4">
                Today, our team of specialists serves clients across the country's most coveted markets,
                bringing white-glove service, market intelligence, and an extensive network of off-market
                relationships to every engagement.
              </p>
              <p className="text-text-muted leading-relaxed">
                We believe the right property changes everything. Our job is to help you find it.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&q=80"
                alt="LuxEstate office team reviewing a luxury property portfolio"
                className="rounded-2xl shadow-luxury w-full aspect-[4/5] object-cover"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-card p-6 hidden sm:block">
                <p className="font-heading text-3xl font-bold text-accent-dark">15+</p>
                <p className="text-text-muted text-sm">Years of Excellence</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="overline mb-3">What Drives Us</p>
            <h2 className="section-title">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="card p-7 text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-6 h-6 text-accent-dark" />
                </div>
                <h3 className="font-heading font-bold text-primary mb-2">{value.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{value.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-14">
            <p className="overline mb-3">Our Journey</p>
            <h2 className="section-title">Milestones</h2>
          </div>
          <div className="max-w-2xl mx-auto relative">
            <div className="absolute left-[27px] top-2 bottom-2 w-0.5 bg-border-color" aria-hidden="true" />
            <ol className="space-y-10">
              {TIMELINE.map((item, i) => (
                <motion.li
                  key={item.year}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className="flex gap-6 relative"
                >
                  <div className="w-14 h-14 rounded-full bg-primary text-white font-heading font-bold text-xs flex items-center justify-center shrink-0 z-10">
                    {item.year}
                  </div>
                  <p className="text-text-muted leading-relaxed pt-3">{item.text}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <StatsSection />

      {/* Team */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="overline mb-3">Meet the Team</p>
            <h2 className="section-title">Our Expert Agents</h2>
            <p className="section-subtitle mx-auto">
              Seasoned professionals dedicated to delivering an exceptional experience at every step.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {agents.map(agent => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="bg-gradient-luxury rounded-3xl p-10 sm:p-16 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
            <div className="relative z-10">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Find Your Extraordinary?
              </h2>
              <p className="text-white/70 max-w-xl mx-auto mb-8">
                Let's start a conversation about the property that's been waiting for you.
              </p>
              <Button to="/contact" variant="primary" size="lg">Get In Touch</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
