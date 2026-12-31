import * as m from 'motion/react-m'
import { profile } from '../content.js'
import { solid, outline as outlineLook } from '../ui.js'
import Portrait from './Portrait.jsx'

// Hero lines appear one after another when the page opens
const container = { show: { transition: { staggerChildren: 0.12 } } }
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } }

const button = 'flex-1 rounded-lg text-center sm:flex-none px-5 py-2.5 text-sm font-semibold'
const outline = `${button} ${outlineLook}`

// ready turns true when the opening screen starts to fade, so the intro plays on a visible page
export default function Hero({ ready = true }) {
  // On phones the text is split around the photo: greeting, photo, then the rest.
  // The wrapper uses display: contents there, so its two parts become flex items of the section.
  return (
    <section className="flex flex-col items-center gap-6 py-8 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:py-20 sm:text-left lg:py-28">
      <m.div className="contents sm:block" variants={container} initial="hidden" animate={ready ? 'show' : 'hidden'}>
        <div className="order-1 sm:order-none">
          <m.p variants={item} className="font-semibold text-accent-ink">{profile.role} · {profile.location}</m.p>
          <m.h1 variants={item} className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">Hi, I'm {profile.name}.</m.h1>
        </div>
        <div className="order-3 sm:order-none">
          <m.p variants={item} className="mx-auto max-w-xl text-base sm:mx-0 sm:mt-4 sm:text-lg lg:max-w-2xl lg:text-xl text-slate-700 dark:text-slate-300">{profile.tagline}</m.p>
          <m.div variants={item} className="mt-6 flex flex-wrap justify-center gap-3 sm:mt-8 sm:justify-start">
            <a href="#contact" className={`${button} ${solid}`}>Contact me</a>
            {profile.resume && <a href={profile.resume} className={outline} download>Download CV</a>}
            {profile.github && <a href={profile.github} className={outline} target="_blank" rel="noreferrer">GitHub</a>}
            {profile.linkedin && <a href={profile.linkedin} className={outline} target="_blank" rel="noreferrer">LinkedIn</a>}
          </m.div>
        </div>
      </m.div>
      {profile.photo && (
        <m.div
          className="order-2 w-48 shrink-0 sm:order-none sm:w-56 lg:w-80"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <Portrait src={profile.photo} alt={profile.name} width="900" height="900" priority />
        </m.div>
      )}
    </section>
  )
}
