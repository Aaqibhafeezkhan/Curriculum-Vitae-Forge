# Curriculum Vitae Forge

A browser-based resume builder with drag-and-drop sections, real-time style controls, PDF export, and persistent auto-save.

**Live Demo:** https://curriculum-vitae-forge.vercel.app/

## Technology choices

| Technology | Choice | Rationale |
|---|---|---|
| Structure | HTML5 | Semantic markup with no application build step |
| Logic | Vanilla JavaScript (ES2022) | No framework or application dependency tree |
| Styling | Vanilla CSS with custom properties | Runtime theming and responsive layout |
| PDF export | html2pdf.js (CDN) | Client-side PDF generation |
| Fonts | Google Fonts (Inter, Outfit) | Optional remote typography |
| Persistence | localStorage | Browser-local resume, settings, and version data |

The application is deliberately framework-free. Open `index.html` in a modern browser; no application package installation or build step is required.

## Features

### Editing and document management

- 10 section types: Header, Summary, Experience, Education, Skills, Projects, Certifications, Languages, Volunteering, and Publications.
- Drag-and-drop section toolbox and section reordering.
- Inline content editing and per-section move, duplicate, and delete actions.
- Six templates: Minimal, Technical, Academic, Comprehensive, Creative, and Entry Level.
- Undo and redo with a 50-step history stack, including grouped inline text edits.
- JSON export and import.
- Version history with restore.
- Debounced auto-save with a visible save status and session restore using browser localStorage.

### Presentation and export

- Live controls for font family, font size, accent color, line height, and page margins.
- Browser print stylesheet and print action.
- PDF export through html2pdf.js.
- ATS-friendly plain-text export (`.txt` download) and copy to clipboard, generated from the current document without layout styling.
- Light and dark themes, responsive layout, progress indicator, and keyboard shortcuts.
- Local rule-based suggestions for common résumé content gaps. Suggestions are calculated in the browser; the app does not call an AI service.

## Usage

Open `index.html` in a modern browser.

For local HTTP testing, you can also run a static server from the repository root:

~~~sh
python -m http.server 8000
~~~

Then open http://localhost:8000.

The editor itself is client-side. The HTML loads html2pdf.js from cdnjs and Google Fonts from Google Fonts; PDF generation and remote fonts therefore require a network connection. If html2pdf.js is unavailable, Export PDF opens the browser print dialog so the resume can still be saved as PDF with the print stylesheet and its links. If those services are unavailable, the editor can still be used, with browser print available as an alternative export path.

### Keyboard shortcuts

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

## Privacy and browser storage

Resume section content, settings, and saved versions are stored in the current browser profile using `localStorage`. This storage is not encrypted by the application and is not synchronized to a server by the application. Anyone with access to the same browser profile and origin may be able to access the saved data. Clearing site data can remove it.

Use this tool only on a device and browser profile you control. Avoid entering information you would not want stored in that browser profile. JSON and PDF exports are files you download and manage yourself; check them before sharing.

## Project structure

~~~text
index.html   — Application shell and semantic markup
style.css    — Design system, responsive rules, and print styles
script.js    — Application logic, state management, and DOM interactions
tests/       — Node built-in tests for pure helper functions (no dependencies)
README.md    — Project documentation
LICENSE      — MIT license
CONTRIBUTING.md — Contributor setup and workflow
SECURITY.md  — Vulnerability reporting and data-handling notes
CODE_OF_CONDUCT.md — Community expectations
.github/     — GitHub issue and pull request templates
~~~

## Browser support

The project targets Chrome 90+, Firefox 88+, Safari 14+, and Edge 90+. It requires localStorage and CSS custom properties.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) for the manual verification checklist and contribution workflow. Please follow the [Code of Conduct](CODE_OF_CONDUCT.md). Report suspected vulnerabilities privately using the instructions in [SECURITY.md](SECURITY.md).

## License

Distributed under the [MIT License](LICENSE).
