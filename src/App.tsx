
import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import {
  ArrowUpRight,
  Menu,
  X,
  Github,
  Instagram,
  Linkedin,
  Facebook,
  Mail,
  Sun,
  Moon,
  Monitor,
} from 'lucide-react'

import HomePage from './pages/HomePage'
import GearPage from './pages/GearPage'
import ResourcesPage from './pages/ResourcesPage'
import TechStackPage from './pages/TechStackPage'

const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', Icon: Linkedin },
  { label: 'Instagram', href: 'https://www.instagram.com/abcdefjinro', Icon: Instagram },
  { label: 'GitHub', href: 'https://github.com/trishadelantar000', Icon: Github },
  { label: 'Gmail', href: 'mailto:trishadelantar6@gmail.com', Icon: Mail },
  { label: 'Facebook', href: 'https://www.facebook.com/trisha.delantar.25348', Icon: Facebook },
]

const navItems = [
  { label: 'Gear', path: '/gear' },
  { label: 'Resources', path: '/resources' },
  { label: 'Tech Stack', path: '/techstack' },
]

type ThemeMode = 'dark' | 'light' | 'system'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('portfolio-theme')

    return saved === 'dark' || saved === 'light' || saved === 'system'
      ? saved
      : 'system'
  })

  const [currentPath, setCurrentPath] = useState(() =>
    window.location.hash.startsWith('#/')
      ? window.location.hash.slice(1)
      : '/'
  )

  useEffect(() => {
    const applyTheme = () => {
      const systemDark = window.matchMedia(
        '(prefers-color-scheme: dark)'
      ).matches

      const theme =
        themeMode === 'system'
          ? systemDark
            ? 'dark'
            : 'light'
          : themeMode

      document.documentElement.dataset.theme = theme
    }

    applyTheme()
    localStorage.setItem('portfolio-theme', themeMode)

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    media.addEventListener('change', applyTheme)

    return () => media.removeEventListener('change', applyTheme)
  }, [themeMode])

  useEffect(() => {
    const syncPath = () => {
      setCurrentPath(
        window.location.hash.startsWith('#/')
          ? window.location.hash.slice(1)
          : '/'
      )

      setMenuOpen(false)
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('hashchange', syncPath)
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('hashchange', syncPath)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-is-open', menuOpen)

    return () => {
      document.body.classList.remove('menu-is-open')
    }
  }, [menuOpen])

  const isHome =
    currentPath === '/' || currentPath === '/index.html'

  const closeMenu = () => setMenuOpen(false)

  const goHomeTop = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()

    if (window.location.hash !== '#/') {
      window.location.hash = '/'
    }

    setCurrentPath('/')
    setMenuOpen(false)

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <div className="portfolio-shell">
      <aside
        id="site-sidebar"
        className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}
      >
        <div className="sidebar-top">
          <a
            className="brand"
            href="#/"
            onClick={goHomeTop}
          >
            Trisha Delantar
          </a>

          <button
            className="close-menu icon-button"
            onClick={closeMenu}
            aria-label="Close navigation"
          >
            <X size={19} />
          </button>
        </div>

        <nav className="side-nav" aria-label="Main navigation">
          <p className="nav-caption">Explore</p>

          {navItems.map((item) => (
            <a
              key={item.path}
              href={`#${item.path}`}
              onClick={closeMenu}
              className={`nav-link ${
                currentPath === item.path ? 'nav-link-active' : ''
              }`}
            >
              <span>{item.label}</span>
              <ArrowUpRight className="nav-arrow" size={14} />
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <p className="sidebar-note">Let's connect</p>

          <div className="socials" aria-label="Social links">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noreferrer"
                aria-label={label}
                title={label}
              >
                <Icon size={17} strokeWidth={1.7} />
              </a>
            ))}
          </div>

          <div className="theme-control">
            <p className="theme-label">Appearance</p>

            <div
              className="theme-options"
              role="group"
              aria-label="Choose appearance"
            >
              <button
                type="button"
                className={`theme-option ${
                  themeMode === 'dark' ? 'theme-option-active' : ''
                }`}
                onClick={() => setThemeMode('dark')}
                aria-pressed={themeMode === 'dark'}
                title="Dark theme"
              >
                <Moon size={14} />
                <span>Dark</span>
              </button>

              <button
                type="button"
                className={`theme-option ${
                  themeMode === 'light' ? 'theme-option-active' : ''
                }`}
                onClick={() => setThemeMode('light')}
                aria-pressed={themeMode === 'light'}
                title="Light theme"
              >
                <Sun size={14} />
                <span>Light</span>
              </button>

              <button
                type="button"
                className={`theme-option ${
                  themeMode === 'system' ? 'theme-option-active' : ''
                }`}
                onClick={() => setThemeMode('system')}
                aria-pressed={themeMode === 'system'}
                title="Follow system"
              >
                <Monitor size={14} />
                <span>System</span>
              </button>
            </div>
          </div>

        </div>
      </aside>

      {menuOpen && (
        <button
          className="mobile-scrim"
          onClick={closeMenu}
          aria-label="Close menu"
        />
      )}

      <main className="main-content" id="home">
        <header className="mobile-header">
          <a
            className="brand"
            href="#/"
            onClick={goHomeTop}
          >
            Trisha Delantar
          </a>

          <button
            className="icon-button hamburger-button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="site-sidebar"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </header>

        {isHome ? (
          <HomePage />
        ) : (
          <>
            <section className="content-section section-wrap page-content page-only">
              <a className="back-home" href="#/" onClick={goHomeTop}>
                ← Back to home
              </a>

              {currentPath === '/gear' && <GearPage />}
              {currentPath === '/resources' && <ResourcesPage />}
              {currentPath === '/techstack' && <TechStackPage />}

              {!['/gear', '/resources', '/techstack'].includes(currentPath) && (
                <>
                  <div className="section-heading">
                    <div className="section-title-line">
                      <span className="section-number">404</span>
                      <h2>Page not found</h2>
                    </div>
                    <p>This page doesn't exist. Head back to the homepage.</p>
                  </div>

                  <a className="contact-link" href="#/" onClick={goHomeTop}>
                    Back to home <ArrowUpRight size={16} />
                  </a>
                </>
              )}
            </section>

            <footer className="subpage-footer section-wrap">
              <span>© {new Date().getFullYear()} Trisha Delantar</span>
              <span>CC104 Final Project</span>
            </footer>
          </>
        )}
      </main>
    </div>
  )
}

export default App
