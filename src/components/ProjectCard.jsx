import { motion } from 'framer-motion'
import { ExternalLink, Layers } from 'lucide-react'

export default function ProjectCard({ project, onPreview, index = 0 }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.25) }}
      className="glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col justify-between h-full group"
    >
      <div>
        {/* Stylized Tech Preview Thumbnail */}
        <div
          className={`relative h-48 w-full bg-gradient-to-br ${project.accentGradient} p-5 flex flex-col justify-between overflow-hidden border-b border-slate-800/80`}
        >
          <div className="bg-tech-grid absolute inset-0 opacity-60" />

          <div className="relative z-10 flex items-center justify-between">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-950/70 text-cyan-300 border border-cyan-400/25 backdrop-blur-md">
              {project.category}
            </span>
            {project.isDemo && (
              <span className="px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-purple-500/20 text-purple-200 border border-purple-400/30">
                Demo Concept
              </span>
            )}
          </div>

          {/* Decorative UI Window Frame */}
          <div className="relative z-10 mt-4 rounded-xl bg-slate-950/80 border border-slate-700/60 p-3.5 shadow-lg transform transition-transform duration-500 group-hover:translate-y-[-2px]">
            <div className="flex items-center gap-1.5 mb-2.5">
              <span className="w-2 h-2 rounded-full bg-rose-400/80" />
              <span className="w-2 h-2 rounded-full bg-amber-400/80" />
              <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
              <span className="ml-2 h-2 w-24 rounded-full bg-slate-800" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="h-8 rounded-lg bg-cyan-500/15 border border-cyan-400/20" />
              <div className="h-8 rounded-lg bg-blue-500/15 border border-blue-400/20" />
              <div className="h-8 rounded-lg bg-purple-500/15 border border-purple-400/20" />
            </div>
          </div>
        </div>

        {/* Project Details */}
        <div className="p-6">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-2">
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span>Editable Showcase Item</span>
          </div>
          <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
            {project.name}
          </h3>
          <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
            {project.shortDescription}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-900/90 text-slate-300 border border-slate-700/70"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2">
        <button
          type="button"
          onClick={() => onPreview(project)}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-slate-900/90 border border-cyan-400/25 hover:border-cyan-400/60 hover:bg-cyan-500/10 transition-all cursor-pointer"
        >
          <span>Live Preview</span>
          <ExternalLink className="w-4 h-4 text-cyan-300" />
        </button>
      </div>
    </motion.article>
  )
}
