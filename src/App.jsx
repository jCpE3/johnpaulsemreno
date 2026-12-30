import { useState } from 'react'
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import Reveal from './components/Reveal.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Section from './components/Section.jsx'
import ProjectCard from './components/ProjectCard.jsx'
import ViewMore from './components/ViewMore.jsx'
import Certificate from './components/Certificate.jsx'
import Badges from './components/Badges.jsx'
import JournalDialog from './components/JournalDialog.jsx'
import ProjectDialog from './components/ProjectDialog.jsx'
import Education from './components/Education.jsx'
import Activity from './components/Activity.jsx'
import { solid, outline, chip } from './ui.js'
import { profile, about, projects, skills, experience, education, certifications, activities, documents } from './content.js'
import Collapse from './components/Collapse.jsx'

// First "limit" entries are always shown. The rest slide open when View more is clicked.
function useViewMore(list, limit) {
  const [open, setOpen] = useState(false)
  const button = list.length > limit && <ViewMore open={open} onToggle={() => setOpen(!open)} />
  return { first: list.slice(0, limit), more: list.slice(limit), open, button, limit }
}

function SkillRow({ group, items }) {
  return (
    <div className="sm:flex">
      <dt className="w-40 shrink-0 font-semibold">{group}</dt>
      <dd className="mt-2 flex flex-wrap gap-2 sm:mt-0">
        {items.map((item, i) => (
          <Reveal as="span" from="zoom" delay={i * 0.05} key={item} innerClassName="inline-block">
            <span className={`inline-block cursor-default rounded-lg border border-line bg-card px-3 py-1 text-sm backdrop-blur-sm ${chip}`}>{item}</span>
          </Reveal>
        ))}
      </dd>
    </div>
  )
}

function CertItem({ cert, i }) {
  return (
    <Reveal as="li" from="left" delay={(i % 3) * 0.08} innerClassName="flex gap-3">
      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
      <Certificate cert={cert} />
    </Reveal>
  )
}

function Job({ job }) {
  const [open, setOpen] = useState(false)

  return (
    <Reveal as="li" from="left" innerClassName="sm:flex">
      <p className="w-40 shrink-0 text-sm text-slate-600 dark:text-slate-400">{job.period}</p>
      <div>
        <h3 className="font-semibold">{job.title} · {job.place}</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700 dark:text-slate-300">
          {job.points.map((point) => <li key={point}>{point}</li>)}
        </ul>
        {/* Jobs with "journal: true" in content.js get a popup timeline */}
        {job.journal && <ViewMore open={false} icon={false} onToggle={() => setOpen(true)} />}
        {open && <JournalDialog title={job.place} onClose={() => setOpen(false)} />}
      </div>
    </Reveal>
  )
}

// ready: the opening screen has started to fade. The Hero intro waits for it.
export default function App({ ready = true }) {
  const projectList = useViewMore(projects, 3)
  const skillList = useViewMore(skills, 3)
  const activityList = useViewMore(activities, 4)
  const [activeProject, setActiveProject] = useState(null)
  const links = [
    about.length && { id: 'about', label: 'About' },
    experience.length && { id: 'experience', label: 'Experience' },
    education.length && { id: 'education', label: 'Education' },
    projects.length && { id: 'projects', label: 'Projects' },
    skills.length && { id: 'skills', label: 'Skills' },
    activities.length && { id: 'activities', label: 'Activities' },
    { id: 'contact', label: 'Contact' },
  ].filter(Boolean)

  // Badged certifications go in the slider, the rest in the list
  const badged = certifications.filter((c) => c.badge)
  const listed = certifications.filter((c) => !c.badge)

  // Contact buttons; empty links in content.js are skipped
  const contactLinks = [
    { label: 'Portfolio PDF', href: profile.pdf, download: true, primary: true },
    ...documents.map((d) => ({ label: `Download ${d.label}`, href: `${import.meta.env.BASE_URL}documents/${d.file}`, download: true })),
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'GitHub', href: profile.github },
    { label: 'Facebook', href: profile.facebook },
  ].filter((c) => c.href)

  return (
    // LazyMotion loads only the animation features used here.
    // reducedMotion="user" respects the "reduce motion" setting on the visitor's device.
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <div id="top" className="relative min-h-screen text-slate-900 dark:text-slate-100">
          <ScrollProgress />
          <Header links={links} />

          <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Hero ready={ready} />

            {about.length > 0 && (
              <Section id="about" title="About">
                <div className="max-w-2xl space-y-4 text-slate-700 dark:text-slate-300">
                  {about.map((text, i) => <Reveal key={text} delay={i * 0.1}><p>{text}</p></Reveal>)}
                </div>
              </Section>
            )}

            {experience.length > 0 && (
              <Section id="experience" title="Experience">
                <ol className="space-y-8">
                  {experience.map((job) => <Job key={job.period + job.title} job={job} />)}
                </ol>
              </Section>
            )}

            {education.length > 0 && (
              <Section id="education" title="Education">
                <Education items={education} />
                {certifications.length > 0 && (
                  <div className="mt-6 rounded-2xl border border-line bg-card p-6 backdrop-blur-md">
                    <h3 className="mb-4 font-semibold">Certifications</h3>
                    {/* Certifications with a badge show in the slider only, so nothing is listed twice */}
                    <div className="lg:flex lg:gap-8">
                      {badged.length > 0 && (
                        <div className="lg:w-[31rem] lg:shrink-0">
                          <Badges items={badged} />
                        </div>
                      )}
                      <div className="lg:min-w-0 lg:flex-1">
                        {badged.length > 0 && <p className="mb-3 text-sm font-semibold text-slate-600 dark:text-slate-400">Certificates</p>}
                        {/* Fixed height, so a longer list scrolls inside the card */}
                        <ul
                          tabIndex={0}
                          aria-label="Certifications list"
                          className="h-56 space-y-3 overflow-y-auto overscroll-contain pr-3 text-slate-700 [scrollbar-color:var(--color-accent)_transparent] [scrollbar-width:thin] lg:h-64 dark:text-slate-300"
                        >
                          {listed.map((cert, i) => <CertItem key={cert.name ?? cert} cert={cert} i={i} />)}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </Section>
            )}

            {projects.length > 0 && (
              <Section id="projects" title="Projects">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {projectList.first.map((project, i) => (
                    <Reveal key={project.title} delay={(i % 3) * 0.12} innerClassName="h-full">
                      <ProjectCard project={project} index={i} onOpen={setActiveProject} />
                    </Reveal>
                  ))}
                </div>
                <Collapse open={projectList.open}>
                  <div className="grid gap-6 pt-6 sm:grid-cols-2 lg:grid-cols-3">
                    {projectList.more.map((project, i) => (
                      <Reveal key={project.title} delay={(i % 3) * 0.12} innerClassName="h-full">
                        <ProjectCard project={project} index={projectList.limit + i} onOpen={setActiveProject} />
                      </Reveal>
                    ))}
                  </div>
                </Collapse>
                {projectList.button}
              </Section>
            )}

            {skills.length > 0 && (
              <Section id="skills" title="Skills">
                <dl className="space-y-5">
                  {skillList.first.map((g) => <SkillRow key={g.group} {...g} />)}
                </dl>
                <Collapse open={skillList.open}>
                  <dl className="space-y-5 pt-5">
                    {skillList.more.map((g) => <SkillRow key={g.group} {...g} />)}
                  </dl>
                </Collapse>
                {skillList.button}
              </Section>
            )}

            {activities.length > 0 && (
              <Section id="activities" title="Training and Activities">
                <ul className="grid gap-4 md:grid-cols-2">
                  {activityList.first.map((item, i) => <Activity key={item.title} item={item} i={i} />)}
                </ul>
                <Collapse open={activityList.open}>
                  <ul className="grid gap-4 pt-4 md:grid-cols-2">
                    {activityList.more.map((item, i) => <Activity key={item.title} item={item} i={i} />)}
                  </ul>
                </Collapse>
                {activityList.button}
              </Section>
            )}

            <Section id="contact" title="Contact">
              <Reveal from="zoom">
                <p className="text-slate-700 dark:text-slate-300">I'm open to new opportunities. Send me an email.</p>
                <a href={`mailto:${profile.email}`} className="mt-3 inline-block text-xl font-semibold break-all text-accent-ink underline-offset-4 hover:underline">
                  {profile.email}
                </a>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{profile.location}</p>
                <ul className="mt-6 flex flex-wrap gap-3">
                  {contactLinks.map((c) => (
                    <li key={c.label} className="flex-1 sm:flex-none">
                      <a
                        href={c.href}
                        {...(c.download ? { download: true } : { target: '_blank', rel: 'noreferrer' })}
                        className={`block rounded-lg px-5 py-2.5 text-center whitespace-nowrap text-sm font-semibold ${c.primary ? solid : outline}`}
                      >
                        {c.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </Section>
          </main>

          {activeProject && <ProjectDialog project={activeProject} onClose={() => setActiveProject(null)} />}

          <footer className="border-t border-line py-8 text-center text-sm text-slate-600 dark:text-slate-400">
            © {new Date().getFullYear()} {profile.name}
          </footer>
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
