# MINECRAFTIFY

<p align="center">
  <img src="public/minecraft-title.webp" alt="Minecraftify — by Dhairya and Veer" width="100%" />
</p>

**Image in. Minecraft blueprint out.**

Minecraftify turns an image into a block-by-block Minecraft blueprint. Upload artwork, tune the conversion, inspect the result in 2D or layered 3D, and use the material list and build instructions to recreate it in-game.

![React](https://img.shields.io/badge/React-18-149eca)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Vite](https://img.shields.io/badge/Vite-6-646cff)
![Ore UI](https://img.shields.io/badge/UI-Ore%20UI-3c8527)
![Deploy](https://img.shields.io/badge/deploy-Vercel-black)

## ✨ Features

- 🖼 **Image to blueprint** — Import an image and convert it into a Minecraft block layout.
- 🎨 **Minecraft block palette** — Map image colours to blocks from the bundled Minecraft texture palette.
- 🎛 **Image adjustments** — Tune conversion settings such as brightness, contrast, saturation and sharpness.
- 🧱 **Material list** — Review the blocks required for the build and track materials as you collect them.
- 🗺 **Build layers** — Inspect the blueprint layer by layer, with a 2D view for following the build.
- 🧊 **3D preview** — View the generated artwork in a layered 3D perspective.
- 📐 **Placement controls** — Configure the build plane and world origin coordinates.
- 📦 **Schematic exports** — Export supported `.schem` and `.litematic` files for use with compatible Minecraft tools.
- 💾 **Project files** — Save a project as JSON and load it again later.
- 🎨 **Theme controls** — Adjust the interface theme and preview background.
- 📱 **Responsive layout** — Use the editor on desktop and smaller screens.

## 🚀 Quick Start

### Requirements

- Node.js 20 or newer
- npm

### Run locally

```bash
# Clone the repository
git clone <your-repository-url>
cd minecraftify

# Install dependencies
npm install

# Start the Vite development server
npm run dev
```

Open the local URL printed by Vite.

### Production build

```bash
npm run build
npm run preview
```

Vite writes the production build to `dist/`.

## 🧭 How It Works

1. **Upload** — Choose an image to use as the source artwork.
2. **Configure** — Adjust the image dimensions, conversion settings, block categories and build orientation.
3. **Generate** — Convert the image into a grid of Minecraft blocks.
4. **Inspect** — Review the preview, dimensions, materials and build layers.
5. **Build** — Follow the material and layer information in Minecraft.
6. **Export** — Save the project or export a compatible schematic file.

## 🧱 Preview Modes

| Mode | Purpose |
|------|---------|
| **2D** | Inspect the generated block artwork as a flat blueprint. |
| **3D Layers** | Inspect the layered depth and perspective of supported builds. |
| **Layer view** | Select individual layers and use the 2D layer-building view where available. |

## 📦 Export

| Format | Use |
|--------|-----|
| `.schem` | Sponge schematic format for compatible editors and tools. |
| `.litematic` | Litematica format for compatible Minecraft Java workflows. |
| `.json` | Minecraftify project file containing the blueprint and project settings. |

Export compatibility depends on the target Minecraft version and the external tool used to open the file. Check the exported dimensions and block palette before building in a world.

## 🎨 Interface

Minecraftify uses the [Ore UI React](https://im-theslimeguy.github.io/ore-ui-react/) component library for its React toolbar controls, with the Ore UI stylesheet imported directly into the app.

The project includes locally hosted Minecraft font assets:

- **Minecraft Sixteen**
- **Minecraft Seven**
- **Minecraft Ten**

The original blueprint editor and its specialised controls remain in the legacy editor module while the application shell and toolbar are built with React and TypeScript.

## 🛠 Tech Stack

- **Framework**: React 18
- **Language**: TypeScript
- **Build tool**: Vite 6
- **UI components**: `ore-ui-react`
- **Styling**: CSS, Ore UI styles and Minecraft font assets
- **Rendering**: HTML Canvas
- **Processing**: Browser-side JavaScript
- **Deployment**: Vercel

## 📁 Project Structure

```text
minecraftify/
├── public/
│   ├── minecraft-title.webp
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
├── tsconfig.json
├── tsconfig.app.json
├── vite.config.ts
├── vercel.json
└── README.md
```

## ☁️ Deploy to Vercel

1. Push the project to a Git repository.
2. Import the repository in [Vercel](https://vercel.com/).
3. Select the **Vite** framework preset.
4. Use the following build settings:

| Setting | Value |
|---------|-------|
| Install command | `npm install` |
| Build command | `npm run build` |
| Output directory | `dist` |

The included `vercel.json` defines the Vite build/output settings and an SPA rewrite to `index.html`.

No environment variables or backend services are configured by this project.

## 🔒 Privacy & Processing

- Image conversion runs in the browser.
- The app does not require an application account or a project backend.
- Project JSON files are generated locally by the browser.
- Schematic exports are generated in the browser and downloaded to the device.

Review the source and any third-party dependencies before using the app with sensitive images.

## 🧪 Scripts

```bash
npm run dev        # Start the local development server
npm run build      # Type-check and create the production build
npm run preview    # Preview the production build locally
npm run typecheck  # Run the TypeScript project checks
```

There is currently no dedicated automated test script configured in `package.json`.

## 🤝 Contributing

Issues and contributions are welcome.

- Report conversion bugs with the source image, settings and expected output where possible.
- Include the Minecraft version and target schematic tool when reporting export issues.
- Keep changes focused and test the production build with `npm run build`.

## 📜 License

No project-level license file is currently included. Add a `LICENSE` file before redistributing the project or accepting external contributions.

The included Minecraft font assets and third-party libraries remain subject to their respective licenses and terms. Minecraftify is an independent project and is not affiliated with Mojang or Microsoft.

---

**Made for turning pixels into blocks.**
