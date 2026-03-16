<svelte:options customElement="nodejs-fs-explorer" />

<script lang="ts">
  import Toolbar from "./Toolbar.svelte";
  import FolderContent from "./FolderContent.svelte";
  import Editor from "./Editor.svelte";
  import { dirPath, editorOpened } from "../state.svelte";
  import type { FileExplorerOptions, NodeJsFs } from "../../types";
  import type { Dirent } from "fs";

  let { FS, options = {} }: { FS: NodeJsFs; options: FileExplorerOptions } =
    $props();
  let initialDir = options.initialDir || "/";
  dirPath.path = initialDir;
  let dirDataPromise: Promise<Dirent[]> | undefined = $state.raw();

  function loadDirData() {
    dirDataPromise = FS.promises.readdir(dirPath.path!, { withFileTypes: true });
  }

  $effect(() => {
    loadDirData();
  });

</script>

<div class="container">
  {#if editorOpened.path !== null}
    <Editor {FS} />
  {:else}
    <Toolbar {FS} {loadDirData} />
    {#if dirDataPromise}
      {#await dirDataPromise then dirData}
        <FolderContent {FS} {dirData} {loadDirData} />
      {/await}
    {/if}
  {/if}
</div>

<style>
  .container {
    padding: 5px;
    height: calc(100% - 10px);
  }
</style>
