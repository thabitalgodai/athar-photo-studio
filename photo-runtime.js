export const makeCanvas = (width, height) => Object.assign(document.createElement('canvas'), {width,height});
export const afterPaint = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
export const spinner = id => `<div class="work-in-progress" id="${id}" role="status" aria-live="polite" aria-atomic="true" hidden><span class="progress-chip"><span class="progress-ring" aria-hidden="true"></span><span data-busy-label></span></span></div>`;
export function setProgress(node, label) {
  node.querySelector('[data-busy-label]').textContent = label || '';
  node.hidden = !label;
}
let worker, sequence = 0;
const jobs = new Map();
function stopWorker() {
  worker?.terminate(); worker = null;
  for (const job of jobs.values()) { clearTimeout(job.timer); job.reject(Error('Camera worker unavailable')); }
  jobs.clear();
}
function getWorker() {
  if (worker) return worker;
  worker = new Worker(new URL('./vision-worker.js?v=20261218c', import.meta.url));
  worker.addEventListener('error', stopWorker);
  worker.addEventListener('messageerror', stopWorker);
  worker.addEventListener('message', ({data: {id,result,error}}) => {
    const job = jobs.get(id);
    if (!job) { result?.close?.(); return; }
    clearTimeout(job.timer); jobs.delete(id);
    error ? job.reject(Error(error)) : job.resolve(result);
  });
  return worker;
}
async function dispatch(operation, source) {
  const image = await createImageBitmap(source);
  const id = ++sequence;
  try {
    const caller = getWorker();
    return await new Promise((resolve,reject) => {
      const timer = setTimeout(stopWorker, 45000);
      jobs.set(id, {resolve,reject,timer});
      try { caller.postMessage({id,operation,image}, [image]); }
      catch (error) { clearTimeout(timer); jobs.delete(id); reject(error); }
    });
  } finally { image.close(); }
}
export async function runVision(operation, source) {
  if ('OffscreenCanvas' in globalThis && 'Worker' in globalThis && 'createImageBitmap' in globalThis) {
    try {
      const result = await dispatch(operation, source);
      if (operation === 'face') return result;
      try {
        const canvas = makeCanvas(result.width, result.height);
        canvas.getContext('2d').drawImage(result, 0, 0);
        return canvas;
      } finally { result.close(); }
    } catch (error) {
      // A clear negative result is not a reason to run the same model twice.
      if (/No clear foreground|No foreground/.test(error.message)) throw error;
    }
  }
  // Some browsers expose OffscreenCanvas but cannot open WebGL inside it.
  const {detectFace,removeBackdrop} = await import('./vision-tasks.js?v=20261218c');
  return (operation === 'face' ? detectFace : removeBackdrop)(source);
}
export async function readPhoto(file) {
  let image, url;
  try {
    if (typeof createImageBitmap === 'function') {
      try { image = await createImageBitmap(file, {imageOrientation:'from-image'}); } catch {}
    }
    if (!image) {
      url = URL.createObjectURL(file);
      image = new Image();
      await new Promise((resolve,reject) => {image.onload=resolve; image.onerror=reject; image.src=url;});
    }
    const w = image.naturalWidth || image.width, h = image.naturalHeight || image.height;
    if (!(w > 0 && h > 0)) throw Error('Empty image');
    // Bound workspace memory while retaining enough detail for the 2400px PNG.
    const f = Math.min(1, 3000 / Math.max(w,h), Math.sqrt(5200000 / (w*h)));
    const canvas = makeCanvas(Math.max(1,Math.round(w*f)),Math.max(1,Math.round(h*f)));
    const ctx = canvas.getContext('2d'); ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(image,0,0,canvas.width,canvas.height);
    return canvas;
  } finally { image?.close?.(); if (url) URL.revokeObjectURL(url); }
}
