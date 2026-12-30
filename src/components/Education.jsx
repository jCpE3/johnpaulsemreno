import Reveal from './Reveal.jsx'

// Photo on top, text below, so nothing ever sits on top of the picture.
// The logo is small and lives next to the school name.
function School({ item }) {
  const current = item.current
  return (
    <Reveal
      as="li"
      innerClassName={`h-full overflow-hidden rounded-2xl border backdrop-blur-md ${current ? 'border-accent/40 bg-accent/10' : 'border-line bg-card'}`}
    >
      {item.image && (
        <img
          src={item.image}
          alt={item.imageAlt || item.place}
          loading="lazy"
          decoding="async"
          className={`w-full border-b border-line object-cover ${current ? 'object-[50%_30%]' : 'object-[50%_40%]'} aspect-2/1 sm:aspect-5/2`}
        />
      )}
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          {current && <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">Currently studying</span>}
          <span className="text-sm text-slate-700 dark:text-slate-300">{item.period}</span>
        </div>
        <div className="mt-4 flex items-start gap-4">
          {item.logo && (
            <img
              src={item.logo}
              alt={item.logoAlt || ''}
              width="64"
              height="64"
              loading="lazy"
              decoding="async"
              className="size-12 shrink-0 object-contain sm:size-16"
            />
          )}
          <div className="min-w-0">
            <h3 className="text-lg font-bold sm:text-xl">{item.title}</h3>
            <p className="mt-1 font-semibold text-accent-ink">{item.place}</p>
            {item.note && <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{item.note}</p>}
          </div>
        </div>
        {item.highlights?.length > 0 && (
          <ul className="mt-5 space-y-2 text-slate-700 dark:text-slate-200">
            {item.highlights.map((text) => (
              <li key={text} className="flex gap-3">
                <span className="mt-2 size-2 shrink-0 rounded-full bg-accent" />
                {text}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Reveal>
  )
}

export default function Education({ items }) {
  return (
    // Stacked on phones, two equal cards side by side on desktop
    <ol className="grid gap-5 lg:grid-cols-2">
      {items.map((item) => <School key={item.title} item={item} />)}
    </ol>
  )
}
