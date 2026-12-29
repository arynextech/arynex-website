import { motion } from 'framer-motion'
import { LinkedinIcon } from './SocialIcons'

export default function FounderCard({ founder, index = 0 }) {
  const hasLinkedin = Boolean(founder.linkedin)

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col border border-slate-800/80 hover:border-cyan-400/35"
    >
      {/* Profile Photo Area — Monogram placeholder until official photo is added */}
      <div className="relative aspect-[4/3.6] w-full bg-gradient-to-br from-[#091224] via-[#0c162c] to-[#070b16] border-b border-slate-800/80 overflow-hidden flex items-center justify-center">
        {founder.photoUrl ? (
          <img
            src={founder.photoUrl}
            alt={`${founder.fullName} — ${founder.designation}`}
            className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="relative w-full h-full flex flex-col items-center justify-center p-8 text-center bg-tech-grid">
            <div className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-52 h-52 rounded-full bg-purple-600/20 blur-3xl pointer-events-none" />

            <div className="relative z-10 w-28 h-28 rounded-full bg-gradient-to-br from-cyan-500/25 via-blue-500/25 to-purple-500/25 border border-cyan-400/40 flex items-center justify-center shadow-[0_0_40px_rgba(34,211,238,0.2)] mb-4">
              <span className="text-3xl font-bold tracking-wider brand-gradient-text">
                {founder.initials}
              </span>
            </div>
            <span className="relative z-10 text-xs font-mono text-slate-400 bg-slate-900/70 border border-slate-800 px-3 py-1 rounded-full">
              Photo Coming Soon
            </span>
          </div>
        )}
      </div>

      {/* Founder Details */}
      <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider brand-gradient-bg text-white">
              {founder.designation}
            </span>
            <span className="text-[11px] font-mono text-slate-500">ARYNEX Technologies</span>
          </div>

          <h3 className="mt-4 text-2xl sm:text-[26px] font-bold text-white">
            {founder.fullName}
          </h3>

          <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
            {founder.bio}
          </p>
        </div>

        {/* LinkedIn Action */}
        <div className="mt-7 pt-5 border-t border-slate-800/80 flex items-center justify-between">
          {hasLinkedin ? (
            <a
              href={founder.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label={`${founder.fullName} LinkedIn`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-400/25 hover:bg-cyan-500/20 hover:border-cyan-400/50 transition-all"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn Profile</span>
            </a>
          ) : (
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-slate-900/80 text-slate-400 border border-slate-800"
              title="LinkedIn URL placeholder"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn — Coming Soon</span>
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}
