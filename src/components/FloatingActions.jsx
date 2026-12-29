import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { WhatsappIcon } from './SocialIcons'
import { siteConfig } from '../data/siteConfig'

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 220)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      {/* Bottom-Left Scroll-to-Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            initial={{ opacity: 0, scale: 0.75, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: 12 }}
            transition={{ duration: 0.2 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-40 w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-full brand-gradient-bg text-white flex items-center justify-center shadow-[0_6px_26px_rgba(99,102,241,0.45)] hover:shadow-[0_8px_32px_rgba(34,211,238,0.5)] transition-shadow cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Bottom-Right Floating WhatsApp Button */}
      <motion.a
        href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with ARYNEX Technologies on WhatsApp"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-13 h-13 sm:w-14 sm:h-14 rounded-full brand-gradient-bg text-white flex items-center justify-center shadow-[0_6px_28px_rgba(34,211,238,0.42)] hover:shadow-[0_8px_34px_rgba(124,58,237,0.55)] transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
      >
        <WhatsappIcon className="w-7 h-7" />
      </motion.a>
    </>
  )
}
