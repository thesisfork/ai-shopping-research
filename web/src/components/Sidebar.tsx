import { memo, useEffect, useRef } from 'react'
import { categories, docs } from '../data/docs'

interface Props {
  activeSlug: string
  onNavigate?: () => void
}

export const Sidebar = memo(function Sidebar({ activeSlug, onNavigate }: Props) {
  const navRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      const nav = navRef.current
      const active = nav?.querySelector<HTMLElement>('.is-active')
      if (!nav || !active) return
      const navRect = nav.getBoundingClientRect()
      const activeRect = active.getBoundingClientRect()
      if (activeRect.top >= navRect.top + 8 && activeRect.bottom <= navRect.bottom - 8) {
        return
      }
      const top =
        activeRect.top - navRect.top + nav.scrollTop - 24
      nav.scrollTop = Math.max(0, top)
    })
    return () => window.cancelAnimationFrame(id)
  }, [activeSlug])

  return (
    <aside className="sidebar" aria-label="竞品调研目录">
      <div className="workspace">
        <div className="ws-icon" aria-hidden="true">
          竞
        </div>
        <div className="ws-text">
          <b>AI 购物助手</b>
          <span>竞品调研</span>
        </div>
      </div>

      <div className="sidebar-nav" ref={navRef}>
        {categories.map((cat) => {
          const list = docs.filter((d) => d.category === cat.id)
          if (!list.length) return null
          return (
            <div className="nav-group" key={cat.id}>
              <div className="nav-label">{cat.name}</div>
              {list.map((doc) => (
                <a
                  key={doc.slug}
                  href={`#/doc/${doc.slug}`}
                  className={`nav-item ${activeSlug === doc.slug ? 'is-active' : ''}`}
                  onClick={onNavigate}
                  aria-current={activeSlug === doc.slug ? 'page' : undefined}
                >
                  <span className="nav-num">{doc.num}</span>
                  <span className="nav-title">{doc.title}</span>
                </a>
              ))}
            </div>
          )
        })}
      </div>
    </aside>
  )
})
