//@ts-nocheck
import App from "./components/App.svelte";
import type { FileExplorerOptions, NodeJsFs } from "../types";

interface NodeJsFsExplorerElement extends HTMLElement {
  FS: NodeJsFs;
  options: FileExplorerOptions;
}

export default function mountNodeJsFsExplorer(
  container: HTMLElement,
  FS: NodeJsFs,
  options: FileExplorerOptions,
) {
  const elem = document.createElement(
    "nodejs-fs-explorer",
  ) as NodeJsFsExplorerElement;
  elem.FS = FS;
  elem.options = options;
  container.append(elem);
}
