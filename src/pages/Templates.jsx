import { useState } from 'react'
import { Link } from 'react-router-dom'
import { TEMPLATES } from '../templates/registry.jsx'
import CVPreview from '../components/CVPreview.jsx'
import { defaultCV, defaultEnabled } from '../templates/cvData.js'

function Thumb({ t, mode }) {
  if (mode === 'reference') {
    return (
      <img
        src={encodeURI(t.image)}
        alt={`${t.name} reference design`}
        className="h-80 w-full bg-gray-100 object-cover object-top"
        loading="lazy"
      />
    )
  }
  return (
    <div className="relative h-80 overflow-hidden bg-gray-100">
      <div className="origin-top-left" style={{ transform: 'scale(0.4)' }}>
        <CVPreview templateId={t.id} data={defaultCV} enabled={defaultEnabled} />
      </div>
    </div>
  )
}

export default function Templates() {
  // 'live' = rendered with sample data, 'reference' = the original design image
  const [mode, setMode] = useState('live')

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-leafdark">Step 1 of 3</p>
          <h1 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">Choose your template</h1>
          <p className="mt-2 max-w-xl text-fog">
            Nine designs — every one uses the same form, so you can switch anytime
            without losing your data.
          </p>
        </div>
        <div className="flex rounded-full border border-ink/15 bg-white p-1 text-sm font-semibold">
          <button
            onClick={() => setMode('live')}
            className={`rounded-full px-4 py-1.5 transition ${mode === 'live' ? 'bg-ink text-paper' : 'text-fog hover:text-ink'}`}
          >
            Live preview
          </button>
          <button
            onClick={() => setMode('reference')}
            className={`rounded-full px-4 py-1.5 transition ${mode === 'reference' ? 'bg-ink text-paper' : 'text-fog hover:text-ink'}`}
          >
            Original design
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {TEMPLATES.map((t) => (
          <div
            key={t.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-ink/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-sheet"
          >
            <Link to={`/builder/${t.id}`} className="relative block" title={`Build with ${t.name}`}>
              <Thumb t={t} mode={mode} />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 to-transparent opacity-0 transition group-hover:opacity-100" />
            </Link>
            <div className="flex flex-1 items-center justify-between gap-3 p-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-base font-semibold">{t.name}</h2>
                  <span className="flex gap-1">
                    {t.colors.map((c) => (
                      <span key={c} className="h-2.5 w-2.5 rounded-full border border-ink/10" style={{ background: c }} />
                    ))}
                  </span>
                </div>
                <p className="mt-1 text-xs text-fog">{t.tagline}</p>
              </div>
              <Link
                to={`/builder/${t.id}`}
                className="shrink-0 rounded-full bg-leaf px-4 py-2 text-xs font-semibold text-paper transition hover:bg-leafdark"
              >
                Use this
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
