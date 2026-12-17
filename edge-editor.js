import {afterPaint, setProgress} from "./photo-runtime.js?v=20261218c";
// Local, non-destructive brush. Points and widths are stored in source pixels.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const makeCanvas = (w, h) => Object.assign(document.createElement('canvas'), {width: w, height: h});

// One mask per stroke keeps a soft edge even if events overlap. "Restore"
// blends in the original premultiplied pixel, including original transparency.
function paintStroke(ctx, original, stroke, scale, ox, oy, mask) {
  const r = Math.max(.35, stroke.radius * scale), gutter = r + 2;
  const pts = stroke.points.map(p => [p[0] * scale + ox, p[1] * scale + oy]);
  let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
  for (const [x,y] of pts) { left = Math.min(left,x); right = Math.max(right,x); top = Math.min(top,y); bottom = Math.max(bottom,y); }
  const x0 = Math.max(0, Math.floor(left-gutter)), y0 = Math.max(0, Math.floor(top-gutter));
  const w = Math.min(ctx.canvas.width, Math.ceil(right+gutter)) - x0;
  const h = Math.min(ctx.canvas.height, Math.ceil(bottom+gutter)) - y0;
  if (w <= 0 || h <= 0) return;
  mask.width = w; mask.height = h;
  const m = mask.getContext('2d');
  m.lineCap = m.lineJoin = 'round';
  const path = new Path2D(), [sx,sy] = pts[0];
  path.moveTo(sx-x0, sy-y0); path.lineTo(sx-x0+.01, sy-y0);
  for (const [x,y] of pts) path.lineTo(x-x0, y-y0);
  for (const [size, opacity] of [[1,.23],[.85,.35],[.7,.56],[.52,1]]) {
    m.lineWidth = r*2*size; m.globalAlpha = opacity; m.stroke(path);
  }
  ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.drawImage(mask,x0,y0);
  if (stroke.restore) {
    m.globalAlpha = 1; m.globalCompositeOperation = 'source-in';
    m.drawImage(original,ox-x0,oy-y0,original.width*scale,original.height*scale);
    ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(mask,x0,y0);
  }
  ctx.restore();
}

export function openEdgeEditor({dialog, original, base, strokes, apply}) {
  const q = s => dialog.querySelector(s);
  const view = q('#edge-view'), zoom = q('#edge-zoom'), width = q('#edge-width');
  const prior = strokes.map(s => ({...s, points: s.points.slice()})), next = [];
  const mask = makeCanvas(1,1), draft = makeCanvas(1,1), stable = makeCanvas(1,1);
  let viewKey = "", version = 0;
  const dpr = Math.min(2, devicePixelRatio || 1);
  let frame = 0, mode = 'erase', light = true, cx = original.width/2, cy = original.height/2;
  let scale = 1, ox = 0, oy = 0, active = null, pointer = null, pan = null, cursor = null, ended = false;
  const undo = q('#edge-undo'), redo = q('#edge-redo');
  const sync = () => {
    undo.disabled = !prior.length; redo.disabled = !next.length;
    for (const b of dialog.querySelectorAll('[data-edge-mode]')) b.setAttribute('aria-pressed', String(b.dataset.edgeMode === mode));
  };
  function render() {
    frame = 0;
    const box = view.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const w = Math.round(box.width*dpr), h = Math.round(box.height*dpr);
    if (view.width !== w) view.width = w;
    if (view.height !== h) view.height = h;
    scale = Math.min(w/original.width,h/original.height) * Number(zoom.value);
    const ow = original.width*scale, oh = original.height*scale;
    ox = ow <= w ? (w-ow)/2 : clamp(w/2-cx*scale, w-ow, 0);
    oy = oh <= h ? (h-oh)/2 : clamp(h/2-cy*scale, h-oh, 0);
    if (draft.width !== w) draft.width = w;
    if (draft.height !== h) draft.height = h;
    const key = [w,h,scale,ox,oy,version].join(':');
    if (key !== viewKey) {
      viewKey = key;
      stable.width = w; stable.height = h;
      const layer = stable.getContext('2d'); layer.imageSmoothingQuality = 'high';
      layer.drawImage(base,ox,oy,ow,oh);
      for (const stroke of prior) paintStroke(layer,original,stroke,scale,ox,oy,mask);
    }
    const layer = draft.getContext('2d');
    layer.clearRect(0,0,w,h); layer.drawImage(stable,0,0);
    if (active) paintStroke(layer,original,active,scale,ox,oy,mask);
    const ctx = view.getContext('2d');
    ctx.clearRect(0,0,w,h); ctx.drawImage(draft,0,0);
    if (cursor && mode !== 'pan') {
      ctx.beginPath(); ctx.arc(cursor[0]*scale+ox,cursor[1]*scale+oy,Math.max(2,radius()*scale),0,Math.PI*2);
      ctx.strokeStyle = '#151727'; ctx.lineWidth = 3*dpr; ctx.stroke();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = dpr; ctx.stroke();
    }
  }
  const repaint = () => { if (!frame && !ended) frame = requestAnimationFrame(render); };
  const resize = new ResizeObserver(repaint);
  const radius = () => Number(width.value) * Math.max(original.width,original.height) / 1000;
  const point = event => {
    const box = view.getBoundingClientRect();
    return [((event.clientX-box.left)*view.width/box.width-ox)/scale, ((event.clientY-box.top)*view.height/box.height-oy)/scale];
  };
  const inside = p => p[0]>=0 && p[1]>=0 && p[0]<original.width && p[1]<original.height;
  const keep = () => { if (active) { prior.push(active); active=null; next.length=0; version++; sync(); } };
  function down(event) {
    if (pointer !== null || event.button !== 0) return;
    cancelAnimationFrame(frame); render(); const p = point(event);
    if (mode !== 'pan' && !inside(p)) return;
    event.preventDefault();
    pointer = event.pointerId; view.setPointerCapture(pointer);
    if (mode === 'pan') pan = [event.clientX,event.clientY,(view.width/2-ox)/scale,(view.height/2-oy)/scale,scale];
    else { cursor = p; active = {points:[p], radius:radius(), restore:mode==='restore'}; }
    repaint();
  }
  function move(event) {
    if (pointer !== null && event.pointerId !== pointer) return;
    if (pan) {
      cx = pan[2]-(event.clientX-pan[0])*dpr/pan[4]; cy = pan[3]-(event.clientY-pan[1])*dpr/pan[4];
    } else {
      cursor = point(event);
      if (active) {
        const last = active.points.at(-1);
        if (Math.hypot(cursor[0]-last[0],cursor[1]-last[1]) >= .6/scale) active.points.push(cursor);
      }
    }
    repaint();
  }
  function up(event) {
    if (event.pointerId !== pointer) return;
    if (event.type === 'pointerup') { move(event); keep(); } else active=null;
    pan=null; pointer=null; repaint();
  }
  function keyboard(event) {
    const step = (event.shiftKey ? 18 : 4)*dpr/scale;
    const delta = {ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]}[event.key];
    if (delta) {
      event.preventDefault();
      if (mode === 'pan') { cx += delta[0]; cy += delta[1]; }
      else {
        const [x,y] = cursor ?? [(view.width/2-ox)/scale,(view.height/2-oy)/scale];
        cursor = [clamp(x+delta[0], Math.max(0,-ox/scale), Math.min(original.width-1,(view.width-ox)/scale-1)),clamp(y+delta[1],Math.max(0,-oy/scale),Math.min(original.height-1,(view.height-oy)/scale-1))];
      }
    } else if ((event.key === ' ' || event.key === 'Enter') && mode !== 'pan') {
      event.preventDefault();
      cursor ??= [(view.width/2-ox)/scale,(view.height/2-oy)/scale];
      if (inside(cursor)) { active = {points:[cursor],radius:radius(),restore:mode==='restore'}; keep(); }
    } else return;
    repaint();
  }
  const bind = new AbortController(), on = (el, type, fn) => el.addEventListener(type,fn,{signal:bind.signal});
  on(view,'pointerdown',down); on(view,'pointermove',move); on(view,'pointerup',up); on(view,'pointercancel',up); on(view,'lostpointercapture',up);
  on(view,'pointerleave',() => { if (pointer===null) { cursor=null; repaint(); } }); on(view,'keydown',keyboard);
  on(zoom,'input',repaint); on(width,'input',repaint);
  for (const b of dialog.querySelectorAll('[data-edge-mode]')) on(b,'click',()=>{ mode=b.dataset.edgeMode; view.dataset.mode=mode; sync(); repaint(); });
  on(undo,'click',()=>{ if (prior.length) { next.push(prior.pop()); version++; } sync(); repaint(); });
  on(redo,'click',()=>{ if (next.length) { prior.push(next.pop()); version++; } sync(); repaint(); });
  on(q('#edge-backdrop'),'click',()=>{ light=!light; view.classList.toggle('dark',!light); q('#edge-backdrop').setAttribute('aria-pressed',String(!light)); });
  on(q('#edge-cancel'),'click',()=>dialog.close());
  on(q('#edge-done'),'click',async()=>{
    keep();
    const fields = q('.edge-content'), progress = q('#edge-progress');
    fields.inert = true; setProgress(progress,'جارٍ تطبيق التنظيف…');
    try {
      await afterPaint();
      if (!dialog.open || ended || !dialog.isConnected) return;
      let result = base;
      if (prior.length) {
        result = makeCanvas(original.width,original.height);
        const ctx = result.getContext('2d'); ctx.drawImage(base,0,0);
        for (const stroke of prior) paintStroke(ctx,original,stroke,1,0,0,mask);
      }
      apply(result,prior); dialog.close();
    } catch { q('#edge-msg').textContent = 'تعذّر تطبيق التنظيف. جرّب صورة أصغر.'; }
    finally { fields.inert = false; setProgress(progress,null); }
  });
  on(dialog,'cancel',event=>{ if (q('.edge-content').inert) event.preventDefault(); });
  on(dialog,'close',()=>{ ended=true; bind.abort(); resize.disconnect(); cancelAnimationFrame(frame); mask.width=draft.width=stable.width=view.width=1; });
  zoom.value = 1; width.value = 12; view.dataset.mode = mode; view.classList.remove('dark');
  q('#edge-backdrop').setAttribute('aria-pressed','false'); q('#edge-msg').textContent='';
  sync(); dialog.showModal(); resize.observe(view); render();
}
