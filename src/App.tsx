import { useState } from "react";
import { Brand } from "./components/Brand";
import { Toolbar } from "./components/Toolbar";
import { useLegacyBridge } from "./hooks/useLegacyBridge";

export default function App() {
  const [viewMode, setViewMode] = useState("2D");
  const { click, setViewMode: updateLegacyViewMode } = useLegacyBridge();

  const handleViewModeChange = (next: string) => {
    setViewMode(next);
    updateLegacyViewMode(next);
  };

  return (
    <div className="minecraftify-app">
      <header className="react-topbar">
        <Brand />
        <Toolbar
          viewMode={viewMode}
          onViewModeChange={handleViewModeChange}
          onAction={click}
        />
      </header>
      <div id="legacy-root" />
    </div>
  );
}
