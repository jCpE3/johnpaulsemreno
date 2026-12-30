import { panel, lift, chip } from '../ui.js'
const link = 'relative font-semibold text-accent-ink hover:underline underline-offset-4'

// The whole card opens the details popup. Links inside stop the click so they work on their own.
export default function ProjectCard({ project, index, onOpen }) {
  const stop = (e) => e.stopPropagation()

  return (
    <article
      onClick={() => onOpen(project)}
      className={`flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl ${panel} ${lift}`}
    >
      {project.image ? (
        <img src={project.image} alt={`Screenshot of ${project.title}`} loading="lazy" className="aspect-video w-full object-cover" />
      ) : (
        <div className="flex aspect-video items-end bg-linear-to-br from-accent to-cyan-400 dark:from-blue-800 dark:to-cyan-700 p-4 text-5xl font-extrabold text-white/30">
          {String(index + 1).padStart(2, '0')}
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold">
          <button type="button" data-plain className="cursor-pointer text-left">{project.title}</button>
        </h3>
        <p className="mt-2 flex-1 text-slate-700 dark:text-slate-300">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2 empty:hidden">
          {project.tags.map((tag) => (
            <li key={tag} className={`rounded-full border border-line bg-accent/10 px-3 py-1 text-xs ${chip}`}>{tag}</li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <span className="font-semibold">View details</span>
          {project.live && <a href={project.live} onClick={stop} className={link} target="_blank" rel="noreferrer">Live demo</a>}
          {project.code && <a href={project.code} onClick={stop} className={link} target="_blank" rel="noreferrer">Source code</a>}
        </div>
      </div>
    </article>
  )
}
