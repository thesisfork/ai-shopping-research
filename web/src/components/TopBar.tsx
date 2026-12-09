interface Props {
  title: string
  theme: 'day' | 'night'
  onToggleTheme: () => void
  size: number
  onFont: (delta: number) => void
  onMenu: () => void
}

const MenuIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" strokeLinecap="round" />
  </svg>
)

const ThemeIcon = ({ theme }: { theme: 'day' | 'night' }) =>
  theme === 'day' ? (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M13.2 10.4A5.7 5.7 0 0 1 5.6 2.8a5.7 5.7 0 1 0 7.6 7.6Z" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="8" cy="8" r="2.9" />
      <path d="M8 1.4v1.6M8 13v1.6M1.4 8H3M13 8h1.6M3.3 3.3l1.1 1.1M11.6 11.6l1.1 1.1M12.7 3.3l-1.1 1.1M4.4 11.6l-1.1 1.1" strokeLinecap="round" />
    </svg>
  )

export function TopBar({ title, theme, onToggleTheme, size, onFont, onMenu }: Props) {
  return (
    <header className="topbar">
      <button type="button" className="icon-btn menu-btn" onClick={onMenu} aria-label="打开目录">
        <MenuIcon />
      </button>

      <div className="crumbs" title={title}>
        <span className="crumb-root">竞品调研</span>
        <span className="crumb-sep">/</span>
        <span className="crumb-current">{title}</span>
      </div>

      <div className="top-actions">
        <div className="font-ctl" role="group" aria-label="正文字号">
          <button type="button" onClick={() => onFont(-1)} aria-label="缩小字号">
            A−
          </button>
          <span aria-live="polite">{size}</span>
          <button type="button" onClick={() => onFont(1)} aria-label="放大字号">
            A+
          </button>
        </div>
        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label={theme === 'day' ? '切换到夜读' : '切换到日读'}
          title={theme === 'day' ? '夜读' : '日读'}
        >
          <ThemeIcon theme={theme} />
        </button>
      </div>
    </header>
  )
}
