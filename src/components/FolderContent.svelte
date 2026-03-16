<script lang="ts">
  import Entry from "./Entry.svelte";
  import { onMount } from "svelte";
  import { addFiles } from "../lib";
  import { dirPath } from "../state.svelte";
  import type { NodeJsFs } from "../../types";
  import type { Dirent } from "fs";

  let {
    FS,
    dirData,
    loadDirData,
  }: { FS: NodeJsFs; dirData: Dirent[]; loadDirData: () => void } = $props();

  let dropZone: HTMLElement;
  onMount(() => {
    ["dragenter", "dragover", "dragleave", "drop"].forEach((eventName) => {
      dropZone.addEventListener(eventName, preventDefault, false);
    });

    function preventDefault(e: Event) {
      e.preventDefault();
      e.stopPropagation();
    }

    dropZone.addEventListener("drop", onDrop);
  });

  async function onDrop(e: DragEvent) {
    if (!e.dataTransfer) return;
    const files = Array.from(e.dataTransfer.files);
    if (!files.length) return;
    let dir = dirPath.path!;
    if (!dir.endsWith("/")) dir += "/";
    try {
      await addFiles(FS, dir, files);
      loadDirData();
    } catch (err) {
      console.log(err);
    }
  }
</script>

<section
  class="folder-content"
  aria-label="Folder content"
  bind:this={dropZone}
>
  {#if dirData.length > 0}
    {#each dirData as entry}
      <Entry {FS} {entry} {loadDirData} />
    {/each}
  {:else}
    <div class="empty-info">
      <div>This folder is empty</div>
    </div>
  {/if}
</section>

<style>
  .folder-content {
    height: 100%;
    display: flex;
    flex-direction: column;
    row-gap: 5px;
  }
  .empty-info {
    height: 100%;
    color: gray;
    display: flex;
    justify-content: center;
    align-items: center;
  }
</style>
