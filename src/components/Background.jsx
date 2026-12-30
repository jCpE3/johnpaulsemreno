// Animated backdrop in the style of the PSP menu: a slow gradient and drifting wave ribbons.
// Pure CSS animation (see index.css), so it costs no JavaScript while running.
// It is shown from the very first moment: the opening screen sits on top of it, so the waves
// you see rising during loading are the same waves that keep moving behind the page.

const W = 2880 // two copies of a 1440 wide pattern, so the loop has no seam
const H = 420

// Waves need a whole number of cycles per 1440 to repeat cleanly
function ribbon({ base, amp, cycles, phase, amp2 = 0, cycles2 = 0 }) {
  let top = ''
  for (let x = 0; x <= W; x += 24) {
    const t = (2 * Math.PI * x) / 1440
    const y = base + amp * Math.sin(t * cycles + phase) + amp2 * Math.sin(t * cycles2 + phase * 1.7)
    top += `${x ? ' L' : 'M'}${x} ${y.toFixed(1)}`
  }
  return { top, fill: `${top} L${W} ${H} L0 ${H} Z` }
}

const layers = [
  { shape: ribbon({ base: 150, amp: 70, cycles: 1, phase: 4, amp2: 22, cycles2: 2 }), time: 95, back: false, height: '62vh', alpha: 0.3, phone: false },
  { shape: ribbon({ base: 200, amp: 60, cycles: 1, phase: 0, amp2: 25, cycles2: 2 }), time: 70, back: true, height: '52vh', alpha: 0.5, phone: true },
  { shape: ribbon({ base: 240, amp: 45, cycles: 2, phase: 1.3, amp2: 14, cycles2: 3 }), time: 55, back: false, height: '42vh', alpha: 0.6, phone: true },
  { shape: ribbon({ base: 285, amp: 32, cycles: 3, phase: 2.6 }), time: 42, back: true, height: '32vh', alpha: 0.7, phone: false },
]

export default function Background() {
  return (
    <div className="stage" aria-hidden="true">
      <div className="stage-flow" />
      <div className="stage-glow" />
      {layers.map((l, i) => (
        <div key={i} className={`wave-rise ${l.phone ? '' : 'max-sm:hidden'}`} style={{ height: l.height, animationDelay: `${i * 0.22}s` }}>
          <div className="wave-bob" style={{ animationDelay: `${-i * 2.5}s`, opacity: l.alpha }}>
            <svg
              className="wave"
              viewBox={`0 0 ${W} ${H}`}
              preserveAspectRatio="none"
              style={{ animationDuration: `${l.time}s`, animationDirection: l.back ? 'reverse' : 'normal' }}
            >
              <defs>
                <linearGradient id={`wave-fill-${i}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="currentColor" style={{ stopOpacity: 'var(--wave-fill)' }} />
                  <stop offset="1" stopColor="currentColor" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={l.shape.fill} fill={`url(#wave-fill-${i})`} />
              <path d={l.shape.top} fill="none" stroke="currentColor" style={{ strokeOpacity: 'var(--wave-line)' }} strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        </div>
      ))}
    </div>
  )
}
