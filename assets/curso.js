(() => {
'use strict';
  const svg = {
    arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
    left: '<path d="M20 12H5m6 6-6-6 6-6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    file: '<path d="M6 3h8l4 4v14H6zM14 3v5h5M9 12h6m-6 4h6"/>',
    download: '<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
    flask: '<path d="M9 3h6m-5 0v7l-5 8c-.8 1.3.1 3 1.7 3h10.6c1.6 0 2.5-1.7 1.7-3l-5-8V3M8 15h8"/>',
    external: '<path d="M13 4h7v7m0-7-8 8m6 2v6H4V6h6"/>'
  };
const {lessons,agenda}=window.CURSO, app=document.getElementById('app');
const tabNames=[['guia','Guía paso a paso'],['prompt','Prompts'],['recursos','Recursos'],['laboratorio','Laboratorio']];
const kit='materiales/materiales-taller-zaragoza.zip', pb='descargas/Playbook-IA-Inspeccion-Medica.pdf';
const presentationVideo='assets/presentacion-del-taller.mp4';
const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=name=>`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svg[name]||''}</svg>`;
const image=(name,alt='',attributes='')=>`<img src="assets/${e(name)}.webp" alt="${e(alt)}" ${attributes}>`;
const href=(v,t='guia')=>`#dinamica/${v.id}/${t}`;
const btn=(label,url,cls='',attribute='',i='arrow')=>`<a class="btn ${cls}" href="${e(url)}" ${attribute}>${icon(i)}${e(label)}</a>`;
const downloads=()=>btn('Descargar materiales (ZIP)',kit,'','download','download')+btn('Descargar playbook (PDF)',pb,'outline','download','file');
const picAlt={hero:'Dos profesionales de inspección médica planifican el trabajo.',research:'Revisión de documentación en una mesa de trabajo.',notebook:'Documentación normativa y cuaderno de notas.',agent:'Profesional de inspección en un centro sanitario ficticio.',coding:'Comprobación de una cronología en un portátil.',imagen:'Revisión de un material visual en la recepción de un centro.'};
const saveKey='zaragoza-inspeccion-medica-nov-2026';
let done=new Set(), last=null;
try { const v=JSON.parse(localStorage.getItem(saveKey)); done=new Set(Array.isArray(v?.done)?v.done.filter(id=>lessons.some(l=>l.id===id)):[]); last=lessons.some(l=>l.id===v?.last)?v.last:null; } catch (_) {}
const persist=()=>{try{localStorage.setItem(saveKey,JSON.stringify({done:[...done],last}));}catch(_){}};
let toastTimer;
const toast=m=>{const n=document.getElementById('notice');n.textContent=m;clearTimeout(toastTimer);toastTimer=setTimeout(()=>n.textContent='',2800);};
const svgDownload=icon('download');
function list(items,{copy=false}={}){
 return `<ul class="resource-list">${items.map(([label,url,kind])=>{const ext=url.startsWith('https://');return `<li><a class="resource-link" href="${e(url)}" ${ext?'target="_blank" rel="noopener noreferrer"':'download'}>${ext?icon('external'):svgDownload}<span>${e(label)}</span><small>${e(kind)}</small></a>${copy?`<button type="button" class="btn outline small copy-url" data-copy-value="${e(url)}">${icon('copy')} Copiar URL<span class="sr-only"> de ${e(label)}</span></button>`:''}</li>`;}).join('')}</ul>`;
}
function home(){
 const start=lessons.find(l=>l.id===last)||lessons[0];
 return `<div class="wrap home"><section class="hero">
 <div class="hero-copy"><h1>IA aplicada a la <span>inspección médica</span></h1><p>Cinco prácticas para investigar, contrastar y preparar el trabajo con IA, sin delegar el criterio profesional.</p><div class="calendar">${icon('calendar')} Lunes 30 de noviembre · Zaragoza</div><div class="hero-actions">${btn(last?'Continuar el curso':'Empezar el curso',href(start),'lime')}</div></div>
 <div class="hero-picture">
  <video controls playsinline preload="none" poster="assets/hero.webp" width="1920" height="1080" aria-label="Presentación del taller">
   <source src="${presentationVideo}" type="video/mp4">
   <a href="${presentationVideo}">Ver la presentación del taller</a>
  </video>
 </div></section>
 <div class="overview-meta"><span>5 dinámicas · 3 horas de taller · Traiga su portátil</span><div class="sponsors"><span>Con el patrocinio de</span><img src="assets/patrocinio.png" alt="Daiichi Sankyo y Novo Nordisk"></div></div>
 <div class="section-head"><h2>Contenido del curso</h2><p>Seleccione una dinámica y abra su guía, prompts y recursos.</p></div>
 <div class="module-grid">${lessons.map((l,i)=>`<a class="module-card" href="${href(l)}">${image(l.id,'','loading="lazy"')}<div class="module-card-body"><span class="module-number">Dinámica 0${i+1}</span><h3>${e(l.short)}</h3><span class="when">${e(l.times)}</span><p class="module-summary">${e(l.title)}</p><span class="card-end">${done.has(l.id)?'Completada':'Ver dinámica'} ${icon(done.has(l.id)?'check':'arrow')}</span></div></a>`).join('')}</div>
 <section class="strip"><div><h2>Todo el taller, también sin conexión</h2><p>Descargue el playbook y los archivos antes de la jornada. Las herramientas en línea se utilizan solo si están autorizadas.</p></div><div class="head-actions">${downloads()}</div></section>
 </div>`;
}
function program(){
 return `<section class="wrap page"><h1 class="page-title">Programa de la jornada</h1><p class="page-lead">Inteligencia artificial aplicada al entorno sanitario y al paciente con riesgo cardiovascular.</p><p class="lead-meta"><b>Lunes 30 de noviembre de 2026 · 14:30–19:00</b><br>Hotel INNSiDE Zaragoza · Av. César Augusto, 13 · Zaragoza</p><div class="schedule-module"><div class="schedule-head">${image('hero')}<div><h2>Formación para inspectores médicos de Aragón</h2><p>Taller práctico de IA: 16:00–19:00. Traiga su portátil.</p></div></div>
 <ol class="schedule-list">${agenda.map(([t,title,time])=>`<li>${Number.isInteger(title)?`<a href="${href(lessons[title])}"><time>${e(t)}</time><span>${e(lessons[title].short)}</span><small>${e(time)}</small>${icon('arrow')}</a>`:`<div class="schedule-row"><time>${e(t)}</time><b>${e(title)}</b><small>${e(time)}</small></div>`}</li>`).join('')}</ol></div></section>`;
}
function materials(){
 return `<section class="wrap page"><div class="materials-head"><div><h1 class="page-title">Materiales del taller</h1><p class="page-lead">Use el ZIP para trabajar sin conexión. Las fuentes originales enlazadas se consultan aparte.</p></div><div class="head-actions">${downloads()}</div></div>
 <div class="resource-zone">${lessons.map((l,i)=>`<section class="panel"><span class="module-number">Dinámica 0${i+1}</span><h2>${e(l.short)}</h2>${list(l.files)}<p class="source-note"><a href="${href(l,'recursos')}">Ver herramientas y referencias de la dinámica ${i+1}</a></p></section>`).join('')}<section class="panel"><h2>Antes de empezar</h2><p class="source-note">Los expedientes, correos y agendas son ficticios. No suba datos reales ni use sus cuentas de trabajo para probar los conectores.</p>${list([['Programa de la jornada en texto','materiales/programa-taller.txt','TXT'],['Instrucciones de uso del ZIP','materiales/empieza-aqui.txt','TXT']])}</section></div></section>`;
}
function sidebar(l){
 const rail=`<ul class="rail-list">${lessons.map((x,i)=>`<li><a ${x.id===l.id?'aria-current="page"':''} href="${href(x)}"><span>${i+1}. ${e(x.short)}</span><span class="rail-check">${done.has(x.id)?icon('check'):''}</span></a></li>`).join('')}</ul>`;
 return `<aside class="course-outline" aria-label="Índice de dinámicas"><div class="outline-head"><h2>Contenido del curso</h2><p>Cinco dinámicas prácticas</p></div>${rail}</aside><details class="outline-mobile"><summary>Ver índice del curso ${icon('down')}</summary>${rail}</details>`;
}
function showLesson(l,t){
 const i=lessons.indexOf(l), tabs=l.lab?tabNames:tabNames.slice(0,3);
 let content='';
 if(t==='prompt'){
  content=`<h2 class="tab-title">Prompts para copiar</h2><p class="source-note">Use los archivos de simulación de esta dinámica, no datos reales.</p><div class="prompt-list">${l.prompts.map(([label,p],i)=>`<section class="prompt-item"><div class="prompt-head"><h3>${e(label)}</h3><button type="button" class="btn outline small" data-copy-prompt="${i}">${icon('copy')} Copiar prompt</button></div><pre>${e(p.trim())}</pre></section>`).join('')}</div>`;
 } else if(t==='recursos'){
  content=`<div class="resource-zone"><section class="panel"><h2>Archivos de la práctica</h2>${list(l.files)}</section><section class="panel"><h2>Herramientas</h2>${list(l.tools)}<h3>Referencias y fuentes</h3>${l.copyrefs?'<p class="source-note">Añada cada URL en NotebookLM como fuente independiente. Si una página falla, use el PDF original descargado o el extracto docente de respaldo.</p>':''}${list(l.refs,{copy:l.copyrefs})}</section></div>`;
 } else if(t==='laboratorio' && l.lab){
  const [title,desc,label,url]=l.lab;
  content=`<section class="lab"><h2>${e(title)}</h2><p>${e(desc)}</p>${btn(label,url,'','target="_blank" rel="noopener noreferrer"','flask')}</section>`;
 } else {
  content=`<div class="content-pair"><section><h2>Guía paso a paso</h2><ol class="steps">${l.steps.map(([title,desc],n)=>`<li><span class="step-order">${n+1}</span><div><strong>${e(title)}</strong><p>${e(desc)}</p></div></li>`).join('')}</ol></section><aside class="outcome"><h2>Qué debe quedar al final</h2><p>${e(l.out)}</p><h3>Recuerde</h3><p>Use datos ficticios y valide toda salida con las fuentes y con su criterio profesional.</p><div class="lesson-actions"><a class="text-link" href="${href(l,'prompt')}">Ir a los prompts ${icon('arrow')}</a></div></aside></div>`;
 }
 return `<div class="wrap page"><nav aria-label="Ruta" class="lesson-crumb"><a href="#inicio">Curso</a><span aria-hidden="true">›</span><span>Dinámica ${i+1} de 5</span></nav><div class="lesson-layout">${sidebar(l)}<article><h1 class="lesson-title">${e(l.title)}</h1><p class="lesson-time">${icon('clock')} ${e(l.times)} · Trabajo por parejas</p><p class="lesson-lead">${e(l.desc)}</p><figure class="lesson-visual">${image(l.id,picAlt[l.id])}<figcaption>${e(l.short)}</figcaption></figure>
 <nav class="lesson-tabs" aria-label="Secciones de la dinámica">${tabs.map(([id,label])=>`<a href="${href(l,id)}" ${id===t?'aria-current="page"':''}>${e(label)}</a>`).join('')}</nav><div class="tab-content">${content}</div>
 <div class="lesson-actions"><button type="button" class="btn outline" data-complete aria-pressed="${done.has(l.id)}">${icon('check')}${done.has(l.id)?'Quitar marca de completada':'Marcar como completada'}</button></div>
 <nav class="pager" aria-label="Entre dinámicas">${i?`<a href="${href(lessons[i-1])}">${icon('left')}${e(lessons[i-1].short)}</a>`:''}${i<lessons.length-1?`<a class="pager-next" href="${href(lessons[i+1])}">${e(lessons[i+1].short)}${icon('arrow')}</a>`:'<a class="pager-next" href="#materiales">Volver a materiales</a>'}</nav>
 </article></div></div>`;
}
let route={},prevRoute=null;
function render(){
 const hash=location.hash.replace(/^#/,''); const [sect,id,sub]=hash.split('/');
 if(sect==='contenido-principal')return;
 const lesson=sect==='dinamica'?lessons.find(l=>l.id===id):null;
 const tab=lesson&&tabNames.some(([k])=>k===sub)&&(sub!=='laboratorio'||lesson.lab)?sub:'guia';
 const view=lesson?'inicio':(['agenda','materiales'].includes(sect)?sect:'inicio'); const routeKey=lesson?lesson.id:view;
 route={lesson,tab}; if(lesson){last=lesson.id;persist();}
 app.innerHTML=lesson?showLesson(lesson,tab):view==='agenda'?program():view==='materiales'?materials():home();
 const count=document.getElementById('course-count');count.textContent=`${done.size} de 5 dinámicas`;document.getElementById('course-progress').value=done.size;
 for(const a of document.querySelectorAll('[data-nav]')){if(a.dataset.nav===view)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');}
 document.title=`${lesson?lesson.short:view==='agenda'?'Programa':view==='materiales'?'Materiales':'Curso'} · IA aplicada a la inspección médica`;
 if(prevRoute!==null&&prevRoute!==routeKey)window.scrollTo(0,0);
 prevRoute=routeKey;
}
async function copy(value){
 try{await navigator.clipboard.writeText(value);}
 catch(_){ const t=document.createElement('textarea');t.value=value;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();let ok=false;try{ok=document.execCommand('copy');}catch(_){}finally{t.remove();}if(!ok){toast('No se pudo copiar. Seleccione el texto y cópielo manualmente.');return false;} }
 return true;
}
app.addEventListener('click',async ev=>{
 const b=ev.target.closest('button'); if(!b)return;
 if(b.hasAttribute('data-complete')&&route.lesson){const id=route.lesson.id;if(done.has(id))done.delete(id);else done.add(id);persist();render();app.querySelector('[data-complete]')?.focus({preventScroll:true});toast(done.has(id)?'Dinámica completada':'Marca eliminada');}
 else if(b.dataset.copyPrompt!==undefined){const p=route.lesson?.prompts[Number(b.dataset.copyPrompt)]?.[1];if(p&&await copy(p.trim()))toast('Prompt copiado');}
 else if(b.dataset.copyValue&&await copy(b.dataset.copyValue))toast('URL copiada');
});
window.addEventListener('hashchange',render);
render();
})();
