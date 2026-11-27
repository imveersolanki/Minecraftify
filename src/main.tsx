import React from "react";
import ReactDOM, { createRoot } from "react-dom/client";
import { OreSlider } from "ore-ui-react";
import "ore-ui-react/styles.css";
import "./legacy/legacy.css";
import "./styles.css";
import App from "./App";
import "./legacy/legacy";

const sliderRoots = new WeakMap<HTMLElement, ReturnType<typeof createRoot>>();
(window as any).mountOreSlider = (element: HTMLElement, value: number, onChange: (value: number) => void) => {
  let root = sliderRoots.get(element);
  if (!root) {
    root = createRoot(element);
    sliderRoots.set(element, root);
  }
  root.render(<OreSlider value={value} min={-100} max={100} size="md" color="colored" onChange={onChange} />);
};

ReactDOM.createRoot(document.getElementById("root")!).render(<App />);
