# Studio Home — Five apps, one home

A unified studio workspace that brings **Projects**, **Clients**, **Finance**, **Hiring**, and **Sales** into one coherent product powered by a single design system.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Live link

Add your deployed Vercel / Netlify / GitHub Pages URL here before submitting:

- Live link: `TBD`
- Repository: `https://github.com/chetan-tomar03/studio-one-home`

## What this solves

Instead of switching across five disconnected tools that each look and behave differently, **Studio Home** shares:

- One token set ([`src/styles/tokens.css`](src/styles/tokens.css)) — warm paper light & dark themes, typography (`Newsreader`, `Inter`, `JetBrains Mono`), 4px spacing scale, and explicit ownership colours:
  - **Waiting on us:** warm amber (`--us`)
  - **Waiting on the client:** steel blue (`--client`)
  - **Overdue / Blocked:** terracotta red (`--danger`)
  - **Paid / On track:** sage green (`--success`)
- **8 core components** ([`src/components/ui/`](src/components/ui/)):
  `Button`, `Input`, `StatusTag`, `Card`, `TableRow`, `Tabs`, `EmptyState`, and `Alert`

## Key screens

### 1. Navigation & 2-app user view
- Persistent sidebar on desktop (responsive slide-over drawer on mobile) keeps **Home**, **Client Call Prep**, all five apps, and the **Design System** one click away.
- Use the **Producer (5) / Editor (2)** switcher at the bottom of the sidebar:
  - **Producer (Riya Menon):** sees all 5 apps (`Projects`, `Clients`, `Finance`, `Hiring`, `Sales`).
  - **Editor (Pranav Shah):** sees **only** `Projects` and `Clients`, with a subtle note explaining why the other three are hidden. `Home` and `Client Call Prep` automatically scope down to those two apps, and visiting a restricted URL shows a calm `EmptyState`.

### 2. Design System (`#/design-system`)
- Dedicated standalone page documenting colour tokens (with live light/dark switching), type scale, spacing bars, and interactive examples of all 8 core components used across the product.

### 3. Home (`#/`)
- Shows what needs attention **today** across every accessible app.
- Top banner highlights the upcoming **10:30 AM call (in 10 min)**.
- Summary metrics and filter `Tabs` let you slice by ownership (`Waiting on us` / `Waiting on client`) or app module.
- Side-by-side split columns make **Waiting on us** vs **Waiting on the client** unmistakable at a glance.

### 4. Before the client call (`#/clients/sunrise-foods`)
- Client switcher lets you inspect **Sunrise Foods**, **Bloom Skincare**, or **Kestrel Motors**.
- **Above the fold (no scrolling required):**
  - Compact header with call time, contact details, brands, and account manager.
  - Prominent **“Last thing the client said”** quote card with author, timestamp, and channel.
  - Immediate two-column **Waiting on us** vs **Waiting on the client** split.
- Below the fold, tabbed records pull live context from Projects, Finance, Sales, Hiring, and the unified activity timeline.

## Technical notes

- **Hash routing + `base: "./"`:** Works seamlessly on Vercel, Netlify, and GitHub Pages subpaths without 404 refresh issues.
- **Responsive & accessible:** Works on desktop and phone, supports light & dark themes with flash-free persistence, keyboard focus rings, ARIA labels/roles (`tablist`, `status`, `alert`, `aria-current`, `aria-pressed`), and `prefers-reduced-motion`.

## AI tools note

AI assistance (Gemini / Antigravity) was used to scaffold the React + Vite architecture, create the shared design token/component system, generate coherent linked sample data across all five studio modules, and draft this README. Review and customize this note before final submission.
