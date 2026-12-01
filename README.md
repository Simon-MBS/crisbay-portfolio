# Crisbay Limited — Project Showcase

A responsive React + Vite portfolio starter focused on Crisbay Limited's published service areas: access control, surveillance, electrical/electronic solutions, structured cabling and networking, HVAC, and time & attendance systems.

## Features
- Responsive landing page and project grid
- Live text search and category filtering
- Add-project modal with validation
- Project detail modal
- Browser `localStorage` persistence (new entries remain after refresh in the same browser)
- Component-based structure and centralised starter data

## Run locally
Requires Node.js 18+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. For a production build:

```bash
npm run build
npm run preview
```

## Project structure
```text
crisbay-portfolio/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── data/
    │   └── projects.js
    └── components/
        ├── Header.jsx
        ├── Hero.jsx
        ├── ProjectCard.jsx
        ├── ProjectForm.jsx
        └── ProjectModal.jsx
```

## Component tree and state
```text
App
├── Header
├── Hero
├── About / intro strip
├── Work section
│   ├── Search input       ← query state
│   ├── Category filters   ← category state
│   ├── ProjectCard[]      ← projects passed as props
│   └── ProjectForm        ← onAdd callback; open/close state in App
├── ProjectModal          ← selected project passed as prop
└── Footer
```

`App` owns the shared `projects`, `query`, `category`, `showForm`, and `selected` state because multiple child components depend on them. `ProjectForm` owns only its temporary input values and validation message. The project list is persisted to localStorage.

## Important content note
The starter cards are explicitly **service showcases**, derived from Crisbay's publicly presented service categories. They are not represented as confirmed completed client installations. Replace the starter entries in `src/data/projects.js` with approved case studies, genuine project photos, locations, delivery dates and outcomes before publishing.

The form saves entries to the current browser only. This is suitable for a front-end prototype/demo, not multi-user production content management. For a live shared portfolio, connect an authenticated backend/CMS (for example Supabase, Firebase or a custom API), store images in managed object storage, and add admin authentication.

## Contact details used in the page
- Website: https://www.crisbay.com/
- Email: sales@crisbaylimited.com
- Phone: +254 717 310298
- Location: Phileo Arcade, Ruiru, Kenya

Confirm contact details before production deployment.
