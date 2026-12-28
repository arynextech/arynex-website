import { motion } from 'framer-motion'
import { UserRound } from 'lucide-react'
import { GithubIcon, LinkedinIcon, TwitterIcon } from './SocialIcons'

export default function FounderCard({ founder, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col"
    >
      {/* Large Portrait Area — Ready for Official Founder Photo */}
      <div className="relative aspect-[4/4.2] w-full bg-gradient-to-br from-slate-900 via-[#0d1528] to-slate-950 border-b border-slate-800/80 overflow-hidden">
        {founder.photoUrl ? (
          <img
            src={founder.photoUrl}
            alt={`${founder.fullName} — ${founder.designation}`}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-tech-grid relative">
            <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a] via-transparent to-cyan-500/5 pointer-events-none" />
            <div className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-cyan-400/35 flex items-center justify-center mb-4 shadow-[0_0_32px_rgba(34,211,238,0.18)]">
              <UserRound className="w-11 h-11 text-cyan-300" />
            </div>
            <span className="relative z-10 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-cyan-500/10 text-cyan-300 border border-cyan-400/25 mb-2">
              {founder.slotLabel}
            </span>
            <p className="relative z-10 text-sm text-slate-400 whitespace-pre-line max-w-xs">
              {founder.photoPlaceholderText}
            </p>
          </div>
        )}
      </div>

      {/* Founder Identity & Bio */}
      <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider brand-gradient-bg text-white">
              {founder.designation}
            </span>
            <span className="text-xs font-mono text-slate-500">ARYNEX TECHNOLOGIES</span>
          </div>

          <h3 className="mt-4 text-2xl font-bold text-white">{founder.fullName}</h3>

          <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
            {founder.bio}
          </p>

          {founder.focusAreas && founder.focusAreas.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {founder.focusAreas.map((area) => (
                <span
                  key={area}
                  className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-900/90 text-slate-300 border border-slate-700/70"
                >
                  {area}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Social Links */}
        <div className="mt-7 pt-5 border-t border-slate-800/80 flex items-center gap-3">
          {founder.socials?.linkedin && (
            <a
              href={founder.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label={`${founder.fullName} LinkedIn`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-400/25 hover:bg-cyan-500/20 hover:border-cyan-400/50 transition-all"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          )}
          {founder.socials?.twitter && (
            <a
              href={founder.socials.twitter}
              target="_blank"
              rel="noreferrer"
              aria-label={`${founder.fullName} X / Twitter`}
              className="p-2.5 rounded-xl bg-slate-900 text-slate-300 border border-slate-700/80 hover:text-cyan-300 hover:border-cyan-400/40 transition-all"
            >
              <TwitterIcon className="w-4 h-4" />
            </a>
          )}
          {founder.socials?.github && (
            <a
              href={founder.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${founder.fullName} GitHub`}
              className="p-2.5 rounded-xl bg-slate-900 text-slate-300 border border-slate-700/80 hover:text-cyan-300 hover:border-cyan-400/40 transition-all"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
