/* TFI · app: lecciones, práctica adaptativa (opción múltiple, cálculos y desarrollo), simulacro y progreso.
   Guarda registros inmutables en la colección "game": {cid, kind, ..., xp, at}. */
const TFI=(()=>{
const {nf,sh}=TFI_G;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const MOD=Object.fromEntries(TFI_MODS.map(m=>[m.n,m])),BANK=Object.fromEntries(TFI_BANK.map(b=>[b.id,b])),LES=Object.fromEntries(TFI_LESSONS.map(l=>[l.id,l])),ESS=Object.fromEntries(TFI_ESSAYS.map(d=>[d.id,d]));
const LS={get(k,d){try{const v=localStorage.getItem("tfi-ui:"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("tfi-ui:"+k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem("tfi-ui:"+k)}catch(e){}}};
const GOAL=150,L="ABCDE",NA=TFI_EXAMCFG.nA,PA=2,PB=20,PC=20,PASS=60;
let log=[],col=null,writing=Promise.resolve();

/* ───────── registros y marcador ───────── */
function save(r){r=Object.assign({at:Date.now()},r);log.push(r);if(col)writing=writing.then(()=>col.add(r)).catch(()=>setSync("No se pudo guardar el último resultado.",true));renderStats();return r}
const dayKey=t=>{const d=new Date(t);return d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate()};
const xpTot=()=>log.reduce((s,r)=>s+(r.xp||0),0);
const level=x=>Math.floor(Math.sqrt(x/40))+1;
function streak(){const days=new Set(log.filter(r=>r.xp>0).map(r=>dayKey(r.at)));let n=0;const d=new Date();if(!days.has(dayKey(d)))d.setDate(d.getDate()-1);while(days.has(dayKey(d))){n++;d.setDate(d.getDate()-1)}return n}
function renderStats(){const x=xpTot(),h=log.filter(r=>dayKey(r.at)===dayKey(Date.now())).reduce((s,r)=>s+(r.xp||0),0);
  $("s-lvl").textContent=level(x);$("s-xp").textContent=nf(x,0);$("s-streak").textContent=streak();$("s-day").textContent=(h>=GOAL?"✓ ":"")+h+"/"+GOAL;$("s-dm").style.width=Math.min(100,h/GOAL*100)+"%"}
function setSync(t,w){const s=$("sync");s.textContent=t;s.className=w?"warn":""}
let tt=0;function toast(t){const e=$("toast");e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,2600)}
const answers=()=>log.filter(r=>r.kind==="q");
function accBy(f){const m={};answers().forEach(r=>{const k=f(r);if(k==null)return;(m[k]=m[k]||{n:0,c:0}).n++;if(r.correct)m[k].c++});return m}
function lastByKey(){const m={};answers().slice().sort((a,b)=>a.at-b.at).forEach(r=>m[r.qk]=r);return m}
const readSet=()=>new Set(log.filter(r=>r.kind==="lesson").map(r=>r.les));

/* ───────── ítems ───────── */
const LETTERREF=/(^|\s)[A-D](\s|,|$)|anteriores/;
function fromBank(b,shuffle=true){let idx=b.o.map((_,i)=>i);if(shuffle&&!b.o.some(o=>LETTERREF.test(o)))idx=sh(idx);
  return{qk:"b:"+b.id,src:"bank",id:b.id,mod:b.mod,topic:b.t,q:esc(b.q),opts:idx.map(i=>b.o[i]),key:idx.indexOf(b.k),exp:b.e,nota:b.nota||""}}
const HARDP=.3;
function fromGen(id,i,o){if(o===undefined)o={lv:TFI_G.hasHard(id)&&Math.random()<HARDP?2:1};const arr=TFI_G.make(id,o),k=i!=null?i:Math.floor(Math.random()*arr.length),x=arr[k];
  return Object.assign({qk:"g:"+id,src:"gen",id,calc:true},x)}
function fromEssay(d){return{qk:"d:"+d.id,src:"essay",id:d.id,mod:d.mod,topic:d.t,essay:true,q:esc(d.q),pts:d.pts}}
function parseNum(s,v){s=String(s).trim().replace(/[\s$%]/g,"").replace(/−/g,"-");if(!s)return NaN;
  const hasD=s.includes("."),hasC=s.includes(",");
  if(hasD&&hasC){s=s.lastIndexOf(",")>s.lastIndexOf(".")?s.replace(/\./g,"").replace(",","."):s.replace(/,/g,"")}
  else if(hasC)s=s.replace(/\./g,"").replace(",",".");
  else if(hasD&&/^-?\d{1,3}(\.\d{3})+$/.test(s)&&Math.abs(v)>=1000)s=s.replace(/\./g,"");
  return parseFloat(s)}
const numOk=(x,n)=>isFinite(x)&&[n.v,...(n.alt||[])].some(v=>Math.abs(x-v)<=n.tol);
const fmtNum=n=>n.unit==="%"?nf(n.v,2)+"%":n.unit==="$"?(n.v<0?"−$":"$")+nf(Math.abs(n.v),2):n.unit==="pp"?nf(n.v,2)+" pp":nf(n.v,Math.abs(n.v)>=1000?0:Math.abs(n.v)<1?3:2)+(n.unit?" "+n.unit:"");
const notaHtml=it=>it.nota?`<div class="nota">${it.nota}</div>`:"";

/* Pregunta con corrección inmediata (lecciones y práctica). done(ok, respuesta, confianza) */
function renderQ(el,it,o){
  const tags=`<span class="tag">M${it.mod} · ${esc(it.topic)}</span>${it.calc?`<span class="tag">números nuevos</span>`:""}${it.hard?`<span class="tag hd">versión exigente</span>`:""}`;
  const useNum=o.numMode&&it.num;el.__it=it;
  el.innerHTML=`${o.head||""}<div>${tags}</div><p class="q">${it.q}</p>
   <div class="conf" role="group" aria-label="Confianza antes de responder"><span class="mu">Antes de responder:</span><button class="chip" data-c="seguro" aria-pressed="false">Seguro</button><button class="chip" data-c="dudo" aria-pressed="false">Dudo</button><button class="chip" data-c="adivino" aria-pressed="false">Adivino</button></div>
   ${useNum?`<div class="num"><input id="numin" inputmode="decimal" autocomplete="off" aria-label="Tu respuesta${it.num.unit?" en "+esc(it.num.unit):""}" placeholder="${it.num.unit==="%"?"ej. 12,34":"tu número"}"><span class="mu">${esc(it.num.unit||"")}</span><button class="btn pri" id="numgo">Comprobar</button></div>`
    :`<div class="opts">${it.opts.map((t,i)=>`<button class="opt" data-i="${i}"><span class="L">${L[i]}</span><span>${t}</span></button>`).join("")}</div>`}
   <div class="fbbox"></div>`;
  let conf=null,doneF=false;
  el.querySelectorAll(".conf .chip").forEach(b=>b.onclick=()=>{if(doneF)return;conf=b.dataset.c;el.querySelectorAll(".conf .chip").forEach(x=>x.setAttribute("aria-pressed",String(x===b)))});
  function finish(ok,ans,shown){doneF=true;el.querySelectorAll(".conf .chip").forEach(b=>b.disabled=true);
    const fb=document.createElement("div");fb.className="fb "+(ok?"ok":"no");
    fb.innerHTML=`<b>${ok?"Bien.":"No."}</b> ${ok?"":`Correcta: <b>${shown}</b>. `}${it.exp}`+notaHtml(it);
    el.querySelector(".fbbox").appendChild(fb);o.done(ok,ans,conf)}
  if(useNum){const inp=el.querySelector("#numin"),go=()=>{const x=parseNum(inp.value,it.num.v);if(!isFinite(x)){inp.focus();return}inp.disabled=true;el.querySelector("#numgo").disabled=true;finish(numOk(x,it.num),inp.value,fmtNum(it.num))};
    el.querySelector("#numgo").onclick=go;inp.onkeydown=e=>{if(e.key==="Enter")go()};}
  else el.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(doneF)return;const i=+b.dataset.i,ok=i===it.key;
    el.querySelectorAll(".opt").forEach(x=>{x.disabled=true;x.classList.remove("arm");if(+x.dataset.i===it.key)x.classList.add("good")});if(!ok)b.classList.add("wrong");
    finish(ok,it.opts[i],L[it.key]+") "+it.opts[it.key])});
}
/* Pregunta de desarrollo: escribís, después marcás los puntos clave que cubriste. done(frac) */
function checklist(pts,pre){return`<div class="chk">${pts.map((p,i)=>`<label class="pt"><input type="checkbox" data-p="${i}"${pre&&pre[i]?" checked":""}><span>${p}</span></label>`).join("")}</div>`}
function renderEssay(el,it,o){el.__it=it;const draft=LS.get("draft:"+it.id,"");
  el.innerHTML=`${o.head||""}<div><span class="tag">M${it.mod} · ${esc(it.topic)}</span><span class="tag ex">desarrollo</span></div><p class="q">${it.q}</p>
   <textarea id="es-tx" rows="7" aria-label="Tu respuesta" placeholder="Escribí tu respuesta como en el examen: idea central, mecanismo, evidencia o ejemplo, conclusión.">${esc(draft)}</textarea>
   <div class="row" style="margin-top:8px"><button class="btn pri" id="es-show">Ver puntos clave</button><span class="xs mu">El borrador queda solo en este dispositivo.</span></div><div id="es-chk"></div>`;
  const tx=el.querySelector("#es-tx");tx.oninput=()=>LS.set("draft:"+it.id,tx.value);
  el.querySelector("#es-show").onclick=()=>{el.querySelector("#es-show").disabled=true;const box=el.querySelector("#es-chk");
    box.innerHTML=`<p class="sm" style="margin:12px 0 6px"><b>Marcá los puntos que tu respuesta cubre</b> (con el concepto bien explicado, no solo nombrado):</p>${checklist(it.pts)}<div class="row" style="margin-top:8px"><button class="btn pri" id="es-ok">Registrar</button></div>`;
    box.querySelector("#es-ok").onclick=()=>{const n=box.querySelectorAll("input:checked").length,frac=n/it.pts.length;box.querySelectorAll("input").forEach(x=>x.disabled=true);box.querySelector("#es-ok").disabled=true;tx.readOnly=true;
      const fb=document.createElement("div");fb.className="fb "+(frac>=.75?"ok":"no");fb.innerHTML=`<b>${n} de ${it.pts.length} puntos.</b> ${frac>=.75?"Respuesta completa.":frac>=.5?"Te faltan piezas: repasá la lección y reescribila agregando lo que no marcaste.":"Floja: releé la lección antes de volver a intentarlo."}`;box.appendChild(fb);
      LS.del("draft:"+it.id);o.done(frac,tx.value)}}}
function recordQ(it,ok,ans,conf,src,extra){const xp=ok?(it.calc?15:10):2;
  return save(Object.assign({cid:"q:"+it.qk,kind:"q",qk:it.qk,src,mod:it.mod,topic:it.topic,title:String(it.q).replace(/<[^>]+>/g,"").slice(0,140),correct:ok,answer:String(ans).replace(/<[^>]+>/g,"").slice(0,120),conf:conf||null,xp},extra||{})).xp}
function recordEssay(it,frac,txt,src,extra){const xp=Math.round(5+15*frac);
  return save(Object.assign({cid:"q:"+it.qk,kind:"q",qk:it.qk,src,mod:it.mod,topic:it.topic,essay:true,title:String(it.q).replace(/<[^>]+>/g,"").slice(0,140),correct:frac>=.75,score:+frac.toFixed(2),answer:String(txt||"").slice(0,120),xp},extra||{})).xp}

/* ───────── Aprender ───────── */
let lview=null;
function renderLearn(){const v=$("v-learn");if(lview)return renderLesson(lview);
  const rd=readSet(),acc=accBy(r=>r.les||null),next=TFI_LESSONS.find(l=>!rd.has(l.id));
  v.innerHTML=`<div class="card"><h2>Cómo usar la app</h2><p class="sm mu">Seguí las lecciones en orden: cada una termina con preguntas conceptuales y, cuando el tema lo permite, cálculos con números nuevos. En «Practicar» la mezcla insiste en tus temas flojos y el modo «Desarrollo» entrena las preguntas a escribir. «Simulacro» combina opción múltiple, un ejercicio numérico y una pregunta de desarrollo.</p>
   ${next?`<button class="btn pri" data-l="${next.id}">Seguí por acá: ${esc(next.t)}</button>`:`<p><b>Leíste todas las lecciones.</b> Ahora: simulacros, desarrollo y repaso de errores.</p>`}</div>`+
   TFI_MODS.map(m=>{const ls=TFI_LESSONS.filter(l=>l.mod===m.n),dn=ls.filter(l=>rd.has(l.id)).length;
    return`<div class="card"><div class="row" style="justify-content:space-between"><h2>Módulo ${m.n} · ${esc(m.t)}</h2><span class="xs mu">${dn}/${ls.length} leídas</span></div><p class="sm mu" style="margin:0 0 4px">${esc(m.c)}</p>
     ${ls.map(l=>{const a=acc[l.id];return`<button class="les" data-l="${l.id}"><span>${esc(l.t)}</span><span class="st${rd.has(l.id)?" done":""}">${rd.has(l.id)?"✓ leída":"sin leer"}${a?` · ${a.c}/${a.n}`:""}</span></button>`}).join("")}</div>`}).join("");
  v.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{lview=b.dataset.l;renderLesson(lview);window.scrollTo(0,0)})}
function lessonItems(l){return sh([...l.qs.map(id=>fromBank(BANK[id])),...sh(l.gens).slice(0,3).map(g=>fromGen(g))])}
function renderLesson(id){const l=LES[id],v=$("v-learn"),m=MOD[l.mod],ix=TFI_LESSONS.indexOf(l),nx=TFI_LESSONS[ix+1];
  v.innerHTML=`<div class="row" style="margin-bottom:8px"><button class="btn" id="l-back">‹ Módulos</button></div>
   <article class="card lesson"><div class="eyebrow">Módulo ${m.n} · ${esc(m.t)}</div><h2>${esc(l.t)}</h2>${l.b}
   <div class="row" style="margin-top:12px"><button class="btn pri" id="l-go">Practicar esta lección (${l.qs.length+Math.min(3,l.gens.length)})</button>${nx?`<button class="btn" id="l-next">Siguiente lección ›</button>`:""}</div></article><div id="l-quiz"></div>`;
  $("l-back").onclick=()=>{lview=null;renderLearn()};if(nx)$("l-next").onclick=()=>{lview=nx.id;renderLesson(nx.id);window.scrollTo(0,0)};
  $("l-go").onclick=()=>{const items=lessonItems(l);let k=0,ok=0;const box=$("l-quiz");$("l-go").disabled=true;
    const step=()=>{if(k>=items.length){const first=!readSet().has(l.id);save({cid:"lesson:"+l.id,kind:"lesson",les:l.id,mod:l.mod,title:l.t,score:ok+"/"+items.length,xp:first?20:5});
        box.innerHTML=`<div class="card"><h3>Lección completa: ${ok}/${items.length}</h3><p class="sm mu">${ok===items.length?"Impecable.":ok>=items.length*.6?"Bien. Lo que erraste vuelve en «Repasar errores».":"Releé la lección y volvé a intentarlo: los cálculos cambian números en cada intento."}</p><div class="row">${nx?`<button class="btn pri" id="q-next">Siguiente lección ›</button>`:""}<button class="btn" id="q-again">Repetir</button></div></div>`;
        if(nx)$("q-next").onclick=()=>{lview=nx.id;renderLesson(nx.id);window.scrollTo(0,0)};$("q-again").onclick=()=>renderLesson(l.id);renderStats();return}
      const it=items[k],c=document.createElement("div");c.className="card";box.appendChild(c);
      renderQ(c,it,{head:`<div class="xs mu">Pregunta ${k+1} de ${items.length}</div>`,numMode:false,done:(g,ans,conf)=>{if(g)ok++;recordQ(it,g,ans,conf,"lesson",{les:l.id});
        const nb=document.createElement("div");nb.className="row";nb.style.marginTop="10px";nb.innerHTML=`<button class="btn pri">${k+1<items.length?"Siguiente":"Terminar"}</button>`;c.appendChild(nb);
        nb.querySelector("button").onclick=()=>{nb.remove();k++;step();box.lastElementChild&&box.lastElementChild.scrollIntoView({block:"start",behavior:"smooth"})}}})};
    step();box.firstElementChild.scrollIntoView({block:"start",behavior:"smooth"})}}

/* ───────── Practicar ───────── */
let pk=LS.get("pk","mix"),recent=[],pcur=null;
function candidates(){const mod=+$("f-mod").value,last=lastByKey(),out=[];
  const okMod=m=>!mod||m===mod;
  const bank=TFI_BANK.filter(b=>okMod(b.mod)),gens=TFI_G.list().filter(g=>okMod(g.mod)),ess=TFI_ESSAYS.filter(d=>okMod(d.mod));
  const all=()=>{const a=[];bank.forEach(b=>a.push({k:"b:"+b.id,t:b.t,mk:()=>fromBank(b)}));gens.forEach(g=>a.push({k:"g:"+g.id,t:g.topic,w:2,mk:()=>fromGen(g.id)}));return a};
  if(pk==="teo")bank.forEach(b=>out.push({k:"b:"+b.id,t:b.t,mk:()=>fromBank(b)}));
  else if(pk==="hard")gens.filter(g=>TFI_G.hasHard(g.id)).forEach(g=>out.push({k:"g:"+g.id,t:g.topic,mk:()=>fromGen(g.id,null,{lv:2})}));
  else if(pk==="calc")gens.forEach(g=>out.push({k:"g:"+g.id,t:g.topic,mk:()=>fromGen(g.id)}));
  else if(pk==="dev")ess.forEach(d=>out.push({k:"d:"+d.id,t:d.t,mk:()=>fromEssay(d)}));
  else if(pk==="err"){const a=all();ess.forEach(d=>a.push({k:"d:"+d.id,t:d.t,mk:()=>fromEssay(d)}));return a.filter(c=>last[c.k]&&!last[c.k].correct)}
  else out.push(...all());
  return out}
function pickPractice(){const cs=candidates();if(!cs.length)return null;const acc=accBy(r=>r.topic),last=lastByKey();
  let pool=cs.filter(c=>!recent.includes(c.k));if(!pool.length)pool=cs;
  const w=pool.map(c=>{const a=acc[c.t]||{n:0,c:0},p=(a.c+1)/(a.n+2);return(c.w||1)*(.5+2*(1-p)+(last[c.k]?0:.8)+(last[c.k]&&!last[c.k].correct?1.5:0))});
  let r=Math.random()*w.reduce((s,x)=>s+x,0);for(let i=0;i<pool.length;i++){r-=w[i];if(r<=0)return pool[i]}return pool[pool.length-1]}
function nextBtn(card,xp){const nb=document.createElement("div");nb.className="row";nb.style.marginTop="10px";nb.innerHTML=`<button class="btn pri" id="p-next">Siguiente ›</button><span class="sm mu">+${xp} XP</span>`;card.appendChild(nb);
  $("p-next").onclick=()=>{showPractice();card.scrollIntoView({block:"start",behavior:"smooth"})};$("p-next").focus({preventScroll:true})}
function showPractice(){const card=$("play-card"),c=pickPractice();
  if(!c){card.innerHTML=pk==="err"?`<p><b>No tenés errores pendientes</b> en este filtro. Cada pregunta que erres vuelve acá hasta que la aciertes.</p>`:`<p>No hay preguntas con este filtro.</p>`;return}
  const it=c.mk();pcur=it;recent=[c.k,...recent.filter(x=>x!==c.k)].slice(0,12);
  if(it.essay)return renderEssay(card,it,{done:(frac,txt)=>nextBtn(card,recordEssay(it,frac,txt,"practice"))});
  renderQ(card,it,{numMode:$("f-num").checked,done:(ok,ans,conf)=>nextBtn(card,recordQ(it,ok,ans,conf,"practice"))})}
function initPractice(){const s=$("f-mod");s.innerHTML=`<option value="0">Todos los módulos</option>`+TFI_MODS.map(m=>`<option value="${m.n}">${m.n}. ${esc(m.t)}</option>`).join("");
  s.value=LS.get("pm","0");s.onchange=()=>{LS.set("pm",s.value);showPractice()};
  $("f-num").checked=LS.get("pn",false);$("f-num").onchange=()=>{LS.set("pn",$("f-num").checked);showPractice()};
  document.querySelectorAll("#v-play .chip[data-k]").forEach(b=>{b.setAttribute("aria-pressed",String(b.dataset.k===pk));b.onclick=()=>{pk=b.dataset.k;LS.set("pk",pk);document.querySelectorAll("#v-play .chip[data-k]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));showPractice()}})}

/* ───────── Simulacro ───────── */
/* No hay modelo oficial: formato propio. A: 30 de opción múltiple (20 conceptuales + 10 cálculos, 2 puntos, sin restar).
   B: un ejercicio numérico (20). C: una pregunta de desarrollo autoevaluada con puntos clave (20). Aprobás con 60/100. */
let EX=LS.get("exam",null),exTimer=0;
function buildExam(mode){const hv=mode==="hard",teo=[];
  TFI_MODS.forEach(m=>teo.push(...sh(TFI_BANK.filter(b=>b.mod===m.n)).slice(0,TFI_EXAMCFG.per[m.n]).map(b=>fromBank(b))));
  const calc=sh(TFI_G.list()).slice(0,NA-teo.length).map(g=>fromGen(g.id,null,{lv:hv&&TFI_G.hasHard(g.id)?2:1}));
  const A=sh([...teo,...calc]).map((it,n)=>Object.assign(it,{n:n+1})),B=TFI_G.PB[Math.floor(Math.random()*TFI_G.PB.length)](),C=fromEssay(TFI_ESSAYS[Math.floor(Math.random()*TFI_ESSAYS.length)]);
  return{mode,t0:Date.now(),stage:"A",cur:0,A,ansA:A.map(()=>null),B,ansB:[],C,txtC:"",chkC:C.pts.map(()=>false)}}
const keep=()=>LS.set("exam",EX);
const modeName=m=>m==="hard"?"Simulacro exigente":"Simulacro";
function renderExam(){const v=$("v-exam");clearInterval(exTimer);
  if(!EX){const hist=log.filter(r=>r.kind==="exam").sort((a,b)=>b.at-a.at);
    v.innerHTML=`<div class="card"><h2>Simulacro</h2><p class="sm">No hay un modelo de examen de TFI cargado, así que el formato es propio: <b>Parte A</b>, ${NA} preguntas de opción múltiple (20 conceptuales y 10 de cálculo) de ${PA} puntos, <b>sin restar</b> por error (60). <b>Parte B</b>, un ejercicio numérico (20). <b>Parte C</b>, una pregunta de desarrollo que autoevaluás con sus puntos clave (20). Aprobás con <b>${PASS}</b>.</p>
     <p class="sm mu">Cuando haya un final o un modelo de examen, el simulacro se puede adaptar a su formato (como se hizo en IMC).</p>
     <div class="opts"><button class="btn pri" id="e-mix">Simulacro (todo el programa)</button><button class="btn" id="e-hard">Simulacro exigente: los cálculos con un detalle más</button></div></div>
     ${hist.length?`<div class="card"><h3>Simulacros anteriores</h3><table><tr><th>Fecha</th><th>Tipo</th><th>A</th><th>B</th><th>C</th><th>Total</th></tr>${hist.slice(0,10).map(h=>`<tr><td>${new Date(h.at).toLocaleDateString("es-AR")}</td><td>${modeName(h.mode)}</td><td>${nf(h.a,0)}</td><td>${nf(h.b,1)}</td><td>${nf(h.c,1)}</td><td class="${h.pass?"pass":"fail"}">${nf(h.total,1)}</td></tr>`).join("")}</table></div>`:""}`;
    $("e-mix").onclick=()=>{EX=buildExam("mix");keep();renderExam()};$("e-hard").onclick=()=>{EX=buildExam("hard");keep();renderExam()};return}
  if(EX.stage==="A")return renderA();if(EX.stage==="B")return renderB();if(EX.stage==="S")return renderSelf();return renderResult()}
function clock(el){const f=()=>{const s=Math.floor((Date.now()-EX.t0)/1000);el.textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};f();exTimer=setInterval(f,1000)}
function renderA(){const v=$("v-exam"),k=EX.cur,it=EX.A[k],a=EX.ansA[k],n=EX.ansA.filter(x=>x!=null).length;
  v.innerHTML=`<div class="card"><div class="row" style="justify-content:space-between"><b>Parte A · ${k+1} de ${NA}</b><span class="sm mu">Respondidas ${n} · en blanco ${NA-n} · <span id="clk"></span></span></div>
   <div style="margin-top:8px"><span class="tag">M${it.mod} · ${esc(it.topic)}</span>${it.hard?`<span class="tag hd">versión exigente</span>`:""}</div><p class="q">${it.q}</p>
   <div class="opts">${it.opts.map((t,i)=>`<button class="opt${a===i?" sel":""}" data-free="1" data-i="${i}" aria-pressed="${a===i}"><span class="L">${L[i]}</span><span>${t}</span></button>`).join("")}</div>
   <div class="row" style="margin-top:10px"><button class="btn" id="a-prev"${k?"":" disabled"}>‹ Anterior</button><button class="btn" id="a-blank"${a==null?" disabled":""}>Dejar en blanco</button><button class="btn pri" id="a-next">${k<NA-1?"Siguiente ›":"Ir a las Partes B y C ›"}</button></div>
   <div class="grid" aria-label="Preguntas">${EX.A.map((_,i)=>`<button class="cell${EX.ansA[i]!=null?" ans":""}${i===k?" cur":""}" data-j="${i}" aria-label="Pregunta ${i+1}${EX.ansA[i]!=null?", respondida":""}">${i+1}</button>`).join("")}</div>
   <div class="row"><button class="btn" id="a-toB">Pasar a las Partes B y C</button><button class="btn" id="a-quit">Abandonar simulacro</button></div></div>`;
  clock($("clk"));
  v.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;EX.ansA[k]=EX.ansA[k]===i?null:i;keep();renderA()});
  const go=j=>{EX.cur=j;keep();renderA()};
  $("a-prev").onclick=()=>go(k-1);$("a-blank").onclick=()=>{EX.ansA[k]=null;keep();renderA()};
  $("a-next").onclick=()=>k<NA-1?go(k+1):toB();$("a-toB").onclick=toB;
  v.querySelectorAll(".cell").forEach(b=>b.onclick=()=>go(+b.dataset.j));
  $("a-quit").onclick=()=>{if(confirm("¿Abandonar el simulacro? No se guarda el resultado.")){EX=null;LS.del("exam");renderExam()}}}
function toB(){EX.stage="B";keep();renderExam();window.scrollTo(0,0)}
function renderB(){const v=$("v-exam"),ex=EX.B;
  v.innerHTML=`<div class="row" style="margin-bottom:8px"><button class="btn" id="b-back">‹ Volver a la Parte A</button><span class="sm mu">Tiempo: <span id="clk"></span></span></div>
   <div class="card"><h3>Parte B · ${esc(ex.t)} <span class="mu sm">(${PB} puntos)</span></h3><div class="datos">${ex.intro}</div>
   ${ex.parts.map((p,j)=>{const a=EX.ansB[j];return`<div class="part"><p style="margin:0 0 8px">${p.q}</p>${p.type==="num"?`<div class="num"><input data-j="${j}" inputmode="decimal" autocomplete="off" aria-label="Respuesta ${esc(p.q.slice(0,2))}" value="${a!=null?esc(a):""}"><span class="mu">${esc(p.unit)}</span></div>`
     :`<div class="opts">${p.opts.map((t,i)=>`<button class="opt${a===i?" sel":""}" data-free="1" data-j="${j}" data-i="${i}" aria-pressed="${a===i}"><span class="L">${L[i]}</span><span>${t}</span></button>`).join("")}</div>`}</div>`}).join("")}</div>
   <div class="card"><h3>Parte C · Desarrollo <span class="mu sm">(${PC} puntos)</span></h3><p class="q">${EX.C.q}</p><textarea id="c-tx" rows="9" aria-label="Respuesta de desarrollo" placeholder="Idea central, mecanismo, evidencia o ejemplo, conclusión.">${esc(EX.txtC||"")}</textarea></div>
   <div class="card"><button class="btn pri" id="b-done">Entregar examen</button> <span class="sm mu">Después autoevaluás el desarrollo con sus puntos clave.</span></div>`;
  clock($("clk"));
  v.querySelectorAll("input[data-j]").forEach(inp=>inp.oninput=()=>{EX.ansB[+inp.dataset.j]=inp.value;keep()});
  v.querySelectorAll(".opt[data-j]").forEach(b=>b.onclick=()=>{const j=+b.dataset.j,i=+b.dataset.i;EX.ansB[j]=EX.ansB[j]===i?null:i;keep();
    v.querySelectorAll(`.opt[data-j="${j}"]`).forEach(x=>{const s=+x.dataset.i===EX.ansB[j];x.classList.toggle("sel",s);x.setAttribute("aria-pressed",String(s))})});
  $("c-tx").oninput=()=>{EX.txtC=$("c-tx").value;keep()};
  $("b-back").onclick=()=>{EX.stage="A";keep();renderExam()};
  $("b-done").onclick=()=>{const blanks=EX.ansA.filter(x=>x==null).length;if(!confirm(`¿Entregar? Parte A: ${NA-blanks} respondidas, ${blanks} en blanco.`))return;EX.stage="S";EX.min=Math.round((Date.now()-EX.t0)/60000);keep();renderExam();window.scrollTo(0,0)}}
function renderSelf(){const v=$("v-exam");
  v.innerHTML=`<div class="card"><h2>Parte C · autoevaluación</h2><p class="q">${EX.C.q}</p><div class="datos" style="white-space:pre-wrap">${EX.txtC?esc(EX.txtC):"<i>(sin respuesta)</i>"}</div>
   <p class="sm" style="margin:12px 0 6px"><b>Marcá los puntos que tu respuesta cubre</b>, siendo exigente: cuenta si está explicado, no si está nombrado. Cada punto vale ${nf(PC/EX.C.pts.length,1)}.</p>${checklist(EX.C.pts,EX.chkC)}
   <div class="row" style="margin-top:10px"><button class="btn pri" id="s-done">Ver resultado</button></div></div>`;
  v.querySelectorAll(".chk input").forEach(x=>x.onchange=()=>{EX.chkC[+x.dataset.p]=x.checked;keep()});
  $("s-done").onclick=()=>{if(!EX.txtC)EX.chkC=EX.chkC.map(()=>false);grade();EX.stage="done";keep();renderExam();window.scrollTo(0,0)}}
function grade(){let c=0,w=0;EX.A.forEach((it,i)=>{const a=EX.ansA[i];if(a==null)return;if(a===it.key)c++;else w++});
  const each=PB/EX.B.parts.length,bp=EX.B.parts.map((p,j)=>{const a=EX.ansB[j];const ok=p.type==="num"?a!=null&&a!==""&&numOk(parseNum(a,p.v),p):a===p.key;return ok?each:0});
  const nC=EX.chkC.filter(Boolean).length,A=c*PA,B=+bp.reduce((s,x)=>s+x,0).toFixed(2),C=+(PC*nC/EX.C.pts.length).toFixed(2),T=+(A+B+C).toFixed(2),pass=T>=PASS;
  EX.res={c,w,bl:NA-c-w,A,B,C,T,pass,bp,min:EX.min||Math.round((Date.now()-EX.t0)/60000)};
  EX.A.forEach((it,i)=>{const a=EX.ansA[i];if(a==null)return;recordQ(it,a===it.key,it.opts[a],null,"exam",{xp:0})});
  EX.B.parts.forEach((p,j)=>{const a=EX.ansB[j];if(a==null||a==="")return;const qk="pb:"+EX.B.mod+String.fromCharCode(97+j);save({cid:"q:"+qk,kind:"q",qk,src:"exam",mod:EX.B.mod,topic:EX.B.topic,title:p.q.slice(0,140),correct:bp[j]>0,answer:p.type==="num"?String(a):p.opts[a],xp:0})});
  if(EX.txtC)recordEssay(EX.C,nC/EX.C.pts.length,EX.txtC,"exam",{xp:0});
  const xp=Math.max(10,Math.round(T/2));
  save({cid:"exam:"+EX.mode,kind:"exam",mode:EX.mode,title:modeName(EX.mode),a:A,b:B,c:C,total:T,pass,right:c,wrong:w,blank:NA-c-w,min:EX.res.min,xp});
  toast(`Simulacro: ${nf(T,1)} puntos (+${xp} XP)`)}
function renderResult(){const v=$("v-exam"),r=EX.res,ex=EX.B;
  v.innerHTML=`<div class="card"><div class="eyebrow">${modeName(EX.mode)} · ${r.min} min</div><div class="score ${r.pass?"pass":"fail"}">${nf(r.T,1)} / 100</div><p><b>${r.pass?"Aprobado":"Desaprobado: menos de "+PASS}</b></p>
   <table><tr><td>Parte A</td><td>${r.c} bien · ${r.w} mal · ${r.bl} en blanco</td><td><b>${nf(r.A,0)}</b> / ${NA*PA}</td></tr><tr><td>Parte B · ejercicio</td><td></td><td><b>${nf(r.B,1)}</b> / ${PB}</td></tr><tr><td>Parte C · desarrollo</td><td>autoevaluada</td><td><b>${nf(r.C,1)}</b> / ${PC}</td></tr></table>
   <div class="row" style="margin-top:10px"><button class="btn pri" id="r-new">Nuevo simulacro</button></div></div>
   <div class="card"><h3>Parte A: revisión</h3><div class="grid">${EX.A.map((it,i)=>{const a=EX.ansA[i];return`<button class="cell ${a==null?"blank":a===it.key?"good":"wrong"}" data-j="${i}" aria-label="Pregunta ${i+1}: ${a==null?"en blanco":a===it.key?"bien":"mal"}">${i+1}</button>`}).join("")}</div><div id="r-one"></div></div>
   <div class="card"><h3>Parte B: ${esc(ex.t)}</h3><div class="datos">${ex.intro}</div>${ex.parts.map((p,j)=>{const a=EX.ansB[j],ok=r.bp[j]>0;
     return`<div class="part"><p style="margin:0">${p.q}</p><p class="sm" style="margin:4px 0"><span class="${ok?"pass":"fail"}">${ok?"✓":"✗"}</span> Tu respuesta: ${a==null||a===""?"—":p.type==="num"?esc(a):esc(p.opts[a])} · Correcta: <b>${p.type==="num"?fmtNum(p):esc(p.opts[p.key])}</b></p><div class="fb ${ok?"ok":"no"}">${p.exp}</div></div>`}).join("")}</div>
   <div class="card"><h3>Parte C: puntos clave</h3><p class="q">${EX.C.q}</p><ul class="sm">${EX.C.pts.map((p,i)=>`<li>${EX.chkC[i]?"✓":"✗"} ${p}</li>`).join("")}</ul></div>`;
  const one=j=>{const it=EX.A[j],a=EX.ansA[j];$("r-one").innerHTML=`<div class="part"><div class="xs mu">Pregunta ${j+1}</div><p class="q">${it.q}</p><div class="opts">${it.opts.map((t,i)=>`<div class="opt ${i===it.key?"good":i===a?"wrong":""}"><span class="L">${L[i]}</span><span>${t}</span></div>`).join("")}</div><div class="fb ${a===it.key?"ok":"no"}">${a==null?"En blanco. ":""}${it.exp}${notaHtml(it)}</div></div>`};
  v.querySelectorAll("#v-exam .grid .cell").forEach(b=>b.onclick=()=>{one(+b.dataset.j);$("r-one").scrollIntoView({block:"nearest",behavior:"smooth"})});
  const first=EX.A.findIndex((it,i)=>EX.ansA[i]!==it.key);one(first<0?0:first);
  $("r-new").onclick=()=>{EX=null;LS.del("exam");renderExam()}}

/* ───────── Progreso ───────── */
function renderProg(){const v=$("v-prog"),as=answers(),ok=as.filter(r=>r.correct).length,rd=readSet(),byM=accBy(r=>r.mod),byT=accBy(r=>r.topic),byC=accBy(r=>r.conf),ex=log.filter(r=>r.kind==="exam").sort((a,b)=>a.at-b.at),es=as.filter(r=>r.essay);
  const bar=(lab,a)=>`<div class="bar"><span>${lab}</span><span class="meter"><i style="width:${a&&a.n?a.c/a.n*100:0}%"></i></span><span>${a&&a.n?Math.round(a.c/a.n*100)+"%":"—"}</span></div>`;
  const weak=Object.entries(byT).filter(([,a])=>a.n>=3).sort((x,y)=>x[1].c/x[1].n-y[1].c/y[1].n).slice(0,6);
  v.innerHTML=`<div class="card"><h2>Resumen</h2><table><tr><td>Preguntas respondidas</td><td><b>${as.length}</b></td></tr><tr><td>Acierto general</td><td><b>${as.length?Math.round(ok/as.length*100)+"%":"—"}</b></td></tr><tr><td>Lecciones leídas</td><td><b>${rd.size}/${TFI_LESSONS.length}</b></td></tr><tr><td>Desarrollos</td><td><b>${es.length}</b>${es.length?` · cobertura media ${Math.round(es.reduce((s,r)=>s+(r.score||0),0)/es.length*100)}%`:""}</td></tr><tr><td>Simulacros</td><td><b>${ex.length}</b>${ex.length?` · último ${nf(ex[ex.length-1].total,1)} · mejor ${nf(Math.max(...ex.map(e=>e.total)),1)}`:""}</td></tr></table></div>
   <div class="card"><h2>Acierto por módulo</h2>${TFI_MODS.map(m=>bar(`${m.n}. ${esc(m.t)} <span class="xs mu">(${(byM[m.n]||{n:0}).n})</span>`,byM[m.n])).join("")}</div>
   <div class="card"><h2>Temas más flojos</h2>${weak.length?weak.map(([t,a])=>bar(`${esc(t)} <span class="xs mu">(${a.n})</span>`,a)).join(""):`<p class="sm mu">Aparecen cuando respondas al menos 3 preguntas de un tema.</p>`}</div>
   <div class="card"><h2>Calibración</h2><p class="sm mu">Cuánto acertás según la confianza que marcaste antes de responder. Si «Seguro» acierta poco, estás confundiendo familiaridad con dominio.</p>
    ${bar("Seguro",byC.seguro)}${bar("Dudo",byC.dudo)}${bar("Adivino",byC.adivino)}</div>
   ${ex.length?`<div class="card"><h2>Simulacros</h2><table><tr><th>Fecha</th><th>Tipo</th><th>A</th><th>B</th><th>C</th><th>Total</th></tr>${ex.slice().reverse().map(h=>`<tr><td>${new Date(h.at).toLocaleDateString("es-AR")}</td><td>${modeName(h.mode)}</td><td>${nf(h.a,0)}</td><td>${nf(h.b,1)}</td><td>${nf(h.c,1)}</td><td class="${h.pass?"pass":"fail"}">${nf(h.total,1)}</td></tr>`).join("")}</table></div>`:""}`}

/* ───────── pestañas y arranque ───────── */
const TABS=["learn","play","exam","prog"];let tab=LS.get("tab","learn");
function setTab(t){if(!TABS.includes(t))t="learn";tab=t;TABS.forEach(x=>{$("v-"+x).hidden=x!==t;$("t-"+x).setAttribute("aria-selected",String(x===t))});LS.set("tab",t);
  if(t==="learn")renderLearn();else if(t==="play")showPractice();else if(t==="exam")renderExam();else renderProg()}
TABS.forEach(t=>$("t-"+t).onclick=()=>setTab(t));
document.querySelector("nav.tabs").addEventListener("keydown",e=>{if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft")return;const i=TABS.indexOf(tab),j=(i+(e.key==="ArrowRight"?1:3))%4;setTab(TABS[j]);$("t-"+TABS[j]).focus()});
document.addEventListener("keydown",e=>{if(tab!=="play"||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;const i="1234".indexOf(e.key)>=0?"1234".indexOf(e.key):"abcd".indexOf(e.key.toLowerCase());
  if(i<0||e.metaKey||e.ctrlKey||e.altKey)return;const b=document.querySelectorAll("#play-card .opt")[i];if(b&&!b.disabled)b.click()});
initPractice();renderStats();setTab(tab);
(async()=>{const use=window.claude&&window.claude.use;const db=use?await window.claude.use("db").catch(()=>null):null;
  if(!db){setSync("En esta vista el progreso no se guarda: se pierde al cerrar la página.",true);return}
  col=db.collection("game");const timer=setTimeout(()=>setSync("Todavía no se pudo leer el progreso guardado.",true),10000);
  col.onSnapshot(snap=>{clearTimeout(timer);setSync("El progreso se guarda en tu cuenta.");
    const remote=((snap&&snap.docs)||[]).map(d=>typeof d.data==="function"?d.data():d).filter(r=>r&&r.cid&&typeof r.at==="number"),keys=new Set(remote.map(r=>r.cid+"|"+r.at));
    log=[...remote,...log.filter(r=>!keys.has(r.cid+"|"+r.at))];renderStats();if(tab==="prog")renderProg();if(tab==="learn"&&!lview)renderLearn();if(tab==="exam"&&!EX)renderExam()},
   ()=>{clearTimeout(timer);setSync("No se pudo conectar al guardado del progreso.",true)})})();
/* Pantalla táctil: el primer toque marca la opción y el segundo la confirma (no aplica al simulacro, donde la respuesta se puede cambiar). */
(function(){if(!(window.matchMedia&&matchMedia("(pointer:coarse)").matches))return;let armed=null;
 document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".opt");if(!b||b.disabled||b.hasAttribute("data-free")||b.tagName!=="BUTTON")return;
  if(armed===b){b.classList.remove("arm");armed=null;return}
  e.stopPropagation();e.preventDefault();if(armed)armed.classList.remove("arm");armed=b;b.classList.add("arm")},true)})();
return{get log(){return log},save,setTab,buildExam,parseNum,numOk,get EX(){return EX},set EX(x){EX=x}};
})();
