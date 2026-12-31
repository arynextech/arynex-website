import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Dumbbell,
  ExternalLink,
  Layers,
  Receipt,
  Sparkles,
  Store,
} from 'lucide-react'
import PageTransition from '../components/PageTransition'
import SectionHeader from '../components/SectionHeader'
import Button from '../components/Button'
import FinalCtaBanner from '../components/FinalCtaBanner'
import IconResolver from '../components/IconResolver'
import { clientProjects, flagshipProduct, upcomingProducts } from '../data/workData'
import { servicesData } from '../data/servicesData'

function RestoDashboardMockup() {
  return (
    <div className="glass-card rounded-2xl border border-cyan-400/25 overflow-hidden bg-[#060c1a] shadow-[0_0_50px_rgba(34,211,238,0.08)]">
      {/* Window Bar */}
      <div className="px-4 py-3 border-b border-slate-800/80 flex items-center justify-between bg-[#080f20]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <span className="text-[11px] font-mono text-cyan-300/90">ARYNEX Resto — POS Console</span>
        <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-400/25 px-2 py-0.5 rounded-full">
          Preview
        </span>
      </div>

      {/* Mock POS Grid */}
      <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-4">
        {/* Left: Categories & Menu Items */}
        <div className="sm:col-span-7 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {['All', 'Starters', 'Main Course', 'Beverages'].map((cat, idx) => (
              <span
                key={cat}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium ${idx === 0
                  ? 'brand-gradient-bg text-white'
                  : 'bg-slate-900/90 text-slate-400 border border-slate-800'
                  }`}
              >
                {cat}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {[
              { name: 'Paneer Tikka', cat: 'Starters', price: '₹240' },
              { name: 'Veg Biryani', cat: 'Main Course', price: '₹280' },
              { name: 'Cold Coffee', cat: 'Beverages', price: '₹140' },
              { name: 'Butter Naan', cat: 'Breads', price: '₹50' },
            ].map((item) => (
              <div
                key={item.name}
                className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800/90 flex flex-col justify-between gap-2"
              >
                <div>
                  <p className="text-xs font-semibold text-white">{item.name}</p>
                  <p className="text-[10px] text-slate-500">{item.cat}</p>
                </div>
                <span className="text-xs font-mono text-cyan-300 font-semibold">{item.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Active Bill Preview */}
        <div className="sm:col-span-5 rounded-xl bg-slate-950/90 border border-slate-800 p-3.5 flex flex-col justify-between gap-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs border-b border-slate-800 pb-2">
              <span className="font-semibold text-white flex items-center gap-1.5">
                <Receipt className="w-3.5 h-3.5 text-cyan-400" />
                Current Bill
              </span>
              <span className="text-[10px] font-mono text-slate-500">Sample</span>
            </div>

            <div className="space-y-1.5 text-[11px] text-slate-300">
              <div className="flex justify-between">
                <span>Paneer Tikka ×1</span>
                <span className="font-mono">₹240</span>
              </div>
              <div className="flex justify-between">
                <span>Cold Coffee ×2</span>
                <span className="font-mono">₹280</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>GST (Optional)</span>
                <span className="font-mono">₹26</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800 space-y-2">
            <div className="flex justify-between text-xs font-bold text-white">
              <span>Total</span>
              <span className="font-mono text-cyan-300">₹546</span>
            </div>
            <div className="w-full py-1.5 rounded-lg brand-gradient-bg text-center text-[11px] font-semibold text-white">
              Generate &amp; Print Bill
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function OurWork() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-14 sm:pt-36 sm:pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="bg-tech-grid absolute inset-0 opacity-50 pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <SectionHeader
            eyebrow="Our Work"
            title="Products, Client Projects & Capabilities"
            description="Explore ARYNEX Technologies’ own software product, client project showcase placeholders, and core service offerings."
          />
        </div>
      </section>

      {/* 1. Flagship Product — ARYNEX Resto */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 bg-[#070b16]/60">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-5"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-wider text-cyan-300 bg-cyan-500/10 border border-cyan-400/25">
              <Sparkles className="w-3.5 h-3.5" />
              {flagshipProduct.badge}
            </span>

            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                {flagshipProduct.name}
              </h2>
              <p className="text-sm font-mono text-purple-300 mt-1.5">
                {flagshipProduct.category}
              </p>
            </div>

            <p className="text-base text-slate-300 leading-relaxed">
              {flagshipProduct.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {flagshipProduct.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2 text-sm text-slate-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 flex flex-wrap gap-3">
              <Button
                to={`/contact?service=${encodeURIComponent('Software Products')}`}
                variant="primary"
                size="lg"
              >
                <span>{flagshipProduct.demoCtaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <RestoDashboardMockup />
          </motion.div>
        </div>

        {/* Upcoming Products — Coming Soon */}
        <div className="max-w-7xl mx-auto mt-14 pt-10 border-t border-slate-800/70">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-purple-300 mb-5">
            <Clock className="w-4 h-4" />
            <span>Upcoming Products</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingProducts.map((product, idx) => {
              const Icon = product.iconName === 'BookOpen' ? BookOpen : Dumbbell
              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="glass-card glass-card-hover rounded-2xl p-6 border border-purple-400/20 hover:border-cyan-400/35 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-purple-400/30 flex items-center justify-center text-cyan-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-400/30">
                        <Clock className="w-3 h-3" />
                        {product.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white">
                        {product.name}
                      </h3>
                      <p className="text-xs font-mono text-purple-300 mt-1">
                        {product.category}
                      </p>
                    </div>

                    <p className="text-sm text-slate-400 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-800/70 flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-500">
                      In Development
                    </span>
                    <Link
                      to={`/contact?service=${encodeURIComponent('Software Products')}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
                    >
                      <span>Notify Me</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 2. Client Projects (Editable Demo Placeholders) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Client Work"
            title="Client Projects"
            description="Placeholder cards ready to be replaced with your verified client projects, live URLs, and screenshots."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clientProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between border border-slate-800/80 hover:border-cyan-400/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-400/25">
                      {project.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-purple-500/15 text-purple-200 border border-purple-400/25">
                      {project.clientLabel}
                    </span>
                  </div>

                  <div className="w-11 h-11 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-300 mb-4">
                    <Layers className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-900/90 text-slate-300 border border-slate-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/70 flex items-center justify-between">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
                    >
                      <span>View Project</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <span className="text-xs font-mono text-slate-500">
                      Link will be added soon
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Services Quick Access */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 bg-[#070b16]/60">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="What We Build"
            title="Our Services"
            description="Alongside our own products and client builds, explore all 10 service categories we offer."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {servicesData.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.id}`}
                className="glass-card glass-card-hover rounded-2xl p-4 flex flex-col justify-between gap-3 group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-lg bg-cyan-500/15 border border-cyan-400/25 flex items-center justify-center text-cyan-300">
                    <IconResolver name={service.iconName} className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">{service.number}</span>
                </div>
                <p className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                  {service.title}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button to="/services" variant="secondary">
              <Store className="w-4 h-4" />
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      <FinalCtaBanner
        title="Have a Project or Want a Demo of ARYNEX Resto?"
        description="Reach out on WhatsApp or email and let’s discuss how ARYNEX Technologies can help your business grow."
      />
    </PageTransition>
  )
}
