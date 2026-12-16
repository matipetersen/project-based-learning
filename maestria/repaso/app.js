
/* Repaso MFIN · repaso espaciado entre las siete materias.
   Toma las preguntas de banco de las siete apps y los generadores de cálculo de cinco (números nuevos cada vez).
   Guarda registros inmutables en la colección "game": {cid, kind:"q"|"ses", ..., at}. */
const REP=(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const LS={get(k,d){try{const v=localStorage.getItem("rep-ui:"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("rep-ui:"+k,JSON.stringify(v))}catch(e){}}};
const DAY=864e5,IV=[0,1,3,7,16,35,75,150],L="ABCD";
const SUBJ=[["pye","PyE","Probabilidad y Estadística"],["fc","FC","Finanzas Corporativas"],["cf","CF","Contabilidad Financiera"],["val","Val","Valuación"],
  ["fos","FOS","Futuros, Opciones y Swaps"],["tfi","TFI","Tópicos de Finanzas Internacionales"],["imc","IMC","Instrumentos de Mercado de Capitales"]];
const NM=Object.fromEntries(SUBJ.map(s=>[s[0],{c:s[1],l:s[2]}])),ADEL={imc:true};

/* ───────── pool: un ítem por pregunta de banco y uno por generador ───────── */
const LETTERREF=/(^|\s)[A-D](\s|,|$)|anteriores/;
const ITEMS=[];
SUBJ.forEach(([s])=>{const src=REP_SRC[s];if(!src)return;
  const mt={};(src.mods||[]).forEach(m=>mt[m.n]=m.t);
  src.bank.forEach(b=>{
    if(b.opts){const k=b.opts.findIndex(o=>o.err===null);if(k<0||b.opts.length<2)return;
      ITEMS.push({qk:s+":b:"+b.id,s,topic:b.t,ctx:(b.tema||"")+" "+b.t,mk:()=>{const o=b.opts.map(x=>esc(x.s));return mkOpts(o,k,{q:esc(b.q),exp:esc(b.exp||""),nota:""})}})}
    else ITEMS.push({qk:s+":b:"+b.id,s,topic:b.t,ctx:b.t+" "+(mt[b.mod]||""),mk:()=>mkOpts(b.o,b.k,{q:esc(b.q),exp:b.e||"",nota:b.nota||""})})});
  if(src.gens)src.gens.list().forEach(g=>ITEMS.push({qk:s+":g:"+g.id,s,topic:g.topic,gen:true,ctx:g.topic+" "+g.name+" "+(mt[g.mod]||""),
    mk:()=>{const arr=src.gens.make(g.id,{lv:1}).filter(x=>x&&Array.isArray(x.opts)&&x.key>=0&&x.key<x.opts.length);if(!arr.length)return null;
      const x=arr[Math.floor(Math.random()*arr.length)];return{q:x.q,opts:x.opts,key:x.key,exp:x.exp||"",nota:""}}}))});
function mkOpts(o,k,base){let idx=o.map((_,i)=>i);if(!o.some(t=>LETTERREF.test(String(t).replace(/<[^>]+>/g,""))))idx=sh(idx);
  return Object.assign(base,{opts:idx.map(i=>o[i]),key:idx.indexOf(k)})}
const BYQK=Object.fromEntries(ITEMS.map(i=>[i.qk,i]));
const subjItems=s=>ITEMS.filter(i=>i.s===s);

/* Hilos: el mismo tema en varias materias (por palabras clave del tema y del módulo). */
const THREADS=[
 ["tasas","Tasas, descuento y valor del dinero",/perpetu|anualidad|\bVAN\b|NPV|\bTIR\b|IRR|valor (actual|presente)|matem[aá]tica financiera|descuento|inter[eé]s compuesto|capitaliz/i],
 ["kc","Costo de capital y riesgo país",/WACC|CAPM|\bbeta\b|costo de capital|costo del (equity|capital)|riesgo pa[ií]s|prima (de riesgo|por riesgo)|estructura de capital|Modigliani|apalanc/i],
 ["dcf","Valuación: flujos y múltiplos",/DCF|flujo de fondos|flujo libre|FCF|valor terminal|m[uú]ltiplo|EBITDA|valuaci[oó]n relativa|comparables|APV/i],
 ["rf","Bonos, curvas y deuda",/bono|duration|duraci[oó]n|convexidad|curva|cup[oó]n|\bTIR\b|yield|default|soberan|canje|reestructur|rating|renta fija/i],
 ["der","Derivados y opciones",/opci[oó]n|opciones|futuro|forward|swap|\bCDS\b|Black|binomial|\bput\b|\bcall\b|warrant|cobertura|paridad|griegas|delta/i],
 ["est","Riesgo y estadística",/\bVaR\b|varianza|volatilidad|desv[ií]o|distribuci[oó]n|regresi[oó]n|correlaci[oó]n|portafolio|cartera|Markowitz|Montecarlo|normal|test de hip/i],
 ["cont","Contabilidad, caja y dividendos",/balance|estado de resultados|estados contables|flujo de efectivo|amortizaci|patrimonio|dividend|capital social|consolidaci|capital de trabajo|recompra|payout/i],
 ["macro","Moneda, tipo de cambio y crisis",/tipo de cambio|dolariz|monetari|inflaci[oó]n|r[eé]gimen|banco central|\bFMI\b|crisis|devaluaci|paridad de tasas|carry|ROFEX|d[oó]lar/i]];
const TH=THREADS.map(([id,t,re])=>({id,t,items:ITEMS.filter(i=>re.test(i.ctx))}));

/* ───────── registros, repaso espaciado y dominio (mismas reglas que las apps de cada materia) ───────── */
let log=[],col=null,writing=Promise.resolve();
function save(r){r=Object.assign({at:Date.now()},r);log.push(r);if(col)writing=writing.then(()=>col.add(r)).catch(()=>setSync("No se pudo guardar el último resultado.",true));return r}
const dayKey=t=>{const d=new Date(t);return d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate()};
const answers=()=>log.filter(r=>r.kind==="q"&&BYQK[r.qk]);
function srsState(){const st={};answers().slice().sort((a,b)=>a.at-b.at).forEach(r=>{const s=st[r.qk]||(st[r.qk]={box:0,due:0,n:0,last:0,ok:0});s.n++;s.last=r.at;if(r.correct)s.ok++;
  if(!r.correct){s.box=0;s.due=r.at}
  else if(r.at>=s.due){s.box=Math.min(s.box+1,IV.length-1);s.due=r.at+IV[s.box]*DAY*(r.conf==="dudo"?.6:1)}});return st}
function effBox(s,now){if(!s||!s.box)return 0;const over=(now-s.due)/(IV[s.box]*DAY);return over>0?Math.max(0,s.box-Math.floor(Math.log2(1+over))):s.box}
const isDue=(s,now)=>s&&now>=s.due;
function daysActive(){const m={};log.forEach(r=>{const k=dayKey(r.at);m[k]=m[k]||{q:0,ses:0};if(r.kind==="q")m[k].q++;if(r.kind==="ses")m[k].ses++});return m}
function streak(){const d=daysActive(),x=new Date();let n=0;if(!(d[dayKey(x)]&&d[dayKey(x)].ses))x.setDate(x.getDate()-1);
  while(d[dayKey(x)]&&d[dayKey(x)].ses){n++;x.setDate(x.getDate()-1)}return n}

/* ───────── ajustes ───────── */
let ON=LS.get("on",null);if(!ON||typeof ON!=="object")ON={};SUBJ.forEach(([s])=>{if(typeof ON[s]!=="boolean")ON[s]=!ADEL[s]});
let LEN=[8,12,20].includes(LS.get("len",12))?LS.get("len",12):12;
const onList=()=>SUBJ.map(s=>s[0]).filter(s=>ON[s]);

/* ───────── armar una sesión ─────────
   1) lo que toca repasar (lo más vencido primero, relativo a su intervalo), 2) si sobra lugar, preguntas nuevas
   repartidas entre materias (la menos recorrida primero), 3) intercaladas para que no se repita la materia seguida. */
function pick(pool,n){const now=Date.now(),st=srsState();
  const due=pool.filter(i=>isDue(st[i.qk],now)).map(i=>({i,o:(now-st[i.qk].due)/(IV[st[i.qk].box]*DAY||DAY)+(st[i.qk].box?0:5)})).sort((a,b)=>b.o-a.o).map(x=>x.i);
  const out=due.slice(0,n),fresh={};pool.forEach(i=>{if(!st[i.qk])(fresh[i.s]=fresh[i.s]||[]).push(i)});
  Object.keys(fresh).forEach(s=>fresh[s]=sh(fresh[s]));
  const seenR=s=>{const all=pool.filter(i=>i.s===s);return all.filter(i=>st[i.qk]).length/(all.length||1)};
  while(out.length<n){const ss=Object.keys(fresh).filter(s=>fresh[s].length);if(!ss.length)break;
    const cnt=s=>out.filter(i=>i.s===s).length;ss.sort((a,b)=>cnt(a)-cnt(b)||seenR(a)-seenR(b)||Math.random()-.5);out.push(fresh[ss[0]].shift())}
  if(out.length<n){const rest=sh(pool.filter(i=>!out.includes(i))).sort((a,b)=>(st[a.qk]?effBox(st[a.qk],now):0)-(st[b.qk]?effBox(st[b.qk],now):0));out.push(...rest.slice(0,n-out.length))}
  return interleave(sh(out))}
function interleave(a){const r=[];a=a.slice();while(a.length){const last=r.length?r[r.length-1].s:null;let j=a.findIndex(x=>x.s!==last);if(j<0)j=0;r.push(a.splice(j,1)[0])}return r}

/* ───────── sesión ───────── */
let SES=null;
function start(mode,thId){const on=onList();let pool=ITEMS.filter(i=>ON[i.s]),n=LEN,t="Sesión del día";
  if(mode==="th"){const th=TH.find(x=>x.id===thId);pool=th.items.filter(i=>ON[i.s]);n=10;t="Hilo: "+th.t}
  if(!on.length||!pool.length){toast("Prendé al menos una materia.");return}
  const list=pick(pool,n);SES={mode,thId:thId||"",t,list,k:0,res:[],cur:null,ans:null};show("play");ask()}
function ask(){if(SES.k>=SES.list.length)return finish();const it=SES.list[SES.k];let x=null;try{x=it.mk()}catch(e){x=null}
  if(!x){SES.list.splice(SES.k,1);return ask()}
  SES.cur={it,x};SES.ans=null;const N=SES.list.length;
  $("pn").textContent=(SES.k+1)+" de "+N;$("pbar").style.width=(SES.k/N*100)+"%";
  $("qcard").innerHTML=`<div><span class="tag" style="--c:var(--${it.s})"><i></i>${esc(NM[it.s].c)}</span><span class="tag g">${esc(it.topic)}</span>${it.gen?'<span class="tag g">Cálculo · números nuevos</span>':""}${ADEL[it.s]?'<span class="tag g">Adelanto</span>':""}</div>`+
    `<div class="q">${x.q}</div><div class="opts">${x.opts.map((t,i)=>`<button type="button" class="opt" data-i="${i}"><span class="L">${L[i]}</span><span>${t}</span></button>`).join("")}</div><div id="fbx"></div>`;
  [...document.querySelectorAll("#qcard .opt")].forEach(b=>b.onclick=()=>answer(+b.dataset.i));
  try{$("qcard").scrollIntoView({block:"start"})}catch(e){}window.scrollTo(0,0)}
function answer(i){if(SES.ans!=null)return;const {it,x}=SES.cur,ok=i===x.key;SES.ans={i,ok};
  document.querySelectorAll("#qcard .opt").forEach((b,j)=>{b.disabled=true;b.classList.remove("arm");if(j===x.key)b.classList.add("good");else if(j===i)b.classList.add("wrong")});
  const right=x.opts[x.key];
  $("fbx").innerHTML=`<div class="fb ${ok?"ok":"no"}" role="status"><b>${ok?"Bien.":"No."}</b> ${ok?"":`Correcta: <b>${L[x.key]}) ${right}</b>. `}${x.exp}${x.nota?`<div class="nota">${x.nota}</div>`:""}</div>`+
    `<div class="next">${ok?'<button type="button" class="btn" id="dudo">La dudé</button>':""}<button type="button" class="btn pri" id="nx">${SES.k+1<SES.list.length?"Siguiente":"Ver resultado"}</button></div>`+
    (ok?'<p class="hint">«La dudé» la vuelve a traer antes. Si adivinaste, tocala.</p>':"");
  $("nx").onclick=()=>next("ok");if(ok)$("dudo").onclick=()=>next("dudo");$("nx").focus({preventScroll:true})}
function record(conf){const {it,x}=SES.cur,a=SES.ans;
  save({cid:"q:"+it.qk,kind:"q",qk:it.qk,s:it.s,topic:it.topic,title:String(x.q).replace(/<[^>]+>/g,"").slice(0,140),correct:a.ok,conf:a.ok?conf:"",xp:a.ok?(conf==="dudo"?5:10):2});
  SES.res.push({s:it.s,ok:a.ok,dudo:a.ok&&conf==="dudo",t:String(x.q).replace(/<[^>]+>/g,"").slice(0,110)})}
function next(conf){record(conf);SES.k++;ask()}
function finish(){const r=SES.res;if(r.length)save({cid:"ses:"+Date.now(),kind:"ses",mode:SES.mode,th:SES.thId,n:r.length,c:r.filter(x=>x.ok).length,xp:20});
  const by={};r.forEach(x=>{(by[x.s]=by[x.s]||{n:0,c:0}).n++;if(x.ok)by[x.s].c++});
  const c=r.filter(x=>x.ok).length,st=srsState(),tom=Date.now()+DAY,due1=ITEMS.filter(i=>ON[i.s]&&st[i.qk]&&st[i.qk].due<=tom).length,bad=r.filter(x=>!x.ok);
  $("dcard").innerHTML=`<div class="eyebrow">${esc(SES.t)}</div><h2 style="font-size:24px;margin:4px 0 8px">${c} de ${r.length} bien</h2>`+
    `<p class="sm mu" style="margin:0 0 12px">${r.length?`Racha: ${streak()} ${streak()===1?"día":"días"}. Para mañana tenés ${due1} ${due1===1?"pregunta":"preguntas"} para repasar.`:"No respondiste ninguna: no cuenta como sesión."}</p>`+
    `<div class="res">${Object.keys(by).map(s=>`<span style="--c:var(--${s})">${esc(NM[s].l)}</span><b>${by[s].c}/${by[s].n}</b>`).join("")}</div>`+
    (bad.length?`<h3 style="margin-top:14px">Las que fallaste (vuelven pronto)</h3><ul class="sm" style="margin:4px 0 0;padding-left:18px">${bad.map(x=>`<li>${esc(x.t)}${x.t.length>=110?"…":""}</li>`).join("")}</ul>`:"")+
    `<div class="next"><button type="button" class="btn" id="again">Otra sesión</button><button type="button" class="btn pri" id="home2">Volver</button></div>`;
  SES=null;show("done");$("home2").onclick=()=>show("home");$("again").onclick=()=>start("day");$("home2").focus()}
function quit(){if(SES&&SES.ans!=null)record("ok");const r=SES?SES.res:[];if(r.length)save({cid:"ses:"+Date.now(),kind:"ses",mode:SES.mode,th:SES.thId,n:r.length,c:r.filter(x=>x.ok).length,part:true,xp:0});SES=null;show("home")}
$("quit").onclick=quit;

/* ───────── inicio ───────── */
function show(v){["home","play","done"].forEach(x=>$(x).hidden=x!==v);if(v==="home")render();window.scrollTo(0,0)}
function render(){const now=Date.now(),st=srsState(),on=onList(),pool=ITEMS.filter(i=>ON[i.s]),dA=daysActive(),td=dA[dayKey(now)]||{q:0,ses:0};
  const seen=pool.filter(i=>st[i.qk]).length,due=pool.filter(i=>isDue(st[i.qk],now)).length,nd=Object.values(dA).filter(d=>d.q>0).length;
  $("stats").innerHTML=[[streak(),"racha (días)"],[td.ses?"✓":td.q,td.ses?"sesión de hoy":"respuestas hoy"],[due,"para repasar"],[Math.round(seen/(pool.length||1)*100)+"%","recorrido"]]
    .map(([b,s])=>`<div class="stat"><b>${b}</b><small>${s}</small></div>`).join("");
  const nNew=Math.max(0,LEN-due);
  $("today").innerHTML=`<h2>${td.ses?"Hoy ya repasaste":"Sesión de hoy"}</h2><p class="sm mu">${LEN} preguntas mezcladas de ${on.length} ${on.length===1?"materia":"materias"}: ${due?`${Math.min(due,LEN)} para repasar`:"nada vencido"}${nNew&&due<LEN?` y ${nNew} nuevas`:""}. Unos ${Math.round(LEN*0.9)} minutos.${td.ses?" Si querés, hacé otra: suma, pero la racha ya está.":""}</p>`+
    `<div class="row" style="justify-content:space-between"><div class="seg" role="group" aria-label="Preguntas por sesión">${[8,12,20].map(n=>`<button type="button" data-len="${n}" aria-pressed="${n===LEN}">${n}</button>`).join("")}</div>`+
    `<button type="button" class="btn pri big" id="go"${on.length?"":" disabled"}>${td.ses?"Otra sesión":"Empezar"}</button></div>`;
  $("go").onclick=()=>start("day");document.querySelectorAll("[data-len]").forEach(b=>b.onclick=()=>{LEN=+b.dataset.len;LS.set("len",LEN);render()});
  $("subs").innerHTML=SUBJ.map(([s,c])=>`<button type="button" class="chip" data-s="${s}" aria-pressed="${ON[s]}" style="--c:var(--${s})"><i></i>${esc(c)}${ADEL[s]?" · adelanto":""}</button>`).join("");
  document.querySelectorAll("#subs .chip").forEach(b=>b.onclick=()=>{ON[b.dataset.s]=!ON[b.dataset.s];LS.set("on",ON);render()});
  $("threads").innerHTML=TH.map(th=>{const its=th.items.filter(i=>ON[i.s]),ss=SUBJ.map(s=>s[0]).filter(s=>its.filter(i=>i.s===s).length>=3),sn=its.filter(i=>st[i.qk]).length;
    return`<button type="button" class="th" data-th="${th.id}"${its.length<4?" disabled":""}><b>${esc(th.t)}</b><span class="dots">${ss.map(s=>`<span style="--c:var(--${s})">${esc(NM[s].c)}</span>`).join("")}</span><small>${its.length} preguntas · viste ${sn}</small></button>`}).join("");
  document.querySelectorAll("#threads .th").forEach(b=>b.onclick=()=>start("th",b.dataset.th));
  $("mats").innerHTML=SUBJ.map(([s])=>{const its=subjItems(s),sn=its.filter(i=>st[i.qk]),fi=sn.filter(i=>effBox(st[i.qk],now)>=3).length,du=sn.filter(i=>isDue(st[i.qk],now)).length;
    const rs=answers().filter(r=>r.s===s&&now-r.at<30*DAY),acc=rs.length?Math.round(rs.filter(r=>r.correct).length/rs.length*100):null;
    return`<div class="mat" style="--c:var(--${s})${ON[s]?"":";opacity:.6"}"><b>${esc(NM[s].l)}</b><span class="pc">${acc==null?"—":acc+"%"}</span>`+
     `<div class="bar" role="img" aria-label="Viste ${sn.length} de ${its.length}; firmes ${fi}"><i class="sn" style="width:${sn.length/its.length*100}%"></i><i class="fi" style="width:${fi/its.length*100}%"></i></div>`+
     `<span class="sub">Viste ${sn.length} de ${its.length} · firmes ${fi} · para repasar ${du}${acc==null?"":" · acierto en 30 días"}${ON[s]?"":" · fuera del repaso"}</span></div>`}).join("");
  drawCal(dA);
  const left=pool.length-seen,dd=Math.ceil(left/Math.max(1,LEN-Math.min(due,LEN/2)));
  $("plan").textContent=left?`Te faltan ${left} preguntas por ver. Con una sesión de ${LEN} por día las recorrés todas en unos ${dd} días; después queda solo el repaso de lo que vence. Días con repaso hasta ahora: ${nd}.`
    :`Ya viste todas las preguntas de las materias elegidas. De acá en más, la sesión trae lo que vence. Días con repaso: ${nd}.`}
function drawCal(dA){const t=new Date();t.setHours(12,0,0,0);
  const first=log.length?new Date(Math.min(...log.map(r=>r.at))):new Date(t);first.setHours(12,0,0,0);
  const s=new Date(Math.min(first.getTime(),t.getTime()));s.setDate(s.getDate()-((s.getDay()+6)%7));
  const weeks=Math.max(14,Math.ceil(((t-s)/DAY+1)/7)+2),cells=[];let done=0,part=0;
  for(let i=0;i<weeks*7;i++){const d=new Date(s);d.setDate(s.getDate()+i);const k=dayKey(d),a=dA[k],fut=d>t&&k!==dayKey(t);
    if(a&&a.ses)done++;else if(a&&a.q)part++;
    cells.push(`<i class="${fut?"f":a&&a.ses?"d2":a&&a.q?"d1":""}${k===dayKey(t)?" t":""}" title="${d.getDate()}/${d.getMonth()+1}"></i>`)}
  $("cal").innerHTML=cells.join("");$("cal").setAttribute("aria-label",`Calendario: ${done} días con sesión completa y ${part} con algo de repaso.`);
  const c=$("cal");c.scrollLeft=0}

function setSync(t,w){const s=$("sync");s.textContent=t;s.className=w?"warn":""}
let tt=0;function toast(t){const e=$("toast");e.textContent=t;clearTimeout(tt);tt=setTimeout(()=>e.textContent="",2600)}
document.addEventListener("keydown",e=>{if($("play").hidden||e.metaKey||e.ctrlKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;
  if(SES&&SES.ans==null){const i="1234".indexOf(e.key)>=0?"1234".indexOf(e.key):"abcd".indexOf(e.key.toLowerCase());const b=document.querySelectorAll("#qcard .opt")[i];if(i>=0&&b){answer(i);e.preventDefault()}}});
/* Pantalla táctil: el primer toque marca la opción y el segundo la confirma (igual que en las apps de cada materia). */
(function(){if(!(window.matchMedia&&matchMedia("(pointer:coarse)").matches))return;let armed=null;
 document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".opt");if(!b||b.disabled)return;
  if(armed===b){b.classList.remove("arm");armed=null;return}
  e.stopPropagation();e.preventDefault();if(armed)armed.classList.remove("arm");armed=b;b.classList.add("arm")},true)})();
show("home");
(async()=>{const use=window.claude&&window.claude.use;const db=use?await window.claude.use("db").catch(()=>null):null;
  if(!db){setSync("En esta vista el progreso no se guarda: se pierde al cerrar la página.",true);return}
  col=db.collection("game");const timer=setTimeout(()=>setSync("Todavía no se pudo leer el progreso guardado.",true),10000);
  col.onSnapshot(snap=>{clearTimeout(timer);setSync("El progreso se guarda en tu cuenta.");
    const remote=((snap&&snap.docs)||[]).map(d=>typeof d.data==="function"?d.data():d).filter(r=>r&&r.cid&&typeof r.at==="number"),keys=new Set(remote.map(r=>r.cid+"|"+r.at));
    log=[...remote,...log.filter(r=>!keys.has(r.cid+"|"+r.at))];if(!$("home").hidden)render()},
   ()=>{clearTimeout(timer);setSync("No se pudo conectar al guardado del progreso.",true)})})();
return{ITEMS,TH,BYQK,srsState,effBox,pick,start,get log(){return log},set log(x){log=x},get SES(){return SES},render,streak};
})();
