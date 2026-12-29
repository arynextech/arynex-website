import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import IconResolver from './IconResolver'

function DesignFallbackVisual() {
  return (
    <div className="relative w-full h-full bg-[#060b18] overflow-hidden flex items-center justify-center">
      {/* Ambient glows */}
      <div className="absolute -top-10 -left-10 w-44 h-44 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full bg-purple-600/25 blur-3xl" />
      <div className="absolute inset-0 bg-tech-grid opacity-30" />

      {/* Layered glass artboards */}
      <div className="relative w-44 h-28">
        <div className="absolute -left-6 top-2 w-28 h-20 rounded-xl border border-cyan-400/30 bg-cyan-500/10 backdrop-blur-md -rotate-12 shadow-[0_0_24px_rgba(34,211,238,0.18)]" />
        <div className="absolute right-0 bottom-0 w-32 h-22 rounded-xl border border-purple-400/35 bg-purple-500/15 backdrop-blur-md rotate-6 shadow-[0_0_28px_rgba(124,58,237,0.22)] flex flex-col justify-between p-2.5">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
          </div>
          <div className="space-y-1.5">
            <div className="h-1.5 w-3/4 rounded-full bg-white/25" />
            <div className="h-1.5 w-1/2 rounded-full bg-cyan-400/40" />
          </div>
        </div>
        {/* Glowing sphere */}
        <div className="absolute left-6 -top-2 w-8 h-8 rounded-full bg-gradient-to-br from-cyan-300 via-blue-500 to-purple-600 shadow-[0_0_22px_rgba(56,189,248,0.5)]" />
      </div>
    </div>
  )
}

export default function ServiceCard({ service, detailed = false, index = 0 }) {
  const visibleDeliverables =
    detailed && service.deliverables ? service.deliverables.slice(0, 4) : []
  const extraCount =
    detailed && service.deliverables && service.deliverables.length > 4
      ? service.deliverables.length - 4
      : 0

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
      className="glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col justify-between h-full group border border-slate-800/80 hover:border-cyan-400/35"
    >
      <div>
        {/* Visual Header */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#060b18]">
          {service.image ? (
            <img
              src={service.image}
              alt={service.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <DesignFallbackVisual />
          )}

          {/* Subtle bottom gradient blend into card body */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#090e1c] via-[#090e1c]/20 to-transparent pointer-events-none" />

          {/* Category Number Badge */}
          {service.number && (
            <span className="absolute top-3 right-3 text-xs font-mono font-semibold text-cyan-200 bg-[#050811]/75 backdrop-blur-md border border-cyan-400/30 px-2.5 py-1 rounded-full">
              {service.number}
            </span>
          )}

          {/* Floating Icon Badge */}
          <div className="absolute bottom-3 left-5 w-11 h-11 rounded-xl bg-[#070d1b]/90 backdrop-blur-md border border-cyan-400/30 flex items-center justify-center text-cyan-300 group-hover:text-white group-hover:brand-gradient-bg transition-all duration-300 shadow-lg">
            <IconResolver name={service.iconName} className="w-5 h-5" />
          </div>
        </div>

        {/* Card Content */}
        <div className="p-5 sm:p-6 pt-4">
          {service.group && detailed && (
            <p className="text-[11px] font-mono uppercase tracking-wider text-cyan-400/90 mb-1.5">
              {service.group}
            </p>
          )}

          <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
            {service.title}
          </h3>

          <p className="mt-2.5 text-sm text-slate-400 leading-relaxed line-clamp-3">
            {detailed ? service.fullDescription : service.shortDescription}
          </p>

          {visibleDeliverables.length > 0 && (
            <ul className="mt-4 pt-4 border-t border-slate-800/80 space-y-2">
              {visibleDeliverables.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
              {extraCount > 0 && (
                <li className="text-xs font-mono text-cyan-300/80 pl-6 pt-0.5">
                  +{extraCount} more included
                </li>
              )}
            </ul>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-5 sm:px-6 pb-5 pt-3.5 border-t border-slate-800/60 flex items-center justify-between gap-3">
        <Link
          to={`/services/${service.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
        >
          Learn More
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>

        {detailed && (
          <Link
            to={`/contact?service=${encodeURIComponent(service.title)}`}
            className="text-xs font-medium text-slate-400 hover:text-white transition-colors"
          >
            Get a Quote
          </Link>
        )}
      </div>
    </motion.div>
  )
}
