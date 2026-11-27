# Minecraftify

A Vite + React + TypeScript application for turning images into Minecraft block-by-block build blueprints.

## Stack

- React 18 + TypeScript
- Vite 6
- [`ore-ui-react`](https://im-theslimeguy.github.io/ore-ui-react/) imported directly for Ore UI controls
- Local Minecraft Sixteen, Minecraft Seven, and Minecraft Ten WOFF2 fonts
- Original blueprint engine preserved in `src/legacy/legacy.js`
- Original engine styles isolated in `src/legacy/legacy.css`

## Project structure

```text
minecraftify/
├── public/
│   └── fonts/
│       ├── MinecraftSixteen.woff2
│       ├── MinecraftSeven.woff2
│       └── MinecraftTen.woff2
├── src/
│   ├── components/
│   │   ├── Brand.tsx
│   │   └── Toolbar.tsx
│   ├── hooks/
│   │   └── useLegacyBridge.ts
│   ├── legacy/
│   │   ├── legacy.js
│   │   └── legacy.css
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── index.html
├── package.json
├── tsconfig*.json
├── vercel.json
└── vite.config.ts
```

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Vite outputs the production site to `dist/`.

## Deploy to Vercel

1. Push this project folder to a Git repository.
2. Import the repository in Vercel.
3. Select **Vite** as the framework preset (normally detected automatically).
4. Use these settings:
   - Install command: `npm install`
   - Build command: `npm run build`
   - Output directory: `dist`
5. Deploy. No environment variables or backend services are required.

`vercel.json` includes the Vite build/output settings and an SPA rewrite for client-side routes.

## Ore UI components

The React shell imports library components directly from `ore-ui-react`:

```tsx
import {
  OreButton,
  OreMenuButton,
  OreMenuGroup,
  OreSeamlessButton,
} from "ore-ui-react";
```

The library stylesheet is imported once from `src/main.tsx`. The toolbar uses Ore UI buttons and a menu group; the existing image conversion, palette processing, canvas preview, layer tools, and schematic exports remain in the legacy engine.

Ore UI React documentation: https://im-theslimeguy.github.io/ore-ui-react/

## Notes

- Font files are served locally from `public/fonts`, so the app does not depend on external font CDNs.
- The project is a frontend-only static app; image processing and file exports run in the browser.
- Minecraftify is an independent project and is not affiliated with Mojang or Microsoft.
