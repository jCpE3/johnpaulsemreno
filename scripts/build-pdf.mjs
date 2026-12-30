// Builds the portfolio PDF from src/content.js and src/journal.js.
// Run: npm run pdf  (it also runs before every "npm run build")
// Plain Node script: no browser, no Vite. It only imports the content files.
import PDFDocument from 'pdfkit'
import { createWriteStream, mkdirSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { basename, dirname, join } from 'node:path'
import { profile, documents, about, experience, projects, skills, education, certifications, activities } from '../src/content.js'
import { journalIntro, journal } from '../src/journal.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
// The file name comes from profile.pdf, so the button and the generated file can never differ
const out = join(root, 'public', basename(profile.pdf || 'Portfolio.pdf'))

// A missing Resume or CV makes the site download an .htm page instead of a PDF.
// Warn locally, and stop the build on CI so a broken link is never published.
const missing = documents.map((d) => d.file).filter((f) => !existsSync(join(root, 'public', 'documents', f)))
if (missing.length) {
  console.warn(`Missing in public/documents/: ${missing.join(', ')}`)
  if (process.env.CI) process.exit(1)
}

const ACCENT = '#4f46e5'
const INK = '#0f172a'
const MUTED = '#475569'
const LINE = '#e2e8f0'

// Standard PDF fonts only cover Latin text, so swap a few common symbols
const clean = (t = '') =>
  String(t).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/…/g, '...')

mkdirSync(dirname(out), { recursive: true })
const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 54, bottom: 60, left: 54, right: 54 },
  bufferPages: true,
  info: { Title: `${profile.name} - Portfolio`, Author: profile.name },
})
doc.pipe(createWriteStream(out))

const W = doc.page.width - doc.page.margins.left - doc.page.margins.right
const L = doc.page.margins.left

// Start a new page when less than "need" points remain
const room = (need) => {
  if (doc.y + need > doc.page.height - doc.page.margins.bottom) doc.addPage()
}

function heading(text) {
  room(70)
  doc.moveDown(1.1)
  doc.font('Helvetica-Bold').fontSize(13).fillColor(ACCENT).text(clean(text).toUpperCase(), L, doc.y, { characterSpacing: 1 })
  const y = doc.y + 3
  doc.moveTo(L, y).lineTo(L + W, y).lineWidth(0.8).strokeColor(LINE).stroke()
  doc.y = y + 8
}

function title(main, side) {
  room(60)
  doc.font('Helvetica-Bold').fontSize(11).fillColor(INK).text(clean(main), L, doc.y, { width: W, continued: Boolean(side) })
  if (side) doc.font('Helvetica').fontSize(9.5).fillColor(MUTED).text(clean(`   ${side}`))
}

function body(text, opts = {}) {
  doc.font('Helvetica').fontSize(10).fillColor(opts.color || MUTED).text(clean(text), L, doc.y, { width: W, lineGap: 2, ...opts })
}

function bullets(list) {
  for (const p of list) {
    room(30)
    const y = doc.y
    doc.circle(L + 5, y + 5.5, 1.6).fillColor(ACCENT).fill()
    doc.font('Helvetica').fontSize(10).fillColor(MUTED).text(clean(p), L + 16, y, { width: W - 16, lineGap: 2 })
    doc.x = L
  }
}

// ---- Header ----
const photoFile = profile.pdfPhoto || profile.photo
const photoPath = join(root, 'public', photoFile || '')
let textX = L
if (photoFile && existsSync(photoPath)) {
  const size = 84
  doc.save().circle(L + size / 2, 54 + size / 2, size / 2).clip()
  doc.image(photoPath, L, 54, { cover: [size, size], align: 'center', valign: 'center' })
  doc.restore()
  textX = L + size + 20
}
doc.font('Helvetica-Bold').fontSize(24).fillColor(INK).text(clean(profile.name), textX, 58, { width: W - (textX - L) })
doc.font('Helvetica-Bold').fontSize(12).fillColor(ACCENT).text(clean(profile.role), textX, doc.y + 2)
doc.font('Helvetica').fontSize(10).fillColor(MUTED).text(clean(profile.location), textX, doc.y + 2)

const contacts = [
  ['Email', profile.email, profile.email && `mailto:${profile.email}`],
  ['LinkedIn', profile.linkedin, profile.linkedin],
  ['GitHub', profile.github, profile.github],
  ['Facebook', profile.facebook, profile.facebook],
].filter(([, v]) => v)
doc.y += 4
for (const [label, text, url] of contacts) {
  doc.font('Helvetica-Bold').fontSize(9).fillColor(INK).text(`${label}: `, textX, doc.y + 1, { continued: true })
  doc.font('Helvetica').fillColor(ACCENT).text(clean(text.replace('https://', '')), { link: url, underline: true })
}
doc.y = Math.max(doc.y, 54 + 84) + 14
doc.font('Helvetica').fontSize(10.5).fillColor(MUTED).text(clean(profile.tagline), L, doc.y, { width: W, lineGap: 2.5 })

// ---- Sections ----
if (about.length) {
  heading('About')
  about.forEach((t, i) => { if (i) doc.moveDown(0.4); body(t) })
}

if (experience.length) {
  heading('Experience')
  experience.forEach((job, i) => {
    if (i) doc.moveDown(0.8)
    title(`${job.title}`, job.period)
    doc.font('Helvetica-Oblique').fontSize(10).fillColor(ACCENT).text(clean(job.place), L, doc.y + 1)
    doc.moveDown(0.3)
    bullets(job.points)
  })
}

if (journal.length) {
  heading('Internship journal')
  body(journalIntro)
  doc.moveDown(0.5)
  for (const w of journal) {
    room(80)
    title(`Week ${w.week}: ${w.title}`, `${w.date}  |  ${w.hours} hours`)
    body(w.text)
    if (w.tags?.length) doc.font('Helvetica-Oblique').fontSize(9).fillColor(ACCENT).text(clean(w.tags.join('  |  ')), L, doc.y + 2)
    doc.moveDown(0.7)
  }
}

if (projects.length) {
  heading('Projects')
  projects.forEach((p, i) => {
    if (i) doc.moveDown(0.8)
    title(p.title, [p.period, p.role].filter(Boolean).join('  |  '))
    body(p.overview || p.description)
    if (p.points?.length) { doc.moveDown(0.3); bullets(p.points) }
    if (p.tags?.length) doc.font('Helvetica-Oblique').fontSize(9).fillColor(ACCENT).text(clean(p.tags.join('  |  ')), L, doc.y + 3)
    const links = [['Live', p.live], ['Code', p.code]].filter(([, u]) => u)
    for (const [label, u] of links) doc.font('Helvetica').fontSize(9).fillColor(ACCENT).text(`${label}: ${clean(u)}`, L, doc.y + 1, { link: u, underline: true })
  })
}

if (skills.length) {
  heading('Skills')
  for (const g of skills) {
    room(30)
    doc.font('Helvetica-Bold').fontSize(10).fillColor(INK).text(`${clean(g.group)}: `, L, doc.y, { continued: true, width: W })
    doc.font('Helvetica').fillColor(MUTED).text(clean(g.items.join(', ')), { lineGap: 2 })
    doc.moveDown(0.25)
  }
}

if (activities.length) {
  heading('Training and activities')
  activities.forEach((a, i) => {
    if (i) doc.moveDown(0.7)
    title(a.title, [a.type, a.period].filter(Boolean).join('  |  '))
    doc.font('Helvetica-Oblique').fontSize(10).fillColor(ACCENT).text(clean([a.place, a.location].filter(Boolean).join(', ')), L, doc.y + 1)
    if (a.points?.length) { doc.moveDown(0.3); bullets(a.points) }
  })
}

if (education.length) {
  heading('Education')
  education.forEach((e, i) => {
    if (i) doc.moveDown(0.7)
    title(e.title, e.period)
    doc.font('Helvetica-Oblique').fontSize(10).fillColor(ACCENT).text(clean(e.place), L, doc.y + 1)
    if (e.note) body(e.note)
    if (e.highlights?.length) { doc.moveDown(0.3); bullets(e.highlights) }
  })
}

// Names only: certificate images can show QR codes and numbers, so they stay out
if (certifications.length) {
  heading('Certifications')
  bullets(certifications.map((c) => c.name))
}

// ---- Footer on every page ----
const range = doc.bufferedPageRange()
for (let i = 0; i < range.count; i++) {
  doc.switchToPage(i)
  const y = doc.page.height - 38
  doc.page.margins.bottom = 0 // stops the footer from adding a blank page
  doc.font('Helvetica').fontSize(8).fillColor('#94a3b8')
  doc.text(clean(profile.name), L, y, { width: W / 2, lineBreak: false })
  doc.text(`Page ${i + 1} of ${range.count}`, L + W / 2, y, { width: W / 2, align: 'right', lineBreak: false })
}

doc.end()
doc.on('end', () => console.log(`PDF written: ${out}`))
