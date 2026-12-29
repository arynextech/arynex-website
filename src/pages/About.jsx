import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, Target } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import SectionHeader from '../components/SectionHeader'
import IconResolver from '../components/IconResolver'
import FounderCard from '../components/FounderCard'
import FinalCtaBanner from '../components/FinalCtaBanner'
import { aboutData } from '../data/aboutData'
import { foundersData, foundersSectionData } from '../data/teamData'

export default function About() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash === '#founders') {
      const el = document.getElementById('founders')
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 120)
      }
    }
  }, [hash])

  return (
    <PageTransition>
      {/* 1. About ARYNEX Technologies Hero */}
      <section className="pt-32 pb-16 sm:pt-36 sm:pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="bg-tech-grid absolute inset-0 opacity-50 pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <SectionHeader
            eyebrow={aboutData.intro.eyebrow}
            title={aboutData.intro.title}
            description={aboutData.intro.description}
          />
          <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
            {aboutData.intro.subDescription}
          </p>
        </div>
      </section>

      {/* 2 & 3. Mission & Vision */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 bg-[#070b16]/60">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="glass-card glass-card-hover rounded-3xl p-7 sm:p-9 border border-cyan-400/20"
          >
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-white">{aboutData.mission.title}</h2>
            </div>
            <p className="text-base text-slate-300 leading-relaxed">
              {aboutData.mission.description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="glass-card glass-card-hover rounded-3xl p-7 sm:p-9 border border-purple-400/20"
          >
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-purple-300">
                <Eye className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-white">{aboutData.vision.title}</h2>
            </div>
            <p className="text-base text-slate-300 leading-relaxed">
              {aboutData.vision.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 4. Our Core Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="What Guides Us"
            title="Our Core Values"
            description="The principles behind how we build software and work with every business."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {aboutData.coreValues.map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`glass-card glass-card-hover rounded-2xl p-6 ${
                  idx === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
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

      {/* 5. Meet Our Founders */}
      <section
        id="founders"
        className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 bg-[#070b16]/60 scroll-mt-20"
      >
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            eyebrow={foundersSectionData.subheading}
            title={foundersSectionData.heading}
            description={foundersSectionData.description}
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
            {foundersData.map((founder, idx) => (
              <FounderCard key={founder.id} founder={founder} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </PageTransition>
  )
}
