# EDU-X — Programming Courses Website

A complete, responsive marketing and course-catalog website for **EDU-X**, a fictional programming school. It is built as plain, hand-written HTML, CSS, and JavaScript — no frameworks, no build step, no CDN, and no backend. Double-click `index.html` and the whole site works from your hard drive.

**Live site (GitHub Pages):** https://mohamedmazlom833-sketch.github.io/edu-x-website/

---

## Quick start

- **Open directly:** double-click `index.html` (or right-click → Open with → your browser).
- **Optional local server** (any static server works):

  ```powershell
  python -m http.server 8000
  # then visit http://localhost:8000
  ```

Everything is relative-path based, so the site runs equally well from `file://`, a local server, or any static host (GitHub Pages, Netlify, Cloudflare Pages, etc.).

---

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Home page: hero, stats, featured tracks, why EDU-X, how it works, mentor highlight, placement-exam banner, student stories, final call to action. |
| `courses.html` | Full catalog of all eight courses with live search, category chips, level filter, sorting, result count, empty state, and a **My Learning** section for enrolled courses. Supports deep links such as `courses.html?category=data-ai&level=Beginner&q=python`. |
| `course.html?course=<slug>` | Dynamic course detail page: hero, facts, skills, 4-module curriculum accordion, projects, mentor, course FAQs, related courses, enrol card, and a sticky mobile enroll bar. Unknown slugs show a friendly “course not found” view. |
| `placement-exam.html` | Free 5-question placement exam with code snippets, progress bar, one-question-at-a-time flow, scoring, a level result (Beginner / Intermediate / Advanced), recommended courses, and an answer-review accordion. |
| `about.html` | Mission, teaching approach, values, stats, and mentor team. |
| `contact.html` | Contact options, validated message form that prepares a ready-to-send email draft, and an FAQ accordion. |

Course detail slugs: `python`, `javascript`, `web-development`, `cpp`, `java`, `mobile-apps`, `game-development`, `ai`.

---

## Courses included

| Slug | Course | Category | Level |
| --- | --- | --- | --- |
| `python` | Python Programming & Automation | Data & AI | Beginner |
| `javascript` | Modern JavaScript & Async Patterns | Web & Mobile | Beginner |
| `web-development` | Full-Stack Web Development | Web & Mobile | Intermediate |
| `cpp` | C++ Systems & Performance Engineering | Systems & Games | Intermediate |
| `java` | Java & Enterprise Microservices | Systems & Games | Intermediate |
| `mobile-apps` | Cross-Platform Mobile Development | Web & Mobile | Intermediate |
| `game-development` | Game Development with Unity & C# | Systems & Games | Advanced |
| `ai` | AI Engineering & Neural Networks | Data & AI | Advanced |

Each course has its own page with durations, tuition, skills, four modules (12 modules total), three portfolio projects, mentor bio, and FAQs. All content lives in `assets/js/data.js`.

---

## Features

- **Responsive layout** across phone (320 px+), tablet, and desktop with a hamburger mobile menu, mobile enroll bar on course pages, and fluid grids.
- **Accounts & enrollment (demo mode):** sign up, log in, log out, open an account menu, and enroll in courses. Enrolling while logged out opens the sign-up modal and finishes enrollment automatically after account creation.
- **Placement exam:** five multiple-choice questions. Score 0–1 → **Beginner** (recommends Python, plus JavaScript); 2–3 → **Intermediate** (recommends Web Development, plus Mobile Apps, C++, Java); 4–5 → **Advanced** (recommends AI, plus Game Development). Previous/Next navigation remembers earlier answers, and the exam can be retaken.
- **Catalog tools:** instant search, category filter chips, level filter, sort by most popular / shortest / highest rated / title A–Z, clear-filters, and a clear empty state.
- **Contact form:** inline validation with error messages, a success panel, and a `mailto:` draft link pre-filled with the visitor’s message.
- **Accessibility:** skip link, semantic landmarks, one `h1` per page, labelled form controls and buttons, `aria-expanded` / `aria-controls` on accordions and menus, focus trap and Escape/outside-click dismissal in the auth modal, visible focus styles, and reduced-motion support. Animations respect `prefers-reduced-motion`.
- **Design system:** navy `#08163F`, blue `#087EB8`, cyan `#38C5E5`, teal `#119DB1`, off-white `#F7F8FA`; **Plus Jakarta Sans** for every text role (headings, body, labels, and code); rounded cards and blue/cyan accents. The original color/type reference is in `edu_x_design_system.md` (the typeface has since been switched to Plus Jakarta Sans).

---

## Demo-mode notes (important)

This is a **static front-end showcase**. There is no server, database, or payment provider.

- **Accounts and enrollments are stored only in the browser’s `localStorage`** under `edux.user.v1`, `edux.profile.v1.<email>`, and `edux.enrollments.v1.<email>`. They never leave the device. Clearing site data resets everything.
- **Passwords are validated in the browser only** (minimum length check) and are never stored or transmitted.
- If storage is blocked (for example in some private-browsing modes), the site falls back to in-memory storage for that tab.
- The **auth modal shows a “Demo mode” notice**; do not enter real passwords.
- **Contact messages are not sent by the site.** After validation, the form builds an email draft for `admissions@edu-x.academy` in your default mail app; you still need to send it yourself.
- Placement-exam results are calculated on the page and are not saved between visits.
- Because state is per-origin, enrollments made under `file://` are shared across the pages of this folder in the same browser, but opening the site under a different origin (e.g. `http://localhost:8000`) starts with fresh demo data.

---

## Project structure

```
EDU-X/
├── index.html                  Home
├── courses.html                Catalog + My Learning
├── course.html                 Dynamic course detail shell
├── placement-exam.html         Placement exam
├── about.html                  About
├── contact.html                Contact + FAQs
├── README.md
├── edu_x_design_system.md      Original design system reference
├── assets/
│   ├── css/
│   │   ├── styles.css          All site styles, responsive rules, motion, print
│   │   └── fonts.css           @font-face declarations for self-hosted fonts
│   ├── fonts/                  Plus Jakarta Sans variable woff2 (Latin + Latin-ext, normal + italic)
│   ├── img/
│   │   ├── logo.png            Full EDU-X logo (header/footer/favicon sources)
│   │   ├── logo-mark.png       Square logo mark for cards and auth panel
│   │   └── favicon.png         Browser tab icon
│   └── js/
│       ├── data.js             Courses, categories, icons, exam questions & results
│       ├── app.js              Header/footer, auth modal, demo storage, toasts, accordions
│       ├── home.js             Home page interactions
│       ├── courses.js          Search, filters, sort, My Learning
│       ├── course.js           Course detail rendering (course.html?course=slug)
│       ├── exam.js             Placement exam flow and results
│       └── contact.js          Contact form validation and mailto draft
├── legacy/                     Earlier exported design mockups (not linked from the site)
├── image_c60ef8.png            Original supplied logo file
└── WhatsApp Image ... .jpeg    Original supplied logo (WhatsApp copy)
```

Scripts are plain classic scripts loaded in order: `data.js` → `app.js` → page script, all with `defer`. No bundler or modules required, so the pages work directly from `file://`.

---

## Customizing

- **Courses, exam questions, results, categories:** edit `assets/js/data.js` (search for `COURSES`, `EXAM_QUESTIONS`, `LEVEL_RESULTS`, `CATEGORIES`). Course pages and cards regenerate from this data.
- **Colors, typography, spacing:** CSS custom properties are defined at the top of `assets/css/styles.css`.
- **Logo:** replace `assets/img/logo.png`, `logo-mark.png`, and `favicon.png` (the originals are `image_c60ef8.png` and the WhatsApp JPEG).
- **Adding a course:** add an entry with a unique `id` to `COURSES` in `data.js`; the catalog, home page, related courses, and `course.html?course=<id>` pick it up automatically.
- **Going live with real accounts/enrollments/contact:** the demo layer is isolated in `assets/js/app.js` (`storage` helpers around line 49 and the auth modal around line 384) and in `assets/js/contact.js`; swap those for calls to your backend. Add real payment processing on the enroll action if you want to charge tuition.

---

## Browser support

Tested in current Chromium-based browsers at desktop, tablet, and mobile widths. Uses modern CSS (custom properties, grid, `clamp()`) and ES5-compatible JavaScript syntax. The self-hosted fonts are the Latin subset; the layout falls back to system fonts if the files are missing.

## Legacy mockups

`legacy/` holds the earlier single-page exported mockups (`edu_x_desktop.html`, `edu_x_mobile.html`, `course_detail_*.html`, `placement_exam_*.html`). They are kept for reference only and are not part of the live site.
