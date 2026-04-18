# Autonomous Drone Fleet

`Autonomous Drone Fleet` is a browser-loaded React landing page demo for **AEROSYNTH**, a futuristic autonomous drone fleet operations platform. The project delivers a high-contrast HUD-style interface with animated telemetry, tactical mission control visuals, deployment tiers, and configurable visual tweaks, all without a bundler.

## Project Overview

This repository is structured as a lightweight front-end prototype:

- `AEROSYNTH.html` is the main entry point and contains the page shell, CSS, CDN dependencies, tweak configuration, and browser runtime wiring.
- `app.jsx` mounts the full React app into `#root`.
- `components.jsx` contains shared UI building blocks such as the navigation, ticker, icons, counters, and hero backdrops.
- `sections.jsx` contains the large landing-page sections including Hero, Features, Mission Control, Stats, Pricing, and Footer.

## Highlights

- Futuristic aerospace / defense-inspired interface design
- Browser-loaded React setup with no local build step
- Animated hero variants including grid, radar, and terrain backdrops
- Live-style telemetry ticker and tactical HUD panels
- Mission control visualization with routes, zones, drones, and readouts
- Adjustable visual tweak settings exposed through `window.__TWEAKS__`
- Responsive presentation designed for desktop and mobile review

## Tech Stack

- HTML5
- CSS3
- React via CDN
- ReactDOM via CDN
- Babel standalone in the browser
- Google Fonts: `Orbitron` and `IBM Plex Mono`

## Run Locally

Because this project uses browser-loaded JSX, serve it from the repository root instead of opening the file directly with `file://`.

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000/AEROSYNTH.html
```

## Customization

- Update `window.__TWEAKS__` in `AEROSYNTH.html` to change accent colors, hero variants, scanlines, crosshair behavior, grid intensity, and ticker speed.
- Keep reusable pieces in `components.jsx`.
- Keep section-specific content and layouts in `sections.jsx`.
- Retest in the browser after changing CDN versions or runtime configuration.

## Manual Validation

Since no automated test suite is configured, validate changes manually:

- Confirm the page mounts without console errors
- Check nav links and section rendering
- Verify reveal animations, ticker motion, and tweak behavior
- Review layout at desktop and mobile widths

## Developed By

<div align="center">

<img width="380" height="420" alt="engr-mejba-ahmed" src="https://github.com/user-attachments/assets/83e72c39-5eaa-428a-884b-cb4714332487" />


### **Engr Mejba Ahmed**

**AI Developer | Software Engineer | Entrepreneur**

[![Portfolio](https://img.shields.io/badge/Portfolio-mejba.me-10B981?style=for-the-badge&logo=google-chrome&logoColor=white)](https://www.mejba.me)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/mejba)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/mejba13)

</div>

---

## Hire / Work With Me

I build AI-powered applications, mobile apps, and enterprise solutions. Let's bring your ideas to life!

| Platform | Description | Link |
|----------|-------------|------|
| **Fiverr** | Custom builds, integrations, performance optimization | [fiverr.com/s/EgxYmWD](https://www.fiverr.com/s/EgxYmWD) |
| **Mejba Personal Portfolio** | Full portfolio & contact | [mejba.me](https://www.mejba.me) |
| **Ramlit Limited** | Software development company | [ramlit.com](https://www.ramlit.com) |
| **ColorPark Creative Agency** | UI/UX & creative solutions | [colorpark.io](https://www.colorpark.io) |
| **xCyberSecurity** | Global cybersecurity services | [xcybersecurity.io](https://www.xcybersecurity.io) |

---
