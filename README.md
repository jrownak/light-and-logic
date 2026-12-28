# Light & Logic

**Computer Science, History & Discernment in an Age of AI**  
*An open-access interactive 16-week curriculum for grades 7–9 · Taught at ZION outSchool*

## Overview

Light & Logic blends the timeless foundations of computer science—binary representation, Boolean logic, information theory, algorithms, networks, and human-centered design—with the real human history of computing and gospel-centered discernment grounded in Elder Gerrit W. Gong's June 7, 2026 workshop (*Faith, Dignity, and Human Flourishing: Hearing God's Voice in an Age of Artificial Intelligence*).

- **Zero Student Logins:** Open-access static web app with no accounts, tracking, or backend dependencies.
- **Multi-Device & Offline Ready:** Touch-friendly on iPads, Chromebooks, Windows, macOS, and Raspberry Pi, with a readable Service Worker (`public/sw.js`) for offline use.
- **4 Modular CSS Themes:** *Atelier*, *Blueprint*, *Nocturne*, and *Meadow* powered purely by CSS Custom Properties (`src/styles/themes.css`) + an interactive **Theme Lab** for students.
- **Modular CFM 2027 Bonus Overlay:** Evergreen scriptural spine by default, with a toggleable/removable 2027 New Testament *Come, Follow Me* layer isolated in `src/data/cfm2027.ts`.

## Local Development

```bash
npm install
npm run dev
```

## Build & Test

```bash
npm test
npm run build
npm run preview
```

## Deploying

`vite.config.ts` uses `base: './'`, so the static `dist/` folder deploys cleanly to **GitHub Pages**, **Cloudflare Pages**, a custom subdomain (e.g., `cs.rownak.net`), or any local web server (including offline on a Raspberry Pi).

## Curriculum Documents

See [`docs/Light_and_Logic_Master_Blueprint.md`](./docs/Light_and_Logic_Master_Blueprint.md) and [`docs/AI_Transparency_Log_and_Rubric.md`](./docs/AI_Transparency_Log_and_Rubric.md).
