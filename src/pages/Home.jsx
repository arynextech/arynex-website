import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Quote, Sparkles, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition'
import Button from '../components/Button'
import HeroVisual from '../components/HeroVisual'
import SectionHeader from '../components/SectionHeader'
import ServiceCard from '../components/ServiceCard'
import ProjectCard from '../components/ProjectCard'
import IconResolver from '../components/IconResolver'
import AnimatedCounter from '../components/AnimatedCounter'
import FinalCtaBanner from '../components/FinalCtaBanner'
import {
  companyStatsData,
  homeHeroData,
  homeIntroData,
  technologiesData,
  testimonialsData,
  whyChooseUsData,
} from '../data/homeData'
import { servicesData } from '../data/servicesData'
import { portfolioProjects } from '../data/portfolioData'
import { foundersData } from '../data/teamData'

export default function Home() {
  const [previewProject, setPreviewProject] = useState(null)

  return (
    <PageTransition>
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 sm:pt-36 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="bg-tech-grid absolute inset-0 opacity-60 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider text-cyan-300 bg-cyan-500/10 border border-cyan-400/25 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              {homeHeroData.badge}
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
              Engineering Digital Experiences.{' '}
              <span className="brand-gradient-text">Building What&apos;s Next.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {homeHeroData.subheadline}
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button to="/services" size="lg" variant="primary">
                <span>{homeHeroData.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button to="/contact" size="lg" variant="secondary">
                {homeHeroData.secondaryCta}
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 bg-[#070b16]/60">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <SectionHeader
              align="left"
              eyebrow={homeIntroData.eyebrow}
              title={homeIntroData.title}
              description={homeIntroData.description}
            />
            <div className="mt-7">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                Discover Our Story &amp; Vision
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <h3 className="text-lg font-semibold text-white">Core Engineering Focus</h3>
            <ul className="space-y-3.5">
              {homeIntroData.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Our Capabilities"
            title="Digital Services Built for Scale"
            description="From custom web and mobile applications to AI workflow automation, we engineer end-to-end digital solutions."
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicesData.slice(0, 4).map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button to="/services" variant="secondary">
              <span>View All 10 Services</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE ARYNEX TECHNOLOGIES */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-y border-slate-800/60 bg-[#070b16]/60">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Why Choose Us"
            title="Why Choose ARYNEX TECHNOLOGIES"
            description="We combine disciplined software engineering with modern visual craft to deliver products that perform reliably."
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUsData.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card glass-card-hover rounded-2xl p-6"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-400/25 flex items-center justify-center text-cyan-300 mb-4">
                  <IconResolver name={item.iconName} className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TECHNOLOGIES WE WORK WITH */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Tech Stack"
            title="Technologies We Work With"
            description="Modern, battle-tested frameworks and tooling chosen for speed, maintainability, and scale."
          />

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {technologiesData.map((tech, idx) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="glass-card glass-card-hover rounded-xl px-4 py-4 text-center"
              >
                <p className="text-sm sm:text-base font-semibold text-white">{tech.name}</p>
                <p className="text-[11px] font-mono text-cyan-300/80 mt-1">{tech.category}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FEATURED PROJECTS */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 bg-[#070b16]/60">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Demo Showcase"
            title="Featured Projects"
            description="Illustrative demo concepts highlighting our interface engineering, SaaS dashboards, and automation capabilities."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioProjects.slice(0, 3).map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onPreview={setPreviewProject}
              />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button to="/portfolio" variant="secondary">
              <span>Explore Full Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* 7. COMPANY STATISTICS (EDITABLE PLACEHOLDERS) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {companyStatsData.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card rounded-2xl p-6 sm:p-8 text-center"
              >
                <div className="text-3xl sm:text-4xl lg:text-5xl font-bold brand-gradient-text">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-sm sm:text-base font-medium text-white">
                  {stat.label}
                </p>
                <span className="inline-block mt-2 text-[11px] font-mono text-slate-500">
                  ({stat.note})
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLIENT TESTIMONIALS (CLEARLY MARKED SAMPLE CONTENT) */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 bg-[#070b16]/60">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Sample Testimonials"
            title="What Partners Value About Working With Us"
            description="Sample testimonial placeholders below — ready to be replaced with verified client feedback."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonialsData.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Quote className="w-6 h-6 text-cyan-400/70" />
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-purple-500/15 text-purple-300 border border-purple-400/25">
                      Sample Content
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {item.quote}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80">
                  <p className="text-sm font-semibold text-white">{item.author}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. MEET THE PEOPLE BEHIND ARYNEX */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            eyebrow="Leadership"
            title="Meet the People Behind ARYNEX"
            description="Get to know the founders guiding ARYNEX Technologies toward building reliable software products and meaningful digital experiences."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {foundersData.map((founder, idx) => (
              <motion.div
                key={founder.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 flex items-start gap-5"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-cyan-400/35 flex items-center justify-center shrink-0 overflow-hidden">
                  {founder.photoUrl ? (
                    <img
                      src={founder.photoUrl}
                      alt={founder.fullName}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <span className="text-lg font-bold brand-gradient-text">
                      {founder.initials}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                    {founder.designation}
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">{founder.fullName}</h3>
                  <p className="text-sm text-slate-400 mt-2 leading-relaxed line-clamp-3">
                    {founder.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button to="/about#founders" variant="secondary">
              <span>Meet Our Founders</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* 10. FINAL CONTACT CTA */}
      <FinalCtaBanner />

      {/* Demo Project Preview Modal */}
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
              Demo Concept Preview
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
                Discuss Similar Project
              </Button>
            </div>
          </div>
        </div>
      )}
    </PageTransition>
  )
}
