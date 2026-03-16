import type { NodeJsFs } from "../types";

async function addFile(FS: NodeJsFs, dir: string, file: File) {
  const path = dir + file.name;
  const uint8arr = new Uint8Array(await file.arrayBuffer());
  await FS.promises.writeFile(path, uint8arr);
}

export async function addFiles(FS: NodeJsFs, dir: string, files: File[]) {
  await Promise.all(
    files.map(async (file) => {
      await addFile(FS, dir, file);
    }),
  );
}
