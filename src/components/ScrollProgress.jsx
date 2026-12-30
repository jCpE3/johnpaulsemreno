import { useScroll, useSpring } from 'motion/react'
import * as m from 'motion/react-m'

// The thin bar at the top that fills as you scroll
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return <m.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-20 h-1 origin-left bg-accent" />
}
