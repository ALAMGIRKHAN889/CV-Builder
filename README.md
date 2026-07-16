# Edu Grow — CV Builder

A Vite + React (JSX) + Tailwind CSS website for building CVs.

## Pages

| Route | What it does |
|---|---|
| `/` | Landing page — hero, "importance of a CV" section, how it works, testimonials |
| `/templates` | 4 live-rendered CV templates to choose from |
| `/builder/:templateId` | Two panels: form on the left, **live A4 preview** on the right |
| `/contact` | Contact form that opens WhatsApp (0315 4572266) with the message pre-filled |

## Features

- **4 templates**: Classic Blue, Elegant Serif, Midnight Glass (dark), Terminal (dev style)
- **Live preview** updates on every keystroke, scaled to fit the screen (A4 ratio)
- **Toggle sections** on/off (summary, experience, education, skills, languages, references). Turned-off sections disappear from the CV and the remaining sections take up the space.
- **Add / remove entries** in experience, education, languages, references
- **Switch template anytime** without losing your data
- **Download PDF** (html2canvas + jsPDF) — every CV carries a small "made by edu grow" credit at the bottom
- Contact page sends the message to WhatsApp: `https://wa.me/923154572266`

## Run it

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
```

## Where to edit things

- Templates (CV designs): `src/components/CVPreview.jsx`
- Template list / names: `src/templates/registry.jsx`
- Default sample data & sections: `src/templates/cvData.js`
- WhatsApp number: `src/pages/Contact.jsx` (`WHATSAPP_NUMBER`)
- Colors & fonts: `tailwind.config.js` and `index.html` (Google Fonts)
