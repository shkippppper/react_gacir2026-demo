# GACIR 2026 — Conference Website

Official conference website for **GACIR 2026** (Georgian Association of Cardiovascular and Interventional Radiology / სკირა), held in Tbilisi, Georgia.

This is a traditional, professional conference website with full routing, bilingual support, and a step-based registration flow. Built with React + Vite.

---

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, stats bar, highlights grid, CTA band |
| `/conference` | About the conference — description, topics, sticky info sidebar |
| `/agenda` | Programme — tabbed 3-day schedule |
| `/team` | Organizing committee — member cards with bio |
| `/attend` | Registration — ticket selection → form → confirmation |

---

## Features

- **Bilingual EN / KA** — language toggle in the header; all content switches between English and Georgian (სკირა branding in KA mode)
- **Step-based registration** — 3-step flow: choose ticket → fill details → confirmation summary
- **Client-side routing** — React Router v6, no page reloads
- **Sticky sidebar** — conference info card stays in view while scrolling the main content
- **Responsive layout** — fluid grid, mobile-friendly breakpoints

---

## Tech Stack

- React 18
- Vite
- React Router v6
- CSS custom properties (no CSS framework)
- Google Fonts: Playfair Display · DM Sans · Noto Sans Georgian

## Brand Colors

```
#c70138  — GACIR red (primary brand)
#9e0128  — dark red (hover / CTA band)
#fde8ee  — light red tint
#01162d  — deep navy (header, titles)
```

---

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
