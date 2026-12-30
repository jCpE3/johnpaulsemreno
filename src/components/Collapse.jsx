import { useEffect, useState } from 'react'

// Content that slides open and closed (used by the View more buttons).
// Closed content is hidden from keyboard and screen readers.
export default function Collapse({ open, children }) {
  // clip while moving, then let hover glows and lifts spill out again
  const [settled, setSettled] = useState(open)
  useEffect(() => {
    if (!open) {
      setSettled(false)
      return
    }
    const t = setTimeout(() => setSettled(true), 520)
    return () => clearTimeout(t)
  }, [open])

  return (
    <div
      className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-500 motion-safe:ease-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
    >
      <div
        inert={!open}
        className={`min-h-0 ${open ? 'visible' : 'invisible delay-500'} motion-safe:transition-[visibility] ${open && settled ? 'overflow-visible' : 'overflow-hidden'}`}
      >
        {children}
      </div>
    </div>
  )
}
