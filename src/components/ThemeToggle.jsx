import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

const STORAGE_KEY = 'arynex-theme'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === 'light' || saved === 'dark') return saved
  return 'light'
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'light') {
      root.classList.remove('dark')
      root.classList.add('light')
    } else {
      root.classList.remove('light')
      root.classList.add('dark')
    }
    window.localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const isLight = theme === 'light'

  return (
    <button
      type="button"
      onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
      className="theme-toggle-btn p-2.5 rounded-xl border border-slate-700/80 bg-slate-900/60 text-slate-200 hover:text-cyan-300 hover:border-cyan-400/40 transition-all cursor-pointer flex items-center justify-center"
    >
      {isLight ? (
        <Moon className="w-4 h-4 text-slate-700" />
      ) : (
        <Sun className="w-4 h-4 text-amber-300" />
      )}
    </button>
  )
}

