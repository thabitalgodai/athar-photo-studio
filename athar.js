import {afterPaint,readPhoto,runVision,setProgress,spinner} from './photo-runtime.js?v=20261218c';
import {mountPosterFields} from './poster-fields.js?v=20261218c';
const T0 = [
{"id":"t01","name":"شفق الجبال","description":"صورة وسطية وصدى جانبي ولوحة سوداء","w":600,"h":692,"slot":{"path":"M315 42C406.35 42 458.55 100.89 445.5 205.07999999999998Q441.15 282.09000000000003 454.20000000000005 304.74Q545.55 363.63 554.25 495H75.74999999999997Q97.5 363.63 175.79999999999998 304.74Q184.5 268.5 184.5 205.07999999999998C171.45 100.89 223.65 42 315 42Z","cx":315,"y":42,"w":435,"bot":495,"cy":187,"shape":"sil","faceFraction":0.43},"fields":[{"id":"quote","value":"إنّا لله وإنّا إليه راجعون\nويبقى الأثر الطيّب","x":518,"y":31,"size":21,"max":169,"color":"#fff5e2","shadow":true},{"id":"title","value":"ذكرى لا تغيب","x":300,"y":441,"size":30,"max":203,"color":"#fff7df","shadow":true},{"id":"name","value":"الاسم الكامل","x":300,"y":508,"size":47,"max":429,"color":"#fff9e7","shadow":true},{"id":"memory","value":"رحم الله من بقي أثره في قلوبنا","x":300,"y":569,"size":23,"max":401,"color":"#fff1d8","shadow":true},{"id":"closing","value":"في القلب تبقى الذكرى","x":300,"y":609,"size":21,"max":382,"color":"#f5cb80","shadow":true},{"id":"date","value":"سنة / شهر / يوم","x":300,"y":646,"size":20,"max":230,"color":"#fff3df","shadow":true}],"artwork":true,"echo":{"cx":517,"cy":252,"zoom":0.65,"opacity":0.48}},
{"id":"t02","name":"سماء الغروب","description":"سماء رمادية وصدى على اليسار واسم ذهبي","w":600,"h":642,"slot":{"path":"M311 24C391.85 24 438.05 80.03 426.5 179.16Q422.65 252.43 434.2 273.98Q515.05 330.01 522.75 455H99.24999999999997Q118.5 330.01 187.8 273.98Q195.5 239.5 195.5 179.16C183.95 80.03 230.15 24 311 24Z","cx":311,"y":24,"w":385,"bot":455,"cy":162,"shape":"sil","faceFraction":0.43},"fields":[{"id":"quote","value":"تبقى الذكرى في القلب\nوتبقى سيرتك الطيّبة معنا","x":506,"y":31,"size":22,"max":169,"color":"#fff5e2","shadow":true},{"id":"title","value":"رحمك الله","x":300,"y":417,"size":30,"max":203,"color":"#fff7df","shadow":true},{"id":"name","value":"الاسم الكامل","x":300,"y":468,"size":47,"max":429,"color":"#f9d48b","shadow":true},{"id":"memory","value":"رحم الله من بقي أثره في قلوبنا","x":300,"y":532,"size":23,"max":401,"color":"#fff1d8","shadow":true},{"id":"closing","value":"في القلب تبقى الذكرى","x":300,"y":600,"size":21,"max":382,"color":"#f5cb80","shadow":true},{"id":"date","value":"سنة / شهر / يوم","x":300,"y":564,"size":20,"max":230,"color":"#fff3df","shadow":true}],"artwork":true,"echo":{"cx":108,"cy":248,"zoom":0.64,"opacity":0.66}},
{"id":"t03","name":"ضياء المساء","description":"سماء زرقاء وتدرّج خوخي واسم كحلي","w":600,"h":658,"slot":{"path":"M188 44C274.1 44 323.3 103.93 311.0 209.96Q306.9 288.33000000000004 319.2 311.38Q405.3 371.31 413.5 505H-37.50000000000003Q-17.0 371.31 56.80000000000001 311.38Q65.0 274.5 65.0 209.96C52.69999999999999 103.93 101.9 44 188 44Z","cx":188,"y":44,"w":410,"bot":505,"cy":192,"shape":"sil","faceFraction":0.43},"fields":[{"id":"quote","value":"تبقى الذكرى ما بقي الودّ\nوما بقي في القلب أثر","x":470,"y":123,"size":24,"max":169,"color":"#142238","shadow":false},{"id":"title","value":"أثرٌ طيّب","x":474,"y":402,"size":30,"max":203,"color":"#fff7df","shadow":true},{"id":"name","value":"الاسم الكامل","x":474,"y":470,"size":47,"max":207,"color":"#10244a","shadow":false},{"id":"memory","value":"رحم الله من بقي أثره في قلوبنا","x":474,"y":535,"size":23,"max":211,"color":"#21162b","shadow":false},{"id":"closing","value":"في القلب تبقى الذكرى","x":474,"y":628,"size":21,"max":210,"color":"#8c373b","shadow":false},{"id":"date","value":"سنة / شهر / يوم","x":474,"y":568,"size":20,"max":230,"color":"#3d2136","shadow":false}],"artwork":true},
{"id":"t04","name":"القوس المذهّب","description":"قوس ذهبي على خلفية داكنة وورد عاجي","w":600,"h":840,"slot":{"path":"M62 588V252Q63 200 122 186Q132 152 184 151Q219 107 300 109Q381 107 416 151Q468 152 478 186Q537 200 538 252V588Z","cx":300,"y":111,"w":486.00000000000006,"bot":587,"cy":270,"shape":"scallop"},"fields":[{"id":"quote","value":"إنّا لله وإنّا إليه راجعون","x":300,"y":52,"size":33,"max":480,"color":"#f5d58e","shadow":true},{"id":"title","value":"في الذاكرة","x":300,"y":537,"size":34,"max":203,"color":"#1a1720","shadow":false},{"id":"name","value":"الاسم الكامل","x":300,"y":616,"size":58,"max":429,"color":"#f9d48b","shadow":true},{"id":"memory","value":"رحم الله من بقي أثره في قلوبنا","x":300,"y":700,"size":28,"max":401,"color":"#fff1d8","shadow":true},{"id":"closing","value":"في القلب تبقى الذكرى","x":300,"y":793,"size":26,"max":382,"color":"#f5cb80","shadow":true},{"id":"date","value":"سنة / شهر / يوم","x":300,"y":757,"size":26,"max":230,"color":"#fff3df","shadow":true}],"artwork":true},
{"id":"t05","name":"زرقة السماء","description":"سماء زرقاء وعلم وورد أحمر","w":600,"h":1010,"slot":{"path":"M307 146C404.86 146 460.78 227.9 446.79999999999995 372.79999999999995Q442.14 479.90000000000003 456.12 511.4Q553.98 593.3 563.3 776H50.69999999999999Q74.0 593.3 157.88 511.4Q167.20000000000002 461.0 167.20000000000002 372.79999999999995C153.22 227.9 209.14 146 307 146Z","cx":307,"y":146,"w":466,"bot":776,"cy":348,"shape":"sil","faceFraction":0.43},"fields":[{"id":"quote","value":"لن يغيب من بقي أثره\nفي قلوب من أحبّوه","x":300,"y":49,"size":34,"max":480,"color":"#fff5e2","shadow":true},{"id":"title","value":"في الذكرى","x":300,"y":692,"size":34,"max":203,"color":"#fff7df","shadow":true},{"id":"name","value":"الاسم الكامل","x":300,"y":770,"size":58,"max":429,"color":"#f9d48b","shadow":true},{"id":"memory","value":"رحم الله من بقي أثره في قلوبنا","x":300,"y":843,"size":28,"max":401,"color":"#fff1d8","shadow":true},{"id":"closing","value":"في القلب تبقى الذكرى","x":300,"y":891,"size":26,"max":382,"color":"#f5cb80","shadow":true},{"id":"date","value":"سنة / شهر / يوم","x":300,"y":942,"size":26,"max":230,"color":"#fff3df","shadow":true}],"artwork":true},
{"id":"t06","name":"ضوء الأفق","description":"سماء الغروب وعلم على اليمين","w":600,"h":1013,"slot":{"path":"M188 199C269.9 199 316.70000000000005 274.4 305.0 407.79999999999995Q301.1 506.40000000000003 312.8 535.4Q394.70000000000005 610.8 402.5 779H-26.50000000000003Q-7.0 610.8 63.2 535.4Q71.0 489.0 71.0 407.79999999999995C59.29999999999998 274.4 106.10000000000001 199 188 199Z","cx":188,"y":199,"w":390,"bot":779,"cy":385,"shape":"sil","faceFraction":0.43},"fields":[{"id":"quote","value":"رحم الله من غاب عنّا\nوبقي أثره في قلوبنا","x":441,"y":48,"size":29,"max":245,"color":"#fff5e2","shadow":true},{"id":"title","value":"في الذاكرة","x":300,"y":700,"size":34,"max":203,"color":"#fff7df","shadow":true},{"id":"name","value":"الاسم الكامل","x":300,"y":772,"size":58,"max":429,"color":"#f9d48b","shadow":true},{"id":"memory","value":"رحم الله من بقي أثره في قلوبنا","x":300,"y":844,"size":28,"max":401,"color":"#fff1d8","shadow":true},{"id":"closing","value":"في القلب تبقى الذكرى","x":300,"y":889,"size":26,"max":382,"color":"#f5cb80","shadow":true},{"id":"date","value":"سنة / شهر / يوم","x":300,"y":944,"size":26,"max":230,"color":"#fff3df","shadow":true}],"artwork":true},
{"id":"t07","name":"شرفة الجبل","description":"جبال ولوحة عاجية في الأعلى","w":600,"h":1010,"slot":{"path":"M305 159C397.4 159 450.20000000000005 239.21 437.0 381.12Q432.6 486.01 445.8 516.8599999999999Q538.2 597.0699999999999 547.0 776H62.99999999999997Q85.0 597.0699999999999 164.2 516.8599999999999Q173.0 467.5 173.0 381.12C159.79999999999998 239.21 212.60000000000002 159 305 159Z","cx":305,"y":159,"w":440,"bot":776,"cy":356,"shape":"sil","faceFraction":0.43},"fields":[{"id":"quote","value":"رحم الله روحًا تركت أثرًا طيّبًا","x":300,"y":49,"size":28,"max":480,"color":"#1c1821","shadow":false},{"id":"title","value":"في الذكرى","x":300,"y":699,"size":34,"max":203,"color":"#fff7df","shadow":true},{"id":"name","value":"الاسم الكامل","x":300,"y":771,"size":58,"max":429,"color":"#f9d48b","shadow":true},{"id":"memory","value":"رحم الله من بقي أثره في قلوبنا","x":300,"y":846,"size":28,"max":401,"color":"#fff1d8","shadow":true},{"id":"closing","value":"في القلب تبقى الذكرى","x":300,"y":888,"size":26,"max":382,"color":"#f5cb80","shadow":true},{"id":"date","value":"سنة / شهر / يوم","x":300,"y":941,"size":26,"max":230,"color":"#fff3df","shadow":true}],"artwork":true},
{"id":"t08","name":"قوس اللؤلؤ","description":"قوس جانبي وعمارة يمنية وورد عاجي","w":600,"h":1013,"slot":{"path":"M8 695V236Q9 111 185 17Q363 111 363 236V695Z","cx":185,"y":114,"w":366,"bot":743,"cy":297,"shape":"arch"},"fields":[{"id":"quote","value":"إنّا لله وإنّا إليه راجعون\n\nرحم الله من بقي أثره\nفي قلوب من أحبّوه","x":460,"y":70,"size":35,"max":218,"color":"#f5d58e","shadow":true},{"id":"title","value":"في الذاكرة","x":300,"y":647,"size":34,"max":203,"color":"#fff7df","shadow":true},{"id":"name","value":"الاسم الكامل","x":300,"y":716,"size":58,"max":429,"color":"#f9d48b","shadow":true},{"id":"memory","value":"رحم الله من بقي أثره في قلوبنا","x":300,"y":807,"size":28,"max":401,"color":"#fff1d8","shadow":true},{"id":"closing","value":"في القلب تبقى الذكرى","x":300,"y":886,"size":26,"max":382,"color":"#f5cb80","shadow":true},{"id":"date","value":"سنة / شهر / يوم","x":300,"y":942,"size":26,"max":230,"color":"#fff3df","shadow":true}],"artwork":true},
{"id":"t09","name":"ضوء السحاب","description":"سحب فاتحة وكتابة داكنة","w":600,"h":1010,"slot":{"path":"M187 196C269.95 196 317.35 270.75 305.5 403.0Q301.55 500.75 313.4 529.5Q396.35 604.25 404.25 771H-30.25000000000003Q-10.5 604.25 60.599999999999994 529.5Q68.5 483.5 68.5 403.0C56.650000000000006 270.75 104.05 196 187 196Z","cx":187,"y":196,"w":395,"bot":771,"cy":380,"shape":"sil","faceFraction":0.43},"fields":[{"id":"quote","value":"إنّا لله وإنّا إليه راجعون\n\nرحمك الله رحمةً واسعة\nوأسكنك فسيح جنّاته","x":417,"y":63,"size":32,"max":245,"color":"#1c1821","shadow":false},{"id":"title","value":"في الذكرى","x":300,"y":687,"size":34,"max":203,"color":"#fff7df","shadow":true},{"id":"name","value":"الاسم الكامل","x":300,"y":762,"size":58,"max":429,"color":"#f9d48b","shadow":true},{"id":"memory","value":"رحم الله من بقي أثره في قلوبنا","x":300,"y":838,"size":28,"max":401,"color":"#fff1d8","shadow":true},{"id":"closing","value":"في القلب تبقى الذكرى","x":300,"y":883,"size":26,"max":382,"color":"#f5cb80","shadow":true},{"id":"date","value":"سنة / شهر / يوم","x":300,"y":939,"size":26,"max":230,"color":"#fff3df","shadow":true}],"artwork":true},
{"id":"t10","name":"حجر وذهب","description":"عمارة حجرية ولوحة عاجية في الأعلى","w":600,"h":1013,"slot":{"path":"M306 158C399.87 158 453.51 238.73000000000002 440.1 381.56Q435.63 487.13 449.03999999999996 518.18Q542.9100000000001 598.91 551.85 779H60.14999999999998Q82.5 598.91 162.96 518.18Q171.9 468.5 171.9 381.56C158.48999999999998 238.73000000000002 212.13 158 306 158Z","cx":306,"y":158,"w":447,"bot":779,"cy":357,"shape":"sil","faceFraction":0.43},"fields":[{"id":"quote","value":"رحم الله من ترك فينا ذكرى طيّبة\nلا تغيب مع الأيام","x":300,"y":50,"size":27,"max":480,"color":"#1c1821","shadow":false},{"id":"title","value":"ذكرى لا تغيب","x":300,"y":700,"size":34,"max":203,"color":"#fff7df","shadow":true},{"id":"name","value":"الاسم الكامل","x":300,"y":772,"size":58,"max":429,"color":"#f9d48b","shadow":true},{"id":"memory","value":"رحم الله من بقي أثره في قلوبنا","x":300,"y":844,"size":28,"max":401,"color":"#fff1d8","shadow":true},{"id":"closing","value":"في القلب تبقى الذكرى","x":300,"y":890,"size":26,"max":382,"color":"#f5cb80","shadow":true},{"id":"date","value":"سنة / شهر / يوم","x":300,"y":944,"size":26,"max":230,"color":"#fff3df","shadow":true}],"artwork":true},
{"id":"sample01","name":"أثر الذكرى","description":"صورتان متطابقتان، ولوحة سوداء مذهّبة","w":600,"h":660,"slot":{"path":"M315 5C352 2 394 15 403 52C414 87 399 140 399 165C398 197 386 221 375 241C396 268 445 282 464 315C487 344 513 391 531 455L26 455C37 427 50 381 69 351C92 316 127 293 169 280C193 271 205 255 223 236C217 217 215 191 221 169C217 125 211 85 223 49C238 16 272 7 315 5Z","cx":315,"cy":151,"y":5,"w":480,"bot":455,"shape":"sil","faceFraction":0.33},"echo":{"cx":528,"cy":278,"zoom":0.535,"opacity":0.65},"fields":[{"id":"quote","value":"إنا لله وإنا إليه راجعون\nفي القلب تبقى الذكرى\nوفي الدعاء يبقى الوصل\nرحم الله من نحبّ","x":518,"y":18,"size":23,"max":153,"color":"#fdf9ec","shadow":true},{"id":"citation","value":"دعاء وذكرى","x":518,"y":154,"size":17,"max":142,"color":"#f6eee0","shadow":true},{"id":"title","value":"في الذكرى","x":300,"y":422,"size":46,"max":296,"color":"#fff9ec","shadow":true},{"id":"name","value":"الاسم الكامل","x":300,"y":494,"size":62,"max":446,"color":"#fffdf4","shadow":true},{"id":"memory","value":"رحم الله من بقي أثره في قلوبنا","x":300,"y":561,"size":33,"max":489,"color":"#fff9ed","shadow":true},{"id":"place","value":"المكان","x":300,"y":599,"size":38,"max":152,"color":"#eeb972","shadow":true},{"id":"date","value":"سنة / شهر / يوم","x":300,"y":635,"size":29,"max":335,"color":"#fff8e9","shadow":true}]}];

// Work in poster coordinates so the touch anchor agrees with preview and export.
function bindPhotoGestures(canvas, { size, getPose, clampScale, setPose, begin, end }) {
  const surface = canvas.parentElement;
  const points = new Map();
  let start = null;
  let moved = false;
  const point = (event) => {
    const rect = canvas.getBoundingClientRect();
    return { x: (event.clientX - rect.left) * size.w / rect.width,
      y: (event.clientY - rect.top) * size.h / rect.height,
      sx: event.clientX, sy: event.clientY };
  };
  const measure = () => {
    const [a, b] = points.values();
    if (!b) return { x: a.x, y: a.y, distance: 0 };
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2,
      distance: Math.hypot(a.sx - b.sx, a.sy - b.sy) };
  };
  const rebase = () => {
    const pose = getPose();
    start = points.size && pose ? { ...measure(), pose: { ...pose } } : null;
  };
  const stop = (event) => {
    if (event.type==='lostpointercapture' && event.target!==surface) return;
    if (!points.delete(event.pointerId)) return;
    rebase();
    if (!points.size) end(moved);
  };
  surface.addEventListener('pointerdown', (event) => {
    const hit = event.target.closest('.poster-hit');
    if ((event.target !== canvas && !hit) || !getPose() || event.button !== 0 || points.size >= 2 ||
      (event.pointerType !== 'touch' && points.size) ||
      [...points.values()].some((p) => p.type !== event.pointerType)) return;
    if (!hit) surface.setPointerCapture(event.pointerId);
    if (!points.size) { moved = false; begin(); }
    points.set(event.pointerId, { ...point(event), type: event.pointerType });
    rebase();
  });
  surface.addEventListener('pointermove', (event) => {
    if (!start || !points.has(event.pointerId) || !getPose()) return;
    points.set(event.pointerId, { ...point(event), type: event.pointerType });
    const { x, y, distance } = measure();
    const pose = start.pose;
    // Near-coincident pointers cannot define a stable scale. Start scaling once apart.
    if (points.size === 2 && start.distance < 6 && distance >= 6) { rebase(); return; }
    const factor = start.distance >= 6 ? distance / start.distance : 1;
    const scale = clampScale(pose.scale * factor);
    const ratio = scale / pose.scale;
    if (!moved && points.size === 1 && Math.hypot(x-start.x,y-start.y)<8) return;
    if (x === start.x && y === start.y && ratio === 1) return;
    if (!moved) for (const id of points.keys()) if (!surface.hasPointerCapture(id)) surface.setPointerCapture(id);
    moved = true;
    setPose({ ...pose, scale, x: x + (pose.x - start.x) * ratio,
      y: y + (pose.y - start.y) * ratio });
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    surface.addEventListener(type, stop);
  surface.addEventListener('click',event=>{if(event.detail && moved && event.target.closest('.poster-hit')) {event.preventDefault();event.stopImmediatePropagation();}},true);
  return () => {
    const ids = [...points.keys()];
    points.clear(); start = null; moved = false;
    for (const id of ids) if (surface.hasPointerCapture(id)) surface.releasePointerCapture(id);
  };
}

var Gj = {
  spark:
    "M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2ZM20 14v6m-3-3h6M4 15v5m-2-2.5h4",
  grid: "M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z",
  image: "M3 4h18v16H3zM3 17l5-5 4 4 3-3 6 5M16 8h.01",
  right: "M4 12h16m-6-6 6 6-6 6",
  left: "M20 12H4m6-6-6 6 6 6",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
  lock: "M5 10h14v11H5zm3 0V7a4 4 0 0 1 8 0v3",
  text: "M4 8V4h16v4M12 4v16m-4 0h8",
  move: "M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3",
  scan: "M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5m4-3h10M9 8h.01M15 8h.01",
  upload: "M12 17V5m-5 5 5-5 5 5M4 16v5h16v-5",
  mount: "M2 20l7-12 4 6 3-4 6 10z",
  layers: "m12 3 9 5-9 5-9-5 9-5zm-9 9 9 5 9-5M3 16l9 5 9-5",
  dots: "M5 12h.01m7 0h.01m7 0h.01",
  eye: "M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  check: "m5 12 4 4L19 6",
  chev: "m14 6-6 6 6 6",
  minus: "M5 12h14",
  plus: "M5 12h14m-7-7v14",
  rotate: "M20 11a8 8 0 1 0-2 6M20 5v6h-6",
  pencil: "m4 16 13-13 4 4L8 20l-5 1 1-5zm10-10 4 4",
};
var v0 = new Map(),
  v2 = Promise.all(
    ["700 48px Naskh", "700 26px Arabic", "400 18px Arabic"].map((I) =>
      document.fonts.load(I),
    ),
  );
function xj(I) {
  if (!v0.has(I)) {
    let i = new Promise((M, N) => {
      let j = new Image();
      (j.onload = () => M(j)),
        (j.onerror = () => N(Error("Template image unavailable"))),
        (j.src = I);
    });
    v0.set(I, i), i.catch(() => v0.delete(I));
  }
  return v0.get(I);
}
const templateArtwork = new Map();
function readArtwork(id) {
  if (!templateArtwork.has(id)) {
    const pending = fetch(`art-${id}.json?v=20261218f`, { credentials: 'same-origin' }).then(response => {
      if (!response.ok) throw new Error('Template artwork unavailable');
      return response.json();
    });
    templateArtwork.set(id, pending);
    pending.catch(() => templateArtwork.delete(id));
  }
  return templateArtwork.get(id);
}
async function OM(I) {
  const {background, foreground, scene: scenery} = await readArtwork(I.id);
  let [i, M, scene] = await Promise.all([xj(background), xj(foreground), scenery ? xj(scenery) : null, v2]);
  const slot = new Path2D(I.slot.path);
  let echo = null;
  if (I.echo) {
    const { cx, cy, zoom } = I.echo;
    echo = new Path2D();
    echo.addPath(slot, new DOMMatrix().translate(cx, cy).scale(zoom).translate(-I.slot.cx, -I.slot.cy));
  }
  return { bg: i, fg: M, scene, slot, echo };
}
function rM(I, i) {
  return [
    Math.round((I.w * i) / Math.max(I.w, I.h)),
    Math.round((I.h * i) / Math.max(I.w, I.h)),
  ];
}
function J0(I, i) {
  let M = I.slot;
  return {
    x: M.cx,
    y: (M.y + M.bot) / 2,
    scale: Math.max(M.w / i.width, (M.bot - M.y) / i.height),
  };
}
function tj(I, i, M) {
  if (!M || M.width < 5 || M.height < 5) return J0(I, i);
  let N = I.slot,
    j = N.faceFraction ?? (N.shape === "sil" ? 0.45 : 0.5),
    g = Math.min(
      3.5 * Math.max(N.w / i.width, (N.bot - N.y) / i.height),
      (N.w * j) / M.width,
    ),
    S = M.originX + M.width * 0.5 - i.width * 0.5,
    c = M.originY + M.height * 0.5 - i.height * 0.5;
  return { x: N.cx - S * g, y: N.cy - c * g, scale: g, angle: 0 };
}
function J2(I, i, M, N) {
  I.save(),
    I.clip(M),
    (I.fillStyle = "rgba(18,25,46,.83)"),
    I.fillRect(0, 0, N.w, N.h),
    (I.strokeStyle = "rgba(250,228,183,.15)"),
    (I.lineWidth = 1);
  for (let D = -N.h; D < N.w; D += 15)
    I.beginPath(), I.moveTo(D, N.h), I.lineTo(D + N.h, 0), I.stroke();
  I.restore(),
    I.save(),
    (I.strokeStyle = "#f0d69d"),
    (I.lineWidth = 2),
    (I.globalAlpha = 0.7),
    I.setLineDash([4, 5]),
    I.stroke(M),
    I.restore();
  let j = 68,
    g = 68,
    S = i.cx - j / 2,
    c = i.cy - g / 2;
  I.save(),
    I.translate(S, c),
    (I.lineWidth = 2.3),
    (I.strokeStyle = "#ffdda1"),
    (I.lineCap = "round"),
    I.stroke(
      new Path2D(
        "M8 20V8h12m28 0h12v12M8 48v12h12m28 0h12V48M56 30v13m-6-6.5h12M39 26a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 51q2-14 15-14t15 14",
      ),
    ),
    I.restore();
}
// Keep the written date (including script) intact unless the numeric ordering
// is clear. Arabic-Indic digits do not define the line's direction by themselves.
function memorialDate(value) {
  const raw = value.trim();
  const groups = /^([0-9٠-٩۰-۹]{1,4})\s*([/.-])\s*([0-9٠-٩۰-۹]{1,2})\s*\2\s*([0-9٠-٩۰-۹]{1,4})$/u.exec(raw);
  if (!groups) return {text:value};
  const [first, mid, last] = [groups[1],groups[3],groups[4]];
  const number = text => Number(text.replace(/[٠-٩۰-۹]/gu, digit => String(digit.charCodeAt(0)&15)));
  let y,m,d;
  if (first.length === 4 && last.length <= 2) [y,m,d] = [first,mid,last];
  else if (last.length === 4 && first.length <= 2) {
    if (number(first) <= 12 && number(mid) <= 12 && number(first) !== number(mid)) return {text:value, check:true};
    if (number(mid) > 12 && number(first) <= 12) [y,m,d] = [last,first,mid];
    else [y,m,d] = [last,mid,first];
  } else return {text:value, check:true};
  const yy=number(y), mm=number(m), dd=number(d);
  const leap = yy%4===0 && (yy%100!==0 || yy%400===0);
  const monthDays = [31,leap?29:28,31,30,31,30,31,31,30,31,30,31];
  if (yy<1 || dd<1 || !(dd<=monthDays[mm-1])) return {text:value, check:true};
  return {text:`${y}/${m}/${d}`, numeric:true};
}
function uj(I, i, M) {
  if (!M?.trim()) return;
  const date = i.id === "date" ? memorialDate(M) : null;
  if (date) M = date.text;
  let lines = M.trim().split(/\r?\n/u);
  if (i.shadow === undefined) lines = lines.filter(Boolean);
  let N = lines.slice(0, i.id === "quote" ? 4 : 1);
  if (!N.length) return;
  let j = i.size * 0.92;
  I.save(),
    (I.direction = date?.numeric || /^\s*[\d٠-٩۰-۹]/u.test(N[0]) ? "ltr" : "rtl"),
    (I.textAlign = "center"),
    (I.textBaseline = "middle"),
    (I.fillStyle = i.color),
    (I.font = `700 ${i.size}px ${i.id === "date" ? "Arabic" : "Naskh"}`),
    !(i.shadow ?? !["#19233b","#101e35","#3f2730","#302b2f","#152039","#282539","#733c37","#2e2b37"].includes(i.color)) ||
      ((I.shadowColor = "#15131d"),
      (I.shadowBlur = i.size * 0.115),
      (I.shadowOffsetY = 1));
  for (let g = 0; g < N.length; g++) {
    let S = N[g].trim();
    if (!S) continue;
    if (date?.numeric) S = "\u2066" + S + "\u2069";
    let c = i.size,
      D = I.measureText(S).width;
    D > i.max &&
      ((c = Math.max(9, Math.floor((i.size * i.max) / D))),
      (I.font = `700 ${c}px ${i.id === "date" ? "Arabic" : "Naskh"}`)),
      I.fillText(S, i.x, i.y + g * j, i.max);
  }
  I.restore();
}
const echoMonochrome = new WeakMap();
const echoBuffers = new WeakMap();
function monoPhoto(photo) {
  if (echoMonochrome.has(photo)) return echoMonochrome.get(photo);
  const canvas = document.createElement('canvas');
  const scale = Math.min(1, 1050 / Math.max(photo.width, photo.height));
  canvas.width = Math.max(1, Math.round(photo.width * scale));
  canvas.height = Math.max(1, Math.round(photo.height * scale));
  const ctx = canvas.getContext('2d', {willReadFrequently: true});
  ctx.drawImage(photo, 0, 0, canvas.width, canvas.height);
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < data.data.length; i += 4) {
    const value = .2126 * data.data[i] + .7152 * data.data[i+1] + .0722 * data.data[i+2];
    data.data[i] = 25 + value * .73;
    data.data[i+1] = 38 + value * .73;
    data.data[i+2] = 55 + value * .71;
  }
  ctx.putImageData(data, 0, 0);
  echoMonochrome.set(photo, canvas);
  return canvas;
}
function paintPhoto(ctx, photo, pose, bitmap = photo) {
  const w = photo.width * pose.scale, h = photo.height * pose.scale;
  ctx.save();
  ctx.translate(pose.x, pose.y);
  ctx.rotate((pose.angle || 0) * Math.PI / 180);
  ctx.drawImage(bitmap, -w/2, -h/2, w, h);
  ctx.restore();
}
function drawEcho(target, ctx, template, assets, photo, pose) {
  const { echo, slot, w, h } = template;
  let layer = echoBuffers.get(target);
  if (!layer) { layer = document.createElement('canvas'); echoBuffers.set(target, layer); }
  const w0 = Math.min(target.width, 1200), h0 = Math.round(w0 * h / w);
  if (layer.width !== w0 || layer.height !== h0) { layer.width = w0; layer.height = h0; }
  const draw = layer.getContext('2d');
  draw.setTransform(w0/w, 0, 0, h0/h, 0, 0);
  draw.clearRect(0, 0, w, h);
  draw.imageSmoothingQuality = 'high';
  draw.save();
  draw.clip(assets.echo);
  draw.translate(echo.cx, echo.cy);
  draw.scale(echo.zoom, echo.zoom);
  draw.translate(-slot.cx, -slot.cy);
  paintPhoto(draw, photo, pose, monoPhoto(photo));
  draw.restore();
  const fade = draw.createLinearGradient(0, echo.cy - 95, 0, echo.cy + 180);
  fade.addColorStop(0, 'rgba(0,0,0,.82)');
  fade.addColorStop(.42, 'rgba(0,0,0,1)');
  fade.addColorStop(.77, 'rgba(0,0,0,.72)');
  fade.addColorStop(1, 'rgba(0,0,0,0)');
  draw.save(); draw.globalCompositeOperation = 'destination-in'; draw.fillStyle = fade; draw.fillRect(0, 0, w, h); draw.restore();
  ctx.save(); ctx.globalAlpha = echo.opacity; ctx.drawImage(layer, 0, 0, w, h); ctx.restore();
}
function emptySample(ctx, clip, x, y, text, faint = false) {
  ctx.save();
  ctx.fillStyle = faint ? 'rgba(17,32,49,.17)' : 'rgba(12,28,43,.41)';
  ctx.fill(clip);
  ctx.strokeStyle = faint ? 'rgba(247,225,186,.64)' : 'rgba(255,235,199,.57)';
  ctx.lineWidth = 1.55; ctx.setLineDash([3,5]); ctx.stroke(clip);
  ctx.restore();
  if (!text) return;
  uj(ctx,{id:'date',x,y:y+14,size:faint ? 16:21,max:faint?92:185,color:'#fff2cf',shadow:true},faint?'صدى الصورة':'أضف صورة هنا');
}
function h0(
  I,
  i,
  M,
  {
    fields: N = {},
    editing = null,
    photo: j = null,
    pose: g = null,
    placeholder: S = !0,
    slotLabel: c = !1,
    pixelSize: D = 850,
  } = {},
) {
  let [T, y] = rM(i, D);
  I.width !== T && (I.width = T), I.height !== y && (I.height = y);
  let z = I.getContext("2d", { alpha: !1 });
  if (
    (z.setTransform(T / i.w, 0, 0, y / i.h, 0, 0),
    (z.imageSmoothingQuality = "high"),
    M.scene && z.drawImage(M.scene, 0, 0, i.w, i.h),
    z.drawImage(M.bg, 0, 0, i.w, i.h),
    j && g)
  ) {
    if (M.echo) drawEcho(I, z, i, M, j, g);
  } else if (S) {
    if (M.echo) {
      emptySample(z, M.echo, i.echo.cx, i.echo.cy, c, true);
      emptySample(z, M.slot, i.slot.cx, i.slot.cy, c);
    } else {
      J2(z, i.slot, M.slot, i);
      if (c) uj(z, { id:'date', x:i.slot.cx, y:i.slot.cy+54, size:19, max:127, color:'#f3d9a8'}, 'مكان الصورة');
    }
  }
  if (!i.artwork) z.drawImage(M.fg, 0, 0, i.w, i.h);
  // Float the main photo above the template artwork. Editable text stays readable
  // above it, and the canvas itself bounds what appears in preview and export.
  if (j && g) paintPhoto(z, j, g);
  if (i.artwork) z.drawImage(M.fg, 0, 0, i.w, i.h);
  for (let L of i.fields) if (L.id !== editing) uj(z, L, N[L.id] ?? L.value);
}
var Li = document.querySelector("#app"),
  o0 = !1,
  Yc = {
    quote:
      "\u0627\u0644\u0639\u0628\u0627\u0631\u0629 \u0627\u0644\u0639\u0644\u0648\u064A\u0629",
    title: "عنوان القالب",
    citation: "سطر أسفل العبارة العلوية",
    place: "المكان",
    name: "\u0627\u0644\u0627\u0633\u0645",
    memory:
      "\u0639\u0628\u0627\u0631\u0629 \u0627\u0644\u0630\u0643\u0631\u0649",
    closing: "\u0633\u0637\u0631 \u0625\u0636\u0627\u0641\u064A",
    date: "تاريخ الاستشهاد",
  },
  C2 = `<div class="brand"><span class="brand-icon">${jI("spark", 24)}</span><div><strong>\u0623\u062B\u0631</strong><small>\u0627\u0633\u062A\u0648\u062F\u064A\u0648 \u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0635\u0648\u0631</small></div></div>`,
  Tj =
    '<span class="preview-label"><i></i> \u0646\u0633\u062E\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629</span>',
  Lj = (I) =>
    new Intl.NumberFormat("ar-u-nu-arab", { useGrouping: !1 }).format(I);
function jI(I, i = 20) {
  return `<svg width="${i}" height="${i}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${Gj[I]}"/></svg>`;
}
function Hc(I) {
  (!o0 ||
    !window.confirm ||
    window.confirm(
      "\u062A\u063A\u064A\u064A\u0631\u0627\u062A\u0643 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0634\u0627\u0634\u0629 \u0644\u0627 \u062A\u064F\u062D\u0641\u0638 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627. \u0647\u0644 \u062A\u0631\u064A\u062F \u0627\u0644\u0631\u062C\u0648\u0639 \u0625\u0644\u0649 \u0627\u0644\u0642\u0648\u0627\u0644\u0628\u061F",
    )) &&
    I();
}
function zj(I) {
  let i = new URL(location.href);
  return (
    (i.search = ""),
    I && i.searchParams.set("template", I),
    `${i.pathname}${i.search}`
  );
}
function k2(I, i = !0) {
  history.pushState(null, "", zj(I)), Zj(i);
}
var E2 = (I, i) =>
  I.addEventListener("click", (M) => {
    M.metaKey ||
      M.ctrlKey ||
      M.shiftKey ||
      M.altKey ||
      M.button !== 0 ||
      (M.preventDefault(), i());
  });
function o2(I) {
  let i = Li.querySelector("h1");
  i && ((i.tabIndex = -1), I && i.focus({ preventScroll: !0 }));
}
let galleryObserver = null;
function Uc(I) {
  galleryObserver?.disconnect();
  (o0 = !1),
    (document.body.className = "gallery-page"),
    (document.title =
      "\u0642\u0648\u0627\u0644\u0628 \u0627\u0644\u0634\u0647\u062F\u0627\u0621 | \u0623\u062B\u0631"),
    (Li.innerHTML = `<div class="layout"><aside class="sidebar">${C2}<div class="side-label">\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u0639\u0645\u0644</div><div class="navitem">${jI("grid", 18)} \u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u0642\u0648\u0627\u0644\u0628</div><div class="side-label side-two">\u0627\u0644\u0623\u0642\u0633\u0627\u0645</div><div class="subnav"><b></b> \u0642\u0648\u0627\u0644\u0628 \u0627\u0644\u0634\u0647\u062F\u0627\u0621</div><div class="sidefoot">${jI("layers", 17)} \u0642\u0633\u0645 \u0648\u0627\u062D\u062F \u0644\u0644\u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u0623\u0648\u0644\u0649</div></aside><div class="gallery"><header class="mobile gallery-top">${C2}${Tj}</header><header class="desktop gallery-header"><span>\u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u0642\u0648\u0627\u0644\u0628 ${jI("chev", 14)} <b>\u0642\u0648\u0627\u0644\u0628 \u0627\u0644\u0634\u0647\u062F\u0627\u0621</b></span>${Tj}</header><div class="gallery-inner"><section class="hero"><div class="herocopy"><span class="eyebrow"><b></b> \u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u0642\u0648\u0627\u0644\u0628 <span class="sep"></span> \u0627\u0644\u0642\u0633\u0645 \u0627\u0644\u062A\u062C\u0631\u064A\u0628\u064A</span><h1>\u0642\u0648\u0627\u0644\u0628 \u0627\u0644\u0634\u0647\u062F\u0627\u0621</h1><p>\u0627\u062E\u062A\u0631 \u0642\u0627\u0644\u0628\u064B\u0627 \u062A\u0630\u0643\u0627\u0631\u064A\u064B\u0627\u060C \u0648\u0623\u0636\u0641 \u0635\u0648\u0631\u0629 \u0648\u0639\u062F\u0651\u0644 \u0627\u0644\u0646\u0635 \u0628\u0645\u0627 \u064A\u0646\u0627\u0633\u0628\u0643.</p></div><div aria-hidden="true" class="heroart"><div></div><div></div><div></div><span>${jI("spark", 56)}</span></div></section><div class="gallery-title"><div><h2>\u0627\u062E\u062A\u0631 \u062A\u0635\u0645\u064A\u0645\u0643</h2><p>\u0643\u0644 \u0642\u0627\u0644\u0628 \u064A\u0628\u062F\u0623 \u0628\u0645\u0643\u0627\u0646 \u0635\u0648\u0631\u0629 \u0641\u0627\u0631\u063A \u0648\u0646\u0635\u0648\u0635 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0639\u062F\u064A\u0644.</p></div><span class="num">${Lj(T0.length)} \u0642\u0648\u0627\u0644\u0628</span></div><div class="cards">${T0.map((M) => `<article class="card"><div class="cardart"><canvas aria-label="\u0645\u0639\u0627\u064A\u0646\u0629 ${M.name}" width="${M.w}" height="${M.h}" role="img"></canvas></div><div class="cardbody"><h3>${M.name}</h3><p>${M.description}</p><a class="outline" data-template="${M.id}" href="${zj(M.id)}">\u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0642\u0627\u0644\u0628 ${jI("left", 15)}</a></div></article>`).join("")}</div><div class="gallery-foot">${jI("image", 17)} \u0642\u0648\u0627\u0644\u0628 \u062A\u0630\u0643\u0627\u0631\u064A\u0629 \u0628\u0644\u0627 \u0635\u0648\u0631 \u0623\u0648 \u0628\u064A\u0627\u0646\u0627\u062A \u0634\u062E\u0635\u064A\u0629</div><footer class="site-footer" aria-label="حقوق الموقع والمطوّر"><div class="footer-credit"><span class="footer-mark" aria-hidden="true">${jI("spark",19)}</span><p>تم تطوير هذا الموقع من قبل المبرمج <strong>ثابت الذعمري</strong></p></div><p class="footer-rights">جميع الحقوق محفوظة</p></footer></div></div></div>`),
    o2(I);
  const canvases = [...Li.querySelectorAll(".cardart canvas")];
  const drawCard = (canvas, index) => {
    const template = T0[index];
    OM(template).then(assets => {
      if (canvas.isConnected) h0(canvas, template, assets, { pixelSize: 520 });
    }).catch(() => {
      if (!canvas.isConnected) return;
      const message = document.createElement("p");
      message.className = "load-error";
      message.textContent = "لم تُحمّل المعاينة";
      canvas.replaceWith(message);
    });
  };
  if ("IntersectionObserver" in globalThis) {
    const positions = new Map(canvases.map((canvas, index) => [canvas, index]));
    galleryObserver = new IntersectionObserver((entries, observer) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (target.isConnected) drawCard(target, positions.get(target));
      }
    }, { rootMargin: "320px 0px" });
    canvases.forEach(canvas => galleryObserver.observe(canvas));
  } else canvases.forEach(drawCard);
  Li.querySelectorAll("[data-template]").forEach(link => E2(link, () => k2(link.dataset.template)));

}
let closePoster = () => {}, photoPop = null;
function Cc(I, i) {
  galleryObserver?.disconnect();
  (o0 = !1),
    (document.body.className = "editor-page"),
    (document.title = `${I.name} | \u0623\u062B\u0631`);
  let M = (() => {
      let l = I.w,
        P = I.h;
      for (; P; ) {
        let B = l % P;
        (l = P), (P = B);
      }
      return I.w / l <= 20 && I.h / l <= 30 ? `${I.w / l}:${I.h / l}` : "";
    })(),
    N = rM(I, 2400).join(" \xD7 "),
    g = `<button class="primary download" type="button" disabled>${jI("download", 18)}<span>\u062A\u0646\u0632\u064A\u0644 \u0628\u062C\u0648\u062F\u0629 \u0639\u0627\u0644\u064A\u0629</span></button>`;
  (Li.innerHTML = `<header class="editor-head"><div class="editor-name"><span class="brand-icon desktop">${jI("spark", 23)}</span><a class="icon-btn back" href="${zj()}" aria-label="\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0642\u0648\u0627\u0644\u0628">${jI("right", 19)}</a><div><h1>\u0645\u062D\u0631\u0651\u0631 \u0627\u0644\u062A\u0635\u0645\u064A\u0645</h1><div class="subhead">${I.name} <i></i> \u0642\u0648\u0627\u0644\u0628 \u0627\u0644\u0634\u0647\u062F\u0627\u0621</div></div></div><div class="editor-actions">${Tj}<div class="desktop">${g}</div></div></header><div class="editor-body"><div class="editor-caption desktop"><span>\u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u0642\u0648\u0627\u0644\u0628 ${jI("chev", 14)} ${I.name}</span><span class="export-note"><bdi dir="ltr">${N}</bdi> \xB7 PNG</span></div><div class="workbench"><section class="canvas"><div class="canvas-head"><div>${jI("eye", 17)} \u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0642\u0627\u0644\u0628</div><bdi dir="ltr">${M || N}</bdi></div><div class="canvas-inner"><canvas id="art" width="${I.w}" height="${I.h}" aria-label="\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0642\u0627\u0644\u0628. \u0627\u0633\u062A\u062E\u062F\u0645 \u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0623\u0633\u0647\u0645 \u0644\u062A\u062D\u0631\u064A\u0643 \u0635\u0648\u0631\u062A\u0643." tabindex="0" aria-describedby="gesture-hint"></canvas><div id="poster-interactive" class="poster-interactive">${spinner("poster-progress")}</div></div><div id="photo-quick" class="photo-quick" hidden aria-label="حجم الصورة ودورانها"><button type="button" id="quick-in" aria-label="تكبير الصورة">${jI("plus",16)}</button><button type="button" id="quick-out" aria-label="تصغير الصورة">${jI("minus",16)}</button><button type="button" id="quick-rotate" aria-label="تدوير الصورة ٩٠ درجة">${jI("rotate",17)}</button></div><p id="gesture-hint" class="gesture-hint">${I.echo ? "الصورتان من الملف نفسه. " : ""}اسحب بإصبع واحد، وكبّر أو صغّر بإصبعين. مرّر خارج اللوحة لتحريك الصفحة.</p><p class="poster-help">${jI("pencil",14)} اضغط على النص أو التاريخ داخل القالب لتعديله.</p><div class="canvas-foot"><span>${jI("layers", 15)} ${I.name}</span><button id="reset" class="micro" type="button" disabled>\u0625\u0639\u0627\u062F\u0629 \u0636\u0628\u0637 \u0627\u0644\u0635\u0648\u0631\u0629</button></div></section><div class="toolbox"><section class="tool-section photopanel"><div class="section-head"><div class="tool-num">\u0661</div><div><h2>\u0627\u0644\u0635\u0648\u0631\u0629</h2><p>\u0623\u0636\u0641 \u0635\u0648\u0631\u0629 \u0645\u0646 \u062C\u0647\u0627\u0632\u0643. \u064A\u0641\u0636\u0651\u0644 \u0648\u062C\u0647 \u0648\u0627\u0636\u062D \u0648\u0645\u0642\u0627\u0628\u0644 \u0644\u0644\u0643\u0627\u0645\u064A\u0631\u0627.</p></div></div><input type="file" id="file" class="sr-only" tabindex="-1" accept="image/png,image/jpeg,image/webp" aria-label="\u0627\u062E\u062A\u064A\u0627\u0631 \u0635\u0648\u0631\u0629 \u0645\u0646 \u062C\u0647\u0627\u0632\u0643"><div class="photoactions" role="group" aria-label="إضافة الصورة وضبط الوجه"><button id="pick" type="button" class="upload">${jI("upload", 18)} \u0627\u062E\u062A\u064A\u0627\u0631 \u0635\u0648\u0631\u0629</button><button id="find" type="button" class="detect" disabled>${jI("scan", 18)} \u0648\u0636\u0639 \u0627\u0644\u0648\u062C\u0647 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627</button></div><div class="photo-management" role="group" aria-label="تعديل الصورة أو إزالتها"><button id="edit-photo" class="micro edit-photo" type="button" disabled>${jI("pencil",17)} تعديل</button><button type="button" id="remove" class="micro" disabled>إزالة الصورة</button></div>
    <p class="position-label">موضع الصورة داخل القالب</p><div class="slider zoom-control"><label for="zoom">الحجم</label><input type="range" id="zoom" min="15" max="600" step="1" value="100" disabled><output for="zoom" id="zoomvalue" dir="ltr">١٠٠٪</output></div>
    <details class="precision"><summary>ضبط دقيق</summary><fieldset id="precision" disabled aria-label="ضبط دقيق للصورة">
      <div class="pose-grid"><label>الحجم ٪<input id="scale-exact" type="number" inputmode="decimal" min="15" max="600" step="0.1" value="100" dir="ltr"></label>
      <label>الدوران °<input id="angle" type="number" inputmode="decimal" min="-180" max="180" step="0.1" value="0" dir="ltr"></label>
      <label>أفقي<small>يمين +</small><input id="pose-x" type="number" inputmode="decimal" step="0.1" value="0" dir="ltr"></label>
      <label>عمودي<small>أسفل +</small><input id="pose-y" type="number" inputmode="decimal" step="0.1" value="0" dir="ltr"></label></div>
      <div class="nudge" dir="ltr" aria-label="تحريك دقيق"><button type="button" data-delta="-1,0" aria-label="يسار">${jI("left",16)}</button><button type="button" data-delta="0,-1" aria-label="أعلى"><span class="nudge-up">${jI("right",16)}</span></button><button type="button" data-delta="0,1" aria-label="أسفل"><span class="nudge-down">${jI("right",16)}</span></button><button type="button" data-delta="1,0" aria-label="يمين">${jI("right",16)}</button></div>
      <div class="pose-actions"><button type="button" id="center" class="micro">توسيط</button><button type="button" id="undo-pose" class="micro" disabled>تراجع</button><button type="button" id="redo-pose" class="micro" disabled>إعادة</button></div>
    </fieldset></details><div class="privacy">${jI("lock", 16)}<span>\u062A\u064F\u0639\u0627\u0644\u062C \u0627\u0644\u0635\u0648\u0631\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643 \u062F\u0648\u0646 \u0631\u0641\u0639\u0647\u0627 \u0625\u0644\u0649 \u062E\u0627\u062F\u0645.</span></div><div id="status" role="status" aria-live="polite"></div></section></div></div></div><footer class="mobile editor-footer"><div><strong>\u062C\u0648\u062F\u0629 \u0639\u0627\u0644\u064A\u0629</strong><small><bdi dir="ltr">PNG \xB7 ${N}</bdi></small></div>${g}</footer><div class="export-feedback" id="export-feedback"><div role="status" aria-live="polite" aria-atomic="true" id="export-status"></div><progress id="export-progress" max="3" aria-label="مراحل تجهيز الصورة" hidden></progress><a class="export-again" id="export-again" hidden>إعادة التنزيل</a><button type="button" id="export-dismiss" aria-label="إغلاق رسالة التنزيل" hidden>✕</button></div>`),
    o2(i);
  let S = (l) => Li.querySelector(l),
    c = S("#art"),
    editorButton = S("#edit-photo"),
    pickButton = S("#pick"),
    overlay = S("#poster-progress"),
    downloads = [...Li.querySelectorAll(".download")],
    photoSession = null, editorModule, posterFields,
    D = S("#file"),
    T = S("#zoom"),
    y = S("#zoomvalue"),
    fine = S("#precision"),
    exact = S("#scale-exact"), angle = S("#angle"), px = S("#pose-x"), py = S("#pose-y"),
    undo = S("#undo-pose"), redo = S("#redo-pose"),
    past = [], future = [],
    z = S("#status"),
    L = S("#find"),
    m = S("#remove"),
    U = S("#reset"),
    iI,
    Y = null,
    n = null,
    Bi = null,
    R0 = {},
    nI = 0,
    poseVersion = 0,
    previewFrame = 0,
    RM = !1,
    ni = !1,
    y0 = !1,
    activeImage = () => Y,
    UI = () => {
      iI &&
        c.isConnected &&
        h0(c, I, iI, {
          fields: R0,
          editing: posterFields?.active(),
          photo: activeImage(),
          pose: n,
          slotLabel: !0,
          pixelSize: 920,
        });
    },
    W = (l, P = !1) => {
      (z.textContent = l), z.classList.toggle("warn", P);
    },
    sync = (except = null) => {
      const r = (v) => Math.round(v * 10) / 10;
      const pct = n && Bi ? r(100 * n.scale / Bi.scale) : 100;
      if (except !== T) T.value = String(pct);
      y.value = `${Lj(pct)}٪`;
      const values = [[exact, pct], [angle, n?.angle || 0],
        [px, n ? n.x - Bi.x : 0], [py, n ? n.y - Bi.y : 0]];
      for (const [field, value] of values) if (field !== except) field.value = r(value);
      undo.disabled = !Y || !past.length;
      redo.disabled = !Y || !future.length;
    },
    wi = () => (o0 = !0),
    Yi = () => {
      (L.disabled = !Y || ni || y0),
        (pickButton.disabled = y0 || ni),
        (editorButton.disabled = !Y || y0 || ni),
        (T.disabled = fine.disabled = !Y),
        (m.disabled = !Y || y0 || ni),
        (U.disabled = !Y),
        (S("#photo-quick").hidden = !Y),
        c.classList.toggle("placed", !!Y),
        c.parentElement.classList.toggle("has-photo",!!Y);
    };
  OM(I)
    .then((l) => {
      (iI = l), downloads.forEach(b => { b.disabled = false; }), UI();
    })
    .catch(() =>
      W(
        "\u0644\u0645 \u064A\u064F\u062D\u0645\u0651\u0644 \u0627\u0644\u0642\u0627\u0644\u0628. \u0627\u0631\u062C\u0639 \u0625\u0644\u0649 \u0627\u0644\u0645\u0643\u062A\u0628\u0629 \u0648\u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.",
        !0,
      ),
    );
  for (const field of I.fields) R0[field.id] = field.value;
  posterFields = mountPosterFields({root:Li,canvas:c,layer:S('#poster-interactive'),template:I,fields:R0,labels:Yc,redraw:UI,changed:wi,parseDate:memorialDate});
  closePoster = posterFields.close;
  function applyPhoto(module,session,reedit) {
    if(!c.isConnected) return;
    const result = module.photoPixels(session.model), old = Y;
    const previous = reedit && old && n;
    nI++; Y = result; photoSession = session;
    if (!previous) { n = J0(I,Y); Bi={...n}; clearPoseHistory(); }
    else if (old.width!==result.width || old.height!==result.height) {
      // Keep the placed center, rotation and approximate visible extent after recropping.
      const factor=Math.max(old.width,old.height)/Math.max(result.width,result.height);
      cancelGesture();
      n={...n,scale:n.scale*factor}; Bi={...Bi,scale:Bi.scale*factor};
      for(const state of [...past,...future]) { state.pose.scale*=factor; state.base.scale*=factor; }
      poseVersion++;
    }
    sync(); Yi(); wi(); UI();
    W(reedit ? 'طُبّقت التعديلات مع الاحتفاظ بمكان الصورة.' : 'أُضيفت الصورة المعدّلة. تقدر تضبط موضعها أو تضع الوجه تلقائيًا.');
  }
  async function launchEditor(file,trigger) {
    if (y0 || ni || RM) return;
    y0=true; Yi(); setProgress(overlay,file?'جارٍ فتح الصورة…':'جارٍ فتح محرّر الصورة…'); W('');
    try {
      await afterPaint();
      editorModule ??= import('./photo-editor.js?v=20261218c').catch(error=>{editorModule=null; throw error;});
      const [module, source] = await Promise.all([editorModule,file?readPhoto(file):photoSession]);
      if(!c.isConnected) return;
      photoPop = module.openPhotoEditor(Li,file?module.freshPhoto(source):source,{apply:session=>applyPhoto(module,session,!file),onClose:()=>{photoPop=null; trigger.focus({preventScroll:true});}});
    } catch { if(c.isConnected) W('تعذّر فتح الصورة. جرّب ملف JPEG أو PNG أو WebP آخر.',true); }
    finally { setProgress(overlay,null); y0=false; Yi(); }
  }
  E2(S('.back'), () => Hc(() => k2(null)));
  pickButton.addEventListener('click',()=>D.click());
  editorButton.addEventListener('click',()=>{if(photoSession) launchEditor(null,editorButton);});
  D.addEventListener('change',()=>{
    const file=D.files?.[0]; D.value=''; if(!file) return;
    if ((file.type ? !['image/jpeg','image/png','image/webp'].includes(file.type) : !/\.(jpe?g|png|webp)$/i.test(file.name)) || file.size>25*1024*1024) {
      W('اختر صورة JPEG أو PNG أو WebP لا يزيد حجمها على ٢٥ ميغابايت.',true); return;
    }
    launchEditor(file,pickButton);
  });
    L.addEventListener("click", async () => {
      if (!Y || ni || y0 || RM) return;
      let l = photoSession?.model.raw ?? Y,
        P = nI, atPose = poseVersion;
      (ni = !0),
        Yi(),
        W(
          "\u062C\u0627\u0631\u064D \u062A\u062D\u062F\u064A\u062F \u0627\u0644\u0648\u062C\u0647 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643\u2026",
        );
      setProgress(overlay, "جارٍ وضع الوجه تلقائيًا…");
      try {
        await afterPaint();
        let B = await runVision("face",l);
        if (P !== nI || !c.isConnected) return;
        if (!B) {
          W(
            "\u0645\u0627 \u0642\u062F\u0631\u0646\u0627 \u0646\u062D\u062F\u0651\u062F \u0627\u0644\u0648\u062C\u0647. \u062C\u0631\u0651\u0628 \u0635\u0648\u0631\u0629 \u0623\u0648\u0636\u062D\u060C \u0623\u0648 \u0627\u0633\u062D\u0628 \u0627\u0644\u0635\u0648\u0631\u0629 \u0648\u0627\u0636\u0628\u0637 \u0627\u0644\u062D\u062C\u0645 \u064A\u062F\u0648\u064A\u064B\u0627.",
            !0,
          );
          return;
        }
        if (atPose !== poseVersion) {
          W("احتفظنا بضبطك اليدوي لأنه تغيّر أثناء تحديد الوجه. يمكنك إعادة المحاولة.");
          return;
        }
        cancelGesture();
        const before = snapshot();
        n = tj(I, l, B);
        Bi = { ...n };
        remember(before);
        poseVersion++;
        sync(),
          UI(),
          wi(),
          W(
            B.count > 1
              ? "\u0638\u0647\u0631\u062A \u0639\u062F\u0629 \u0648\u062C\u0648\u0647. \u0648\u064F\u0636\u0639 \u0623\u0643\u0628\u0631 \u0648\u062C\u0647\u061B \u062A\u0642\u062F\u0631 \u062A\u063A\u064A\u0651\u0631 \u0645\u0648\u0636\u0639\u0647 \u064A\u062F\u0648\u064A\u064B\u0627."
              : "\u0648\u064F\u0636\u0639 \u0627\u0644\u0648\u062C\u0647. \u062A\u0642\u062F\u0631 \u062A\u0636\u0628\u0637 \u0645\u0643\u0627\u0646\u0647 \u0648\u062D\u062C\u0645\u0647 \u064A\u062F\u0648\u064A\u064B\u0627.",
          );
      } catch {
        P === nI &&
          W(
            "\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u0627\u0644\u0622\u0646. \u0627\u0644\u0636\u0628\u0637 \u0627\u0644\u064A\u062F\u0648\u064A \u0644\u0627 \u064A\u0632\u0627\u0644 \u064A\u0639\u0645\u0644.",
            !0,
          );
      } finally {
        if (P === nI) { await afterPaint(); setProgress(overlay,null); ni=false; Yi(); }
      }
    }),
    m.addEventListener("click", () => {
      nI++,
        (Y = n = Bi = null),
        (photoSession = null),
        (ni = y0 = !1),
        clearPoseHistory(),
        sync(),
        Yi(),
        UI(),
        W(
          "\u0623\u064F\u0632\u064A\u0644\u062A \u0627\u0644\u0635\u0648\u0631\u0629.",
        );
    }),
    U.addEventListener("click", () => {
      if (!Y) return;
      cancelGesture();
      const before = snapshot();
      n = J0(I, Y); Bi = { ...n };
      remember(before); refreshPose();
      W("رجعت الصورة إلى موضعها وحجمها الأصليين.");
    });
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const clampScale = (value) => Bi ? clamp(value, Bi.scale * .15, Bi.scale * 6) : value;
  const snapshot = () => n && ({ pose: { ...n }, base: { ...Bi } });
  const same = (a, b) => a && b && ['x','y','scale','angle'].every(k =>
    (a.pose[k] || 0) === (b.pose[k] || 0)) && a.base.scale === b.base.scale;
  function remember(before) {
    if (!before || same(before, snapshot())) return;
    past.push(before); if (past.length > 30) past.shift(); future.length = 0;
  }
  function clearPoseHistory() { cancelGesture(); past.length = future.length = 0; sliderBefore = null; poseVersion++; }
  function refreshPose(except) {
    poseVersion++; wi(); sync(except);
    if (!previewFrame) previewFrame = requestAnimationFrame(() => { previewFrame = 0; UI(); });
  }
  function update(next, except) {
    n = { ...next, x: clamp(next.x, -I.w, I.w * 2), y: clamp(next.y, -I.h, I.h * 2) };
    refreshPose(except);
  }
  const zoomTo = (pct, except) => {
    const scale = clampScale(Bi.scale * pct / 100);
    const ratio = scale / n.scale;
    update({ ...n, scale, x: Bi.x + (n.x - Bi.x) * ratio,
      y: Bi.y + (n.y - Bi.y) * ratio }, except);
  };
  let gestureBefore;
  const cancelGesture = bindPhotoGestures(c, { size: I, getPose: () => n, clampScale,
    setPose: update, begin: () => { gestureBefore = snapshot(); },
    end: (moved) => { if (moved) { remember(gestureBefore); sync(); } } });
  let sliderBefore;
  const poseAction = (change) => { if (!n) return; const before = snapshot(); change(); remember(before); sync(); };
  for (const [id, factor] of [["quick-in", 1.1], ["quick-out", 1/1.1]])
    S(`#${id}`).addEventListener("click", () => poseAction(() => zoomTo(100 * factor * n.scale / Bi.scale)));
  S("#quick-rotate").addEventListener("click", () => poseAction(() => {
    const next = (n.angle || 0) + 90; update({ ...n, angle: next > 180 ? next - 360 : next });
  }));
  T.addEventListener('input', () => {
    if (!n) return;
    sliderBefore ??= snapshot(); zoomTo(Number(T.value), T);
  });
  T.addEventListener('change', () => { remember(sliderBefore); sliderBefore = null; sync(); });
  for (const [field, change] of [[exact, (v) => zoomTo(v)],
    [angle, (v) => update({ ...n, angle: clamp(v, -180, 180) })],
    [px, (v) => update({ ...n, x: Bi.x + v })],
    [py, (v) => update({ ...n, y: Bi.y + v })]]) {
    field.addEventListener('change', () => {
      if (!n) return;
      const before = snapshot();
      if (field.value.trim() && Number.isFinite(field.valueAsNumber)) change(field.valueAsNumber);
      remember(before); sync();
    });
    field.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') field.blur(); });
  }
  const move = (dx, dy) => {
    if (!n) return;
    const before = snapshot();
    update({ ...n, x: n.x + dx, y: n.y + dy }); remember(before); sync();
  };
  Li.querySelectorAll('[data-delta]').forEach((button) => button.addEventListener('click', () => {
    const [dx, dy] = button.dataset.delta.split(',').map(Number); move(dx, dy);
  }));
  S('#center').addEventListener('click', () => { if (n) move(Bi.x - n.x, Bi.y - n.y); });
  const travel = (from, to) => {
    if (!n || !from.length) return;
    cancelGesture();
    to.push(snapshot()); const prev = from.pop(); n = prev.pose; Bi = prev.base;
    refreshPose();
  };
  undo.addEventListener('click', () => travel(past, future));
  redo.addEventListener('click', () => travel(future, past));
  c.addEventListener('keydown', (event) => {
    if (!Y || event.altKey || event.metaKey || event.ctrlKey) return;
    const vector = {ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowUp:[0,-1], ArrowDown:[0,1]}[event.key];
    if (!vector) return;
    event.preventDefault();
    const step = event.shiftKey ? 10 : 1;
    move(vector[0] * step, vector[1] * step);
  });
  const feedback = S('#export-feedback'), message = S('#export-status'), progress = S('#export-progress');
  const again = S('#export-again'), dismiss = S('#export-dismiss');
  let blobURL = null, exportTrigger = null;
  const deferRevoke = () => {
    const old = blobURL;
    blobURL = null; again.removeAttribute('href'); again.hidden = true;
    if (old) setTimeout(() => URL.revokeObjectURL(old), 60000);
  };
  const phase = (text, step = null, failed = false) => {
    feedback.dataset.state = failed ? 'error' : step === null ? 'done' : 'working';
    progress.hidden = step === null; dismiss.hidden = step !== null;
    if (step !== null) progress.value = step;
    message.textContent = text;
  };
  dismiss.addEventListener('click', () => {
    delete feedback.dataset.state; message.textContent = ''; deferRevoke();
    if (exportTrigger?.isConnected) exportTrigger.focus({preventScroll:true});
  });
  for (const button of downloads) button.addEventListener('click', async () => {
    if (!iI || RM || ni || y0) return;
    RM = true; exportTrigger = button; deferRevoke();
    downloads.forEach(b => b.setAttribute('aria-disabled','true'));
    const P = document.createElement('canvas');
    const snapshot = {fields: {...R0}, photo: activeImage(), pose: n && {...n}, placeholder:false, pixelSize:2400};
    phase('جارٍ تجهيز الصورة…', 0);
    setProgress(overlay,'جارٍ تجهيز ملف PNG…');
    try {
      await afterPaint();
      if (!c.isConnected) return;
      h0(P,I,iI,snapshot);
      phase('جارٍ إنشاء ملف PNG…', 1);
      await afterPaint();
      const blob = await new Promise((resolve,reject) => P.toBlob(data => data?.size ? resolve(data) : reject(Error('Empty PNG')), 'image/png'));
      if (!c.isConnected) return;
      phase('ملف PNG جاهز. جارٍ بدء التنزيل…', 2);
      blobURL = URL.createObjectURL(blob);
      again.href = blobURL; again.download = `athar-${I.id}.png`;
      again.click();
      progress.value = 3; again.hidden = false;
      phase('تم تجهيز الصورة وبدء طلب التنزيل.');
    } catch {
      deferRevoke();
      if (c.isConnected) phase('تعذّر تجهيز الصورة للتنزيل. حاول مرة أخرى.', null, true);
    } finally {
      P.width = P.height = 1;
      RM = false; if(!ni && !y0) setProgress(overlay,null); downloads.forEach(b => b.removeAttribute('aria-disabled'));
    }
  });
}
function Zj(I = !1) {
  closePoster(); closePoster=()=>{};
  let i = new URLSearchParams(location.search),
    M = T0.find((N) => N.id === (i.get("template")));
  (o0 = !1),
    M ? Cc(M, I) : Uc(I),
    Li.setAttribute("aria-busy", "false"),
    window.scrollTo(0, 0);
}
window.addEventListener("popstate", () => {
  if (photoPop?.()) return;
  if (history.state?.atharPhoto) { history.replaceState(null, "", location.href); return; }
  Zj(!0);
});
Zj();
