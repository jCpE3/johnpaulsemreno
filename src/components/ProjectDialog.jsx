import Modal from './Modal.jsx'
import Photo from './Photo.jsx'
import Reveal from './Reveal.jsx'
import ZoomImage from './ZoomImage.jsx'
import { solid, outline, chip } from '../ui.js'

const label = 'text-sm font-semibold text-accent-ink'
const linkButton = 'rounded-lg px-4 py-2 text-center text-sm font-semibold'

// One timeline step, styled like the journal entries
function Step({ name, children }) {
  return (
    <li className="relative pb-10 pl-6 last:pb-0">
      <span className="absolute top-1.5 -left-[7px] size-3 rounded-full bg-accent" />
      <Reveal>
        <p className={label}>{name}</p>
        {children}
      </Reveal>
    </li>
  )
}

function Fact({ name, children }) {
  return (
    <div>
      <dt className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">{name}</dt>
      <dd className="mt-1.5">{children}</dd>
    </div>
  )
}

export default function ProjectDialog({ project, onClose }) {
  const points = project.points ?? []
  const photos = project.photos?.length ? project.photos : [{ src: '', caption: '' }]
  const showGallery = import.meta.env.DEV || photos.some((p) => p.src)

  return (
    <Modal title={project.title} subtitle={project.period} onClose={onClose}>
      <div className="grid gap-10 px-5 py-6 sm:px-8 sm:py-8 lg:grid-cols-[1fr_17rem]">
        <div className="min-w-0">
          {project.image && (
            <div className="mb-8 overflow-hidden rounded-2xl">
              <ZoomImage src={project.image} alt={`Screenshot of ${project.title}`} className="aspect-video w-full object-cover" />
            </div>
          )}
          <ol className="border-l-2 border-line">
            <Step name="Overview">
              <p className="mt-2 max-w-2xl text-slate-700 dark:text-slate-300">{project.overview ?? project.description}</p>
            </Step>
            {points.length > 0 && (
              <Step name="Highlights">
                <ul className="mt-2 max-w-2xl list-disc space-y-1.5 pl-5 text-slate-700 dark:text-slate-300">
                  {points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </Step>
            )}
            {showGallery && (
              <Step name="Gallery">
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {photos.map((photo, i) => <Photo key={i} hint="Add photos in content.js" {...photo} />)}
                </div>
              </Step>
            )}
          </ol>
        </div>

        <aside className="self-start lg:sticky lg:top-0">
          <dl className="space-y-6 rounded-2xl border border-line p-5 ">
            {project.period && <Fact name="Period">{project.period}</Fact>}
            {project.role && <Fact name="Role">{project.role}</Fact>}
            {project.status && <Fact name="Status">{project.status}</Fact>}
            {project.tags.length > 0 && (
              <Fact name="Tech stack">
                <ul className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li key={tag} className={`rounded-full border border-line bg-accent/10 px-3 py-1 text-xs ${chip}`}>{tag}</li>
                  ))}
                </ul>
              </Fact>
            )}
            {(project.live || project.code) && (
              <Fact name="Links">
                <div className="flex flex-col gap-2">
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer" className={`${linkButton} ${solid}`}>Live demo</a>
                  )}
                  {project.code && (
                    <a href={project.code} target="_blank" rel="noreferrer" className={`${linkButton} ${outline}`}>Source code</a>
                  )}
                </div>
              </Fact>
            )}
          </dl>
        </aside>
      </div>
    </Modal>
  )
}
