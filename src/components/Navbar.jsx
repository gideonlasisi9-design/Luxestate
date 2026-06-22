import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenu, HiX, HiHeart } from 'react-icons/hi'
import { useFavorites } from '../context/FavoritesContext'
import { NAV_LINKS } from '../constants'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { count } = useFavorites()
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const navBg = isHome
    ? scrolled ? 'bg-primary shadow-luxury' : 'bg-transparent'
    : 'bg-primary'

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
      role="banner"
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between h-20" aria-label="Main navigation">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group" aria-label="LuxEstate Home">
            <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center group-hover:bg-accent-light transition-colors duration-200">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 2L1 7.5V17H6V12H12V17H17V7.5L9 2Z" fill="#0F172A" />
              </svg>
            </div>
            <span className="font-heading text-xl font-bold text-white tracking-wide">
              Lux<span className="text-accent">Estate</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-1" role="list">
            {NAV_LINKS.map(link => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `relative px-4 py-2 font-heading text-sm font-medium tracking-wide transition-colors duration-200 rounded-lg
                    ${isActive
                      ? 'text-accent'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {link.label === 'Favorites' && count > 0 && (
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-primary text-xs font-bold rounded-full flex items-center justify-center font-heading">
                          {count}
                        </span>
                      )}
                      {isActive && (
                        <motion.div
                          layoutId="nav-indicator"
                          className="absolute bottom-0 left-4 right-4 h-0.5 bg-accent rounded-full"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/favorites"
              className="relative p-2.5 text-white/70 hover:text-accent transition-colors duration-200 rounded-lg hover:bg-white/10"
              aria-label={`Favorites (${count})`}
            >
              <HiHeart className="w-5 h-5" />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-accent text-primary text-xs font-bold rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>
            <Link to="/contact" className="btn-primary text-sm py-2.5 px-5">
              Book Consultation
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-white rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden bg-primary border-t border-white/10 overflow-hidden"
          >
            <div className="container-custom py-6">
              <ul className="space-y-1" role="list">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <NavLink
                      to={link.path}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-4 py-3 rounded-xl font-heading text-sm font-medium transition-colors duration-200
                        ${isActive ? 'bg-accent/20 text-accent' : 'text-white/80 hover:bg-white/10 hover:text-white'}`
                      }
                    >
                      <span>{link.label}</span>
                      {link.label === 'Favorites' && count > 0 && (
                        <span className="w-5 h-5 bg-accent text-primary text-xs font-bold rounded-full flex items-center justify-center">
                          {count}
                        </span>
                      )}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-6 pt-6 border-t border-white/10">
                <Link to="/contact" className="btn-primary w-full justify-center text-sm">
                  Book Consultation
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
