import { useEffect, useRef, useState } from 'react'
import ZoomImage from './ZoomImage.jsx'
import { outline } from '../ui.js'

function CertificateDialog({ name, image, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden' // stop the page behind from scrolling
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <dialog
      ref={ref}
      onClose={() => setTimeout(onClose, 250)} // wait for the closing animation
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-label={name}
      className="m-auto max-h-[90dvh] w-[min(48rem,calc(100%-2rem))] overflow-y-auto rounded-2xl bg-surface p-0 text-slate-900 backdrop:bg-slate-950/70 dark:text-slate-100"
    >
      <div className="p-5">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="font-bold">{name}</h2>
          <button
            type="button"
            onClick={() => ref.current.close()}
            className={`cursor-pointer rounded-full px-3 py-1 text-sm ${outline}`}
          >
            Close
          </button>
        </div>
        {image ? (
          <ZoomImage src={image} alt={`Certificate: ${name}`} className="mx-auto max-h-[70dvh] w-auto rounded-lg" />
        ) : (
          <div className="flex aspect-4/3 items-center justify-center rounded-lg border-2 border-dashed border-edge p-4 text-center text-sm text-slate-500 ">
            Add this certificate's image in content.js
          </div>
        )}
      </div>
    </dialog>
  )
}

// A certification can be plain text, or { name, image } to make it clickable
// With children, they become the clickable part (the badge slider). Either way it opens the
// certificate, or the badge when there is no certificate image yet.
export default function Certificate({ cert, children, className }) {
  const [open, setOpen] = useState(false)
  const { name, image, badge } = typeof cert === 'string' ? { name: cert } : cert
  const picture = image || badge
  const style = 'cursor-pointer text-left underline decoration-accent underline-offset-4 hover:text-accent-ink'

  if (children) {
    if (picture?.toLowerCase().endsWith('.pdf')) {
      return <a href={picture} target="_blank" rel="noreferrer" className={className}>{children}</a>
    }
    return (
      <>
        <button type="button" data-plain onClick={() => setOpen(true)} className={className}>{children}</button>
        {open && <CertificateDialog name={name} image={picture} onClose={() => setOpen(false)} />}
      </>
    )
  }

  // No image yet: plain text on the published site, still clickable on your computer
  if (!picture && !import.meta.env.DEV) return name

  // PDF files open in a new tab, which works on phones too
  if (picture?.toLowerCase().endsWith('.pdf')) {
    return <a href={picture} target="_blank" rel="noreferrer" className={style}>{name}</a>
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={style}>{name}</button>
      {open && <CertificateDialog name={name} image={picture} onClose={() => setOpen(false)} />}
    </>
  )
}
