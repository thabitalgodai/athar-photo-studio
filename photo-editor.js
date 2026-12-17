import {afterPaint,makeCanvas,runVision,setProgress,spinner} from './photo-runtime.js?v=20261218c';
import {openEdgeEditor} from './edge-editor.js?v=20261218c';

const paths = {
  back:'M4 12h16m-7-7 7 7-7 7', crop:'M6 2v14a2 2 0 0 0 2 2h14M2 6h14a2 2 0 0 1 2 2v14',
  turn:'M20 11a8 8 0 1 0-2 6M20 5v6h-6', flip:'M12 3v18M3 18h5V6zm18 0h-5V6z',
  cut:'M3 16l6-6 4 4 3-3 5 5M3 4h18v16H3zM16 8h.01M3 20 21 4',
  brush:'m14 6 4 4m-9 6c-5-1-6 5-6 5s6 0 7-3l10-10a2.8 2.8 0 0 0-4-4z',
  undo:'M9 7 4 12l5 5M4 12h11a5 5 0 0 1 5 5',redo:'m15 7 5 5-5 5m5-5H9a5 5 0 0 0-5 5',
  check:'m5 12 4 4L19 6',lock:'M5 10h14v11H5zm3 0V7a4 4 0 0 1 8 0v3', image:'M3 4h18v16H3zm0 12 5-5 4 4 3-3 6 6M16 8h.01',
  restart:'M3 12a9 9 0 1 1 2 5M3 5v7h7'
};
const icon = (name,w=20) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
const tool = (id,label,glyph) => `<button type="button" id="photo-${id}" class="studio-tool">${icon(glyph,23)}<span>${label}</span></button>`;
const stageMarkup = `<header class="studio-head"><div class="studio-head-main"><button type="button" id="photo-back" class="studio-icon" aria-label="الرجوع إلى القالب دون تطبيق">${icon('back')}</button><div><h1 id="studio-title">محرّر الصورة</h1><p>تجهيز الصورة للقالب</p></div></div><div class="studio-history"><button type="button" id="photo-undo" class="studio-icon" aria-label="تراجع">${icon('undo')}</button><button type="button" id="photo-redo" class="studio-icon" aria-label="إعادة">${icon('redo')}</button></div></header>
<div class="studio-layout"><section class="studio-preview"><div class="studio-preview-head"><span>${icon('image',17)} معاينة الصورة</span><bdi dir="ltr" id="photo-size"></bdi></div><div class="studio-board"><canvas id="photo-image" aria-label="معاينة الصورة المعدّلة"></canvas><div id="photo-crop-host" tabindex="0" aria-label="إطار قص الصورة. استخدم الأسهم لتحريكه" hidden></div>${spinner('photo-progress')}</div><div id="photo-message" role="status" aria-live="polite" class="studio-message"></div></section>
<section class="studio-panel" aria-label="أدوات تعديل الصورة"><div id="photo-tools"><h2>الأدوات</h2><div class="studio-tool-grid">${tool('crop','قص الأبعاد','crop')}${tool('turn','تدوير ٩٠°','turn')}${tool('flip','قلب أفقي','flip')}${tool('cut','إزالة الخلفية','cut')}${tool('brush','تنظيف بالفرشاة','brush')}${tool('reset','استرجاع الأصل','restart')}</div></div>
<div id="photo-crop-controls" hidden><h2>قص الأبعاد</h2><p>اسحب الإطار واضبطه من الزوايا. يمكنك تحريكه أيضًا بمفاتيح الأسهم.</p><div class="studio-ratios" aria-label="نسبة أبعاد القص"><button type="button" data-ratio="free" aria-pressed="true">حرّ</button><button type="button" data-ratio="1" dir="ltr">1:1</button><button type="button" data-ratio="0.8" dir="ltr">4:5</button><button type="button" data-ratio="0.75" dir="ltr">3:4</button><button type="button" data-ratio="1.7777777778" dir="ltr">16:9</button></div><div class="studio-crop-actions"><button type="button" id="photo-crop-cancel">إلغاء</button><button type="button" id="photo-crop-done" class="primary">${icon('check',16)} تطبيق القص</button></div></div>
<div class="studio-privacy">${icon('lock',15)} تُعدّل الصورة على جهازك، من دون رفعها.</div></section></div>
<footer class="studio-footer"><button type="button" id="photo-accept" class="primary">${icon('check',21)} إضافة الصورة المعدّلة إلى القالب</button></footer>`;
const edgeMarkup = `<div class="edge-content"><div class="edge-head"><h2 id="edge-title">تنظيف الحواف</h2><button type="button" id="edge-cancel">إلغاء</button></div><p id="edge-help">كبّر الصورة، وامسح البقايا أو استرجع الجزء الذي انقصّ. بالكيبورد: الأسهم للتحريك، ومسافة لتطبيق الفرشاة.</p>
<div class="edge-stage"><canvas id="edge-view" tabindex="0" aria-label="مساحة تنظيف الصورة" aria-describedby="edge-help"></canvas><div id="edge-progress-anchor"></div></div>
<div class="edge-tools"><button type="button" data-edge-mode="erase">مسح</button><button type="button" data-edge-mode="restore">استرجاع</button><button type="button" data-edge-mode="pan">تحريك</button><button type="button" id="edge-backdrop" aria-pressed="false">خلفية داكنة</button></div>
<div class="edge-sliders"><label>التكبير<input type="range" id="edge-zoom" min="1" max="6" step="0.1" value="1"></label><label>حجم الفرشاة<input type="range" id="edge-width" min="1" max="46" step="1" value="12"></label></div>
<div class="edge-bottom"><button type="button" id="edge-undo">تراجع</button><button type="button" id="edge-redo">إعادة</button><button class="primary" type="button" id="edge-done">تطبيق التنظيف</button></div><div id="edge-msg" role="status"></div></div>`;
export const freshPhoto = source => ({root:source,model:{raw:source, cut:null, removed:false, rawBrush:null, cutBrush:null},past:[],future:[]});
export const photoPixels = model => model.removed ? model.cutBrush?.result ?? model.cut : model.rawBrush?.result ?? model.raw;

function geometry(model, width, height, paint, mapPoint) {
  const cache = new Map();
  const transform = (canvas) => {
    if (!canvas) return null;
    if (!cache.has(canvas)) {
      const result = makeCanvas(width,height), ctx = result.getContext('2d');
      ctx.imageSmoothingQuality = 'high'; paint(ctx,canvas); cache.set(canvas,result);
    }
    return cache.get(canvas);
  };
  const brush = value => value && ({result:transform(value.result),strokes:value.strokes.map(s=>({...s,points:s.points.map(mapPoint)}))});
  return {...model,raw:transform(model.raw),cut:transform(model.cut),rawBrush:brush(model.rawBrush),cutBrush:brush(model.cutBrush)};
}
function trimHistory(draft) {
  const known = new Set([draft.root]); let bytes = draft.root.width*draft.root.height*4;
  const track = (m) => { for(const canvas of [m.raw,m.cut,m.rawBrush?.result,m.cutBrush?.result]) if(canvas && !known.has(canvas)) { known.add(canvas); bytes += canvas.width*canvas.height*4; } };
  track(draft.model);
  let amount=0;
  for(let pos=draft.past.length-1;pos>=0;pos--) { track(draft.past[pos]); if (++amount>12 || bytes>112*1024*1024) { draft.past.splice(0,pos+1); break; } }
}
let cropperModule;
export function openPhotoEditor(container, source, {apply, onClose = ()=>{}}) {
  const previous = document.activeElement;
  const dialog = document.createElement('dialog');
  dialog.className = 'studio-dialog'; dialog.setAttribute('aria-labelledby','studio-title'); dialog.innerHTML = stageMarkup;
  const edge = document.createElement('dialog'); edge.className = 'edge-editor'; edge.id = 'edge-editor'; edge.setAttribute('aria-labelledby','edge-title'); edge.innerHTML = edgeMarkup;
  edge.querySelector('#edge-progress-anchor').outerHTML = spinner('edge-progress');
  container.append(dialog,edge);
  const q = selector => dialog.querySelector(selector), on = (selector,fn) => q(selector).addEventListener('click',fn);
  const preview = q('#photo-image'), progress=q('#photo-progress'), host = q('#photo-crop-host');
  const draft={...source,past:[...source.past],future:[...source.future]};
  let cropper, cropURL, cropping = false, busy = false, closing = false;
  const msg = (text, error = false) => {const node=q('#photo-message'); node.textContent=text; node.classList.toggle('error',error);};
  const paint = () => {
    if (!dialog.isConnected || !dialog.open) return;
    const result = photoPixels(draft.model);
    const f=Math.min(1,1400/Math.max(result.width,result.height));
    preview.width=Math.max(1,Math.round(result.width*f)); preview.height=Math.max(1,Math.round(result.height*f));
    const ctx=preview.getContext('2d'); ctx.imageSmoothingQuality='high'; ctx.drawImage(result,0,0,preview.width,preview.height);
    q('#photo-size').textContent=`${result.width} × ${result.height} px`;
  };
  const sync = () => {
    q('#photo-back').disabled = busy;
    q('#photo-undo').disabled = busy || cropping || !draft.past.length;
    q('#photo-redo').disabled = busy || cropping || !draft.future.length;
    q('#photo-accept').disabled = busy || cropping;
    q('#photo-tools').inert = busy;
    q('#photo-crop-controls').inert = busy;
    q('#photo-tools').hidden = cropping; q('#photo-crop-controls').hidden = !cropping;
    preview.hidden = cropping; host.hidden = !cropping;
    if (cropper) (busy ? cropper.disable() : cropper.enable());
    const cut = q('#photo-cut');
    cut.querySelector('span').textContent = draft.model.removed ? 'إرجاع الخلفية' : 'إزالة الخلفية';
    cut.setAttribute('aria-pressed',String(draft.model.removed));
    q('#photo-reset').disabled = draft.model.raw === draft.root && !draft.model.removed && !draft.model.rawBrush && !draft.model.cutBrush;
  };
  function commit(model) { draft.past.push(draft.model); draft.model=model; draft.future=[]; trimHistory(draft); paint(); sync(); }
  async function working(label, fn, error) {
    if (busy || closing) return;
    busy=true; sync(); setProgress(progress,label); msg('');
    try { await afterPaint(); if (dialog.isConnected && !closing) await fn(); if (dialog.isConnected && !closing) await afterPaint(); }
    catch { if (dialog.isConnected && !closing) msg(error,true); }
    finally { busy=false; if (dialog.isConnected && !closing) { setProgress(progress,null); sync(); } }
  }
  function endCrop() {
    cropper?.destroy(); cropper=null; host.replaceChildren();
    if(cropURL) URL.revokeObjectURL(cropURL); cropURL=null;
    cropping = false; sync();
  }
  const usesHistory = !history.state?.atharPhoto;
  const posterURL = location.href;
  function pop() {
    if (location.href!==posterURL) {cleanup();return false;}
    if (!history.state?.atharPhoto) {
      if (edge.open && !closing) {edge.close();history.pushState({atharPhoto:true},'',posterURL);}
      else cleanup();
    }
    return true;
  }
  function cleanup() {
    if (!dialog.isConnected) return;
    closing=true; endCrop(); if (edge.open) edge.close();
    dialog.close(); edge.remove(); dialog.remove(); document.body.classList.remove('studio-open');
    if(previous?.isConnected) previous.focus({preventScroll:true}); onClose();
  }
  function leave() {
    if (closing || busy) return;
    closing=true;
    if (usesHistory && history.state?.atharPhoto) history.back(); else cleanup();
  }
  if (usesHistory) history.pushState({atharPhoto:true},'',location.href);
  document.body.classList.add('studio-open'); dialog.showModal(); paint(); sync(); q('#studio-title').setAttribute('tabindex','-1'); q('#studio-title').focus({preventScroll:true});
  dialog.addEventListener('cancel',e=>{e.preventDefault(); if (busy) return; cropping ? endCrop() : leave();});
  on('#photo-back',leave);
  on('#photo-accept',()=>{ if (!busy && !cropping && !closing) {apply(draft); leave();} });
  on('#photo-undo',()=> { if(!draft.past.length || busy) return; draft.future.push(draft.model); draft.model=draft.past.pop(); paint(); sync(); msg('تم التراجع.'); });
  on('#photo-redo',()=> { if(!draft.future.length || busy) return; draft.past.push(draft.model); draft.model=draft.future.pop(); paint(); sync(); msg('أُعيد التعديل.'); });
  on('#photo-reset',()=> { if(!busy) {commit(freshPhoto(draft.root).model); msg('رجعت الصورة الأصلية. تقدر تتراجع.');} });
  on('#photo-turn',()=>working('جارٍ تدوير الصورة…',()=>{ const {raw}=draft.model; const {width:w,height:h}=raw;
    commit(geometry(draft.model,h,w,(ctx,img)=>{ctx.translate(h,0);ctx.rotate(Math.PI/2);ctx.drawImage(img,0,0);},([x,y])=>[h-y,x]));
  },'تعذّر تدوير الصورة.'));
  on('#photo-flip',()=>working('جارٍ قلب الصورة…',()=>{ const {width:w,height:h}=draft.model.raw;
    commit(geometry(draft.model,w,h,(ctx,img)=>{ctx.translate(w,0);ctx.scale(-1,1);ctx.drawImage(img,0,0);},([x,y])=>[w-x,y]));
  },'تعذّر قلب الصورة.'));
  on('#photo-cut',()=>{
    const model=draft.model;
    if(busy) return;
    if(model.removed || model.cut) { commit({...model,removed:!model.removed}); msg(model.removed?'رجعت الخلفية الأصلية.':'أزيلت الخلفية.'); return; }
    working('جارٍ إزالة الخلفية…',async()=>{
      const cut=await runVision('cut',model.raw);
      if (!dialog.isConnected || closing) return;
      commit({...model,cut,removed:true}); msg('أزيلت الخلفية. استخدم الفرشاة إذا بقيت شوائب.');
    },'تعذّرت إزالة الخلفية بوضوح. جرّب صورة أوضح أو استخدم فرشاة التنظيف.');
  });
  on('#photo-brush',()=>{
    if (busy || closing) return;
    const m=draft.model, key=m.removed?'cutBrush':'rawBrush';
    openEdgeEditor({dialog:edge,original:m.raw,base:m.removed?m.cut:m.raw,strokes:m[key]?.strokes??[],apply:(result,strokes)=>{
      commit({...m,[key]:strokes.length?{result,strokes}:null}); msg(strokes.length?'طُبّق تنظيف الحواف.':'أُلغي تنظيف الحواف.');
    }});
  });
  on('#photo-crop',()=>working('جارٍ فتح أداة القص…',async()=>{
    try {
      cropperModule ??= import('./vendor/cropper.esm.js');
      const [{default:Cropper}, blob] = await Promise.all([cropperModule,new Promise(resolve=>preview.toBlob(resolve,'image/png'))]);
      if (!blob) throw Error('Crop preview unavailable');
      if (!dialog.isConnected || closing) return;
      const image = new Image(); image.alt='الصورة وإطار قص الأبعاد';
      cropURL=URL.createObjectURL(blob); image.src=cropURL; host.replaceChildren(image);
      await image.decode(); if(!dialog.isConnected || closing) return;
      cropping=true; for(const b of dialog.querySelectorAll('[data-ratio]')) b.setAttribute('aria-pressed',String(b.dataset.ratio==='free'));
      sync();
      await new Promise((resolve,reject)=>{
        const fail=setTimeout(()=>reject(Error('Crop interface unavailable')),5000);
        cropper=new Cropper(image,{viewMode:1,autoCropArea:.85,rotatable:false,scalable:false,responsive:true,minContainerWidth:0,minContainerHeight:0,zoomOnWheel:false,toggleDragModeOnDblclick:false,ready:()=>{clearTimeout(fail);resolve();}});
      });
    } catch(error) {if(dialog.isConnected) endCrop(); throw error;}
  },'تعذّر فتح أداة قص الأبعاد. حاول مرة أخرى.'));
  for(const b of dialog.querySelectorAll('[data-ratio]')) b.addEventListener('click',()=>{
    if(!cropper || busy) return; cropper.setAspectRatio(b.dataset.ratio==='free'?NaN:Number(b.dataset.ratio));
    for (const other of dialog.querySelectorAll('[data-ratio]')) other.setAttribute('aria-pressed',String(other===b));
  });
  host.addEventListener('keydown',event=>{
    const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[event.key];
    if(!cropper || busy || !delta) return;
    event.preventDefault();
    const {left,top}=cropper.getCropBoxData(), step=event.shiftKey?12:2;
    cropper.setCropBoxData({left:left+delta[0]*step,top:top+delta[1]*step});
  });
  on('#photo-crop-cancel',()=>{endCrop();q('#photo-crop').focus({preventScroll:true});});
  on('#photo-crop-done',()=>{
    if (!cropper || busy) return;
    const box=cropper.getData(), raw = draft.model.raw, fx=raw.width/preview.width, fy=raw.height/preview.height;
    const x=Math.max(0,Math.round(box.x*fx)),y=Math.max(0,Math.round(box.y*fy));
    const w=Math.min(raw.width-x,Math.round(box.width*fx)),h=Math.min(raw.height-y,Math.round(box.height*fy));
    if(w<2||h<2){msg('كبّر مساحة القص قليلًا.',true);return;}
    working('جارٍ قص الصورة…',()=>{
      const next=geometry(draft.model,w,h,(ctx,img)=>ctx.drawImage(img,x,y,w,h,0,0,w,h),([u,v])=>[u-x,v-y]);
      endCrop(); commit(next); msg('تم قص الصورة.'); q('#photo-crop').focus({preventScroll:true});
    },'تعذّر قص الصورة. حاول مرة أخرى.');
  });
  return pop;
}
