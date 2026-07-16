import { useState } from 'react'

// Display number: 03154572266 — WhatsApp links need international format (92 + number without the leading 0)
const WHATSAPP_DISPLAY = '0315 4572266'
const WHATSAPP_LINK_NUMBER = '923154572266'

export default function Contact() {
  const [name, setName] = useState('')
  const [topic, setTopic] = useState('Question about templates')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const sendToWhatsApp = (e) => {
    e.preventDefault()
    const text = `Hello Edu Grow!%0A%0AName: ${encodeURIComponent(name || '—')}%0ATopic: ${encodeURIComponent(topic)}%0A%0A${encodeURIComponent(message)}`
    window.open(`https://wa.me/${WHATSAPP_LINK_NUMBER}?text=${text}`, '_blank', 'noopener')
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <div className="grain relative overflow-hidden">
      {/* decorative blobs */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-leaf/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-amber/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-5xl gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
        <div className="fade-up">
          <p className="inline-block rounded-full border border-leaf/30 bg-leaf/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-leafdark">
            Contact us
          </p>
          <h1 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">
            Stuck on your CV?
            <br />
            <span className="text-leaf">Message us on WhatsApp.</span>
          </h1>
          <p className="mt-4 max-w-sm text-fog">
            Fill the form and press send — it opens WhatsApp with your message
            ready. We usually reply within a few hours.
          </p>

          {/* WhatsApp card */}
          <a
            href={`https://wa.me/${WHATSAPP_LINK_NUMBER}`}
            target="_blank"
            rel="noreferrer"
            className="mt-8 flex items-center gap-4 rounded-2xl border border-[#25D366]/30 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-sheet"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#25D366] text-xl text-white">✆</span>
            <span>
              <span className="block text-xs font-semibold uppercase tracking-wide text-fog">WhatsApp us directly</span>
              <span className="block font-display text-xl font-semibold">{WHATSAPP_DISPLAY}</span>
            </span>
            <span className="ml-auto text-fog transition group-hover:translate-x-1">→</span>
          </a>

          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            {[
              ['9', 'templates'],
              ['100%', 'free'],
              ['PDF', 'in one click'],
            ].map(([n, l]) => (
              <div key={l} className="rounded-xl border border-ink/10 bg-white p-3">
                <p className="font-display text-xl font-bold text-leafdark">{n}</p>
                <p className="text-xs text-fog">{l}</p>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={sendToWhatsApp} className="fade-up-delay rounded-2xl border border-ink/10 bg-white p-6 shadow-sheet sm:p-8">
          <h2 className="font-display text-lg font-semibold">Send us a message</h2>
          <p className="mt-1 text-xs text-fog">Goes straight to our WhatsApp — no email needed.</p>

          <label className="mt-5 block">
            <span className="label-cell">Your name</span>
            <input
              className="input-cell mt-1"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ayesha Ahmed"
            />
          </label>

          <label className="mt-4 block">
            <span className="label-cell">Topic</span>
            <select
              className="input-cell mt-1"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              <option>Question about templates</option>
              <option>Problem downloading my PDF</option>
              <option>Suggest a new feature</option>
              <option>Something else</option>
            </select>
          </label>

          <label className="mt-4 block">
            <span className="label-cell">Message</span>
            <textarea
              rows={5}
              required
              className="input-cell mt-1 resize-y"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message…"
            />
          </label>

          <button
            type="submit"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 font-semibold text-white shadow-lg shadow-[#25D366]/25 transition hover:-translate-y-0.5 hover:brightness-95"
          >
            {sent ? 'Opening WhatsApp…' : 'Send on WhatsApp →'}
          </button>
          <p className="mt-3 text-center text-xs text-fog">
            Opens WhatsApp with your message pre-filled — nothing is sent until you press send there.
          </p>
        </form>
      </div>
    </div>
  )
}
