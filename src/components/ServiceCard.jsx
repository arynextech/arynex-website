import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import IconResolver from './IconResolver'

export default function ServiceCard({ service, detailed = false, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
      className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between h-full group"
    >
      <div>
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-cyan-400/25 flex items-center justify-center text-cyan-300 group-hover:text-white group-hover:brand-gradient-bg transition-all duration-300 mb-5">
          <IconResolver name={service.iconName} className="w-6 h-6" />
        </div>

        <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
          {service.title}
        </h3>

        <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
          {detailed ? service.fullDescription : service.shortDescription}
        </p>

        {detailed && service.deliverables && (
          <ul className="mt-5 space-y-2.5 border-t border-slate-800/80 pt-4">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between gap-3">
        {detailed ? (
          <Link
            to={`/contact?service=${encodeURIComponent(service.title)}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
          >
            Inquire About This Service
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        ) : (
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
          >
            Learn More
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </div>
    </motion.div>
  )
}
