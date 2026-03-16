import type * as FS from "node:fs";

/**
 *
 * @param container HTML element where to mount the file explorer
 * @param FS The NodeJS filesystem object
 * @param options Configuration options
 */
declare function mountNodeJsFsExplorer(
  container: HTMLElement,
  FS: NodeJsFs,
  options?: FileExplorerOptions,
): void;

export type NodeJsFs = typeof FS;
export interface FileExplorerOptions {
  initialDir?: string;
}

export default mountNodeJsFsExplorer;
