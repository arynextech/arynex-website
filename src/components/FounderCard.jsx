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
      className="glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col border border-slate-800/80 hover:border-cyan-400/35"
    >
      {/* Centered Full-Frame Portrait — Zero Cropping on Any Screen */}
      <div className="relative pt-8 pb-5 px-6 bg-gradient-to-b from-[#0b1428] via-[#080f1f] to-transparent border-b border-slate-800/60 flex flex-col items-center text-center overflow-hidden">
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-56 h-36 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 w-36 h-36 sm:w-40 sm:h-40 rounded-full p-1 bg-gradient-to-br from-cyan-400/70 via-blue-500/50 to-purple-500/70 shadow-[0_0_32px_rgba(34,211,238,0.18)]">
          <div className="w-full h-full rounded-full overflow-hidden bg-slate-900">
            {founder.photoUrl ? (
              <img
                src={founder.photoUrl}
                alt={`${founder.fullName} — ${founder.designation}`}
                className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-tech-grid">
                <span className="text-3xl font-bold tracking-wider brand-gradient-text">
                  {founder.initials}
                </span>
              </div>
            )}
          </div>
        </div>

        <span className="relative z-10 mt-4 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider brand-gradient-bg text-white">
          {founder.designation}
        </span>

        <h3 className="relative z-10 mt-2.5 text-xl sm:text-2xl font-bold text-white">
          {founder.fullName}
        </h3>
      </div>

      {/* Founder Bio & LinkedIn */}
      <div className="p-5 sm:p-6 pt-4 flex-1 flex flex-col justify-between text-center">
        <p className="text-sm text-slate-400 leading-relaxed">
          {founder.bio}
        </p>

        {/* LinkedIn Action */}
        <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-center">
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
