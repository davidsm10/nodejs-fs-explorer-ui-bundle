<svelte:options customElement="nodejs-fs-explorer" />

<script lang="ts">
  import FileExplorer from "nodejs-fs-explorer-ui";
  import type { NodeJsFs, FileExplorerOptions } from "../../types";

  let { fs, options = {} }: { fs: NodeJsFs; options?: FileExplorerOptions } =
    $props();
</script>

<FileExplorer {fs} {options} />
