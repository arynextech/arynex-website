import { motion } from 'framer-motion'
import { CheckCircle2, Eye, Target } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import SectionHeader from '../components/SectionHeader'
import IconResolver from '../components/IconResolver'
import FinalCtaBanner from '../components/FinalCtaBanner'
import { aboutData } from '../data/aboutData'

export default function About() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-16 sm:pt-36 sm:pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="bg-tech-grid absolute inset-0 opacity-50 pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <SectionHeader
            eyebrow={aboutData.intro.eyebrow}
            title={aboutData.intro.title}
            description={aboutData.intro.description}
          />
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 bg-[#070b16]/60">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-5"
          >
            <h2 className="text-3xl font-bold text-white">{aboutData.story.title}</h2>
            {aboutData.story.paragraphs.map((para) => (
              <p key={para} className="text-slate-300 leading-relaxed text-base sm:text-lg">
                {para}
              </p>
            ))}
          </motion.div>

          {/* Mission & Vision Cards */}
          <div className="lg:col-span-5 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="glass-card rounded-2xl p-6 border border-cyan-400/20"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-white">{aboutData.mission.title}</h3>
              </div>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                {aboutData.mission.description}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="glass-card rounded-2xl p-6 border border-purple-400/20"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-purple-300">
                  <Eye className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-white">{aboutData.vision.title}</h3>
              </div>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                {aboutData.vision.description}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Our Principles"
            title="Our Core Values"
            description="The engineering and design standards that guide every decision we make."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutData.coreValues.map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card glass-card-hover rounded-2xl p-6"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-400/25 flex items-center justify-center text-cyan-300 mb-4">
                  <IconResolver name={value.iconName} className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{value.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Approach */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 bg-[#070b16]/60">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="How We Build"
            title="Our Development Approach"
            description="A structured, transparent workflow from initial discovery to production launch."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutData.approach.map((phase, idx) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card rounded-2xl p-6 relative"
              >
                <span className="text-3xl font-bold font-mono brand-gradient-text">
                  {phase.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-white">{phase.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  {phase.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Goals */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto glass-card rounded-3xl p-8 sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
            Company Goals &amp; Roadmap
          </h2>
          <ul className="space-y-4">
            {aboutData.goals.map((goal) => (
              <li key={goal} className="flex items-start gap-3 text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <span className="text-base leading-relaxed">{goal}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCtaBanner />
    </PageTransition>
  )
}
