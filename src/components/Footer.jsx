import { Link } from 'react-router-dom'
import { HiLocationMarker, HiPhone, HiMail } from 'react-icons/hi'
import { FaInstagram, FaLinkedinIn, FaFacebookF, FaTwitter } from 'react-icons/fa'
import { NAV_LINKS } from '../constants'

const PROPERTY_TYPE_LINKS = [
  { label: 'Villas', path: '/properties?type=villa' },
  { label: 'Penthouses', path: '/properties?type=penthouse' },
  { label: 'Mansions', path: '/properties?type=mansion' },
  { label: 'Estates', path: '/properties?type=estate' },
]

const SOCIALS = [
  { icon: FaInstagram, label: 'Instagram', href: 'https://instagram.com' },
  { icon: FaLinkedinIn, label: 'LinkedIn', href: 'https://linkedin.com' },
  { icon: FaFacebookF, label: 'Facebook', href: 'https://facebook.com' },
  { icon: FaTwitter, label: 'Twitter', href: 'https://twitter.com' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-dark-bg text-white" role="contentinfo">
      <div className="container-custom pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 2L1 7.5V17H6V12H12V17H17V7.5L9 2Z" fill="#0F172A" />
                </svg>
              </div>
              <span className="font-heading text-xl font-bold tracking-wide">
                Lux<span className="text-accent">Estate</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm mb-6">
              Curating the world's most extraordinary properties for discerning clients since 2009.
              Your trusted partner in luxury real estate.
            </p>
            <div className="flex items-center gap-3">
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-accent flex items-center justify-center text-white/70 hover:text-primary transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider mb-5 text-accent">
              Navigate
            </h3>
            <ul className="space-y-3" role="list">
              {NAV_LINKS.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-white/60 hover:text-white text-sm transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider mb-5 text-accent">
              Property Types
            </h3>
            <ul className="space-y-3" role="list">
              {PROPERTY_TYPE_LINKS.map(link => (
                <li key={link.label}>
                  <Link to={link.path} className="text-white/60 hover:text-white text-sm transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider mb-5 text-accent">
              Get in Touch
            </h3>
            <ul className="space-y-4" role="list">
              <li className="flex items-start gap-3">
                <HiLocationMarker className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm">
                  450 Park Avenue, Suite 2100<br />New York, NY 10022
                </span>
              </li>
              <li className="flex items-center gap-3">
                <HiPhone className="w-5 h-5 text-accent shrink-0" />
                <a href="tel:+12125550100" className="text-white/60 hover:text-white text-sm transition-colors duration-200">
                  +1 (212) 555-0100
                </a>
              </li>
              <li className="flex items-center gap-3">
                <HiMail className="w-5 h-5 text-accent shrink-0" />
                <a href="mailto:hello@luxestate.com" className="text-white/60 hover:text-white text-sm transition-colors duration-200">
                  hello@luxestate.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            © {year} LuxEstate. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="text-white/40 hover:text-white/70 text-xs transition-colors">Privacy Policy</Link>
            <Link to="/about" className="text-white/40 hover:text-white/70 text-xs transition-colors">Terms of Service</Link>
            <Link to="/about" className="text-white/40 hover:text-white/70 text-xs transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
