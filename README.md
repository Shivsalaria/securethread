

## RTF-CLIENT

Modern React + Vite + TypeScript application with Tailwind CSS, shadcn/ui components, Redux Toolkit state management, and React Router. This README provides accurate setup, development, and build instructions for this codebase.

## Features

- React 19 with Vite 6 for fast dev and builds
- TypeScript 5
- Tailwind CSS 3 with PostCSS and Autoprefixer
- shadcn/ui and Radix UI primitives
- Redux Toolkit + React Redux
- React Router with guarded routes (simple sign-in gate)
- ECharts, FontAwesome, Lucide icons

## Prerequisites

- Node.js 22 or newer (required by engines)
- One package manager: pnpm (recommended), npm, or yarn

## Quick Start

1) Clone and enter the project directory

```bash
git clone <your-repo-url>
cd RTF-CLIENT
```

2) Install dependencies

```bash
pnpm install
# or
npm install
```

3) Start the dev server

```bash
pnpm dev
# or
npm run dev
```

App runs on `http://localhost:5173` by default.

## Available Scripts

- `pnpm dev` — start Vite dev server
- `pnpm build` — type-check and build production assets
- `pnpm lint` — run ESLint
- `pnpm preview` — preview the production build locally

## Project Structure (key parts)

```text
RTF-CLIENT/
  public/                     # Static assets
  src/
    components/               # UI and feature components (large library)
    lib/                      # Utilities
    redux/
      slices/                 # Redux Toolkit slices
      store/                  # Store setup and typed hooks
    routes/                   # Centralized routing
    styles/                   # Tailwind global styles
    App.tsx                   # App shell (router + toasts)
    main.tsx                  # Entrypoint, Redux Provider
  index.html                  # App HTML template
  vite.config.ts              # Vite config with alias "@" -> src
  tailwind.config.ts          # Tailwind configuration
  eslint.config.js            # ESLint configuration
```

### Module Alias

Vite alias `@` resolves to `src`. Example: `import "@/styles/globals.css"`.

## State Management

- Store: `src/redux/store/store.ts`
- Typed hooks: `src/redux/store/hooks.ts`
- Slices: `src/redux/slices/*`

Wrap is configured in `src/main.tsx` using `Provider` from React Redux.

## Routing and Auth Gate

- Routes are defined in `src/routes/AppRoutes.tsx` and rendered from `App.tsx` inside `BrowserRouter`.
- A simple sign-in gate shows `components/auth/SignIn` when not authenticated, then renders the main `Layout` and feature routes after success.

## Styling and UI

- Tailwind CSS is set up via `src/styles/globals.css`, `postcss.config.js`, and `tailwind.config.ts`.
- UI components leverage shadcn/ui and Radix primitives under `src/components/ui` and other feature directories.

## Build and Preview

```bash
pnpm build
pnpm preview
```

This generates production assets and serves them locally for verification.

## Browser Support

Modern Chromium, Firefox, and Safari. For legacy browsers, additional polyfills may be required.

## Notes

- Ensure Node 22+ to avoid toolchain issues.
- No environment variables are required by default for local development based on the current codebase.

