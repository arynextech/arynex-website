import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import logoDarkImg from '../assets/arynex-logo.png'
import logoLightImg from '../assets/arynex-logo-light.png'
import { siteConfig } from '../data/siteConfig'
import Button from './Button'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled
        ? 'bg-[#050811]/90 backdrop-blur-xl border-b border-cyan-500/15 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
        : 'bg-transparent border-b border-transparent'
        }`}
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4"
        aria-label="Primary Navigation"
      >
        {/* Official Company Logo — Swaps seamlessly between Dark & Light Mode */}
        <Link
          to="/"
          className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-xl transition-all"
          aria-label="ARYNEX TECHNOLOGIES Home"
        >
          <img
            src={logoDarkImg}
            alt="ARYNEX TECHNOLOGIES Logo"
            className="logo-dark h-10 sm:h-11 w-auto object-contain transition-transform duration-200 hover:scale-[1.02]"
          />
          <img
            src={logoLightImg}
            alt="ARYNEX TECHNOLOGIES Logo"
            className="logo-light h-10 sm:h-11 w-auto object-contain transition-transform duration-200 hover:scale-[1.02]"
          />
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-1">
          {siteConfig.navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${isActive
                  ? 'text-cyan-300 bg-cyan-500/10 border border-cyan-400/25'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/50 border border-transparent'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTA & Theme Toggle */}
        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle />
          <Button to="/contact" size="sm" variant="primary">
            <span>Let&apos;s Talk</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Mobile Actions */}
        <div className="lg:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2.5 rounded-xl glass-card text-slate-200 hover:text-cyan-300 border border-slate-700/80 cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-[#070b17]/95 backdrop-blur-2xl border-b border-cyan-500/20"
          >
            <div className="px-4 py-5 space-y-2">
              {siteConfig.navLinks.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-xl text-base font-medium transition-colors ${isActive
                      ? 'text-cyan-300 bg-cyan-500/10 border border-cyan-400/25'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-3">
                <Button to="/contact" variant="primary" className="w-full">
                  <span>Let&apos;s Talk</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
