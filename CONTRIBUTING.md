# Contributing to Curriculum Vitae Forge

Thanks for helping improve Curriculum Vitae Forge. The application is a static HTML, CSS, and JavaScript project. Keep contributions focused and preserve its zero-build-step approach unless an issue explicitly proposes and justifies a change to that design.

## Before you start

- Read the [README](README.md), [security policy](SECURITY.md), and [Code of Conduct](CODE_OF_CONDUCT.md).
- Search existing issues and pull requests before creating a new issue.
- For substantial changes, discuss the approach in an issue first. One issue should map to one focused pull request.
- Use synthetic résumé data in bug reports, screenshots, fixtures, and pull requests. Do not attach real CVs, personal contact information, or exported résumé files.

## Project structure

- `index.html` contains the application shell and markup.
- `style.css` contains the design system, responsive layout, and print styles.
- `script.js` contains editing, state, persistence, template, import/export, and rendering behavior.
- `tests/` contains dependency-free Node built-in tests for pure helper functions.

There is no package manifest, framework, or application build step in the current repository. Do not add npm commands. Pure helpers can be tested with `node --test tests/`; behavior that needs a browser still requires manual checks.

## Run locally

The simplest option is to open `index.html` in a modern browser.

For local HTTP testing, run a static server from the repository root:

~~~sh
python -m http.server 8000
~~~

Then open http://localhost:8000. Python is only needed for this optional static server; it is not an application dependency.

The HTML loads html2pdf.js and Google Fonts from external CDNs. PDF export and remote fonts require network access. When testing without a network connection, verify the editor separately and use browser print where appropriate.

## Manual verification

There is no automated browser test command. Pure helper tests run with `node --test tests/`. For changes that affect browser behavior, perform and record the applicable checks:

- [ ] Open the app and confirm the editor loads without console errors.
- [ ] Add, edit, move, duplicate, reorder, and delete sections.
- [ ] Exercise undo and redo after editing and structural changes.
- [ ] Apply each affected resume template and verify section content is preserved as expected.
- [ ] Reload the page and verify auto-saved content, settings, and version history restore.
- [ ] Export JSON, then import the exported file and confirm the resume content and settings.
- [ ] Export plain text and use Copy Plain Text, then check headings, bullets, links, Unicode, and that placeholders and empty sections are omitted.
- [ ] Export PDF with network access and inspect page breaks, text, links, and clipping.
- [ ] Use browser print and check the print layout.
- [ ] Test the affected flow at desktop and narrow/mobile viewport sizes.
- [ ] Check keyboard operation and visible focus when changing interactive controls.

Use synthetic data for all manual checks. Do not mark a check complete unless it was performed.

## Contribution guidelines

- Keep each change small and limited to its linked issue.
- Add or update focused manual verification steps when behavior changes.
- Preserve user data during editing, undo/redo, import, and export operations.
- Escape or safely render user-provided content. Review import and DOM-rendering changes for injection risks.
- Keep accessibility semantics and keyboard operation intact.
- Avoid new runtime dependencies unless they solve a demonstrated problem and their privacy/security impact is documented.
- Do not add GitHub Actions. Deployment remains manual.
- Update README documentation when supported behavior, dependencies, or data handling changes.
- Use clear Conventional Commit messages, such as `fix: preserve section order after import` or `docs: clarify browser storage behavior`.

## Developer Certificate of Origin

Every commit in a contribution must include a DCO sign-off. Use:

~~~sh
git commit -s -m "fix: describe the change"
~~~

The resulting commit message must contain a `Signed-off-by` trailer matching the commit author's name and email. Do not sign off on behalf of another contributor.

## Pull requests

- Target `main`.
- Link the issue with `Closes #<issue-number>` when the pull request completes it.
- Keep one issue per pull request and one clean, DCO-signed commit.
- Explain the user-visible behavior changed.
- List the manual checks actually performed, including browser and viewport where relevant.
- Call out changes to personal-data handling, browser storage, imported content, external resources, or PDF output.
- Do not claim automated tests, builds, or checks passed unless they exist and were run.

Maintainers review contributions for behavior, privacy, accessibility, browser compatibility, and consistency with the project's static client-side design.
