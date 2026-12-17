// Classic worker: MediaPipe loads its self-hosted WebAssembly glue using importScripts.
let tasks;
self.onmessage = async ({data: {id, operation, image}}) => {
  try {
    tasks ??= import('./vision-tasks.js?v=20261218c');
    const {detectFace, removeBackdrop} = await tasks;
    if (operation === 'face') self.postMessage({id, result: await detectFace(image)});
    else {
      const canvas = await removeBackdrop(image);
      const result = canvas.transferToImageBitmap();
      self.postMessage({id, result}, [result]);
    }
  } catch (error) {
    self.postMessage({id, error: String(error?.message || error)});
  } finally { image.close(); }
};
