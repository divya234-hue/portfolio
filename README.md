# Divya Bharti · Portfolio

Personal portfolio of **Divya Bharti**, aspiring AI Engineer (B.Tech AI & Data Science, Poornima University).

🚀 **Live:** https://portfolio-u7qw.vercel.app/

Built with **React 19 · TypeScript · Vite · Tailwind CSS v4 · Framer Motion · Lucide**.

## Quick start

```powershell
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
```

Requires Node.js 20+.

## Before you publish: two things to fill in

1. **LinkedIn**: open `src/data/profile.ts` and set `linkedin: 'https://www.linkedin.com/in/your-handle/'`.
   While it's empty, every LinkedIn button is hidden, so nothing is broken.
2. **Contact form (optional)**: create a free form at [formspree.io](https://formspree.io), copy `.env.example` to `.env`
   and set `VITE_FORMSPREE_ID`. Without it, the form opens the visitor's email app with the message pre-filled.

To add a live demo to a project, set its `demo` URL in `src/data/projects.ts`; a **Live Demo** button appears automatically.

## Editing content

All content lives in `src/data/`:

| File | What it holds |
|---|---|
| `profile.ts` | Name, links, email, resume path, nav items |
| `projects.ts` | Featured projects (problem, solution, highlights, stack, links) and smaller projects |
| `skills.ts` | Skill categories |

The resume download is `public/resume/Divya_Bharti_Resume.pdf`. Replace the file (same name) to update it.

## Project structure

```
src/
  components/
    hero/       HeroVisual (animated inference console)
    layout/     Navbar, Footer
    ui/         Button, Section, Reveal, Tag, BrandIcons, BackToTop, Preloader
  data/         profile, projects, skills
  hooks/        useTheme, useActiveSection, useGitHub, useSpotlight
  sections/     Hero, About, Skills, Projects, OpenSource, Education, Achievements, Contact
public/
  resume/       downloadable resume
  projects/     optimized project screenshots (WebP)
  og-image.jpg  social preview image
```

## GitHub data

The **GitHub & Open Source** section reads live from the public GitHub API (profile, repositories,
merged pull requests to other people's projects). Responses are cached for 30 minutes per visitor.
If the API is rate-limited or unreachable, the section shows links instead of numbers; it never shows estimates.
The contribution calendar image comes from `ghchart.rshah.org` and hides itself if that service is down.

## Deploy

**Vercel** (recommended): import the GitHub repo at vercel.com/new. Framework preset: Vite. No other settings needed.
Add `VITE_FORMSPREE_ID` under Environment Variables if you use Formspree.

**Netlify**: build command `npm run build`, publish directory `dist`.

**GitHub Pages**: push to `main`, then in the repo go to *Settings → Pages → Source: GitHub Actions*.
The included workflow (`.github/workflows/deploy-pages.yml`) builds with the correct sub-path automatically.

After deploying, update the `og:image` and add `og:url` in `index.html` to your full domain so link previews work on LinkedIn and X.

## Accessibility & performance

- Semantic landmarks, skip link, labelled controls, visible focus rings, `aria-current` on the active nav item
- Respects `prefers-reduced-motion` (animations and the intro loader are disabled)
- Dark/light theme saved per visitor, applied before first paint (no flash)
- Images are WebP and lazy-loaded; Framer Motion is split into its own cached chunk
