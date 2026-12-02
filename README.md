# Bryl Lim Portfolio

A responsive portfolio built with React, Vite, TypeScript, Tailwind CSS, and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
├── App.tsx                     # Shared layout, sidebar, social links, page routing
├── main.tsx                    # React entry point
├── index.css                   # Global styles and responsive layout
├── components/
│   ├── SectionHeading.tsx       # Reusable section heading
│   └── sections/
│       ├── HobbiesSection.tsx   # Homepage: 01 Hobbies
│       ├── ProjectsSection.tsx  # Homepage: 02 Projects
│       └── ExperienceSection.tsx# Homepage: 03 Experience
└── pages/
    ├── HomePage.tsx             # Hero and homepage composition
    ├── GearPage.tsx             # Gear page
    ├── ResourcesPage.tsx         # Resources page
    └── TechStackPage.tsx         # Tech stack page
```

The sidebar contains only Gear, Resources, and Tech Stack. The three numbered sections remain on the homepage. Hash-based navigation is used so the page links work on static hosting such as GitHub Pages.

Update the sample social URLs, email address, portfolio content, gear details, and resources with your own information.
