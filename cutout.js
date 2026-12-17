// Refine the local person mask against the photo's own edge colors.
const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
const guideLimit = 1400;
const maxGuideArea = 1250000;

// A short two-pass distance transform. Store the closest reliable sample,
// rather than spreading the foreground across the whole background.
function nearest(seeds, width, height, reach) {
  const length = width * height;
  const source = new Int32Array(length).fill(-1);
  const distance = new Uint8Array(length).fill(reach);
  for (let j = 0; j < length; j++) if (seeds[j]) { source[j] = j; distance[j] = 0; }
  const take = (j, k, cost) => {
    const d = distance[k] + cost;
    if (d < distance[j]) { distance[j] = d; source[j] = source[k]; }
  };
  for (let y = 0, j = 0; y < height; y++) {
    for (let x = 0; x < width; x++, j++) {
      if (x) take(j, j - 1, 3);
      if (y) {
        take(j, j - width, 3);
        if (x) take(j, j - width - 1, 4);
        if (x + 1 < width) take(j, j - width + 1, 4);
      }
    }
  }
  for (let y = height - 1, j = length - 1; y >= 0; y--) {
    for (let x = width - 1; x >= 0; x--, j--) {
      if (x + 1 < width) take(j, j + 1, 3);
      if (y + 1 < height) {
        take(j, j + width, 3);
        if (x) take(j, j + width - 1, 4);
        if (x + 1 < width) take(j, j + width + 1, 4);
      }
    }
  }
  return source;
}

const canvas = (w, h) => {
  const node = typeof document === 'undefined' ? new OffscreenCanvas(w, h) : document.createElement('canvas');
  node.width = w;
  node.height = h;
  return node;
};

// Reuse the same bounded RGB guide for preview and export. The final image
// keeps its source dimensions, original pixels in the solid interior and any
// transparency already present in the original.
export function refineCutout(photo, {values, width: mw, height: mh}) {
  const sw = photo.width, sh = photo.height;
  const factor = Math.min(1, guideLimit / Math.max(sw, sh), Math.sqrt(maxGuideArea / (sw * sh)));
  const width = Math.max(1, Math.round(sw * factor));
  const height = Math.max(1, Math.round(sh * factor));
  const len = width * height;
  const guide = canvas(width, height);
  const ctx = guide.getContext('2d', {willReadFrequently: true});
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(photo, 0, 0, width, height);
  const rgb = ctx.getImageData(0, 0, width, height).data;
  const prob = new Uint8Array(len), foreground = new Uint8Array(len), background = new Uint8Array(len), edge = new Uint8Array(len);
  for (let y = 0, j = 0; y < height; y++) {
    const v = clamp((y + 0.5) * mh / height - 0.5, 0, mh - 1);
    const iy = Math.floor(v), jy = Math.min(iy + 1, mh - 1), d = v - iy;
    for (let x = 0; x < width; x++, j++) {
      const u = clamp((x + 0.5) * mw / width - 0.5, 0, mw - 1);
      const ix = Math.floor(u), jx = Math.min(ix + 1, mw - 1), e = u - ix;
      const a = values[iy * mw + ix], b = values[iy * mw + jx], c = values[jy * mw + ix], f = values[jy * mw + jx];
      const p = prob[j] = Math.round(clamp((a + (b - a) * e) * (1 - d) + (c + (f - c) * e) * d) * 255);
      const opaque = rgb[4 * j + 3] >= 250;
      foreground[j] = opaque && p >= 228;
      background[j] = opaque && p <= 34;
      edge[j] = p < 179;
    }
  }
  const reach = clamp(Math.round(Math.max(width / mw, height / mh) * 18), 39, 120);
  const searchScale = Math.max(width / mw, height / mh);
  const closeFg = nearest(foreground, width, height, reach);
  const nearEdge = nearest(edge, width, height, clamp(Math.round(searchScale * 12), 15, 48));
  for (let j = 0; j < len; j++) if (nearEdge[j] >= 0) foreground[j] = 0;
  const fg = nearest(foreground, width, height, reach + 20);
  const bg = nearest(background, width, height, reach + 16);
  const matte = ctx.createImageData(width, height);
  for (let j = 0, k = 0; j < len; j++, k += 4) {
    const p = prob[j] / 255;
    const prior = clamp((p - 0.39) / 0.34);
    let alpha = prior;
    if (p > 0.135 && (p < 0.895 || (nearEdge[j] >= 0 && !foreground[j])) && fg[j] >= 0 && bg[j] >= 0 && rgb[k + 3] >= 250) {
      let f = fg[j] * 4;
      const b = bg[j] * 4;
      if (closeFg[j] >= 0 && squaredColor(rgb, f, b) < 3800) f = closeFg[j] * 4;
      const dr = rgb[f] - rgb[b], dg = rgb[f + 1] - rgb[b + 1], db = rgb[f + 2] - rgb[b + 2];
      const cr = rgb[k] - rgb[b], cg = rgb[k + 1] - rgb[b + 1], cb = rgb[k + 2] - rgb[b + 2];
      const contrast = dr * dr + dg * dg + db * db;
      if (contrast > 24 * 24) {
        const estimate = clamp((cr * dr + cg * dg + cb * db) / contrast);
        const er = cr - estimate * dr, eg = cg - estimate * dg, eb = cb - estimate * db;
        // Low contrast, conflicting textures and strongly confident regions
        // favor the model. A good color fit pulls the edge toward the image.
        const residual = er * er + eg * eg + eb * eb;
        const fit = 1 - clamp(residual / (0.24 * contrast + 95));
        const bound = clamp((p - 0.135) / 0.10) * clamp((0.895 - p) / 0.11);
        const backgroundMatch = 1 - clamp((cr * cr + cg * cg + cb * cb) / 950);
        const confidentCleanup = nearEdge[j] < 0 ? 0 : clamp((contrast - 2600) / 6500) * backgroundMatch;
        const weight = clamp(Math.max(0.92 * fit * bound * clamp((contrast - 576) / 1900), confidentCleanup * 0.995));
        alpha = prior + (estimate - prior) * weight;
        // Remove old backdrop color from the soft edge without hardening it.
        // Store a signed color delta for later application at full resolution.
        if (alpha > 0.012 && alpha < 0.995 && estimate < 0.985 && alpha <= 0.92) {
          const spill = weight * clamp((1 - estimate) * 2.0);
          const div = Math.max(0.23, estimate);
          for (let c = 0; c < 3; c++) {
            const corrected = rgb[b + c] + (rgb[k + c] - rgb[b + c]) / div;
            matte.data[k + c] = 128 + clamp((clamp(corrected, 0, 255) - rgb[k + c]) * spill, -127, 127);
          }
        }
      }
    }
    matte.data[k + 3] = alpha < 0.012 ? 0 : Math.round(alpha * 255);
  }
  clearFlatBackdrop(matte.data, rgb, prob, width, height, searchScale);
  clearShallowSpill(matte.data, rgb, prob, width, height, searchScale, fg);
  return applyMatte(photo, matte, width, height, rgb);
}

// A reliably even, high-contrast backdrop can show through gaps inside the
// estimated silhouette. Remove that spill only beside both known background
// and clearly different foreground. Never apply this pass to busy backdrops.
function clearFlatBackdrop(out, rgb, prob, width, height, scale) {
  const stride = Math.max(1, Math.floor(Math.min(width, height) / 52));
  const patches = [];
  for (let y = 0; y < height; y += stride) for (let x = 0; x < width; x += stride) {
    const j = y * width + x;
    if (prob[j] < 22 && rgb[j * 4 + 3] >= 250) patches.push(j * 4);
  }
  if (patches.length < (width * height / (stride * stride)) * 0.21) return null;
  const mean = [0, 0, 0];
  for (const k of patches) for (let c = 0; c < 3; c++) mean[c] += rgb[k + c] / patches.length;
  const dist = (k) => (rgb[k] - mean[0]) ** 2 + (rgb[k + 1] - mean[1]) ** 2 + (rgb[k + 2] - mean[2]) ** 2;
  if (patches.filter(k => dist(k) < 31 * 31).length / patches.length < 0.82) return null;
  const n = prob.length, bg = new Uint8Array(n), fg = new Uint8Array(n);
  for (let j = 0, k = 0; j < n; j++, k += 4) {
    if (rgb[k + 3] < 250) continue;
    const d = dist(k);
    fg[j] = prob[j] >= 223 && d > 105 * 105;
    bg[j] = prob[j] <= 37 && d < 34 * 34;
  }
  const toBg = nearest(bg, width, height, clamp(Math.round(scale * 85), 132, 210));
  const toFg = nearest(fg, width, height, clamp(Math.round(scale * 46), 67, 145));
  for (let j = 0, k = 0; j < n; j++, k += 4) {
    if (!out[k + 3] || prob[j] <= 34 || rgb[k + 3] < 250 || toBg[j] < 0 || toFg[j] < 0) continue;
    const f = toFg[j] * 4;
    const dr = rgb[f] - mean[0], dg = rgb[f + 1] - mean[1], db = rgb[f + 2] - mean[2];
    const cr = rgb[k] - mean[0], cg = rgb[k + 1] - mean[1], cb = rgb[k + 2] - mean[2];
    const contrast = dr*dr + dg*dg + db*db;
    const d = cr*cr + cg*cg + cb*cb;
    const alpha = clamp((cr*dr + cg*dg + cb*db) / contrast);
    const er = cr - alpha*dr, eg = cg - alpha*dg, eb = cb - alpha*db;
    const fit = 1 - clamp((er*er + eg*eg + eb*eb) / (contrast * 0.022 + 280));
    const strength = clamp((contrast - 105 * 105) / 6000);
    const match = 1 - clamp((d - 26 * 26) / 550);
    const edge = clamp((0.58 - alpha) / 0.28) * fit;
    const weight = strength * Math.max(match, edge);
    const target = Math.max(0, alpha - 0.035);
    const oldAlpha = out[k + 3] / 255;
    if (target >= oldAlpha || weight < 0.04) continue;
    out[k + 3] = Math.round(255 * (oldAlpha + (target - oldAlpha) * weight));
    if (!out[k + 3] || alpha < 0.045) continue;
    for (let c = 0; c < 3; c++) {
      const color = mean[c] + (rgb[k + c] - mean[c]) / Math.max(alpha, 0.18);
      const delta = clamp(color, 0, 255) - rgb[k + c];
      const old = deviation(out[k + c]);
      out[k + c] = 128 + clamp(old + (delta - old) * weight, -127, 127);
    }
  }
}

// Remove only shallow spill connected to the exterior. A pixel must match
// two locally consistent background references and differ markedly from a
// nearby solid interior sample. Similar tones and isolated holes stay intact.
function clearShallowSpill(out, rgb, prob, w, h, scale, fg) {
  const len = prob.length;
  const seeds = new Uint8Array(len);
  for (let j=0,k=0;j<len;j++,k+=4) seeds[j] = prob[j] < 42 && rgb[k+3] >= 250;
  const reach = clamp(Math.round(scale*6),18,57);
  const near = nearest(seeds,w,h,reach);
  const marked = new Uint8Array(len);
  const queue = new Int32Array(len);
  let head=0, tail=0;
  const r = Math.max(2, Math.round(reach/8));
  const anchor = (x,y) => near[clamp(y,0,h-1)*w+clamp(x,0,w-1)];
  const test = j => {
    if (marked[j]) return;
    marked[j]=1;
    const k=j*4, b=near[j];
    if (b<0 || fg[j]<0 || prob[j]>=224 || !out[k+3] || rgb[k+3]<250) return;
    const f=fg[j]*4, bk=b*4, d=squaredColor(rgb,k,bk);
    if (d>218 || squaredColor(rgb,f,bk)<8100) return;
    const x=b%w, y=(b/w)|0;
    const candidates=[anchor(x+r,y),anchor(x-r,y),anchor(x,y+r),anchor(x,y-r)];
    if (!candidates.some(a=>a>=0 && a!==b && squaredColor(rgb,a*4,bk)<=144 && squaredColor(rgb,k,a*4)<=250)) return;
    if (d<=100) { out[k+3]=0; queue[tail++]=j; }
    else out[k+3]=Math.round(out[k+3]*(d-100)/118);
  };
  function visit(j) {
    if (j%w) test(j-1);
    if (j%w!==w-1) test(j+1);
    if (j>=w) test(j-w);
    if (j+w<len) test(j+w);
  }
  for (let j=0;j<len;j++) if (!out[j*4+3] && near[j]>=0 && seeds[j]) visit(j);
  for (let j=0;j<len;j++) if (!out[j*4+3] && near[j]>=0 && !marked[j] && prob[j]<=99) visit(j);
  while (head<tail) visit(queue[head++]);
}

const squaredColor = (rgb, a, b) => (rgb[a] - rgb[b]) ** 2 + (rgb[a + 1] - rgb[b + 1]) ** 2 + (rgb[a + 2] - rgb[b + 2]) ** 2;

function applyMatte(photo, matte, width, height, rgb) {
  const sw = photo.width, sh = photo.height;
  const result = canvas(sw, sh);
  const ctx = result.getContext('2d', {willReadFrequently: true});
  const same = sw === width && sh === height;
  if (!same) ctx.drawImage(photo, 0, 0);
  const out = same ? new ImageData(rgb, sw, sh) : ctx.getImageData(0, 0, sw, sh);
  const data = out.data, src = matte.data;
  if (same) {
    for (let k = 0; k < data.length; k += 4) {
      const alpha = src[k + 3];
      if (alpha && alpha !== 255 && data[k + 3] >= 250 && src[k]) {
        for (let c = 0; c < 3; c++) data[k + c] += deviation(src[k + c]);
      }
      data[k + 3] *= alpha / 255;
    }
    ctx.putImageData(out, 0, 0);
    return result;
  }
  const left = new Uint32Array(sw), right = new Uint32Array(sw), frac = new Float32Array(sw);
  for (let x = 0; x < sw; x++) {
    const u = clamp((x + 0.5) * width / sw - 0.5, 0, width - 1), ix = Math.floor(u);
    left[x] = ix * 4; right[x] = Math.min(ix + 1, width - 1) * 4; frac[x] = u - ix;
  }
  for (let y = 0, k = 0; y < sh; y++) {
    const v = clamp((y + 0.5) * height / sh - 0.5, 0, height - 1), iy = Math.floor(v);
    const row = iy * width * 4, next = Math.min(iy + 1, height - 1) * width * 4;
    const fy = v - iy;
    for (let x = 0; x < sw; x++, k += 4) {
      const a = row + left[x], b = row + right[x], c = next + left[x], d = next + right[x], fx = frac[x];
      const p = src[a + 3], q = src[b + 3], r = src[c + 3], s = src[d + 3];
      if (p === 255 && q === 255 && r === 255 && s === 255) continue;
      const alpha = (p + (q - p) * fx) * (1 - fy) + (r + (s - r) * fx) * fy;
      if (alpha && data[k + 3] >= 250 && (src[a] || src[b] || src[c] || src[d])) {
        for (let channel = 0; channel < 3; channel++) {
          const e = deviation(src[a + channel]), f = deviation(src[b + channel]);
          const g = deviation(src[c + channel]), h = deviation(src[d + channel]);
          data[k + channel] += (e + (f - e) * fx) * (1 - fy) + (g + (h - g) * fx) * fy;
        }
      }
      data[k + 3] *= alpha / 255;
    }
  }
  ctx.putImageData(out, 0, 0);
  return result;
}
const deviation = (v) => v === 0 ? 0 : v - 128;
