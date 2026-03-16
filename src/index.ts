//@ts-nocheck
import App from "./components/App.svelte";
import type { FileExplorerOptions, NodeJsFs } from "../types";

interface NodeJsFsExplorerElement extends HTMLElement {
  fs: NodeJsFs;
  options: FileExplorerOptions;
}

export default function mountNodeJsFsExplorer(
  container: HTMLElement,
  fs: NodeJsFs,
  options: FileExplorerOptions,
) {
  const elem = document.createElement(
    "nodejs-fs-explorer",
  ) as NodeJsFsExplorerElement;
  elem.fs = fs;
  elem.options = options;
  container.append(elem);
}
