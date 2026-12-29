import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Info } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import SectionHeader from '../components/SectionHeader'
import ServiceCard from '../components/ServiceCard'
import FinalCtaBanner from '../components/FinalCtaBanner'
import { serviceGroups, servicesData } from '../data/servicesData'

export default function Services() {
  const [activeGroup, setActiveGroup] = useState('All')

  const filteredServices =
    activeGroup === 'All'
      ? servicesData
      : servicesData.filter((service) => service.group === activeGroup)

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-12 sm:pt-36 sm:pb-14 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="bg-tech-grid absolute inset-0 opacity-50 pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <SectionHeader
            eyebrow="Our Services"
            title="Software Development & Digital Transformation Services"
            description="Explore our 10 core service categories designed to help businesses build scalable software products, modernize operations, and grow digitally."
          />

          {/* Interactive Category Filter Pills */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {serviceGroups.map((group) => {
              const isActive = activeGroup === group
              const count =
                group === 'All'
                  ? servicesData.length
                  : servicesData.filter((s) => s.group === group).length

              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setActiveGroup(group)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-400 hover:text-slate-200 bg-slate-900/60 border border-slate-800/80'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="serviceFilterPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/25 via-blue-500/25 to-purple-500/25 border border-cyan-400/45 shadow-[0_0_20px_rgba(34,211,238,0.18)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span>{group}</span>
                    <span className="text-[11px] font-mono opacity-70">{count}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Cards Grid */}
      <section className="pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service, idx) => (
                <ServiceCard key={service.id} service={service} detailed index={idx} />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Service Availability Disclaimer */}
          <div className="max-w-4xl mx-auto mt-12">
            <div className="glass-card rounded-2xl p-5 sm:p-6 border border-cyan-400/20 flex items-start gap-3.5 text-sm text-slate-300">
              <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <span className="font-semibold text-white">Service Availability Note:</span>{' '}
                Availability, timelines, and exact deliverables for each service are subject to
                project requirements and technical assessment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner
        title="Need a Custom Scope or Technical Consultation?"
        description="Tell us about your project goals and we will help shape the right architecture, timeline, and engineering approach."
      />
    </PageTransition>
  )
}
