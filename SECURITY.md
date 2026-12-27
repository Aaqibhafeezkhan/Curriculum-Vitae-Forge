# Security Policy

## Project security model

Curriculum Vitae Forge is a browser-only application with no application backend or account service. The current implementation stores résumé section content, editor settings, and version history in the browser profile's `localStorage`.

This storage is not encrypted by the application. It is scoped to the browser origin, but other scripts executing in that origin and people with access to the same browser profile may be able to access it. Clearing browser site data may delete saved work. JSON and PDF exports are downloaded files and are outside the application's storage controls.

Do not treat this application as an encrypted vault or secure document-management system. Do not use it on shared devices or enter sensitive information that should not be stored in the current browser profile.

## Supported versions

The current `main` branch is the supported development version. The repository does not currently publish a versioned security-support schedule.

## Reporting a vulnerability

Please do not publish suspected vulnerabilities in public issues, pull requests, screenshots, or discussions.

Use GitHub's **Report a vulnerability** action on the repository's Security tab to submit a private report:
https://github.com/Aaqibhafeezkhan/Curriculum-Vitae-Forge/security/advisories/new

Include the affected file or feature, steps to reproduce, expected and observed behavior, and the browser/version where relevant. Use synthetic résumé data. Do not attach real CVs, contact details, exported JSON/PDF files, session data, or other personal information.

If GitHub's private reporting option is unavailable, contact the maintainer through the contact options on the [maintainer's GitHub profile](https://github.com/Aaqibhafeezkhan).

## In scope

- Unexpected access to or disclosure of browser-stored résumé content.
- Unsafe handling of imported JSON or user-provided content.
- Cross-site scripting or HTML injection in editing, preview, import, or export paths.
- Dependency or CDN loading behavior that materially affects application security.
- Unexpected transmission of résumé data outside the browser.

## Out of scope

- Browser extensions or malware that already have permission to read browser data.
- Compromised operating systems, browser profiles, or devices.
- Loss of browser-local data after users clear site data or remove the browser profile.
- Social engineering or phishing unrelated to the project.
