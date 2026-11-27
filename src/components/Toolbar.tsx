import { OreButton } from "ore-ui-react";

type ToolbarProps = {
  viewMode: string;
  onViewModeChange: (value: string) => void;
  onAction: (id: string) => void;
};

export function Toolbar({ viewMode, onViewModeChange, onAction }: ToolbarProps) {
  return (
    <div className="react-toolbar">
      <label className="view-select">
        <span className="sr-only">Preview mode</span>
        <select value={viewMode} onChange={(event) => onViewModeChange(event.target.value)}>
          <option value="2D">2D</option>
          <option value="3D-1">3D Layers</option>
        </select>
      </label>
      <OreButton color="general" size="md" onClick={() => onAction("save")}>
        Save Project
      </OreButton>
      <OreButton color="general" size="md" onClick={() => onAction("load")}>
        Load Project
      </OreButton>
      <OreButton color="colored" size="md" onClick={() => onAction("generate")}>
        Generate Blueprint
      </OreButton>
    </div>
  );
}
