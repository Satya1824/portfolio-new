# Satya Prakash, portfolio

One scroll is one day: the sun drives the story, the projects sundial and the contact page.

- `npm run dev` starts the site at http://localhost:3000
- `npm run build` checks and builds it

## Changing the content

- `data/site.ts`: name, intro, email, links and the story chapters
- `data/projects.ts`: projects. Set `sample: false` to remove the "Sample project" tag. Add `caseStudy` to give a project its own page.

The email, links and every project are placeholders.

## How it works

`components/Day.tsx` pins one screen and drives it with a single GSAP timeline. Visitors who prefer reduced motion get a plain stacked page instead.
