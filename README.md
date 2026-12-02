# scxlabs — Official Landing Page

Official marketing and studio landing page for **scxlabs** (`scxlabs.co.ke`)—an independent software studio building everyday consumer products alongside custom engineering, infrastructure, and maintenance services for external teams.

## Overview

This repository holds the static frontend for **scxlabs**, structured around four core goals:
- **In-House Consumer Products:** Showcasing SyncHela, Hudumiwa, and FlowSignal.
- **Client Engineering & Infrastructure:** Pitching custom backend/web builds, Linux & Docker infrastructure deployment, and ongoing system management/maintenance.
- **Zero-Framework Architecture:** Built with clean, separated `HTML`, `CSS`, and `JS` files for instant load times and simple static hosting.
- **Brand Identity:** Minimal off-white canvas (`#FAFAFA`), high-contrast black typography (`#111111`), lime-green accents (`#D4F097`), hand-drawn SVG highlights, and the geometric lowercase `scxlabs` logo mark.

---

## Project Structure

```text
scxlabs-web/
├── index.html          # Main landing page markup and inline SVG brand assets
├── css/
│   └── styles.css      # Layout, typography, color tokens, and responsive rules
├── js/
│   └── main.js         # Interactive product preview tabs, navigation, and inquiry modal/form logic
├── assets/
│   ├── logo-mark.svg   # Standalone scxlabs geometric SVG mark
│   └── favicon.svg     # Browser tab icon
└── README.md           # Project and brand documentation
```

---

## Page Architecture & Content Sections

1. **Navigation Bar**
   - **Left:** `scxlabs` geometric SVG icon + lowercase wordmark.
   - **Center:** `Products` • `Services` • `Infrastructure` • `About`
   - **Right CTA:** Primary black pill button (`Start a Project →`).

2. **Hero & Overlapping UI Window**
   - **Headline:** *"We build reliable consumer software & backend infrastructure."* (with hand-drawn SVG circle accent).
   - **Subheadline:** Clear dual-positioning for consumer apps and client systems/infrastructure.
   - **Interactive Showcase Frame:** Split-tab preview window highlighting **SyncHela** (personal finance & M-Pesa reconciliation) and **System Status / Infra Uptime**.

3. **Tech & Capability Strip (`#D4F097` Lime Band)**
   - Monochrome engineering stack bar: **Python** • **Go** • **PostgreSQL** • **Docker** • **Linux**.

4. **Our Products ("What We Ship")**
   - 3-card grid highlighting live in-house consumer apps with lime highlighter category tags:
     - **SyncHela** (*Personal Finance*): Automated expense tracking, M-Pesa SMS ingestion, and double-entry ledger reconciliation.
     - **Hudumiwa** (*Consumer Platform*): Streamlining service access and everyday digital workflows (`hudumiwa.co.ke`).
     - **FlowSignal** (*Developer & Data Tool*): Real-time event tracking, alerts, and clean signal routing.

5. **Client Services & Infrastructure ("Build With scxlabs")**
   - **01 / Custom Product Builds:** Backend systems, REST APIs, and responsive web apps in Python, FastAPI, Go, and PostgreSQL.
   - **02 / Infrastructure & Deployment:** Linux server provisioning, Docker containerization, reverse proxies, automated SSL, and VPS/bare-metal setups.
   - **03 / Management & Maintenance:** Uptime monitoring, automated database backups, security patching, and feature iteration.

6. **Studio Process ("No Agency Bloat. Direct Engineering.")**
   - 3-step workflow: **Scope & Architecture** $\rightarrow$ **Build & Ship** $\rightarrow$ **Host & Maintain**.

7. **Closing CTA & Footer**
   - Direct project inquiry trigger (`hello@scxlabs.co.ke`), product links, service links, GitHub (`github.com/scxbrian`), and legal links.

---

## Brand & Logo Assets

- **Wordmark:** Always styled in lowercase (`scxlabs`) using a heavy geometric sans-serif (`Plus Jakarta Sans` / `Inter`, weight `800`, letter-spacing `-0.04em`).
- **Color Tokens:**
  - Canvas Background: `#FAFAFA`
  - Surface / Cards: `#F5F5F5`
  - Primary Ink / Buttons: `#111111`
  - Brand Accent (Lime): `#D4F097`

### Standalone SVG Logo Mark (`assets/logo-mark.svg`)

```svg
<svg xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" viewBox="0 0 100 140" width="100" height="140" fill="none">
  <path
    fill-rule="evenodd"
    clip-rule="evenodd"
    d="M78 8 L33 21 L24 72 L47 78 L36 132 L73 72 L49 65 L52 38 L64 56 L68 56 L73 20 L78 8 Z M63 29.5 A2.5 2.5 0 1 1 58 29.5 A2.5 2.5 0 1 1 63 29.5 Z"
    fill="currentColor"
  />
</svg>
```

---

## Local Development

No build step or package manager is required.

1. Clone the repository:
   ```bash
   git clone git@github.com:scxbrian/scxlabs-web.git
   cd scxlabs-web
   ```
2. Start a local static server:
   ```bash
   python3 -m http.server 8080
   ```
3. Visit `http://localhost:8080` in your browser.

---

## Deployment

Configured for static edge hosting (Cloudflare Pages, Vercel, or Nginx behind Cloudflare DNS) mapped to `scxlabs.co.ke`:
- **Root directory:** `/`
- **Build command:** *(none)*
- **Output directory:** `/`

---

## Contact

- **Website:** [scxlabs.co.ke](https://scxlabs.co.ke)
- **Email:** hello@scxlabs.co.ke
- **GitHub:** [@scxbrian](https://github.com/scxbrian)