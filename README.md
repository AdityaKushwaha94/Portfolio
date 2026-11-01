# Aditya Kushwaha · Portfolio

Personal site for Aditya Kushwaha, backend engineer. Live at [portfolio-zeta-two-lyaszzc3ea.vercel.app](https://portfolio-zeta-two-lyaszzc3ea.vercel.app).

Built with React, Vite and Tailwind CSS, and deployed on Vercel from `main`. It follows the system light or dark theme.

## Editing content

All copy lives in [`frontend/src/data.js`](frontend/src/data.js): profile, stats, experience, projects, skills, education and achievements. Change it there; the components only handle layout.

Assets live in `frontend/public`:

| File | Purpose |
| --- | --- |
| `resume.pdf` | The resume linked from the header and hero. Replace it to update the download. |
| `profile.jpg` | Portrait in the hero, and the Open Graph image. |
| `favicon.svg`, `icons/` | Favicon and PWA icons. |
| `sw.js` | Service worker. Bump `CACHE_NAME` whenever `resume.pdf` or `profile.jpg` changes, so returning visitors get the new file. |

## Local development

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in frontend/dist
```

## Backend

`backend/` holds the Express and MongoDB contact API used by the previous version of the site. The current site links to email and LinkedIn directly and does not call it.
