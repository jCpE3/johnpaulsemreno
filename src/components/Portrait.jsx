// A cutout photo that stands on a glowing baseline. Used by the Hero and the About section.
// "fade" softens the right edge when the photo is cropped there.
export default function Portrait({ src, alt, width, height, priority = false, fade = false, className = '' }) {
  return (
    <figure className={`relative ${className}`}>
      {/* soft accent glow behind the figure, a gradient so there is no heavy blur on phones */}
      <span aria-hidden="true" className="absolute inset-x-0 top-[8%] bottom-0 -z-10 bg-[radial-gradient(closest-side,var(--color-accent),transparent)] opacity-25 dark:opacity-35" />
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className={`breathe block w-full ${fade ? '[mask-image:linear-gradient(to_right,#000_88%,transparent)]' : ''}`}
      />
      {/* baseline the figure stands on, fading out at both ends */}
      <div aria-hidden="true" className="-mx-6 sm:-mx-10">
        <div className="h-0.5 rounded-full bg-linear-to-r from-transparent via-accent to-transparent" />
        <div className="h-8 bg-[radial-gradient(ellipse_at_top,var(--color-accent),transparent_70%)] opacity-25 dark:opacity-30" />
      </div>
    </figure>
  )
}
