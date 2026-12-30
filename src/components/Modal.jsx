import { useEffect, useRef } from 'react'
import { outline } from '../ui.js'

// Large popup: full screen on phones, a big centred sheet on tablets and desktops
export default function Modal({ title, subtitle, onClose, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <dialog
      ref={ref}
      onClose={() => setTimeout(onClose, 250)}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="modal-title"
      className="m-auto h-dvh max-h-none w-full max-w-none flex-col overflow-hidden bg-surface p-0 text-slate-900 backdrop:bg-slate-950/70 open:flex md:h-fit md:max-h-[92dvh] md:min-h-[30rem] md:w-[min(70rem,calc(100%-3rem))] md:rounded-3xl dark:text-slate-100"
    >
      <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-8 ">
        <div className="min-w-0">
          <h2 id="modal-title" className="text-lg font-bold sm:text-xl">{title}</h2>
          {subtitle && <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>}
        </div>
        <button
          type="button"
          onClick={() => ref.current.close()}
          className={`shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-sm ${outline}`}
        >
          Close
        </button>
      </div>
      <div className="min-h-0 flex-auto overflow-y-auto overscroll-contain">{children}</div>
    </dialog>
  )
}
