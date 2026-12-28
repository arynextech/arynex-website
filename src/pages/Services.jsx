import PageTransition from '../components/PageTransition'
import SectionHeader from '../components/SectionHeader'
import ServiceCard from '../components/ServiceCard'
import FinalCtaBanner from '../components/FinalCtaBanner'
import { servicesData } from '../data/servicesData'

export default function Services() {
  return (
    <PageTransition>
      <section className="pt-32 pb-16 sm:pt-36 sm:pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="bg-tech-grid absolute inset-0 opacity-50 pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <SectionHeader
            eyebrow="What We Offer"
            title="Full-Spectrum Software & Digital Services"
            description="Modular, scalable engineering and design services tailored to your product roadmap. Service details are structured for easy updates as offerings evolve."
          />
        </div>
      </section>

      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {servicesData.map((service, idx) => (
            <ServiceCard key={service.id} service={service} detailed index={idx} />
          ))}
        </div>
      </section>

      <FinalCtaBanner
        title="Need a Custom Scope or Technical Consultation?"
        description="Tell us about your project goals and we will help shape the right architecture, timeline, and engineering approach."
      />
    </PageTransition>
  )
}
