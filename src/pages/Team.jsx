import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import SectionHeader from '../components/SectionHeader'
import FounderCard from '../components/FounderCard'
import IconResolver from '../components/IconResolver'
import FinalCtaBanner from '../components/FinalCtaBanner'
import { foundersData, teamCultureData } from '../data/teamData'

export default function Team() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-16 sm:pt-36 sm:pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="bg-tech-grid absolute inset-0 opacity-50 pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <SectionHeader
            eyebrow="Leadership"
            title="Meet Our Founders"
            description="ARYNEX TECHNOLOGIES is led by two Co-Founders uniting engineering precision and digital design. Below are clearly marked placeholders ready for official founder portraits and biographies."
          />
        </div>
      </section>

      {/* Two-Column Co-Founders Showcase */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {foundersData.map((founder, idx) => (
            <FounderCard key={founder.id} founder={founder} index={idx} />
          ))}
        </div>
      </section>

      {/* Leadership & Team Culture */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 bg-[#070b16]/60">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Culture"
            title={teamCultureData.heading}
            description={teamCultureData.description}
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {teamCultureData.pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-400/25 flex items-center justify-center text-cyan-300 mb-4">
                  <IconResolver name={pillar.iconName} className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{pillar.title}</h3>
                <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </PageTransition>
  )
}
