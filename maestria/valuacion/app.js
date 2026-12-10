/* ===== Estado y puntaje ===== */
const SEASON=Date.UTC(2026,10,26,3,0,0);
const LN=["Pasante","Analista junior","Analista","Analista senior","Asociado","Asociado senior","Vicepresidente","VP senior","Director","Director senior","Director ejecutivo","Gerente de cartera","Jefe de valuación","Head de M&A","Socio junior","Socio","Socio senior","Socio gerente","Presidente del comité","Socio de M&A"];
const TH=n=>Math.round(150*Math.pow(n,1.9));
function lvlOf(x){let n=0;while(n<20&&x>=TH(n+1))n++;return n}
const tierOf=n=>n<=6?0:n<=13?1:2;
const TIER=[{nm:"Normal",tries:3,hint:5,mult:1,tol:0.005},{nm:"Difícil",tries:2,hint:8,mult:1.5,tol:0.003},{nm:"Examen",tries:1,hint:null,mult:2,tol:0.002}];
const TOPICS=["Costo de capital","Flujo de fondos","Capital de trabajo","Valor terminal","APV y deuda","Moneda y país","Leases","Múltiplos y equity","Bancos y dividendos"];
const ERRN={moneda:"Moneda/inflación",tasa:"Tasa y flujo",doble:"Doble conteo",cto:"Signo CTO",imp:"Impuestos",timing:"Timing",apal:"Apalancamiento",concepto:"Concepto",unidades:"Unidades",dir:"Dirección"};
let logs=[],col=null,sampleFn=null,streak=0,bestStreak=0,quiet=true,dbOk=false,loaded=false;
let _ds=null;const dstat=()=>_ds||(_ds=daysStreak(logs,Date.now()));
const today=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
const inSeason=r=>r.at>=SEASON;
const xpTotal=()=>Math.max(0,logs.filter(inSeason).reduce((a,r)=>a+(r.xp||0),0));
const curLvl=()=>lvlOf(xpTotal());
const curTier=()=>TIER[tierOf(Math.max(1,curLvl()))];
const streakMult=()=>streak>=15?3:streak>=10?2.5:streak>=6?2:streak>=3?1.5:1;
let conf=null;
function save(rec){const b4=dstat(),i=logs.findIndex(r=>r.cid===rec.cid);if(i>=0)logs[i]=rec;else logs.push(rec);_ds=null;
 if(col){try{col.doc(rec.cid).set(rec).catch(()=>{})}catch(e){}}
 const af=dstat();if(!b4.done&&af.done&&!NOREAL.includes(rec.kind))goalMet(af);refreshHead()}
function goalMet(d){toast(`Meta diaria cumplida: ${d.today}/${d.goal} XP · 🔥 ${d.streak} ${d.streak===1?"día":"días"}`);confetti();
 const m=$("#main"),b=box("good",`<b>¡Meta de hoy cumplida!</b> ${d.streak===1?"Arrancaste una racha nueva.":"Racha de "+d.streak+" días."} Lo que sumes ahora es extra.`);b.id="goalmsg";const o=$("#goalmsg");if(o)o.remove();m.prepend(b);setTimeout(checkAch,0)}
function ensureFreezes(){if(!loaded)return;dstat().newFreezes.forEach(k=>{const cid="fz:"+k;if(logs.some(r=>r.cid===cid))return;
 save({cid,kind:"freeze",topic:"",title:"Congelador de racha",correct:true,firstTry:true,answer:k,xp:0,at:Date.now()});toast(`🧊 Usaste un congelador por el ${k.split("-").reverse().slice(0,2).join("/")}: tu racha sigue en ${dstat().streak}`)})}
function setGoal(g){if(!GOALS.includes(g))return;save({cid:"cfg:goal",kind:"cfg",topic:"",title:"Meta diaria",correct:true,firstTry:true,answer:String(g),xp:0,at:Date.now()});toast("Meta diaria: "+g+" XP");render()}
function award(o){ // o:{kind,topic,title,correct,firstTry,answer,base,hints,errs,score,miss,cal,seq}
 if(peek&&o.correct&&BK.has(o.kind))o.firstTry=false;
 const T=curTier();let xp;
 if(o.correct){streak++;bestStreak=Math.max(bestStreak,streak);
  xp=o.base*T.mult*(o.firstTry?1:0.6)*streakMult()-(o.hints||0)*(T.hint||0);
  if(conf==="s")xp*=1.25;else if(conf==="d")xp*=0.8}
 else{streak=0;let p=Math.round(o.base*0.2);if(conf==="s")p*=2;else if(conf==="d")p*=0.75;xp=-p}
 xp=Math.round(xp);
 const rec=Object.assign({cid:Date.now().toString(36)+Math.random().toString(36).slice(2,6),kind:o.kind,topic:o.topic,title:o.title,correct:!!o.correct,firstTry:!!o.firstTry,answer:String(o.answer||"").slice(0,600),xp,at:Date.now()},conf?{conf}:{} ,o.errs&&Object.keys(o.errs).length?{errs:o.errs}:{});
 ["score","miss","cal","seq","qid"].forEach(k=>{if(o[k]!==undefined)rec[k]=o[k]});
 const before=curLvl();save(rec);conf=null;
 floatXP(xp);if(o.correct&&streak>0&&[3,6,10,15].includes(streak))toast(`Combo ${streak}: ×${streakMult()}`);
 if(curLvl()>before){confetti();toast(`Nivel ${curLvl()}: ${LN[curLvl()-1]}`)}
 if(bridge&&o.topic===bridge.t&&BK.has(o.kind)){const b=bridgeDone();if(b.n>=bridge.n){const t=bridge.t;bridge=null;
  toast(`Puente de ${t} completo: ${b.ok} de ${b.n} bien. ${b.ok>=4?"Pasá a practicar con todo lo aprendido.":"Repetí la lección o hacé otro puente."}`);if(b.ok>=4)confetti()}}
 checkMissions();checkAch();return xp}
/* ===== UI base ===== */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
function toast(t){const d=document.createElement("div");d.className="toast";d.textContent=t;$("#toasts").appendChild(d);setTimeout(()=>d.remove(),2800)}
function floatXP(x){if(RM||!x)return;const d=document.createElement("div");d.className="fxp "+(x>0?"up":"dn");d.textContent=(x>0?"+":"")+x+" XP";$("#xpb").appendChild(d);setTimeout(()=>d.remove(),1200)}
function confetti(){if(RM)return;const c=document.createElement("div");c.className="conf";for(let i=0;i<40;i++){const s=document.createElement("i");s.style.left=Math.random()*100+"%";s.style.background=["#2f6fed","#e0a100","#1f9d55","#d6336c"][i%4];s.style.animationDelay=Math.random()*.4+"s";c.appendChild(s)}document.body.appendChild(c);setTimeout(()=>c.remove(),2200)}
function shake(el){if(RM)return;el.classList.remove("shk");void el.offsetWidth;el.classList.add("shk")}
function refreshHead(){const x=xpTotal(),n=curLvl(),a=TH(n),b=TH(n+1);$("#lv").textContent=n?`Nivel ${n} · ${LN[n-1]}`:"Nivel 0 · Sin rango";$("#xp").textContent=x+" XP";$("#bar").style.width=Math.min(100,n>=20?100:(x-a)/(b-a)*100)+"%";$("#tier").textContent=TIER[tierOf(Math.max(1,n))].nm+" · Combo "+streak+" (×"+streakMult()+")";ensureFreezes();drawDay();
 if(!quiet&&tab==="prog")render()}
function drawDay(){const d=dstat(),p=Math.min(1,d.today/d.goal),C=2*Math.PI*8,el=$("#day");if(!el)return;
 el.innerHTML=`<span class="fire${d.done?" lit":""}">🔥 ${d.streak}</span><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="8" class="rg0"/><circle cx="10" cy="10" r="8" class="rg1${d.done?" ok":""}" stroke-dasharray="${(p*C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 10 10)"/></svg><span>${d.done?"Meta ✓":Math.min(d.today,d.goal)+"/"+d.goal+" XP hoy"}</span>`;
 el.setAttribute("aria-label",`Racha de ${d.streak} días. Hoy ${d.today} de ${d.goal} XP${d.done?", meta cumplida":""}. Abrir progreso.`)}
function confBar(){const d=document.createElement("div");d.className="conf-bar";d.innerHTML='<span>Confianza:</span><button data-c="s">Seguro</button><button data-c="d">Dudo</button>';d.onclick=e=>{const c=e.target.dataset&&e.target.dataset.c;if(!c)return;conf=conf===c?null:c;[...d.querySelectorAll("button")].forEach(b=>b.classList.toggle("on",b.dataset.c===conf))};return d}
function box(cls,html){const d=document.createElement("div");d.className="rb "+cls;d.innerHTML=html;return d}
function nextBtn(label,fn){const b=document.createElement("button");b.className="btn pri";b.textContent=label||"Siguiente";b.onclick=fn;return b}
/* ===== ¿Por qué? ===== */
function whyBox(host,ctx,exp,done){
 const w=document.createElement("div");w.className="why";
 w.innerHTML='<b>¿Por qué?</b> Explicá en una o dos oraciones el criterio. <small>(+30 completo, +10 parcial)</small><textarea rows="3" placeholder="Tu justificación"></textarea><div class="row"><button class="btn why-ok">Corregir</button><button class="btn why-skip">Saltar</button></div><div class="why-out"></div>';
 host.appendChild(w);const ta=w.querySelector("textarea"),out=w.querySelector(".why-out");
 w.querySelector(".why-skip").onclick=()=>{w.remove();done&&done()};
 w.querySelector(".why-ok").onclick=async()=>{const t=ta.value.trim();if(t.length<8){out.textContent="Escribí al menos una oración.";return}
  if(!sampleFn){out.textContent="El corrector no está disponible en esta vista.";return}
  out.textContent="Corrigiendo…";
  try{const r=await sampleFn.json(`${TEO_PROMPT}\n\nEjercicio: ${ctx}\nReferencia: ${exp}\nRespuesta del alumno: ${t}\nJSON con score 0, 1 o 2.`,{modelTier:"quick"});
   const s=Math.max(0,Math.min(2,Number(r.score)||0));const xp=s===2?30:s===1?10:0;
   save({cid:Date.now().toString(36)+"w",kind:"why",topic:"Concepto",title:"¿Por qué?",correct:s>0,firstTry:true,answer:t.slice(0,600),xp,at:Date.now(),score:s});floatXP(xp);
   out.innerHTML=`<b>${["Incorrecta","Parcial","Completa"][s]}.</b> `+esc([r.bien,r.falta,r.error].filter(Boolean).join(" · "));
   w.querySelector(".row").remove();ta.disabled=true;done&&done(true)}catch(e){out.textContent="No se pudo corregir; probá de nuevo o saltá."}}}
/* ===== Modos ===== */
let tab="learn",cur=null;
const MODES=[["learn","Aprender"],["calc","Cálculo"],["build","Ecuación"],["words","Completar"],["flow","Flujo"],["err","Error"],["rapid","Ronda"],["teo","Teoría"],["case","Caso"],["final","Final"],["bank","Banco"],["quick","Quick"],["pc2","Práctica II"],["exam","Simulacro"],["prog","Progreso"]];
function nav(){$("#tabs").innerHTML=MODES.map(([k,n])=>`<button data-t="${k}" class="${k===tab?"on":""}">${n}</button>`).join("")}
$("#tabs").onclick=e=>{const t=e.target.dataset.t;if(t){tab=t;cur=null;conf=null;nav();render()}};
function render(){const m=$("#main");m.innerHTML="";const fresh=!cur;
 ({learn:rLearn,calc:rCalc,build:rBuild,words:rWords,flow:rFlow,err:rErr,rapid:rRapid,teo:rTeo,case:rCase,exam:rExam,final:rFinal,bank:rBank,quick:rQuick,pc2:rPc2,prog:rProg})[tab](m);
 if(fresh||cur!==peekCur){peek=false;sheetOpen=false;peekCur=cur}
 if(LFT.has(tab)){m.insertBefore(learnBar(),m.children[1]||null);const t=curTopic(),Ls=LES.filter(L=>L.topic===t);
  if(t&&Ls.length){const b=document.createElement("button");b.className="btn fbtn";b.type="button";b.textContent="Fórmulas del tema ("+t+")";b.setAttribute("aria-expanded",String(sheetOpen));
   const sh=box("fm fsheet",Ls.map(L=>`<div><b>${esc(L.n)}</b></div>`+L.fm.map(x=>"<div>"+esc(x)+"</div>").join("")+`<div class="small">Trampa: ${esc(L.trap)}</div>`).join("")+'<div class="small">Usaste la hoja: este ejercicio ya no cuenta como primer intento. En el examen no la vas a tener.</div>');sh.hidden=!sheetOpen;
   b.onclick=()=>{peek=true;sheetOpen=!sheetOpen;sh.hidden=!sheetOpen;b.setAttribute("aria-expanded",String(sheetOpen))};m.insertBefore(sh,m.children[2]||null);m.insertBefore(b,sh)}}}
/* ===== Puente Aprender → Desafíos ===== */
const LFT=new Set(["calc","build","words","err","teo"]),BK=new Set(["calc","build","words","err"]);
let peek=false,sheetOpen=false,peekCur=null,bridge=null,onlyL=true;try{const v=localStorage.getItem("val-learned");if(v!==null)onlyL=v==="1"}catch(e){}
const learnedT=()=>new Set(LES.filter(L=>starsOf(L.id)>0).map(L=>L.topic));
function lf(arr){if(bridge)return arr.filter(a=>a.t===bridge.t);if(!onlyL)return arr;const s=learnedT();return arr.filter(a=>s.has(a.t))}
function curTopic(){if(!cur)return null;return tab==="calc"?(G[cur.k]&&G[cur.k].t):cur.t}
function bridgeDone(){if(!bridge)return{n:0,ok:0};const rs=logs.filter(r=>BK.has(r.kind)&&r.topic===bridge.t&&r.at>=bridge.start);return{n:rs.length,ok:rs.filter(r=>r.correct).length}}
function learnBar(){const d=document.createElement("div");d.className="lbarw";
 if(bridge){const b=bridgeDone();d.innerHTML=`<span><b>Puente de ${esc(bridge.t)}: ${b.n} de ${bridge.n}.</b> Cálculo, Ecuación, Completar y Error muestran solo este tema; podés alternar entre ellas.</span>`;
  const x=document.createElement("button");x.className="btn";x.textContent="Salir del puente";x.onclick=()=>{bridge=null;cur=null;render()};d.appendChild(x);return d}
 const s=[...learnedT()];d.innerHTML=`<label class="lchk"><input type="checkbox" id="f-learned"${onlyL?" checked":""}> Solo temas con lección aprobada</label><span class="small">${onlyL?(s.length?esc(s.join(", ")):"Todavía ninguno"):"Todos los temas"}</span>`;
 d.querySelector("input").onchange=e=>{onlyL=e.target.checked;try{localStorage.setItem("val-learned",onlyL?"1":"0")}catch(_){}cur=null;render()};return d}
function emptyLearned(m,nm){head(m,nm,bridge?"Sin ejercicios de este tema acá":"Primero, una lección");
 m.appendChild(box("meta",bridge?`Esta pestaña no tiene ejercicios de ${esc(bridge.t)}. Probá otra pestaña de desafío o salí del puente.`:learnedT().size?"Ningún ejercicio de esta pestaña es de un tema con lección aprobada. Aprobá otra lección o destildá «Solo temas con lección aprobada».":"Las pestañas de desafío usan solo temas con lección aprobada. Empezá por Aprender, o destildá la casilla de arriba."));
 if(!bridge){const b=nextBtn("Ir a Aprender",()=>{tab="learn";cur=null;nav();render()});m.appendChild(b)}}
function startBridge(L){const t=L.topic,has=k=>k==="calc"?Object.values(G).some(g=>g.t===t):({build:B,words:W,err:E})[k].some(x=>x.t===t);
 const t0=["calc","build","words","err"].find(has);if(!t0){toast("No hay desafíos de "+t+" todavía");return}
 bridge={t,start:Date.now(),n:5};tab=t0;cur=null;nav();render();window.scrollTo(0,0)}
function head(m,t,sub){const h=document.createElement("div");h.innerHTML=`<div class="tag">${esc(t)}</div><h2>${esc(sub)}</h2>`;m.appendChild(h)}
function weak(arr){ // prioriza temas débiles
 const st={};logs.filter(r=>r.topic).forEach(r=>{(st[r.topic]=st[r.topic]||[]).push(r.correct)});
 const sc=a=>{const l=(st[a.t]||[]).slice(-10);return l.length<3?0.5:l.filter(Boolean).length/l.length};
 const w=arr.map(a=>Math.max(0.15,1.2-sc(a)));let s=w.reduce((a,b)=>a+b,0),r=Math.random()*s;for(let i=0;i<arr.length;i++){r-=w[i];if(r<=0)return arr[i]}return arr[0]}
/* Cálculo */
function rCalc(m){
 const pk=lf(Object.keys(G).map(k=>({t:G[k].t,k})));if(!cur&&!pk.length)return emptyLearned(m,"Cálculo");const k=cur&&cur.k||weak(pk).k;
 if(!cur){const I=G[k].gen();cur={k,I,i:0,tr:0,hints:0,fail:0,first:true,errs:{}}}
 const {I}=cur,T=curTier();head(m,G[k].t,G[k].title);
 m.appendChild(box("ctx",esc(I.ctx)));
 m.appendChild(box("meta",`Nivel ${T.nm}: ${T.tries} intento${T.tries>1?"s":""} por paso${T.hint?`, pista −${T.hint} XP`:", sin pistas"}. Tolerancia ${(T.tol*100).toFixed(1)}%.`));
 const host=document.createElement("div");m.appendChild(host);
 function step(){host.innerHTML="";
  if(cur.i>=I.steps.length)return fin();
  const s=I.steps[cur.i];const d=document.createElement("div");d.className="step";
  d.innerHTML=`<div class="sl">Paso ${cur.i+1} de ${I.steps.length}: ${esc(s.l)}</div><div class="row"><input class="ans" inputmode="decimal" placeholder="Respuesta${s.u?" ("+s.u+")":""}" autocomplete="off"><button class="btn pri chk">Verificar</button>${T.hint?'<button class="btn hnt">Pista</button>':""}<button class="btn pst">Pegar de la calc.</button></div><div class="fb"></div>`;
  host.appendChild(d);if(cur.i===0)d.insertBefore(confBar(),d.firstChild);
  const inp=d.querySelector(".ans"),fb=d.querySelector(".fb");inp.focus();
  d.querySelector(".pst").onclick=()=>{inp.value=window._ans!==undefined?String(window._ans).replace(".",","):inp.value};
  const h=d.querySelector(".hnt");if(h)h.onclick=()=>{if(!h.dataset.u){cur.hints++;h.dataset.u=1}fb.textContent="Pista: "+s.h};
  const go=()=>{const x=num(inp.value);if(isNaN(x)){fb.textContent="Ingresá un número.";return}
   if(closeTo(x,s.a,T.tol)){fb.innerHTML='<span class="ok">Correcto.</span>';cur.i++;cur.tr=0;setTimeout(step,450)}
   else{cur.tr++;cur.first=false;shake(d);
    const unit=[100,0.01,1000,0.001].some(f=>closeTo(x*f,s.a,0.01));
    const kk=unit?"unidades":"concepto";
    if(cur.tr>=T.tries){cur.fail++;cur.errs[kk]=(cur.errs[kk]||0)+1;fb.innerHTML=`<span class="no">Incorrecto.</span> Era ${esc(f(s.a,s.u?3:2))}${s.u?" "+s.u:""}. ${unit?"Revisá unidades (porcentaje o escala).":""}`;d.querySelector(".chk").disabled=true;d.appendChild(nextBtn("Seguir",()=>{cur.i++;cur.tr=0;step()}))}
    else fb.innerHTML=`<span class="no">No coincide.</span> Te quedan ${T.tries-cur.tr} intento${T.tries-cur.tr>1?"s":""}.${unit?" Ojo con las unidades.":""}`}};
  d.querySelector(".chk").onclick=go;inp.onkeydown=e=>{if(e.key==="Enter")go()}}
 function fin(){host.innerHTML="";const ok=cur.fail===0;
  const xp=award({kind:"calc",topic:G[k].t,title:G[k].title,correct:ok,firstTry:cur.first,answer:I.steps.map(s=>f(s.a,2)).join(" | "),base:30,hints:cur.hints,errs:cur.errs});
  const r=box(ok?"good":"bad",`<b>${ok?"Resuelto":"Con errores"}</b> (${xp>=0?"+":""}${xp} XP).<br>${esc(I.exp)}`);host.appendChild(r);
  const cx=I.ctx,ex=I.exp;if(!ok||Math.random()<0.3)whyBox(host,G[k].title+". "+cx,ex);
  host.appendChild(nextBtn("Otro ejercicio",()=>{cur=null;render()}))}
 step()}
/* Ecuación */
function rBuild(m){if(!cur){const a=lf(B);if(!a.length)return emptyLearned(m,"Ecuación");cur=weak(a)}const b=cur;head(m,b.t,b.title);m.appendChild(box("ctx","Armá la expresión tocando los bloques en orden. Sobran bloques."));
 m.appendChild(confBar());const line=document.createElement("div");line.className="line";const pool=document.createElement("div");pool.className="pool";m.appendChild(line);m.appendChild(pool);
 let sel=[],used=[],tr=0,first=true;const tiles=shuffle(b.tiles.map((t,i)=>({t,i})));
 const out=document.createElement("div");m.appendChild(out);
 function draw(){line.innerHTML=sel.map(x=>`<span class="tile">${esc(x.t)}</span>`).join("")||'<span class="ph">tu expresión</span>';pool.innerHTML="";tiles.forEach(x=>{const e=document.createElement("button");e.className="tile btnt";e.textContent=x.t;e.disabled=sel.includes(x);e.onclick=()=>{sel.push(x);draw()};pool.appendChild(e)})}
 draw();const T=curTier(),row=document.createElement("div");row.className="row";
 row.innerHTML='<button class="btn" id="un">Deshacer</button><button class="btn pri" id="ck">Verificar</button>';m.appendChild(row);
 row.querySelector("#un").onclick=()=>{sel.pop();draw()};
 row.querySelector("#ck").onclick=()=>{const ok=buildOK(b,sel.map(x=>x.t));
  if(ok){row.remove();const xp=award({kind:"build",topic:b.t,title:b.title,correct:true,firstTry:first,answer:sel.map(x=>x.t).join(" "),base:25});out.appendChild(box("good",`<b>Correcto</b> (+${xp} XP). ${esc(b.exp)}`));out.appendChild(nextBtn("Otra",()=>{cur=null;render()}))}
  else{tr++;first=false;shake(line);if(tr>=T.tries){row.remove();const xp=award({kind:"build",topic:b.t,title:b.title,correct:false,answer:sel.map(x=>x.t).join(" "),base:25,errs:{concepto:1}});out.appendChild(box("bad",`<b>Incorrecto</b> (${xp} XP). Correcta: ${esc(b.ans[0].join(" "))}.<br>${esc(b.exp)}`));out.appendChild(nextBtn("Otra",()=>{cur=null;render()}))}else{out.innerHTML="";out.appendChild(box("bad",`No es. Intentos restantes: ${T.tries-tr}.`));sel=[];draw()}}}}
/* Completar */
function rWords(m){if(!cur){const a=lf(W);if(!a.length)return emptyLearned(m,"Completar");cur=weak(a)}const w=cur;head(m,w.t,w.title);m.appendChild(confBar());const p=document.createElement("div");p.className="ctx wd";const sels=[];
 w.parts.forEach(x=>{if(typeof x==="string")p.appendChild(document.createTextNode(x));else{const s=document.createElement("select");s.innerHTML='<option value="">…</option>'+shuffle(x).map(o=>`<option>${esc(o)}</option>`).join("");p.appendChild(s);sels.push({s,a:x[0]})}});m.appendChild(p);
 const b=document.createElement("button");b.className="btn pri";b.textContent="Verificar";m.appendChild(b);const out=document.createElement("div");m.appendChild(out);
 b.onclick=()=>{if(sels.some(x=>!x.s.value)){out.textContent="Completá todos los huecos.";return}
  const nok=sels.filter(x=>x.s.value!==x.a).length,ok=nok===0;b.remove();sels.forEach(x=>{x.s.disabled=true;x.s.classList.add(x.s.value===x.a?"okk":"nok")});
  const xp=award({kind:"words",topic:w.t,title:w.title,correct:ok,firstTry:ok,answer:sels.map(x=>x.s.value).join(" | "),base:20,errs:ok?{}:{concepto:nok}});
  out.appendChild(box(ok?"good":"bad",`<b>${ok?"Correcto":nok+" hueco(s) mal"}</b> (${xp>=0?"+":""}${xp} XP). Correctas: ${esc(sels.map(x=>x.a).join(" / "))}.<br>${esc(w.exp)}`));out.appendChild(nextBtn("Otra",()=>{cur=null;render()}))}}
/* Flujo */
function rFlow(m){if(!cur)cur=genFlow();const F=cur;head(m,"Flujo de fondos","Armá el "+F.v);m.appendChild(box("ctx",`Para cada partida indicá cómo entra en el <b>${F.v}</b>: suma, resta o no entra. Tasa de impuesto ${pct(F.t,0)}. Sin cambios de signo dentro de una partida: los importes están en positivo.`.replace(/<\/?b>/g,"")));m.appendChild(confBar());
 const ch=F.rows.map(()=>null),tb=document.createElement("div");tb.className="flow";
 F.rows.forEach((r,i)=>{const d=document.createElement("div");d.className="frow";d.innerHTML=`<span>${esc(r.l)} <i>${fi(r.a)}</i></span><span class="g"><button data-v="1">Suma</button><button data-v="-1">Resta</button><button data-v="0">No entra</button></span>`;
  d.querySelector(".g").onclick=e=>{const v=e.target.dataset.v;if(v===undefined)return;ch[i]=Number(v);[...d.querySelectorAll("button")].forEach(x=>x.classList.toggle("on",x.dataset.v===v))};tb.appendChild(d)});m.appendChild(tb);
 const b=document.createElement("button");b.className="btn pri";b.textContent="Verificar";m.appendChild(b);const out=document.createElement("div");m.appendChild(out);
 b.onclick=()=>{if(ch.some(x=>x===null)){out.textContent="Falta clasificar partidas.";return}
  const errs={};let n=0;F.rows.forEach((r,i)=>{const rowEl=tb.children[i];if(ch[i]!==r.s){n++;errs[r.e]=(errs[r.e]||0)+1;rowEl.classList.add("bad")}else rowEl.classList.add("good")});
  b.remove();const ok=n===0,tot=F.rows.length;
  const xp=award({kind:"flow",topic:"Flujo de fondos",title:"Flujo "+F.v,correct:ok||n<=1,firstTry:ok,answer:ch.join(","),base:Math.round(30*(tot-n)/tot)+(ok?10:0)||5,errs,miss:n});
  out.appendChild(box(ok?"good":"bad",`<b>${tot-n} de ${tot} bien</b> (${xp>=0?"+":""}${xp} XP).<br>${esc(F.rows.filter((r,i)=>ch[i]!==r.s).map(r=>r.l+": "+(r.s===1?"suma":r.s===-1?"resta":"no entra")).join("; ")||"Sin errores.")}<br>Flujo resultante (suma con signo): ${f(F.tot)}.`));out.appendChild(nextBtn("Otro",()=>{cur=null;render()}))}}
/* Error */
function rErr(m){if(!cur){const a=lf(E);if(!a.length)return emptyLearned(m,"Error");cur=weak(a)}const e=cur;head(m,e.t,e.title);m.appendChild(box("ctx",esc(e.ctx)));m.appendChild(box("meta","Tocá el paso donde está el error."));m.appendChild(confBar());
 const l=document.createElement("div");m.appendChild(l);const out=document.createElement("div");m.appendChild(out);
 e.steps.forEach((s,i)=>{const b=document.createElement("button");b.className="stp";b.textContent=`${i+1}. ${s}`;b.onclick=()=>{[...l.children].forEach(x=>x.disabled=true);const ok=i===e.bad;b.classList.add(ok?"okk":"nok");if(!ok)l.children[e.bad].classList.add("okk");
  const xp=award({kind:"err",topic:e.t,title:e.title,correct:ok,firstTry:ok,answer:String(i+1),base:25,errs:ok?{}:{[e.err]:1}});
  out.appendChild(box(ok?"good":"bad",`<b>${ok?"Correcto":"Incorrecto"}</b> (${xp>=0?"+":""}${xp} XP). ${esc(e.exp)}`));whyBox(out,e.title+". "+e.ctx,e.exp);out.appendChild(nextBtn("Otro",()=>{cur=null;render()}))};l.appendChild(b)})}
/* Ronda rápida */
function rRapid(m){if(!cur)cur={n:0,ok:0,q:shuffle(RQL).slice(0,10)};const R_=cur;head(m,"Ronda rápida","Dirección del efecto");
 if(R_.n>=10){m.appendChild(box("good",`<b>Ronda terminada: ${R_.ok}/10.</b>`));m.appendChild(nextBtn("Nueva ronda",()=>{cur=null;render()}));return}
 const q=R_.q[R_.n];m.appendChild(box("ctx",`${R_.n+1}/10 · ${esc(q[0])} ¿Sube, baja o no cambia?`));m.appendChild(confBar());
 const g=document.createElement("div");g.className="row";RQN.forEach((n,j)=>{const b=document.createElement("button");b.className="btn";b.textContent=n;b.onclick=()=>{const ok=j===q[1];[...g.children].forEach(x=>x.disabled=true);b.classList.add(ok?"okk":"nok");const xp=award({kind:"rapid",topic:"Valor terminal".length&&["Costo de capital","Valor terminal","Flujo de fondos"][R_.n%3],title:"Ronda rápida",correct:ok,firstTry:ok,answer:n,base:10,errs:ok?{}:{dir:1}});if(ok)R_.ok++;R_.n++;m.appendChild(box(ok?"good":"bad",`${ok?"Correcto":"Incorrecto"} (${xp>=0?"+":""}${xp} XP). Era: ${RQN[q[1]].toLowerCase()}.`));m.appendChild(nextBtn("Seguir",render))};g.appendChild(b)});m.appendChild(g)}
/* Teoría */
function rTeo(m){if(!cur){const a=lf(TEO);if(!a.length)return emptyLearned(m,"Teoría");cur=weak(a)}const t=cur;head(m,t.t,t.title);m.appendChild(box("ctx",esc(t.q)));
 const ta=document.createElement("textarea");ta.rows=8;ta.placeholder="Respondé como en el examen. Sé específico con flujo, tasa y supuestos.";m.appendChild(ta);const out=document.createElement("div");m.appendChild(out);
 const b=document.createElement("button");b.className="btn pri";b.textContent="Corregir";m.appendChild(b);
 b.onclick=async()=>{const a=ta.value.trim();if(a.length<40){out.textContent="Desarrollá un poco más (mínimo 40 caracteres).";return}if(!sampleFn){selfGrade(t,a,ta,out,b);return}
  b.disabled=true;out.textContent="Corrigiendo…";
  try{const r=await sampleFn.json(`${TEO_PROMPT}\n\nPregunta: ${t.q}\nReferencia: ${t.ref}\nRespuesta del alumno: ${a}`,{modelTier:"default"});
   const s=Math.max(0,Math.min(2,Number(r.score)||0));conf=null;const xp=award({kind:"teo",topic:t.t,title:t.title,correct:s===2,firstTry:s===2,answer:a,base:40,score:s,errs:s<2&&r.error?{concepto:1}:{}});
   out.innerHTML="";out.appendChild(box(s===2?"good":s===1?"meta":"bad",`<b>${["Incorrecta","Parcial","Completa"][s]}</b> (${xp>=0?"+":""}${xp} XP).<br><b>Bien:</b> ${esc(r.bien||"—")}<br><b>Falta:</b> ${esc(r.falta||"—")}<br><b>Error:</b> ${esc(r.error||"—")}`));
   const det=document.createElement("details");det.innerHTML=`<summary>Referencia</summary><p>${esc(t.ref)}</p>`;out.appendChild(det);out.appendChild(nextBtn("Otra",()=>{cur=null;render()}));b.remove()}catch(e){out.textContent="No se pudo corregir; reintentá.";b.disabled=false}}}
/* Sin corrector (web app fuera de claude.ai): autoevaluación contra la referencia, a mitad de XP. */
function selfGrade(t,a,ta,out,b){ta.disabled=true;b.remove();out.innerHTML="";
 out.appendChild(box("meta","Sin corrector en esta vista. Compará tu respuesta con la referencia y calificate con honestidad: «Completa» solo si nombraste el flujo, la tasa y el supuesto clave."));
 out.appendChild(box("fm","<b>Referencia</b><br>"+esc(t.ref)));const r=document.createElement("div");r.className="row";
 ["Incorrecta","Parcial","Completa"].forEach((nm,s)=>{const x=document.createElement("button");x.className="btn"+(s===2?" pri":"");x.textContent=nm;
  x.onclick=()=>{r.remove();conf=null;const xp=award({kind:"teo",topic:t.t,title:t.title,correct:s===2,firstTry:s===2,answer:"[autoevaluada] "+a,base:20,score:s,errs:s<2?{concepto:1}:{}});
   out.appendChild(box(s===2?"good":s===1?"meta":"bad",`<b>${nm}</b> (${xp>=0?"+":""}${xp} XP, autoevaluada).`));out.appendChild(nextBtn("Otra",()=>{cur=null;render()}))};r.appendChild(x)});out.appendChild(r)}
function optNotes(opts,key,okKey,detail){const d=document.createElement("div");d.className="rb meta";
 d.innerHTML=(detail?`<div><b>Cálculo intermedio:</b> ${esc(detail)}</div>`:"")+"<div><b>De dónde sale cada opción:</b></div>"+opts.map(o=>`<div>${esc(o[key])} — ${o[okKey]===null||o[okKey]===undefined?"<b>correcta</b>":esc(ERRN[o[okKey]]||o[okKey])}</div>`).join("");return d}
function peekBtn(m,g,opts,key,okKey,exp,detail,next){const b=document.createElement("button");b.className="btn";b.textContent="Ver respuesta y cálculo (sin puntos)";
 b.onclick=()=>{b.remove();[...g.children].forEach((x,i)=>{x.disabled=true;if(opts.find(o=>o[key]===x.textContent&&(o[okKey]===null||o[okKey]===undefined)))x.classList.add("okk")});
  const ok=opts.find(o=>o[okKey]===null||o[okKey]===undefined);
  m.appendChild(box("good",`<b>Respuesta: ${esc(ok[key])}</b>${exp?"<br>"+esc(exp):""}`));m.appendChild(optNotes(opts,key,okKey,detail));m.appendChild(nextBtn("Seguir",next))};m.appendChild(b)}
/* Caso cronometrado */
function rCase(m){head(m,"Caso integrador","Caso cronometrado de 25 minutos");
 if(!cur){const b=document.createElement("button");b.className="btn pri";b.textContent="Comenzar caso";m.appendChild(box("ctx","Un caso completo: FCFF a 3 años, costo de capital, valor terminal, EV y equity. Opciones múltiples con distractores clasificados por tipo de error. El tiempo corre."));b.onclick=()=>{cur=Object.assign(genCase(),{i:0,ok:0,errs:{},end:Date.now()+25*60000,t0:Date.now()});render()};m.appendChild(b);return}
 const C=cur;m.appendChild(box("ctx",esc(C.ctx)));const tm=document.createElement("div");tm.className="timer";m.appendChild(tm);
 const tick=()=>{const s=Math.max(0,Math.round((C.end-Date.now())/1000));tm.textContent=`Tiempo: ${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;if(!tm.isConnected)return;if(s>0&&tab==="case"&&cur===C)setTimeout(tick,1000)};tick();
 if(C.i>=C.steps.length){if((C.pk||0)>=C.steps.length){m.appendChild(box("meta","Caso visto en modo estudio: sin puntos."));m.appendChild(nextBtn("Nuevo caso",()=>{cur=null;render()}));return}const xp=award({kind:"case",topic:"Flujo de fondos",title:"Caso integrador",correct:C.ok>=7,firstTry:C.ok===C.steps.length,answer:`${C.ok}/${C.steps.length}`,base:100,errs:C.errs,miss:C.steps.length-C.ok,seq:Math.round((Date.now()-C.t0)/1000)});
  m.appendChild(box(C.ok>=7?"good":"bad",`<b>${C.ok}/${C.steps.length}</b> (${xp>=0?"+":""}${xp} XP). Tiempo: ${Math.round((Date.now()-C.t0)/60000)} min.`));m.appendChild(nextBtn("Nuevo caso",()=>{cur=null;render()}));return}
 const s=C.steps[C.i];const seen=new Set([f(s.a,s.u?3:2)]);const opts=[{s:f(s.a,s.u?3:2),e:null}];s.alts.forEach(x=>{const t=f(x.a,s.u?3:2);if(isFinite(x.a)&&!seen.has(t)){seen.add(t);opts.push({s:t,e:x.e})}});
 m.appendChild(box("meta",`Pregunta ${C.i+1} de ${C.steps.length}. Respondé con tus cálculos (usá la calculadora); ${esc(s.l)}${s.u?" ("+s.u+")":""}.`));m.appendChild(confBar());
 const g=document.createElement("div");g.className="opts";shuffle(opts).forEach(o=>{const b=document.createElement("button");b.className="opt";b.textContent=o.s;b.onclick=()=>{[...g.children].forEach(x=>x.disabled=true);const ok=o.e===null;b.classList.add(ok?"okk":"nok");if(ok)C.ok++;else{C.errs[o.e]=(C.errs[o.e]||0)+1;[...g.children].find(x=>x.textContent===opts[0].s).classList.add("okk")}
  const xp=award({kind:"case",topic:"Flujo de fondos",title:"Caso: "+s.l,correct:ok,firstTry:ok,answer:o.s,base:12,errs:ok?{}:{[o.e]:1}});m.appendChild(box(ok?"good":"bad",`${ok?"Correcto":"Incorrecto"} (${xp>=0?"+":""}${xp} XP). ${ok?"":"Era "+esc(opts[0].s)+". "}`));m.appendChild(optNotes(opts,"s","e",s.d));m.appendChild(nextBtn(C.i+1>=C.steps.length?"Cerrar caso":"Seguir",()=>{C.i++;render()}))};g.appendChild(b)});m.appendChild(g);
 peekBtn(m,g,opts,"s","e",s.l+": "+(opts[0].s),s.d,()=>{C.pk=(C.pk||0)+1;C.i++;render()})}
/* Simulacro */
function rExam(m){head(m,"Simulacro","Examen de opción múltiple");
 if(!cur){m.appendChild(box("ctx","Mezcla de cálculo, errores, completar y dirección. Cada pregunta con tu confianza; al final, calibración y errores por tipo. Los bancos de Apple (Clase 5) y Argentina (Clase 6) están mezclados en los simulacros y tiene su propio examen."));
  {const b=document.createElement("button");b.className="btn pri";b.textContent="Apple Clase 5 (15)";b.onclick=()=>{cur={qs:shuffle(APPLE5).map(c=>Object.assign({},c,{opts:shuffle(c.opts)})),i:0,ok:0,errs:{},cal:{sOk:0,sN:0,dOk:0,dN:0},t0:Date.now()};render()};m.appendChild(b)}
  {const b=document.createElement("button");b.className="btn pri";b.textContent="Argentina Clase 6 (15)";b.onclick=()=>{cur={qs:shuffle(C6).map(c=>Object.assign({},c,{opts:shuffle(c.opts)})),i:0,ok:0,errs:{},cal:{sOk:0,sN:0,dOk:0,dN:0},t0:Date.now()};render()};m.appendChild(b)}
  [15,30].forEach(n=>{const b=document.createElement("button");b.className="btn pri";b.textContent=n+" preguntas";b.onclick=()=>{cur={qs:buildExam(n),i:0,ok:0,errs:{},cal:{sOk:0,sN:0,dOk:0,dN:0},t0:Date.now()};render()};m.appendChild(b)});return}
 const X=cur;if(X.i>=X.qs.length){if((X.pk||0)>=X.qs.length){m.appendChild(box("meta","Simulacro visto en modo estudio: sin puntos."));m.appendChild(nextBtn("Nuevo simulacro",()=>{cur=null;render()}));return}const pc=Math.round(X.ok/X.qs.length*100);
  const xp=award({kind:"exam",topic:"Múltiplos y equity",title:"Simulacro "+X.qs.length,correct:pc>=60,firstTry:pc>=80,answer:X.ok+"/"+X.qs.length,base:X.qs.length*5,errs:X.errs,miss:X.qs.length-X.ok,cal:X.cal,seq:Math.round((Date.now()-X.t0)/1000)});
  const c=X.cal;m.appendChild(box(pc>=60?"good":"bad",`<b>${X.ok}/${X.qs.length} (${pc}%)</b> (${xp>=0?"+":""}${xp} XP).<br>Seguro: ${c.sOk}/${c.sN} · Dudo: ${c.dOk}/${c.dN}.<br>Errores: ${esc(Object.entries(X.errs).map(([k,v])=>(ERRN[k]||k)+" "+v).join(", ")||"ninguno")}.`));m.appendChild(nextBtn("Nuevo simulacro",()=>{cur=null;render()}));return}
 const q=X.qs[X.i];m.appendChild(box("meta",`${X.i+1}/${X.qs.length} · ${esc(q.t)}`));m.appendChild(box("ctx",esc(q.q)));
 let cf=null;const cb=confBar();cb.addEventListener("click",e=>{const c=e.target.dataset&&e.target.dataset.c;if(c)cf=cf===c?null:c});m.appendChild(cb);
 const g=document.createElement("div");g.className="opts";q.opts.forEach(o=>{const b=document.createElement("button");b.className="opt";b.textContent=o.s;b.onclick=()=>{[...g.children].forEach(x=>x.disabled=true);const ok=o.err===null;b.classList.add(ok?"okk":"nok");if(!ok)[...g.children][q.opts.findIndex(z=>z.err===null)].classList.add("okk");
  if(ok)X.ok++;else X.errs[o.err]=(X.errs[o.err]||0)+1;if(cf==="s"){X.cal.sN++;if(ok)X.cal.sOk++}else if(cf==="d"){X.cal.dN++;if(ok)X.cal.dOk++}
  conf=cf;const xp=award({kind:"mc",topic:q.t,title:q.title,correct:ok,firstTry:ok,answer:o.s,base:8,errs:ok?{}:{[o.err]:1}});
  m.appendChild(box(ok?"good":"bad",`${ok?"Correcto":"Incorrecto"} (${xp>=0?"+":""}${xp} XP). ${esc(q.exp)}`));if(q.opts.length>=3)m.appendChild(optNotes(q.opts,"s","err"));m.appendChild(nextBtn("Seguir",()=>{X.i++;render()}))};g.appendChild(b)});m.appendChild(g);
 peekBtn(m,g,q.opts,"s","err",q.exp,"",()=>{X.pk=(X.pk||0)+1;X.i++;render()})}

/* ===== Final: 30 preguntas, 100 pts ===== */
const fp=x=>String(Math.round(x*100)/100).replace(".",",");
function rFinal(m){head(m,"Final",cur&&cur.real?(cur.real===E2025.n?"Final 2025: 10 ejercicios × 10 = 100 pts":"Final real del 09/12/2026: 20 teóricas × 2,75 + 5 prácticas × 9 = 100 pts"):"Examen final: 20 de cálculo × 4 + 10 conceptuales × 2 = 100 pts");
 if(!cur){m.appendChild(box("ctx","Réplica del formato del final del 11/12/2020: 20 preguntas de cálculo (respuesta numérica, 4 pts) y 10 conceptuales (opción múltiple, 2 pts). Números nuevos en cada intento. Duración de referencia: 2 horas. Al terminar ves puntaje, calibración y errores por tipo."));
  m.appendChild(nextBtn("Empezar (respuesta numérica)",()=>{cur={fin:true,qs:buildFinal(),i:0,pts:0,ok:0,errs:{},cal:{sOk:0,sN:0,dOk:0,dN:0},t0:Date.now()};render()}));
  m.appendChild(nextBtn("Empezar con opciones «≈» (como los mini-tests)",()=>{cur={fin:true,ax:true,qs:buildFinal(true),i:0,pts:0,ok:0,errs:{},cal:{sOk:0,sN:0,dOk:0,dN:0},t0:Date.now()};render()}));
  m.appendChild(nextBtn("Final real del 09/12/2026 (25 preguntas, tal cual)",()=>{cur={fin:true,real:F0912.n,qs:F0912.qs.map(q=>Object.assign({},q)),i:0,pts:0,ok:0,errs:{},cal:{sOk:0,sN:0,dOk:0,dN:0},t0:Date.now()};render()}));
  m.appendChild(nextBtn("Final 2025 resuelto (10 ejercicios × 10 pts)",()=>{cur={fin:true,real:E2025.n,qs:E2025.qs.map(q=>Object.assign({},q)),i:0,pts:0,ok:0,errs:{},cal:{sOk:0,sN:0,dOk:0,dN:0},t0:Date.now()};render()}));
  m.appendChild(box("meta","Las 16 de cálculo cambian de números en cada intento; 4 de cálculo y 4 conceptuales salen del Banco de clases (prioriza las que no hiciste o fallaste). Con «≈», cada cálculo tiene 4 opciones redondeadas a unas 3 cifras: elegí la más cercana a tu resultado."));return}
 const X=cur;
 if(X.i>=X.qs.length){const pts=Math.round(X.pts*100)/100,xp=award({kind:"final",topic:"Múltiplos y equity",title:X.real||"Final 30",correct:pts>=60,firstTry:pts>=80,answer:pts+"/100",base:60,errs:X.errs,miss:X.qs.length-X.ok,cal:X.cal,score:pts,seq:Math.round((Date.now()-X.t0)/1000)});
  const c=X.cal,mn=Math.round((Date.now()-X.t0)/60000);
  m.appendChild(box(pts>=60?"good":"bad",`<b>${fp(pts)}/100</b> (${X.ok}/${X.qs.length} correctas) · ${mn} min (${xp>=0?"+":""}${xp} XP).<br>Seguro: ${c.sOk}/${c.sN} · Dudo: ${c.dOk}/${c.dN}.<br>Errores: ${esc(Object.entries(X.errs).map(([k,v])=>(ERRN[k]||k)+" "+v).join(", ")||"ninguno")}.`));
  m.appendChild(nextBtn("Nuevo final",()=>{cur=null;render()}));return}
 const q=X.qs[X.i],el=Math.floor((Date.now()-X.t0)/60000);
 m.appendChild(box("meta",`${X.real?esc(X.real)+" · ":""}${X.i+1}/${X.qs.length} · ${fp(q.pts)} pts · ${esc(q.t)} · ${el} min de 120 · puntaje ${fp(X.pts)}`));
 let cf=null;const cb=confBar();cb.addEventListener("click",e=>{const c=e.target.dataset&&e.target.dataset.c;if(c)cf=cf===c?null:c});
 const done=(ok,err,txt)=>{if(ok){X.ok++;X.pts+=q.pts}else X.errs[err]=(X.errs[err]||0)+1;
  if(cf==="s"){X.cal.sN++;if(ok)X.cal.sOk++}else if(cf==="d"){X.cal.dN++;if(ok)X.cal.dOk++}
  m.appendChild(box(ok?"good":"bad",`${ok?"Correcto: +"+fp(q.pts)+" pts":"Incorrecto: 0 pts"}. ${txt}`));m.appendChild(nextBtn("Seguir",()=>{X.i++;render()}))};
 if(q.kind==="num"){const I=q.I,s=I.steps[q.fin];m.appendChild(box("ctx",esc(I.ctx)+"\n"+esc(I.q)));m.appendChild(cb);
  const r=document.createElement("div");r.className="row";r.innerHTML='<input class="ans" inputmode="decimal" placeholder="Respuesta'+(s.u?" ("+s.u+")":"")+'" autocomplete="off"><button class="btn pri chk">Responder</button><button class="btn pst">Pegar de la calc.</button>';m.appendChild(r);
  const inp=r.querySelector(".ans");inp.focus();r.querySelector(".pst").onclick=()=>{inp.value=window._ans!==undefined?String(window._ans).replace(".",","):inp.value};
  const go=()=>{const v=num(inp.value);if(!isFinite(v)){toast("Ingresá un número");return}inp.disabled=true;r.querySelectorAll("button").forEach(b=>b.disabled=true);
   const ok=closeTo(v,s.a,0.015);conf=cf;award({kind:"calc",topic:q.t,title:q.title,correct:ok,firstTry:ok,answer:inp.value,base:6,errs:ok?{}:{concepto:1}});
   done(ok,"concepto",`Respuesta: ${f(s.a,2)}${s.u||""}. ${esc(I.exp)}`)};
  r.querySelector(".chk").onclick=go;inp.onkeydown=e=>{if(e.key==="Enter")go()};return}
 m.appendChild(box("ctx",esc(q.q)));m.appendChild(cb);
 const g=document.createElement("div");g.className="opts";q.opts.forEach(o=>{const b=document.createElement("button");b.className="opt";b.textContent=o.s;b.onclick=()=>{[...g.children].forEach(x=>x.disabled=true);const ok=o.err===null;b.classList.add(ok?"okk":"nok");if(!ok)[...g.children][q.opts.findIndex(z=>z.err===null)].classList.add("okk");
  conf=cf;award({kind:"mc",topic:q.t,title:q.title,correct:ok,firstTry:ok,answer:o.s,base:8,errs:ok?{}:{[o.err]:1}});done(ok,o.err,esc(q.exp))};g.appendChild(b)});m.appendChild(g)}

/* ===== Banco de clases: preguntas de examen de las clases 1 a 5 ===== */
let bkF={c:"",t:"",e:""};const bkSkip=new Set();
function bkList(){return BANKV.filter(q=>(!bkF.c||(q.src?q.src===bkF.c:String(q.clase)===bkF.c))&&(!bkF.t||q.tipo===bkF.t))}
function bkNextV(){const last=bkLast(),L=bkList().filter(q=>!bkSkip.has(q.id)),nw=L.filter(q=>!last[q.id]),bad=L.filter(q=>last[q.id]&&!last[q.id].correct);
 if(bkF.e==="bad")return bad[0]||null;if(bkF.e==="new")return nw[0]||null;return nw[0]||bad[0]||(L.length?L[Math.floor(Math.random()*L.length)]:null)}
function rBank(m){head(m,"Banco de clases",`Finales reales (09/12/2026 y 2025) y preguntas de examen de las clases 1 a 5 (${BANKV.length})`);
 const fl=document.createElement("div");fl.className="row";
 const sel=(k,opts,lab)=>{const s=document.createElement("select");s.setAttribute("aria-label",lab);s.innerHTML=opts.map(([v,l])=>`<option value="${v}"${bkF[k]===v?" selected":""}>${esc(l)}</option>`).join("");s.onchange=()=>{bkF[k]=s.value;bkSkip.clear();cur=null;render()};fl.appendChild(s)};
 sel("c",[["","Todas las clases"],["F0912","Final 09/12/2026"],["E2025","Final 2025"],["1","Clase 1"],["2","Clase 2"],["3","Clase 3"],["4","Clase 4"],["5","Clase 5"]],"Clase");
 sel("t",[["","Teóricas y prácticas"],["teorica","Solo teóricas"],["practica","Solo prácticas"]],"Tipo");
 sel("e",[["","En orden: nuevas, después falladas"],["new","Solo las que no hice"],["bad","Solo las que fallé"]],"Cuáles");m.appendChild(fl);
 const last=bkLast(),L=bkList(),dn=L.filter(q=>last[q.id]),first={};logs.forEach(r=>{if(r.kind==="bank"&&r.qid&&(!first[r.qid]||r.at<first[r.qid].at))first[r.qid]=r});
 m.appendChild(box("meta",`Hechas ${dn.length} de ${L.length} · bien la primera vez ${dn.filter(q=>first[q.id]&&first[q.id].correct).length} · falladas en el último intento ${dn.filter(q=>!last[q.id].correct).length}`));
 if(!cur){const q=bkNextV();if(!q){m.appendChild(box("good",bkF.e==="bad"?"<b>No te queda ninguna fallada</b> con este filtro.":"<b>Hiciste todas</b> las de este filtro."));if(bkSkip.size)m.appendChild(nextBtn("Volver a las que salteaste",()=>{bkSkip.clear();render()}));return}
  cur={bq:q,ord:shuffle(q.opts.map((o,j)=>j))}}
 const C=cur,q=C.bq;
 m.appendChild(box("meta",`${q.src?SRCN[q.src]+" · "+(q.src==="E2025"?"ejercicio ":"pregunta ")+q.id.slice(1):"Clase "+q.clase} · ${q.tipo==="practica"?"Práctica":"Teórica"} · ${esc(q.tema)}${q.tema!==q.t?" · "+esc(q.t):""}`));m.appendChild(box("ctx",esc(q.q)));
 const cb=confBar();m.appendChild(cb);
 const g=document.createElement("div"),kc=C.ord.findIndex(j=>q.opts[j].err===null);g.className="opts";
 const fin=(html,cls)=>{[...g.children].forEach(x=>x.disabled=true);g.children[kc].classList.add("okk");m.appendChild(box(cls,html));m.appendChild(nextBtn("Siguiente",()=>{cur=null;render()}))};
 C.ord.forEach((j,k)=>{const o=q.opts[j],b=document.createElement("button");b.className="opt";b.textContent=`${"abcde"[k]}) ${o.s}`;
  b.onclick=()=>{if(C.done)return;C.done=1;pk.remove();const ok=o.err===null;if(!ok)b.classList.add("nok");
   const xp=award({kind:"bank",topic:q.t,title:`${q.src?SRCN[q.src]:"Clase "+q.clase} · ${q.tema}`,correct:ok,firstTry:ok,answer:b.textContent,base:q.tipo==="practica"?10:8,errs:ok?{}:{concepto:1},qid:q.id});
   fin(`${ok?"<b>Correcto</b>":"<b>Incorrecto.</b> Era "+esc(g.children[kc].textContent)+"."} (${xp>=0?"+":""}${xp} XP)<br>${esc(q.exp)}`,ok?"good":"bad")};g.appendChild(b)});m.appendChild(g);
 const pk=document.createElement("button");pk.className="btn";pk.textContent="Ver respuesta (sin puntos; vuelve más tarde)";pk.onclick=()=>{if(C.done)return;C.done=1;pk.remove();bkSkip.add(q.id);fin(`<b>Respuesta: ${esc(g.children[kc].textContent)}</b><br>${esc(q.exp)}`,"meta")};m.appendChild(pk)}

/* ===== Quick Tests ===== */
function rQuick(m){head(m,"Quick Tests","Los 4 Quick Tests del curso + variantes con números nuevos");
 if(!cur){m.appendChild(box("ctx","Original: los 13 ejercicios tal cual, con sus opciones y la solución paso a paso. Variante: mismo tipo de ejercicio con números nuevos (opciones recalculadas). Cada pregunta con tu confianza; al final, calibración y errores por tipo."));
  QT.forEach((T,ti)=>{const r=document.createElement("div");r.className="row";
   [["Original",0],["Variante nueva",1]].forEach(([lb,v])=>{const b=document.createElement("button");b.className="btn pri";b.textContent=T.n+" · "+lb+" ("+T.qs.length+")";
    b.onclick=()=>{const qs=v?QTV[ti].map(k=>MCB[k]()):T.qs.map(q=>Object.assign({},q));cur={qt:T.n+(v?" var":""),qs,i:0,ok:0,errs:{},cal:{sOk:0,sN:0,dOk:0,dN:0},t0:Date.now()};render()};r.appendChild(b)});m.appendChild(r)});
  {const r=document.createElement("div"),b=document.createElement("button");r.className="row";b.className="btn pri";b.textContent=MT4.n+" · Original ("+MT4.qs.length+")";
   b.onclick=()=>{cur={qt:MT4.n,qs:MT4.qs.map(q=>Object.assign({},q)),i:0,ok:0,errs:{},cal:{sOk:0,sN:0,dOk:0,dN:0},t0:Date.now()};render()};r.appendChild(b);m.appendChild(r)}
  {const d=box("meta","Mini-test 4 (06/11): leases, valor terminal, deuda neta y tax shield, APV, moneda y tasa, pentágono y múltiplos. Las mismas 7 preguntas están en Banco, clases 4 y 5, para repetirlas con las opciones mezcladas.");m.appendChild(d)}return}
 const X=cur;
 if(X.i>=X.qs.length){const pc=Math.round(X.ok/X.qs.length*100),xp=award({kind:"quick",topic:X.qs[0].t,title:X.qt,correct:pc>=60,firstTry:pc>=80,answer:X.ok+"/"+X.qs.length,base:X.qs.length*6,errs:X.errs,miss:X.qs.length-X.ok,cal:X.cal,score:pc,seq:Math.round((Date.now()-X.t0)/1000)}),c=X.cal;
  m.appendChild(box(pc>=60?"good":"bad",`<b>${X.ok}/${X.qs.length} (${pc}%)</b> (${xp>=0?"+":""}${xp} XP).<br>Seguro: ${c.sOk}/${c.sN} · Dudo: ${c.dOk}/${c.dN}.<br>Errores: ${esc(Object.entries(X.errs).map(([k,v])=>(ERRN[k]||k)+" "+v).join(", ")||"ninguno")}.`));m.appendChild(nextBtn("Otro Quick Test",()=>{cur=null;render()}));return}
 const q=X.qs[X.i];m.appendChild(box("meta",`${esc(X.qt)} · ${X.i+1}/${X.qs.length} · ${esc(q.t)}`));m.appendChild(box("ctx",esc(q.q)));
 let cf=null;const cb=confBar();cb.addEventListener("click",e=>{const c=e.target.dataset&&e.target.dataset.c;if(c)cf=cf===c?null:c});m.appendChild(cb);
 const g=document.createElement("div");g.className="opts";q.opts.forEach(o=>{const b=document.createElement("button");b.className="opt";b.textContent=o.s;b.onclick=()=>{[...g.children].forEach(x=>x.disabled=true);const ok=o.err===null;b.classList.add(ok?"okk":"nok");if(!ok)[...g.children][q.opts.findIndex(z=>z.err===null)].classList.add("okk");
  if(ok)X.ok++;else X.errs[o.err]=(X.errs[o.err]||0)+1;if(cf==="s"){X.cal.sN++;if(ok)X.cal.sOk++}else if(cf==="d"){X.cal.dN++;if(ok)X.cal.dOk++}
  conf=cf;const xp=award({kind:"mc",topic:q.t,title:q.title,correct:ok,firstTry:ok,answer:o.s,base:8,errs:ok?{}:{[o.err]:1}});
  m.appendChild(box(ok?"good":"bad",`${ok?"Correcto":"Incorrecto"} (${xp>=0?"+":""}${xp} XP). ${esc(q.exp)}`));if(q.opts.length>=3&&!q.orig)m.appendChild(optNotes(q.opts,"s","err"));m.appendChild(nextBtn("Seguir",()=>{X.i++;render()}))};g.appendChild(b)});m.appendChild(g)}

/* ===== Práctica Complementaria II ===== */
function rPc2(m){head(m,"Práctica Complementaria II","21 ejercicios (Gschwind): originales y variantes");
 m.appendChild(box("ctx","Cada ejercicio tiene el original (números del PDF) y una variante con números nuevos. Los ejercicios 1 y 2 (V/F y elección de proyectos) van como preguntas de opción múltiple. El PDF no trae soluciones: las resolví yo y, donde el enunciado es ambiguo, la explicación lo aclara."));
 const b0=document.createElement("button");b0.className="btn pri";b0.textContent="Ej. 1 y 2: V/F y proyectos (7 preguntas)";
 b0.onclick=()=>{tab="quick";cur={qt:"Práctica II · 1 y 2",qs:PC2MC.map(q=>Object.assign({},q)),i:0,ok:0,errs:{},cal:{sOk:0,sN:0,dOk:0,dN:0},t0:Date.now()};nav();render()};m.appendChild(b0);
 Object.keys(G).filter(k=>G[k].pr).sort((x,y)=>parseInt(x.slice(2))-parseInt(y.slice(2))).forEach(k=>{
  const r=document.createElement("div");r.className="row";const l=document.createElement("span");l.className="small";l.textContent=G[k].title.replace("P-II ","Ej. ");r.appendChild(l);
  [["Original","orig"],["Variante","gen"]].forEach(([lb,fn])=>{const b=document.createElement("button");b.className="btn";b.textContent=lb;b.onclick=()=>{tab="calc";cur={k,I:G[k][fn](),i:0,tr:0,hints:0,fail:0,first:true,errs:{}};nav();render()};r.appendChild(b)});m.appendChild(r)})}
/* ===== Misiones y logros ===== */
const hsh=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
const byDay=()=>logs.filter(r=>new Date(r.at).toDateString()===new Date().toDateString()&&!["mission","ach"].includes(r.kind));
const MIS=[
 {id:"m1",n:"Resolvé 5 cálculos",p:()=>byDay().filter(r=>r.kind==="calc"&&r.correct).length,g:5},
 {id:"m2",n:"Encontrá 3 errores",p:()=>byDay().filter(r=>r.kind==="err"&&r.correct).length,g:3},
 {id:"m3",n:"Una ronda rápida de 10",p:()=>byDay().filter(r=>r.kind==="rapid").length,g:10},
 {id:"m4",n:"Escribí 1 respuesta de teoría",p:()=>byDay().filter(r=>r.kind==="teo").length,g:1},
 {id:"m5",n:"Armá 3 flujos o ecuaciones",p:()=>byDay().filter(r=>(r.kind==="flow"||r.kind==="build")).length,g:3},
 {id:"m6",n:"Hacé 8 preguntas de simulacro",p:()=>byDay().filter(r=>r.kind==="mc"||r.kind==="case").length,g:8},
 {id:"m8",n:"Completá una lección",p:()=>byDay().filter(r=>r.kind==="lesson").length,g:1},
 {id:"m7",n:"Combo de 5 aciertos",p:()=>Math.min(5,bestStreak),g:5}];
function missionsFor(){const d=today(),a=[...MIS],o=[];for(let i=0;o.length<3;i++){const k=hsh(d+i)%a.length;o.push(a.splice(k,1)[0])}return o}
function checkMissions(){const d=today(),ms=missionsFor();let all=true;
 ms.forEach(x=>{const cid="m:"+d+":"+x.id;if(x.p()>=x.g){if(!logs.some(r=>r.cid===cid)){save({cid,kind:"mission",topic:"",title:x.n,correct:true,firstTry:true,answer:"",xp:100,at:Date.now()});toast("Misión cumplida: +100 XP")}}else all=false});
 const ca="m:"+d+":all";if(all&&!logs.some(r=>r.cid===ca)){save({cid:ca,kind:"mission",topic:"",title:"Tres misiones",correct:true,firstTry:true,answer:"",xp:150,at:Date.now()});toast("Tres misiones: +150 XP");confetti()}}
const real=()=>logs.filter(r=>!NOREAL.includes(r.kind));
function masteryOf(t){const l=real().filter(r=>r.topic===t).slice(-10);return l.length>=5&&l.filter(r=>r.correct).length/l.length>=0.8}
const ACH=[
 {id:"a1",n:"Primer acierto",t:()=>real().some(r=>r.correct)},
 {id:"a2",n:"Combo de 10 aciertos",t:()=>bestStreak>=10},
 {id:"d1",n:"Racha de 3 días",t:()=>dstat().streak>=3},
 {id:"d2",n:"Racha de 7 días",t:()=>dstat().streak>=7},
 {id:"d3",n:"Racha de 30 días",t:()=>dstat().streak>=30},
 {id:"d4",n:"7 días de meta cumplida",t:()=>dstat().metDays>=7},
 {id:"a3",n:"50 ejercicios",t:()=>real().length>=50},
 {id:"a4",n:"Dominio de un tema (80% de los últimos 10)",t:()=>TOPICS.some(masteryOf)},
 {id:"a5",n:"Calibración: 20 'Seguro' con 85%",t:()=>{const s=logs.filter(r=>r.conf==="s");return s.length>=20&&s.filter(r=>r.correct).length/s.length>=0.85}},
 {id:"a6",n:"Caso completo con 7 o más",t:()=>real().some(r=>r.kind==="case"&&r.title==="Caso integrador"&&r.correct)},
 {id:"a7",n:"Teoría completa",t:()=>real().some(r=>r.kind==="teo"&&r.score===2)},
 {id:"a8",n:"Probaste 6 modos",t:()=>new Set(real().map(r=>r.kind)).size>=6},
 {id:"b1",n:"Primera lección completada",t:()=>LES.some(l=>starsOf(l.id)>0)},
 {id:"b2",n:"Cinco lecciones completadas",t:()=>LES.filter(l=>starsOf(l.id)>0).length>=5},
 {id:"b3",n:"Camino completo",t:()=>LES.every(l=>starsOf(l.id)>0)},
 {id:"b4",n:"Tres lecciones con 3 estrellas",t:()=>LES.filter(l=>starsOf(l.id)===3).length>=3},
 {id:"c2",n:"Los 4 Quick Tests originales con 100%",t:()=>QT.every(T=>real().some(r=>r.kind==="quick"&&r.title===T.n&&r.score===100))},
 {id:"c1",n:"Final con 80 o más",t:()=>real().some(r=>r.kind==="final"&&r.score>=80)},
 {id:"a9",n:"Simulacro de 30 con 80%",t:()=>real().some(r=>r.kind==="exam"&&r.title==="Simulacro 30"&&r.firstTry)}];
function checkAch(){ACH.forEach(a=>{const cid="a:"+a.id;if(!logs.some(r=>r.cid===cid)&&a.t()){save({cid,kind:"ach",topic:"",title:a.n,correct:true,firstTry:true,answer:"",xp:50,at:Date.now()});toast("Logro: "+a.n+" (+50 XP)");confetti()}})}
/* ===== Progreso ===== */
function rProg(m){head(m,"Estado","Progreso");const n=curLvl();
 m.appendChild(box("ctx",`<b>${n?LN[n-1]:"Sin rango"}</b> · ${xpTotal()} XP · próximo nivel en ${n>=20?"—":TH(n+1)-xpTotal()} XP.<br>Datos: ${dbOk?"guardados en la base":"solo en esta sesión"}.`.replace(/<\/?b>/g,"")));
 m.appendChild(goalCard());
 const ms=missionsFor(),d=today();let h="<h3>Misiones de hoy</h3>";ms.forEach(x=>{const done=logs.some(r=>r.cid==="m:"+d+":"+x.id);h+=`<div class="mi ${done?"done":""}">${esc(x.n)} <i>${Math.min(x.g,x.p())}/${x.g}${done?" · hecha":""}</i></div>`});
 m.appendChild(box("",h));
 let t="<h3>Dominio por tema (últimos 10)</h3>";TOPICS.forEach(tp=>{const l=real().filter(r=>r.topic===tp).slice(-10),p=l.length?Math.round(l.filter(r=>r.correct).length/l.length*100):null;t+=`<div class="mi">${esc(tp)} <i>${p===null?"sin datos":p+"% de "+l.length+(masteryOf(tp)?" · dominado":"")}</i></div>`});m.appendChild(box("",t));
 const ec={};real().forEach(r=>{if(r.errs)for(const k in r.errs)ec[k]=(ec[k]||0)+r.errs[k]});
 let e="<h3>Cuaderno de errores</h3>"+(Object.keys(ec).length?Object.entries(ec).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="mi">${esc(ERRN[k]||k)} <i>${v}</i></div>`).join(""):"<div class='mi'>Sin errores registrados.</div>");m.appendChild(box("",e));
 const sg=logs.filter(r=>r.conf==="s"),dd=logs.filter(r=>r.conf==="d"),pc=a=>a.length?Math.round(a.filter(r=>r.correct).length/a.length*100)+"% de "+a.length:"sin datos";
 m.appendChild(box("",`<h3>Calibración</h3><div class="mi">Seguro <i>${pc(sg)}</i></div><div class="mi">Dudo <i>${pc(dd)}</i></div><small>Ideal: Seguro ≥ 85%.</small>`));
 m.appendChild(box("",`<h3>Logros</h3>`+ACH.map(a=>`<div class="mi ${logs.some(r=>r.cid==="a:"+a.id)?"done":""}">${esc(a.n)}</div>`).join("")))}
function goalCard(){const d=dstat(),w=box("",`<h3>Racha y meta diaria</h3><div class="mi">Racha <i>🔥 ${d.streak} ${d.streak===1?"día":"días"}</i></div><div class="mi">Hoy <i>${d.today}/${d.goal} XP${d.done?" · cumplida":""}</i></div><div class="mi">Días con meta cumplida <i>${d.metDays}</i></div><div class="mi">Congelador <i>${d.freezeReady?"🧊 disponible":"se gana con 5 de 7 días cumplidos"}</i></div>
 <div class="small">Últimos 14 días:</div><div class="cal">${d.cal.map(c=>{const t={met:"✓",frozen:"🧊",today:"hoy",miss:"·"}[c.s],dd=c.k.split("-");return `<span class="c ${c.s}" title="${dd[2]}/${dd[1]}: ${c.xp} XP">${dd[2]}<b>${t}</b></span>`}).join("")}</div>
 <div class="small">Meta diaria (XP ganado por día; los errores no restan para la meta):</div>`);
 const r=document.createElement("div");r.className="row goal";GOALS.forEach(g=>{const b=document.createElement("button");b.className="btn"+(g===d.goal?" on":"");b.textContent=g+" XP"+(g===20?" · tranqui":g===40?" · normal":" · intenso");b.setAttribute("aria-pressed",g===d.goal);b.onclick=()=>setGoal(g);r.appendChild(b)});w.appendChild(r);
 w.appendChild(box("meta","Cambiar la meta recalcula la racha con la meta nueva (también los días pasados). Los congeladores ya usados se mantienen."));return w}
/* ===== Calculadora ===== */
(function(){const inp=$("#cin"),out=$("#cout"),hist=$("#chist");let ans=0,H=[];
 const fmt=v=>{let s=Number(v.toPrecision(10)).toLocaleString("es-AR",{maximumFractionDigits:8});return s};
 function ins(t){const s=inp.selectionStart??inp.value.length,e=inp.selectionEnd??s;inp.value=inp.value.slice(0,s)+t+inp.value.slice(e);const p=s+t.length;inp.setSelectionRange(p,p);live()}
 function parse(){let s=inp.value.trim();if(!s)return null;
  s=s.replace(/Ans/g,"("+ans+")").replace(/,/g,".").replace(/[−–×]/g,m=>m==="×"?"*":"-").replace(/÷/g,"/").replace(/\^/g,"**").replace(/(\d+(?:\.\d+)?)%/g,"($1/100)").replace(/\bln\(/g,"Math.log(").replace(/\bexp\(/g,"Math.exp(").replace(/\bsqrt\(/g,"Math.sqrt(");
  if(/[^0-9+\-*/().\sMathlogexpsqrt]/.test(s.replace(/Math\.(log|exp|sqrt)/g,"")))return NaN;
  let o=(s.match(/\(/g)||[]).length-(s.match(/\)/g)||[]).length;while(o-->0)s+=")";
  try{const v=Function('"use strict";return ('+s+')')();return isFinite(v)?v:NaN}catch(e){return NaN}}
 function live(){const v=parse();out.textContent=v===null?"":isNaN(v)?"…":"= "+fmt(v);return v}
 function equals(){const v=live();if(v===null||isNaN(v))return;ans=v;window._ans=v;H.unshift({e:inp.value,v});H=H.slice(0,6);drawH();inp.value="";out.textContent="= "+fmt(v)}
 function drawH(){hist.innerHTML="";H.forEach(h=>{const b=document.createElement("button");b.textContent=fmt(h.v);b.title=h.e;b.dataset.v=h.v;hist.appendChild(b)})}
 hist.addEventListener("click",e=>{const v=e.target.dataset&&e.target.dataset.v;if(v!==undefined){ans=Number(v);window._ans=ans;ins("Ans")}});
 $("#ckeys").addEventListener("pointerdown",e=>e.preventDefault());
 $("#ckeys").addEventListener("click",e=>{const k=e.target.dataset&&e.target.dataset.k;if(!k)return;
  if(k==="clr"){inp.value="";out.textContent=""}else if(k==="del"){const s=inp.selectionStart??inp.value.length;if(s>0){inp.value=inp.value.slice(0,s-1)+inp.value.slice(inp.selectionEnd??s);inp.setSelectionRange(s-1,s-1);live()}}
  else if(k==="eq")equals();else ins(k==="."?",":k==="*"?"×":k==="/"?"÷":k==="-"?"−":k)});
 inp.addEventListener("input",live);inp.addEventListener("keydown",e=>{if(e.key==="Enter")equals()});
 $("#cpaste").onclick=()=>{let v=parse();if(v===null||isNaN(v))v=window._ans;if(v===undefined)return;const t=document.querySelector("input.ans");if(t){t.value=String(Number(v.toPrecision(10))).replace(".",",");t.focus()}else toast("No hay campo de respuesta activo")};
 $("#cbtn").onclick=()=>$("#calc").classList.toggle("open")})();
/* ===== Aprender / Entrenar ===== */
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const LES=[
{id:"fisher",ic:"💱",n:"Moneda y tasa: Fisher",topic:"Moneda y país",gk:["fisher"],mk:["fisher"],
 intro:"Antes de calcular nada: el flujo y la tasa tienen que hablar el mismo idioma. Misma moneda y mismo carácter (nominal o real).",
 pts:["Flujo en pesos nominales → tasa en pesos nominales. Flujo en dólares → tasa en dólares.","Por paridad de inflación, valuar en pesos o en dólares da lo mismo medido al tipo de cambio spot.","La inflación cruza de una moneda a la otra con el cociente (1 + π$)/(1 + π_USD)."],
 fm:["(1 + k$) = (1 + k_USD) · (1 + π$) / (1 + π_USD)","Depreciación esperada = (1 + π$)/(1 + π_USD) − 1","(1 + real) = (1 + nominal) / (1 + π)"],
 trap:"Se multiplica, no se suma. Sumar tasas subestima el costo cuando la inflación es alta; restar la inflación para llegar a la tasa real sobreestima.",ex:"fisher"},
{id:"capm",ic:"📈",n:"Costo del equity: CAPM",topic:"Costo de capital",gk:["capm","crp"],mk:["capm","crp"],
 intro:"El accionista exige retorno por el riesgo que no puede diversificar. Ese riesgo se mide con beta.",
 pts:["k_e = tasa libre de riesgo + beta × prima de mercado (ERP).","Blume acerca el beta de regresión a 1: β_aj = 0,67·β + 0,33.","El riesgo país se suma una sola vez, ponderado por la exposición λ de la empresa; si ya está en los flujos, no va en la tasa."],
 fm:["k_e = r_f + β·ERP + λ·CRP","β_aj = 0,67·β + 0,33","CRP = spread soberano × (σ acciones / σ bonos)"],
 trap:"Riesgo país duplicado (en tasa y en flujos) o aplicado a toda la tasa sin ponderar por exposición.",ex:"capm"},
{id:"hamada",ic:"⚖️",n:"Beta y apalancamiento: Hamada",topic:"Costo de capital",gk:["hamada"],mk:["hamada"],
 intro:"El beta observado mezcla riesgo del negocio y riesgo financiero. Se separa, y se vuelve a armar con la estructura de tu empresa.",
 pts:["Desapalancar la comparable con su D/E de mercado.","Reapalancar con el D/E objetivo de la empresa que valuás.","La deuda aporta escudo fiscal: por eso aparece (1 − t)."],
 fm:["β_U = β_L / [1 + (1 − t)·D/E]","β_L = β_U · [1 + (1 − t)·D/E]"],
 trap:"D/E contable en lugar de D/E de mercado. Además, Hamada supone deuda constante: con D/E constante cambia la fórmula (verificá la convención de la cátedra).",ex:"hamada"},
{id:"wacc",ic:"🧮",n:"WACC",topic:"Costo de capital",gk:["wacc","circ"],mk:["wacc"],
 intro:"El WACC es el costo del capital operativo: promedio de lo que cuesta el equity y la deuda, ponderado por valores de mercado.",
 pts:["Pesos: E/(D+E) y D/(D+E) a valor de mercado y con la estructura objetivo.","La deuda entra después de impuestos: k_d·(1 − t).","El WACC descuenta el FCFF y da valor operativo."],
 fm:["WACC = E/(D+E)·k_e + D/(D+E)·k_d·(1 − t)"],
 trap:"Usar valores contables para los pesos, o descontar el escudo fiscal dos veces (en el WACC y de nuevo en el flujo).",ex:"wacc"},
{id:"fcff",ic:"💧",n:"Flujo libre: FCFF",topic:"Flujo de fondos",gk:["fcff","nol"],mk:["fcff","nol"],
 intro:"El FCFF es la caja que genera el negocio antes de pagar a quienes la financian. Por eso no incluye intereses.",
 pts:["Se parte del EBIT, se le aplica el impuesto y se suma de vuelta la depreciación (no es caja).","Se descuenta la inversión: capex y variación del capital de trabajo.","Los quebrantos reducen el impuesto hasta agotarse."],
 fm:["FCFF = EBIT·(1 − t) + Depreciación − Capex − ΔCTO"],
 trap:"Calcular el impuesto sobre el EBITDA, o restar los intereses en un FCFF.",ex:"fcff"},
{id:"cto",ic:"📦",n:"Capital de trabajo en días",topic:"Capital de trabajo",gk:["cto"],mk:["cto"],
 intro:"El crecimiento consume caja: si vendés más, tenés más cuentas a cobrar y más inventario.",
 pts:["Cuentas a cobrar: ventas × DSO/365. Inventario: CMV × DIO/365. Cuentas a pagar: CMV × DPO/365.","La caja operativa necesaria va dentro del capital de trabajo operativo.","Un aumento del CTO resta del flujo; una baja suma."],
 fm:["CTO = CxC + Inventario + Caja operativa − CxP","ΔCTO = CTO_t − CTO_(t−1)"],
 trap:"El signo. Y con CTO negativo (proveedores financian) mirá la variación, no el nivel.",ex:"cto"},
{id:"fcfe",ic:"🔁",n:"Del FCFF al FCFE: tasa y flujo",topic:"Flujo de fondos",gk:["fcfe"],mk:["fcfe"],
 intro:"Hay dos caminos para llegar al equity y cada flujo tiene su tasa. Mezclarlos es el error conceptual más caro.",
 pts:["FCFF → WACC → valor operativo; después restás deuda y sumás caja excedente.","FCFE → k_e → equity directo.","FCFE = FCFF − intereses·(1 − t) + deuda nueva neta."],
 fm:["FCFE = FCFF − Intereses·(1 − t) + Δ Deuda neta"],
 trap:"Descontar el FCFE con el WACC o el FCFF con k_e.",ex:"fcfe"},
{id:"gordon",ic:"♾️",n:"Valor terminal: Gordon",topic:"Valor terminal",gk:["gordon"],mk:["gordon"],
 intro:"Después del horizonte explícito, la empresa sigue. El valor terminal captura todo lo que viene como una perpetuidad creciente.",
 pts:["Se capitaliza el flujo del año siguiente al último explícito.","El VT está expresado en el año n: se descuenta n períodos, no n + 1.","Exige g < WACC y g razonable frente al crecimiento de largo plazo de la economía."],
 fm:["VT_n = FCF_n·(1 + g) / (WACC − g)","VP(VT) = VT_n / (1 + WACC)^n"],
 trap:"Timing: descontar un período de más o de menos. Y proyectar un último año que no sea normalizado (capex menor a depreciación con crecimiento).",ex:"gordon"},
{id:"gimpl",ic:"🔍",n:"g implícita y múltiplos",topic:"Valor terminal",gk:["gimpl","mperp"],mk:["gimpl","mperp"],
 intro:"Un múltiplo de salida esconde un supuesto de crecimiento. Se destapa calculando la g implícita.",
 pts:["Si M = VT / FCF_n, despejás g de M = (1 + g)/(WACC − g).","Si M se define sobre FCF_(n+1), vale g = WACC − 1/M.","La perpetuidad también se puede expresar como múltiplo de EBITDA."],
 fm:["g = (M·WACC − 1) / (M + 1)","EV/EBITDA = (1 + g)/(WACC − g) · (1 − t − Capex% − ΔCTO%)"],
 trap:"Usar la fórmula de la otra definición de M. Y olvidar convertir g nominal a real para juzgar si es razonable.",ex:"gimpl"},
{id:"apv",ic:"🛡️",n:"APV y deuda",topic:"APV y deuda",gk:["apv","circ"],mk:["apv"],
 intro:"El APV valúa primero el negocio sin deuda y suma aparte lo que agrega el financiamiento.",
 pts:["Valor sin deuda: FCFF descontado a k_u.","Se suma el valor presente del escudo fiscal (y se restan costos de quiebra si el curso los incluye).","Conviene cuando la estructura de capital cambia en el tiempo."],
 fm:["APV = V_U + VP(escudo fiscal)","Deuda perpetua: VP(escudo) = t·D","V_U = FCFF / k_u"],
 trap:"Con deuda perpetua el escudo no depende de k_d: no lo descuentes con otra tasa ni multipliques por k_d.",ex:"apv"},
{id:"bridge",ic:"🌉",n:"Del EV al equity y leases",topic:"Múltiplos y equity",gk:["bridge","leases"],mk:["bridge","leases"],
 intro:"El flujo da valor del negocio. Para llegar al valor de las acciones hay que pasar por el puente.",
 pts:["Se resta la deuda financiera y se suma solo la caja excedente (la operativa ya está en el capital de trabajo).","Si el lease se trata como deuda: se suma de vuelta su costo al EBITDA, el pasivo entra en la deuda y se resta del EV.","Si se trata como gasto, no se resta el pasivo."],
 fm:["Equity = EV − Deuda − Pasivo por leases (si es deuda) + Caja excedente + Activos no operativos","Pasivo lease = P · [1 − (1 + r)^−N] / r"],
 trap:"Doble conteo: sumar la caja total, o restar el lease cuando el EBITDA ya lo descuenta como gasto.",ex:"bridge"},
{id:"pais",ic:"🇦🇷",n:"Riesgo país y Argentina",topic:"Moneda y país",gk:["crp","ge","fwd"],fixed:"c6",
 intro:"El CAPM estándar no captura el riesgo de otro país. Hay varias formas de agregarlo y dan resultados muy distintos.",
 pts:["CAPM + EMBI+: suma el riesgo país. Subestima en calma y sobreestima en pánico.","Godfrey-Espinosa: suma el CRP y ajusta el beta solo en un 60%.","Damodaran (volatilidad): ajusta con el cociente de desvíos y no suma CRP."],
 fm:["G&E: k_e = r_f + CR + ERP·0,6·(σ local/σ S&P)·β","Volatilidad: k_e = r_f + ERP·(σ local/σ S&P)·β","Forward: (1 + s₂)² / (1 + s₁) − 1"],
 trap:"Mezclar fórmulas (sumar CRP y ajuste completo de beta a la vez) y elegir el bono equivocado para medir el riesgo país.",ex:"ge"},
{id:"mult",ic:"🏷️",n:"Múltiplos entre mercados",topic:"Múltiplos y equity",gk:["mult","pent","mix"],fixed:"a5",
 intro:"Los múltiplos son un atajo útil si se ajustan. Un múltiplo de EE.UU. aplicado sin ajuste a una empresa local es un error grave.",
 pts:["El factor de ajuste es el cociente entre el múltiplo del mercado local y el de referencia, y cambia cada año.","Los comparables se eligen por similitud (tamaño, crecimiento, margen, beta, apalancamiento), no por el promedio del índice.","El pentágono de McKinsey ordena valor de mercado, interno, con mejoras y con sinergias."],
 fm:["Múltiplo ajustado = múltiplo comparable × (1 + factor de ajuste)","Zona de acuerdo: de valor interno del vendedor a valor máximo del comprador"],
 trap:"Aplicar el factor como si fuera el múltiplo final, o usar el promedio del índice cuando pocas empresas muy grandes lo distorsionan.",ex:"mult"}
];
const starsOf=id=>Math.max(0,...logs.filter(r=>r.kind==="lesson"&&r.answer===id).map(r=>r.score||0));
const unlocked=i=>i===0||starsOf(LES[i-1].id)>0;
function calcFlow(host,I,done,o){o=o||{};let i=0,fails=0;const tries=o.tries||3;
 const el=document.createElement("div");host.appendChild(el);host.appendChild(box("ctx",""));host.lastChild.innerHTML=esc(I.ctx);
 host.insertBefore(host.lastChild,el);
 (function step(){el.innerHTML="";if(i>=I.steps.length){el.appendChild(box(fails?"bad":"good",`<b>${fails?"Con errores":"Resuelto"}.</b><br>${esc(I.exp)}`));el.appendChild(nextBtn("Seguir",()=>done(fails)));return}
  const s=I.steps[i],d=document.createElement("div");d.className="step";let tr=0;
  d.innerHTML=`<div class="sl">Paso ${i+1} de ${I.steps.length}: ${esc(s.l)}</div><div class="row"><input class="ans" inputmode="decimal" placeholder="Respuesta${s.u?" ("+s.u+")":""}"><button class="btn pri chk">Verificar</button><button class="btn hnt">Pista gratis</button></div><div class="fb"></div>`;el.appendChild(d);
  const inp=d.querySelector(".ans"),fb=d.querySelector(".fb");
  d.querySelector(".hnt").onclick=()=>{fb.textContent="Pista: "+s.h};
  const go=()=>{const x=num(inp.value);if(isNaN(x)){fb.textContent="Ingresá un número.";return}
   if(closeTo(x,s.a,0.005)){fb.innerHTML='<span class="ok">Correcto.</span>';i++;setTimeout(step,400)}
   else{tr++;shake(d);if(tr>=tries){fails++;fb.innerHTML=`<span class="no">Era ${esc(f(s.a,s.u?3:2))}.</span> Revisá la pista y seguí.`;d.querySelector(".chk").disabled=true;d.appendChild(nextBtn("Seguir",()=>{i++;step()}))}else fb.innerHTML=`<span class="no">No coincide.</span> Intentos: ${tries-tr}.`}};
  d.querySelector(".chk").onclick=go;inp.onkeydown=e=>{if(e.key==="Enter")go()};inp.focus()})()}
function mcFlow(host,q,done){host.appendChild(box("ctx",esc(q.q)));const g=document.createElement("div");g.className="opts";const out=document.createElement("div");
 q.opts.forEach(o=>{const b=document.createElement("button");b.className="opt";b.textContent=o.s;b.onclick=()=>{[...g.children].forEach(x=>x.disabled=true);const ok=o.err===null;b.classList.add(ok?"okk":"nok");if(!ok)[...g.children][q.opts.findIndex(z=>z.err===null)].classList.add("okk");
  out.appendChild(box(ok?"good":"bad",`<b>${ok?"Correcto":"Incorrecto"}.</b> ${esc(q.exp)}`));out.appendChild(optNotes(q.opts,"s","err"));out.appendChild(nextBtn("Seguir",()=>done(ok)))};g.appendChild(b)});host.appendChild(g);host.appendChild(out)}
function trainSave(topic,title,ok,xp){save({cid:uid(),kind:"train",topic,title,correct:ok,firstTry:ok,answer:"",xp:ok?xp:0,at:Date.now()});if(ok)floatXP(xp)}
function rLearn(m){
 if(!cur){const done=LES.filter(l=>starsOf(l.id)>0).length,st=LES.reduce((a,l)=>a+starsOf(l.id),0);
  head(m,"Camino de recuperación","Aprender y entrenar");
  {const d=dstat(),hr=new Date().getHours();if(!d.done&&hr>=20)m.appendChild(box("warn late",`<b>Son más de las 20 h.</b> Te faltan ${d.goal-d.today} XP para la meta de hoy${d.streak?" y tu racha de "+d.streak+(d.streak===1?" día":" días")+" está en juego":""}${d.freezeReady?" (tenés un congelador, pero no lo gastes al pedo)":""}.`))}
  m.appendChild(box("ctx",`Lecciones: <b>${done}/${LES.length}</b> · Estrellas: <b>${st}/${LES.length*3}</b>. Cada lección: concepto → ejemplo resuelto → 3 ejercicios guiados (pistas gratis) → prueba de 3 preguntas. Sin penalidades.`.replace(/<\/?b>/g,"")));
  const wd=logs.some(r=>r.cid==="w:"+today());const wb=document.createElement("button");wb.className="btn pri";wb.textContent=wd?"Calentamiento de hoy hecho ✓":"Calentamiento diario (5 preguntas, +40 XP)";wb.disabled=wd;wb.onclick=()=>{cur={mode:"warm",i:0,ok:0,qs:Object.keys(MCB).sort(()=>Math.random()-0.5).slice(0,5).map(k=>MCB[k]())};render()};m.appendChild(wb);
  {const w=box("amw","<h3>Lecciones a mano</h3><div class='small'>Explicación completa paso a paso, con ejemplos resueltos y tableros con los ejercicios de la app. Lo que practicás ahí suma XP (3 por campo bien, antes de ver la solución).</div>");const row=document.createElement("div");row.className="row";
   AMANO.list().forEach(p=>{const bt=document.createElement("button");bt.className="btn amb";bt.textContent=p.title;bt.onclick=()=>AMANO.open(p.key);row.appendChild(bt)});w.appendChild(row);m.appendChild(w)}
  const path=document.createElement("div");path.className="pathw";
  LES.forEach((l,i)=>{const s=starsOf(l.id),open=unlocked(i),b=document.createElement("button");b.className="node"+(s?" done":"")+(open?"":" lock");b.disabled=!open;
   b.innerHTML=`<span class="ni">${open?l.ic:"🔒"}</span><span class="nt"><b>${i+1}. ${esc(l.n)}</b><small>${esc(l.topic)}</small></span><span class="ns">${"★".repeat(s)}${"☆".repeat(3-s)}</span>`;
   b.onclick=()=>{cur=startLesson(i);render()};path.appendChild(b)});m.appendChild(path);
  const gh=document.createElement("div");gh.innerHTML="<h3>Gimnasio: práctica libre por tema</h3><div class='small'>Ejercicios ilimitados, pistas gratis, +6 XP por acierto.</div>";m.appendChild(gh);
  const gr=document.createElement("div");gr.className="row";TOPICS.forEach(t=>{if(!Object.values(G).some(x=>x.t===t))return;const b=document.createElement("button");b.className="btn";b.textContent=t;b.onclick=()=>{cur={mode:"gym",t};render()};gr.appendChild(b)});m.appendChild(gr);
  const bk=box("meta","Cuando completes una lección, pasá a «Cálculo» y «Simulacro» para subir de nivel con puntos y penalidades.");m.appendChild(bk);return}
 const C=cur;
 if(C.mode==="warm"){head(m,"Calentamiento","Reactivá lo básico");if(C.i>=5){const ok=C.ok>=3&&!logs.some(r=>r.cid==="w:"+today());if(ok){save({cid:"w:"+today(),kind:"warm",topic:"",title:"Calentamiento",correct:true,firstTry:true,answer:"",xp:40,at:Date.now()});confetti()}m.appendChild(box(C.ok>=3?"good":"bad",`<b>${C.ok}/5.</b> ${C.ok>=3?(ok?"+40 XP":"Ya cobraste el calentamiento de hoy."):"Necesitás 3 para cobrar el bono. Repetí mañana o repasá las lecciones."}`));m.appendChild(nextBtn("Volver al mapa",()=>{cur=null;render()}));return}
  m.appendChild(box("meta",`Pregunta ${C.i+1} de 5`));mcFlow(m,C.qs[C.i],ok=>{if(ok)C.ok++;trainSave(C.qs[C.i].t,C.qs[C.i].title,ok,4);C.i++;render()});return}
 if(C.mode==="gym"){const keys=Object.keys(G).filter(k=>G[k].t===C.t);const k=P(keys),I=G[k].gen();head(m,C.t,"Gimnasio: "+G[k].title);const h=document.createElement("div");m.appendChild(h);
  calcFlow(h,I,fails=>{trainSave(C.t,G[k].title,fails===0,6);render()});const b=document.createElement("button");b.className="btn";b.textContent="Volver al mapa";b.onclick=()=>{cur=null;render()};m.appendChild(b);return}
 const L=LES[C.i],ph=C.ph;head(m,`Lección ${C.i+1} · ${L.topic}`,L.ic+" "+L.n);
 const bar=document.createElement("div");bar.className="lbar";const tot=9;bar.innerHTML=`<i style="width:${ph/(tot-1)*100}%"></i>`;m.appendChild(bar);
 const back=()=>{cur=null;render()};
 if(ph===0){AMANO.list().filter(p=>p.les.includes(L.id)).forEach(p=>{const bt=nextBtn("Abrir la lección a mano: "+p.title+" →",()=>AMANO.open(p.key));bt.classList.add("amlead");m.appendChild(bt)});m.appendChild(box("ctx",esc(L.intro)));m.appendChild(box("",'<ul>'+L.pts.map(p=>"<li>"+esc(p)+"</li>").join("")+"</ul>"));if(VVIZ[L.id]){const vh=document.createElement("div");m.appendChild(vh);VVIZ[L.id](vh)}m.appendChild(box("fm",L.fm.map(x=>"<div>"+esc(x)+"</div>").join("")));m.appendChild(box("warn","<b>Trampa típica:</b> "+esc(L.trap)));m.appendChild(nextBtn("Ver ejemplo resuelto",()=>{C.ph=1;render()}));}
 else if(ph===1){const I=G[L.ex].gen();m.appendChild(box("ctx",esc(I.ctx)));m.appendChild(box("",I.steps.map((s,j)=>`<div class="mi">${j+1}. ${esc(s.l)} <i>${esc(f(s.a,s.u?3:2))}${s.u?" "+esc(s.u):""}</i></div><div class="small">${esc(s.h)}</div>`).join("")));m.appendChild(box("good","<b>Cómo se calcula:</b><br>"+esc(I.exp)));m.appendChild(nextBtn("Ahora vos: 3 ejercicios",()=>{C.ph=2;render()}))}
 else if(ph>=2&&ph<=4){m.appendChild(box("meta",`Ejercicio ${ph-1} de 3 · pistas gratis, sin penalidad`));const k=L.gk[(ph-2)%L.gk.length],I=G[k].gen();const h=document.createElement("div");m.appendChild(h);
  calcFlow(h,I,fails=>{if(fails===0)C.pr++;trainSave(L.topic,G[k].title,fails===0,8);C.ph++;render()})}
 else if(ph>=5&&ph<=7){m.appendChild(box("meta",`Prueba ${ph-4} de 3`));const q=C.cq[ph-5];mcFlow(m,q,ok=>{if(ok)C.ck++;trainSave(L.topic,q.title,ok,10);C.ph++;render()})}
 else{const sc=C.pr+C.ck,pass=C.ck>=2,stars=!pass?0:sc>=5?3:sc>=4?2:1;
  if(!pass){m.appendChild(box("bad",`<b>Prueba: ${C.ck}/3.</b> Necesitás 2 para pasar. Releé el concepto y reintentá la prueba con preguntas nuevas.`));m.appendChild(nextBtn("Reintentar la prueba",()=>{C.ph=5;C.ck=0;C.cq=mkChecks(L);render()}));const b=document.createElement("button");b.className="btn";b.textContent="Releer el concepto";b.onclick=()=>{C.ph=0;render()};m.appendChild(b);return}
  const prev=starsOf(L.id);let xp=0;if(stars>prev){xp=(prev===0?60:0)+20*(stars-Math.max(prev,1));if(prev===0&&stars===1)xp=60;
   const b4=curLvl();save({cid:"l:"+L.id+":"+stars,kind:"lesson",topic:L.topic,title:"Lección: "+L.n,correct:true,firstTry:stars===3,answer:L.id,xp,at:Date.now(),score:stars});if(curLvl()>b4){toast("Nivel "+curLvl()+": "+LN[curLvl()-1])}confetti();floatXP(xp);checkMissions();checkAch()}
  m.appendChild(box("good",`<b>Lección completada ${"★".repeat(stars)}${"☆".repeat(3-stars)}</b><br>Ejercicios sin errores: ${C.pr}/3 · Prueba: ${C.ck}/3 · ${xp?"+"+xp+" XP":"Sin XP nuevo (ya tenías "+prev+" estrellas)"}.`));
  m.appendChild(nextBtn("Puente: 5 desafíos de "+L.topic+" →",()=>startBridge(L)));
  const nx=C.i+1<LES.length,nb=nextBtn(nx?"Siguiente lección":"Volver al mapa",()=>{if(nx){cur=startLesson(C.i+1)}else cur=null;render()});nb.className="btn";m.appendChild(nb);const b=document.createElement("button");b.className="btn";b.textContent="Volver al mapa";b.onclick=back;m.appendChild(b);return}
 const bb=document.createElement("button");bb.className="btn";bb.textContent="Salir al mapa";bb.onclick=back;m.appendChild(bb)}
function mkChecks(L){if(L.fixed){const pool=L.fixed==="c6"?C6:APPLE5;return shuffle(pool).slice(0,3).map(c=>Object.assign({},c,{opts:shuffle(c.opts)}))}
 const out=[];for(let j=0;j<3;j++)out.push(MCB[L.mk[j%L.mk.length]]());return out}
function startLesson(i){return{mode:"lesson",i,ph:0,pr:0,ck:0,cq:mkChecks(LES[i])}}

/* ===== Arranque ===== */
window.__VAL={G,f,fi,genFlow,APPLE5,C6}; // lo usan los tableros de las lecciones a mano
AMANO.init(AMANO_PAGES,(pg,ok,n,prob)=>{const xp=3*ok;save({cid:uid(),kind:"amano",topic:pg.topic,title:"A mano: "+pg.title,correct:ok===n,firstTry:true,answer:(ok+"/"+n+" · "+prob).slice(0,600),xp,at:Date.now()});if(xp){floatXP(xp);toast(`Lección a mano: ${ok} de ${n} bien (+${xp} XP)`)}checkMissions();checkAch()});
refreshHead();nav();render();
(async()=>{try{const db=await claude.use("db");if(db){col=db.collection("game");dbOk=true;
  col.onSnapshot(s=>{const seen=new Set(logs.map(r=>r.cid));(s.docs||[]).forEach(d=>{const r=typeof d.data==="function"?d.data():d;if(r&&r.cid&&!seen.has(r.cid)){logs.push(r);seen.add(r.cid)}else if(r&&r.kind==="cfg"){const i=logs.findIndex(x=>x.cid===r.cid);if(i>=0&&(logs[i].at||0)<=(r.at||0))logs[i]=r}});logs.sort((a,b)=>a.at-b.at);_ds=null;loaded=true;quiet=true;refreshHead();checkMissions();if(!cur&&(tab==="prog"||tab==="learn"))render()},()=>{})}}catch(e){}
 try{sampleFn=await claude.use("sample")}catch(e){}if(!col)loaded=true;quiet=false;refreshHead()})();
$("#day").onclick=()=>{tab="prog";cur=null;nav();render()};

/* Pantalla táctil: el primer toque marca la opción y el segundo la confirma, para que un toque accidental (dedo o lápiz) no cuente como respuesta. */
(function(){if(!(window.matchMedia&&matchMedia("(pointer:coarse)").matches))return;let armed=null;
 document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".opt");if(!b||b.disabled||b.hasAttribute("aria-pressed"))return;
  if(armed===b){b.classList.remove("arm");armed=null;return}
  e.stopPropagation();e.preventDefault();if(armed)armed.classList.remove("arm");armed=b;b.classList.add("arm")},true)})();
