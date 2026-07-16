import { Link } from 'react-router-dom'

const reasons = [
  {
    title: 'Your first 7 seconds',
    text: 'Recruiters skim a CV in seconds before deciding to keep reading. A clean layout puts your name, role, and strongest points exactly where their eyes land first.',
  },
  {
    title: 'One page, one story',
    text: 'A good CV is not a list of everything you have done. It is a short argument for why you fit this job — every line should earn its place.',
  },
  {
    title: 'Beats the software filter',
    text: 'Many companies scan CVs with software before a human sees them. Clear section headings and real keywords help your CV pass the filter instead of getting lost.',
  },
  {
    title: 'Confidence in the interview',
    text: 'Writing your CV forces you to organise your own story. Walk into the interview already knowing your best examples, dates, and numbers.',
  },
]

const testimonials = [
  {
    name: 'Alamgir Khan',
    role: 'Marketing graduate, Karachi',
    quote: 'I had grades but no idea how to present them. The live preview showed me exactly what the recruiter would see — I got two interview calls in the first week.',
  },
  {
    name: 'Hamza Farooq',
    role: 'Junior developer, Lahore',
    quote: 'I turned off the sections I did not need and my projects finally had room to breathe. Downloaded the PDF and applied the same night.',
  },
  {
    name: 'Sana Iqbal',
    role: 'Intern, Islamabad',
    quote: 'Filling the form felt like answering simple questions, and the CV built itself on the side. Honestly easier than fighting with Word tables.',
  },
]

const steps = [
  { n: '1', t: 'Pick a template', d: 'Choose a look that fits your field — corporate, creative, or technical.' },
  { n: '2', t: 'Fill the form', d: 'Type your details in plain boxes and watch the CV update live.' },
  { n: '3', t: 'Download the PDF', d: 'One click, ready to send. Turn off any section you do not need.' },
]

export default function Landing() {
  return (
    <div>
      {/* Hero */}
      <section className="grain relative overflow-hidden">
        <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-leaf/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-amber/20 blur-3xl" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="fade-up">
            <p className="mb-4 inline-block rounded-full border border-leaf/30 bg-leaf/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-leafdark">
              Free CV builder for students
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              A CV that gets <span className="text-leaf">read</span>,
              <br /> not skipped.
            </h1>
            <p className="mt-5 max-w-md text-lg text-fog">
              Pick a template, answer a few simple questions, and watch your CV
              build itself live. Download a clean PDF in minutes — no design
              skills needed.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/templates" className="btn-primary">
                Start building — it&apos;s free <span aria-hidden>→</span>
              </Link>
              <a href="#why" className="btn-ghost">
                Why a CV matters
              </a>
            </div>
            <div className="mt-8 flex items-center gap-4 text-sm text-fog">
              <span className="flex -space-x-2">
                {['A', 'H', 'S', 'M'].map((c, i) => (
                  <span
                    key={c}
                    className="grid h-8 w-8 place-items-center rounded-full border-2 border-paper text-xs font-bold text-paper"
                    style={{ background: ['#0E7C66', '#1B2440', '#F2B33D', '#6B4A2E'][i] }}
                  >
                    {c}
                  </span>
                ))}
              </span>
              <span>
                <span className="font-semibold text-ink">2,000+ students</span> built their CV here
              </span>
            </div>
          </div>

          {/* Signature: stacked live paper sheet */}
          <div className="fade-up-delay floaty relative mx-auto w-full max-w-sm">
            <div className="absolute -left-4 top-6 h-full w-full rotate-[-4deg] rounded-xl bg-amber/60" />
            <div className="absolute -right-3 top-3 h-full w-full rotate-[2.5deg] rounded-xl bg-leaf/20" />
            <div className="relative rounded-xl bg-white p-6 shadow-sheet">
              <div className="flex items-center gap-3 border-b border-ink/10 pb-4">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-leaf font-display text-xl font-bold text-paper">A</div>
                <div>
                  <p className="font-display text-lg font-semibold leading-none">Alamgir Khan</p>
                  <p className="mt-1 text-xs text-fog">Junior Marketing Executive</p>
                </div>
              </div>
              <div className="mt-4 space-y-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-leafdark">Profile</p>
                  <div className="mt-1 h-2 w-11/12 rounded bg-ink/10" />
                  <div className="mt-1 h-2 w-4/5 rounded bg-ink/10" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-leafdark">Experience</p>
                  <div className="mt-1 h-2 w-full rounded bg-ink/10" />
                  <div className="mt-1 h-2 w-3/5 rounded bg-ink/10" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-leafdark">Skills</p>
                  <div className="mt-1 flex gap-1.5">
                    {['SEO', 'Canva', 'Ads'].map((s) => (
                      <span key={s} className="rounded-full bg-amber/30 px-2 py-0.5 text-[10px] font-semibold">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-5 border-t border-ink/10 pt-2 text-right text-[9px] italic text-fog">made by edu grow</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why a CV matters */}
      <section id="why" className="bg-ink py-16 text-paper md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber">The importance of a CV</p>
          <h2 className="mt-2 max-w-2xl font-display text-3xl font-semibold sm:text-4xl">
            Your CV speaks before you enter the room.
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-xl border border-paper/10 bg-paper/5 p-6 transition hover:border-amber/50">
                <h3 className="font-display text-xl font-semibold text-amber">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/80">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-display text-3xl font-semibold sm:text-4xl">Three steps, one PDF</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-leaf/40 hover:shadow-sheet">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-leaf font-display font-bold text-paper">{s.n}</span>
                <h3 className="mt-4 font-display text-lg font-semibold">{s.t}</h3>
                <p className="mt-1 text-sm text-fog">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="grain border-y border-ink/10 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-leafdark">Testimonials</p>
          <h2 className="mt-2 text-center font-display text-3xl font-semibold sm:text-4xl">Students who got the call</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="flex flex-col rounded-2xl border border-ink/5 bg-white p-6 shadow-sheet transition hover:-translate-y-1">
                <span className="text-sm tracking-widest text-amber" aria-label="5 star rating">★★★★★</span>
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink/80">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-ink/10 pt-4">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-leaf font-display font-bold text-paper">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-xs text-fog">{t.role}</p>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center md:py-20">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">Ready when you are.</h2>
        <p className="mx-auto mt-3 max-w-md text-fog">
          Your next application deserves better than a rushed Word file.
        </p>
        <Link to="/templates" className="btn-primary mt-8">
          Choose a template <span aria-hidden>→</span>
        </Link>
      </section>
    </div>
  )
}
