import Reveal from './Reveal.jsx'
import { panel } from '../ui.js'

// One card for a short course, seminar, webinar, organization or other activity.
// An optional banner image sits on top. The text stays below it so it is always readable.
export default function Activity({ item, i }) {
  return (
    <Reveal as="li" delay={(i % 2) * 0.1} innerClassName={`flex h-full flex-col overflow-hidden rounded-2xl ${panel}`}>
      {item.image && (
        <img
          src={item.image}
          alt={item.imageAlt || item.place || item.title}
          width="1600" height="400" loading="lazy" decoding="async"
          className="aspect-2/1 w-full border-b border-line object-cover sm:aspect-3/1"
        />
      )}
      <div className="flex-1 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent-ink">{item.type}</span>
          {item.period && <span className="text-sm text-slate-600 dark:text-slate-400">{item.period}</span>}
        </div>
        <h3 className="mt-3 font-semibold">{item.title}</h3>
        {item.place && <p className="text-sm font-semibold text-accent-ink">{item.place}</p>}
        {item.location && <p className="text-sm text-slate-600 dark:text-slate-400">{item.location}</p>}
        {item.points?.length > 0 && (
          <ul className="mt-3 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
            {item.points.map((point) => (
              <li key={point} className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                {point}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Reveal>
  )
}
