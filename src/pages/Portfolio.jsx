import { useMemo, useState } from 'react'
import { CheckCircle2, Info, X } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import SectionHeader from '../components/SectionHeader'
import ProjectCard from '../components/ProjectCard'
import Button from '../components/Button'
import FinalCtaBanner from '../components/FinalCtaBanner'
import { portfolioCategories, portfolioProjects } from '../data/portfolioData'

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [previewProject, setPreviewProject] = useState(null)

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return portfolioProjects
    return portfolioProjects.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  return (
    <PageTransition>
      <section className="pt-32 pb-12 sm:pt-36 sm:pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="bg-tech-grid absolute inset-0 opacity-50 pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <SectionHeader
            eyebrow="Portfolio Showcase"
            title="Selected Demo Projects & Concepts"
            description="Explore our technical capabilities across web applications, AI automation, e-commerce, mobile apps, and design systems."
          />

          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-400/25 text-xs sm:text-sm text-purple-200">
            <Info className="w-4 h-4 text-purple-300 shrink-0" />
            <span>
              Note: Projects below are editable demo concepts illustrating capabilities, not actual client engagements.
            </span>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2.5">
          {portfolioCategories.map((category) => {
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'brand-gradient-bg text-white shadow-[0_0_20px_rgba(34,211,238,0.25)]'
                    : 'glass-card text-slate-300 hover:text-white hover:border-cyan-400/40'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </section>

      {/* Project Grid */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onPreview={setPreviewProject}
            />
          ))}
        </div>
      </section>

      <FinalCtaBanner />

      {/* Live Preview Modal */}
      {previewProject && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={previewProject.name}
        >
          <div className="glass-card brand-border-glow rounded-3xl max-w-xl w-full p-6 sm:p-8 relative">
            <button
              type="button"
              onClick={() => setPreviewProject(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-700 cursor-pointer"
              aria-label="Close preview"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="px-3 py-1 rounded-full text-xs font-mono bg-purple-500/20 text-purple-200 border border-purple-400/30">
              {previewProject.category} • Demo Concept
            </span>
            <h3 className="mt-4 text-2xl font-bold text-white">{previewProject.name}</h3>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              {previewProject.previewSummary}
            </p>

            <ul className="mt-5 space-y-2">
              {previewProject.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {previewProject.technologies.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-900 text-cyan-300 border border-slate-700"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-7 flex justify-end gap-3">
              <Button variant="secondary" size="sm" onClick={() => setPreviewProject(null)}>
                Close
              </Button>
              <Button to="/contact" size="sm" variant="primary">
                Request Similar Build
              </Button>
            </div>
          </div>
        </div>
      )}
    </PageTransition>
  )
}
