# ore-ui-react

React and TypeScript component library implementing the Minecraft Bedrock **Ore UI** design system.

## Installation

```bash
npm install ore-ui-react
```

## Setup

Import the stylesheet once at your application root:

```tsx
import "ore-ui-react/styles.css";
import { OreButton } from "ore-ui-react";

export function Example() {
  return (
    <OreButton color="colored" onClick={() => console.log("clicked")}>
      Play
    </OreButton>
  );
}
```

Optionally preload `Minecraft Seven` and `Minecraft Ten` via `loadOreFonts()` before rendering.

## Disclaimer

NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.
