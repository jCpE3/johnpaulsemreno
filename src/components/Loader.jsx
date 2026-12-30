// "JP" drawn as lines, so there is no font to wait for
const J = 'M26 16H48M42 16V60L30 74H12'
const P = 'M72 74V16H96L106 26V38L96 48H72'

// Speed streaks: top position, length, speed and start delay
const streaks = [
  { top: '16%', w: '46vw', t: 0.9, d: 0.0 },
  { top: '27%', w: '30vw', t: 0.75, d: 0.25 },
  { top: '38%', w: '55vw', t: 1.0, d: 0.1 },
  { top: '61%', w: '40vw', t: 0.8, d: 0.4 },
  { top: '72%', w: '58vw', t: 1.05, d: 0.05 },
  { top: '83%', w: '34vw', t: 0.85, d: 0.3 },
]

// Opening screen, inspired by a handheld console start-up: a dark veil lifts so the wave
// ribbons glow through, the logo lands with a flash, then the veil clears and the page's own
// waves carry on. Everything here moves with transform or opacity only,
// which phones can animate without redrawing the page.
// leaving: start fading out. done: the page is ready behind it.
export default function Loader({ leaving, done, failed }) {
  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      data-leaving={leaving}
      className="loader fixed inset-0 z-50 grid place-items-center overflow-hidden"
    >
      <div className="boot-veil" aria-hidden="true" />

      <div className="loader-content pointer-events-none absolute inset-0 grid place-items-center">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {streaks.map((s, i) => (
          <span key={i} className="streak" style={{ top: s.top, width: s.w, animationDuration: `${s.t}s`, animationDelay: `${s.d}s` }} />
        ))}
      </div>

      <div className="pointer-events-auto relative flex flex-col items-center gap-7 text-accent-ink">
        <div className="relative">
          <span className="boot-flare" aria-hidden="true" />
          {/* soft glow: blurred once, only its opacity changes */}
          <svg viewBox="0 0 120 90" className="logo-aura absolute inset-0 w-56 sm:w-72" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={J} />
            <path d={P} />
          </svg>
          <svg viewBox="0 0 120 90" className="relative w-56 sm:w-72" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <g className="letter letter-j">
              <path d={J} pathLength="1" className="logo-draw" />
            </g>
            <g className="letter letter-p">
              <path d={P} pathLength="1" className="logo-draw logo-draw-p" />
            </g>
          </svg>
        </div>

        <div className="flex flex-col items-center gap-2 text-sm text-slate-700 dark:text-slate-300" aria-hidden="true">
          <div className="h-0.5 w-44 overflow-hidden rounded bg-line">
            <div className={`loader-bar h-full origin-left bg-accent-ink ${done ? 'loader-bar-done' : ''}`} />
          </div>
          {failed ? (
            <button type="button" onClick={() => location.reload()} className="cursor-pointer underline">Could not load. Tap to retry</button>
          ) : (
            <p>loading<span className="loader-cursor">_</span></p>
          )}
        </div>
      </div>
      </div>
    </div>
  )
}
