import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { Code2, Cpu, Layers, Sparkles } from 'lucide-react'

export default function HeroVisual() {
  const containerRef = useRef(null)
  const ring1Ref = useRef(null)
  const ring2Ref = useRef(null)
  const float1Ref = useRef(null)
  const float2Ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(ring1Ref.current, {
        rotation: 360,
        duration: 28,
        repeat: -1,
        ease: 'none',
      })
      gsap.to(ring2Ref.current, {
        rotation: -360,
        duration: 20,
        repeat: -1,
        ease: 'none',
      })
      gsap.to(float1Ref.current, {
        y: -10,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to(float2Ref.current, {
        y: 10,
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[500px] aspect-square mx-auto flex items-center justify-center select-none"
      aria-hidden="true"
    >
      {/* Ambient Radial Glow */}
      <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-600/15 to-purple-600/25 blur-3xl pointer-events-none" />

      {/* Outer Orbital Ring */}
      <div
        ref={ring1Ref}
        className="absolute inset-4 rounded-full border border-cyan-400/20 border-dashed"
      >
        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_16px_#22d3ee]" />
        <span className="absolute bottom-6 right-6 w-2.5 h-2.5 rounded-full bg-purple-400 shadow-[0_0_14px_#a855f7]" />
      </div>

      {/* Inner Orbital Ring */}
      <div
        ref={ring2Ref}
        className="absolute inset-14 rounded-full border border-purple-400/25"
      >
        <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-blue-400 shadow-[0_0_14px_#3b82f6]" />
      </div>

      {/* Central Core */}
      <div className="relative z-10 w-44 h-44 sm:w-52 sm:h-52 rounded-3xl glass-card brand-border-glow flex flex-col items-center justify-center p-6 text-center shadow-2xl">
        <div className="w-16 h-16 rounded-2xl brand-gradient-bg flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.35)] mb-3">
          <Cpu className="w-8 h-8 text-white" />
        </div>
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-300">
          ARYNEX CORE
        </span>
        <span className="text-sm font-semibold text-white mt-1">
          Next-Gen Systems
        </span>
        <div className="mt-3 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] font-mono text-slate-400">Architecture Ready</span>
        </div>
      </div>

      {/* Floating Tech Card 1 */}
      <div
        ref={float1Ref}
        className="absolute top-6 right-0 sm:right-2 z-20 glass-card rounded-2xl px-4 py-3 border border-cyan-400/25 shadow-xl flex items-center gap-3"
      >
        <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
          <Code2 className="w-4 h-4" />
        </div>
        <div>
          <p className="text-xs font-semibold text-white">Clean React UI</p>
          <p className="text-[11px] font-mono text-slate-400">Modular &amp; Fast</p>
        </div>
      </div>

      {/* Floating Tech Card 2 */}
      <div
        ref={float2Ref}
        className="absolute bottom-8 left-0 sm:left-2 z-20 glass-card rounded-2xl px-4 py-3 border border-purple-400/25 shadow-xl flex items-center gap-3"
      >
        <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-purple-300">
          <Layers className="w-4 h-4" />
        </div>
        <div>
          <p className="text-xs font-semibold text-white">AI &amp; Cloud Scale</p>
          <p className="text-[11px] font-mono text-slate-400">Built to Evolve</p>
        </div>
      </div>

      {/* Floating Sparkle Badge */}
      <div className="hidden sm:flex absolute bottom-12 right-6 z-20 glass-card rounded-full px-3 py-1.5 border border-blue-400/25 items-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5 text-blue-400" />
        <span className="text-[11px] font-mono text-slate-300">60fps Motion</span>
      </div>
    </div>
  )
}
