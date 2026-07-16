import { Routes, Route, Link, NavLink, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Landing from './pages/Landing.jsx'
import Templates from './pages/Templates.jsx'
import Builder from './pages/Builder.jsx'
import Contact from './pages/Contact.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

const navLink = ({ isActive }) =>
  `px-3 py-1.5 rounded-full text-sm font-medium transition ${
    isActive ? 'bg-ink text-paper' : 'text-ink/70 hover:text-ink hover:bg-ink/5'
  }`

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-leaf font-display text-lg font-bold text-paper">E</span>
            <span className="font-display text-lg font-semibold">Edu Grow</span>
          </Link>
          <nav className="flex items-center gap-1">
            <NavLink to="/" className={navLink} end>Home</NavLink>
            <NavLink to="/templates" className={navLink}>Templates</NavLink>
            <NavLink to="/contact" className={navLink}>Contact</NavLink>
            <Link
              to="/templates"
              className="ml-2 hidden rounded-full bg-gradient-to-r from-leaf to-leafdark px-4 py-1.5 text-sm font-semibold text-paper shadow-md shadow-leaf/25 transition hover:-translate-y-0.5 hover:shadow-lg sm:block"
            >
              Build my CV
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/builder/:templateId" element={<Builder />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="border-t border-ink/10 bg-ink text-paper/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm sm:flex-row">
          <p className="font-display">Edu Grow Digital — made by <a href="https://www.edugrowdigital.com" target="_blank" rel="noreferrer" className="hover:text-paper">www.edugrowdigital.com</a></p>
          <div className="flex gap-4">
            <Link to="/templates" className="hover:text-paper">Templates</Link>
            <Link to="/contact" className="hover:text-paper">Contact</Link>
            <a href="https://wa.me/0315XXXXXXX" target="_blank" rel="noreferrer" className="hover:text-paper">WhatsApp</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
