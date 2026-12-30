import Modal from './Modal.jsx'
import Photo from './Photo.jsx'
import Reveal from './Reveal.jsx'
import { journal, journalIntro } from '../journal.js'
import { chip } from '../ui.js'

const COMPLETION_PDF = import.meta.env.BASE_URL + 'images/certificates/comfac-coc.pdf'

function Stat({ value, label }) {
  return (
    <div className="rounded-xl border border-line p-4 ">
      <dd className="text-2xl font-bold sm:text-3xl">{value}</dd>
      <dt className="text-sm text-slate-600 dark:text-slate-400">{label}</dt>
    </div>
  )
}

function CompletionCertificate() {
  return (
    <li className="relative pt-8 pl-6">
      <span className="absolute top-9.5 -left-[7px] size-3 rounded-full bg-accent" />
      <Reveal>
        <h3 className="mb-3 font-semibold">Certificate of Completion</h3>
        <a
          href={COMPLETION_PDF}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-accent-ink underline underline-offset-4 hover:opacity-70"
        >
          View Certificate of Completion (PDF)
        </a>
      </Reveal>
    </li>
  )
}

export default function JournalDialog({ title, onClose }) {
  const hours = journal.reduce((sum, entry) => sum + entry.hours, 0)
  const photos = journal.reduce((sum, entry) => sum + entry.photos.filter((p) => p.src).length, 0)

  return (
    <Modal title={title} subtitle={journalIntro} onClose={onClose}>
      <div className="mx-auto max-w-4xl px-5 py-6 sm:px-8 sm:py-8">
        <dl className="grid grid-cols-3 gap-3">
          <Stat value={journal.length} label="Weeks" />
          <Stat value={hours} label="Hours" />
          <Stat value={photos} label="Photos" />
        </dl>

        <ol className="mt-10 border-l-2 border-line">
          {journal.map((entry) => (
            <li key={entry.week} className="relative pb-10 pl-6 last:pb-0">
              <span className="absolute top-1.5 -left-[7px] size-3 rounded-full bg-accent" />
              <Reveal>
                <p className="text-sm font-semibold text-accent-ink">
                  Week {entry.week} · {entry.date} · {entry.hours} hours
                </p>
                <h3 className="mt-1 text-lg font-semibold">{entry.title}</h3>
                <p className="mt-2 max-w-2xl text-slate-700 dark:text-slate-300">{entry.text}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <li key={tag} className={`rounded-full border border-line bg-accent/10 px-3 py-1 text-xs ${chip}`}>{tag}</li>
                  ))}
                </ul>
                <div className="mt-4 grid gap-3 empty:hidden sm:grid-cols-2">
                  {entry.photos.map((photo, i) => <Photo key={i} hint="Add photo in journal.js" {...photo} />)}
                </div>
              </Reveal>
            </li>
          ))}
          <CompletionCertificate />
        </ol>
      </div>
    </Modal>
  )
}
