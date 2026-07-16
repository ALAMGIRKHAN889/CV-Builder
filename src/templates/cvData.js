export const SECTION_LIST = [
  { key: 'summary', label: 'Profile summary' },
  { key: 'experience', label: 'Work experience' },
  { key: 'education', label: 'Education' },
  { key: 'skills', label: 'Skills' },
  { key: 'languages', label: 'Languages' },
  { key: 'references', label: 'References' },
]

export const defaultCV = {
  name: 'Ayesha Ahmed',
  title: 'Junior Graphic Designer',
  email: 'ayesha.ahmed@example.com',
  phone: '0315XXXXXXX',
  location: 'Karachi, Pakistan',
  website: 'behance.net/ayesha',
  summary:
    'Design graduate with strong conceptual work, studio projects and part-time experience. Looking for a junior role to build technical and project experience.',
  experience: [
    {
      role: 'Design Intern',
      company: 'Pixel Studio',
      start: 'Jun 2024',
      end: 'Dec 2024',
      details: 'Created social media posts and brand assets. Supported senior designers on two client rebrands.',
    },
    {
      role: 'Freelance Designer',
      company: 'Self-employed',
      start: '2023',
      end: '2024',
      details: 'Designed logos and flyers for small local businesses, managing briefs and revisions directly with clients.',
    },
  ],
  education: [
    {
      degree: 'BS Design (Honours)',
      school: 'University of Karachi',
      start: '2021',
      end: '2025',
    },
    {
      degree: 'Intermediate (Pre-Engineering)',
      school: 'Govt. College Karachi',
      start: '2019',
      end: '2021',
    },
  ],
  skills: 'Adobe Photoshop, Illustrator, Figma, Branding, Social Media Design, Typography',
  languages: [
    { name: 'Urdu', level: 'Native' },
    { name: 'English', level: 'Fluent' },
  ],
  references: [
    {
      name: 'Dr. Anna Lewis',
      role: 'Course Leader, Design Dept.',
      contact: 'anna.lewis@example.com',
    },
  ],
}

export const defaultEnabled = {
  summary: true,
  experience: true,
  education: true,
  skills: true,
  languages: true,
  references: true,
}

export const emptyExperience = { role: '', company: '', start: '', end: '', details: '' }
export const emptyEducation = { degree: '', school: '', start: '', end: '' }
export const emptyLanguage = { name: '', level: '' }
export const emptyReference = { name: '', role: '', contact: '' }

export const splitSkills = (s) =>
  (s || '')
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean)
