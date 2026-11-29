const fs=require('fs');const src=fs.readFileSync(require('path').join(__dirname,'gens.js'),'utf8');
const m=new Function(src+";return{PC2MC,QT,QTV,FINAL20,buildFinal,C6,APPLE5,G,B,W,E,RQL,TEO,MCB,genFlow,genCase,buildExam,APPLE5,FL,num,f,closeTo,shuffle}")();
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
console.log(bad?"FALLAS "+bad:"TODO OK");
