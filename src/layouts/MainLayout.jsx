import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import FloatingActions from '../components/FloatingActions'
import CustomCursor from '../components/CustomCursor'

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#050811] text-slate-100 relative overflow-x-hidden">
      {/* Subtle Ambient Background Gradients */}
      <div
        className="fixed top-[-20%] left-[-10%] w-[520px] h-[520px] rounded-full bg-cyan-500/8 blur-[140px] pointer-events-none z-0"
        aria-hidden="true"
      />
      <div
        className="fixed bottom-[-20%] right-[-10%] w-[520px] h-[520px] rounded-full bg-purple-600/10 blur-[140px] pointer-events-none z-0"
        aria-hidden="true"
      />

      <Navbar />

      <main className="flex-1 relative z-10">
        <Outlet />
      </main>

      <Footer />

      <FloatingActions />

      <CustomCursor />
    </div>
  )
}
