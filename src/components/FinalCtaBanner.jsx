import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import Button from './Button'

export default function FinalCtaBanner({
  title = 'Ready to Build What’s Next?',
  description = 'Partner with ARYNEX TECHNOLOGIES to engineer scalable software, modern web platforms, and intelligent digital experiences tailored to your goals.',
  primaryLabel = "Let's Talk",
  primaryTo = '/contact',
  secondaryLabel = 'Explore Services',
  secondaryTo = '/services',
}) {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.55 }}
        className="max-w-6xl mx-auto rounded-3xl glass-card brand-border-glow p-8 sm:p-12 lg:p-16 relative overflow-hidden text-center"
      >
        <div className="bg-tech-grid absolute inset-0 opacity-40 pointer-events-none" />
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-cyan-500/20 blur-[90px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-wider text-cyan-300 bg-cyan-500/10 border border-cyan-400/25 mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            Start Your Project
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            {title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            {description}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button to={primaryTo} size="lg" variant="primary">
              <span>{primaryLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button to={secondaryTo} size="lg" variant="secondary">
              {secondaryLabel}
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
