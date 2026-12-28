const SYMBOLS=[
["Anillo mágico (MR)","am","ring"],["Punto bajo (pb)","pb","x"],["Medio punto bajo (mpb)","mpb","t"],["Medio punto alto (mpa)","mpa","t"],["Punto alto (pa)","pa","t1"],["Punto deslizado (sl st)","sl st","dot"],["Aumento","aum","plus"],["Disminución","dism","join"],["Cadeneta","cad","oval"],
["Punto alto doble","pad","t2"],["Punto alto triple","pat","t3"],["Punto alto cuádruple","pa cuád","t4"],["Anillo deslizado","ad","ring2"],["Anillo de inicio","ai","ring3"],
["Punto bajo en relieve adelante","pb rel. ad.","rel1"],["Punto bajo en relieve atrás","pb rel. at.","rel2"],["Medio punto alto en relieve adelante","mpa rel. ad.","rel3"],["Medio punto alto en relieve atrás","mpa rel. at.","rel4"],["Punto alto en relieve adelante","pa rel. ad.","rel5"],["Punto alto en relieve atrás","pa rel. at.","rel6"],["Punto cangrejo","pc","crab"],
["2 puntos altos juntos","2 pa juntos","join2"],["3 puntos altos juntos","3 pa juntos","join3"],["Punto alto doble cruzado","pa doble cruzado","cross"],["2 puntos altos dobles juntos","2 pa dobles juntos","join4"],["3 puntos altos dobles juntos","3 pa dobles juntos","join5"],["Punto alto triple cruzado","pa triple cruzado","cross2"],["2 puntos altos triples juntos","2 pa triples juntos","join6"],
["V de puntos altos","V pa","v"],["V de puntos altos con cadeneta","V pa con cad","vc"],["W de puntos altos","W pa","w"],["W de puntos altos con cadeneta","W pa con cad","wc"],["Punto popcorn","pop","pop"],["Punto piña","piña","pine"],["Punto abanico","abanico","fan"],
["Punto picot","picot","picot"],["Punto picot con cadeneta","picot con cad","picot2"],["Punto bajo con cadeneta","pb con cad","chainx"],["Cruz de cadenetas","cruz de cad","chaincross"],["Arco de cadenetas","arco de cad","arc"],["Dirección del tejido","dirección","arrow"],["Repetir de * a *","repetir","repeat"],["Inicio del trabajo","inicio","startoutline"],["Fin / Rematar","fin","endtriangle"],["Unir con punto deslizado","unir","joinmark"],["Tomar solo hebra delantera","hd","front"],["Tomar solo hebra trasera","ht","back"],["Tomar ambas hebras","ambas","both"],["2 cadenetas","2 cad","2oval"],
["Hebra trasera solamente","ht solamente","backloop"],["Hebra delantera solamente","hd solamente","frontloop"],
["Disminución de punto bajo","dism pb","decrease"],["Disminución de 2 puntos bajos","dism 2 pb","decrease2"],
["Cadeneta de 3","3 cad","chain3"],["Picot de 3 cadenetas","picot 3 cad","picot3"],["Cadeneta de 5","5 cad","chain5"],
["Punto alto cruzado de 2","pa cruzado","crossdouble"],["Punto alto cruzado de 2 con cadeneta","pa cruzado con cad","crosschain"],
["Punto alto por delante","pa por delante","frontpost"],["Punto alto por detrás","pa por detrás","backpost"],
["Concha de 5 puntos altos","concha 5 pa","shell5"],["Abanico","abanico","fan5"],
["Dirección opuesta del trabajo","dirección opuesta","arrowleft"],
["Grupo de 3 puntos altos","3 pa en el mismo punto","group3pa"],
["Grupo de 3 medios puntos bajos","3 mpb en el mismo punto","group3mpb"],
["Palomita de 5 puntos altos","5 pa en el mismo punto","popcorn5"],
["Punto en V","punto en V","vpoint"],

];
const COLORS=["Negro","Blanco","Otros"];
const KEY="mi-cuaderno-croche-projects-v3", OLDKEY="mi-cuaderno-croche-v1";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function fresh(name="Paje"){return {project:name,round:1,initial:0,stitch:"Punto bajo (pb)",operation:"Aumentos",quantity:"",counter:0,color:"Negro",customColor:"",history:[],tabCounter:1,totalRounds:0,finished:false}}
let projects={},activeId="p1",state,started68=false;
try{const saved=JSON.parse(localStorage.getItem(KEY));if(saved&&saved.projects&&Object.keys(saved.projects).length){started68=!!saved.started68;projects=saved.projects;activeId=saved.activeId&&saved.projects[saved.activeId]?saved.activeId:Object.keys(projects)[0];}}catch(e){}
if(!Object.keys(projects).length){
 let old=null;try{old=JSON.parse(localStorage.getItem(OLDKEY))}catch(e){}
 if(old&&typeof old==="object")projects.p1=old;
}
if(!started68||!Object.keys(projects).length){
 const baseName="Nuevo proyecto",names=new Set(Object.values(projects).map(p=>p.project));
 let name=baseName,k=2;
 while(names.has(name))name=baseName+" "+k++;
 if(Object.keys(projects).length)activeId="p68_"+Date.now();
 while(projects[activeId])activeId+="_";
 projects[activeId]=fresh(name);started68=true;
}
state=projects[activeId];
if(!Array.isArray(state.history))state.history=[];
if(!Number.isFinite(Number(state.totalRounds)))state.totalRounds=0;
state.totalRounds=Math.max(0,Math.floor(Number(state.totalRounds)||0));
if(state.partDone82&&state.history.length){state.round=state.history.length;state.initial=state.history.at(-2)?.total||0;}else if(state.history.length){
 const lastSavedRound=state.history[state.history.length-1];
 state.initial=Math.max(0,Number(lastSavedRound.total)||0);
 state.round=(Math.max(0,Number(lastSavedRound.n)||state.history.length))+1;
}else{
 state.initial=0;
 state.round=1;
 state.counter=Math.max(0,Number(state.counter)||0);
}

let activeTab="Vueltas",patternUrl=null,patternBlob=null;
const FILE_DB="mi-cuaderno-croche-files-v1";
function openFileDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(FILE_DB,2);req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains("patterns"))db.createObjectStore("patterns");if(!db.objectStoreNames.contains("projectPhotos"))db.createObjectStore("projectPhotos")};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
async function storePattern(id,file){try{const db=await openFileDB();await new Promise((resolve,reject)=>{const tx=db.transaction("patterns","readwrite");tx.objectStore("patterns").put(file,id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)});db.close()}catch(e){console.error("No se pudo guardar el archivo del patrón",e);alert("No se ha podido guardar el archivo en este dispositivo.")}}
async function getPattern(id){try{const db=await openFileDB();const file=await new Promise((resolve,reject)=>{const req=db.transaction("patterns","readonly").objectStore("patterns").get(id);req.onsuccess=()=>resolve(req.result||null);req.onerror=()=>reject(req.error)});db.close();return file}catch(e){console.error(e);return null}}
async function deletePattern(id){try{const db=await openFileDB();await new Promise((resolve,reject)=>{const tx=db.transaction("patterns","readwrite");tx.objectStore("patterns").delete(id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)});db.close()}catch(e){console.error("No se pudo quitar el patrón",e);alert("No se ha podido quitar el archivo del dispositivo.")}}

function isProjectPdf(file){
 const name=String(file?.name||""),type=String(file?.type||"").toLowerCase();
 return type==="application/pdf"||/\.pdf$/i.test(name);
}
async function renderProjectPdfThumbnail(file,maxSide=320){
 if(!isProjectPdf(file))return null;
 try{
  if(!window.pdfjsLib)return null;
  pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  const pdf=await pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise;
  const page=await pdf.getPage(1),base=page.getViewport({scale:1});
  const viewport=page.getViewport({scale:Math.min(maxSide/base.width,maxSide/base.height)});
  const canvas=document.createElement("canvas");
  canvas.width=Math.max(1,Math.round(viewport.width));canvas.height=Math.max(1,Math.round(viewport.height));
  const ctx=canvas.getContext("2d",{alpha:false});ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);
  await page.render({canvasContext:ctx,viewport}).promise;
  const result=canvas.toDataURL("image/jpeg",.82);await pdf.destroy();return result;
 }catch(err){console.warn("No se pudo generar la miniatura de la primera página del PDF",err);return null;}
}
function projectFileInfo(file){
 const name=String(file?.name||"Archivo");
 const ext=(name.match(/\.([a-z0-9]{1,8})$/i)?.[1]||String(file?.type||"archivo").split("/").pop()||"archivo").toUpperCase();
 let icon="📄",tone="doc";
 if(["PDF"].includes(ext)){icon="📕";tone="pdf";}
 else if(["DOC","DOCX","DOCM","ODT","RTF"].includes(ext)){icon="W";tone="word";}
 else if(["XLS","XLSX","CSV"].includes(ext)){icon="▦";tone="sheet";}
 else if(["PPT","PPTX"].includes(ext)){icon="▤";tone="slides";}
 else if(["ZIP","RAR","7Z"].includes(ext)){icon="▣";tone="archive";}
 return {name,ext,icon,tone};
}
function projectFilePreviewMarkup(file,cls="project-file-preview"){
 const info=projectFileInfo(file);
 return `<span class="${cls} ${cls}-${info.tone}"><span class="file-icon">${info.icon}</span><strong class="file-ext">${esc(info.ext)}</strong><span class="file-name">${esc(info.name)}</span></span>`;
}
async function compressProjectPhoto(file){
 if(!file||!file.type||!file.type.startsWith("image/"))return file;
 try{
  let bitmap;
  if(window.createImageBitmap)bitmap=await createImageBitmap(file);
  else{
   bitmap=await new Promise((resolve,reject)=>{
    const url=URL.createObjectURL(file),img=new Image();
    img.onload=()=>{URL.revokeObjectURL(url);resolve(img)};
    img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error("No se pudo leer la imagen"))};
    img.src=url;
   });
  }
  const max=720,scale=Math.min(1,max/Math.max(bitmap.width,bitmap.height));
  const canvas=document.createElement("canvas");
  canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
  canvas.getContext("2d").drawImage(bitmap,0,0,canvas.width,canvas.height);
  if(bitmap.close)bitmap.close();
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",.82));
  if(!blob)return file;
  try{return new File([blob],file.name||"fotografia.jpg",{type:"image/jpeg",lastModified:file.lastModified||Date.now()});}
  catch(_){return blob;}
 }catch(e){console.warn("Se conserva la fotografía original",e);return file}
}
async function storeProjectPhoto(id,file){
 try{
  const photo=await compressProjectPhoto(file),db=await openFileDB();
  await new Promise((resolve,reject)=>{const tx=db.transaction("projectPhotos","readwrite");tx.objectStore("projectPhotos").put(photo,id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)});
  db.close();
 }catch(e){console.error("No se pudo guardar la foto del proyecto",e);alert("No se ha podido guardar la fotografía en este dispositivo.")}
}
async function getProjectPhoto(id){
 try{const db=await openFileDB();const blob=await new Promise((resolve,reject)=>{const req=db.transaction("projectPhotos","readonly").objectStore("projectPhotos").get(id);req.onsuccess=()=>resolve(req.result||null);req.onerror=()=>reject(req.error)});db.close();return blob}catch(e){console.warn(e);return null}
}
async function deleteProjectPhoto(id){
 try{const db=await openFileDB();await new Promise((resolve,reject)=>{const tx=db.transaction("projectPhotos","readwrite");tx.objectStore("projectPhotos").delete(id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)});db.close()}catch(e){console.warn("No se pudo eliminar la foto",e)}
}

function previewActions(){return `<div class="preview-actions"><button type="button" class="remove-file" aria-label="Quitar archivo">Quitar</button></div>`}
function clearPatternPreview(){if(patternUrl)URL.revokeObjectURL(patternUrl);patternUrl=null;patternBlob=null;$("previewBox").innerHTML=`<span id="previewText"><span style="font-size:24px">▧</span><br><b style="font-size:10px">Imagen / PDF</b><br><small style="font-size:8px">Toca para cargar</small></span>`}
async function renderPdfFirstPage(file,url){
 const box=$("previewBox");
 if(!window.pdfjsLib){box.innerHTML=`<div style="padding:8px;font-size:11px">📄<br><b>Documento PDF</b><br><small>Abre el archivo para verlo</small></div>${previewActions()}`;return;}
 try{
  pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  const data=await file.arrayBuffer();
  const pdf=await pdfjsLib.getDocument({data}).promise;
  const page=await pdf.getPage(1);
  const base=page.getViewport({scale:1});
  await new Promise(resolve=>requestAnimationFrame(resolve));
  if(patternUrl!==url)return;
  const maxW=Math.max(40,box.clientWidth-14),maxH=Math.max(60,box.clientHeight-14);
  const scale=Math.min(maxW/base.width,maxH/base.height);
  const viewport=page.getViewport({scale});
  const ratio=Math.min(window.devicePixelRatio||1,2);
  const canvas=document.createElement("canvas");
  canvas.width=Math.round(viewport.width*ratio);canvas.height=Math.round(viewport.height*ratio);
  canvas.style.width=Math.round(viewport.width)+"px";canvas.style.height=Math.round(viewport.height)+"px";
  const ctx=canvas.getContext("2d");
  await page.render({canvasContext:ctx,viewport:page.getViewport({scale:scale*ratio})}).promise;
  if(patternUrl!==url)return;
  box.innerHTML="";box.appendChild(canvas);box.insertAdjacentHTML("beforeend",previewActions());
 }catch(err){console.error("No se pudo previsualizar la primera página del PDF",err);if(patternUrl===url)box.innerHTML=`<div style="padding:8px;font-size:11px">📄<br><b>PDF cargado</b><br><small>Toca para abrirlo</small></div>${previewActions()}`;}
}
function displayPattern(file){clearPatternPreview();if(!file)return;patternBlob=file;patternUrl=URL.createObjectURL(file);const box=$("previewBox");const url=patternUrl;if(file.type&&file.type.startsWith("image/")){box.innerHTML=`<img src="${url}" alt="Patrón del proyecto" style="width:100%;height:100%;object-fit:contain">${previewActions()}`}else if(file.type==="application/pdf"||String(file.name||"").toLowerCase().endsWith(".pdf")){box.innerHTML=`<div style="font-size:11px;color:var(--muted)">Preparando vista previa…</div>${previewActions()}`;renderPdfFirstPage(file,url)}else{box.innerHTML=`<div style="padding:8px;font-size:10px">📄<br><b>${esc(file.name||"Patrón")}</b></div>${previewActions()}`}}
async function loadProjectPattern(){const file=await getPattern(activeId);if(activeId===currentPatternProject)displayPattern(file)}
let currentPatternProject=activeId;
function $(id){return document.getElementById(id)}
function scrollAppToTop(){
 const reset=()=>{
  window.scrollTo(0,0);
  document.documentElement.scrollTop=0;
  document.body.scrollTop=0;
 };
 reset();
 requestAnimationFrame(()=>{reset();requestAnimationFrame(reset);});
}
window.scrollAppToTop=scrollAppToTop;
const CROCHET_IDLE_MS=5*60*1000;
function ensureTimerFields(pr){if(!pr)return;if(!Number.isFinite(Number(pr.timerElapsedMs)))pr.timerElapsedMs=0;if(!Number.isFinite(Number(pr.timerLastActivityAt)))pr.timerLastActivityAt=0;if(pr.timerStartedAt!==null&&!Number.isFinite(Number(pr.timerStartedAt)))pr.timerStartedAt=null;}
function timerElapsedMs(pr,now=Date.now()){if(!pr)return 0;ensureTimerFields(pr);let total=Math.max(0,Number(pr.timerElapsedMs)||0);if(pr.timerStartedAt){const cutoff=(Number(pr.timerLastActivityAt)||Number(pr.timerStartedAt))+CROCHET_IDLE_MS;total+=Math.max(0,Math.min(now,cutoff)-Number(pr.timerStartedAt));}return total;}
function formatProjectTime(ms){const minutes=Math.max(0,Math.floor((Number(ms)||0)/60000));return `${Math.floor(minutes/60)} h ${String(minutes%60).padStart(2,"0")} min`;}
function pauseProjectTimer(pr=state,at=Date.now()){if(!pr)return;ensureTimerFields(pr);if(pr.timerStartedAt){pr.timerElapsedMs=Math.max(0,Number(pr.timerElapsedMs)||0)+Math.max(0,at-Number(pr.timerStartedAt));pr.timerStartedAt=null;pr.timerLastActivityAt=0;}}
function startProjectTimer(pr=state,now=Date.now()){if(!pr||pr.finished||pr.saved)return;ensureTimerFields(pr);if(!pr.timerStartedAt){pr.timerStartedAt=now;pr.timerLastActivityAt=now;}}
function noteProjectActivity(){if(!state||state.finished||state.saved)return;ensureTimerFields(state);const now=Date.now();if(state.timerStartedAt){const last=Number(state.timerLastActivityAt)||Number(state.timerStartedAt);if(now-last>=CROCHET_IDLE_MS){state.timerElapsedMs=Math.max(0,Number(state.timerElapsedMs)||0)+Math.max(0,last+CROCHET_IDLE_MS-Number(state.timerStartedAt));state.timerStartedAt=now;}}else state.timerStartedAt=now;state.timerLastActivityAt=now;}
function updateProjectTimeDisplays(){const value=formatProjectTime(timerElapsedMs(state));const h=document.getElementById("historyHeaderTime");if(h)h.textContent=value;const f=document.querySelector("#d02HistoryTotals .history-footer-time");if(f)f.textContent=value;}
function saveAll(){rememberYarn77(state);if(state&&activeId)projects[activeId]=state;try{localStorage.setItem(KEY,JSON.stringify({projects,activeId,started68}));}catch(e){console.error("No se pudo guardar",e)}}
ensureTimerFields(state);
// Recover a running timer after reload without counting time spent away from the app.
if(state.timerStartedAt){const last=Number(state.timerLastActivityAt)||Number(state.timerStartedAt);const cutoff=Math.min(Date.now(),last+CROCHET_IDLE_MS);state.timerElapsedMs=Math.max(0,Number(state.timerElapsedMs)||0)+Math.max(0,cutoff-Number(state.timerStartedAt));state.timerStartedAt=null;state.timerLastActivityAt=0;saveAll();}
["pointerdown","touchstart","keydown","click","input"].forEach(type=>document.addEventListener(type,noteProjectActivity,{capture:true,passive:true}));
document.addEventListener("visibilitychange",()=>{if(document.hidden&&state){const last=Number(state.timerLastActivityAt)||Number(state.timerStartedAt)||Date.now();pauseProjectTimer(state,Math.min(Date.now(),last+CROCHET_IDLE_MS));saveAll();updateProjectTimeDisplays();}});
setInterval(()=>{if(state&&state.timerStartedAt){const now=Date.now(),last=Number(state.timerLastActivityAt)||Number(state.timerStartedAt);if(now-last>=CROCHET_IDLE_MS){pauseProjectTimer(state,last+CROCHET_IDLE_MS);saveAll();}}updateProjectTimeDisplays();const screen=document.getElementById("projectsDesign02");if(screen&&!screen.classList.contains("hidden"))renderProjectsPage();},15000);
saveAll();
const combos=[
 ["Mantener punto",1,1,""],
 ["Aumento · 2 en 1",1,2,"aum"],
 ["Aumento triple · 3 en 1",1,3,"aum triple"],
 ["Aumento cuádruple · 4 en 1",1,4,"aum cuád."],
 ["Disminución · 2 en 1",2,1,"dism"],
 ["Disminución doble · 3 en 1",3,1,"dism doble"],
 ["Aumento personalizado",1,2,"aum"],["Disminución personalizada",2,1,"dism"],
 ["Saltar punto",1,0,"saltar"],["Cadeneta de subida",0,0,"cad subida"],
 ["Cadeneta que cuenta",0,1,"cad"],["Cierre deslizado",0,0,"pd cierre"],
 ["Grupo de 3 pa cerrados en la misma base",1,1,"grupo 3 pa"],["Cadeneta de base",0,0,"cad base"]
];
const kinds=SYMBOLS.filter(x=>['pb','pa','mpa','mpb','pad','pat','pa cuád','pop','piña','pc','sl st','pb rel. ad.','pb rel. at.'].includes(x[1])).map(k=>k[1]==='sl st'?['Punto deslizado (pd)','sl st',k[2]]:k);
function setupRing(p){return !p.history.length&&p.stitch?.startsWith("Anillo")}
// Los límites incluyen el primer paso y excluyen el extremo derecho.
function range80(g){
 const marked=g.rows.flatMap((r,i)=>r.repeat80?[i]:[]);
 const start=marked[0]??0,end=marked.length?marked[marked.length-1]+1:g.rows.length;
 return {start,end,marked:marked.length,valid:!marked.length||end-start===marked.length};
}
function segments80(groups){
 const segments=[];
 groups.forEach((g,origin)=>{
  const {start,end}=range80(g);
  const push=(from,to,repeated)=>{
   if(to>from)segments.push({origin,from,repeated,times:repeated?g.times:1,rows:g.rows.slice(from,to)});
  };
  push(0,start,false);push(start,end,true);push(end,g.rows.length,false);
 });
 return segments;
}
function evaluateGroups(groups,base){
 const fail=dist=>({dist,initial:base,total:0,valid:false,first:false});
 const ok=n=>Number.isInteger(+n)&&n>0&&n<=999999;
 if(!Number.isInteger(base)||base<0||base>999999)return fail("Revisa la base.");
 let fixed=0,auto=null;
 const parts=[];let thread76="";
 const invalid=groups.findIndex(g=>!range80(g).valid);
 if(invalid>=0)return fail("Grupo "+(invalid+1)+" · Marca pasos consecutivos para repetirlos juntos.");
 for(const g of segments80(groups)){
  let used=0,made=0,actions=0;const words=[],runs=[];
  for(const r of g.rows){
   const spec=combos[r.op],n=+r.n;
   if(!ok(n)||!spec||!kinds.some(k=>k[1]===r.st))return fail("Revisa la cantidad de cada paso.");
   let [,take,give,abbr]=spec;
   if(r.op==6||r.op==7){
    const size=+r.size;
    if(!ok(size)||size<2)return fail("Indica al menos 2 puntos para agrupar.");
    if(r.op==6)give=size;else take=size;
    abbr=take+"→"+give;
   }
   const text=n+" "+(r.op==12?abbr:abbr?abbr+(r.op>=8&&r.op!==12?"":" de "+r.st):r.st);
   const length=n*Math.max(1,give);
   used+=take*n;made+=give*n;actions+=length;
   if(actions>999999||used>999999)return fail("Revisa las cantidades del grupo.");
   if(r.color)thread76=r.color;
   runs.push({take,op:Number(r.op),text,thread76,end:made,actions,length,color:r.color,red:give>1,blue:take>1,give});
   words.push(text+(r.color?" en "+r.color:""));
  }
  if(!actions)return fail("Añade un paso al grupo.");
  const part={origin:g.origin,from:g.from,repeated:g.repeated,used,made,runs,actions,words:words.join(" + "),times:+g.times};
  parts.push(part);
  if(g.times==="auto"){
   if(auto)return fail("Deja solo un grupo en automático.");
   if(!used||!base)return fail("Indica las repeticiones de este grupo manualmente.");
   auto=part;
  }else if(!ok(g.times))return fail("Indica cuántas veces se repite el grupo.");
  else fixed+=used*part.times;
 }
 if(auto){
  auto.times=(base-fixed)/auto.used;
  if(!ok(auto.times))return fail("Quedan "+(base-fixed)+" puntos de base. El grupo necesita "+auto.used+" por repetición.");
 }else if(base&&fixed!==base){
  const n=Math.abs(base-fixed);
  return fail("Usas "+fixed+" de "+base+" puntos de base. "+(fixed>base?"Sobra":"Falta")+(n===1?" 1 punto.":"n "+n+" puntos."));
 }
 const total=parts.reduce((s,p)=>s+p.made*p.times,0), actions=parts.reduce((s,p)=>s+p.actions*p.times,0);
 if(!total||actions>999999)return fail("La vuelta debe producir puntos. Revisa las repeticiones.");
 const sequence=parts.map(p=>p.times===1?p.words:"("+p.words+") × "+p.times).join(", ");
 return {initial:base,total,actions,first:false,valid:true,parts,sequence,dist:sequence.length>36?"Ver secuencia · "+total+" puntos":sequence};
}
function atStep(c,pos){
 let made=0,left=Math.max(0,Math.min(c.actions,pos)-1);
 for(const [index,p] of c.parts.entries()){
  if(left>=p.actions*p.times){left-=p.actions*p.times;made+=p.made*p.times;continue}
  const rep=Math.floor(left/p.actions);
  made+=rep*p.made;left%=p.actions;
  for(const [j,r] of p.runs.entries()){
   if(left>=r.length){left-=r.length;continue}
   return {...r,points:pos?made+r.end-(r.give?r.length-left-1:0):0,local:left+1,
    group:(p.origin??index)+1,step:(p.from||0)+j+1,rep:rep+1,times:p.times};
  }
 }
}
function cursor64(pr,c){return Math.min(c.actions,Math.max(0,Number(pr.action64??pr.counter)||0))}
function read65(text,defaultSt="pb"){
 // Quitar solo los paréntesis que agrupan pasos sin multiplicarlos.
 text=text.replace(/\(\s*(\([^()]+\)\s*[x×]\s*\d+\s*,\s*(?:\d+\s*)?(?:pb|pa|mpa|pad))\s*\)(?!\s*[x×])/gi,"$1");
 const source=text.toLowerCase().trim().replace(/\./g,"").replace(/\+/g,",").replace(/×/g,"x");
 const groups=[];
 let pending=[];
 function flush(){if(pending.length){groups.push({times:1,rows:pending});pending=[]}}
 function step(t){
  const together=t.trim().match(/^([2-9]|[1-9]\d+)\s*(pb|pa|mpa|pad) en (?:el mismo punto|la última cad|un mismo punto)$/);
  if(together)return {op:6,size:+together[1],n:1,st:together[2]};
  const m=t.trim().match(/^(?:(\d+)\s*)?(pb|pa|mpa|pad|mpb|pc|pd|cad|cierre|saltar|aum triple|aum|dism doble|dism)(?:\s+(?:de )?(pb|pa|mpa|pad|mpb))?$/);
  if(!m)throw Error("Revisa «"+t.trim()+"». Separa los pasos con comas.");
  const name=m[2],op=({aum:1,"aum triple":2,dism:4,"dism doble":5,saltar:8,cad:9,cierre:11})[name]||0;
  if(!op&&m[3])throw Error("Falta una coma entre puntos.");
  const st=op?m[3]||defaultSt:name==="pd"?"sl st":name;
  return {op,n:Number(m[1]??1),st};
 }
 const token=/\s*(?:\(([^()]+)\)\s*x\s*(\d+)|([^(),]+))\s*(,|$)/gy;
 let i=0;
 while(i<source.length){
  const m=token.exec(source);if(!m)throw Error("Revisa las comas y las repeticiones. Ejemplo: (pb, aum) × 3.");
  i=token.lastIndex;
  if(m[1]){flush();groups.push({times:+m[2],rows:m[1].split(",").map(step)})}
  else pending.push(step(m[3]));
 }
 flush();if(!groups.length)throw Error("Escribe una fórmula.");
 return groups;
}
function compact65(c){
 if(!c.parts)return c.sequence||c.dist;
 return c.parts.map(p=>{
  const body=p.runs.map(r=>r.text.replace(/^1 /,"").replace(/ de pb$/,"").replace("cad subida","cad").replace("pd cierre","pd cierre").replace("sl st","pd").replace("aum triple","aum triple")+(r.color?" en "+r.color:"")).join(", ");
  return p.times===1?body:"("+body+") × "+p.times;
 }).join(", ");
}
function snout65(v){
 const line=[
 "12 cad, 10 pb, aum triple, 9 pb, aum, cierre",
 "cad, aum, 9 pb, 3 aum, 9 pb, 2 aum, cierre",
 "cad, pb, aum, 9 pb, (pb, aum) x 3, 9 pb, (pb, aum) x 2, cierre",
 "cad, pb, aum, pb, 9 pb, (pb, aum, pb) x 3, 9 pb, (pb, aum, pb) x 2, cierre",
 "cad, 42 pb, cierre","cad, 42 pb, cierre",
 "cad, pb, dism, pb, 9 pb, (pb, dism, pb) x 3, 9 pb, pb, dism, 2 pb, dism, pb, cierre"
 ][v-1];
 const groups=read65(line);
 if(v===1)groups[0].rows[0].op=13;
 return groups;
}
function loadSnout65(v){
 const groups=snout65(v),base=Number(state.initial);
 const c=evaluateGroups(groups,base);
 if(!c.valid||base!==[0,24,30,36,42,42,42][v-1]||c.total!==[24,30,36,42,42,42,36][v-1]){
  delete state.snout65;alert("La base ha cambiado. Sigue con una secuencia manual.");return;
 }
 if(v===1)state.oval84={chains:12,from:2,turn:13};
 Object.assign(state,{combo:groups,snout65:v,operation:"Secuencia",stitch:"Punto bajo (pb)",quantity:c.total,color:v<4?"Marrón claro":"Blanco",customColor:"",counter:0,action64:0,base64Count:base,tabCounter:v,round:v});
}
function startSnout65(){
 const list=state.other64??=[];
 const count=[state,...list].filter(x=>/^Hocico($| )/.test(x.partName||"")).length;
 const p=fresh();p.partName="Hocico"+(count?" "+(count+1):"");
 list.push(p);change64(list.length-1);
 loadSnout65(1);$("mix61").close();render();
}
function quickStart72(ring){
 if(state.finished||state.snout65===8)return;
 // El acceso directo también puede marcar una cadeneta ya prevista.
 if(chainMode(state)){
  if(!ring){
   const goal=Number(state.quantity);
   if(goal>0&&state.counter<goal){
    state.counter++;
    if(state.counter===goal)endChains();
    saveAll();render();return;
   }
  }
  endChains();
 }
 if(!ring&&state.combo){
  const c=calc(),pos=c.parts?cursor64(state,c):0;
  if(c.parts&&pos<c.actions){
   const next=atStep(c,pos+1);
   const op=Number(state.combo[next.group-1].rows[next.step-1].op);
   if([9,10,13].includes(op)){window.CrocheApp.point(1);return}
  }
 }
 if(setupRing(state)){
  state.stitch="Punto bajo (pb)";state.quantity="";state.operation="Aumentos";
 }
 if(ring){
  state.ringReady=!state.ringReady;
 }else{
  state.preparedChains=Math.min(999999,(Number(state.preparedChains)||0)+1);
 }
 saveAll();render();
}
$("cad72").onclick=()=>quickStart72(false);
function closing74(s,c){
 if(!c.parts||!s.combo)return null;
 const pos=cursor64(s,c);
 const isClose=n=>{
  const r=atStep(c,n);
  return Number(s.combo[r.group-1].rows[r.step-1].op)===11;
 };
 return {pos,marked:pos>0&&isClose(pos),next:pos<c.actions&&isClose(pos+1),
  planned:s.combo.some(g=>g.rows.some(r=>Number(r.op)===11))};
}
function showRing75(s,c){
 if(s.history.length)return false;
 return chainMode(s)||!c.valid||!c.total||Number(s.counter)<c.total;
}
$("am72").onclick=()=>{
 if(showRing75(state,calc()))return quickStart72(true);
 if(state.finished||state.snout65===8)return;
 const step=closing74(state,calc());
 if(step?.next)return window.CrocheApp.point(1);
 if(step?.marked)return window.CrocheApp.point(-1);
 if(step?.planned){alert("El cierre ya está en la secuencia. Pulsa cuando llegues a él.");return}
 state.close74=!state.close74;saveAll();render();
};
function startDisplay72(s,c){
 $("d02StitchPicker").classList.add("start72");
 $("cad72").disabled=$("am72").disabled=!!s.finished||s.snout65===8;
 $("cad72").setAttribute("aria-pressed",String(!!s.preparedChains));
 const first=showRing75(s,c);
 $("am72").innerHTML=first?"Anillo<br>mágico":"Cerrar<br>con pd";
 $("am72").setAttribute("aria-label",first?"Anillo mágico":"Cerrar con punto deslizado");
 $("am72").setAttribute("aria-pressed",String(first?!!s.ringReady:!!(s.close74||closing74(s,c)?.marked)));
 $("cad72").textContent=s.preparedChains?s.preparedChains+" cad":"Cadeneta";
}
function formula72(s,value){
 if(chainMode(s))return value||"—";
 let text=value||"";
 if(s.ringReady){
  if(!text)text="Anillo mágico";
  else if(s.combo||s.history.length)text="AM, "+text;
 }
 if(s.preparedChains){
  const chain=s.preparedChains+" cad";
  if(s.ringReady&&text){
   const close=text.match(/, (?:1 )?pd cierre$/);
   text=close?text.slice(0,-close[0].length)+", "+chain+close[0]:text+", "+chain;
  }else text=chain+(text?", "+text:"");
 }
 if(s.close74&&!s.combo?.some(g=>g.rows.some(r=>Number(r.op)===11)))text+=", cierre con pd";
 return text||"—";
}
function guide64(s,c){
 startDisplay72(s,c);
 const f=$("d02Formula"),value=c.valid?compact65(c):s.quantity===""?"":"—";
 if(!s.history.length&&s.quantity===""&&!s.combo){$("d02Total").textContent="0"}
 const formula=s.snout65===8?compact65(evaluateGroups(snout65(7),42)):formula72(s,value);
 if(s.snout65===8){
  $("d02RoundCount").textContent=7;$("d02RoundPlus").disabled=$("d02RoundMinus").disabled=true;
  $("d02PointPlus").disabled=$("d02PointMinus").disabled=true;
  $("d02PointCount").textContent="36";$("d02Initial").textContent="42";
  $("d02OperationPickerLabel").textContent="Terminada";$("d02QuantityInput").value="36";
  updateD02PointProgress(36,36,true);
 }
 f.textContent=formula;highlight83(f,s,c,formula);f.setAttribute("aria-label",formula);
 f.onclick=()=>alert(c.valid?(formula+(c.sequence&&c.sequence!==formula&&c.parts?.some(p=>p.runs.some(r=>r.color))?"\n\n"+c.sequence:"")):c.dist);
 f.style.setProperty("pointer-events","auto","important");
 if(c.parts){
  const pos=cursor64(s,c),r=atStep(c,pos);
  $("d02PointMinus").disabled=!pos;$("d02PointPlus").disabled=pos>=c.actions;
  if(c.actions!==c.total)updateD02PointProgress(s.counter,c.total,!!s.finished);
  const point=$("d02PointCount");
  let note="";
  if(!r.give)note=(pos?r.local:0)+"/"+r.length+" "+(r.text.includes("cad")?"cad":r.text.includes("saltar")?"saltar":"cierre");
  if(s.snout65===1&&pos===12)note="Desde la 2.ª cad";
  
  if(note)point.innerHTML='<span>'+s.counter+'</span><small>'+esc(note)+'</small>';

 }
 if(s.oval84&&!s.history.length&&c.valid){
  const first=c.parts?.[0]?.runs[0],start=[9,13].includes(first?.op)?first.length:0;
  const pos=c.parts?cursor64(s,c):s.counter;
  const tip=s.counter===s.oval84.turn?"Gira · sigue por el lado opuesto":pos===start?"Empieza en la cadeneta "+s.oval84.from+" desde el ganchillo":"";
  if(tip){f.innerHTML='<span class="turn84">'+esc(tip)+'</span><span>'+esc(formula)+'</span>';f.setAttribute("aria-label",tip+". "+formula);f.scrollTop=0}
 }
 $("pieces64").textContent="Piezas · "+(s.partName||"Principal")+" ▾";
}
function chainMode(pr){
 return /^(Cadeneta|2 cadenetas)/.test(pr.stitch||"");
}
function savedPoints(pr){
 if(pr.partDone82)return 0;
 return Number(chainMode(pr)?pr.beforeChains?.counter:pr.counter)||0;
}
function startChains(stitch="Cadeneta"){
 if(!chainMode(state)){
  const {stitch:old,operation,quantity,counter}=state;
  state.beforeChains={stitch:old,operation,quantity:setupRing(state)?6:quantity,counter};
 }
 state.stitch=stitch;
 state.operation="Cadenetas";
 state.quantity=Number(stitch.match(/\d+/)?.[0])||1;
 state.counter=0;
}
function endChains(){
 if(state.counter>0&&state.counter===Number(state.quantity))state.preparedChains=state.counter;
 const previous=state.beforeChains||{stitch:"Punto bajo (pb)",operation:"Aumentos",quantity:state.history[0]?.total||6,counter:0};
 Object.assign(state,previous);
 delete state.beforeChains;
 if(state.stitch.startsWith("Anillo"))state.stitch="Punto bajo (pb)";
 if(state.operation==="Cadenetas")selectOperation(state.history.length?"Mantener punto":"Aumentos");
}
function selectStitch(name){
 if(state.snout65===8)delete state.snout65;
 if(state.combo){if(!confirm("¿Salir de la secuencia para cambiar el punto?"))return;delete state.snout65;delete state.combo;delete state.action64;delete state.base64Count;selectOperation(state.history.length?"Mantener punto":"Aumentos")}
 if(name.startsWith("Anillo")&&!state.history.length){state.counter=0;state.preparedChains=0;delete state.ringReady;state.quantity=1}
 
 if(chainMode({stitch:name}))return startChains(name);
 if(chainMode(state))endChains();
 if(setupRing(state)&&!name.startsWith("Anillo"))state.quantity=6;
 state.stitch=name;
}
function pointStyle81(pr,c){
 const pos=Number(pr.counter);
 const run=c.parts?atStep(c,cursor64(pr,c)):null;
 const ink=hex76(run?.thread76||(pr.color==="Otros"?pr.customColor:pr.color));
 let increase=false,decrease=false;
 if(run){
  increase=!!(pos&&run.red);decrease=!!(pos&&run.blue);
 }else if(pos>0&&c.valid&&!c.first&&!chainMode(pr)){
  const q=Number(pr.quantity);
  const end=q>0?Math.floor(Math.ceil(pos*q/c.total)*c.total/q):0;
  increase=pr.operation==="Aumentos"&&(pos===end||pos===end-1);
  decrease=pr.operation==="Disminuciones"&&pos===end;
 }
 const value=parseInt(ink.slice(1),16);
 const light=.299*(value>>16)+.587*((value>>8)&255)+.114*(value&255)>157;
 return {ink,increase,decrease,light};
}
function selectOperation(op){
 if(state.snout65===8)delete state.snout65;
 if(op==="Secuencia"){open61();return}
 if(state.combo){delete state.snout65;delete state.combo;delete state.action64;delete state.base64Count}
 
 if(op==="Cadenetas")return startChains();
 if(chainMode(state))endChains();
 state.operation=op;
 state.counter=0;
 const h=state.history;
 if(!h.length)return;
 const prev=Number(h[h.length-1].total), base=Number(h[0].total);
 if(op==="Mantener punto")state.quantity=prev;
 else if(op==="Cadenetas")state.quantity=2;
 else{
  const max=op==="Disminuciones"?Math.floor(prev/2):prev;
  if(max<1){state.operation="Mantener punto";state.quantity=prev;return}
  state.quantity=Math.min(base,max);
 }
}
function calc(pr=state){
 if(pr.partDone82)return calc({...pr,partDone82:false,history:pr.history.slice(0,-1)});
 const h=pr.history||[], first=!h.length, initial=first?0:Number(h[h.length-1].total);
 const q=Number(pr.quantity),op=pr.operation,st=pr.stitch||"";
 const ring=st.startsWith("Anillo");
 const ab=st.startsWith("Punto deslizado")?"pd":ring?"pb":(SYMBOLS.find(x=>x[0]===st)?.[1]||"pb");
 const result=(total,dist)=>({first,initial,total,dist,valid:total>0&&Number.isSafeInteger(total)});
 if(setupRing(pr))return {...result(0,"Anillo mágico · preparación"),valid:true};
 if(pr.combo)return {...evaluateGroups(pr.combo,pr.base64Count??initial),first};
 if(chainMode(pr))return Number.isSafeInteger(q)&&q>0&&q<=999999?result(q,q===1?"1 cadeneta":q+" cadenetas"):result(0,"Revisa la cantidad");
 if(!first&&op==="Mantener punto")return result(initial,initial+" "+ab);
 if(!Number.isSafeInteger(q)||q<1||q>999999)return result(0,"Revisa la cantidad");
 if(st.startsWith("Unir con punto deslizado"))return result(0,"Añade el cierre con ＋");
 if(first&&pr.ringReady)return result(q,q+" "+ab+" en AM");
 if(first)return result(q,ring&&op!=="Cadenetas"?'('+q+' pb en un anillo mágico)':q+' '+ab+(op==="Cadenetas"?' en la primera cad':''));
 if(op==="Cadenetas")return result(initial,q+" cad de subida + "+initial+" "+ab);
 const dec=op==="Disminuciones", units=dec?2:1, max=Math.floor(initial/units);
 if(q>max)return result(0,"Máximo "+max+(dec?" dism":" aum"));
 const total=initial+(dec?-q:q), n=Math.floor(initial/q)-units, rem=initial%q;
 const name=dec?"disminución":"aumento", short=dec?"dism":"aum";
 if(!rem)return result(total,n?'('+n+' '+ab+' + 1 '+name+') × '+q:q+' '+(q===1?name:dec?'disminuciones':'aumentos'));
 // Distribute the remainder evenly across the repeats.
 const blocks=[];
 for(let i=0;i<q;i++){
  const k=n+Math.floor((i+1)*rem/q)-Math.floor(i*rem/q);
  const last=blocks[blocks.length-1];
  if(last&&last.k===k)last.times++;
  else blocks.push({k,times:1});
 }
 const seq=blocks.map(({k,times})=>{
  const group=(k?k+' '+ab+' + ':'')+'1 '+short;
  return times===1?group:'('+group+') × '+times;
 }).join(', ');
 const r=result(total,seq.length<=35?seq:q+' '+short+' · '+n+' o '+(n+1)+' '+ab+' entre cada uno');
 r.sequence=seq;
 return r;
}
function svg(kind){
 let s='<svg viewBox="0 0 48 48" fill="none" stroke="#f4dfc4" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">';
 const line=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1}L${x2} ${y2}"/>`;
 if(kind==="oval"||kind==="2oval")s+=kind==="2oval"?'<ellipse cx="15" cy="24" rx="10" ry="5"/><ellipse cx="34" cy="24" rx="10" ry="5"/>':'<ellipse cx="24" cy="24" rx="15" ry="7"/>';
 else if(kind==="dot")s+='<circle cx="24" cy="24" r="5" fill="#f4dfc4"/>';
 else if(kind==="plus")s+=line(24,10,24,38)+line(10,24,38,24);
 else if(kind==="x")s+=line(14,14,34,34)+line(34,14,14,34);
 else if(kind.startsWith("t")){s+=line(24,12,24,39)+line(12,12,36,12);let n=kind==="t"?0:kind==="t1"?1:kind==="t2"?2:kind==="t3"?3:4;for(let i=0;i<n;i++)s+=line(18,19+i*5,30,19+i*5)}
 else if(kind==="ring")s+='<path d="M24 39 C9 38 6 20 15 10 C27 -2 43 9 39 25 C36 39 17 39 14 27 C11 17 22 11 30 16 C36 20 32 29 26 29 C21 29 20 23 24 21"/>';
 else if(kind==="ring2"||kind==="ring3")s+='<ellipse cx="24" cy="24" rx="10" ry="14"/>'+line(14,24,34,24)+(kind==="ring2"?line(24,10,24,38):'');
 else if(kind==="v"||kind==="vc"||kind==="w"||kind==="wc"||kind==="fan"){let n=kind.startsWith("w")?3:kind==="fan"?5:2;for(let i=0;i<n;i++){let x=24+(i-(n-1)/2)*9;s+=line(24,36,x,13)}if(kind.endsWith("c"))s+='<ellipse cx="24" cy="8" rx="5" ry="2"/>'}
 else if(kind.startsWith("join")){let n=kind==="join2"?2:kind==="join3"?3:4;for(let i=0;i<n;i++){let x=24+(i-(n-1)/2)*9;s+=line(x,10,24,36)}s+=line(17,36,31,36)}
 else if(kind.startsWith("rel"))s+='<path d="M13 14 Q24 2 35 14 Q24 26 13 14Z"/>'+line(24,14,24,40);
 else if(kind==="cross"||kind==="cross2")s+=line(12,12,36,38)+line(36,12,12,38)+line(24,8,24,40);
 else if(kind==="crab")s+=line(24,8,24,39)+line(14,12,34,12)+line(16,22,32,22)+line(18,32,30,32);
 else if(kind==="pop"||kind==="pine")s+='<ellipse cx="24" cy="24" rx="10" ry="16"/><path d="M16 18 Q24 8 32 18 M16 25 Q24 15 32 25 M16 32 Q24 22 32 32"/>';
 else if(kind==="picot"||kind==="picot2")s+='<path d="M12 34 L24 12 L36 34 Z"/>'+(kind==="picot2"?'<ellipse cx="37" cy="12" rx="7" ry="3"/>':'');
 else if(kind==="chainx")s+=line(10,24,38,24)+'<ellipse cx="24" cy="12" rx="6" ry="3"/>';
 else if(kind==="chaincross")s+='<path d="M24 8 C9 8 9 20 24 24 C39 28 39 40 24 40 C9 40 9 28 24 24 C39 20 39 8 24 8Z"/>';
 else if(kind==="arc")s+='<path d="M7 30 Q24 4 41 30"/>';
 else if(kind==="arrow")s+=line(7,24,40,24)+line(31,15,40,24)+line(31,33,40,24);
 else if(kind==="repeat")s+='<text x="24" y="31" text-anchor="middle" fill="#f4dfc4" stroke="none" font-size="25">*</text>';
 else if(kind==="start")s+='<path d="M12 10 L38 24 L12 38 Z" fill="#f4dfc4"/>';
 else if(kind==="end")s+='<rect x="15" y="15" width="18" height="18" fill="#f4dfc4"/>';
 else if(kind==="front"||kind==="back"||kind==="both")s+='<path d="M7 27 Q24 5 41 27"/>'+(kind!=="back"?line(7,34,41,34):'')+(kind!=="front"?line(7,39,41,39):'');
 else if(kind==="joinmark")s+='<path d="M10 24 Q24 5 38 24" />'+line(24,24,32,32);
 else if(kind==="backloop")s+='<path d="M10 25 Q24 7 38 25"/>';
 else if(kind==="frontloop")s+='<path d="M10 23 Q24 41 38 23"/>';
 else if(kind==="decrease"||kind==="decrease2") {let n=kind==="decrease"?2:3;for(let i=0;i<n;i++){let x=12+i*12;s+=line(x,8,24,38)}s+=line(24,38,35,8)}
 else if(kind==="chain3"||kind==="chain5") {let n=kind==="chain3"?3:5;for(let i=0;i<n;i++){let a=Math.PI*(1+i/(n-1));let x=24+17*Math.cos(a),y=25-17*Math.sin(a);s+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="5" ry="8" transform="rotate(${(-35+i*(70/(n-1))).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`}}
 else if(kind==="picot3")s+='<ellipse cx="11" cy="25" rx="5" ry="8"/><ellipse cx="24" cy="11" rx="7" ry="5"/><ellipse cx="37" cy="25" rx="5" ry="8"/><circle cx="24" cy="32" r="4" fill="#f4dfc4"/>';
 else if(kind==="crossdouble"||kind==="crosschain")s+=line(12,8,24,39)+line(36,8,24,39)+line(16,22,32,22)+(kind==="crosschain"?'<ellipse cx="24" cy="7" rx="6" ry="3"/>':'');
 else if(kind==="frontpost"||kind==="backpost")s+=line(24,8,24,38)+line(12,8,36,8)+line(15,18,33,18)+`<path d="${kind==="frontpost"?'M17 28 Q24 18 31 28':'M17 28 Q24 38 31 28'}"/>`;
 else if(kind==="shell5"||kind==="fan5"){for(let i=0;i<5;i++){let x=8+i*8;s+=line(24,38,x,9)}if(kind==="shell5")s+='<path d="M8 9 Q24 -1 40 9"/>'}
 else if(kind==="arrowleft")s+=line(41,24,7,24)+line(16,15,7,24)+line(16,33,7,24);
 else if(kind==="group3pa"||kind==="group3mpb"||kind==="popcorn5"){let n=kind==="popcorn5"?5:3;for(let i=0;i<n;i++){let x=24+(i-(n-1)/2)*8;s+=line(x,39,24,9)}s+=`<ellipse cx="24" cy="10" rx="${kind==="popcorn5"?10:7}" ry="4"/>`}
 else if(kind==="vpoint")s+=line(9,9,24,39)+line(39,9,24,39)+'<ellipse cx="24" cy="9" rx="8" ry="4"/>';
 else if(kind==="startoutline")s+='<path d="M24 7 L42 39 L6 39 Z"/>';
 else if(kind==="endtriangle")s+='<path d="M24 7 L42 39 L6 39 Z" fill="#f4dfc4"/>';
 else s+='<path d="M10 34 Q24 8 38 34"/>'+line(12,34,36,34);
 return s+'</svg>'
}
const STITCH_SYMBOLS=Object.fromEntries(SYMBOLS.map(([name,abbr,kind])=>[name,kind]));
function greenSymbol(kind){return svg(kind).replaceAll('#f4dfc4','#008b48').replace('<svg ','<svg aria-hidden="true" ')}
function stitchDisplayLabel(name,abbr){
 const already=/\s\([^)]*\)$/.test(name);
 return already?name:`${name} (${abbr})`;
}
function renderStitchPicker(){
 const selected=state.stitch||"Anillo mágico (MR)";
 const selectedEntry=SYMBOLS.find(([name])=>name===selected)||SYMBOLS[0];
 const kind=selectedEntry[2]||"x";
 $("selectedStitchLabel").textContent=stitchDisplayLabel(selectedEntry[0],selectedEntry[1]);
 $("selectedStitchSymbol").innerHTML=greenSymbol(kind);
 const optionMarkup=SYMBOLS.map(([name,abbr,symbolKind])=>{
  const label=stitchDisplayLabel(name,abbr);
  const redSymbol=svg(symbolKind).replaceAll('#f4dfc4','#d62828').replace('<svg ','<svg aria-hidden="true" ');
  return `<button type="button" class="stitch-option" role="option" aria-selected="${name===selected}" data-stitch="${esc(name)}"><span class="stitch-symbol">${redSymbol}</span><span class="stitch-option-label">${esc(label)}</span></button>`;
 }).join("");
 const legacyMenu=document.getElementById("stitchPickerMenu");
 if(legacyMenu)legacyMenu.innerHTML=optionMarkup;
 const activeMenu=document.getElementById("d02StitchMenu");
 if(activeMenu){
  activeMenu.innerHTML=SYMBOLS.map(([name,abbr,symbolKind])=>{
   const label=stitchDisplayLabel(name,abbr);
   const redSymbol=svg(symbolKind).replaceAll('#f4dfc4','#d62828').replace('<svg ','<svg aria-hidden="true" ');
   return `<button type="button" class="d02-stitch-option" role="option" aria-selected="${name===selected}" data-stitch="${esc(name)}"><span class="d02-stitch-symbol">${redSymbol}</span><span class="d02-stitch-label">${esc(label)}</span></button>`;
  }).join("");
  const activeLabel=document.getElementById("d02StitchPickerLabel");
  const activeSymbol=document.getElementById("d02StitchPickerSymbol");
  if(activeLabel)activeLabel.textContent=stitchDisplayLabel(selectedEntry[0],selectedEntry[1]);
  if(activeSymbol)activeSymbol.innerHTML=svg(kind).replaceAll('#f4dfc4','#d62828').replace('<svg ','<svg aria-hidden="true" ');
 }
}
function renderSymbols(){$("symbolsList").innerHTML=SYMBOLS.map(([name,abbr,kind])=>`<div class="symbol-card">${svg(kind).replaceAll('#f4dfc4','#008b48')}<b>${esc(name)}</b><small>(${esc(abbr)})</small></div>`).join("")}

const D02_OPERATIONS=["Mantener punto","Aumentos","Disminuciones"];
function renderOperationPicker(){
 const label=document.getElementById("d02OperationPickerLabel");
 const menu=document.getElementById("d02OperationMenu");
 const initial=!state.history.length,locked=initial||chainMode(state);
 const title=state.combo?"Secuencia":setupRing(state)?"Inicio":chainMode(state)?"Preparación":initial?"Inicio":state.operation;
 label.textContent=title;
 $("d02OperationPickerButton").disabled=locked;
 $("d02OperationPickerButton").setAttribute("aria-label","Operación · "+title);
 $("d02OperationPickerButton").classList.toggle("initial68",locked);
 if(menu){
  menu.innerHTML=D02_OPERATIONS.map(op=>`<button type="button" class="d02-operation-option" role="option" aria-selected="${op===title}" data-operation="${esc(op)}">${esc(op)}</button>`).join("");
 }
}


const D02_YARN_COLORS={
 "Amarillo":"#f5d547","Azul":"#3478b8","Azul marino":"#243b64",
 "Beige":"#d8c3a5","Blanco":"#fffdf5","Burdeos":"#70283b",
 "Celeste":"#8ccfe8","Coral":"#f08075","Crudo":"#f2e8d5",
 "Dorado":"#c99a35","Fucsia":"#d62d8b","Granate":"#7b1e3a",
 "Gris":"#92979b","Lila":"#b99ad6","Magenta":"#c21875",
 "Marrón claro":"#c89e77","Marrón":"#79533b","Morado":"#7a4e9b","Mostaza":"#d6a62e",
 "Naranja":"#ed8a28","Negro":"#242424","Ocre":"#c59a42",
 "Plata":"#c5c9cc","Rojo":"#d62828","Rosa":"#e9a9bd",
 "Salmón":"#e9957e","Turquesa":"#43b8b0","Verde":"#54865b",
 "Verde menta":"#9ccfb3","Verde oliva":"#7b8b3a","Violeta":"#76509a"
};
function baseYarn76(){
 return state.color==="Otros"?(state.customColor||"Otros"):state.color;
}
function hex76(name){
 return /^#[a-f0-9]{6}$/i.test(name)?name:D02_YARN_COLORS[name]||"#fffaf3";
}
function ink76(hex){
 const n=parseInt(hex.slice(1),16);
 return .299*(n>>16)+.587*((n>>8)&255)+.114*(n&255)<145?"#fff":"#40230e";
}
function rememberYarn77(pr){
 const hex=pr?.customColor;
 if(!/^#[a-f0-9]{6}$/i.test(hex)||pr.yarns77?.includes(hex))return;
 pr.yarns77=[hex,...(pr.yarns77||[])];
}
function stepYarn76(r,previous){
 const name=r.color||previous,hex=hex76(name);
 return `<div class="yarn76">Color<button type="button" class="swatch77" data-act="yarn" aria-haspopup="dialog" aria-label="Color del paso · ${esc(name)}" style="background:${hex};color:${ink76(hex)}">${esc(name.startsWith("#")?"Otros":name)}</button></div>`;
}
let row77=null;
function openYarn77(i,j){
 row77=draft61[i].rows[j];
 select67(i,j);
 const steps=draft61.flatMap(g=>g.rows);
 const previous=steps.slice(0,steps.indexOf(row77)).reverse().find(r=>r.color)?.color||baseYarn76();
 const choices=[["",previous,"Seguir · "+(previous.startsWith("#")?"Otros":previous)]];
 const sampled=new Set([state.customColor,...(state.yarns77||[]),...steps.map(r=>r.color)]);
 for(const hex of sampled)if(/^#[0-9a-f]{6}$/i.test(hex))choices.push([hex,hex,"Otros · "+hex]);
 for(const name of Object.keys(D02_YARN_COLORS).sort((a,b)=>a.localeCompare(b,"es")))choices.push([name,name,name]);
 $("yarnTitle77").textContent="Color · Grupo "+(i+1)+" · Paso "+(j+1);
 $("palette77").innerHTML=choices.map(([value,name,title])=>`<button type="button" data-choice="${esc(value)}" aria-pressed="${value===(row77.color||"")}"><i aria-hidden="true" style="background:${hex76(name)}"></i>${esc(title)}</button>`).join("");
 $("yarn77").showModal();$("palette77").scrollTop=0;
}
function setYarn77(row,color){
 if(color)row.color=color;else delete row.color;
 active67=row;
 const main=$("mix61").querySelector("main"),scroll=main.scrollTop;
 draw61();main.scrollTop=scroll;
}
$("palette77").onclick=e=>{
 const b=e.target.closest("[data-choice]");if(!b||!row77)return;
 $("yarn77").close();setYarn77(row77,b.dataset.choice);row77=null;
};
$("cancel77").onclick=()=>$("yarn77").close();
function repeatField77(g,i){
 const auto=g.times==="auto";
 return `<div class="repeat77">
 <div><b>Repetir · <span class="scope80"></span></b><button type="button" data-act="auto77" aria-pressed="${auto}">Auto</button></div>
 <div>${[1,2,3].map(n=>`<button type="button" data-act="times77" data-count="${n}" aria-pressed="${+g.times===n}">×${n}</button>`).join("")}
 <label>× <input aria-label="Repeticiones del grupo ${i+1}" inputmode="numeric" pattern="[0-9]*" data-field="times" placeholder="Otra" value="${auto?"":esc(g.times)}"></label></div>
 </div>`;
}
function refreshTimes77(c){
 $("mixGroups").querySelectorAll(".repeat77").forEach((box,i)=>{
  const g=draft61[i],auto=g.times==="auto",part=c.parts?.find(p=>p.origin===i&&p.repeated);
  const n=auto?part?.times:Number(g.times);
  const input=box.querySelector("input");
  if(auto&&input!==document.activeElement)input.value=n||"";
  box.querySelector('[data-act="auto77"]').setAttribute("aria-pressed",String(auto));
  box.querySelectorAll("[data-count]").forEach(b=>b.setAttribute("aria-pressed",String(!auto&&Number(b.dataset.count)===n)));

 });
}
function currentYarn76(s,c){
 if(!c.parts||!s.combo||!c.parts.some(p=>p.runs.some(r=>r.color)))return;
 const run=atStep(c,cursor64(s,c));
 const name=run.thread76||baseYarn76(),hex=hex76(name);
 const btn=$("d02YarnPickerButton"),label=$("d02YarnPickerLabel");
 btn.style.setProperty("background",hex,"important");
 btn.style.setProperty("color",ink76(hex),"important");
 label.textContent=name.startsWith("#")?"Otros":name;
}
function sameSteps76(a,b){
 return JSON.stringify(a,(k,v)=>k==="color"?undefined:v)===JSON.stringify(b,(k,v)=>k==="color"?undefined:v);
}
$("pattern76").onclick=()=>{
 if(state.initial!==8)return;
 const first=draft61[0]?.rows[0];
 if((draft61.length>1||draft61[0].rows.length>1||first?.color||+first?.n!==1||first?.op||first?.st!=="pb"||$("quick65").value.trim())&&!confirm("¿Sustituir los pasos del editor por el ejemplo de 12 puntos?"))return;
 const pb=(op=0,color)=>({st:"pb",n:1,op,...(color?{color}:{})});
 draft61=[
  {times:2,rows:[pb(0,"Blanco"),pb(1)]},
  {times:1,rows:[pb(),pb(1,"Marrón claro")]},
  {times:1,rows:[pb(0,"Blanco"),pb(1),pb(11)]}
 ];
 if(!state.preparedChains){
  delete draft61[0].rows[0].color;
  draft61.unshift({times:1,rows:[pb(9,"Blanco")]});
 }
 $("quick65").value="";$("base64Count").value=8;
 $("mixInfo").textContent="Repite (pb, aum) dos veces. El pb siguiente se hace una sola vez. Solo el aumento de los puntos 8 y 9 va en marrón claro.";
 draft61.slice(1).forEach(g=>folded79.add(g));active67=draft61[0].rows[0];draw61();$("mix61").querySelector("main").scrollTop=0;
};

function renderD02YarnPicker(){
 const button=document.getElementById("d02YarnPickerButton");
 const label=document.getElementById("d02YarnPickerLabel");
 const menu=document.getElementById("d02YarnMenu");
 const panel=document.getElementById("d02OtherColorPanel");
 if(!button||!label||!menu||!panel)return;
 const isOther=state.color==="Otros";
 const hex=isOther?(state.customColor||"#fffaf3"):(D02_YARN_COLORS[state.color]||"#fffaf3");
 const rgb=hex.match(/^#([0-9a-f]{6})$/i);
 let ink="#542713";
 if(rgb){const v=parseInt(rgb[1],16),r=(v>>16)&255,g=(v>>8)&255,b=v&255;ink=(.299*r+.587*g+.114*b)<145?"#ffffff":"#542713";}
 button.style.setProperty("background",hex,"important");
 button.style.setProperty("color",ink,"important");
 button.style.setProperty("border","0","important");
 button.style.setProperty("outline","0","important");
 button.style.setProperty("box-shadow","none","important");
 label.textContent=isOther?(state.customColor?"Otros":"Elegir color"):(state.color||"Seleccionar color");
 panel.classList.add("hidden"); // v58: solo selector nativo de iOS, sin ventana duplicada
 const yarnOptions=[
  ["Otros","linear-gradient(135deg,#e9a9bd,#f5d547,#43b8b0)"],
  ...Object.entries(D02_YARN_COLORS).sort((a,b)=>a[0].localeCompare(b[0],"es",{sensitivity:"base"}))
 ];
 menu.innerHTML=yarnOptions.map(([name,color])=>
  `<button type="button" class="d02-yarn-option" role="option" aria-selected="${state.color===name}" data-yarn-color="${esc(name)}"><span class="d02-yarn-swatch" style="background:${color}"></span>${esc(name)}</button>`
 ).join("");
}

function tones76(hex){
 const value=parseInt(/^#[a-f0-9]{6}$/i.test(hex)?hex.slice(1):"b69779",16);
 const end=[value>>16,(value>>8)&255,value&255];
 // Mezclar cada tramo con blanco. En hilos casi blancos se usa una base
 // ligeramente más oscura para distinguir el avance sobre el fondo crema.
 const pale=end.every(v=>v>225);
 const start=end.map(v=>Math.round(pale?v*.84:255+(v-255)*.16));
 return {start,end};
}
function yarnGradient75(segments){
 const stops=[],steps=Math.min(segments,1024);
 const base=tones76(hex76(baseYarn76()));
 const parts=state.combo?calc().parts:null;
 let partIndex=0,offset=0;
 const colored=parts?.some(p=>p.runs.some(r=>r.color));
 const cache=new Map();
 function toneAt(point){
  if(!colored)return base;
  while(partIndex<parts.length){
   const part=parts[partIndex],length=part.made*part.times;
   if(point>=offset+length){offset+=length;partIndex++;continue}
   const local=(point-offset)%part.made;
   const name=part.runs.find(r=>r.end>local)?.thread76;
   if(!name)return base;
   if(!cache.has(name))cache.set(name,tones76(hex76(name)));
   return cache.get(name);
  }
  return base;
 }
 for(let i=0;i<steps;i++){
  const {start,end}=toneAt(Math.floor(i*segments/steps));
  const t=steps===1?1:i/(steps-1);
  const rgb=start.map((v,k)=>Math.round(v+(end[k]-v)*t));
  const color=`rgb(${rgb.join(", ")})`;
  stops.push(`${color} ${i/steps*100}%`,`${color} ${(i+1)/steps*100}%`);
 }
 return "linear-gradient(to right,"+stops.join(",")+")";
}
function updateD02PointProgress(counter,quantity,finished=false){
 const fill=document.getElementById("d02PointProgressFill");
 if(!fill)return;
 const limit=Math.max(0,Math.floor(Number(quantity)||0));
 const count=Math.max(0,Math.min(limit,Math.floor(Number(counter)||0)));
 const ratio=limit>0?count/limit:0;
 const segments=Math.max(1,limit);
 // The fill grows with the counter. Scale its gradient to the full track width,
 // so 4/6 points reveals exactly the first four of six color segments.
 fill.style.setProperty("width",(ratio*100)+"%","important");
 fill.style.setProperty("background-image",ratio>0?yarnGradient75(segments):"none","important");
 fill.style.backgroundSize=(ratio>0?(100/ratio):100)+"% 100%";
 fill.style.backgroundRepeat="no-repeat";
 fill.style.setProperty("box-shadow",count?"inset 0 0 0 .75px #90674b":"none","important");
 fill.style.backgroundColor="transparent";
 fill.style.clipPath="none";
 fill.style.webkitClipPath="none";
}

const projectPhotoUrls=new Map();
const projectPdfThumbs=new Map();
let projectsRenderToken=0,projectCreatePhotoFile=null,projectCreatePhotoUrl=null;
let historySummaryToken=0;
async function renderHistoryProjectSummary(projectState){
 const host=document.getElementById("historyProjectHeader");
 if(!host)return;
 const token=++historySummaryToken;
 const projectId=activeId;
 const pr=projects&&projects[projectId]?projects[projectId]:null;
 if(!pr){host.querySelectorAll("strong,span,b").forEach(el=>{el.textContent="";});return;}
 if(!pr)return;
 const history=Array.isArray(pr.history)?pr.history:[];
 const points=history.reduce((sum,row)=>sum+Math.max(0,Number(row.total)||0),0)
   +(pr.finished?0:Math.max(0,savedPoints(pr)));
 const rounds=history.length;
 const targetRounds=Math.max(0,Number(pr.totalRounds)||0);
 const quantity=calc(pr).total;
 const currentCount=Math.max(0,Math.min(quantity,Math.floor(Number(pr.counter)||0)));
 const partial=!chainMode(pr)&&quantity>0?Math.min(1,currentCount/quantity):0;
 const progress=pr.finished?100:(targetRounds>0?Math.min(100,Math.round(((rounds+partial)/targetRounds)*100)):null);
 const put=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
 put("historyProjectName",pr.partName||String(pr.project||"Proyecto"));
 put("historyProjectStatus",pr.finished?"Finalizado":"En curso");
 const status=document.getElementById("historyProjectStatus");
 if(status)status.classList.toggle("finished",!!pr.finished);
 put("historyHeaderPoints",points.toLocaleString("es-ES"));
 put("historyHeaderRounds",rounds.toLocaleString("es-ES"));
 put("historyHeaderTime",formatProjectTime(timerElapsedMs(pr)));
 put("historyProjectProgressText",progress===null?"—%":progress+"%");
 const fill=document.getElementById("historyProjectProgressFill");
 if(fill)fill.style.width=(progress===null?0:progress)+"%";
 const photoBox=document.getElementById("historyProjectPhoto");
 if(photoBox){
  photoBox.innerHTML="🧶";
  const photo=await getProjectPhoto(projectId);
  if(token!==historySummaryToken||projectId!==activeId)return;
  if(photo){
   if(String(photo.type||"").startsWith("image/")){
    let url=projectPhotoUrls.get(projectId);
    if(!url){url=URL.createObjectURL(photo);projectPhotoUrls.set(projectId,url);}
    photoBox.innerHTML=`<img src="${url}" alt="Fotografía de ${esc(pr.project||"proyecto")}">`;
   }else if(isProjectPdf(photo)){
    const thumb=await renderProjectPdfThumbnail(photo,360);
    if(token!==historySummaryToken||projectId!==activeId)return;
    photoBox.innerHTML=thumb?`<img src="${thumb}" alt="Primera página del PDF"><b class="history-pdf-tag">PDF</b>`:"📄";
   }else photoBox.innerHTML="📄";
  }
 }
}
function showProjectsScreen(){
 const home=$("homeScreen"),workspace=$("workspace"),counter=$("counterDesign02"),history=$("historyDesign02"),screen=$("projectsDesign02");
 if(home)home.classList.add("hidden");
 if(workspace)workspace.classList.add("hidden");
 if(counter)counter.classList.add("hidden");
 if(history)history.classList.add("hidden");
 if(screen)screen.classList.remove("hidden");
 scrollAppToTop();
 renderProjectsPage();
}
async function renderProjectsPage(){
 const list=$("projectsLiveList");if(!list)return;
 const token=++projectsRenderToken;
 const entries=Object.entries(projects||{}).sort((a,b)=>{
  const statusOf=pr=>{
   if(!pr)return "active";
   if(pr.finished===true || String(pr.status||"").toLowerCase()==="finalizado")return "finished";
   return "active";
  };
  const aFinished=statusOf(a[1])==="finished";
  const bFinished=statusOf(b[1])==="finished";
  if(aFinished!==bFinished)return aFinished?1:-1;
  return (b[1].recent82||b[1].savedAt||0)-(a[1].recent82||a[1].savedAt||0);
 });
 if(!entries.length){list.innerHTML='<div class="projects-empty">Todavía no tienes proyectos.<br>¡Crea el primero!</div>';return;}
 const rows=await Promise.all(entries.map(async([id,pr])=>{
  const photo=await getProjectPhoto(id);
  let photoSrc="";
  if(photo){
   if(projectPhotoUrls.has(id))photoSrc=projectPhotoUrls.get(id);
   else{photoSrc=URL.createObjectURL(photo);projectPhotoUrls.set(id,photoSrc);}
  }
  const history=Array.isArray(pr.history)?pr.history:[];
  const {rounds,points}=partTotals64(pr);
  const totalRounds=Math.max(0,Number(pr.totalRounds)||0);
  const progress=pr.finished?100:(totalRounds>0?Math.min(100,Math.round(rounds/totalRounds*100)):null);
  const pieceName=pr.partName||((pr.other64||[]).length?"Principal":"");
  const status=pr.finished?"Finalizado":(pr.saved?"Guardado":"En curso");
  const progressMarkup=progress===null?'<div class="project-live-progress"><span style="width:0%"></span></div><b class="project-live-percent">—</b>':`<div class="project-live-progress"><span style="width:${progress}%"></span></div><b class="project-live-percent">${progress}%</b>`;
  const isImage=!!photo&&String(photo.type||"").startsWith("image/");
  let photoMarkup='<span class="project-photo-placeholder" aria-hidden="true">🧶</span>';
  if(photo&&isImage)photoMarkup=`<img src="${photoSrc}" alt="Fotografía de ${esc(pr.project||"proyecto")}">`;
  else if(photo&&isProjectPdf(photo)){
   let thumb=projectPdfThumbs.get(id);
   if(thumb===undefined){thumb=await renderProjectPdfThumbnail(photo,360);projectPdfThumbs.set(id,thumb||null);}
   photoMarkup=thumb?`<span class="project-pdf-thumb"><img src="${thumb}" alt="Primera página del PDF"><b>PDF</b></span>`:projectFilePreviewMarkup(photo);
  }else if(photo)photoMarkup=projectFilePreviewMarkup(photo);
  return `<article class="project-live-card" data-project-card="${esc(id)}">
   <button type="button" class="project-open" data-open-project="${esc(id)}" aria-label="Abrir proyecto ${esc(pr.project||"sin nombre")}">
    <span class="project-photo">${photoMarkup}</span>
    <span class="project-live-info">
     <span class="project-live-title">${esc(pr.project||"Proyecto sin nombre")}</span>
     <span class="project-state82"><span class="project-live-status ${pr.finished?"finished":(pr.saved?"saved":"in-progress")}">${status}</span><span class="pieceName82">${esc(pieceName)}${pieceName&&pr.partDone82?" ✓":""}</span></span>
     <span class="project-live-stats"><span>🧶 ${points.toLocaleString("es-ES")} puntos</span><span>🌀 ${rounds} vueltas</span><span>⏱ ${formatProjectTime(timerElapsedMs(pr))}</span></span>
     <span style="display:flex;align-items:center;justify-content:center;gap:6px;width:100%">${progressMarkup}</span>
    </span>
   </button>
   <span class="project-live-actions">
    <button type="button" class="project-photo-edit" data-photo-project="${esc(id)}" aria-label="Cambiar fotografía" title="Cambiar fotografía">📷</button>
    <button type="button" class="project-delete" data-delete-project="${esc(id)}" aria-label="Eliminar proyecto" title="Eliminar proyecto">✕</button>
   </span>
  </article>`;
 }));
 if(token!==projectsRenderToken)return;
 list.innerHTML=rows.join("");
}
function closeProjectsCreateDialog(){
 const dialog=$("projectsCreateDialog");if(dialog)dialog.classList.add("hidden");
 if(projectCreatePhotoUrl){URL.revokeObjectURL(projectCreatePhotoUrl);projectCreatePhotoUrl=null;}
 projectCreatePhotoFile=null;
 const input=$("projectsCreatePhotoInput");if(input)input.value="";
 const preview=$("projectsCreatePhotoPreview");if(preview)preview.innerHTML="<span>🧶</span>";
}
function openProjectsCreateDialog(){
 const dialog=$("projectsCreateDialog");if(!dialog)return;
 closeProjectsCreateDialog();
 dialog.classList.remove("hidden");
 const name=$("projectsCreateName");if(name){name.value="";setTimeout(()=>name.focus(),80);}
}
async function createProjectFromProjectsPage(){
 const name=$("projectsCreateName")?.value.trim();
 if(!name){alert("Escribe un nombre para el proyecto.");$("projectsCreateName")?.focus();return;}
 saveAll();
 const id="p"+Date.now();
 projects[id]=fresh(name);activeId=id;state=projects[id];state.recent82=Date.now();startProjectTimer(state);currentPatternProject=id;activeTab="Vueltas";
 if(projectCreatePhotoFile)await storeProjectPhoto(id,projectCreatePhotoFile);
 closeProjectsCreateDialog();
 clearPatternPreview();render();loadProjectPattern();
 const screen=$("projectsDesign02");if(screen)screen.classList.add("hidden");
 const counter=$("counterDesign02");if(counter)counter.classList.remove("hidden");
 scrollAppToTop();window.dispatchEvent(new Event("croche:render"));
}
async function removeProjectFromProjectsPage(id){
 const pr=projects[id];if(!pr)return;
 if(!confirm(`¿Seguro que quieres eliminar definitivamente «${pr.project||"este proyecto"}»? Se borrarán sus vueltas, su patrón y su fotografía.`))return;
 await deletePattern(id);await deleteProjectPhoto(id);projectPdfThumbs.delete(id);
 const oldUrl=projectPhotoUrls.get(id);if(oldUrl){URL.revokeObjectURL(oldUrl);projectPhotoUrls.delete(id);}
 delete projects[id];
 const remaining=Object.keys(projects);
 if(!remaining.length){const freshId="p"+Date.now();projects[freshId]=fresh("Mi primer proyecto");activeId=freshId;state=projects[freshId];}
 else if(activeId===id){activeId=remaining[0];state=projects[activeId];}
 currentPatternProject=activeId;activeTab="Vueltas";clearPatternPreview();saveAll();render();renderProjectsPage();loadProjectPattern();
}

function render(){
 if(!Number(state.tabCounter))state.tabCounter=(state.history||[]).length+1;
 if(chainMode(state)&&!state.beforeChains){
  state.beforeChains={stitch:"Punto bajo (pb)",operation:"Aumentos",quantity:state.history[0]?.total||6,counter:0};
  state.operation="Cadenetas";
 }
 if(state.operation==="Mantener")state.operation="Mantener punto";
 $("mixOpen").hidden=false;
 if(setupRing(state))state.quantity=1;
 const fixed=!chainMode(state)&&state.history.length>0&&state.operation==="Mantener punto";
 if(fixed)state.quantity=state.history[state.history.length-1].total;
 $("quantity").readOnly=$("d02QuantityInput").readOnly=fixed||setupRing(state)||!!state.combo;
 let c=calc();
 const countLimit=(c.valid?c.total:0);
 state.counter=Math.max(0,Math.min(countLimit,Math.floor(Number(state.counter)||0)));
 $("projectPicker").innerHTML=Object.entries(projects).map(([id,p])=>`<option value="${esc(id)}">${esc(p.project||"Proyecto sin nombre")}</option>`).join("");
 $("projectPicker").value=activeId;$("finishProject").textContent=`Terminar proyecto · ${state.project||"Proyecto"}`;
 $("finishProject").classList.toggle("hidden",!!state.finished);
 $("deleteProject").classList.toggle("hidden",!state.finished);
 $("deleteProject").textContent=`Eliminar proyecto · ${state.project||"Proyecto"}`;
 $("roundTitle").textContent=`Vuelta ${state.round}`;$("initialValue").textContent=state.initial;$("totalValue").textContent=c.valid?c.total:"—";
 $("operationArea").classList.toggle("hidden",c.first);
 $("roundControls").classList.toggle("first-round",c.first);
 $("quantityLabel").textContent=c.first?"PUNTOS EN EL ANILLO MÁGICO":"CANTIDAD DE AUMENTOS";
 $("quantity").value=state.quantity;$("operationSelect").value=state.operation;
 $("stitch").innerHTML=SYMBOLS.map(([name])=>`<option value="${esc(name)}">${esc(name)}</option>`).join("");
 $("stitch").value=state.stitch;
 renderStitchPicker();
 renderOperationPicker();
 renderD02YarnPicker();
 const d02QuantityField=document.getElementById("d02QuantityInput");
 if(d02QuantityField && document.activeElement!==d02QuantityField) d02QuantityField.value=state.quantity;
 $("distributionText").textContent=c.valid?c.dist:"";
 $("errorText").textContent=c.valid?"":"No se puede repartir esta operación uniformemente. Revisa la cantidad y los puntos iniciales.";
 $("errorText").classList.toggle("hidden",c.valid);
 const progressRatio=c.valid&&countLimit>0?Math.max(0,Math.min(1,state.counter/countLimit)):0;
 const redStart=[255,205,205],redEnd=[190,24,38];
 const red=redStart.map((v,i)=>Math.round(v+(redEnd[i]-v)*progressRatio));
 const progressRed=`rgb(${red[0]}, ${red[1]}, ${red[2]})`;
 $("counterFraction").innerHTML=`<span class="counter-current" style="color:${progressRed}">${state.counter}</span><span aria-hidden="true"> / </span><span class="counter-total">${c.valid?countLimit:"—"}</span>`;
 $("distributionRound").innerHTML=`<span class="round-word" style="color:${progressRed}">VUELTA</span> <span class="round-number">${state.round}</span>`;
 $("counterBar").style.width=(progressRatio*100)+"%";
 $("counterBar").style.backgroundImage=progressRatio?yarnGradient75(countLimit):"none";
 $("counterBar").style.backgroundSize=(progressRatio?100/progressRatio:100)+"% 100%";
 updateD02PointProgress(state.counter,countLimit,!!state.finished);
 $("minus").disabled=state.counter<=0;$("plus").disabled=!c.valid||state.counter>=countLimit;
 const d02Minus=document.getElementById("d02PointMinus"),d02Plus=document.getElementById("d02PointPlus");
 if(d02Minus)d02Minus.disabled=state.counter<=0;
 if(d02Plus)d02Plus.disabled=!c.valid||state.counter>=countLimit;
 $("yarnColor").value=state.color;$("customColorWrap").classList.toggle("hidden",state.color!=="Otros");$("customColor").value=state.customColor||"";
 const customHex=(state.customColor||"").match(/^#([0-9a-f]{6})$/i);
 if(customHex){const cv=parseInt(customHex[1],16),cr=(cv>>16)&255,cg=(cv>>8)&255,cb=cv&255,cl=.299*cr+.587*cg+.114*cb;$("customColor").style.backgroundColor=state.customColor;$("customColor").style.color=cl<145?"#fff":"#211b19"}else{$("customColor").style.backgroundColor="#fff";$("customColor").style.color="#211b19"}
 const yarnSwatches={...D02_YARN_COLORS,"Otros":(state.customColor||"#ffffff")};
 const yarnBg=yarnSwatches[state.color]||"#ffffff";
 const yarnRgb=yarnBg.match(/^#([0-9a-f]{6})$/i);
 let yarnText="#211b19";
 if(yarnRgb){const v=parseInt(yarnRgb[1],16),r=(v>>16)&255,g=(v>>8)&255,b=v&255;const lum=(0.299*r+0.587*g+0.114*b);yarnText=lum<145?"#ffffff":"#211b19";}
 $("yarnColor").style.backgroundColor=yarnBg;
 $("yarnColor").style.color=yarnText;
 $("yarnColor").style.borderColor="rgba(0,0,0,.22)";
 $("yarnColor").style.colorScheme="light";
 let done=state.history.length;
 let completedPoints=state.history.reduce((n,h)=>n+(Number(h.total)||0),0);
 let pts=completedPoints+savedPoints(state);
 let prog=state.finished?100:(done?Math.round(done/(done+1)*100):0);
 $("finishedMetric").textContent=done;
 $("pointsMetric").textContent=pts.toLocaleString("es-ES");
 $("progressMetric").textContent=prog+"%";
 $("historyList").innerHTML=state.history.length?state.history.slice().reverse().map(h=>`<div class="history-item"><div><b>Vuelta ${h.n}</b><div class="muted" style="font-size:9px">${esc(h.dist)} · ${esc(h.colorLabel)} · ${esc(h.operation)}</div></div><strong>${h.total}</strong></div>`).join(""):"Todavía no has terminado ninguna vuelta.";
 $("tabCounter").textContent=state.tabCounter;
 ["roundsView","historyView","symbolsView"].forEach((id,i)=>$(id).classList.toggle("hidden",["Vueltas","Historial","Símbolos"][i]!==activeTab));
 document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("active",b.dataset.tab===activeTab));
 saveAll();window.dispatchEvent(new Event("croche:render"))
}
function next70(pr,c){

 const op=pr.combo?"Secuencia":c.first?"Mantener punto":pr.operation;
 const template={close74:!!pr.close74,operation:op,quantity:op==="Mantener punto"?c.total:pr.quantity,stitch:pr.stitch,preparedChains:pr.preparedChains,combo:pr.combo,action64:0,base64Count:pr.combo?c.total:undefined};
 const next={...template,history:[{total:c.total}],initial:c.total,counter:0};
 const check=calc(next);
 if(!check.valid)return null;
 if(pr.combo)template.quantity=check.total;
 return template;
}
function plan70(n){
 const start=state.history.length+1;
 if(!Number.isInteger(n)||n<1||n>999)return {error:"Escribe una cantidad de 1 a 999."};
 const c=calc();
 if(state.finished||state.snout65)return {error:"Esta pieza ya tiene sus vueltas programadas o está terminada."};
 if(!c.valid||setupRing(state)||chainMode(state))return {error:"Termina la preparación y configura la vuelta que quieres repetir."};
 let total=c.total;
 if(n>1&&state.combo){
  // Automatic groups are recalculated using each new base.
  for(let i=1;i<n;i++){
   const x=evaluateGroups(state.combo,total);
   if(!x.valid||x.total>999999)return {error:"La secuencia no encaja en la vuelta "+(start+i)+". Revisa las repeticiones del grupo."};
   total=x.total;
  }
 }else if(!c.first&&!state.combo){
  const q=Number(state.quantity);
  if(state.operation==="Disminuciones"){
   total-=q*(n-1);
   if(total<q)return {error:"Solo puedes hacer "+(Math.floor(c.initial/q)-1)+" vueltas con esa cantidad de disminuciones."};
  }else if(state.operation==="Aumentos")total+=(n-1)*q;
 }
 if(total>999999)return {error:"Reduce el número de vueltas."};
 return {start,end:start+n-1,total,first:c.total};
}
function preview70(){
 const result=plan70(Number($("repeatCount70").value));
 $("repeatRange70").textContent=result.error||((result.end===result.start?"Vuelta "+result.start:"Vueltas "+result.start+" a "+result.end)+" · "+(result.first===result.total?result.total+" puntos por vuelta":result.first+" → "+result.total+" puntos"));
 $("repeatRange70").classList.toggle("invalid",!!result.error);
 $("repeatApply70").disabled=!!result.error;return result;
}
function status70(s,c){
 const cur=s.history.length+1,repeat=s.series70,btn=$("repeat70");
 btn.textContent=repeat?"Rep. "+(cur-repeat.start+1)+" de "+(repeat.end-repeat.start+1)+" ▾":"Repetir vuelta";
 btn.classList.toggle("running",!!repeat);
 if(!c.parts||!s.combo||s.snout65===8)return;
 // El número y el selector siguen la misma pulsación, incluso al deshacer.
 const run=atStep(c,cursor64(s,c));
 const row=s.combo[run.group-1].rows[run.step-1];
 const op=Number(row.op);
 const key=run.red?"aum":run.blue?"dism":op===8?"arrow":[9,10,13].includes(op)?"cad":op===11?"sl st":op===12?"3 pa juntos":row.st;
 const [name,abbr,kind]=SYMBOLS.find(x=>x[1]===key)||SYMBOLS[1];
 const label=run.red?"Aumento · "+run.give+" en 1 ("+row.st+")":
  run.blue?"Disminución · "+(op===7?row.size:combos[op][1])+" en 1 ("+row.st+")":
  op===8?"Saltar punto":op===11?"Cierre deslizado":op===12?"3 pa en la misma base":stitchDisplayLabel(name,abbr);
 $("d02StitchPickerLabel").textContent=label;
 $("d02StitchPickerSymbol").innerHTML=svg(kind).replaceAll('#f4dfc4','#d62828').replace('<svg ','<svg aria-hidden="true" ');
}
$("repeat70").onclick=()=>{
 const remaining=state.series70?state.series70.end-state.history.length:2;
 $("repeatCount70").value=String(remaining);
 $("repeatStop70").hidden=!state.series70;
 $("repeatApply70").textContent=state.series70?"Actualizar":"Aplicar";
 preview70();$("repeatDialog70").showModal();
};
$("repeatCount70").oninput=preview70;
$("repeatBack70").onclick=()=>$("repeatDialog70").close();
$("repeatStop70").onclick=()=>{delete state.series70;$("repeatDialog70").close();render()};
$("repeatApply70").onclick=()=>{
 const p=preview70();if(p.error)return;
 if(p.end===p.start)delete state.series70;
 else state.series70={start:p.start,end:p.end};
 $("repeatDialog70").close();render();
};

function complete(){
 if(state.partDone82){showParts64();return false}
 const pattern=state.snout65;
 if(pattern===8){alert("Hocico terminado. Puedes cambiar de pieza en Piezas.");return true}
 if(setupRing(state)){
  state.ringReady=true;state.stitch="Punto bajo (pb)";state.quantity=6;state.counter=0;
  state.tabCounter=1;state.round=1;state.operation="Aumentos";render();return true;
 }
 const calculation=calc();
 if(!calculation.valid){
  window.alert("No se puede terminar esta vuelta. "+calculation.dist+".");
  return false;
 }
 if(chainMode(state)){
  if(state.counter!==calculation.total){
   window.alert("Faltan "+(calculation.total-state.counter)+" cadenetas.");
   return false;
  }
  endChains();saveAll();render();return true;
 }
 if(state.guide82&&(calculation.parts?cursor64(state,calculation)<calculation.actions:state.counter<calculation.total)){
  alert("Completa los puntos de esta vuelta antes de seguir con la siguiente.");return false;
 }
 const plan=state.series70;
 let continuation=null;
 if(plan&&plan.end>state.history.length+1){
  continuation=next70(state,calculation);
  if(!continuation&&!confirm("El cambio ya no encaja en la próxima vuelta. ¿Terminar esta y dejar de repetir?"))return false;
 }
 if(pattern&&cursor64(state,calculation)<calculation.actions&&!confirm("Quedan pasos sin marcar. ¿Dar por terminada la vuelta?"))return false;
 if(!Array.isArray(state.history))state.history=[];
 const completedRound={
  prep74:{oval84:state.oval84,ringReady:!!state.ringReady,preparedChains:state.preparedChains||0,close74:!!state.close74,snout65:state.snout65,base64Count:state.base64Count},
  color74:state.color,custom74:state.customColor,
  n:state.history.length+1,
  initial:calculation.initial,
  total:calculation.total,
  ...(plan?{series70:{...plan}}:{}),
  pointsMarked:Math.max(0,Number(state.counter)||0),
  roundCounter:Math.max(0,Number(state.tabCounter)||0),
  combo:state.combo,dist:formula72(state,calculation.dist),sequence:calculation.sequence?formula72(state,calculation.sequence):undefined,
  quantity:Math.max(0,Math.floor(Number(state.quantity)||0)),
  colorLabel:state.color==="Otros"?(state.customColor||"Otros"):state.color,
  operation:state.combo?"Secuencia":calculation.first?(state.stitch.startsWith("Anillo")&&state.operation!=="Cadenetas"?"Anillo mágico":"Inicio"):state.operation,
  stitch:state.stitch,
  completedAt:new Date().toISOString()
 };
 state.history.push(completedRound);
 state.initial=calculation.total;
 state.round=state.history.length+1;
 state.counter=0;
 state.tabCounter=(Number(state.tabCounter)||state.history.length)+1;
 delete state.oval84;delete state.preparedChains;delete state.ringReady;delete state.close74;
 if(state.combo){
  state.last64={combo:state.combo,base:calculation.initial};delete state.snout65;delete state.combo;delete state.action64;delete state.base64Count;
  state.operation=calculation.first?"Aumentos":"Mantener punto"
 }
 selectOperation(calculation.first&&state.operation==="Cadenetas"?"Aumentos":state.operation);
 if(state.round>1&&state.stitch==="Anillo mágico (MR)")state.stitch="Punto bajo (pb)";
 if(plan){
  if(continuation){
   Object.assign(state,continuation);
   if(continuation.preparedChains){
    const count=continuation.preparedChains;
    delete state.preparedChains;startChains();state.quantity=count;
   }
  }else delete state.series70;
 }
 if(state.guide82){
  const next=state.guide82[state.history.length];
  if(!next){
   freeze82(state);
   $("unit83").textContent=state.partName+" · "+state.history.length+" vueltas";
   $("end83").showModal();
  }
  else if(state.guide82[state.history.length-1].total===calculation.total)loadUnitRound82(state,state.history.length);
  else {delete state.guide82;alert("Has cambiado el total de puntos. Las siguientes vueltas se harán manualmente.")}
 }
 if(pattern&&pattern<7)loadSnout65(pattern+1);
 if(pattern===7){
  state.snout65=8;state.tabCounter=7;state.counter=0;
  alert("Las 7 vueltas del hocico están completas. Remata el hilo.");
  state.counter=0;
 }
 saveAll();
 render();
 window.dispatchEvent(new Event("croche:render"));
 return true;
}
$("projectPicker").addEventListener("change",e=>{saveAll();activeId=e.target.value;state=projects[activeId];currentPatternProject=activeId;clearPatternPreview();render();loadProjectPattern()});
$("newProject").addEventListener("click",()=>{$("createProjectForm").classList.remove("hidden");$("newProjectName").value="";$("newProjectName").focus()});
$("confirmNewProject").addEventListener("click",()=>{const name=$("newProjectName").value.trim();if(!name){alert("Escribe un nombre para el proyecto.");return;}saveAll();const id="p"+Date.now();projects[id]=fresh(name);activeId=id;state=projects[id];state.recent82=Date.now();startProjectTimer(state);currentPatternProject=activeId;clearPatternPreview();activeTab="Vueltas";$("createProjectForm").classList.add("hidden");render()});
$("cancelNewProject").addEventListener("click",()=>$("createProjectForm").classList.add("hidden"));
$("finishProject").addEventListener("click",()=>{if(state.finished)return;if(confirm(`¿Quieres terminar el proyecto «${state.project}»?`)){state.finished=true;saveAll();render();}});
$("deleteProject").addEventListener("click",async()=>{if(!state.finished)return;const name=state.project||"Proyecto";if(!confirm(`¿Seguro que quieres eliminar definitivamente el proyecto «${name}»? Se borrarán también sus vueltas y el patrón asociado.`))return;const removedId=activeId;await deletePattern(removedId);delete projects[removedId];const remaining=Object.keys(projects);if(remaining.length){activeId=remaining[0];state=projects[activeId];}else{activeId="p"+Date.now();projects[activeId]=fresh("Paje");state=projects[activeId];}currentPatternProject=activeId;activeTab="Vueltas";clearPatternPreview();saveAll();render();loadProjectPattern();});
$("quantity").addEventListener("input",e=>{state.quantity=e.target.value;state.counter=0;saveAll();window.dispatchEvent(new Event("croche:render"));});
const d02QuantityField=document.getElementById("d02QuantityInput");
if(d02QuantityField){
 d02QuantityField.value=state.quantity;
 d02QuantityField.addEventListener("focus",()=>{
  if(!d02QuantityField.readOnly)d02QuantityField.select();
 });
 d02QuantityField.addEventListener("click",()=>{
  if(state.combo){d02QuantityField.blur();open61()}
  else if(!d02QuantityField.readOnly)d02QuantityField.select();
 });
 d02QuantityField.addEventListener("input",e=>{
  if(d02QuantityField.readOnly)return;
  const clean=e.target.value.replace(/[^0-9]/g,"");
  if(clean!==e.target.value)e.target.value=clean;
  if(String(state.quantity)===clean)return;
  state.quantity=clean;
  state.counter=0;
  saveAll();
  window.dispatchEvent(new Event("croche:render"));
 });
 d02QuantityField.addEventListener("change",()=>render());
 d02QuantityField.addEventListener("keydown",e=>{if(e.key==="Enter")d02QuantityField.blur()});
}
$("quantity").addEventListener("change",()=>render());
$("quantity").addEventListener("change",()=>render());
$("stitch").addEventListener("change",e=>{selectStitch(e.target.value);saveAll();render()});
$("stitchPickerButton").addEventListener("click",()=>{const menu=$("stitchPickerMenu"),open=menu.classList.contains("hidden");menu.classList.toggle("hidden",!open);$("stitchPickerButton").setAttribute("aria-expanded",String(open));});
$("stitchPickerMenu").addEventListener("click",e=>{const option=e.target.closest("[data-stitch]");if(!option)return;selectStitch(option.dataset.stitch);$("stitch").value=state.stitch;$("stitchPickerMenu").classList.add("hidden");$("stitchPickerButton").setAttribute("aria-expanded","false");render()});
document.addEventListener("click",e=>{if(!$("stitchPicker").contains(e.target)){$("stitchPickerMenu").classList.add("hidden");$("stitchPickerButton").setAttribute("aria-expanded","false");}});

// Selectores visibles de la pantalla ilustrada: punto y operación.
(()=>{
 function wireDropdown(buttonId,menuId,onSelect){
  const button=document.getElementById(buttonId),menu=document.getElementById(menuId);
  if(!button||!menu)return;
  function close(){
   menu.classList.add("hidden");
   button.setAttribute("aria-expanded","false");
  }
  function place(){
   const r=(menuId==="d02StitchMenu"?$("d02StitchPicker"):button).getBoundingClientRect(),gap=4,maxH=Math.min(Math.round(window.innerHeight*.58),470);
   const below=window.innerHeight-r.bottom-gap,above=r.top-gap;
   const down=below>=Math.min(190,maxH)||below>=above;
   const h=Math.max(120,Math.min(maxH,down?below:above));
   menu.style.left=Math.max(8,Math.min(r.left,window.innerWidth-r.width-8))+"px";
   menu.style.width=Math.min(menuId==="d02OperationMenu"?Math.max(168,r.width):r.width,window.innerWidth-16)+"px";
   menu.style.maxHeight=h+"px";
   menu.style.top=(down?r.bottom+gap:Math.max(8,r.top-h-gap))+"px";
  }
  button.addEventListener("click",()=>{
   const opening=menu.classList.contains("hidden");
   if(opening){
    if(menu.parentElement!==document.body)document.body.appendChild(menu);
    menu.classList.remove("hidden");place();
    button.setAttribute("aria-expanded","true");
   }else close();
  });
  menu.addEventListener("click",e=>{
   const option=e.target.closest("[data-stitch],[data-operation]");
   if(!option)return;
   onSelect(option);
   close();
   render();
  });
  document.addEventListener("click",e=>{
   if(e.target.closest("#"+buttonId)||menu.contains(e.target))return;
   close();
  });
  window.addEventListener("resize",()=>{if(!menu.classList.contains("hidden"))place()});
  window.addEventListener("scroll",()=>{if(!menu.classList.contains("hidden"))place()},true);
 }
 wireDropdown("d02StitchPickerButton","d02StitchMenu",option=>{
  selectStitch(option.dataset.stitch);
  const legacy=document.getElementById("stitch");
  if(legacy)legacy.value=state.stitch;
  saveAll();
 });
 wireDropdown("d02OperationPickerButton","d02OperationMenu",option=>{
  const op=option.dataset.operation;
  if(!D02_OPERATIONS.includes(op)||!state.history.length||chainMode(state))return;
  if(state.combo&&!confirm("¿Sustituir la secuencia de esta vuelta por "+op.toLowerCase()+"?"))return;
  if(!state.combo&&op===state.operation&&state.snout65!==8)return;
  selectOperation(op);
  $("operationSelect").value=state.operation;
 });
})();
$("operationSelect").addEventListener("change",e=>{if(e.target.value==="Secuencia"){open61();return}selectOperation(e.target.value);state.counter=0;saveAll();render()});



// Selector de muestra de color. Funciona con fotos de la fototeca de iOS.
function openColorCropper(dataUrl){
 const img=new Image();
 img.onload=()=>{
  const old=document.getElementById("colorCropModal");if(old)old.remove();
  const modal=document.createElement("div");modal.id="colorCropModal";
  modal.innerHTML='<div class="color-crop-panel" role="dialog" aria-modal="true" aria-label="Elegir color"><h3>Selecciona el color del hilo</h3><p>Mueve el recuadro sobre el hilo. Se analizará únicamente esa zona.</p><div class="color-crop-stage"><canvas id="colorCropCanvas"></canvas><div id="colorCropSelection"></div></div><div class="color-crop-actions"><button type="button" id="colorCropCancel">Cancelar</button><button type="button" id="colorCropConfirm">Usar este color</button></div></div>';
  document.body.appendChild(modal);
  const canvas=modal.querySelector("canvas"),stage=modal.querySelector(".color-crop-stage"),sel=modal.querySelector("#colorCropSelection");
  const maxDim=900,scale=Math.min(1,maxDim/Math.max(img.naturalWidth,img.naturalHeight));
  canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
  const ctx=canvas.getContext("2d",{willReadFrequently:true});
  ctx.drawImage(img,0,0,canvas.width,canvas.height);
  let cx=.5,cy=.5,side=.20;
  function position(){
   const r=canvas.getBoundingClientRect(),sr=stage.getBoundingClientRect();
   const w=Math.min(r.width,r.height)*side;
   sel.style.width=w+"px";sel.style.height=w+"px";
   sel.style.left=(r.left-sr.left+cx*r.width-w/2)+"px";
   sel.style.top=(r.top-sr.top+cy*r.height-w/2)+"px";
  }
  function move(e){
   const r=canvas.getBoundingClientRect(),w=Math.min(r.width,r.height)*side;
   cx=Math.max(w/(2*r.width),Math.min(1-w/(2*r.width),(e.clientX-r.left)/r.width));
   cy=Math.max(w/(2*r.height),Math.min(1-w/(2*r.height),(e.clientY-r.top)/r.height));
   position();
  }
  stage.addEventListener("pointerdown",e=>{e.preventDefault();stage.setPointerCapture(e.pointerId);move(e)});
  stage.addEventListener("pointermove",e=>{if(e.buttons)move(e)});
  window.requestAnimationFrame(position);
  modal.querySelector("#colorCropCancel").onclick=()=>modal.remove();
  modal.querySelector("#colorCropConfirm").onclick=()=>{
   const w=Math.max(1,Math.round(Math.min(canvas.width,canvas.height)*side));
   const x=Math.max(0,Math.min(canvas.width-w,Math.round(cx*canvas.width-w/2)));
   const y=Math.max(0,Math.min(canvas.height-w,Math.round(cy*canvas.height-w/2)));
   const data=ctx.getImageData(x,y,w,w).data;
   // Media de la zona elegida; no de toda la foto (piel/fondo).
   let rr=0,gg=0,bb=0,n=0;
   const step=Math.max(1,Math.floor(Math.sqrt((w*w)/5000)));
   for(let py=0;py<w;py+=step)for(let px=0;px<w;px+=step){
    const i=(py*w+px)*4;if(data[i+3]<128)continue;
    rr+=data[i];gg+=data[i+1];bb+=data[i+2];n++;
   }
   if(!n){alert("No se ha podido leer el color.");return}
   const hex="#"+[rr/n,gg/n,bb/n].map(v=>Math.round(v).toString(16).padStart(2,"0")).join("");
   state.color="Otros";state.customColor=hex;saveAll();modal.remove();render();
  };
 };
 img.onerror=()=>alert("No se pudo abrir esta imagen. Prueba con una foto JPG.");
 img.src=dataUrl;
}
$("yarnColor").addEventListener("change",e=>{
 state.color=e.target.value;
 state.customColor="";
 saveAll();
 render();
});

// Selector de color de hilo en la pantalla ilustrada.
(()=>{
 const button=document.getElementById("d02YarnPickerButton");
 const menu=document.getElementById("d02YarnMenu");
 const panel=document.getElementById("d02OtherColorPanel");
 if(!button||!menu||!panel)return;
 function closeMenu(){
  menu.classList.add("hidden");button.setAttribute("aria-expanded","false");
  document.getElementById("counterDesign02")?.classList.remove("yarn-menu-open");
 }
 function placeMenu(){
  const r=button.getBoundingClientRect(),gap=4,maxH=Math.min(Math.round(window.innerHeight*.58),460);
  const below=window.innerHeight-r.bottom-gap,above=r.top-gap;
  const down=below>=Math.min(190,maxH)||below>=above;
  const h=Math.max(120,Math.min(maxH,down?below:above));
  menu.style.left=Math.max(8,Math.min(r.left,window.innerWidth-r.width-8))+"px";
  menu.style.width=Math.min(r.width,window.innerWidth-16)+"px";
  menu.style.maxHeight=h+"px";
  menu.style.top=(down?r.bottom+gap:Math.max(8,r.top-h-gap))+"px";
 }
 button.addEventListener("click",()=>{
  const opening=menu.classList.contains("hidden");
  if(opening){
   if(menu.parentElement!==document.body)document.body.appendChild(menu);
   menu.classList.remove("hidden");placeMenu();button.setAttribute("aria-expanded","true");
   document.getElementById("counterDesign02")?.classList.add("yarn-menu-open");
  }else closeMenu();
 });
 menu.addEventListener("click",e=>{
  const option=e.target.closest("[data-yarn-color]");
  if(!option)return;
  if(option.dataset.yarnColor==="Otros"){
   closeMenu();
   // Un único selector del sistema: Fototeca, Hacer foto, Seleccionar archivo.
   const nativePicker=document.getElementById("d02ColorLibrary");
   if(nativePicker){nativePicker.value="";nativePicker.click();}
   return;
  }
  state.color=option.dataset.yarnColor;
  state.customColor="";
  const legacy=document.getElementById("yarnColor");
  if(legacy)legacy.value=state.color;
  saveAll();closeMenu();render();
 });
 document.addEventListener("click",e=>{
  if(e.target.closest("#d02YarnPickerButton")||menu.contains(e.target))return;
  closeMenu();
 });
 window.addEventListener("resize",()=>{if(!menu.classList.contains("hidden"))placeMenu()});
 window.addEventListener("scroll",()=>{if(!menu.classList.contains("hidden"))placeMenu()},true);

 const inputBySource={
  library:document.getElementById("d02ColorLibrary"),
  photo:document.getElementById("d02ColorPhoto"),
  file:document.getElementById("d02ColorFile")
 };
 panel.addEventListener("click",e=>{
  const action=e.target.closest("[data-color-source]");
  if(!action)return;
  const input=inputBySource[action.dataset.colorSource];
  if(input){input.value="";input.click()}
 });
 Object.values(inputBySource).forEach(input=>{
  if(!input)return;
  input.addEventListener("change",e=>{
   const file=e.target.files&&e.target.files[0];if(!file)return;
   if(!file.type.startsWith("image/")){alert("Selecciona una imagen para obtener el color del hilo.");return}
   const reader=new FileReader();
   reader.onload=()=>openColorCropper(reader.result);
   reader.readAsDataURL(file);
  });
 });
})();

$("customColor").addEventListener("click",()=>{
 if(!$("customColor").value.trim()) $("customColorCamera").click();
});
$("customColorCamera").addEventListener("change",e=>{
 const file=e.target.files&&e.target.files[0];if(!file)return;
 const reader=new FileReader();
 reader.onload=()=>openColorCropper(reader.result);
 reader.readAsDataURL(file);
});
$("customColor").addEventListener("input",e=>{
 const value=e.target.value.trim();
 state.customColor=value;
 const hex=value.match(/^#([0-9a-f]{6})$/i);
 if(hex){
  const v=parseInt(hex[1],16),r=(v>>16)&255,g=(v>>8)&255,b=v&255;
  e.target.style.backgroundColor=value;e.target.style.color=(.299*r+.587*g+.114*b)<145?"#fff":"#211b19";
 }else{e.target.style.backgroundColor="#fff";e.target.style.color="#211b19"}
 save();
});



$("minus").addEventListener("click",()=>{state.counter=Math.max(0,state.counter-1);render()});
$("plus").addEventListener("click",()=>{let c=calc();if(c.valid)state.counter=Math.min(c.total,state.counter+1);render()});
$("completeRoundButton").addEventListener("click",complete);
$("tabMinus").addEventListener("click",()=>{state.tabCounter=Math.max(0,state.tabCounter-1);render()});
$("tabPlus").addEventListener("click",()=>{state.tabCounter++;render()});
$("resetTabCounter").addEventListener("click",()=>{state.tabCounter=0;render()});
document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>{activeTab=b.dataset.tab;render()}));
$("previewBox").addEventListener("click",async e=>{if(e.target.closest(".remove-file")){e.stopPropagation();await deletePattern(activeId);clearPatternPreview();return;}if(patternUrl){window.open(patternUrl,"_blank");}else{$("patternFile").click()}});
$("previewBox").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();if(patternUrl)window.open(patternUrl,"_blank");else $("patternFile").click()}});
$("patternFile").addEventListener("change",async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;if(!(f.type.startsWith("image/")||f.type==="application/pdf"||f.name.toLowerCase().endsWith(".pdf"))){alert("Selecciona una imagen o un archivo PDF.");e.target.value="";return;}displayPattern(f);await storePattern(activeId,f);e.target.value=""});
render();renderSymbols();loadProjectPattern();

// API pública de integración de las pantallas ilustradas del Diseño 02.
window.CrocheApp={
 getState:()=>state,
 getProjects:()=>projects,
 getActiveId:()=>activeId,
 set:(key,value)=>{
  if(key==="quantity"){const n=Math.max(0,Math.floor(Number(value)||0));state.quantity=n;state.d02QuantityVisible=true;state.counter=Math.min(state.counter,calc().total||0);}
  else if(key==="color"){
    state.color=value;
    if(value==="Otros"){state.customColor="";}
    else{state.customColor="";}
  }else if(key==="operation"){if(value==="Secuencia"){open61();return}selectOperation(value);state.counter=0;}
  else if(key==="stitch"){selectStitch(value);}
  saveAll();render();window.dispatchEvent(new Event('croche:render'));
 },
 point:(delta)=>{
  if(state.partDone82)return;
  const c=calc();
  const limit=(c.valid?c.total:0);
  if(delta<0&&!state.history.length&&state.close74)delete state.close74;
  if(c.parts){
    state.action64=Math.max(0,Math.min(c.actions,cursor64(state,c)+delta));
    state.counter=atStep(c,state.action64).points;
    render();return;
  }
  const current=Math.max(0,Number(state.counter)||0);
  const next=Math.max(0,current+(Number(delta)||0));
  state.counter=c.valid?Math.min(limit,next):Math.min(limit,next);
  saveAll();render();window.dispatchEvent(new Event("croche:render"));
 },
 round:(delta)=>{state.tabCounter=Math.max(1,(Number(state.tabCounter)||1)+delta);saveAll();render();window.dispatchEvent(new Event('croche:render'));},
 complete:()=>complete(),
 saveAndExit:()=>{
  if(!state||!activeId)return false;
  pauseProjectTimer(state);
  state.saved=true;
  state.savedAt=state.recent82=Date.now();
  $("projectsLiveList").scrollTop=0;
  projects[activeId]=state;
  saveAll();
  showProjectsScreen();
  window.scrollTo({top:0,behavior:"instant"});
  return true;
 },
 finishProject:(confirmed=false)=>{
  const dialog=document.getElementById("d02FinishProjectDialog");
  if(!confirmed){
   if(dialog){dialog.classList.remove("hidden");dialog.setAttribute("aria-hidden","false");}
   return;
  }
  if(!state.finished){pauseProjectTimer(state);state.recent82=Date.now();state.finished=true;saveAll();render();}
  if(dialog){dialog.classList.add("hidden");dialog.setAttribute("aria-hidden","true");}
  showProjectsScreen();
 },
 openProject:(id)=>{if(!projects[id])return;saveAll();activeId=id;state=projects[id];state.recent82=Date.now();state.saved=false;delete state.savedAt;startProjectTimer(state);saveAll();currentPatternProject=id;activeTab='Vueltas';clearPatternPreview();render();loadProjectPattern();}
};
document.getElementById("counterSaveProject")?.addEventListener("click",(event)=>{
 event.preventDefault();
 event.stopImmediatePropagation();
 const api=window.CrocheApp;
 if(!api||typeof api.saveAndExit!=="function"){
  alert("No se ha podido guardar el proyecto. Vuelve a intentarlo.");
  return;
 }
 const saved=api.saveAndExit();
 if(!saved)alert("No se ha encontrado el proyecto activo para guardar.");
},true);

let d02ProgressThumbToken=0;
async function updateD02ProjectProgressThumbnail(){
 const el=document.getElementById("d02ProjectProgressThumb");
 if(!el)return;
 const token=++d02ProgressThumbToken;
 const projectId=activeId;
 if(!projectId){el.hidden=true;el.removeAttribute("src");return;}
 try{
  const photo=await getProjectPhoto(projectId);
  if(token!==d02ProgressThumbToken||projectId!==activeId)return;
  let src="";
  if(photo&&String(photo.type||"").startsWith("image/")){
   src=projectPhotoUrls.get(projectId)||"";
   if(!src){src=URL.createObjectURL(photo);projectPhotoUrls.set(projectId,src);}
  }else if(photo&&isProjectPdf(photo)){
   src=projectPdfThumbs.get(projectId)||"";
   if(!src){
    src=await renderProjectPdfThumbnail(photo,360)||"";
    if(src)projectPdfThumbs.set(projectId,src);
   }
  }
  if(token!==d02ProgressThumbToken||projectId!==activeId)return;
  if(src){el.src=src;el.hidden=false;}
  else{el.hidden=true;el.removeAttribute("src");}
 }catch(error){
  console.warn("No se pudo cargar la miniatura del proyecto en Progreso",error);
  if(token===d02ProgressThumbToken){el.hidden=true;el.removeAttribute("src");}
 }
}

window.addEventListener('croche:render',()=>{
 updateD02ProjectProgressThumbnail();
 const api=window.CrocheApp;if(!api)return;const s=api.getState();const c=calc();
 const put=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v};
 const pointNode=$("d02PointCount");
 const {ink,increase,decrease,light}=pointStyle81(s,c);
 pointNode.style.setProperty("color",ink,"important");
 pointNode.style.setProperty("-webkit-text-fill-color",ink,"important");
 pointNode.classList.toggle("increase81",increase);
 pointNode.classList.toggle("decrease82",decrease);
 pointNode.classList.toggle("pale81",light);
 delete pointNode.dataset.arc;
 const digits=String(s.counter||0).length;
 pointNode.style.setProperty("--fit83","min("+(16/digits)+"vw,"+(96/digits)+"px)");
 if(increase||decrease){
  const run=c.parts?atStep(c,cursor64(s,c)):null;
  const fraction=decrease?1:run?((run.local-1)%run.give+1)/run.give:
    (s.counter===Math.floor(Math.ceil(s.counter*s.quantity/c.total)*c.total/s.quantity)?1:.5);
  pointNode.dataset.arc=String(fraction);
  pointNode.style.setProperty("--arc",fraction*100+"%");
 }
 preview83(s,c);
 pointNode.dataset.digits=String(s.counter||0).length;
 pointNode.setAttribute("aria-label",s.counter+(increase?" · aumento":decrease?" · disminución":chainMode(s)?" · cadenetas":" · puntos"));
 $("d02RoundPlus").disabled=$("d02RoundMinus").disabled=setupRing(s)||(!s.history.length&&chainMode(s));
 $("d02PointPlus").disabled=!c.valid||s.counter>=c.total;
 $("d02PointMinus").disabled=s.counter<=0;
 $("d02Complete").setAttribute("aria-label",chainMode(s)?"Terminar cadenetas y seguir en la misma vuelta":"Terminar vuelta");
 put('d02Initial',c.initial);put('d02Total',chainMode(s)?c.initial:c.valid?c.total:'—');put('d02PointCount',Math.max(0,Number(s.counter)||0));put('d02RoundCount',setupRing(s)||(!s.history.length&&chainMode(s))?0:Math.max(0,Number(s.tabCounter)||0));put('d02Formula',chainMode(s)&&s.counter===c.total&&c.valid?'Cadenetas listas · elige el punto':c.dist);$('d02Formula').onclick=c.sequence?()=>alert(c.sequence):null;$('d02Formula').style.pointerEvents=c.sequence?'auto':'none';put('d02RoundTitle',String(s.project||'Proyecto').toLocaleUpperCase('es-ES'));
 guide64(s,c);status70(s,c);currentYarn76(s,c);fitLabel74();
 const completedPoints=s.history.reduce((n,h)=>n+(Number(h.total)||0),0);
 const totalPts=completedPoints+savedPoints(s);
 const targetRounds=Math.max(0,Number(s.totalRounds)||0);
 const quantityLimit=(c.valid?c.total:0);
 const partialRound=!s.partDone82&&!chainMode(s)&&c.valid&&quantityLimit>0?Math.min(1,Math.max(0,(Number(s.counter)||0)/quantityLimit)):0;
 const projectProgress=s.finished?100:(targetRounds>0?Math.min(100,Math.round(((s.history.length+partialRound)/targetRounds)*100)):null);
 if(!c.parts||c.actions===c.total)updateD02PointProgress(s.counter,quantityLimit,!!s.finished);
 put('d02FinishedMetric',s.history.length);
 put('d02PointsMetric',totalPts.toLocaleString('es-ES'));
 put('d02ProgressMetric',projectProgress===null?'—%':projectProgress+'%');
 const progressStatus=document.getElementById('d02ProgressStatus');if(progressStatus)progressStatus.textContent=s.finished?'Finalizado':'En curso';
 const locked=!!s.partDone82;
 for(const id of ["d02StitchPickerButton","d02QuantityInput","d02OperationPickerButton","d02YarnPickerButton","mixOpen","cad72","am72","d02RoundMinus","d02RoundPlus","d02PointMinus","d02PointPlus","repeat70"]){
  const el=$(id);el.inert=locked;
 }
 const completeBtn=$("d02Complete");
 completeBtn.classList.toggle("done82",locked);
 completeBtn.textContent=locked?"✓ Pieza finalizada · Mis piezas":"";
 if(locked){
  completeBtn.setAttribute("aria-label","Pieza finalizada. Abrir Mis piezas");
  $("d02RoundCount").textContent=s.history.length;
  $("d02Formula").textContent=s.history.at(-1)?.sequence||s.history.at(-1)?.dist||"Pieza finalizada";
  $("d02PointPlus").disabled=$("d02PointMinus").disabled=true;
  $("repeat70").textContent="Finalizada ✓";
 }else if(s.guide82){
  $("repeat70").textContent="Vuelta "+s.round+" de "+s.guide82.length;
  $("repeat70").inert=true;
 }
 const colorMap=D02_YARN_COLORS;
 const cv=s.color==='Otros'?(s.customColor||'#ffffff'):(colorMap[s.color]||'#ffffff');
 const totalPtsForProgress=totalPts;
 const totals=document.getElementById('d02HistoryTotals');
 if(totals)totals.innerHTML=`<span class="history-footer-points">${totalPts.toLocaleString('es-ES')}</span><span class="history-footer-rounds">${s.history.length.toLocaleString('es-ES')}</span><span class="history-footer-time">${formatProjectTime(timerElapsedMs(s))}</span>`;
 const hist=document.getElementById('historyDesign02');if(hist&&!hist.classList.contains('hidden')){
  renderHistoryProjectSummary(s);
  const rows=s.history.slice().reverse();let container=hist.querySelector('.history-live-data');
  if(!container){container=document.createElement('div');container.className='history-live-data';hist.querySelector('.history-artboard').appendChild(container)}
  const yarnColors=D02_YARN_COLORS;
  container.innerHTML=rows.length?rows.map((row,index)=>{
   const colorName=String(row.colorLabel||"—");
   const swatch=/^#[0-9a-f]{6}$/i.test(colorName)?colorName:(yarnColors[colorName]||"#c9a77d");
   const stitch=String(row.stitch||"").trim();
   const formula=String(row.sequence||row.dist||row.operation||"").trim();
   const formulaTimes=String(row.dist||"").match(/×\s*(\d+)/);
   const leadingCount=String(row.dist||"").match(/^\s*\(?\s*(\d+)/);
   const oldQuantity=formulaTimes?Number(formulaTimes[1]):(leadingCount?Number(leadingCount[1]):0);
   const quantity=Number.isFinite(Number(row.quantity))&&row.quantity!==undefined?Number(row.quantity):oldQuantity;
   return `<button type="button" class="history-live-row" data-redo74="${rows.length-1-index}" aria-haspopup="dialog">
    <span class="history-round-number">${Number(row.n)||""}</span>
    <span class="history-stitch-operation">
     <span class="history-stitch-line"><b>${esc(stitch||row.operation||"")}</b><span class="history-yarn-color" title="${esc(colorName)}" aria-label="Color del hilo: ${esc(colorName)}"><i style="background:${swatch}"></i></span></span>
     <small data-seq="${esc(row.sequence||formula)}">${esc(formula)}</small>
    </span>
    <strong class="history-row-quantity">${quantity||""}</strong>
    <strong class="history-row-total">${Number(row.total)||0}</strong>
   </button>`;
  }).join(''):'<div class="history-empty">Todavía no hay vueltas terminadas</div>';
 }
 renderProjectsPage();
});

// Mis proyectos: alta, foto, apertura y eliminación de proyectos.
document.getElementById("projectsNew")?.addEventListener("click",openProjectsCreateDialog);
document.getElementById("projectsCreateCancel")?.addEventListener("click",closeProjectsCreateDialog);
document.getElementById("projectsCreateConfirm")?.addEventListener("click",createProjectFromProjectsPage);
document.getElementById("projectsChoosePhoto")?.addEventListener("click",()=>document.getElementById("projectsCreatePhotoInput")?.click());
document.getElementById("projectsCreatePhotoInput")?.addEventListener("change",async e=>{
 const file=e.target.files?.[0];if(!file)return;
 if(projectCreatePhotoUrl)URL.revokeObjectURL(projectCreatePhotoUrl);
 projectCreatePhotoFile=file;projectCreatePhotoUrl=URL.createObjectURL(file);
 const preview=document.getElementById("projectsCreatePhotoPreview");
 if(preview){
  const isImage=String(file.type||"").startsWith("image/");
  if(isImage)preview.innerHTML=`<img src="${projectCreatePhotoUrl}" alt="Vista previa de la fotografía">`;
  else if(isProjectPdf(file)){
   preview.innerHTML='<span class="projects-pdf-loading">Preparando primera página…</span>';
   const thumb=await renderProjectPdfThumbnail(file,420);
   if(projectCreatePhotoFile===file)preview.innerHTML=thumb?`<span class="project-pdf-thumb"><img src="${thumb}" alt="Primera página del PDF"><b>PDF</b></span>`:projectFilePreviewMarkup(file,"projects-file-preview");
  }else preview.innerHTML=projectFilePreviewMarkup(file,"projects-file-preview");
 }
});
document.getElementById("projectsPhotoInput")?.addEventListener("change",async e=>{
 const file=e.target.files?.[0],id=e.target.dataset.projectId;if(!file||!id)return;
 await storeProjectPhoto(id,file);
 projectPdfThumbs.delete(id);
 const oldUrl=projectPhotoUrls.get(id);if(oldUrl){URL.revokeObjectURL(oldUrl);projectPhotoUrls.delete(id);}
 e.target.value="";renderProjectsPage();
});
document.getElementById("projectsLiveList")?.addEventListener("click",async e=>{
 const photoButton=e.target.closest("[data-photo-project]");
 if(photoButton){e.stopPropagation();const input=document.getElementById("projectsPhotoInput");if(input){input.dataset.projectId=photoButton.dataset.photoProject;input.click();}return;}
 const deleteButton=e.target.closest("[data-delete-project]");
 if(deleteButton){e.stopPropagation();await removeProjectFromProjectsPage(deleteButton.dataset.deleteProject);return;}
 const openButton=e.target.closest("[data-open-project]");
 if(openButton){const id=openButton.dataset.openProject;window.CrocheApp.openProject(id);document.getElementById("projectsDesign02").classList.add("hidden");document.getElementById("counterDesign02").classList.remove("hidden");scrollAppToTop();window.dispatchEvent(new Event("croche:render"));}
});
document.getElementById("projectsCreateDialog")?.addEventListener("click",e=>{if(e.target.id==="projectsCreateDialog")closeProjectsCreateDialog();});
document.getElementById("projectsCreateName")?.addEventListener("keydown",e=>{if(e.key==="Enter")createProjectFromProjectsPage();if(e.key==="Escape")closeProjectsCreateDialog();});

function wireD02(id,fn,event='change'){const el=document.getElementById(id);if(!el)return;el.addEventListener(event,()=>fn(el.value));}
// V11: los controles originales (#stitchPicker/#operationSelect/#quantity/#yarnColor) gestionan el estado.
// Se eliminan los listeners de los selectores duplicados de versiones anteriores.






document.getElementById('d02ProgressMetric')?.addEventListener('click',()=>{
 const current=Number(state.totalRounds)||0;
 const answer=window.prompt("¿Cuántas vueltas tiene el patrón en total?",current?String(current):"");
 if(answer===null)return;
 const n=Math.floor(Number(answer));
 if(!Number.isFinite(n)||n<1){alert("Introduce un número de vueltas mayor que cero.");return;}
 state.totalRounds=n;saveAll();render();window.dispatchEvent(new Event("croche:render"));
});
document.getElementById('d02PointMinus')?.addEventListener('click',()=>window.CrocheApp.point(-1));
document.getElementById('d02PointPlus')?.addEventListener('click',()=>window.CrocheApp.point(1));
document.getElementById('d02RoundMinus')?.addEventListener('click',()=>window.CrocheApp.round(-1));
document.getElementById('d02RoundPlus')?.addEventListener('click',()=>window.CrocheApp.round(1));
document.getElementById('d02Complete')?.addEventListener('click',()=>window.CrocheApp.complete());
window.dispatchEvent(new Event('croche:render'));

// V23: one authoritative event path for the illustrated finish-project control and dialog.
(()=>{
 const finish=document.getElementById("counterFinishProject");
 const dialog=document.getElementById("d02FinishProjectDialog");
 const no=document.getElementById("d02FinishProjectNo");
 const yes=document.getElementById("d02FinishProjectYes");
 if(finish){
  finish.addEventListener("click",e=>{
   e.preventDefault();e.stopImmediatePropagation();
   window.CrocheApp?.finishProject(false);
  },true);
 }
 if(no){
  no.addEventListener("click",e=>{
   e.preventDefault();e.stopImmediatePropagation();
   if(dialog){dialog.classList.add("hidden");dialog.setAttribute("aria-hidden","true");}
  },true);
 }
 if(yes){
  yes.addEventListener("click",e=>{
   e.preventDefault();e.stopImmediatePropagation();
   window.CrocheApp?.finishProject(true);
  },true);
 }
 if(dialog){
  dialog.addEventListener("click",e=>{
   if(e.target===dialog){dialog.classList.add("hidden");dialog.setAttribute("aria-hidden","true");}
  });
 }
})();


function openRedo74(i){
 const row=state.history[i];if(!row)return;
 const base=Number(state.history[i-1]?.total)||0;
 const name=state.partName||"Principal";
 $("redoTitle74").textContent=name+" · Vuelta "+(i+1);
 $("redoFormula74").textContent=(row.sequence||row.dist||row.operation)+" → "+row.total+" puntos";
 $("redoBase74").textContent="Volverás al inicio de la vuelta "+(i+1)+" con "+base+" puntos de base y el contador a cero. Podrás editar la fórmula.";
 const last=state.history.length;
 $("redoWarning74").textContent=(last===i+1?"Se quitará del historial esta vuelta":"Se quitarán del historial las vueltas "+(i+1)+" a "+last)+" y se perderá el avance de la vuelta en curso de esta pieza."+(state.finished?" El proyecto volverá a estar en curso.":"");
 $("redoApply74").onclick=()=>{
  $("redo74").close();
  if(state.history[i]===row)redoRound74(i);
 };
 $("redo74").showModal();
}
$("redoCancel74").onclick=()=>$("redo74").close();
function redoRound74(i){
 const row=state.history[i];if(!row)return;
 const base=Number(state.history[i-1]?.total)||0;
 if(state.partDone82)state.guide82=JSON.parse(JSON.stringify(state.history));
 for(const key of ["partDone82","combo","base64Count","action64","last64","series70","beforeChains","oval84","preparedChains","ringReady","close74","snout65"])delete state[key];
 state.history.splice(i);
 const recent=state.history.slice().reverse().find(x=>x.combo);
 if(recent)state.last64={combo:recent.combo,base:recent.initial};
 Object.assign(state,rowFields82(row,i,base));
 if(state.guide82)delete state.snout65;
 if(state.finished){state.finished=false;state.status="En curso";state.saved=false;delete state.savedAt;startProjectTimer(state)}
 saveAll();$("historyBackCounter").click();render();
}
document.addEventListener("click",e=>{
 const button=e.target.closest("[data-redo74]");
 if(button){openRedo74(Number(button.dataset.redo74));return}
 const el=e.target.closest("[data-seq]");if(el)alert(el.dataset.seq);
});


let draft61;const edited66=new WeakSet();
function newStep69(extra=false){
 return {op:extra?1:0,n:1,st:"pb"};
}
function simple66(base){
 const g=draft61[0],r=g?.rows[0];
 if(draft61.length!==1||g.rows.length!==1||!r||base!==Number(state.initial)||!["auto",1,"1"].includes(g.times))return;
 const n=Number(r.n),stitch=kinds.find(k=>k[1]===r.st)?.[0];
 if(!stitch||!Number.isInteger(n)||n<1||n>999999)return;
 if([9,13].includes(r.op))return {valid:true,chain:true,total:n,sequence:n+" cad",dist:n+" cad"};
 if(![0,1,4].includes(r.op)||(!base&&r.op!==0)||(base&&r.op===0&&n!==base))return;
 if(g.times!=="auto"&&base&&r.op!==0)return;
 const operation=!base?"Aumentos":r.op===1?"Aumentos":r.op===4?"Disminuciones":"Mantener punto";
 const c=calc({...state,combo:null,operation,quantity:n,stitch});
 return {...c,simple:true,stitch,operation,quantity:n,sequence:c.sequence||c.dist};
}
function applySimple66(c){
 if(state.snout65&&!confirm("¿Salir del patrón del hocico y usar este paso?"))return;
 delete state.snout65;
 const color=draft61[0].rows[0].color;
 if(color){
  state.color=color.startsWith("#")?"Otros":color;
  state.customColor=state.color==="Otros"?color:"";
 }
 const old=state.counter,unchanged=!state.combo&&Number(state.quantity)===c.total&&chainMode(state);
 if(c.chain){
  if(state.combo){delete state.combo;delete state.action64;delete state.base64Count;selectOperation(state.history.length?"Mantener punto":"Aumentos")}
  startChains();state.quantity=c.total;if(unchanged)state.counter=old;
 }else{
  if(chainMode(state))endChains();
  const same=!state.combo&&state.stitch===c.stitch&&Number(state.quantity)===c.quantity&&state.operation===c.operation;
  if(setupRing(state))state.ringReady=true;
  delete state.combo;delete state.action64;delete state.base64Count;
  Object.assign(state,{stitch:c.stitch,quantity:c.quantity,operation:c.operation,counter:same?state.counter:0});
 }
 $("mix61").close();render();
}

const folded79=new WeakSet();
function line79(r){
 const n=Number(r.n),op=+r.op;
 let name=combos[op][3]||r.st;
 if(op===6||op===7)name=(op===6?"aum ":"dism ")+(r.size||2);
 if(op>0&&op<8&&r.st!=="pb")name+=" de "+r.st;
 return (n===1?"":(n||"?")+" ")+name.replace("sl st","pd").replace("cad subida","cad").replace("pd cierre","cierre pd");
}
function totals79(c){
 let sum=0;
 return draft61.map((g,i)=>{
  const auto=g.times==="auto",times=auto?c.parts?.find(p=>p.origin===i&&p.repeated)?.times:Number(g.times);
  const {start,end,valid}=range80(g);
  const made=g.rows.reduce((a,r,j)=>a+Number(r.n)*(+r.op===6?Number(r.size):combos[r.op][2])*(j>=start&&j<end?times:1),0);
  const ok=g.rows.every(r=>Number.isInteger(+r.n)&&+r.n>0&&(![6,7].includes(+r.op)||+r.size>=2));
  const points=c.simple?c.total:c.chain?0:ok&&valid&&times>0?made:null;
  sum=sum===null||points===null?null:sum+points;
  const factor=c.simple||c.chain?"":auto&&!times?"Auto":"×"+(times||"?");
  return {sum,points,factor};
 });
}
function preview79(c){
 const totals=totals79(c);
 let thread=baseYarn76();
 const formulas=draft61.map((g,i)=>{
  const t=totals[i],section=$("mixGroups").querySelector('[data-group="'+i+'"]');
  const label=t.points===null?"—":t.points+(t.points===1?" punto":" puntos");
  const sum=t.sum===null?"—":t.sum;
  if(section){
   section.querySelector(".amount79").textContent=[t.factor,label].filter(Boolean).join(" · ")+(folded79.has(g)&&draft61.length>1?" · Acum. "+sum:"");
   section.querySelector(".total79").textContent=label+" · Acumulado "+sum;
  }
  const {start,end,marked,valid}=range80(g);
  if(section){
   const target=!valid?"Marca pasos seguidos":!marked?"Todo el grupo":marked===1?"Solo el paso "+(start+1):"Pasos "+(start+1)+" a "+end;
   section.querySelector(".scope80").textContent=target;
  }
  const lines=g.rows.map((r,j)=>{
   thread=r.color||thread;
   return '<button type="button" data-i="'+i+'" data-j="'+j+'" aria-label="'+esc(line79(r)+" · "+thread)+'" aria-current="'+(active67===r&&!folded79.has(g))+'">'+esc(line79(r))+'</button>';
  });
  if(valid&&t.factor&&t.factor!=="×1")lines.splice(start,end-start,"("+lines.slice(start,end).join(", ")+") "+t.factor);
  return lines.join(", ");
 });
 let text=formulas.join(", ");
 if(c.simple&&state.history.length&&draft61[0].rows[0].op!==0)text=esc(c.sequence||c.dist);
 if(state.ringReady)text+=" en AM";
 if(state.preparedChains)text=state.ringReady?text+", "+Number(state.preparedChains)+" cad":Number(state.preparedChains)+" cad, "+text;
 if(state.close74&&!draft61.some(g=>g.rows.some(r=>+r.op===11)))text+=", cierre con pd";
 $("formula79").innerHTML=text;
}
function focus79(i,j){
 const g=draft61[i];
 folded79.delete(g);active67=g.rows[j];draw61();select67(i,j,true);
}
$("formula79").onclick=e=>{
 const b=e.target.closest("[data-i]");if(b)focus79(+b.dataset.i,+b.dataset.j);
};

let active67=null;
function locate67(){
 let i=draft61.findIndex(g=>g.rows.includes(active67));
 if(i<0){i=0;active67=draft61[0].rows[0]}
 const j=draft61[i].rows.indexOf(active67);
 if(folded79.has(draft61[i])){$("where67").textContent="Vuelta "+state.round+" · "+draft61.length+(draft61.length===1?" grupo":" grupos");return [i,j]}
 $("where67").textContent=(draft61.length>1?"Grupo "+(i+1)+" · ":"")+"Paso "+(j+1)+" de "+draft61[i].rows.length;
 return [i,j]
}
function select67(i,j,show=false){
 const r=draft61[i]?.rows[j];if(!r)return;
 folded79.delete(draft61[i]);
 active67=r;locate67();
 const list=$("mixGroups");
 const card=list.querySelector('[data-group="'+i+'"] [data-row="'+j+'"]');
 list.querySelectorAll('.step[aria-current]').forEach(x=>x.removeAttribute('aria-current'));
 card?.setAttribute('aria-current','step');
 if(show)card?.scrollIntoView?.({block:'nearest'});
}
function highlight67(e){
 const card=e.target.closest('.step[data-row]');
 if(!card||e.target.dataset.act)return;
 const section=card.closest('section[data-group]');
 if(section)select67(+section.dataset.group,+card.dataset.row);
}
$("mixGroups").addEventListener("focusin",highlight67);
$("mixGroups").addEventListener("click",highlight67);

function ovalPlan84(c){
 const run=c.parts?.[0]?.runs[0];
 const chains=Number(state.preparedChains||0)+([9,13].includes(run?.op)?run.length:0);
 const box=$("oval84");
 box.hidden=!!c.chain||!!state.history.length||!!state.ringReady||chains<2;
 $("settings84").hidden=!$("both84").checked;
 if(box.hidden||!$("both84").checked)return null;
 const from=Number($("from84").value);
 let left=chains-from+1,auto=0;
 if(left>0&&Number.isInteger(left))outer:for(const part of c.parts||[]){
  if(!part.used){auto+=part.made*part.times;continue}
  const skip=Math.min(part.times,Math.floor((left-1)/part.used));
  left-=skip*part.used;auto+=skip*part.made;
  if(skip===part.times)continue;
  for(const r of part.runs){
   const times=r.length/Math.max(1,r.give),use=r.take?Math.min(times,Math.ceil(left/r.take)):times;
   left-=use*r.take;auto+=use*r.give;
   if(left<=0)break outer;
  }
 }
 if(!c.parts)auto=chains-from+1;
 const turn=Number($("turn84").value||auto);
 const error=!(Number.isInteger(from)&&from>=1&&from<=chains)?"Elige la cadeneta de inicio entre 1 y "+chains+".":
  !(Number.isInteger(turn)&&turn>=1&&turn<c.total)?"Añade puntos para el otro lado o indica dónde girar.":"";
 $("hint84").textContent=error||chains+" cad · "+turn+" puntos de ida y "+(c.total-turn)+" de vuelta. El giro no suma puntos.";
 return {chains,from,turn,manual:!!$("turn84").value,error};
}
$("both84").onchange=$("from84").oninput=$("turn84").oninput=preview61;
function open61(){
 $("both84").checked=!!state.oval84;
 $("from84").value=state.oval84?.from||2;
 $("turn84").value=state.oval84?.manual?state.oval84.turn:"";
 $("quick65").value="";$("msg65").textContent="";$("entry65").open=false;$("more66").open=false;
 $("base64Count").value=state.combo?(state.base64Count??state.initial):state.initial;
 $("pattern76").hidden=state.initial!==8;
 $("repeat64").hidden=!state.last64;
 const row=newStep69();
 draft61=state.combo?JSON.parse(JSON.stringify(state.combo)):[{times:state.history.length&&!chainMode(state)?"auto":1,rows:[row]}];
 $("mixInfo").textContent="Vuelta "+state.round+(state.initial?" · "+state.initial+" puntos de base":"");
 const c=calc(),r=c.parts?atStep(c,cursor64(state,c)):null;
 const i=r?r.group-1:0,j=r?r.step-1:0;
 draft61.forEach((g,k)=>{if(i!==k)folded79.add(g)});
 active67=draft61[i]?.rows[j];
 draw61();$("mix61").showModal();$("mix61").querySelector("main").scrollTop=0;
 select67(i,j,!!(i||j));
}
function calculate64(){
 const v=$("base64Count").value,base=Number(v);
 if(v===""||!Number.isInteger(base)||base<0||(state.initial>0&&(base<1||base>state.initial)))return {valid:false,dist:"Revisa los puntos de base disponibles."};
 return simple66(base)||evaluateGroups(draft61,base);
}
$("base64Count").oninput=preview61;
$("repeat64").onclick=()=>{draft61=JSON.parse(JSON.stringify(state.last64.combo));draw61()};
function preview61(){
 const c=calculate64();
 refreshTimes77(c);preview79(c);
 const oval=ovalPlan84(c);
 if(c.valid&&oval?.error){c.valid=false;c.dist=oval.error}
 const total=c.chain?Number(state.initial)||0:c.total;
 $("mixPreview").textContent=c.valid?total+(total===1?" punto":" puntos"):c.dist;
 $("mixPreview").classList.toggle("bad",!c.valid);
 $("mixPreview").hidden=c.valid;
 $("mixApply").textContent=c.valid?"Aplicar · "+$("mixPreview").textContent:"Aplicar";
 $("mixApply").disabled=!c.valid;
}
$("mixGroups").addEventListener("focusin",e=>{if(e.target.dataset.field==="times")e.target.select()});
function draw61(){
 locate67();
 let previous=baseYarn76();
 function yarnField(r){
  const field=stepYarn76(r,previous,option);
  if(r.color)previous=r.color;
  return field;
 }
 const option=(v,label,sel)=>'<option value="'+esc(v)+'" '+(sel==v?'selected':'')+'>'+esc(label)+'</option>';
 $("mixGroups").innerHTML=draft61.map((g,i)=>`<section class="fold79 ${folded79.has(g)?"closed79":""}" data-group="${i}">
 <div class="mixBar"><button type="button" data-act="fold79" aria-expanded="${!folded79.has(g)}">Grupo ${i+1}<span class="amount79"></span></button>${draft61.length>1?'<button data-act="remove">Quitar grupo</button>':''}</div>
 ${g.rows.length>1?'<div class="hint80">Marca solo los pasos que quieras repetir. Sin marcar, se repite todo el grupo.</div>':""}
 ${g.rows.map((r,j)=>`<div class="wrap80${r.repeat80?' marked80':''}${g.rows.length===1?' one80':''}">
 ${g.rows.length>1?`<label class="check80"><input type="checkbox" aria-label="Repetir paso ${j+1} del grupo ${i+1}" data-field="repeat80" data-index="${j}" ${r.repeat80?"checked":""}></label>`:""}
 <div class="step" data-row="${j}" ${active67===r?'aria-current="step"':''}>
 <button type="button" data-act="open79" class="brief79"><small>Paso ${j+1}</small><i style="background:${hex76(r.color||previous)}"></i><span>${esc((Number(r.n)||"?")+" "+(r.op==0?kinds.find(k=>k[1]===r.st)?.[0]:combos[r.op][0]))}</span></button>
 <div class="tag67"><b>Paso ${j+1}</b><button type="button" data-act="copy">Duplicar paso</button><span>En edición</span></div>
 <label>Tipo de punto<select data-field="st" ${r.op>=8?"disabled":""}>${kinds.map(k=>option(k[1],k[0],r.st)).join("")}</select></label>
 <label>Cantidad<input inputmode="numeric" data-field="n" value="${esc(r.n)}"></label>
 
 <label class="op76">Operación<select data-field="op">${combos.map((k,x)=>option(x,k[0],r.op)).join("")}</select></label>
 ${yarnField(r)}
 ${[6,7].includes(+r.op)?'<label class="mixOp">'+(r.op==6?'Puntos en cada base':'Puntos que se cierran juntos')+'<input inputmode="numeric" data-field="size" value="'+esc(r.size??2)+'"></label>':''}
 <div class="actions70">${g.rows.length>1?'<button data-act="del">Quitar paso</button>':''}</div></div></div>`).join("")}
 <button data-act="add">＋ Añadir paso</button>
 ${repeatField77(g,i)}<div class="total79"></div></section>`).join("");
 preview61();
}
$("mixGroups").addEventListener("input",e=>{
 const field=e.target.dataset.field;if(!field)return;
 const g=draft61[e.target.closest("section").dataset.group],v=e.target.value;
 if(field==="repeat80"){
  const row=g.rows[+e.target.dataset.index];
  if(e.target.checked)row.repeat80=true;else delete row.repeat80;
  e.target.closest(".wrap80").classList.toggle("marked80",!!row.repeat80);
  preview61();return
 }
 if(field==="color"){setYarn77(g.rows[+e.target.closest(".step").dataset.row],v);return}
 if(["n","st","op","size"].includes(field))active67=g.rows[e.target.closest(".step").dataset.row];
 if(field==="n")edited66.add(g.rows[e.target.closest(".step").dataset.row]);
 if(field==="times"){g.times=v.replace(/[^0-9]/g,"");e.target.value=g.times;}
 else g.rows[e.target.closest(".step").dataset.row][field]=field==="op"?Number(v):v;
 if(field==="op"){
  const row=g.rows[e.target.closest(".step").dataset.row];row.size??=2;
  if(!edited66.has(row)&&state.initial&&draft61.length===1&&g.rows.length===1&&g.times==="auto"){
   if(row.op===0)row.n=state.initial;
   if([1,4].includes(row.op))row.n=Math.max(1,Math.min(state.history[0].total,Math.floor(state.initial/(row.op===4?2:1))));
  }
  const gi=draft61.indexOf(g),ri=g.rows.indexOf(row);
  draw61();select67(gi,ri,true);return
 }
 preview61();
});
$("mixGroups").addEventListener("click",e=>{
 const act=e.target.dataset.act;if(!act)return;
 const i=+e.target.closest("section").dataset.group,g=draft61[i];
 if(act==="fold79"){
  if(folded79.has(g))focus79(i,Math.max(0,g.rows.indexOf(active67)));
  else {folded79.add(g);draw61()}
  return
 }
 if(act==="open79"){focus79(i,+e.target.closest(".step").dataset.row);return}
 if(act==="yarn"){openYarn77(i,+e.target.closest(".step").dataset.row);return}
 if(act==="times77"||act==="auto77"){
  if(act==="auto77")draft61.forEach(x=>{if(x.times==="auto")x.times=1});
  g.times=act==="auto77"?"auto":Number(e.target.dataset.count);
  const main=$("mix61").querySelector("main"),scroll=main.scrollTop;
  draw61();main.scrollTop=scroll;return;
 }
 let gi=i,ri=0;
 if(act==="remove"){draft61.splice(i,1);gi=Math.min(i,draft61.length-1)}
 else if(act==="copy"){
  const source=+e.target.closest(".step").dataset.row;ri=source+1;
  const copy=JSON.parse(JSON.stringify(g.rows[source]));
  edited66.add(copy);g.rows.splice(ri,0,copy);
 }else if(act==="del"){
  const old=+e.target.closest(".step").dataset.row;
  g.rows.splice(old,1);if(g.rows.length===1)delete g.rows[0].repeat80;ri=Math.min(old,g.rows.length-1);
 }else if(act==="add"){
  g.rows.push(newStep69(true));ri=g.rows.length-1;
 }else return;
 focus79(gi,ri);
});
$("mixAdd").onclick=()=>{
 draft61.forEach(g=>folded79.add(g));
 active67=newStep69();draft61.push({times:1,rows:[active67]});draw61();select67(draft61.length-1,0,true)
};
$("mixOpen").onclick=()=>open61();
$("mixClose").onclick=()=>$("mix61").close();
$("mixReset").onclick=()=>{
 draft61=[{times:state.initial?"auto":1,rows:[newStep69()]}];
 $("mixInfo").textContent="Vuelta "+state.round+(state.initial?" · "+state.initial+" puntos de base":"");
 $("base64Count").value=state.initial;$("quick65").value="";$("more66").open=false;draw61();
};
$("mixApply").onclick=()=>{
 if($("quick65").value.trim()){$("parse65").onclick();if($("quick65").value.trim())return}
 const c=calculate64();if(!c.valid)return;
 const oval=ovalPlan84(c);if(oval?.error)return;
 if(!state.history.length)state.oval84=oval;
 if(c.simple||c.chain){applySimple66(c);return}
 if(chainMode(state))endChains();
 if(!sameSteps76(state.combo,draft61)||state.base64Count!==c.initial){
  if(state.snout65&&!confirm("¿Usar tu secuencia y dejar de cargar las vueltas automáticas del hocico?"))return;
  delete state.snout65;state.counter=0;state.action64=0
 }
 state.base64Count=c.initial;
 if(setupRing(state))state.ringReady=false;
 if(draft61.some(g=>g.rows.some(r=>Number(r.op)===11)))delete state.close74;
 state.combo=draft61;state.quantity=c.total;state.operation="Secuencia";
 const lead=draft61.flatMap(g=>g.rows).find(r=>r.op<8)||draft61[0].rows[0];
 state.stitch=kinds.find(k=>k[1]===lead.st)[0];
 $("mix61").close();render();
};

const pieceKeys64=["oval84","partDone82","batch82","guide82","close74","series70","snout65","initial","history","stitch","quantity","counter","round","operation","color","customColor","tabCounter","preparedChains","beforeChains","ringReady","combo","base64Count","action64","partName","last64"];
function partTotals64(pr){
 const all=[pr,...(pr.other64||[])];
 return {rounds:all.reduce((a,x)=>a+x.history.length,0),points:all.reduce((a,x)=>a+x.history.reduce((v,r)=>v+r.total,0)+(pr.finished?0:savedPoints(x)),0)};
}
function template83(target){
 const b=target.batch82,match=target.partName?.match(/^(.*?) (\d+)\/(\d+)$/);
 if((b?.index||Number(match?.[2])||1)<=1)return;
 return [state,...(state.other64||[])].find(x=>x.partDone82&&x.history.length&&
  (b&&x.batch82?x.batch82.id===b.id&&x.batch82.index===1:match&&x.partName===match[1]+" 1/"+match[3]));
}
function change64(index){
 const other=state.other64||[],target=other[index];if(!target)return;
 if(!target.guide82&&!target.partDone82&&!target.history.length&&!target.counter&&!target.quantity&&!target.combo&&!target.ringReady&&!target.preparedChains&&!target.action64&&!target.close74){
  const first=template83(target);
  if(first){target.guide82=structuredClone(first.history);loadUnitRound82(target,0)}
 }
 const snapshot={};
 for(const k of pieceKeys64){snapshot[k]=state[k];delete state[k];if(k in target)state[k]=target[k]}
 other[index]=snapshot;state.other64=other;render();
}
function rowFields82(row,i,base){
 const formula=row.sequence||row.dist||"";
 const prep=row.prep74||{
  ringReady:/\bAM\b|anillo mágico/i.test(formula),
  preparedChains:Number(formula.match(/^(\d+) cad, /)?.[1])||0,
  close74:/cierre con pd/.test(formula)
 };
 const fields={initial:base,round:i+1,tabCounter:i+1,counter:0,
  stitch:row.stitch||"Punto bajo (pb)",quantity:row.quantity??row.total,
  operation:i===0?"Aumentos":row.operation||"Mantener punto",
  color:row.color74??(Object.hasOwn(D02_YARN_COLORS,row.colorLabel)?row.colorLabel:"Otros"),
  customColor:row.custom74??row.colorLabel??"",...prep};
 if(row.combo){
  fields.combo=JSON.parse(JSON.stringify(row.combo));fields.operation="Secuencia";
  fields.action64=0;fields.base64Count=prep.base64Count??row.initial??base;
 }
 return fields;
}
function loadUnitRound82(pr,i){
 const row=pr.guide82[i],base=pr.history.at(-1)?.total||0;
 const fields=rowFields82(row,i,base);
 delete fields.snout65;
 for(const k of ["snout65","combo","base64Count","action64","series70","beforeChains","oval84","preparedChains","ringReady","close74"])delete pr[k];
 Object.assign(pr,fields);
}
function freeze82(pr){
 const i=pr.history.length-1,row=pr.history[i];
 if(!row)return;
 for(const k of ["combo","base64Count","action64","series70","beforeChains","oval84","preparedChains","ringReady","close74","snout65","guide82"])delete pr[k];
 Object.assign(pr,rowFields82(row,i,pr.history[i-1]?.total||0));
 delete pr.snout65;
 pr.partDone82=true;pr.counter=row.total;
 if(pr.combo)pr.action64=calc(pr).actions||0;
}
function nextPiece82(){
 const current=state.partName||"Principal",list=state.other64||[];
 const match=current.match(/^(.*?)\s+(\d+)\/(\d+)$/);
 const batch=state.batch82;
 const number=batch?.index||Number(match?.[2])||1;
 const total=batch?.total||Number(match?.[3])||1;
 const name=batch?.name||match?.[1]||current;
 if(total>1&&number>=total)return null;
 const target=name+" "+(number+1)+"/"+(total===1?2:total);
 const index=list.findIndex(x=>batch&&x.batch82?x.batch82.id===batch.id&&x.batch82.index===number+1:x.partName===target);
 const existing=list[index];
 const started=existing&&!!(existing.history.length||existing.counter||existing.guide82||existing.combo||existing.ringReady||existing.preparedChains||existing.quantity||existing.action64||existing.close74);
 return {index,target:existing?.partName||target,started,number,total,name};
}
function syncParts82(){
 $("project82").textContent=state.project||"Proyecto";
 $("partName64").value=state.partName||"Principal";
 const done=state.partDone82,n=state.history.length;
 const next=nextPiece82();
 $("partInfo82").textContent=(done?"Finalizada":"En curso")+" · "+n+(n===1?" vuelta":" vueltas")+(state.guide82?" de "+state.guide82.length:"");
 $("finish82").textContent=done?"Continuar tejiendo esta pieza":"Finalizar pieza";
 $("next82").hidden=!done||!next;
 if(next)$("next82").textContent=(next.started?"Abrir ":"Crear siguiente · ")+next.target;
 $("partList64").innerHTML=(state.other64||[]).map((x,i)=>'<button type="button" data-piece="'+i+'">'+esc(x.partName||"Principal")+' · '+(x.partDone82?'✓ Finalizada':x.history.length+' vueltas')+' ›</button>').join("");
 $("partNew64").value="";$("partCopies64").value=1;
}
$("end83").oncancel=e=>e.preventDefault();
$("more83").onclick=()=>{$("end83").close();extend83()};
$("stop83").onclick=()=>{
 $("end83").close();state.recent82=Date.now();saveAll();showParts64();$("parts64").scrollTop=0;
};
function extend83(){
 for(const key of ["partDone82","combo","base64Count","action64","oval84","preparedChains","ringReady","close74","snout65"])delete state[key];
 state.round=state.tabCounter=state.history.length+1;state.initial=state.history.at(-1).total;
 selectOperation("Mantener punto");render();saveAll();
}
function showParts64(){
 syncParts82();if(!$("parts64").open)$("parts64").showModal();
}
$("finish82").onclick=()=>{
 if(state.partDone82){
  if(!confirm("¿Abrir una vuelta más en esta pieza?"))return;
  extend83();$("parts64").close();return;
 }
 const c=calc(),marked=c.parts?cursor64(state,c):Number(state.counter)||0;
 const full=state.snout65!==8&&!chainMode(state)&&c.valid&&marked>0&&marked===(c.parts?c.actions:c.total);
 if(!full&&marked)return alert("Quedan puntos o pasos en esta vuelta. Complétala antes de finalizar la pieza.");
 const count=state.history.length+(full?1:0);
 if(!count)return alert("Completa la primera vuelta para guardar la pieza.");
 const name=$("partName64").value.trim()||state.partName||"Principal";
 const remaining=(state.guide82?.length||0)-count;
 if(!confirm("¿Finalizar «"+name+"» con "+count+(count===1?" vuelta":" vueltas")+"? El proyecto seguirá abierto."+(remaining>0?" Quedan "+remaining+" vueltas del modelo sin hacer.":"")))return;
 state.partName=name;
 if(full){
  delete state.series70;delete state.guide82;delete state.snout65;
  if(!complete())return;
 }
 freeze82(state);render();syncParts82();
};
$("next82").onclick=()=>{
 if(!state.partDone82||!state.history.length)return;
 const next=nextPiece82();if(!next)return;
 const list=state.other64??=[];
 if(next.started){change64(next.index);$("parts64").close();return}
 const idx=next.index<0?list.length:next.index;
 const p=next.index<0?fresh():list[idx];
 if(next.total===1)state.partName=next.name+" 1/2";
 const id=state.batch82?.id||("b"+Date.now());
 state.batch82={id,name:next.name,index:next.number,total:Math.max(2,next.total)};
 p.batch82={...state.batch82,index:next.number+1};p.partName=next.target;
 p.guide82=structuredClone(template83(p)?.history||state.history);
 loadUnitRound82(p,0);list[idx]=p;change64(idx);$("parts64").close();
};
$("pieces64").onclick=showParts64;
$("partClose64").onclick=()=>$("parts64").close();
$("partSave64").onclick=()=>{state.partName=$("partName64").value.trim()||"Principal";render();$("parts64").close()};
$("partList64").onclick=e=>{
 if(e.target.dataset.piece==null)return;
 change64(+e.target.dataset.piece);$("parts64").close();
};
$("partCreate64").onclick=()=>{
 const name=$("partNew64").value.trim(),copies=Number($("partCopies64").value);
 if(!name||!Number.isInteger(copies)||copies<1||copies>50)return alert("Indica el nombre y entre 1 y 50 piezas.");
 state.partName=$("partName64").value.trim()||"Principal";
 const list=state.other64??=[],start=list.length,batchId="b"+Date.now();
 for(let i=1;i<=copies;i++){
  const p=fresh();if(copies>1)p.batch82={id:batchId,name,total:copies,index:i};p.partName=name+(copies>1?" "+i+"/"+copies:"");list.push(p);
 }
 change64(start);$("parts64").close();
};

$("snoutButton65").onclick=startSnout65;
$("parse65").onclick=()=>{
 try{
  const def=kinds.find(k=>k[0]===state.stitch)?.[1];
  const groups=read65($("quick65").value,["pb","pa","mpa","pad","mpb"].includes(def)?def:"pb");
  draft61=groups;draw61();$("quick65").value="";$("quick65").blur();
  $("msg65").textContent="Pasos cargados. Revisa el total y pulsa Aplicar.";
 }catch(err){$("msg65").textContent=err.message}
};

function fitLabel74(){
 const label=$("d02StitchPickerLabel"),btn=$("d02StitchPickerButton");
 label.style.removeProperty("font-size");
 if(!btn.clientHeight||!label.clientWidth)return;
 const h=btn.clientHeight-2;
 let size=parseFloat(getComputedStyle(label).fontSize);
 while(size>9&&(label.scrollHeight>h||label.scrollWidth>label.clientWidth)){
  size-=0.5;label.style.setProperty("font-size",size+"px","important");
 }
}
window.addEventListener("resize",fitLabel74);

function highlight83(f,s,c,formula){
 if(!c.valid||!c.total||s.snout65===8)return;
 const pos=c.parts?cursor64(s,c):s.counter,ends=[];
 let sum=0;
 if(c.parts){
  for(const p of c.parts){
   if(p.times>1)ends.push(sum+=p.actions*p.times);
   else for(const r of p.runs)ends.push(sum+=r.length);
  }
 }else if(c.sequence){
  for(const block of c.sequence.split(", ")){
   const n=Number(block.match(/^(?:\()?(\d+) [^ ]+ \+/)?.[1]||0);
   ends.push(sum+=(n+(s.operation==="Aumentos"?2:1))*Number(block.match(/× (\d+)$/)?.[1]||1));
  }
 }else ends.push(c.total);
 const chunks=formula.split(/, (?![^()]*\))/);
 const output=chunks.map(word=>{
  const quick=(word==="AM"&&s.ringReady)||(s.preparedChains&&word===s.preparedChains+" cad"&&!chainMode(s));
  const end=quick?0:word==="cierre con pd"?(c.actions||c.total):ends.shift()??Infinity;
  return pos>=end?'<mark>'+esc(word)+'</mark>':esc(word);
 });
 f.innerHTML='<span>'+output.join(', ')+'</span>';
 const last=f.querySelector?.("mark:last-of-type");
 f.scrollTop=last?Math.max(0,last.offsetTop+last.offsetHeight-f.clientHeight*.65):0;
}

// Project actual stitch loops onto a surface of revolution. Each course has
// circumference proportional to its stitch count; expansion trades height for radius.
function preview83(s,c){
 const canvas=$("model83"),ctx=canvas.getContext?.("2d");
 if(!ctx)return;
 const rows=s.history.slice();
 if(!s.partDone82&&c.valid&&s.counter&&!chainMode(s))rows.push({total:c.total,count:s.counter,parts:c.parts,colorLabel:s.color==="Otros"?s.customColor:s.color});
 canvas.hidden=!rows.length;
 if(!rows.length)return;
 const tau=2*Math.PI,loops=[];
 const oval=rows[0].prep74?.oval84||(!s.history.length?s.oval84:null);
 const half=oval?Math.min((oval.chains-oval.from)*.5,rows[0].total*.19):0;
 let radius=0,z=0,maxR=0;
 const stride=Math.ceil(rows.length/55);
 rows.forEach((row,i)=>{
  const n=Number(row.total);if(!n)return;
  const axis=Math.min(half,n*.19),r=(n-4*axis)/tau,dr=r-radius,dz=Math.sqrt(Math.max(.05,1-dr*dr));
  const count=row.count??n;
  if(i%stride===0||i===rows.length-1){
   const parts=row.parts|| (row.combo?evaluateGroups(row.combo,row.prep74?.base64Count??row.initial??0).parts:null);
   const step=Math.max(1,Math.ceil(n/68));
   for(let j=0;j<count;j+=step){
    let idx=j,thread=row.colorLabel;
    for(const p of parts||[]){
     if(idx>=p.made*p.times){idx-=p.made*p.times;continue}
     thread=p.runs.find(run=>run.end>idx%p.made)?.thread76||thread;break;
    }
    const split=i===0&&oval?oval.turn:n/2;
    const phase=u=>u<=split?u/(2*split):.5+(u-split)/(2*(n-split));
    const a=oval?tau*phase(j+.5):tau*(j+.5)/n+.1*i,side=Math.sin(a);
    const vertex=(t,w)=>{
     const R=radius+dr*t,angle=a+w*tau*step/n,y=R*Math.sin(angle),h=z+dz*t;
     if(oval){
      const theta=tau*phase(j+.5+w*step);
      const x=(axis+R)*Math.cos(theta),depth=R*Math.sin(theta);
      return [x,depth*.56-h*.83,depth*.83+h*.56];
     }
     return [R*Math.cos(angle),y*.56-h*.83,y*.83+h*.56];
    };
    loops.push({v:[vertex(1,-.46),vertex(.08,0),vertex(1,.46)],depth:vertex(.5,0)[2],color:hex76(thread),shine:.15+.14*Math.cos(a+1),side});
   }
  }
  radius=r;maxR=Math.max(maxR,r);z+=dz;
 });
 ctx.clearRect(0,0,240,200);
 const scale=Math.min(208/(2*(maxR+half)+1),176/(maxR*1.12+z*.83+1));
 ctx.save();ctx.translate(120,100+z*.415*scale);ctx.scale(scale,scale);
 ctx.lineCap=ctx.lineJoin="round";
 loops.sort((a,b)=>a.depth-b.depth);
 for(const loop of loops){
  const [a,b,d]=loop.v;
  ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(d[0],d[1]);
  for(const [w,color] of [[.72,"#553922"],[.56,loop.color],[.17,"rgba(255,255,255,"+loop.shine+")"]]){
   ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke();
  }
 }
 ctx.restore();
}
