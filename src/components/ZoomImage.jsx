import { useEffect, useRef, useState } from 'react'

const control = 'cursor-pointer rounded-full border border-white/40 px-4 py-1.5 text-sm text-white transition duration-200 hover:border-white/80 hover:bg-white/15 hover:shadow-md hover:shadow-white/10 active:scale-[0.97]'

function Viewer({ src, alt, onClose }) {
  const ref = useRef(null)
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    if (!ref.current.open) ref.current.showModal()
  }, [])

  // stopPropagation keeps the popup underneath from closing too
  function handleClose(e) {
    e.stopPropagation()
    setTimeout(onClose, 250)
  }

  return (
    <dialog
      ref={ref}
      onClose={handleClose}
      onClick={(e) => e.stopPropagation()}
      aria-label={alt}
      className="m-auto h-[94dvh] max-h-none w-[96vw] max-w-none flex-col rounded-2xl bg-slate-950 p-0 backdrop:bg-black/80 open:flex"
    >
      <div className="flex justify-between gap-3 p-3">
        <button type="button" onClick={() => ref.current.close()} className={control}>Back</button>
        <button type="button" onClick={() => setZoomed(!zoomed)} className={control}>
          {zoomed ? 'Zoom out' : 'Zoom in'}
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-auto p-3">
        <img
          src={src}
          alt={alt}
          onClick={() => setZoomed(!zoomed)}
          className={zoomed ? 'w-[220%] max-w-none cursor-zoom-out' : 'size-full cursor-zoom-in object-contain'}
        />
      </div>
    </dialog>
  )
}

// Thumbnail that opens full screen when clicked
export default function ZoomImage({ src, alt, className, onError }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="block w-full cursor-zoom-in overflow-hidden rounded-lg">
        <img src={src} alt={alt} loading="lazy" onError={onError} className={className} />
      </button>
      {open && <Viewer src={src} alt={alt} onClose={() => setOpen(false)} />}
    </>
  )
}
