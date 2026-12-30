import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { profile } from '../content.js'
import { iconButton } from '../ui.js'

const icon = iconButton
const swap = 'absolute inset-0 motion-safe:transition-all motion-safe:duration-500'

function Sun({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

function Moon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  )
}

export default function Header({ links }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const nav = useRef(null)

  // Escape or a tap outside closes the mobile menu
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onTap = (e) => !nav.current.contains(e.target) && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onTap)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onTap)
    }
  }, [open])

  // Highlights the menu link of the section you are reading
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        setActive((prev) => {
          let next = prev
          for (const e of entries) if (!e.isIntersecting && e.target.id === next) next = ''
          for (const e of entries) if (e.isIntersecting) next = e.target.id
          return next
        })
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    links.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [links])

  function toggleTheme() {
    const next = !dark
    const apply = () => {
      setDark(next)
      document.documentElement.classList.toggle('dark', next)
    }
    // Cross-fade between themes where the browser supports it
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(() => flushSync(apply))
    } else {
      apply()
    }
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      // storage can be blocked; the toggle still works for this visit
    }
  }

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-white/50 backdrop-blur-md dark:bg-slate-950/50">
      <nav ref={nav} className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-2 gap-y-0 px-4 py-2 sm:gap-x-4 sm:gap-y-1 sm:px-6 sm:py-2.5 lg:px-8">
        <a href="#top" className="group mr-auto truncate font-bold hover:text-accent-ink">
          <span aria-hidden="true" className="mr-1.5 text-accent-ink group-hover:animate-pulse">&gt;</span>{profile.name}
        </a>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          title={dark ? 'Light theme' : 'Dark theme'}
          className={`${icon} sm:order-last`}
        >
          <span className="relative block size-5">
            <Sun className={`${swap} ${dark ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-50 opacity-0'}`} />
            <Moon className={`${swap} ${dark ? '-rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'}`} />
          </span>
        </button>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className={`${icon} sm:hidden`}
        >
          <span className="relative block h-3.5 w-5">
            <span className={`absolute inset-x-0 h-0.5 rounded bg-current motion-safe:transition-all motion-safe:duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
            <span className={`absolute inset-x-0 top-1.5 h-0.5 rounded bg-current motion-safe:transition-all motion-safe:duration-300 ${open ? 'scale-x-0 opacity-0' : ''}`} />
            <span className={`absolute inset-x-0 h-0.5 rounded bg-current motion-safe:transition-all motion-safe:duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
          </span>
        </button>

        {/* Mobile: the row height animates from 0 to full. Desktop: wrapper disappears. */}
        <div
          data-open={open}
          className="grid w-full grid-rows-[0fr] data-[open=true]:grid-rows-[1fr] motion-safe:transition-[grid-template-rows] motion-safe:duration-300 motion-safe:ease-out sm:contents"
        >
          <ul
            id="menu"
            className={`${open ? 'visible' : 'invisible delay-300'} grid min-h-0 grid-cols-2 gap-2 overflow-hidden motion-safe:transition-[visibility] sm:visible sm:flex sm:w-auto sm:flex-wrap sm:gap-x-1 sm:gap-y-1 sm:overflow-visible`}
          >
            {links.map((link, i) => (
              <li
                key={link.id}
                style={{ transitionDelay: open ? `${60 + i * 40}ms` : '0ms' }}
                className={`${open ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'} motion-safe:transition-[opacity,translate] motion-safe:duration-300 sm:translate-y-0 sm:opacity-100`}
              >
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === link.id ? 'true' : undefined}
                  className="relative block rounded-lg border border-line bg-card px-3 py-2.5 text-center text-sm active:scale-[0.97] hover:border-accent/60 hover:bg-accent/10 hover:text-accent-ink hover:shadow-sm hover:shadow-accent/20 aria-[current=true]:border-accent aria-[current=true]:bg-accent/15 aria-[current=true]:font-semibold aria-[current=true]:text-accent-ink sm:border-transparent sm:bg-transparent sm:px-2.5 sm:py-1.5 sm:hover:shadow-none sm:after:absolute sm:after:inset-x-2.5 sm:after:bottom-0.5 sm:after:h-0.5 sm:after:origin-left sm:after:scale-x-0 sm:after:rounded sm:after:bg-accent-ink sm:after:transition-transform sm:hover:after:scale-x-100 sm:aria-[current=true]:after:scale-x-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}
