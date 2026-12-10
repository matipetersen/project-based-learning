const fs=require('fs');const src=fs.readFileSync(require('path').join(__dirname,'banco-clases.js'),'utf8')+'\n'+fs.readFileSync(require('path').join(__dirname,'gens.js'),'utf8');
const m=new Function(src+";return{F0912,E2025,BANKV,bkPickV,approxMC,MT4,buildOK,canonEq,daysStreak,goalOf,dayNum,PC2MC,QT,QTV,FINAL20,buildFinal,C6,APPLE5,G,B,W,E,RQL,TEO,MCB,genFlow,genCase,buildExam,APPLE5,FL,num,f,closeTo,shuffle}")();
let bad=0;const fail=(...a)=>{bad++;if(bad<25)console.log("FAIL",...a)};
const finite=x=>typeof x==="number"&&isFinite(x);
for(const [k,g] of Object.entries(m.G)){for(let i=0;i<3000;i++){const I=g.gen();
 if(!I.steps.length)fail(k,"nosteps");I.steps.forEach((s,j)=>{if(s.opts){if(!(s.c>=0))fail(k,j)}else if(!finite(s.a))fail(k,"NaN",j,I.ctx)});
 if(/NaN|undefined|Infinity/.test(I.ctx+I.exp))fail(k,"text",I.ctx+I.exp);
 // respuesta del alumno en formato argentino debe parsearse y aceptarse
 I.steps.forEach(s=>{if(!s.opts){const txt=m.f(s.a,4);const x=m.num(txt);if(!m.closeTo(x,s.a,0.002))fail(k,"parse",txt,s.a)}})}}
console.log("G ok");
for(const [k,g] of Object.entries(m.MCB)){const seenQ=new Set();for(let i=0;i<3000;i++){const q=g();
 if(q.opts.length<4)fail("MC",k,"opts",q.opts.length,q.q);if(q.opts.filter(o=>o.err===null).length!==1)fail("MC",k,"uno");
 if(new Set(q.opts.map(o=>o.s)).size!==q.opts.length)fail("MC",k,"dup");if(/NaN|undefined|Infinity/.test(q.q+q.exp+q.opts.map(o=>o.s).join()))fail("MC",k,"text",q.q)}}
console.log("MC ok");
m.FINAL20.forEach(q=>{if(q.opts.length!==4||q.opts.filter(o=>o.err===null).length!==1||new Set(q.opts.map(o=>o.s)).size!==4)fail("final20",q.title)});
for(let i=0;i<1500;i++){const F=m.buildFinal();if(F.length!==30)fail("final len",F.length);const pts=F.reduce((a,x)=>a+x.pts,0);if(pts!==100)fail("final pts",pts);
 F.forEach(x=>{if(x.kind==="num"){const s=x.I.steps[x.fin];if(!s||!isFinite(s.a)||typeof x.I.q!=="string"||!x.I.q)fail("final num",x.title)}else if(x.opts.filter(o=>o.err===null).length!==1)fail("final mc",x.title)})}
console.log("final ok");
m.QT.forEach(T=>T.qs.forEach(q=>{if(q.opts.filter(o=>o.err===null).length!==1||new Set(q.opts.map(o=>o.s)).size!==q.opts.length||q.opts.length<4)fail("qt",q.title)}));
m.QTV.flat().forEach(k=>{for(let i=0;i<1500;i++){const I=m.G[k].gen();I.steps.forEach(s=>{if(!isFinite(s.a))fail("qtv nan",k)});const q=m.MCB[k]();if(q.opts.length<4||q.opts.filter(o=>o.err===null).length!==1)fail("qtv mc",k)}});
console.log("quick ok");
Object.keys(m.G).filter(k=>m.G[k].pr).forEach(k=>{["orig","gen"].forEach(fn=>{for(let i=0;i<(fn==="gen"?1500:3);i++){const I=m.G[k][fn]();if(!I.steps.length)fail("pr empty",k);I.steps.forEach(s=>{if(!isFinite(s.a))fail("pr nan",k+fn)});if(/NaN|undefined|Infinity/.test(I.ctx+I.q+I.exp+I.steps.map(s=>s.l+s.h).join("")))fail("pr text",k+fn+I.exp.slice(0,200))}})});
m.PC2MC.forEach(q=>{if(q.opts.filter(o=>o.err===null).length!==1)fail("pc2mc",q.title)});
console.log("pr2 ok");
for(let i=0;i<300;i++){[15,30].forEach(n=>{const q=m.buildExam(n);if(q.length!==n)fail("exam",n,q.length);q.forEach(x=>{if(x.opts.filter(o=>o.err===null).length!==1)fail("exam uno",x.title);if(x.opts.length<2)fail("exam opts",x.title)})})}
m.C6.forEach(q=>{if(q.opts.length!==4||q.opts.filter(o=>o.err===null).length!==1)fail('c6',q.title)});m.APPLE5.forEach(q=>{if(q.opts.length!==4||q.opts.filter(o=>o.err===null).length!==1)fail("apple5",q.title)});console.log("exam ok");
for(let i=0;i<3000;i++){const c=m.genCase();c.steps.forEach((s,j)=>{if(!finite(s.a))fail("case",j);s.alts.forEach(a=>{if(!finite(a.a))fail("case alt",j)})});if(/NaN/.test(c.ctx))fail("case ctx")}
console.log("case ok");
for(let i=0;i<3000;i++){const r=m.genFlow();if(!finite(r.tot))fail("flow");const ks=[1,-1,0].map(s=>r.rows.filter(x=>x.s===s).length);if(ks.some(z=>z<1))fail("flow dist",ks);if(new Set(r.rows.map(x=>x.l)).size!==r.rows.length)fail("flow dup");if(r.rows.some(x=>!finite(x.a)))fail("flow amt")}
console.log("flow ok");
m.B.forEach(b=>{b.ans.forEach(a=>{const cnt={};b.tiles.forEach(t=>cnt[t]=(cnt[t]||0)+1);a.forEach(t=>{cnt[t]=(cnt[t]||0)-1;if(cnt[t]<0)fail("tile missing",b.id,t)})})});
m.W.forEach(w=>w.parts.forEach(p=>{if(Array.isArray(p)&&new Set(p).size!==p.length)fail("w dup",w.id)}));
m.E.forEach(e=>{if(!(e.bad>=0&&e.bad<e.steps.length))fail("E bad",e.id)});

// ===== Racha diaria (Fase 1) — huso Argentina: tz=180 =====
{const TZ=180,ART=(y,mo,d,h=12,mi=0)=>Date.UTC(y,mo-1,d,h+3,mi);let n=0;
 const rec=(at,xp,kind="train")=>({cid:"x"+(n++),kind,topic:"t",title:"t",correct:true,firstTry:true,answer:"",xp,at});
 const days=(list,xp=45)=>list.map(([y,mo,d])=>rec(ART(y,mo,d),xp));
 const S=(L,now,o)=>m.daysStreak(L,now,Object.assign({tz:TZ},o||{}));
 const eq=(name,got,exp)=>{if(got!==exp)fail("racha",name,"got",got,"exp",exp)};
 const five=days([[2026,11,25],[2026,11,26],[2026,11,27],[2026,11,28],[2026,11,29]]);
 eq("5 seguidos, hoy cumplido",S(five,ART(2026,11,29,21)).streak,5);
 eq("5 seguidos, hoy sin cumplir aún",S(five,ART(2026,11,30,9)).streak,5);
 eq("hoy sin cumplir: done=false",S(five,ART(2026,11,30,9)).done,false);
 // cambio de mes
 eq("cambio de mes",S(days([[2026,11,28],[2026,11,29],[2026,11,30],[2026,12,1],[2026,12,2]]),ART(2026,12,2,22)).streak,5);
 eq("cambio de año",S(days([[2026,12,30],[2026,12,31],[2027,1,1]]),ART(2027,1,1,22)).streak,3);
 // salteo con congelador: 5 cumplidos, falta el 30, hoy 1/12 sin cumplir
 let r=S(five,ART(2026,12,1,10));eq("salteo con congelador",r.streak,5);eq("congelador nuevo",r.newFreezes.join(),"2026-11-30");
 eq("salteo con congelador + hoy cumplido",S(five.concat(days([[2026,12,1]])),ART(2026,12,1,22)).streak,6);
 // congelador ya persistido: se respeta y no se repite
 const fzr={cid:"fz:2026-11-30",kind:"freeze",topic:"",title:"",correct:true,firstTry:true,answer:"",xp:0,at:ART(2026,12,1,10)};
 r=S(five.concat([fzr]),ART(2026,12,1,10));eq("congelador persistido",r.streak,5);eq("sin duplicar congelador",r.newFreezes.length,0);
 // sin congelador (solo 3 días previos): vuelve a 0, y a 1 al cumplir hoy
 const three=days([[2026,11,25],[2026,11,26],[2026,11,27]]);
 eq("sin congelador",S(three,ART(2026,11,29,10)).streak,0);
 eq("sin congelador, hoy cumplido",S(three.concat(days([[2026,11,29]])),ART(2026,11,29,22)).streak,1);
 // dos días seguidos sin práctica: no hay congelador que alcance
 eq("dos días faltantes",S(five,ART(2026,12,2,10)).streak,0);
 // máximo 1 congelador por semana
 const wk=five.concat([fzr],days([[2026,12,1],[2026,12,2]]));
 eq("segundo congelador en <7 días",S(wk,ART(2026,12,4,10)).streak,0);
 // múltiples registros por día: 3×15=45 cumple; 2×15=30 no
 eq("varios registros cumplen",S([rec(ART(2026,11,29,9),15),rec(ART(2026,11,29,13),15),rec(ART(2026,11,29,18),15)],ART(2026,11,29,22)).streak,1);
 eq("varios registros no alcanzan",S([rec(ART(2026,11,29,9),15),rec(ART(2026,11,29,13),15)],ART(2026,11,29,22)).streak,0);
 // huso: 23:30 ART del 29 (= 02:30 UTC del 30) cuenta para el 29
 r=S([rec(ART(2026,11,29,23,30),45)],ART(2026,11,29,23,45));eq("23:30 ART es el mismo día",r.streak,1);eq("hoy cumplido 23:30",r.done,true);
 eq("00:10 ART es el día siguiente",S([rec(ART(2026,11,29,23,30),45)],ART(2026,11,30,0,10)).done,false);
 // registros que no cuentan: misión, logro, cfg; XP negativo no resta
 eq("misión no cuenta",S([rec(ART(2026,11,29),100,"mission")],ART(2026,11,29,22)).streak,0);
 eq("XP negativo no resta",S([rec(ART(2026,11,29,9),45),rec(ART(2026,11,29,10),-20)],ART(2026,11,29,22)).streak,1);
 // meta configurable
 const g20={cid:"cfg:goal",kind:"cfg",answer:"20",xp:0,at:ART(2026,11,1)},g99={cid:"cfg:goal",kind:"cfg",answer:"99",xp:0,at:ART(2026,11,1)};
 eq("meta 20",S([g20,rec(ART(2026,11,29),25)],ART(2026,11,29,22)).streak,1);
 eq("meta 80 explícita",S([rec(ART(2026,11,29),45)],ART(2026,11,29,22),{goal:80}).streak,0);
 eq("meta inválida → 40",m.goalOf([g99]),40);
 eq("días cumplidos",S(five,ART(2026,11,29,22)).metDays,5);
 eq("calendario 14 días",S(five,ART(2026,11,29,22)).cal.length,14);
 eq("vacío",S([],Date.now()).streak,0);
 // estrés: logs aleatorios no rompen ni dan NaN
 for(let i=0;i<300;i++){const L=[];const k=Math.floor(Math.random()*120);for(let j=0;j<k;j++)L.push(rec(ART(2026,10,1)+Math.random()*90*864e5,Math.round(Math.random()*60-10)));const q=S(L,ART(2026,12,31,22));if(!(q.streak>=0&&q.streak<=91))fail("racha estrés",q.streak)}
 console.log("racha ok")}

// ===== Ecuación: equivalencias por conmutatividad =====
{const by=id=>m.B.find(b=>b.id===id),T=(id,str,exp)=>{const got=str.split(" | ");const r=m.buildOK(by(id),got);if(r!==exp)fail("buildOK",id,str,"got",r)};
 m.B.forEach(b=>{b.ans.forEach(a=>{if(m.canonEq(a)===null)fail("canon null",b.id,a.join(" "));if(!m.buildOK(b,a))fail("ans propia",b.id)})});
 T("b12","(1 + n) | = | (1 + π) | · | (1 + r)",true);           // el caso reportado
 T("b12","(1 + r) | · | (1 + π) | = | (1 + n)",true);           // lados invertidos
 T("b12","(1 + n) | = | (1 + r) | + | (1 + π)",false);
 T("b12","(1 + n) | = | (1 + r) | · | π",false);
 T("b12","(1 + n) | = | (1 + r) | · | (1 + π) | ·",false);        // mal formada
 T("b13","FCFF | = | Depreciación | + | EBIT | · | (1 − t) | − | Capex | − | ΔCTO",true);
 T("b13","FCFF | = | EBIT | · | (1 − t) | − | Depreciación | − | Capex | − | ΔCTO",false); // cambia el signo
 T("b16","Cuentas a cobrar | = | DSO | · | Ventas | / | 365",true);
 T("b16","Cuentas a cobrar | = | Ventas | / | DSO | · | 365",false);    // divide por el factor equivocado
 T("b14","Equity | = | Caja excedente | + | EV | − | Deuda",true);
 T("b14","Equity | = | EV | − | Caja excedente | + | Deuda",false);
 console.log("ecuación ok")}
{const ids=new Set();if(m.BANKV.length!==121)fail("BANKV 121",m.BANKV.length);const TP=["Costo de capital","Flujo de fondos","Capital de trabajo","Valor terminal","APV y deuda","Moneda y país","Leases","Múltiplos y equity","Bancos y dividendos"];
 m.BANKV.forEach(q=>{if(ids.has(q.id))fail("bank id dup",q.id);ids.add(q.id);if((q.clase?q.opts.length!==4:![2,4,5].includes(q.opts.length))||q.opts.filter(o=>o.err===null).length!==1||new Set(q.opts.map(o=>o.s)).size!==q.opts.length)fail("bank opts",q.id);if(!TP.includes(q.t))fail("bank tema",q.id,q.t)});
 if(m.MT4.qs.length!==7)fail("MT4 7");const want="cbcacbd";m.MT4.qs.forEach((q,i)=>{const k=q.opts.findIndex(o=>o.err===null);if("abcd"[k]!==want[i]||!q.opts[k].s.startsWith(want[i]+")"))fail("MT4 clave",i+1)});
 for(let i=0;i<400;i++){for(const ax of [false,true]){const X=m.buildFinal(ax);if(X.length!==30)fail("final len");const pts=X.reduce((a,q)=>a+q.pts,0);if(pts!==100)fail("final pts",pts);if(X.filter(q=>q.bank).length!==8)fail("final banco");
  X.filter(q=>q.kind==="mc").forEach(q=>{if(q.opts.length<3||q.opts.filter(o=>o.err===null).length!==1||new Set(q.opts.map(o=>o.s)).size!==q.opts.length)fail("final mc",q.title,ax,q.opts.map(o=>o.s).join(" / "));if(/NaN|undefined|Infinity/.test(q.q+q.exp+q.opts.map(o=>o.s).join()))fail("final txt",q.title)});
  if(ax&&X.some(q=>q.kind==="num"))fail("≈ con num");if(ax&&X.filter(q=>q.approx).some(q=>q.opts.length!==4))fail("≈ no 4 opciones",X.filter(q=>q.approx&&q.opts.length!==4).map(q=>q.title+": "+q.opts.map(o=>o.s).join(" / ")).join(" ; "))}
  for(const n of [15,30]){const X=m.buildExam(n);if(X.length!==n)fail("exam len",n,X.length);if(X.filter(q=>q.bank).length!==(n===30?6:3))fail("exam banco")}}
 {const F=m.F0912.qs;if(F.length!==25)fail("F0912 25");if(F.map(q=>"abcd"[q.opts.findIndex(o=>o.err===null)]).join("")!=="bacdabcbdadbacbdcacbadcba")fail("F0912 clave");if(Math.abs(F.reduce((a,q)=>a+q.pts,0)-100)>1e-9)fail("F0912 100 pts")}
 {const E=m.E2025.qs;if(E.length!==10)fail("E2025 10");if(E.map(q=>"abcde"[q.opts.findIndex(o=>o.err===null)]).join("")!=="acdbdecdcb")fail("E2025 clave");if(E.reduce((a,q)=>a+q.pts,0)!==100)fail("E2025 100 pts")}
 console.log("banco/MT4/≈ ok")}
console.log(bad?"FALLAS "+bad:"TODO OK");
