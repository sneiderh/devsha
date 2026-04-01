import { useRef, useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { gsap } from 'gsap'
import ThemeToggle from '../ui/ThemeToggle'
import { useTheme } from '../../context/ThemeContext'

// ── Icons ─────────────────────────────────────────────────────────────
function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.44 9.82 8.21 11.41.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.09 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58C20.56 21.82 24 17.31 24 12 24 5.37 18.63 0 12 0z" />
    </svg>
  )
}

function UpworkIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.56 14.29c-1.2 0-2.32-.49-3.18-1.28l.47-2.22.02-.09c.19-1.06.8-2.84 2.69-2.84 1.41 0 2.56 1.15 2.56 2.56 0 1.42-1.15 2.87-2.56 2.87zm0-8.04c-2.6 0-4.64 1.69-5.49 4.44-.8-1.43-1.4-3.15-1.76-4.6H8.85v5.57c0 1.33-1.08 2.41-2.41 2.41-1.33 0-2.41-1.08-2.41-2.41V6.09H1.5v5.57c0 2.68 2.18 4.86 4.94 4.86 2.68 0 4.86-2.18 4.86-4.86V9.97c.35 1.1.87 2.28 1.55 3.37l-2 9.37h2.57l1.28-6.03c.97.71 2.1 1.13 3.35 1.13 3 0 5.44-2.44 5.44-5.44 0-2.97-2.44-5.12-5.44-5.12l.01-.1z"/>
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/>
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <line x1="3" y1="6"  x2="21" y2="6"  />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <line x1="18" y1="6"  x2="6"  y2="18" />
      <line x1="6"  y1="6"  x2="18" y2="18" />
    </svg>
  )
}

// ── Logo SVG ──────────────────────────────────────────────────────────
function LogoDS({ pulse }) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="D+S logo"
      className={pulse ? 'logo-pulse' : ''}
    >
      <style>{`
        .logo-pulse { animation: logoPulse 3s ease-in-out infinite; }
        @keyframes logoPulse {
          0%,100% { filter: drop-shadow(0 0 6px var(--accent-red)); }
          50%      { filter: drop-shadow(0 0 14px var(--accent-pink)); }
        }
        @media (prefers-reduced-motion: reduce) {
          .logo-pulse { animation: none; filter: drop-shadow(0 0 6px var(--accent-red)); }
        }
      `}</style>
      <text x="2"  y="34" fontFamily="system-ui,sans-serif" fontWeight="800" fontSize="26" fill="var(--accent-red)">D</text>
      <text x="24" y="34" fontFamily="system-ui,sans-serif" fontWeight="800" fontSize="26" fill="var(--accent-pink)">S</text>
      <line x1="23" y1="8" x2="23" y2="40" stroke="var(--accent-cyan)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    </svg>
  )
}

// ── Nav link config ───────────────────────────────────────────────────
const NAV_LINKS = [
  { to: '/portfolio',         label: 'Portfolio'          },
  { to: '/creative-partners', label: 'Creative Partners'  },
  { to: '/contact',           label: 'Contact'            },
]

const SOCIAL_LINKS = [
  { href: 'https://github.com',   label: 'GitHub',   Icon: GitHubIcon   },
  { href: 'https://upwork.com',   label: 'Upwork',   Icon: UpworkIcon   },
  { href: 'https://linkedin.com', label: 'LinkedIn', Icon: LinkedInIcon },
]

// ─────────────────────────────────────────────────────────────────────
export default function Sidebar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme } = useTheme()
  const overlayRef  = useRef(null)
  const drawerRef   = useRef(null)
  const navItemsRef = useRef([])

  // ── Open/close animation ───────────────────────────────────────────
  useEffect(() => {
    const tl = gsap.timeline()
    if (menuOpen) {
      // show overlay + slide drawer in
      tl.set(overlayRef.current, { display: 'block' })
        .fromTo(overlayRef.current,  { opacity: 0 }, { opacity: 1, duration: 0.25 })
        .fromTo(drawerRef.current,   { x: '-100%' }, { x: '0%', duration: 0.4, ease: 'cubic-bezier(0.34,1.56,0.64,1)' }, '<')
        .fromTo(
          navItemsRef.current.filter(Boolean),
          { x: -20, opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.07, duration: 0.3, ease: 'power2.out' },
          '-=0.15'
        )
    } else {
      tl.to(drawerRef.current,  { x: '-100%', duration: 0.3, ease: 'power2.in' })
        .to(overlayRef.current,  { opacity: 0, duration: 0.2 }, '<')
        .set(overlayRef.current, { display: 'none' })
    }
  }, [menuOpen])

  // close on Escape
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      {/* ── Desktop Sidebar ─────────────────────────────────────── */}
      <aside
        aria-label="Site navigation"
        className="hidden lg:flex flex-col items-center py-8 px-3 gap-8 glass"
        style={{
          width: 'var(--sidebar-width)',
          minHeight: '100dvh',
          position: 'sticky',
          top: 0,
          borderRight: '1px solid var(--border-color)',
          zIndex: 40,
          flexShrink: 0,
        }}
      >
        {/* Logo */}
        <NavLink to="/" aria-label="Home">
          <LogoDS pulse />
        </NavLink>

        {/* Burger trigger (desktop — hover expands) */}
        <button
          onClick={() => setMenuOpen(true)}
          aria-expanded={menuOpen}
          aria-label="Open navigation menu"
          className="flex flex-col items-center justify-center w-10 h-10 rounded-lg transition-all duration-200 hover:scale-110"
          style={{ color: 'var(--text-secondary)' }}
          onMouseEnter={e => {
            e.currentTarget.style.color    = 'var(--accent-red)'
            e.currentTarget.style.boxShadow = '0 0 10px rgba(255,0,110,0.3)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.color    = 'var(--text-secondary)'
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          <MenuIcon />
        </button>

        <div className="flex-1" />

        {/* Social icons */}
        <nav aria-label="Social links" className="flex flex-col gap-4">
          {SOCIAL_LINKS.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200"
              style={{ color: 'var(--text-secondary)' }}
              onMouseEnter={e => {
                e.currentTarget.style.color    = 'var(--accent-cyan)'
                e.currentTarget.style.transform = 'scale(1.2)'
                e.currentTarget.style.boxShadow = '0 0 12px rgba(0,255,245,0.4)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color    = 'var(--text-secondary)'
                e.currentTarget.style.transform = 'scale(1)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <Icon />
            </a>
          ))}
        </nav>

        {/* Theme toggle */}
        <ThemeToggle />
      </aside>

      {/* ── Mobile top bar ─────────────────────────────────────────── */}
      <header
        className="lg:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 h-14 glass"
        style={{ borderBottom: '1px solid var(--border-color)' }}
      >
        <NavLink to="/" aria-label="Home">
          <LogoDS pulse={false} />
        </NavLink>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-label="Open navigation menu"
            style={{ color: 'var(--text-secondary)' }}
            className="p-2 rounded-lg"
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      {/* ── Overlay ──────────────────────────────────────────────────── */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-50"
        style={{
          display: 'none',
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(4px)',
        }}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* ── Slide-in Drawer ──────────────────────────────────────────── */}
      <nav
        ref={drawerRef}
        aria-label="Main menu"
        role="dialog"
        aria-modal="true"
        className="fixed top-0 left-0 h-full z-50 flex flex-col py-8 px-6 glass"
        style={{
          width: 'min(var(--sidebar-expanded), 85vw)',
          transform: 'translateX(-100%)',
          borderRight: '1px solid var(--border-color)',
          willChange: 'transform',
        }}
      >
        {/* Header row */}
        <div className="flex items-center justify-between mb-10">
          <LogoDS pulse />
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            style={{ color: 'var(--text-secondary)' }}
            className="p-2 rounded-lg hover:scale-110 transition-transform"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Nav links */}
        <ul className="flex flex-col gap-2 list-none" role="list">
          {NAV_LINKS.map(({ to, label }, i) => (
            <li key={to}>
              <NavLink
                to={to}
                ref={el => (navItemsRef.current[i] = el)}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-base font-semibold transition-all duration-200"
                style={({ isActive }) => ({
                  color:      isActive ? 'var(--accent-red)' : 'var(--text-primary)',
                  background: isActive ? 'rgba(255,0,110,0.1)' : 'transparent',
                  borderLeft: isActive ? '3px solid var(--accent-red)' : '3px solid transparent',
                })}
                onMouseEnter={e => {
                  e.currentTarget.style.color      = 'var(--accent-red)'
                  e.currentTarget.style.background  = 'rgba(255,0,110,0.08)'
                  e.currentTarget.style.textShadow  = '0 0 8px rgba(255,0,110,0.5)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color      = 'var(--text-primary)'
                  e.currentTarget.style.background  = 'transparent'
                  e.currentTarget.style.textShadow  = 'none'
                }}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex-1" />

        {/* Social links */}
        <div className="flex gap-4 mb-4">
          {SOCIAL_LINKS.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200"
              style={{ color: 'var(--text-secondary)' }}
              onMouseEnter={e => {
                e.currentTarget.style.color    = 'var(--accent-cyan)'
                e.currentTarget.style.transform = 'scale(1.2)'
                e.currentTarget.style.boxShadow = '0 0 12px rgba(0,255,245,0.4)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color    = 'var(--text-secondary)'
                e.currentTarget.style.transform = 'scale(1)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <Icon />
            </a>
          ))}
        </div>

        <ThemeToggle />
      </nav>
    </>
  )
}
