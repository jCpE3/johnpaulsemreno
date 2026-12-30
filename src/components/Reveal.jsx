import * as m from 'motion/react-m'

// false = replay every scroll to it, true = animate only the first time
const ONCE = true

const hidden = {
  up: { opacity: 0, y: 40 },
  left: { opacity: 0, x: -40 },
  zoom: { opacity: 0, scale: 0.85 },
}

// Wrap anything in <Reveal> to animate it when it scrolls into view.
// The outer element never moves, so the animation cannot flicker at the screen edge.
export default function Reveal({ as = 'div', from = 'up', delay = 0, className, innerClassName, children }) {
  const Outer = m[as]
  const Inner = as === 'span' ? m.span : m.div

  return (
    <Outer className={className} initial="hidden" whileInView="show" viewport={{ once: ONCE, amount: 0.15 }}>
      <Inner
        className={innerClassName}
        variants={{
          hidden: hidden[from],
          show: { opacity: 1, x: 0, y: 0, scale: 1, transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] } },
        }}
      >
        {children}
      </Inner>
    </Outer>
  )
}
