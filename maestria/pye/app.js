/* PyE · app: lecciones, práctica adaptativa con repaso espaciado, simulacro y progreso.
   Guarda registros inmutables en la colección "game": {cid, kind, ..., xp, at}. */
const PYE=(()=>{
const {G,PB,nf,pc,sh}=PYE_G;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const MOD=Object.fromEntries(PYE_MODS.map(m=>[m.n,m])),BANK=Object.fromEntries(PYE_BANK.map(b=>[b.id,b])),LES=Object.fromEntries(PYE_LESSONS.map(l=>[l.id,l]));
const LS={get(k,d){try{const v=localStorage.getItem("pye-ui:"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("pye-ui:"+k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem("pye-ui:"+k)}catch(e){}}};
const GOAL=150,L="ABCDE",NA=30,PTA=2,PTB=20,PASS=60;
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

/* ───────── repaso espaciado y dominio ─────────
   Cada pregunta del banco ("b:id") y cada tipo de cálculo ("g:id") está en una caja. Acertar cuando ya tocaba repasar
   la sube de caja y espacia el próximo repaso (1, 3, 7, 16, 35, 75, 150 días); errar la vuelve a 0 y queda para repasar ya.
   Acertar antes de tiempo no suma (no premia el «estudio de último momento»); acertar marcando «Adivino» no la sube.
   Si pasa mucho tiempo sin repasar, la caja efectiva baja (olvido): así el dominio refleja lo que recordás hoy. */
const DAY=864e5,IV=[0,1,3,7,16,35,75,150];
const ITEMS=[...PYE_BANK.map(b=>({qk:"b:"+b.id,mod:b.mod,t:b.t})),...PYE_G.list().map(g=>({qk:"g:"+g.id,mod:g.mod,t:g.topic}))];
function srsState(){const st={};answers().slice().sort((a,b)=>a.at-b.at).forEach(r=>{if(!r.qk)return;const s=st[r.qk]||(st[r.qk]={box:0,due:0,n:0,last:0});s.n++;s.last=r.at;
  if(!r.correct){s.box=0;s.due=r.at}
  else if(r.conf==="adivino"){if(r.at>=s.due)s.due=r.at+DAY}
  else if(r.at>=s.due){s.box=Math.min(s.box+1,IV.length-1);s.due=r.at+IV[s.box]*DAY*(r.conf==="dudo"?.6:1)}});return st}
function effBox(s,now){if(!s||!s.box)return 0;const over=(now-s.due)/(IV[s.box]*DAY);return over>0?Math.max(0,s.box-Math.floor(Math.log2(1+over))):s.box}
const LVL=["Sin empezar","Iniciado","En práctica","Sólido","Dominado"];
function mastery(items,st,now){let seen=0,sum=0,due=0;items.forEach(q=>{const s=st[q.qk];if(!s)return;seen++;sum+=Math.min(effBox(s,now),5)/5;if(now>=s.due)due++});
  const n=items.length||1,cov=seen/n,ret=sum/n;
  const lv=!seen?0:cov>=.95&&ret>=.7?4:cov>=.85&&ret>=.4?3:cov>=.5&&ret>=.15?2:1;return{lv,cov,ret,due,seen,n:items.length}}
const modItems=m=>ITEMS.filter(q=>q.mod===m);
const modLevels=(st,now)=>Object.fromEntries(PYE_MODS.map(m=>[m.n,mastery(modItems(m.n),st,now).lv]));
const dueCount=(st,now,mod)=>ITEMS.filter(q=>(!mod||q.mod===mod)&&st[q.qk]&&now>=st[q.qk].due).length;
const lvBadge=lv=>`<span class="lv lv${lv}" title="Nivel de dominio"><span class="dots" aria-hidden="true">${[1,2,3,4].map(i=>`<i class="${i<=lv?"on":""}"></i>`).join("")}</span>${LVL[lv]}</span>`;

/* ───────── ítems ───────── */
const LETTERREF=/(^|\s)[A-D](\s|,|$)|anteriores/;
function fromBank(b,shuffle=true){let idx=b.o.map((_,i)=>i);if(shuffle&&!b.o.some(o=>LETTERREF.test(o)))idx=sh(idx);
  return{qk:"b:"+b.id,src:"bank",id:b.id,mod:b.mod,topic:b.t,q:esc(b.q),opts:idx.map(i=>b.o[i]),key:idx.indexOf(b.k),cat:b.cat!=null?b.o[b.cat]:null,exp:b.e,nota:b.nota||"",ex:b.ex||0}}
const HARDP=.3;
function fromGen(id,i,o){if(o===undefined)o={lv:PYE_G.hasHard(id)&&Math.random()<HARDP?2:1};const arr=PYE_G.make(id,o),k=i!=null?i:Math.floor(Math.random()*arr.length),x=arr[k];
  return Object.assign({qk:"g:"+id,src:"gen",id,calc:true,ex:0},x)}
function genGroup(id,o){return PYE_G.make(id,o).map(x=>Object.assign({qk:"g:"+id,src:"gen",id,calc:true,ex:0},x))}
function parseNum(s,v){s=String(s).trim().replace(/[\s$%]/g,"").replace(/−/g,"-");if(!s)return NaN;
  const hasD=s.includes("."),hasC=s.includes(",");
  if(hasD&&hasC){s=s.lastIndexOf(",")>s.lastIndexOf(".")?s.replace(/\./g,"").replace(",","."):s.replace(/,/g,"")}
  else if(hasC)s=s.replace(/\./g,"").replace(",",".");
  else if(hasD&&/^-?\d{1,3}(\.\d{3})+$/.test(s)&&Math.abs(v)>=1000)s=s.replace(/\./g,"");
  return parseFloat(s)}
const numOk=(x,n)=>isFinite(x)&&[n.v,...(n.alt||[])].some(v=>Math.abs(x-v)<=n.tol);
const fmtNum=n=>n.unit==="%"?nf(n.v,2)+"%":n.unit==="$"?(n.v<0?"−$":"$")+nf(Math.abs(n.v),2):n.unit==="pp"?nf(n.v,2)+" pp":nf(n.v,Math.abs(n.v)>=1000?0:2)+(n.unit?" "+n.unit:"");

/* Pregunta con corrección inmediata (lecciones y práctica). done(ok, respuesta, confianza) */
function renderQ(el,it,o){
  const tags=`<span class="tag">M${it.mod} · ${esc(it.topic)}</span>${it.calc?`<span class="tag">números nuevos</span>`:""}${it.hard?`<span class="tag hd">versión exigente</span>`:""}`;
  const useNum=o.numMode&&it.num;el.__it=it;
  el.innerHTML=`${o.head||""}<div>${tags}</div><p class="q">${it.q}</p>
   <div class="conf" role="group" aria-label="Confianza antes de responder"><span class="mu">Antes de responder:</span><button class="chip" data-c="seguro" aria-pressed="false">Seguro</button><button class="chip" data-c="dudo" aria-pressed="false">Dudo</button><button class="chip" data-c="adivino" aria-pressed="false">Adivino</button></div>
   ${useNum?`${it.numq?`<p class="sm" style="margin:0 0 6px">Escribí <b>${esc(it.numq)}</b>.</p>`:""}<div class="num"><input id="numin" inputmode="decimal" autocomplete="off" aria-label="Tu respuesta${it.num.unit?" en "+esc(it.num.unit):""}" placeholder="${it.num.unit==="%"?"ej. 12,34":"tu número"}"><span class="mu">${esc(it.num.unit||"")}</span><button class="btn pri" id="numgo">Comprobar</button></div>`
    :`<div class="opts">${it.opts.map((t,i)=>`<button class="opt" data-i="${i}"><span class="L">${L[i]}</span><span>${t}</span></button>`).join("")}</div>`}
   <div class="fbbox"></div>`;
  let conf=null,doneF=false;
  el.querySelectorAll(".conf .chip").forEach(b=>b.onclick=()=>{if(doneF)return;conf=b.dataset.c;el.querySelectorAll(".conf .chip").forEach(x=>x.setAttribute("aria-pressed",String(x===b)))});
  function finish(ok,ans,shown){doneF=true;el.querySelectorAll(".conf .chip").forEach(b=>b.disabled=true);
    const fb=document.createElement("div");fb.className="fb "+(ok?"ok":"no");
    fb.innerHTML=`<b>${ok?"Bien.":"No."}</b> ${ok?"":`Correcta: <b>${shown}</b>. `}${it.exp}`+(it.cat?`<div class="nota"><b>Ojo con la clave oficial:</b> marcó «${it.cat}». ${it.nota}</div>`:it.nota?`<div class="nota">${it.nota}</div>`:"");
    el.querySelector(".fbbox").appendChild(fb);o.done(ok,ans,conf)}
  if(useNum){const inp=el.querySelector("#numin"),go=()=>{const x=parseNum(inp.value,it.num.v);if(!isFinite(x)){inp.focus();return}inp.disabled=true;el.querySelector("#numgo").disabled=true;finish(numOk(x,it.num),inp.value,fmtNum(it.num))};
    el.querySelector("#numgo").onclick=go;inp.onkeydown=e=>{if(e.key==="Enter")go()};}
  else el.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(doneF)return;const i=+b.dataset.i,ok=i===it.key;
    el.querySelectorAll(".opt").forEach(x=>{x.disabled=true;x.classList.remove("arm");if(+x.dataset.i===it.key)x.classList.add("good")});if(!ok)b.classList.add("wrong");
    finish(ok,it.opts[i],L[it.key]+") "+it.opts[it.key])});
}
function recordQ(it,ok,ans,conf,src,extra){const xp=ok?(it.calc?15:10):2,quiet=src==="exam",b4=quiet?null:modLevels(srsState(),Date.now())[it.mod];
  const r=save(Object.assign({cid:"q:"+it.qk,kind:"q",qk:it.qk,src,mod:it.mod,topic:it.topic,title:String(it.q).replace(/<[^>]+>/g,"").slice(0,140),correct:ok,answer:String(ans).replace(/<[^>]+>/g,"").slice(0,120),conf:conf||null,ex:it.ex||0,xp},extra||{}));
  if(!quiet&&MOD[it.mod]){const now=modLevels(srsState(),Date.now())[it.mod];
    if(now>b4&&now>=2){const cid="lvl:"+it.mod+":"+now,first=!log.some(x=>x.cid===cid),bonus=first?[0,0,20,40,80][now]:0;
      save({cid,kind:"lvl",mod:it.mod,lv:now,title:`Módulo ${it.mod}: ${LVL[now]}`,xp:bonus});
      toast(`Módulo ${it.mod} sube a «${LVL[now]}»${bonus?` · +${bonus} XP`:""}`)}}
  return r.xp}

/* ───────── Aprender ───────── */
let lview=null;
function renderLearn(){const v=$("v-learn");if(lview)return renderLesson(lview);
  const rd=readSet(),acc=accBy(r=>r.les||null),next=PYE_LESSONS.find(l=>!rd.has(l.id)),st=srsState(),now=Date.now(),nd=dueCount(st,now);
  v.innerHTML=`<div class="card"><h2>Cómo usar la app</h2><p class="sm mu">Seguí las lecciones en orden: cada una termina con preguntas y cálculos con números nuevos en cada intento. Lo que respondés vuelve en «Repaso de hoy» cada vez más espaciado: al día siguiente, a los 3 días, a la semana… Si lo errás, vuelve enseguida. «Simulacro» arma un examen de 30 preguntas + 2 ejercicios de desarrollo.</p>
   ${nd?`<button class="btn pri" id="go-rev">Repaso de hoy: ${nd} ${nd===1?"pregunta":"preguntas"}</button> `:""}${next?`<button class="btn${nd?"":" pri"}" data-l="${next.id}">Seguí por acá: ${esc(next.t)}</button>`:`<p><b>Leíste todas las lecciones.</b> Ahora: repaso diario y simulacros.</p>`}</div>`+
   PYE_MODS.map(m=>{const ls=PYE_LESSONS.filter(l=>l.mod===m.n),dn=ls.filter(l=>rd.has(l.id)).length,ms=mastery(modItems(m.n),st,now);
    return`<div class="card"><div class="row" style="justify-content:space-between"><h2>Módulo ${m.n} · ${esc(m.t)}</h2><span class="xs mu">${dn}/${ls.length} leídas</span></div>
     <div class="row" style="margin:2px 0 6px">${lvBadge(ms.lv)}<span class="meter" style="flex:1;max-width:160px;margin:0"><i style="width:${Math.round(ms.ret*100)}%"></i></span>${ms.due?`<span class="xs mu">${ms.due} para repasar</span>`:""}</div>
     <p class="sm mu" style="margin:0 0 4px">${esc(m.c)}</p>
     ${ls.map(l=>{const a=acc[l.id];return`<button class="les" data-l="${l.id}"><span>${esc(l.t)}</span><span class="st${rd.has(l.id)?" done":""}">${rd.has(l.id)?"✓ leída":"sin leer"}${a?` · ${a.c}/${a.n}`:""}</span></button>`}).join("")}</div>`}).join("");
  v.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{lview=b.dataset.l;renderLesson(lview);window.scrollTo(0,0)});
  if($("go-rev"))$("go-rev").onclick=()=>{setPk("rev");$("f-mod").value="0";LS.set("pm","0");setTab("play");window.scrollTo(0,0)}}
function lessonItems(l){return sh([...l.qs.map(id=>fromBank(BANK[id])),...sh(l.gens).slice(0,3).map(g=>fromGen(g))])}
function renderLesson(id){const l=LES[id],v=$("v-learn"),m=MOD[l.mod],ix=PYE_LESSONS.indexOf(l),nx=PYE_LESSONS[ix+1];
  v.innerHTML=`<div class="row" style="margin-bottom:8px"><button class="btn" id="l-back">‹ Módulos</button></div>
   <article class="card lesson"><div class="eyebrow">Módulo ${m.n} · ${esc(m.t)}</div><h2>${esc(l.t)}</h2>${l.b}
   <div class="row" style="margin-top:12px"><button class="btn pri" id="l-go">Practicar esta lección (${l.qs.length+Math.min(3,l.gens.length)})</button>${nx?`<button class="btn" id="l-next">Siguiente lección ›</button>`:""}</div></article><div id="l-quiz"></div>`;
  $("l-back").onclick=()=>{lview=null;renderLearn()};if(nx)$("l-next").onclick=()=>{lview=nx.id;renderLesson(nx.id);window.scrollTo(0,0)};
  $("l-go").onclick=()=>{const items=lessonItems(l);let k=0,ok=0;const box=$("l-quiz");$("l-go").disabled=true;
    const step=()=>{if(k>=items.length){const first=!readSet().has(l.id);save({cid:"lesson:"+l.id,kind:"lesson",les:l.id,mod:l.mod,title:l.t,score:ok+"/"+items.length,xp:first?20:5});
        box.innerHTML=`<div class="card"><h3>Lección completa: ${ok}/${items.length}</h3><p class="sm mu">${ok===items.length?"Impecable.":ok>=items.length*.6?"Bien. Lo que erraste vuelve en «Repasar errores».":"Releé la lección y volvé a intentarlo: estas preguntas cambian números en cada intento."}</p><div class="row">${nx?`<button class="btn pri" id="q-next">Siguiente lección ›</button>`:""}<button class="btn" id="q-again">Repetir</button></div></div>`;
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
  const bank=PYE_BANK.filter(b=>okMod(b.mod)),gens=PYE_G.list().filter(g=>okMod(g.mod));
  if(pk==="teo")bank.forEach(b=>out.push({k:"b:"+b.id,t:b.t,mk:()=>fromBank(b)}));
  else if(pk==="hard")gens.filter(g=>PYE_G.hasHard(g.id)).forEach(g=>out.push({k:"g:"+g.id,t:g.topic,mk:()=>fromGen(g.id,null,{lv:2})}));
  else if(pk==="calc")gens.forEach(g=>out.push({k:"g:"+g.id,t:g.topic,mk:()=>fromGen(g.id)}));
  else{bank.forEach(b=>out.push({k:"b:"+b.id,t:b.t,mk:()=>fromBank(b)}));gens.forEach(g=>out.push({k:"g:"+g.id,t:g.topic,w:2.2,mk:()=>fromGen(g.id)}))}
  if(pk==="err"||pk==="rev"){const all=[];bank.forEach(b=>all.push({k:"b:"+b.id,t:b.t,mk:()=>fromBank(b)}));gens.forEach(g=>all.push({k:"g:"+g.id,t:g.topic,mk:()=>fromGen(g.id)}));
    if(pk==="err")return all.filter(c=>last[c.k]&&!last[c.k].correct);
    const st=srsState(),now=Date.now();return all.filter(c=>st[c.k]&&now>=st[c.k].due)}
  return out}
function pickPractice(){const cs=candidates();if(!cs.length)return null;const acc=accBy(r=>r.topic),last=lastByKey(),st=srsState(),now=Date.now();
  let pool=cs.filter(c=>!recent.includes(c.k));if(!pool.length)pool=cs;
  /* En «Repaso de hoy» van primero las más atrasadas. En el resto, lo que toca repasar pesa más y lo bien aprendido que todavía no vence, mucho menos. */
  if(pk==="rev")return pool.slice().sort((a,b)=>{const f=c=>{const s=st[c.k];return s.box?(now-s.due)/(IV[s.box]*DAY):99};return f(b)-f(a)})[0];
  const w=pool.map(c=>{const a=acc[c.t]||{n:0,c:0},p=(a.c+1)/(a.n+2),s=st[c.k];let x=(c.w||1)*(.5+2*(1-p)+(last[c.k]?0:.8)+(last[c.k]&&!last[c.k].correct?1.5:0));
    if(s)x=now>=s.due?x+1.5:x*(s.box>=3?.15:s.box>=1?.4:1);return x});
  let r=Math.random()*w.reduce((s,x)=>s+x,0);for(let i=0;i<pool.length;i++){r-=w[i];if(r<=0)return pool[i]}return pool[pool.length-1]}
function nextDue(){const st=srsState(),now=Date.now(),mod=+$("f-mod").value,ds=ITEMS.filter(q=>(!mod||q.mod===mod)&&st[q.qk]&&st[q.qk].due>now).map(q=>st[q.qk].due);return ds.length?Math.min(...ds):null}
function showPractice(){const card=$("play-card"),c=pickPractice();
  if(!c){if(pk==="rev"){const nx=nextDue();card.innerHTML=`<p><b>Nada para repasar ahora${+$("f-mod").value?" en este módulo":""}.</b> ${nx?`Lo próximo vence el ${new Date(nx).toLocaleDateString("es-AR",{weekday:"long",day:"numeric",month:"numeric"})}.`:"Respondé preguntas en las lecciones o en «Mezcla» y van a volver acá cuando toque repasarlas."}</p><p class="sm mu">Repasar antes de tiempo no sube la pregunta de nivel: el espaciado es lo que fija la memoria.</p>`;return}
    card.innerHTML=pk==="err"?`<p><b>No tenés errores pendientes</b> en este filtro. Cada pregunta que erres vuelve acá hasta que la aciertes.</p>`:`<p>No hay preguntas con este filtro.</p>`;return}
  const it=c.mk();pcur=it;recent=[c.k,...recent.filter(x=>x!==c.k)].slice(0,12);
  renderQ(card,it,{numMode:$("f-num").checked,done:(ok,ans,conf)=>{const xp=recordQ(it,ok,ans,conf,"practice");
    const nb=document.createElement("div");nb.className="row";nb.style.marginTop="10px";nb.innerHTML=`<button class="btn pri" id="p-next">Siguiente ›</button><span class="sm mu">+${xp} XP</span>`;card.appendChild(nb);
    $("p-next").onclick=()=>{showPractice();card.scrollIntoView({block:"start",behavior:"smooth"})};$("p-next").focus({preventScroll:true})}})}
function initPractice(){const s=$("f-mod");s.innerHTML=`<option value="0">Todos los módulos</option>`+PYE_MODS.map(m=>`<option value="${m.n}">${m.n}. ${esc(m.t)}</option>`).join("");
  s.value=LS.get("pm","0");s.onchange=()=>{LS.set("pm",s.value);showPractice()};
  $("f-num").checked=LS.get("pn",false);$("f-num").onchange=()=>{LS.set("pn",$("f-num").checked);showPractice()};
  document.querySelectorAll("#v-play .chip[data-k]").forEach(b=>{b.setAttribute("aria-pressed",String(b.dataset.k===pk));b.onclick=()=>{setPk(b.dataset.k);showPractice()}})}
function setPk(k){pk=k;LS.set("pk",pk);recent=[];document.querySelectorAll("#v-play .chip[data-k]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.k===k)))}

/* ───────── Simulacro ───────── */
let EX=LS.get("exam",null),exTimer=0;
/* Formato supuesto: la cátedra no publicó un modelo del final (virtual, 60% de la nota). Parte A: 20 de teoría repartidas por módulo + 10 cálculos; Parte B: 2 de los 3 ejercicios integradores. */
function buildExam(mode){const hv=mode==="hard",per={1:2,2:3,3:3,4:2,5:3,6:1,7:3,8:3},teo=[];
  PYE_MODS.forEach(m=>teo.push(...sh(PYE_BANK.filter(b=>b.mod===m.n)).slice(0,per[m.n]).map(b=>fromBank(b))));
  const calc=sh(PYE_G.list()).slice(0,NA-teo.length).map(g=>fromGen(g.id,null,{lv:hv&&PYE_G.hasHard(g.id)?2:1}));
  const A=sh([...teo,...calc]).map((it,n)=>Object.assign(it,{n:n+1}));
  return{mode,t0:Date.now(),stage:"A",cur:0,A,ansA:A.map(()=>null),B:sh(PB).slice(0,2).map(f=>f({})),ansB:[[],[]]}}
const exLab=m=>m==="hard"?"Exigente":"Normal";
const keep=()=>LS.set("exam",EX);
function renderExam(){const v=$("v-exam");clearInterval(exTimer);
  if(!EX){const hist=log.filter(r=>r.kind==="exam").sort((a,b)=>b.at-a.at);
    v.innerHTML=`<div class="card"><h2>Simulacro de final</h2><p class="sm"><b>Formato supuesto.</b> La cátedra no publicó un modelo del final; solo se sabe que es <b>virtual</b> y pesa 60% de la nota (20% parcial, 20% participación y TPs), con nota final por curva. Este simulacro: <b>Parte A</b>, ${NA} preguntas de opción múltiple de ${PTA} puntos, <b>sin descuento por error</b> (${NA*PTA}); <b>Parte B</b>, 2 ejercicios integradores de ${PTB} puntos (${2*PTB}). Tomá ${PASS} como referencia de aprobado.</p>
     <p class="sm mu">Si conseguís un final anterior, pasámelo y armo el simulacro con ese formato y esas preguntas. Como el examen es virtual, practicá con Excel abierto: NORM.INV, NORM.DIST, T.INV, BINOM.DIST, PERCENTILE.INC.</p>
     <p class="sm mu">La <b>versión exigente</b> usa en los cálculos la variante con un detalle más (escalado √T del VaR, CVaR, Treynor vs. Sharpe, valor de la información, etc.).</p>
     <div class="opts"><button class="btn pri" id="e-mix">Simulacro (todo el programa)</button><button class="btn" id="e-hard">Simulacro, versión exigente</button></div></div>
     ${hist.length?`<div class="card"><h3>Simulacros anteriores</h3><table><tr><th>Fecha</th><th>Tipo</th><th>A</th><th>B</th><th>Total</th></tr>${hist.slice(0,10).map(h=>`<tr><td>${new Date(h.at).toLocaleDateString("es-AR")}</td><td>${exLab(h.mode)}</td><td>${nf(h.a,1)}</td><td>${nf(h.b,1)}</td><td class="${h.pass?"pass":"fail"}">${nf(h.total,1)}</td></tr>`).join("")}</table></div>`:""}`;
    $("e-mix").onclick=()=>{EX=buildExam("mix");keep();renderExam()};$("e-hard").onclick=()=>{EX=buildExam("hard");keep();renderExam()};return}
  if(EX.stage==="A")return renderA();if(EX.stage==="B")return renderB();return renderResult()}
function clock(el){const f=()=>{const s=Math.floor((Date.now()-EX.t0)/1000);el.textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};f();exTimer=setInterval(f,1000)}
function renderA(){const v=$("v-exam"),k=EX.cur,it=EX.A[k],a=EX.ansA[k],n=EX.ansA.filter(x=>x!=null).length;
  v.innerHTML=`<div class="card"><div class="row" style="justify-content:space-between"><b>Parte A · ${k+1} de ${NA}</b><span class="sm mu">Respondidas ${n} · en blanco ${NA-n} · <span id="clk"></span></span></div>
   <div style="margin-top:8px"><span class="tag">M${it.mod} · ${esc(it.topic)}</span>${it.hard?`<span class="tag hd">versión exigente</span>`:""}</div><p class="q">${it.q}</p>
   <div class="opts">${it.opts.map((t,i)=>`<button class="opt${a===i?" sel":""}" data-free="1" data-i="${i}" aria-pressed="${a===i}"><span class="L">${L[i]}</span><span>${t}</span></button>`).join("")}</div>
   <div class="row" style="margin-top:10px"><button class="btn" id="a-prev"${k?"":" disabled"}>‹ Anterior</button><button class="btn" id="a-blank"${a==null?" disabled":""}>Dejar en blanco</button><button class="btn pri" id="a-next">${k<NA-1?"Siguiente ›":"Ir a la Parte B ›"}</button></div>
   <div class="grid" aria-label="Preguntas">${EX.A.map((_,i)=>`<button class="cell${EX.ansA[i]!=null?" ans":""}${i===k?" cur":""}" data-j="${i}" aria-label="Pregunta ${i+1}${EX.ansA[i]!=null?", respondida":""}">${i+1}</button>`).join("")}</div>
   <div class="row"><button class="btn" id="a-toB">Pasar a la Parte B</button><button class="btn" id="a-quit">Abandonar simulacro</button></div></div>`;
  clock($("clk"));
  v.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;EX.ansA[k]=EX.ansA[k]===i?null:i;keep();renderA()});
  const go=j=>{EX.cur=j;keep();renderA()};
  $("a-prev").onclick=()=>go(k-1);$("a-blank").onclick=()=>{EX.ansA[k]=null;keep();renderA()};
  $("a-next").onclick=()=>k<NA-1?go(k+1):toB();$("a-toB").onclick=toB;
  v.querySelectorAll(".cell").forEach(b=>b.onclick=()=>go(+b.dataset.j));
  $("a-quit").onclick=()=>{if(confirm("¿Abandonar el simulacro? No se guarda el resultado.")){EX=null;LS.del("exam");renderExam()}}}
function toB(){EX.stage="B";keep();renderExam();window.scrollTo(0,0)}
function renderB(){const v=$("v-exam");
  v.innerHTML=`<div class="row" style="margin-bottom:8px"><button class="btn" id="b-back">‹ Volver a la Parte A</button><span class="sm mu">Tiempo: <span id="clk"></span></span></div>`+EX.B.map((ex,e)=>`<div class="card"><h3>${esc(ex.t)} <span class="mu sm">(${PTB} puntos)</span></h3><div class="datos">${ex.intro}</div>
   ${ex.parts.map((p,j)=>{const a=EX.ansB[e][j];return`<div class="part"><p style="margin:0 0 8px">${p.q}</p>${p.type==="num"?`<div class="num"><input data-e="${e}" data-j="${j}" inputmode="decimal" autocomplete="off" aria-label="Respuesta ${esc(p.q.slice(0,2))}" value="${a!=null?esc(a):""}"><span class="mu">${esc(p.unit)}</span></div>`
     :`<div class="opts">${p.opts.map((t,i)=>`<button class="opt${a===i?" sel":""}" data-free="1" data-e="${e}" data-j="${j}" data-i="${i}" aria-pressed="${a===i}"><span class="L">${L[i]}</span><span>${t}</span></button>`).join("")}</div>`}</div>`}).join("")}</div>`).join("")+
   `<div class="card"><button class="btn pri" id="b-done">Entregar examen</button> <span class="sm mu">Se corrige todo junto al entregar.</span></div>`;
  clock($("clk"));
  v.querySelectorAll("input[data-e]").forEach(inp=>inp.oninput=()=>{EX.ansB[+inp.dataset.e][+inp.dataset.j]=inp.value;keep()});
  v.querySelectorAll(".opt[data-e]").forEach(b=>b.onclick=()=>{const e=+b.dataset.e,j=+b.dataset.j,i=+b.dataset.i;EX.ansB[e][j]=EX.ansB[e][j]===i?null:i;keep();
    v.querySelectorAll(`.opt[data-e="${e}"][data-j="${j}"]`).forEach(x=>{const s=+x.dataset.i===EX.ansB[e][j];x.classList.toggle("sel",s);x.setAttribute("aria-pressed",String(s))})});
  $("b-back").onclick=()=>{EX.stage="A";keep();renderExam()};
  $("b-done").onclick=()=>{const blanks=EX.ansA.filter(x=>x==null).length;if(!confirm(`¿Entregar? Parte A: ${NA-blanks} respondidas, ${blanks} en blanco.`))return;grade();EX.stage="done";keep();renderExam();window.scrollTo(0,0)}}
function grade(){let c=0,w=0;EX.A.forEach((it,i)=>{const a=EX.ansA[i];if(a==null)return;if(a===it.key)c++;else w++});
  const bp=EX.B.map((ex,e)=>{const each=PTB/ex.parts.length;return ex.parts.map((p,j)=>{const a=EX.ansB[e][j];const ok=p.type==="num"?a!=null&&a!==""&&numOk(parseNum(a,p.v),p):a===p.key;return ok?each:0})});
  const A=+(PTA*c).toFixed(2),B1=+bp[0].reduce((s,x)=>s+x,0).toFixed(2),B2=+bp[1].reduce((s,x)=>s+x,0).toFixed(2),B=+(B1+B2).toFixed(2),T=+(A+B).toFixed(2),pass=T>=PASS;
  EX.res={c,w,bl:NA-c-w,A,B1,B2,B,T,pass,bp,min:Math.round((Date.now()-EX.t0)/60000)};
  EX.A.forEach((it,i)=>{const a=EX.ansA[i];if(a==null)return;recordQ(it,a===it.key,it.opts[a],null,"exam",{xp:0})});
  EX.B.forEach((ex,e)=>ex.parts.forEach((p,j)=>{const a=EX.ansB[e][j];if(a==null||a==="")return;const qk="pb:"+ex.mod+String.fromCharCode(97+j);save({cid:"q:"+qk,kind:"q",qk,src:"exam",mod:ex.mod,topic:ex.topic,title:p.q.slice(0,140),correct:bp[e][j]>0,answer:p.type==="num"?String(a):p.opts[a],xp:0})}));
  save({cid:"exam:"+EX.mode,kind:"exam",mode:EX.mode,title:EX.mode==="hard"?"Simulacro exigente":"Simulacro",a:A,b:B,b1:B1,b2:B2,total:T,pass,right:c,wrong:w,blank:NA-c-w,min:EX.res.min,xp:Math.max(10,Math.round(T/2))});
  toast(`Simulacro: ${nf(T,1)} puntos (+${Math.max(10,Math.round(T/2))} XP)`)}
function renderResult(){const v=$("v-exam"),r=EX.res;
  const why=r.pass?`Por encima de ${PASS}: aprobado según la referencia`:`Debajo de ${PASS}`;
  v.innerHTML=`<div class="card"><div class="eyebrow">Simulacro ${exLab(EX.mode).toLowerCase()} · formato supuesto · ${r.min} min</div><div class="score ${r.pass?"pass":"fail"}">${nf(r.T,1)} / 100</div><p><b>${why}</b></p>
   <table><tr><td>Parte A</td><td>${r.c} bien · ${r.w} mal · ${r.bl} en blanco</td><td><b>${nf(r.A,1)}</b> / ${NA*PTA}</td></tr><tr><td>Parte B · ${esc(EX.B[0].t.replace("Ejercicio · ",""))}</td><td></td><td><b>${nf(r.B1,1)}</b> / ${PTB}</td></tr><tr><td>Parte B · ${esc(EX.B[1].t.replace("Ejercicio · ",""))}</td><td></td><td><b>${nf(r.B2,1)}</b> / ${PTB}</td></tr></table>
   ${r.bl?`<p class="sm mu">Dejaste ${r.bl} en blanco: sin descuento por error, conviene responder todo.</p>`:""}
   <div class="row"><button class="btn pri" id="r-new">Nuevo simulacro</button></div></div>
   <div class="card"><h3>Parte A: revisión</h3><div class="grid">${EX.A.map((it,i)=>{const a=EX.ansA[i];return`<button class="cell ${a==null?"blank":a===it.key?"good":"wrong"}" data-j="${i}" aria-label="Pregunta ${i+1}: ${a==null?"en blanco":a===it.key?"bien":"mal"}">${i+1}</button>`}).join("")}</div><div id="r-one"></div></div>
   <div class="card"><h3>Parte B: revisión</h3>${EX.B.map((ex,e)=>`<h3 style="margin-top:10px">${esc(ex.t)}</h3><div class="datos">${ex.intro}</div>${ex.parts.map((p,j)=>{const a=EX.ansB[e][j],ok=r.bp[e][j]>0;
     return`<div class="part"><p style="margin:0">${p.q}</p><p class="sm" style="margin:4px 0"><span class="${ok?"pass":"fail"}">${ok?"✓":"✗"}</span> Tu respuesta: ${a==null||a===""?"—":p.type==="num"?esc(a):esc(p.opts[a])} · Correcta: <b>${p.type==="num"?fmtNum(p):esc(p.opts[p.key])}</b></p><div class="fb ${ok?"ok":"no"}">${p.exp}</div></div>`}).join("")}`).join("")}</div>`;
  const one=j=>{const it=EX.A[j],a=EX.ansA[j];$("r-one").innerHTML=`<div class="part"><div class="xs mu">Pregunta ${j+1}</div><p class="q">${it.q}</p><div class="opts">${it.opts.map((t,i)=>`<div class="opt ${i===it.key?"good":i===a?"wrong":""}"><span class="L">${L[i]}</span><span>${t}</span></div>`).join("")}</div><div class="fb ${a===it.key?"ok":"no"}">${a==null?"En blanco. ":""}${it.exp}${it.cat?`<div class="nota"><b>Clave oficial:</b> «${it.cat}». ${it.nota}</div>`:it.nota?`<div class="nota">${it.nota}</div>`:""}</div></div>`};
  v.querySelectorAll("#v-exam .grid .cell").forEach(b=>b.onclick=()=>{one(+b.dataset.j);$("r-one").scrollIntoView({block:"nearest",behavior:"smooth"})});
  const first=EX.A.findIndex((it,i)=>EX.ansA[i]!==it.key);one(first<0?0:first);
  $("r-new").onclick=()=>{EX=null;LS.del("exam");renderExam()}}

/* ───────── Progreso ───────── */
function renderProg(){const v=$("v-prog"),as=answers(),ok=as.filter(r=>r.correct).length,rd=readSet(),byM=accBy(r=>r.mod),byT=accBy(r=>r.topic),byC=accBy(r=>r.conf),ex=log.filter(r=>r.kind==="exam").sort((a,b)=>a.at-b.at);
  const bar=(lab,a)=>`<div class="bar"><span>${lab}</span><span class="meter"><i style="width:${a&&a.n?a.c/a.n*100:0}%"></i></span><span>${a&&a.n?Math.round(a.c/a.n*100)+"%":"—"}</span></div>`;
  const weak=Object.entries(byT).filter(([,a])=>a.n>=3).sort((x,y)=>x[1].c/x[1].n-y[1].c/y[1].n).slice(0,6);
  const st=srsState(),now=Date.now(),wk=ITEMS.filter(q=>st[q.qk]&&st[q.qk].due>now&&st[q.qk].due<=now+7*DAY).length,nd=dueCount(st,now);
  const dom=PYE_MODS.map(m=>{const its=modItems(m.n),ms=mastery(its,st,now),tops=[...new Set(its.map(q=>q.t))];
    return`<details class="dom"><summary><span>${m.n}. ${esc(m.t)}</span>${lvBadge(ms.lv)}<span class="meter"><i style="width:${Math.round(ms.ret*100)}%"></i></span></summary>
     <p class="xs mu" style="margin:4px 0">Vistas ${ms.seen}/${ms.n} · retención ${Math.round(ms.ret*100)}% · ${ms.due} para repasar hoy</p>
     ${tops.map(t=>{const mt=mastery(its.filter(q=>q.t===t),st,now);return`<div class="bar tl"><span>${esc(t)} <span class="xs mu">(${mt.seen}/${mt.n})</span></span><span class="meter"><i style="width:${Math.round(mt.ret*100)}%"></i></span><span class="xs">${LVL[mt.lv]}</span></div>`}).join("")}</details>`}).join("");
  v.innerHTML=`<div class="card"><h2>Dominio</h2><p class="sm mu">El nivel sube cuando respondés bien <b>después de dejar pasar tiempo</b>, no por repetir el mismo día. «Sólido»: viste casi todo y lo recordás a los 3 días o más. «Dominado»: lo recordás a una o dos semanas. Si dejás de repasar, baja solo.</p>
   <p class="sm">Para repasar hoy: <b>${nd}</b> · próximos 7 días: <b>${wk}</b></p>${dom}</div>
   <div class="card"><h2>Resumen</h2><table><tr><td>Preguntas respondidas</td><td><b>${as.length}</b></td></tr><tr><td>Acierto general</td><td><b>${as.length?Math.round(ok/as.length*100)+"%":"—"}</b></td></tr><tr><td>Lecciones leídas</td><td><b>${rd.size}/${PYE_LESSONS.length}</b></td></tr><tr><td>Simulacros</td><td><b>${ex.length}</b>${ex.length?` · último ${nf(ex[ex.length-1].total,1)} · mejor ${nf(Math.max(...ex.map(e=>e.total)),1)}`:""}</td></tr></table></div>
   <div class="card"><h2>Acierto por módulo</h2>${PYE_MODS.map(m=>bar(`${m.n}. ${esc(m.t)} <span class="xs mu">(${(byM[m.n]||{n:0}).n})</span>`,byM[m.n])).join("")}</div>
   <div class="card"><h2>Temas más flojos</h2>${weak.length?weak.map(([t,a])=>bar(`${esc(t)} <span class="xs mu">(${a.n})</span>`,a)).join(""):`<p class="sm mu">Aparecen cuando respondas al menos 3 preguntas de un tema.</p>`}</div>
   <div class="card"><h2>Calibración</h2><p class="sm mu">Cuánto acertás según la confianza que marcaste antes de responder. Si «Seguro» no acierta claramente más que «Dudo», estás sobreestimando lo que sabés: esos temas, a repasar.</p>
    ${bar("Seguro",byC.seguro)}${bar("Dudo",byC.dudo)}${bar("Adivino",byC.adivino)}</div>
   ${ex.length?`<div class="card"><h2>Simulacros</h2><table><tr><th>Fecha</th><th>Tipo</th><th>A</th><th>B</th><th>Total</th></tr>${ex.slice().reverse().map(h=>`<tr><td>${new Date(h.at).toLocaleDateString("es-AR")}</td><td>${exLab(h.mode)}</td><td>${nf(h.a,1)}</td><td>${nf(h.b,1)}</td><td class="${h.pass?"pass":"fail"}">${nf(h.total,1)}</td></tr>`).join("")}</table></div>`:""}`}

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
return{get log(){return log},set log(x){log=x},save,setTab,srsState,effBox,mastery,modItems,modLevels,dueCount,ITEMS,IV,DAY,buildExam,parseNum,numOk,get EX(){return EX},set EX(x){EX=x}};
})();
