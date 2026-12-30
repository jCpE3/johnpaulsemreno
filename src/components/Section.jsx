import Reveal from './Reveal.jsx'

export default function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line py-12 sm:py-16">
      <Reveal from="left" className="mb-6 sm:mb-8">
        {/* the bar is as wide as the title, so both line up */}
        <div className="w-fit">
          <h2 className="text-2xl font-bold tracking-tight"><span aria-hidden="true" className="mr-2 text-accent-ink">//</span>{title}</h2>
          <span className="mt-2 block h-1 w-full rounded-full bg-accent" />
        </div>
      </Reveal>
      {children}
    </section>
  )
}
