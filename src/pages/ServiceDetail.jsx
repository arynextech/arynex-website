import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import IconResolver from '../components/IconResolver'
import Button from '../components/Button'
import FinalCtaBanner from '../components/FinalCtaBanner'
import { servicesData } from '../data/servicesData'

export default function ServiceDetail() {
  const { id } = useParams()
  const service = servicesData.find((item) => item.id === id)

  if (!service) {
    return (
      <PageTransition>
        <section className="pt-36 pb-24 px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-xl mx-auto space-y-6">
            <h1 className="text-3xl font-bold text-white">Service Not Found</h1>
            <p className="text-slate-400">
              The requested service page could not be found. Explore all available service
              categories below.
            </p>
            <Button to="/services" variant="primary">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Services</span>
            </Button>
          </div>
        </section>
      </PageTransition>
    )
  }

  const relatedServices = servicesData.filter((item) => item.id !== service.id).slice(0, 3)

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-12 sm:pt-36 sm:pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="bg-tech-grid absolute inset-0 opacity-50 pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 hover:text-cyan-200 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-start gap-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shrink-0">
              <IconResolver name={service.iconName} className="w-8 h-8" />
            </div>

            <div className="space-y-4">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-500/10 border border-cyan-400/25 text-cyan-300">
                Service {service.number}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                {service.fullDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Scope */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-8">
          {service.image && (
            <div className="glass-card rounded-3xl overflow-hidden border border-slate-800/80 aspect-[16/9] relative">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050811]/70 via-transparent to-transparent pointer-events-none" />
            </div>
          )}

          <div className="glass-card rounded-3xl p-6 sm:p-8 lg:p-10">
            <h2 className="text-2xl font-bold text-white mb-6">What&apos;s Included</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.deliverables.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80"
                >
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-slate-200 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-3 p-4 rounded-2xl bg-cyan-500/5 border border-cyan-400/20 text-slate-300 text-sm">
              <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <p>
                Service delivery, timelines, and exact features are subject to project requirements
                and technical assessment.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                to={`/contact?service=${encodeURIComponent(service.title)}`}
                variant="primary"
                size="lg"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button to="/services" variant="secondary" size="lg">
                <span>View All Services</span>
              </Button>
            </div>
          </div>

          {/* Related Services */}
          <div className="pt-4">
            <h2 className="text-xl font-bold text-white mb-5">Explore Other Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/services/${rel.id}`}
                  className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/25 flex items-center justify-center text-cyan-300">
                        <IconResolver name={rel.iconName} className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono text-slate-500">{rel.number}</span>
                    </div>
                    <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-400 line-clamp-2">
                      {rel.shortDescription}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
                    Learn More
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner
        title={`Ready to Discuss ${service.title}?`}
        description="Share your requirements with ARYNEX Technologies and we will evaluate the right solution and roadmap for your business."
      />
    </PageTransition>
  )
}
