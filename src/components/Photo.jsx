import ZoomImage from './ZoomImage.jsx'

// Photo with caption. An empty src shows a dashed frame, only while running npm run dev.
export default function Photo({ src, caption, hint = 'Add a photo' }) {
  if (src) {
    return (
      <figure>
        <ZoomImage src={src} alt={caption} className="aspect-4/3 w-full object-cover" />
        {caption && <figcaption className="mt-1 text-xs text-slate-600 dark:text-slate-400">{caption}</figcaption>}
      </figure>
    )
  }
  if (!import.meta.env.DEV) return null
  return (
    <div className="flex aspect-4/3 items-center justify-center rounded-lg border-2 border-dashed border-edge p-3 text-center text-sm text-slate-500 ">
      {hint}
    </div>
  )
}
