const arabic = new Intl.NumberFormat('ar-u-nu-arab',{useGrouping:false});
const monthNames=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const range = (lo,hi) => Array.from({length:hi-lo+1},(_,index)=>lo+index);
const clamp = (n,min,max)=>Math.max(min,Math.min(n,max));
const daysIn = (y,m)=>new Date(Date.UTC(y,m,0)).getUTCDate();
const digit = (n)=>String(n).padStart(2,'0');
const displayDate = ({year,month,day})=>`${year}/${digit(month)}/${digit(day)}`;
const calendarGlyph = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h2m4 0h2m-8 3h2"/></svg>';
export function mountPosterFields({root,canvas,layer,template,fields,labels,redraw,changed,parseDate}) {
  const date = document.createElement('dialog');
  date.className='date-wheel-dialog'; date.setAttribute('aria-labelledby','wheel-title');
  date.innerHTML=`<header><div class="date-icon">${calendarGlyph}</div><div><h2 id="wheel-title">تاريخ الاستشهاد</h2><p>مرّر عجلات اليوم والشهر والسنة.</p></div></header><div class="date-wheel-grid">${[['day','اليوم'],['month','الشهر'],['year','السنة']].map(([id,label])=>`<div class="date-column"><p id="wheel-label-${id}">${label}</p><div class="wheel-shell"><div class="wheel-mark" aria-hidden="true"></div><div id="wheel-${id}" class="date-wheel" tabindex="0" role="listbox" aria-labelledby="wheel-label-${id}"></div></div></div>`).join('')}</div><div class="date-wheel-value"><bdi dir="ltr" id="chosen-date"></bdi></div><footer><button id="date-cancel" type="button">إلغاء</button><button class="primary" id="date-save" type="button">اعتماد التاريخ</button></footer>`;
  root.append(date);
  let active = null, selected, dateAnchor, current = new Map();
  const context = document.createElement('canvas').getContext('2d');
  const wheels = Object.fromEntries(['day','month','year'].map(key=>[key,date.querySelector('#wheel-'+key)]));
  function select(key,n) {
    const wheel=wheels[key], prior=wheel.querySelector('[aria-selected=true]'), option=wheel.querySelector(`[data-n="${n}"]`);
    if (!option) return;
    prior?.setAttribute('aria-selected','false'); option.setAttribute('aria-selected','true'); wheel.setAttribute('aria-activedescendant', option.id);
    const old=selected[key]; selected[key]=n;
    if (key!=='day' && old!==n) build('day',range(1,daysIn(selected.year,selected.month)),true);
    date.querySelector('#chosen-date').textContent=displayDate(selected);
  }
  function build(key,values,force=false) {
    const wheel=wheels[key];
    if (force || wheel.children.length!==values.length) {
      const fragment=document.createDocumentFragment();
      for(const n of values) {
        const option=document.createElement('div'); option.dataset.n=n; option.id=`wheel-option-${key}-${n}`;
        option.setAttribute('role','option'); option.setAttribute('aria-selected','false');
        option.textContent=key==='month'?monthNames[n-1]:arabic.format(n); fragment.append(option);
      }
      wheel.replaceChildren(fragment);
    }
    selected[key]=clamp(selected[key],values[0],values.at(-1));
    jump(key,selected[key]);
  }
  function fetchWheel(key) {
    const wheel=wheels[key]; if (!date.open || !wheel.firstElementChild) return;
    const row=wheel.firstElementChild.offsetHeight;
    const option=wheel.children[clamp(Math.round(wheel.scrollTop/row),0,wheel.children.length-1)];
    if(option) select(key,Number(option.dataset.n));
  }
  function jump(key,value) {
    const wheel=wheels[key], option=wheel.querySelector(`[data-n="${value}"]`);
    if (!option) return;
    wheel.scrollTop=(value-Number(wheel.firstElementChild.dataset.n))*option.offsetHeight;
    select(key,value);
  }
  for(const [key,wheel] of Object.entries(wheels)) {
    wheel.addEventListener('scroll',()=>fetchWheel(key),{passive:true});
    wheel.addEventListener('click',event=>{const target=event.target.closest('[data-n]');if(target)jump(key,Number(target.dataset.n));});
    wheel.addEventListener('keydown',event=>{
      const lo=Number(wheel.firstElementChild.dataset.n), hi=Number(wheel.lastElementChild.dataset.n);
      const n=({ArrowUp:selected[key]-1,ArrowDown:selected[key]+1,PageUp:selected[key]-5,PageDown:selected[key]+5,Home:lo,End:hi})[event.key];
      if(n===undefined)return;
      event.preventDefault(); jump(key,clamp(n,lo,hi));
    });
  }
  function showDate(node) {
    const now=new Date(), val=parseDate(fields.date), [y,m,d] = val.numeric ? val.text.split('/').map(x=>Number(x.replace(/[٠-٩۰-۹]/gu,d=>String(d.charCodeAt(0)&15)))) : [];
    selected={year:y||now.getFullYear(),month:m||now.getMonth()+1,day:d||now.getDate()};
    dateAnchor=node; date.showModal();
    build('year',range(1900,2100)); build('month',range(1,12)); build('day',range(1,daysIn(selected.year,selected.month)),true);
    wheels.day.focus({preventScroll:true});
  }
  date.querySelector('#date-cancel').addEventListener('click',()=>date.close());
  date.querySelector('#date-save').addEventListener('click',()=>{
    fetchWheel('year'); fetchWheel('month'); fetchWheel('day');
    fields.date=displayDate(selected); changed(); date.close(); layout(); redraw();
  });
  date.addEventListener('close',()=>dateAnchor?.focus({preventScroll:true}));
  const label = field=>field.id==='title'&&!template.echo?'العنوان':labels[field.id] || 'تعديل النص';
  for(const field of template.fields) {
    const trigger=document.createElement('button'); trigger.type='button'; trigger.className='poster-hit'; trigger.id=`field-${field.id}`;
    trigger.setAttribute('aria-label',label(field));
    const multi=field.id==='quote' || field.value.includes('\n'); let input;
    if(field.id==='date') {
      trigger.setAttribute('aria-haspopup','dialog'); trigger.addEventListener('click',()=>showDate(trigger));
    } else {
      input=document.createElement(multi?'textarea':'input'); input.className='poster-input'; input.id=`edit-${field.id}`;
      input.value=fields[field.id]; input.maxLength=multi?180:100; input.spellcheck=false; input.autocomplete='off';
      input.setAttribute('aria-label',label(field)); input.setAttribute('placeholder',label(field)); input.dir='rtl'; input.hidden=true;
      if(multi) input.rows=4,input.wrap='off'; else input.type='text',input.enterKeyHint='done';
      trigger.addEventListener('click',()=>{
        const item=current.get(field.id);
        if(active && active!==item) active.input.blur();
        active=item; input.hidden=false; layout(); redraw();
        input.focus({preventScroll:true});
        if(document.activeElement===input) input.setSelectionRange(input.value.length,input.value.length);
      });
      input.addEventListener('input',()=>{
        fields[field.id]=input.value; changed(); layout(); redraw();
      });
      input.addEventListener('keydown',e=>{
        if(e.isComposing) return;
        if((e.key==='Enter' && (!multi || e.ctrlKey || e.metaKey)) || e.key==='Escape') {
          e.preventDefault(); input.blur(); if(e.key==='Escape') trigger.focus({preventScroll:true});
        }
      });
      input.addEventListener('blur',()=>{ if(active?.input===input) active=null; input.hidden=true; layout(); redraw(); });
    }
    layer.append(trigger); if(input) layer.append(input);
    current.set(field.id,{field,trigger,input,multi});
  }
  function layout() {
    const w=canvas.offsetWidth,h=canvas.offsetHeight;
    if(!w || !h) return;
    Object.assign(layer.style,{left:`${canvas.offsetLeft}px`,top:`${canvas.offsetTop}px`,width:`${w}px`,height:`${h}px`});
    const fx=w/template.w,fy=h/template.h;
    for(const item of current.values()) {
      const {field:f,trigger,input,multi}=item, val=fields[f.id] ?? '';
      const family=f.id==='date'?'Arabic':'Naskh';
      const shown=val.trim() || (f.id==='date'?'':label(f));
      const lineCount=multi?Math.max(1,Math.min(4,val.split(/\r?\n/).length)):1;
      context.font=`700 ${f.size}px ${family}`;
      const lengths=shown.split(/\r?\n/).map(line=>context.measureText(line.trim()).width);
      const readingWidth=Math.max(64,Math.min(f.max,Math.max(...lengths))*fx+10);
      const row=f.size*.92*fy, centerX=f.x*fx, centerY=f.y*fy;
      const limit = Math.min(w,2*Math.min(centerX,w-centerX));
      const boxW=Math.max(28,Math.min(limit,readingWidth));
      const boxH=Math.max(22, row+8)+(lineCount-1)*row;
      const left=centerX-boxW/2,top=Math.max(0,centerY-(Math.max(22,row+8)/2));
      Object.assign(trigger.style,{left:`${left}px`,top:`${top}px`,width:`${boxW}px`,height:`${Math.min(h-top,boxH)}px`});
      trigger.classList.toggle('is-empty',!val.trim());
      trigger.title=label(f);
      if(f.id==='date') trigger.setAttribute('aria-label',`${label(f)}: ${val}`);
      if(!input || active?.input!==input) continue;
      // Native edit control so focus, caret, selections and IME work on touch devices.
      // Use a 16px floor to avoid automatic page zoom on iOS.
      const font=Math.max(16,Math.min(f.size*fx,f.size*fx*(f.max/Math.max(f.max,...lengths))));
      const inputW=Math.max(boxW,Math.min(limit,Math.max(multi?122:88,f.max*fx+14)));
      const inputH=Math.max(font+10,22)+(lineCount-1)*Math.max(row,font);
      input.dir=/^\s*[\d٠-٩۰-۹]/u.test(val)?'ltr':'rtl';
      Object.assign(input.style,{left:`${centerX-inputW/2}px`,top:`${clamp(centerY-(font+10)/2,0,Math.max(0,h-inputH))}px`,width:`${inputW}px`,height:`${inputH}px`,fontFamily:family,fontSize:`${font}px`,lineHeight:`${Math.max(row,font)}px`,color:f.color});
      input.classList.toggle('dark-ink',f.shadow===false || ['#19233b','#101e35','#3f2730','#302b2f','#152039','#282539','#733c37','#2e2b37'].includes(f.color));
    }
  }
  const resize = new ResizeObserver(()=>layout()); resize.observe(canvas);
  document.fonts.ready.then(()=>{ if(canvas.isConnected)layout(); });
  layout();
  return {layout,active:()=>active?.field.id,close:()=>resize.disconnect()};
}
