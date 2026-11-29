# Krithik S — Portfolio

Personal portfolio for Krithik S, a software engineer and final-year Information Technology student. It showcases selected projects, technical skills, experience, achievements, certificates, and contact links.

## Highlights

- Animated portfolio hero and scroll-based About text reveal
- Project gallery with live previews and project details
- Skills and technology showcase
- Timeline for education, training, internships, and achievements
- Certificate gallery and resume download
- Responsive layout with reduced-motion support

## Built with

- Next.js 14 and React 18
- TypeScript and Tailwind CSS
- Framer Motion for animations
- Lenis for smooth scrolling

## Getting started

Requires Node.js and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run Next.js ESLint checks |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

Run `npm run build` before `npm run start`.

## Project structure

- `src/app` — Next.js routes, layout, and global styles
- `src/components` — page sections and reusable UI components
- `src/lib` — portfolio content and data
- `public/assets` — project images, certificates, and resume

Update the data in `src/lib` when changing the projects, experience timeline, or certificate gallery. Place public images and documents under `public/assets` and reference them with paths beginning with `/assets/`.
