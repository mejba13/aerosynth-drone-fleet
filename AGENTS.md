# Repository Guidelines

## Project Structure & Module Organization
This repository is a browser-loaded React demo with no bundler. `AEROSYNTH.html` is the entrypoint and contains the page shell, CSS, tweak-panel wiring, and CDN script tags. `components.jsx` holds shared UI pieces such as `Nav`, `Ticker`, icons, and utility components. `sections.jsx` contains the major landing-page sections like `Hero`, `Features`, and `MissionControl`. `app.jsx` composes the page and mounts React into `#root`.

## Build, Test, and Development Commands
There is no local build pipeline in this snapshot. Use a static server from the repository root:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/AEROSYNTH.html`. This avoids browser issues with `text/babel` script loading from `file://`. For a quick grep across the small codebase, use `rg "Hero|MissionControl|__TWEAKS__"`.

## Coding Style & Naming Conventions
Use 2-space indentation and keep the current semicolon-heavy style. Name React components in `PascalCase`, hooks/state values in `camelCase`, and DOM/CSS tweak keys in lower camel case, matching `window.__TWEAKS__` keys such as `heroVariant` and `tickerSpeed`. Keep section-specific markup in `sections.jsx`, reusable pieces in `components.jsx`, and global CSS in `AEROSYNTH.html`. Prefer small, explicit props over implicit global behavior.

## Testing Guidelines
No automated test framework is configured here. Validate changes manually in the browser at desktop and mobile widths, and verify:
- the page mounts without console errors
- nav links, tweak controls, and reveal animations still work
- visual changes preserve the AEROSYNTH HUD aesthetic

If you add logic-heavy behavior, include a short manual test checklist in the PR.

## Commit & Pull Request Guidelines
Git history is not available in this workspace snapshot, so follow a clear imperative format such as `feat: refine hero radar variant` or `fix: stabilize ticker animation`. Keep commits focused on one concern. PRs should include a short summary, before/after screenshots or a screen recording for UI changes, manual test notes, and links to any related issue.

## Configuration Notes
Treat CDN versions in `AEROSYNTH.html` as part of the runtime surface. Update React, ReactDOM, or Babel URLs deliberately and retest the full page after any version bump.
