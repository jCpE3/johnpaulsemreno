import { useCallback, useEffect, useRef, useState } from 'react'
import Certificate from './Certificate.jsx'
import Reveal from './Reveal.jsx'
import { iconButton } from '../ui.js'

// "Cisco Networking Academy: Networking Basics (Jun 2026)" -> title and date for the caption
function parts(name) {
  const m = name.match(/^(?:[^:]+:\s*)?(.*?)(?:\s*\((.+)\))?$/)
  return { title: m[1], date: m[2] }
}

const arrow = 'M9 6l6 6-6 6'

// Badge slider: swipe or use the arrows. Only certifications with a badge image show up here.
export default function Badges({ items }) {
  const track = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: true })

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }, [])

  useEffect(() => {
    update()
    const ro = new ResizeObserver(update) // layout can settle after the first render
    ro.observe(track.current)
    return () => ro.disconnect()
  }, [update])

  const go = (dir) => track.current.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: 'smooth' })

  if (!items.length) return null

  return (
    <div className="mb-6 lg:mb-0">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">Badges</p>
        <div className={`flex gap-2 ${edge.start && edge.end ? 'hidden' : ''}`}>
          <button type="button" aria-label="Previous badges" disabled={edge.start} onClick={() => go(-1)} className={`${iconButton} disabled:pointer-events-none disabled:opacity-40`}>
            <svg viewBox="0 0 24 24" className="size-4 rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d={arrow} /></svg>
          </button>
          <button type="button" aria-label="Next badges" disabled={edge.end} onClick={() => go(1)} className={`${iconButton} disabled:pointer-events-none disabled:opacity-40`}>
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d={arrow} /></svg>
          </button>
        </div>
      </div>

      <ul
        ref={track}
        onScroll={update}
        aria-label="Certification badges"
        className="-mx-2 flex snap-x snap-mandatory gap-4 overflow-x-auto px-2 pt-2 pb-3 motion-safe:scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((cert, i) => {
          const { title, date } = parts(cert.name)
          return (
            <Reveal as="li" from="zoom" delay={i * 0.12} key={cert.name} className="w-32 shrink-0 snap-start sm:w-36">
              <Certificate cert={cert} className="group block w-full cursor-pointer text-left">
                <span className="relative block overflow-hidden rounded-2xl shadow-lg shadow-accent/25 ring-1 ring-accent/30 transition duration-200 ease-out group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-accent/40 group-active:scale-[0.97]">
                  <img src={cert.badge} alt={`${title} badge`} width="160" height="160" loading="lazy" decoding="async" className="block aspect-square w-full" />
                  {/* light sweep across the badge on hover */}
                  <span aria-hidden="true" className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
                </span>
                {/* the badge already shows the course name, so only the date goes below */}
                {date && <span className="mt-2 block text-xs text-slate-600 dark:text-slate-400">{date}</span>}
              </Certificate>
            </Reveal>
          )
        })}
      </ul>
    </div>
  )
}
