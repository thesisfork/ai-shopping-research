import { useEffect, useRef, useState } from 'react'
import { Article } from './components/Article'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { docBySlug } from './data/docs'
import { useRoute } from './lib/router'

type Theme = 'day' | 'night'

function readTheme(): Theme {
  return localStorage.getItem('atlas-theme') === 'night' ? 'night' : 'day'
}

function readSize() {
  const value = Number(localStorage.getItem('atlas-size'))
  return value >= 15 && value <= 20 ? value : 16
}

export default function App() {
  const route = useRoute()
  const doc = docBySlug.get(route.slug) ?? docBySlug.get('overview')!
  const [theme, setTheme] = useState<Theme>(readTheme)
  const [size, setSize] = useState(readSize)
  const [menu, setMenu] = useState(false)
  const mainRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 })
    setMenu(false)
  }, [doc.slug])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('atlas-theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.style.setProperty('--reading-size', `${size}px`)
    localStorage.setItem('atlas-size', String(size))
  }, [size])

  useEffect(() => {
    if (!menu) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenu(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menu])

  const toggleTheme = () => setTheme((value) => (value === 'day' ? 'night' : 'day'))
  const changeFont = (delta: number) => setSize((value) => Math.min(20, Math.max(15, value + delta)))

  return (
    <div className="app">
      <Sidebar activeSlug={doc.slug} />

      <TopBar
        title={doc.title}
        theme={theme}
        onToggleTheme={toggleTheme}
        size={size}
        onFont={changeFont}
        onMenu={() => setMenu(true)}
      />

      <div className="main-scroll" ref={mainRef}>
        <Article key={doc.slug} slug={doc.slug} />
      </div>

      {menu && (
        <div className="drawer" role="dialog" aria-modal="true" aria-label="竞品调研目录">
          <button type="button" className="drawer-backdrop" onClick={() => setMenu(false)} aria-label="关闭目录" />
          <div className="drawer-panel">
            <button type="button" className="drawer-close" onClick={() => setMenu(false)} aria-label="关闭目录">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" strokeLinecap="round" />
              </svg>
            </button>
            <Sidebar activeSlug={doc.slug} onNavigate={() => setMenu(false)} />
          </div>
        </div>
      )}
    </div>
  )
}
