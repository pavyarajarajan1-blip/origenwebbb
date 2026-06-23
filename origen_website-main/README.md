# ORIGEN Website

Modern multi-page website for **ORIGEN** — building technology that changes lives.

## Pages

- **Home** — Hero, about preview, services, impact stats, partnerships, team, testimonials, CTA
- **About** — Story, vision, mission, why ORIGEN, future goals
- **Team** — Founder spotlight, core team, departments
- **Services** — Service categories + project showcase
- **Impact** — Statistics, stories, timeline, future goals
- **Careers & Contact** — Opportunities, contact form, WhatsApp

## Tech Stack

- React 19 + Vite
- React Router
- Tailwind CSS v4
- Framer Motion
- Lucide React icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Customize

- **Team (founder & members):** `src/data/team.js` — add names, roles, quotes; put photos in `public/team/`
- **Everything else:** `src/data/content.js` — services, stats, contact, testimonials

### Adding a team member

1. Save a photo as `public/team/jane.jpg`
2. In `src/data/team.js`, fill `founder` or add an object to `coreTeam`:

```js
{
  name: 'Jane Doe',
  role: 'Founder & CEO',
  image: '/team/jane.jpg',
  quote: 'Your quote here',
  skills: ['Leadership', 'Strategy'],
  social: { linkedin: 'https://linkedin.com/in/...', github: '' },
}
```

Only people with a **name** appear on the site. Empty fields are hidden.
