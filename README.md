# Curriculum Vitae Forge

A modern, browser-based resume builder with a premium drag-and-drop interface, real-time style controls, PDF export, and persistent auto-save.

**Live Demo:** https://curriculum-vitae-forge.vercel.app/

---

## Technology Choices

| Technology | Choice | Rationale |
|---|---|---|
| Structure | HTML5 (semantic) | Zero build tooling, universal browser support, maximum portability |
| Logic | Vanilla JavaScript (ES2022) | No framework overhead; the DOM manipulation surface is small enough that a framework adds complexity with no benefit |
| Styling | Vanilla CSS with custom properties | Full design token system, runtime theming, zero dependencies |
| PDF Export | html2pdf.js (CDN) | Battle-tested, no server required, high-fidelity output |
| Fonts | Google Fonts (Inter, Outfit) | Premium typography without licensing cost |
| Persistence | localStorage | Instant, offline-first, no backend required for a client-only tool |

**Why no framework?** The original codebase was intentionally framework-free, the feature set does not require a virtual DOM, and the target audience benefits from a zero-install artifact they can open in any browser — including offline.

---

## Features

### Preserved from original
- Drag-and-drop section toolbox
- Inline contenteditable editing
- Per-section toolbar (move up, move down, duplicate, delete)
- Version history with restore
- Command palette (Ctrl+K)
- AI-powered text suggestions
- PDF export via html2pdf.js
- Light/dark theme toggle
- Resume completion progress indicator
- Toast notifications

### New in this version
- **10 section types** — Header, Summary, Experience, Education, Skills, Projects, Certifications, Languages, Volunteering, Publications
- **6 pre-built resume templates** — Minimal, Technical, Academic, Comprehensive, Creative, Entry Level
- **Undo / Redo** — 50-step history stack (Ctrl+Z / Ctrl+Y)
- **JSON Export / Import** — Full resume serialization and deserialization
- **Print support** — Clean print stylesheet via Ctrl+Shift+P or Print button
- **Style Panel** — Live controls for font family, font size (10–18px), accent color, line height, and page margin
- **Auto-save** — Debounced localStorage persistence as you type
- **Session restore** — Resume automatically reopens where you left off
- **Completeness ring** — SVG donut chart tracking key sections present
- **Word / character / section count** live bar
- **Reorder sections by drag** — Within the canvas, sections themselves are reorderable by drag
- **Template system** — One-click full resume scaffold
- **Accessible markup** — Full ARIA roles, labels, and keyboard navigation throughout
- **Responsive layout** — Works on tablets and mobile
- **Premium design** — Glassmorphism header, CSS variable theming, micro-animations, smooth transitions

---

## Usage

Open `index.html` in any modern browser. No build step, no server, no dependencies to install.

### Keyboard Shortcuts

| Keys | Action |
|---|---|
| Ctrl+K | Open command palette |
| Ctrl+Z | Undo |
| Ctrl+Y | Redo |
| Ctrl+S | Save version |
| Ctrl+D | Toggle theme |
| Ctrl+Shift+P | Print |
| Escape | Close any open panel |
| Enter / Space | Activate focused section chip |

---

## Project Structure

```
index.html   — Application shell and semantic markup
style.css    — Design system, custom properties, responsive rules, print styles
script.js    — All application logic, state management, and DOM interactions
README.md    — This file
CHANGELOG.md — Feature history
```

---

## Browser Support

Chrome 90+, Firefox 88+, Safari 14+, Edge 90+. Requires localStorage and CSS custom properties.
