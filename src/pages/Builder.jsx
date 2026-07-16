import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import CVPreview, { PAGE_W, PAGE_H } from '../components/CVPreview.jsx'
import { TEMPLATES } from '../templates/registry.jsx'
import {
  SECTION_LIST,
  defaultCV,
  defaultEnabled,
  emptyEducation,
  emptyExperience,
  emptyLanguage,
  emptyReference,
} from '../templates/cvData.js'

/* ---------- small reusable pieces ---------- */

function Field({ label, value, onChange, placeholder, textarea }) {
  return (
    <label className="block">
      <span className="label-cell">{label}</span>
      {textarea ? (
        <textarea
          rows={3}
          className="input-cell mt-1 resize-y"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          className="input-cell mt-1"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </label>
  )
}

function SectionCard({ title, hint, enabled, onToggle, children }) {
  return (
    <div className={`rounded-2xl border bg-white shadow-sm transition hover:shadow-md ${enabled ? 'border-ink/10' : 'border-dashed border-ink/20 opacity-60'}`}>
      <div className="flex items-center justify-between gap-3 border-b border-ink/10 px-4 py-3">
        <div>
          <h3 className="font-display font-semibold">{title}</h3>
          {hint && <p className="text-xs text-fog">{hint}</p>}
        </div>
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={enabled}
          className={`relative h-6 w-11 shrink-0 rounded-full transition ${enabled ? 'bg-leaf' : 'bg-ink/20'}`}
          title={enabled ? 'Remove this section from the CV' : 'Add this section back'}
        >
          <span
            className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${enabled ? 'left-[22px]' : 'left-0.5'}`}
          />
        </button>
      </div>
      {enabled && <div className="space-y-3 p-4">{children}</div>}
      {!enabled && (
        <p className="px-4 py-3 text-xs italic text-fog">
          Section removed — the remaining sections get its space on the CV.
        </p>
      )}
    </div>
  )
}

function EntryBox({ children, onRemove }) {
  return (
    <div className="relative rounded-lg border border-ink/10 bg-paper p-3">
      <button
        type="button"
        onClick={onRemove}
        className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full text-fog transition hover:bg-red-50 hover:text-red-600"
        title="Remove entry"
      >
        ✕
      </button>
      <div className="grid gap-2 pr-6">{children}</div>
    </div>
  )
}

const AddBtn = ({ onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    className="w-full rounded-lg border border-dashed border-leaf/50 py-2 text-sm font-semibold text-leafdark transition hover:bg-leaf/5"
  >
    + {children}
  </button>
)

/* ---------- main page ---------- */

export default function Builder() {
  const { templateId } = useParams()
  const [tpl, setTpl] = useState(TEMPLATES.some((t) => t.id === templateId) ? templateId : 'classic')
  const [data, setData] = useState(defaultCV)
  const [enabled, setEnabled] = useState(defaultEnabled)
  const [downloading, setDownloading] = useState(false)

  const exportRef = useRef(null)
  const frameRef = useRef(null)
  const [scale, setScale] = useState(0.5)
  const [pages, setPages] = useState(1)

  // Fit the 794px-wide A4 sheet into the preview column
  useEffect(() => {
    const el = frameRef.current
    if (!el) return
    const update = () => setScale(Math.min(el.clientWidth / PAGE_W, 1))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const set = (key) => (val) => setData((d) => ({ ...d, [key]: val }))
  const setItem = (key, i, field) => (val) =>
    setData((d) => {
      const list = d[key].map((it, idx) => (idx === i ? { ...it, [field]: val } : it))
      return { ...d, [key]: list }
    })
  const addItem = (key, empty) => () => setData((d) => ({ ...d, [key]: [...d[key], { ...empty }] }))
  const removeItem = (key, i) => () =>
    setData((d) => ({ ...d, [key]: d[key].filter((_, idx) => idx !== i) }))
  const toggle = (key) => () => setEnabled((e) => ({ ...e, [key]: !e[key] }))

  const downloadPDF = async () => {
    if (!exportRef.current || downloading) return
    setDownloading(true)
    try {
      // wait for web fonts so the export matches the preview exactly
      if (document.fonts?.ready) await document.fonts.ready

      const el = exportRef.current
      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        windowWidth: PAGE_W,
        width: PAGE_W,
        height: el.offsetHeight,
      })

      const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' })
      // the sheet height is always an exact multiple of PAGE_H,
      // so we can slice the canvas into perfectly aligned A4 pages
      const pagePx = Math.round(canvas.height * (PAGE_H / el.offsetHeight))
      const pageCount = Math.max(1, Math.round(el.offsetHeight / PAGE_H))

      for (let i = 0; i < pageCount; i++) {
        const slice = document.createElement('canvas')
        slice.width = canvas.width
        slice.height = pagePx
        const ctx = slice.getContext('2d')
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, slice.width, slice.height)
        ctx.drawImage(canvas, 0, i * pagePx, canvas.width, pagePx, 0, 0, canvas.width, pagePx)
        if (i > 0) pdf.addPage()
        pdf.addImage(slice.toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, 210, 297)
      }

      const fileName = `${(data.name || 'my-cv').trim().replace(/\s+/g, '-').toLowerCase()}-cv.pdf`
      pdf.save(fileName)
    } catch (err) {
      console.error(err)
      alert('PDF download failed. Please try again.')
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-8">
      {/* Top bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-leafdark">Step 2 & 3 — fill and download</p>
          <h1 className="font-display text-2xl font-semibold">CV Builder</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="text-sm text-fog">
            Template:{' '}
            <select
              value={tpl}
              onChange={(e) => setTpl(e.target.value)}
              className="ml-1 rounded-lg border border-ink/15 bg-white px-2 py-1.5 text-sm font-medium outline-none focus:border-leaf"
            >
              {TEMPLATES.map((t) => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </label>
          <Link to="/templates" className="rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold transition hover:border-ink">
            Browse templates
          </Link>
          <button
            onClick={downloadPDF}
            disabled={downloading}
            className="rounded-full bg-gradient-to-r from-leaf to-leafdark px-5 py-2 text-sm font-semibold text-paper shadow-md shadow-leaf/25 transition hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {downloading ? 'Preparing PDF…' : 'Download PDF'}
          </button>
        </div>
      </div>

      {/* Two panels */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,460px)_1fr]">
        {/* ----- Form panel ----- */}
        <div className="space-y-4">
          {/* Section toggles summary */}
          <div className="rounded-xl border border-ink/10 bg-white p-4">
            <h3 className="font-display font-semibold">Sections on your CV</h3>
            <p className="mt-1 text-xs text-fog">
              Turn off anything you don&apos;t need — the other sections will use the extra space.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SECTION_LIST.map((s) => (
                <button
                  key={s.key}
                  onClick={toggle(s.key)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    enabled[s.key]
                      ? 'bg-leaf text-paper'
                      : 'bg-ink/5 text-fog line-through hover:bg-ink/10'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Personal details — always on */}
          <div className="rounded-xl border border-ink/10 bg-white">
            <div className="border-b border-ink/10 px-4 py-3">
              <h3 className="font-display font-semibold">Personal details</h3>
              <p className="text-xs text-fog">Always shown — this is how they contact you.</p>
            </div>
            <div className="grid gap-3 p-4 sm:grid-cols-2">
              <Field label="Full name" value={data.name} onChange={set('name')} placeholder="Ayesha Ahmed" />
              <Field label="Job title" value={data.title} onChange={set('title')} placeholder="Junior Designer" />
              <Field label="Email" value={data.email} onChange={set('email')} placeholder="you@email.com" />
              <Field label="Phone" value={data.phone} onChange={set('phone')} placeholder="0315XXXXXXX" />
              <Field label="City / location" value={data.location} onChange={set('location')} placeholder="Karachi, Pakistan" />
              <Field label="Website / portfolio" value={data.website} onChange={set('website')} placeholder="behance.net/you" />
            </div>
          </div>

          <SectionCard
            title="Profile summary"
            hint="2–3 lines about who you are and what you're looking for."
            enabled={enabled.summary}
            onToggle={toggle('summary')}
          >
            <Field label="Summary" textarea value={data.summary} onChange={set('summary')} placeholder="Design graduate with…" />
          </SectionCard>

          <SectionCard
            title="Work experience"
            hint="Most recent first. Internships and freelance count."
            enabled={enabled.experience}
            onToggle={toggle('experience')}
          >
            {data.experience.map((x, i) => (
              <EntryBox key={i} onRemove={removeItem('experience', i)}>
                <div className="grid gap-2 sm:grid-cols-2">
                  <Field label="Role" value={x.role} onChange={setItem('experience', i, 'role')} placeholder="Design Intern" />
                  <Field label="Company" value={x.company} onChange={setItem('experience', i, 'company')} placeholder="Pixel Studio" />
                  <Field label="Start" value={x.start} onChange={setItem('experience', i, 'start')} placeholder="Jun 2024" />
                  <Field label="End" value={x.end} onChange={setItem('experience', i, 'end')} placeholder="Present" />
                </div>
                <Field label="What you did" textarea value={x.details} onChange={setItem('experience', i, 'details')} placeholder="Created social media posts…" />
              </EntryBox>
            ))}
            <AddBtn onClick={addItem('experience', emptyExperience)}>Add experience</AddBtn>
          </SectionCard>

          <SectionCard
            title="Education"
            hint="Degree, school, and years."
            enabled={enabled.education}
            onToggle={toggle('education')}
          >
            {data.education.map((e, i) => (
              <EntryBox key={i} onRemove={removeItem('education', i)}>
                <div className="grid gap-2 sm:grid-cols-2">
                  <Field label="Degree / level" value={e.degree} onChange={setItem('education', i, 'degree')} placeholder="BS Design" />
                  <Field label="School / university" value={e.school} onChange={setItem('education', i, 'school')} placeholder="University of Karachi" />
                  <Field label="Start year" value={e.start} onChange={setItem('education', i, 'start')} placeholder="2021" />
                  <Field label="End year" value={e.end} onChange={setItem('education', i, 'end')} placeholder="2025" />
                </div>
              </EntryBox>
            ))}
            <AddBtn onClick={addItem('education', emptyEducation)}>Add education</AddBtn>
          </SectionCard>

          <SectionCard
            title="Skills"
            hint="Separate with commas — each becomes its own item."
            enabled={enabled.skills}
            onToggle={toggle('skills')}
          >
            <Field label="Skills (comma separated)" textarea value={data.skills} onChange={set('skills')} placeholder="Photoshop, Figma, Branding" />
          </SectionCard>

          <SectionCard
            title="Languages"
            hint="Language and your level."
            enabled={enabled.languages}
            onToggle={toggle('languages')}
          >
            {data.languages.map((l, i) => (
              <EntryBox key={i} onRemove={removeItem('languages', i)}>
                <div className="grid gap-2 sm:grid-cols-2">
                  <Field label="Language" value={l.name} onChange={setItem('languages', i, 'name')} placeholder="English" />
                  <Field label="Level" value={l.level} onChange={setItem('languages', i, 'level')} placeholder="Fluent" />
                </div>
              </EntryBox>
            ))}
            <AddBtn onClick={addItem('languages', emptyLanguage)}>Add language</AddBtn>
          </SectionCard>

          <SectionCard
            title="References"
            hint="A teacher or past manager who can vouch for you."
            enabled={enabled.references}
            onToggle={toggle('references')}
          >
            {data.references.map((r, i) => (
              <EntryBox key={i} onRemove={removeItem('references', i)}>
                <div className="grid gap-2 sm:grid-cols-2">
                  <Field label="Name" value={r.name} onChange={setItem('references', i, 'name')} placeholder="Dr. Anna Lewis" />
                  <Field label="Role" value={r.role} onChange={setItem('references', i, 'role')} placeholder="Course Leader" />
                </div>
                <Field label="Contact" value={r.contact} onChange={setItem('references', i, 'contact')} placeholder="anna@example.com" />
              </EntryBox>
            ))}
            <AddBtn onClick={addItem('references', emptyReference)}>Add reference</AddBtn>
          </SectionCard>
        </div>

        {/* ----- Live preview panel ----- */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold text-fog">
              Live preview — A4 · {pages} {pages === 1 ? 'page' : 'pages'}
            </p>
            <button
              onClick={downloadPDF}
              disabled={downloading}
              className="rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-paper transition hover:bg-leafdark disabled:opacity-60"
            >
              {downloading ? 'Preparing…' : 'Download PDF'}
            </button>
          </div>
          <div ref={frameRef} className="overflow-hidden rounded-xl border border-ink/10 bg-gray-200/60 p-0">
            <div style={{ height: pages * PAGE_H * scale }}>
              <div className="origin-top-left shadow-sheet" style={{ transform: `scale(${scale})` }}>
                <CVPreview
                  templateId={tpl}
                  data={data}
                  enabled={enabled}
                  onPages={setPages}
                  showPageBreaks
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden full-size copy used for the PDF export */}
      <div style={{ position: 'fixed', left: '-10000px', top: 0 }} aria-hidden="true">
        <CVPreview templateId={tpl} data={data} enabled={enabled} innerRef={exportRef} />
      </div>
    </div>
  )
}
