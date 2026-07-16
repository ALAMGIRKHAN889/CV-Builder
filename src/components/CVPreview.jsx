import { useLayoutEffect, useRef, useState } from 'react'
import { splitSkills } from '../templates/cvData.js'

const Footer = ({ light }) => (
  <p
    className={`mt-auto pt-3 text-right text-[8px] italic ${
      light ? 'text-white/50' : 'text-gray-400'
    }`}
  >
    made by edu grow
  </p>
)

/* ---------------- Classic Blue (two column, white) ---------------- */
function ClassicTemplate({ data, enabled }) {
  const skills = splitSkills(data.skills)
  const blue = '#1D4ED8'
  return (
    <div className="flex h-full flex-col bg-white p-8 font-body text-[11px] leading-relaxed text-slate-700">
      <div className="flex flex-1 gap-6">
        {/* Left */}
        <aside className="w-[34%] space-y-5">
          <div>
            <h1 className="font-display text-2xl font-bold" style={{ color: blue }}>{data.name || 'Your Name'}</h1>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-widest" style={{ color: blue }}>
              {data.title || 'Job Title'}
            </p>
          </div>
          <div className="space-y-1 text-[10px]">
            {data.email && <p>✉ {data.email}</p>}
            {data.phone && <p>✆ {data.phone}</p>}
            {data.location && <p>⌖ {data.location}</p>}
            {data.website && <p>🔗 {data.website}</p>}
          </div>

          {enabled.skills && skills.length > 0 && (
            <section>
              <h2 className="border-b-2 pb-1 text-[10px] font-bold uppercase tracking-widest" style={{ color: blue, borderColor: blue }}>Expertise</h2>
              <p className="mt-2">{skills.join(' • ')}</p>
            </section>
          )}

          {enabled.education && data.education.length > 0 && (
            <section>
              <h2 className="border-b-2 pb-1 text-[10px] font-bold uppercase tracking-widest" style={{ color: blue, borderColor: blue }}>Education</h2>
              <div className="mt-2 space-y-2">
                {data.education.map((e, i) => (
                  <div key={i}>
                    <p className="font-bold text-slate-900">{e.degree}</p>
                    <p className="text-[10px] text-slate-500">{e.school}</p>
                    <p className="text-[10px] text-slate-400">{e.start}{e.start && e.end ? ' – ' : ''}{e.end}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {enabled.languages && data.languages.length > 0 && (
            <section>
              <h2 className="border-b-2 pb-1 text-[10px] font-bold uppercase tracking-widest" style={{ color: blue, borderColor: blue }}>Languages</h2>
              <div className="mt-2 space-y-1">
                {data.languages.map((l, i) => (
                  <p key={i}><span className="font-semibold text-slate-900">{l.name}</span>{l.level ? ` — ${l.level}` : ''}</p>
                ))}
              </div>
            </section>
          )}

          {enabled.references && data.references.length > 0 && (
            <section>
              <h2 className="border-b-2 pb-1 text-[10px] font-bold uppercase tracking-widest" style={{ color: blue, borderColor: blue }}>References</h2>
              <div className="mt-2 space-y-2">
                {data.references.map((r, i) => (
                  <div key={i}>
                    <p className="font-bold text-slate-900">{r.name}</p>
                    <p className="text-[10px]">{r.role}</p>
                    <p className="text-[10px]" style={{ color: blue }}>{r.contact}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </aside>

        {/* Right */}
        <div className="flex-1 space-y-5">
          {enabled.summary && data.summary && (
            <section className="rounded-lg border border-slate-200 p-4">
              <h2 className="text-[10px] font-bold uppercase tracking-widest" style={{ color: blue }}>Professional Profile</h2>
              <p className="mt-2">{data.summary}</p>
            </section>
          )}

          {enabled.experience && data.experience.length > 0 && (
            <section className="rounded-lg border border-slate-200 p-4">
              <h2 className="text-[10px] font-bold uppercase tracking-widest" style={{ color: blue }}>Career History</h2>
              <div className="mt-3 space-y-4">
                {data.experience.map((x, i) => (
                  <div key={i} className="border-l-2 pl-3" style={{ borderColor: blue }}>
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-bold" style={{ color: blue }}>{x.role}</p>
                      <p className="text-[9px] font-semibold text-slate-500">{x.start}{x.start && x.end ? ' — ' : ''}{x.end}</p>
                    </div>
                    <p className="text-[10px] font-semibold text-slate-500">{x.company}</p>
                    {x.details && <p className="mt-1">{x.details}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
      <Footer />
    </div>
  )
}

/* ---------------- Elegant Serif (warm gray + teal) ---------------- */
function ElegantTemplate({ data, enabled }) {
  const skills = splitSkills(data.skills)
  const teal = '#2C7A73'
  return (
    <div className="flex h-full flex-col p-9 text-[11px] leading-relaxed" style={{ background: '#EDEAE3', color: '#3A3D44' }}>
      <header className="flex items-end justify-between border-b pb-4" style={{ borderColor: '#c8c3b6' }}>
        <div>
          <h1 className="font-display text-3xl font-semibold text-[#22252B]">
            {data.name || 'Your Name'}
          </h1>
          <p className="mt-1 font-display text-sm italic" style={{ color: teal }}>{data.title || 'Job Title'}</p>
        </div>
        <div className="text-right text-[9px] leading-relaxed">
          {data.email && <p>{data.email}</p>}
          {data.phone && <p>{data.phone}</p>}
          {data.location && <p>{data.location}</p>}
          {data.website && <p style={{ color: teal }}>{data.website}</p>}
        </div>
      </header>

      {enabled.summary && data.summary && (
        <p className="mt-4 font-display text-[12px] italic leading-relaxed">{data.summary}</p>
      )}

      <div className="mt-5 flex flex-1 gap-7">
        <div className="flex-1 space-y-5">
          {enabled.experience && data.experience.length > 0 && (
            <section>
              <h2 className="font-display text-lg font-semibold text-[#22252B]">Experience</h2>
              <div className="mt-2 space-y-3">
                {data.experience.map((x, i) => (
                  <div key={i}>
                    <p className="font-bold text-[#22252B]">{x.role} <span className="font-normal" style={{ color: teal }}>· {x.company}</span></p>
                    <p className="text-[9px] uppercase tracking-wide text-[#8a857a]">{x.start}{x.start && x.end ? ' – ' : ''}{x.end}</p>
                    {x.details && <p className="mt-1">{x.details}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {enabled.education && data.education.length > 0 && (
            <section>
              <h2 className="font-display text-lg font-semibold text-[#22252B]">Education</h2>
              <div className="mt-2 space-y-2">
                {data.education.map((e, i) => (
                  <div key={i}>
                    <p className="font-bold text-[#22252B]">{e.school} <span className="font-normal text-[#8a857a]">| {e.start}{e.start && e.end ? ' – ' : ''}{e.end}</span></p>
                    <p style={{ color: teal }}>{e.degree}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="w-[36%] space-y-5">
          {enabled.skills && skills.length > 0 && (
            <section>
              <h2 className="font-display text-lg font-semibold text-[#22252B]">Skills</h2>
              <ul className="mt-2 space-y-1">
                {skills.map((s) => (
                  <li key={s} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full" style={{ background: teal }} />
                    {s}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {enabled.languages && data.languages.length > 0 && (
            <section>
              <h2 className="font-display text-lg font-semibold text-[#22252B]">Languages</h2>
              <div className="mt-2 space-y-1.5">
                {data.languages.map((l, i) => (
                  <div key={i} className="flex justify-between rounded-full border px-3 py-1" style={{ borderColor: teal }}>
                    <span className="font-semibold">{l.name}</span>
                    <span style={{ color: teal }}>{l.level}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {enabled.references && data.references.length > 0 && (
            <section>
              <h2 className="font-display text-lg font-semibold text-[#22252B]">References</h2>
              <div className="mt-2 space-y-2">
                {data.references.map((r, i) => (
                  <div key={i}>
                    <p className="font-bold text-[#22252B]">{r.name}</p>
                    <p className="text-[10px]">{r.role}</p>
                    <p className="text-[10px]" style={{ color: teal }}>{r.contact}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </aside>
      </div>
      <Footer />
    </div>
  )
}

/* ---------------- Midnight Glass (dark violet) ---------------- */
function DarkTemplate({ data, enabled }) {
  const skills = splitSkills(data.skills)
  const card = 'rounded-xl border border-white/10 bg-white/5 p-4'
  return (
    <div className="flex h-full flex-col p-7 text-[11px] leading-relaxed text-white/80" style={{ background: 'linear-gradient(160deg,#1b1430 0%,#2a1f42 55%,#241a38 100%)' }}>
      <header className={`${card} flex items-center justify-between`}>
        <div>
          <h1 className="font-display text-2xl font-bold text-white">{data.name || 'Your Name'}</h1>
          <p className="mt-0.5 text-sm" style={{ color: '#C7A9F2' }}>{data.title || 'Job Title'}</p>
        </div>
        <div className="text-right text-[9px] leading-relaxed text-white/60">
          {data.phone && <p>{data.phone}</p>}
          {data.email && <p>{data.email}</p>}
          {data.location && <p>{data.location}</p>}
          {data.website && <p>{data.website}</p>}
        </div>
      </header>

      <div className="mt-4 flex flex-1 gap-4">
        <aside className="w-[35%] space-y-4">
          {enabled.skills && skills.length > 0 && (
            <section className={card}>
              <h2 className="text-[10px] font-bold uppercase tracking-widest" style={{ color: '#F088A8' }}>Expertise</h2>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {skills.map((s) => (
                  <span key={s} className="rounded-full border border-white/20 px-2 py-0.5 text-[9px]">{s}</span>
                ))}
              </div>
            </section>
          )}

          {enabled.education && data.education.length > 0 && (
            <section className={card}>
              <h2 className="text-[10px] font-bold uppercase tracking-widest" style={{ color: '#F088A8' }}>Education</h2>
              <div className="mt-2 space-y-2">
                {data.education.map((e, i) => (
                  <div key={i}>
                    <p className="font-bold text-white">{e.degree}</p>
                    <p className="text-[10px] text-white/60">{e.school}</p>
                    <p className="text-[10px]" style={{ color: '#8FB6F5' }}>{e.start}{e.start && e.end ? ' – ' : ''}{e.end}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {enabled.languages && data.languages.length > 0 && (
            <section className={card}>
              <h2 className="text-[10px] font-bold uppercase tracking-widest" style={{ color: '#F088A8' }}>Languages</h2>
              <div className="mt-2 space-y-1">
                {data.languages.map((l, i) => (
                  <p key={i}><span className="font-semibold text-white">{l.name}:</span> {l.level}</p>
                ))}
              </div>
            </section>
          )}

          {enabled.references && data.references.length > 0 && (
            <section className={card}>
              <h2 className="text-[10px] font-bold uppercase tracking-widest" style={{ color: '#F088A8' }}>References</h2>
              <div className="mt-2 space-y-2">
                {data.references.map((r, i) => (
                  <div key={i}>
                    <p className="font-bold text-white">{r.name}</p>
                    <p className="text-[10px]">{r.role}</p>
                    <p className="text-[10px] text-white/60">{r.contact}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </aside>

        <div className="flex-1 space-y-4">
          {enabled.summary && data.summary && (
            <section className={card}>
              <h2 className="text-[10px] font-bold uppercase tracking-widest" style={{ color: '#C7A9F2' }}>About</h2>
              <p className="mt-2">{data.summary}</p>
            </section>
          )}

          {enabled.experience && data.experience.length > 0 && (
            <section className={card}>
              <h2 className="text-[10px] font-bold uppercase tracking-widest" style={{ color: '#C7A9F2' }}>Experience</h2>
              <div className="mt-3 space-y-4">
                {data.experience.map((x, i) => (
                  <div key={i} className="relative pl-4">
                    <span className="absolute left-0 top-1 h-2 w-2 rounded-full" style={{ background: '#E9557F' }} />
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-bold text-white">{x.role}</p>
                      <p className="rounded bg-white/10 px-1.5 py-0.5 text-[8px] font-semibold uppercase">{x.start}{x.start && x.end ? ' – ' : ''}{x.end}</p>
                    </div>
                    <p className="text-[10px]" style={{ color: '#8FB6F5' }}>{x.company}</p>
                    {x.details && <p className="mt-1">{x.details}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
      <Footer light />
    </div>
  )
}

/* ---------------- Terminal (monospace dev) ---------------- */
function TerminalTemplate({ data, enabled }) {
  const skills = splitSkills(data.skills)
  const orange = '#F0824F'
  const cyan = '#5FD3C4'
  const H = ({ children }) => (
    <h2 className="font-mono text-base font-semibold" style={{ color: orange }}>.{children}</h2>
  )
  return (
    <div className="flex h-full flex-col p-8 font-mono text-[10.5px] leading-relaxed text-slate-300" style={{ background: '#232238' }}>
      <p className="text-xl font-semibold" style={{ color: orange }}>&lt;cv&gt;</p>
      <h1 className="mt-2 text-2xl font-bold text-white">{data.name || 'Your Name'}</h1>
      <p className="text-slate-400">{data.title || 'Job Title'}</p>
      <p className="mt-1 text-[9px]" style={{ color: cyan }}>
        {[data.email, data.phone, data.location, data.website].filter(Boolean).join('  |  ')}
      </p>

      <div className="mt-4 flex-1 space-y-4">
        {enabled.summary && data.summary && (
          <section>
            <H>about me</H>
            <p className="mt-1">{data.summary}</p>
          </section>
        )}

        {enabled.experience && data.experience.length > 0 && (
          <section>
            <H>work experience</H>
            <div className="mt-1 space-y-2">
              {data.experience.map((x, i) => (
                <div key={i}>
                  <p>
                    <span className="font-semibold text-white">{x.role}</span>{' '}
                    <span className="italic" style={{ color: cyan }}>{x.start}{x.start && x.end ? ' – ' : ''}{x.end}</span>
                  </p>
                  <p className="text-slate-400">{x.company}</p>
                  {x.details && <p className="text-slate-300">{x.details}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {enabled.education && data.education.length > 0 && (
          <section>
            <H>education</H>
            <div className="mt-1 space-y-1.5">
              {data.education.map((e, i) => (
                <div key={i}>
                  <p className="font-semibold text-white">{e.degree}</p>
                  <p className="text-slate-400">{e.school} <span className="italic" style={{ color: cyan }}>{e.start}{e.start && e.end ? ' – ' : ''}{e.end}</span></p>
                </div>
              ))}
            </div>
          </section>
        )}

        {enabled.skills && skills.length > 0 && (
          <section>
            <H>skills</H>
            <p className="mt-1">{skills.join('  ')}</p>
          </section>
        )}

        {enabled.languages && data.languages.length > 0 && (
          <section>
            <H>languages</H>
            <p className="mt-1">
              {data.languages.map((l) => `${l.name}${l.level ? ` (${l.level})` : ''}`).join('  ')}
            </p>
          </section>
        )}

        {enabled.references && data.references.length > 0 && (
          <section>
            <H>references</H>
            <div className="mt-1 space-y-1">
              {data.references.map((r, i) => (
                <p key={i}>
                  <span className="font-semibold text-white">{r.name}</span> — {r.role}{' '}
                  <span style={{ color: cyan }}>{r.contact}</span>
                </p>
              ))}
            </div>
          </section>
        )}
      </div>

      <p className="mt-3 text-xl font-semibold" style={{ color: orange }}>&lt;/cv&gt;</p>
      <Footer light />
    </div>
  )
}

/* ---------------- Sticker Notes (grid paper + yellow tags, cv 3) ---------------- */
function StickerTemplate({ data, enabled }) {
  const skills = splitSkills(data.skills)
  const Tag = ({ children }) => (
    <span
      className="inline-block -rotate-2 px-3 py-1 text-lg font-bold text-black"
      style={{ background: '#F8DE3F', fontFamily: 'Caveat, cursive', boxShadow: '2px 2px 0 rgba(0,0,0,0.15)' }}
    >
      {children}
    </span>
  )
  return (
    <div
      className="flex h-full flex-col p-8 text-[11px] leading-relaxed text-neutral-800"
      style={{
        background:
          'repeating-linear-gradient(0deg,#fff,#fff 26px,#ececec 27px), repeating-linear-gradient(90deg,#fff0,#fff0 26px,#ececec44 27px), #ffffff',
      }}
    >
      <header className="flex items-start justify-between">
        <div>
          <h1 className="-rotate-3 text-4xl font-bold text-black" style={{ fontFamily: 'Caveat, cursive' }}>
            {data.name || 'Your Name'}
          </h1>
          <p className="mt-2 text-[10px] tracking-widest text-neutral-500">. {data.title || 'Job Title'} .</p>
        </div>
        <div className="rounded border border-neutral-300 bg-white/80 p-2 text-right text-[9px] leading-relaxed">
          {data.email && <p>✉ {data.email}</p>}
          {data.phone && <p>✆ {data.phone}</p>}
          {data.location && <p>⌖ {data.location}</p>}
          {data.website && <p>🔗 {data.website}</p>}
        </div>
      </header>

      {enabled.summary && data.summary && (
        <section className="mt-5">
          <Tag>Personal Bio</Tag>
          <p className="mt-2 max-w-md italic">{data.summary}</p>
        </section>
      )}

      <div className="mt-5 grid flex-1 grid-cols-2 gap-x-8 gap-y-5 border-t border-neutral-300 pt-5">
        <div className="space-y-5 border-r border-neutral-300 pr-8">
          {enabled.experience && data.experience.length > 0 && (
            <section>
              <Tag>Experience</Tag>
              <div className="mt-3 space-y-3">
                {data.experience.map((x, i) => (
                  <div key={i} className="grid grid-cols-[52px_1fr] gap-2">
                    <p className="text-[9px] font-bold text-black">{x.start}<br />{x.end}</p>
                    <div>
                      <p className="font-bold text-black">{x.role} | {x.company}</p>
                      {x.details && <p className="text-neutral-600">{x.details}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {enabled.skills && skills.length > 0 && (
            <section>
              <Tag>Skills</Tag>
              <ul className="mt-2 space-y-1">
                {skills.map((s) => (
                  <li key={s}>• {s}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div className="space-y-5">
          {enabled.education && data.education.length > 0 && (
            <section>
              <Tag>Education</Tag>
              <div className="mt-3 space-y-3">
                {data.education.map((e, i) => (
                  <div key={i} className="grid grid-cols-[52px_1fr] gap-2">
                    <p className="text-[9px] font-bold text-black">{e.start}<br />{e.end}</p>
                    <div>
                      <p className="font-bold text-black">{e.degree}</p>
                      <p className="text-neutral-600">at {e.school}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {enabled.languages && data.languages.length > 0 && (
            <section>
              <Tag>Languages</Tag>
              <p className="mt-2">{data.languages.map((l) => `${l.name}${l.level ? ` (${l.level})` : ''}`).join(' · ')}</p>
            </section>
          )}

          {enabled.references && data.references.length > 0 && (
            <section>
              <Tag>References</Tag>
              <div className="mt-2 space-y-2">
                {data.references.map((r, i) => (
                  <div key={i}>
                    <p className="font-bold text-black">{r.name} — {r.role}</p>
                    <p className="text-neutral-600">{r.contact}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
      <Footer />
    </div>
  )
}

/* ---------------- Lime Pop (cream + lime badges, cv 4) ---------------- */
function LimeTemplate({ data, enabled }) {
  const skills = splitSkills(data.skills)
  const lime = '#C6D831'
  const card = 'rounded-2xl p-4'
  const cardBg = { background: '#EDE8DE' }
  const Pill = ({ children }) => (
    <span className="rounded-full px-3 py-0.5 text-[9px] font-bold" style={{ background: lime }}>{children}</span>
  )
  return (
    <div className="flex h-full flex-col p-8 text-[11px] leading-relaxed text-neutral-700" style={{ background: '#FAF6EE', fontFamily: 'Poppins, sans-serif' }}>
      <header className="flex items-start justify-between gap-6">
        <div>
          <span className="rounded-full px-4 py-1 text-[10px] font-bold text-black" style={{ background: lime }}>
            {data.title || 'Job Title'}
          </span>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-black">
            Hello, I&apos;m<br />{data.name || 'Your Name'}
          </h1>
        </div>
        <div className="space-y-1 text-right text-[9px]">
          {data.phone && <p>✆ {data.phone}</p>}
          {data.email && <p>✉ {data.email}</p>}
          {data.location && <p>⌖ {data.location}</p>}
          {data.website && <p>🔗 {data.website}</p>}
        </div>
      </header>

      <div className="mt-5 flex flex-1 gap-5">
        <aside className="w-[36%] space-y-4">
          {enabled.education && data.education.length > 0 && (
            <section>
              <h2 className="mb-2 text-sm font-bold text-black">Education</h2>
              <div className={card} style={cardBg}>
                <div className="space-y-3">
                  {data.education.map((e, i) => (
                    <div key={i} className="border-l-2 pl-3" style={{ borderColor: lime }}>
                      <Pill>{e.start}{e.start && e.end ? ' – ' : ''}{e.end}</Pill>
                      <p className="mt-1 font-bold text-black">{e.degree}</p>
                      <p className="text-[10px]">{e.school}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {enabled.skills && skills.length > 0 && (
            <section>
              <h2 className="mb-2 text-sm font-bold text-black">Skills</h2>
              <div className={card} style={cardBg}>
                <div className="space-y-2">
                  {skills.map((s, i) => (
                    <div key={s}>
                      <p className="text-[10px] font-semibold text-black">{s}</p>
                      <div className="mt-0.5 h-1.5 rounded-full bg-neutral-300">
                        <div className="h-1.5 rounded-full" style={{ background: lime, width: `${85 - (i % 4) * 10}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {enabled.languages && data.languages.length > 0 && (
            <section>
              <h2 className="mb-2 text-sm font-bold text-black">Languages</h2>
              <div className={card} style={cardBg}>
                {data.languages.map((l, i) => (
                  <p key={i} className="flex justify-between"><span className="font-semibold text-black">{l.name}</span><span>{l.level}</span></p>
                ))}
              </div>
            </section>
          )}
        </aside>

        <div className="flex-1 space-y-4">
          {enabled.summary && data.summary && (
            <section>
              <h2 className="mb-2 text-sm font-bold text-black">Profile</h2>
              <div className={card} style={cardBg}>{data.summary}</div>
            </section>
          )}

          {enabled.experience && data.experience.length > 0 && (
            <section>
              <h2 className="mb-2 text-sm font-bold text-black">Work Experience</h2>
              <div className="space-y-3">
                {data.experience.map((x, i) => (
                  <div key={i} className={card} style={cardBg}>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-bold text-black">{x.role}</p>
                      <Pill>{x.start}{x.start && x.end ? ' – ' : ''}{x.end}</Pill>
                    </div>
                    <p className="text-[10px] font-semibold">{x.company}</p>
                    {x.details && <p className="mt-1">{x.details}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {enabled.references && data.references.length > 0 && (
            <section>
              <h2 className="mb-2 text-sm font-bold text-black">Reference</h2>
              <div className={`${card} grid grid-cols-2 gap-3`} style={cardBg}>
                {data.references.map((r, i) => (
                  <div key={i}>
                    <p className="font-bold text-black">{r.name}</p>
                    <p className="text-[10px]">{r.role}</p>
                    <p className="text-[10px]">{r.contact}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
      <Footer />
    </div>
  )
}

/* ---------------- Dark Minimal (black card grid, cv 5) ---------------- */
function DarkMinimalTemplate({ data, enabled }) {
  const skills = splitSkills(data.skills)
  const card = 'rounded-2xl p-4'
  const cardBg = { background: '#1C1C1E' }
  const chip = 'rounded-lg bg-black px-2.5 py-1 text-[9px] font-semibold text-white/80'
  return (
    <div className="flex h-full flex-col gap-3 p-7 text-[11px] leading-relaxed text-white/70" style={{ background: '#0D0D0D' }}>
      <div className="flex gap-3">
        <div className={`${card} grid w-[30%] place-items-center`} style={cardBg}>
          <div className="grid h-20 w-20 place-items-center rounded-xl bg-white/10 font-display text-3xl font-bold text-white">
            {(data.name || 'Y').trim().charAt(0)}
          </div>
        </div>
        <div className={`${card} flex-1`} style={cardBg}>
          <p className="italic text-white">
            My name is <span className="font-bold">{data.name || 'Your Name'}</span>, {data.title || 'Job Title'}.
          </p>
          {enabled.summary && data.summary && <p className="mt-2">{data.summary}</p>}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {[data.email, data.phone, data.location, data.website].filter(Boolean).map((c) => (
              <span key={c} className={chip}>{c}</span>
            ))}
          </div>
        </div>
      </div>

      {enabled.experience && data.experience.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {data.experience.map((x, i) => (
            <div key={i} className={card} style={cardBg}>
              <div className="flex items-center justify-between gap-2">
                <p className="text-base font-bold text-white">{x.company || x.role}</p>
                <span className={chip}>{x.start}{x.start && x.end ? ' – ' : ''}{x.end}</span>
              </div>
              <p className="text-[10px] text-white/50">{x.company ? x.role : ''}</p>
              {x.details && <p className="mt-2">{x.details}</p>}
            </div>
          ))}
        </div>
      )}

      <div className="grid flex-1 grid-cols-2 gap-3">
        <div className="space-y-3">
          {enabled.skills && skills.length > 0 && (
            <div className={`${card} flex items-start gap-3`} style={cardBg}>
              <p className="w-20 shrink-0 text-sm font-bold text-white">Skills</p>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((s) => <span key={s} className={chip}>{s}</span>)}
              </div>
            </div>
          )}
          {enabled.languages && data.languages.length > 0 && (
            <div className={`${card} flex items-start gap-3`} style={cardBg}>
              <p className="w-20 shrink-0 text-sm font-bold text-white">Languages</p>
              <div className="flex flex-wrap gap-1.5">
                {data.languages.map((l, i) => (
                  <span key={i} className={chip}>{l.name}{l.level ? ` · ${l.level}` : ''}</span>
                ))}
              </div>
            </div>
          )}
          {enabled.references && data.references.length > 0 && (
            <div className={card} style={cardBg}>
              <p className="text-sm font-bold text-white">References</p>
              <div className="mt-2 space-y-2">
                {data.references.map((r, i) => (
                  <div key={i}>
                    <p className="font-semibold text-white">{r.name} — {r.role}</p>
                    <p className="text-[10px] text-white/50">{r.contact}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {enabled.education && data.education.length > 0 && (
          <div className={card} style={cardBg}>
            <div className="space-y-3">
              {data.education.map((e, i) => (
                <div key={i} className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-base font-bold text-white">{e.degree}</p>
                    <p className="text-[10px] text-white/50">{e.school}</p>
                  </div>
                  <span className={chip}>{e.start}{e.start && e.end ? ' – ' : ''}{e.end}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer light />
    </div>
  )
}

/* ---------------- Swiss Minimal (white + hairlines, cv 8) ---------------- */
function SwissTemplate({ data, enabled }) {
  const skills = splitSkills(data.skills)
  const H = ({ children }) => (
    <h2 className="text-[9px] font-bold uppercase tracking-[0.25em] text-neutral-400">{children}</h2>
  )
  const Rule = () => <hr className="my-4 border-neutral-200" />
  return (
    <div className="flex h-full flex-col bg-white p-10 text-[11px] leading-relaxed text-neutral-700">
      <header>
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900">{data.name || 'Your Name'}</h1>
        <p className="mt-1 text-sm text-neutral-500">{data.title || 'Job Title'}</p>
        <p className="mt-2 text-[10px] text-neutral-400">
          {[data.email, data.phone, data.location, data.website].filter(Boolean).join('   ·   ')}
        </p>
      </header>
      <Rule />

      <div className="flex-1">
        {enabled.summary && data.summary && (
          <>
            <section className="grid grid-cols-[130px_1fr] gap-4">
              <H>Profile</H>
              <p>{data.summary}</p>
            </section>
            <Rule />
          </>
        )}

        {enabled.experience && data.experience.length > 0 && (
          <>
            <section className="grid grid-cols-[130px_1fr] gap-4">
              <H>Experience</H>
              <div className="space-y-4">
                {data.experience.map((x, i) => (
                  <div key={i}>
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-bold text-neutral-900">{x.role}</p>
                      <p className="text-[9px] text-neutral-400">{x.start}{x.start && x.end ? ' — ' : ''}{x.end}</p>
                    </div>
                    <p className="text-[10px] text-neutral-500">{x.company}</p>
                    {x.details && <p className="mt-1">{x.details}</p>}
                  </div>
                ))}
              </div>
            </section>
            <Rule />
          </>
        )}

        {enabled.education && data.education.length > 0 && (
          <>
            <section className="grid grid-cols-[130px_1fr] gap-4">
              <H>Education</H>
              <div className="space-y-2">
                {data.education.map((e, i) => (
                  <div key={i} className="flex items-baseline justify-between gap-2">
                    <div>
                      <p className="font-bold text-neutral-900">{e.degree}</p>
                      <p className="text-[10px] text-neutral-500">{e.school}</p>
                    </div>
                    <p className="text-[9px] text-neutral-400">{e.start}{e.start && e.end ? ' — ' : ''}{e.end}</p>
                  </div>
                ))}
              </div>
            </section>
            <Rule />
          </>
        )}

        {enabled.skills && skills.length > 0 && (
          <>
            <section className="grid grid-cols-[130px_1fr] gap-4">
              <H>Skills</H>
              <p>{skills.join('  ·  ')}</p>
            </section>
            <Rule />
          </>
        )}

        {enabled.languages && data.languages.length > 0 && (
          <>
            <section className="grid grid-cols-[130px_1fr] gap-4">
              <H>Languages</H>
              <p>{data.languages.map((l) => `${l.name}${l.level ? ` (${l.level})` : ''}`).join('  ·  ')}</p>
            </section>
            <Rule />
          </>
        )}

        {enabled.references && data.references.length > 0 && (
          <section className="grid grid-cols-[130px_1fr] gap-4">
            <H>References</H>
            <div className="space-y-1">
              {data.references.map((r, i) => (
                <p key={i}>
                  <span className="font-bold text-neutral-900">{r.name}</span>, {r.role} — <span className="text-neutral-500">{r.contact}</span>
                </p>
              ))}
            </div>
          </section>
        )}
      </div>
      <Footer />
    </div>
  )
}

/* ---------------- Warm Executive (ivory + brown serif, cv 9) ---------------- */
function WarmTemplate({ data, enabled }) {
  const skills = splitSkills(data.skills)
  const brown = '#6B4A2E'
  const H = ({ children }) => (
    <h2 className="font-display text-base font-semibold" style={{ color: brown }}>{children}</h2>
  )
  return (
    <div className="flex h-full flex-col text-[11px] leading-relaxed" style={{ background: '#F5EFE6', color: '#4A4238' }}>
      <header className="px-9 py-7 text-center" style={{ background: '#2B241D' }}>
        <h1 className="font-display text-3xl font-semibold tracking-wide text-[#F5EFE6]">{data.name || 'Your Name'}</h1>
        <p className="mt-1 text-xs uppercase tracking-[0.3em]" style={{ color: '#C9A87C' }}>{data.title || 'Job Title'}</p>
        <p className="mt-2 text-[9px] text-[#F5EFE6]/70">
          {[data.email, data.phone, data.location, data.website].filter(Boolean).join('   |   ')}
        </p>
      </header>

      <div className="flex flex-1 flex-col gap-5 p-9">
        {enabled.summary && data.summary && (
          <section className="border-b pb-4 text-center font-display italic" style={{ borderColor: '#d9cdbb' }}>
            &ldquo;{data.summary}&rdquo;
          </section>
        )}

        <div className="flex flex-1 gap-8">
          <div className="flex-1 space-y-5">
            {enabled.experience && data.experience.length > 0 && (
              <section>
                <H>Professional Experience</H>
                <div className="mt-2 space-y-3">
                  {data.experience.map((x, i) => (
                    <div key={i}>
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="font-bold" style={{ color: '#2B241D' }}>{x.role}</p>
                        <p className="text-[9px] font-semibold" style={{ color: brown }}>{x.start}{x.start && x.end ? ' – ' : ''}{x.end}</p>
                      </div>
                      <p className="text-[10px] italic">{x.company}</p>
                      {x.details && <p className="mt-1">{x.details}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {enabled.education && data.education.length > 0 && (
              <section>
                <H>Education</H>
                <div className="mt-2 space-y-2">
                  {data.education.map((e, i) => (
                    <div key={i}>
                      <p className="font-bold" style={{ color: '#2B241D' }}>{e.degree}</p>
                      <p className="text-[10px] italic">{e.school} · {e.start}{e.start && e.end ? ' – ' : ''}{e.end}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="w-[34%] space-y-5 border-l pl-6" style={{ borderColor: '#d9cdbb' }}>
            {enabled.skills && skills.length > 0 && (
              <section>
                <H>Expertise</H>
                <ul className="mt-2 space-y-1">
                  {skills.map((s) => (
                    <li key={s} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full" style={{ background: brown }} />{s}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {enabled.languages && data.languages.length > 0 && (
              <section>
                <H>Languages</H>
                <div className="mt-2 space-y-1">
                  {data.languages.map((l, i) => (
                    <p key={i}><span className="font-bold" style={{ color: '#2B241D' }}>{l.name}</span>{l.level ? ` — ${l.level}` : ''}</p>
                  ))}
                </div>
              </section>
            )}

            {enabled.references && data.references.length > 0 && (
              <section>
                <H>References</H>
                <div className="mt-2 space-y-2">
                  {data.references.map((r, i) => (
                    <div key={i}>
                      <p className="font-bold" style={{ color: '#2B241D' }}>{r.name}</p>
                      <p className="text-[10px]">{r.role}</p>
                      <p className="text-[10px]" style={{ color: brown }}>{r.contact}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </aside>
        </div>
      </div>
      <Footer />
    </div>
  )
}

const RENDERERS = {
  classic: ClassicTemplate,
  elegant: ElegantTemplate,
  dark: DarkTemplate,
  terminal: TerminalTemplate,
  sticker: StickerTemplate,
  lime: LimeTemplate,
  darkmini: DarkMinimalTemplate,
  swiss: SwissTemplate,
  warm: WarmTemplate,
}

/**
 * A4 CV sheet.
 * - Height always snaps to an exact multiple of one A4 page (794 x 1123 px),
 *   so short content stretches to fill a full page and long content grows
 *   to exactly 2, 3, ... pages.
 * - `onPages` reports the current page count to the parent.
 * - `showPageBreaks` draws dashed lines in the preview where the PDF
 *   will split into pages.
 * - `innerRef` points at the sheet that gets exported to PDF.
 */
export const PAGE_W = 794
export const PAGE_H = 1123

export default function CVPreview({
  templateId,
  data,
  enabled,
  innerRef,
  onPages,
  showPageBreaks = false,
}) {
  const Renderer = RENDERERS[templateId] || ClassicTemplate
  const wrapRef = useRef(null)
  const [pages, setPages] = useState(1)

  // Measure the natural content height, then snap the sheet to whole pages.
  useLayoutEffect(() => {
    const w = wrapRef.current
    if (!w) return
    // 1) let the content take its natural height
    w.style.flex = 'none'
    w.style.height = 'auto'
    const natural = w.scrollHeight
    // 2) snap to whole A4 pages (small tolerance avoids a near-empty extra page)
    const p = Math.max(1, Math.ceil((natural - 8) / PAGE_H))
    // 3) stretch the content back to fill the snapped height
    w.style.flex = '1 1 auto'
    w.style.height = ''
    if (p !== pages) setPages(p)
    if (onPages) onPages(p)
  })

  return (
    <div
      ref={innerRef}
      className="relative overflow-hidden bg-white"
      style={{
        width: PAGE_W,
        height: pages * PAGE_H,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div ref={wrapRef} style={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <Renderer data={data} enabled={enabled} />
      </div>

      {/* dashed page-break guides (preview only, never in the PDF) */}
      {showPageBreaks &&
        pages > 1 &&
        Array.from({ length: pages - 1 }, (_, i) => (
          <div
            key={i}
            className="pointer-events-none absolute left-0 right-0"
            style={{ top: (i + 1) * PAGE_H }}
          >
            <div className="border-t-2 border-dashed border-red-400/70" />
            <span className="absolute right-2 -top-5 rounded bg-red-400/90 px-1.5 py-0.5 text-[9px] font-bold text-white">
              Page {i + 2} starts here
            </span>
          </div>
        ))}
    </div>
  )
}
