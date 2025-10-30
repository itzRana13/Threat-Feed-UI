# Threat Feed UI Component (React + TypeScript + Vite)

A lightweight dashboard that visualizes a mock threat feed for security analysts. It highlights the most critical email threats with clear risk indicators, filtering, and responsive layout. Built with React, TypeScript, Vite, and Tailwind CSS (light theme only).

## Features

- Summary stats: emails scanned, threats detected, quarantined items
- Threat list with:
  - Subject, sender, human‑readable timestamp
  - Type badges and icons (Phishing, Malware, Spam)
  - Risk visualization: severity badge, numeric score, progress bar
- Sorted by criticality (highest risk_score first)
- Filtering: All, Phishing, Malware, Spam
- Clickable items (logs threat ID)
- Responsive and accessible light theme

## Tech Stack

- React 19, TypeScript, Vite
- Tailwind CSS via `@tailwindcss/postcss` (v4)
- ES Modules throughout (`type: module`)

## Getting Started

1. Install dependencies

```bash
npm install
```

2. Run the dev server

```bash
npm run dev
```

Open the printed URL (usually http://localhost:5173).

3. Build for production

```bash
npm run build
```

4. Preview the production build

```bash
npm run preview
```

## Project Structure

```
react-threat-feed/
├─ index.html                 # Vite entry (mounts #app)
├─ vite.config.ts             # Vite + React plugin
├─ postcss.config.mjs         # Tailwind CSS (v4) postcss plugin
├─ tsconfig.json              # TS config (jsx: react-jsx, bundler resolution)
└─ src/
   ├─ main.tsx                # Bootstraps React, renders ThreatFeed
   ├─ index.css               # Imports Tailwind and base light theme vars
   ├─ mockThreatData.json     # Mock API response (summary + threats[])
   ├─ components/
   │  └─ ThreatFeed.tsx       # Dashboard component (UI + logic)
   ├─ utils/
   │  ├─ formatDate.ts        # Human-readable timestamps
   │  └─ riskScore.ts         # Severity mapping + sort by risk
   └─ types/
      └─ threat.ts            # TypeScript interfaces (Threat, ThreatData, ...)
```

## Data Model

- `ThreatData`:
  - `summary`: `{ emails_scanned, threats_detected, quarantined_items }`
  - `threats`: `Threat[]`
- `Threat`:
  - `id`, `timestamp` (ISO), `type` (Phishing|Malware|Spam), `status` (Quarantined|Blocked), `risk_score` (0–100)
  - `details`: `{ subject, sender }`

The app reads `src/mockThreatData.json` and passes it into `ThreatFeed`.

## Key Logic

- Sorting: `sortThreatsByRisk(threats)` sorts highest `risk_score` first
- Severity bands in `getRiskSeverity(score)`:
  - Critical (≥80): red
  - High (≥60): orange
  - Medium (≥40): yellow
  - Low (<40): green
- Timestamps: `formatTimestamp(isoString)` → "Just now", "N minutes/hours/days ago", or formatted date

## Customization

- Adjust severity thresholds/colors in `src/utils/riskScore.ts`
- Change icons/type colors in `ThreatFeed.tsx`
- Extend filters (e.g., add Status) by expanding the `filterType` state/controls
- Replace mock data with a real API call in `main.tsx` (fetch + set state)

## Troubleshooting

- PostCSS/Tailwind errors:

  - Ensure `postcss.config.mjs` exists with:

    ```js
    export default {
      plugins: {
        "@tailwindcss/postcss": {},
      },
    };
    ```

  - Use `@import "tailwindcss";` at the top of `src/index.css`.

- Type-only imports (runtime ESM):

  - With `verbatimModuleSyntax`, import types using `import type { ... }`.
  - Example:

    ```ts
    import type { Threat } from "../types/threat";
    ```

- Vite cache hiccups: stop dev server and re-run
  - `Ctrl+C` to stop
  - `npm run dev`

## Why this design

- Clear criticality at a glance (color, label, numeric, bar)
- Minimal cognitive load with obvious type/status badges
- Responsive layout for analysts on smaller screens
- Strong typing for safer refactors and API integration

## License

This repository is provided for the hiring task/demo purpose.
