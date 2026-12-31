import Reveal from './Reveal.jsx'
import Portrait from './Portrait.jsx'
import { panel } from '../ui.js'

const card = `${panel} rounded-2xl border-l-4 border-l-accent p-5 leading-relaxed text-slate-700 sm:p-6 dark:text-slate-300`

// Photo in the middle, the text split around it. On phones it is a sandwich: the first text above
// the photo and the second below, each as a speech bubble with a tail pointing at the portrait.
export default function About({ text, photo, name }) {
  const half = Math.ceil(text.length / 2)
  const left = text.slice(0, half)
  const right = text.slice(half)

  // Tails point at the photo. Phones: 'down' under the first bubble, 'up' above the last. Desktop: sideways, on every card.
  const column = (items, extra, from, tail) => (
    <div className={`space-y-4 ${extra}`}>
      {items.map((t, i) => {
        const showTail = photo && (tail === 'down' ? i === items.length - 1 : i === 0)
        return (
          <Reveal key={t} from={from} delay={0.1 + i * 0.1}>
            <p className={`relative ${from === 'left' ? 'float' : 'float-slow'} ${card} ${from === 'left' ? 'lg:border-l lg:border-l-line lg:border-r-4 lg:border-r-accent' : ''}`}>
              {t}
              {photo && (
                <span
                  aria-hidden="true"
                  className={`absolute top-[35%] hidden h-6 w-3 bg-accent lg:block ${
                    from === 'left' ? 'left-full [clip-path:polygon(0_0,100%_50%,0_100%)]' : 'right-full [clip-path:polygon(100%_0,0_50%,100%_100%)]'
                  }`}
                />
              )}
              {showTail && (
                <span
                  aria-hidden="true"
                  className={`absolute left-1/2 h-3 w-6 -translate-x-1/2 bg-accent lg:hidden ${
                    tail === 'down' ? 'top-full [clip-path:polygon(0_0,100%_0,50%_100%)]' : 'bottom-full [clip-path:polygon(50%_0,0_100%,100%_100%)]'
                  }`}
                />
              )}
            </p>
          </Reveal>
        )
      })}
    </div>
  )

  if (!photo) return <div className="max-w-2xl">{column(text, '', 'up', 'up')}</div>

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
      <Reveal from="zoom" className="order-2 mx-auto w-full max-w-72 lg:order-none lg:col-start-2 lg:row-start-1 lg:max-w-80">
        <Portrait src={photo} alt={`Portrait of ${name}`} width="760" height="785" fade />
      </Reveal>
      {column(left, 'order-1 lg:order-none lg:col-start-1 lg:row-start-1', 'left', 'down')}
      {column(right, 'order-3 lg:order-none lg:col-start-3 lg:row-start-1', 'up', 'up')}
    </div>
  )
}
