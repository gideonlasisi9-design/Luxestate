import { motion } from 'framer-motion'
import { HiStar, HiPhone, HiMail, HiOutlineChatAlt } from 'react-icons/hi'

export default function AgentCard({ agent, compact = false }) {
  if (compact) {
    return (
      <div className="card p-6">
        <p className="overline mb-4">Listing Agent</p>
        <div className="flex items-center gap-4">
          <img
            src={agent.avatar}
            alt={agent.name}
            loading="lazy"
            className="w-16 h-16 rounded-full object-cover border-2 border-accent"
          />
          <div>
            <p className="font-heading font-bold text-primary">{agent.name}</p>
            <p className="text-text-muted text-sm">{agent.title}</p>
            <div className="flex items-center gap-1 mt-1">
              <HiStar className="w-4 h-4 text-accent" />
              <span className="text-sm font-semibold text-text-main">{agent.rating}</span>
              <span className="text-text-light text-xs">({agent.reviews} reviews)</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-5">
          <a
            href={`tel:${agent.phone.replace(/[^0-9+]/g, '')}`}
            className="btn-dark justify-center text-xs py-3"
          >
            <HiPhone className="w-4 h-4" /> Call
          </a>
          <a
            href={`mailto:${agent.email}`}
            className="btn-secondary justify-center text-xs py-3"
          >
            <HiMail className="w-4 h-4" /> Email
          </a>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45 }}
      className="card p-8 text-center"
    >
      <img
        src={agent.avatar}
        alt={agent.name}
        loading="lazy"
        className="w-28 h-28 rounded-full object-cover border-4 border-accent/20 mx-auto"
      />
      <h3 className="font-heading text-xl font-bold text-primary mt-5">{agent.name}</h3>
      <p className="text-accent text-sm font-semibold mt-1">{agent.title}</p>
      <div className="flex items-center justify-center gap-1 mt-3">
        <HiStar className="w-4 h-4 text-accent" />
        <span className="text-sm font-semibold text-text-main">{agent.rating}</span>
        <span className="text-text-light text-xs">({agent.reviews} reviews · {agent.sales} sales)</span>
      </div>
      <p className="text-text-muted text-sm mt-4 leading-relaxed">{agent.bio}</p>
      <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
        {agent.specialties?.map(s => (
          <span key={s} className="tag bg-surface text-text-muted">{s}</span>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 mt-6">
        <a href={`tel:${agent.phone.replace(/[^0-9+]/g, '')}`} className="btn-dark justify-center text-xs py-3" aria-label={`Call ${agent.name}`}>
          <HiPhone className="w-4 h-4" />
        </a>
        <a href={`mailto:${agent.email}`} className="btn-secondary justify-center text-xs py-3" aria-label={`Email ${agent.name}`}>
          <HiMail className="w-4 h-4" />
        </a>
        <button className="btn-secondary justify-center text-xs py-3" aria-label={`Message ${agent.name}`}>
          <HiOutlineChatAlt className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  )
}
