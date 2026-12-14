/* Finanzas Corporativas · generadores de ejercicios con números nuevos en cada intento.
   Cada generador devuelve preguntas autocontenidas {q, opts, key, exp, num:{v,tol,unit,alt}}.
   H[id] es la «versión exigente» del mismo ejercicio. Montos en millones salvo que se indique. */
const FC_G=(()=>{
const R=(a,b,s=1)=>{const n=Math.round((b-a)/s);return +(a+s*Math.floor(Math.random()*(n+1))).toFixed(10)};
const P=a=>a[Math.floor(Math.random()*a.length)];
const nf=(x,d=2)=>{if(!isFinite(x))return String(x);const s=Math.abs(x).toFixed(d).split("."),i=s[0].replace(/\B(?=(\d{3})+(?!\d))/g,".");return(x<0&&+Math.abs(x).toFixed(d)!==0?"−":"")+i+(d?","+s[1]:"")};
const pc=(x,d=2)=>nf(x*100,d)+"%";
const mon=(x,d=2)=>(x<0?"−":"")+"$"+nf(Math.abs(x),d);
const um=(x,d=1)=>(x<0?"−":"")+"US$ "+nf(Math.abs(x),d)+" M";
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* opciones: correcta + distractores (errores típicos). Si faltan, completa con variaciones. */
function mc(v,ws,f){const right=typeof v==="string"?v:f(v),seen=new Set([right]),out=[];
  for(const w of ws){if(w==null)continue;if(typeof w!=="string"&&!isFinite(w))continue;const s=typeof w==="string"?w:f(w);if(!seen.has(s)){seen.add(s);out.push(s)}if(out.length===3)break}
  if(typeof v==="string"){for(const s of ["Ninguna de las anteriores","No se puede determinar con estos datos","Depende de la tasa de descuento elegida"])if(out.length<3&&!seen.has(s)){seen.add(s);out.push(s)}}
  else for(let k=1;out.length<3&&k<40;k++){const s=f(v===0?(k%2?1:-1)*.01*Math.ceil(k/2):v*(1+0.07*Math.ceil(k/2)*(k%2?1:-1)));if(!seen.has(s)){seen.add(s);out.push(s)}}
  if(typeof v!=="string"){const sc=Math.max(Math.abs(v),...ws.filter(w=>typeof w==="number"&&isFinite(w)).map(Math.abs),.01);for(let k=1;out.length<3&&k<40;k++){const s=f(v+(k%2?1:-1)*sc*.15*Math.ceil(k/2));if(!seen.has(s)){seen.add(s);out.push(s)}}}
  const opts=sh([right,...out]);return{opts,key:opts.indexOf(right)}}
const pnum=(v,tol=.02)=>({v:v*100,tol,unit:"%"});
const mnum=(v,rel=.005,unit="M")=>({v,tol:Math.max(.01,Math.abs(v)*rel),unit});
const npv=(r,cf)=>cf.reduce((s,c,t)=>s+c/Math.pow(1+r,t),0);
const ann=(r,n)=>(1-Math.pow(1+r,-n))/r;

const G={},H={};
function def(id,mod,topic,name,make){G[id]={id,mod,topic,name,make}}

/* ───────── Módulo 1 · Valor, DCF y matemática financiera ───────── */
def("perpG",1,"Perpetuidades","Perpetuidad creciente",(o={})=>{
  const C=o.C??R(2,12,.5),r=o.r??R(.08,.18,.005),g=o.g??R(.01,.05,.005),v=C/(r-g);
  return[{q:`¿Cuál es el valor actual de un flujo perpetuo de US$ ${nf(C,1)} millones que se cobra por primera vez dentro de un año y crece ${pc(g,1)} anual, si la tasa de descuento es ${pc(r,1)}?`,
    ...mc(v,[C*(1+g)/(r-g),C/r,C/(r+g)],x=>um(x,1)),num:mnum(v),
    exp:`El flujo del año 1 ya es C₁: VP = C₁/(r − g) = ${nf(C,1)}/(${pc(r,1)} − ${pc(g,1)}) = <b>${um(v,2)}</b>. El error típico es multiplicar por (1 + g): eso corresponde a cuando el dato es el flujo de <i>hoy</i> (C₀).`}]});
H.perpG=(o={})=>{const Q=o.Q??R(2,6,.5),p=o.p??R(1,2.5,.05),r=o.r??R(.12,.22,.01),g=o.g??R(.02,.08,.01),rev=Q*p/(r-g),cs=+(rev*R(.45,.65,.01)).toFixed(1),net=+(rev-cs).toFixed(1),gi=r-Q*p/(net+cs);
  return[{q:`Los valores presentes del flujo operativo neto y de los costos de una firma son US$ ${nf(net,1)} M y US$ ${nf(cs,1)} M. Espera vender a perpetuidad ${nf(Q,1)} millones de unidades a US$ ${nf(p,2)} (precio del año 1). Con una tasa del ${pc(r,0)}, ¿qué crecimiento anual de precios está implícito?`,
    ...mc(gi,[r-Q*p/net,r-Q*p/cs,Q*p/(net+cs)],x=>pc(x,1)),num:pnum(gi,.1),
    exp:`VP ingresos = VP neto + VP costos = ${nf(net+cs,1)}. Como VP = Q·p/(r − g): g = r − Q·p/VP = ${pc(r,0)} − ${nf(Q*p,2)}/${nf(net+cs,1)} = <b>${pc(gi,1)}</b>. La trampa es usar solo el flujo neto como VP de los ingresos.`}]};
def("annuity",1,"Anualidades","Contado vs. cuotas",(o={})=>{
  let P0,d,n,c,b,r,rm,cash,pa,pb,tries=0;
  do{P0=R(500,1200,50)*1000;d=.05;n=P([12,18,24,36]);r=R(.12,.3,.0025);rm=Math.pow(1+r,1/12)-1;
    c=Math.round(P0/n*R(1.04,1.3,.01)/100)*100;b=Math.round(P0/3*R(1,1.2,.01)/1000)*1000;cash=P0*(1-d);pa=c*ann(rm,n);pb=b*(1+r)*ann(r,3);tries++}
  while(tries<200&&Math.min(Math.abs(pa-pb),Math.abs(pa-cash),Math.abs(pb-cash))<P0*.006);
  const L=[["Contado con 5% de descuento",cash],[`${n} cuotas mensuales vencidas`,pa],["Tres cuotas anuales adelantadas",pb]].sort((x,y)=>x[1]-y[1]);
  return[{q:`Hay que pagar un equipo de ${mon(P0,0)}. Opciones: (i) contado con 5% de descuento; (ii) ${n} cuotas mensuales de ${mon(c,0)} al final de cada mes; (iii) tres cuotas anuales de ${mon(b,0)} al inicio de cada año. Con un costo de oportunidad del ${pc(r,2)} efectivo anual, ¿qué conviene?`,
    ...mc(L[0][0],[L[1][0],L[2][0],"Es indistinto: las tres valen lo mismo"],x=>x),
    exp:`Se comparan valores presentes. Tasa mensual equivalente = (1 + ${pc(r,2)})<sup>1/12</sup> − 1 = ${pc(rm,3)}. (ii) VP = ${mon(c,0)} × [1 − (1 + i)<sup>−${n}</sup>]/i = ${mon(pa,0)}. (iii) anualidad adelantada = ${mon(b,0)} × (1 + r) × [1 − (1 + r)<sup>−3</sup>]/r = ${mon(pb,0)}. Contado = ${mon(cash,0)}. Conviene la de menor VP: <b>${L[0][0].toLowerCase()}</b>.`}]});
def("realNom",1,"Flujos nominales y reales","VAN con inflación",(o={})=>{
  const I=o.I??R(800,2000,10),N=2,rv=o.rv??[R(1500,2500,50),0],cs=o.cs??[0,0];if(!o.rv)rv[1]=+(rv[0]*R(1,1.1,.01)).toFixed(0);if(!o.cs){cs[0]=+(rv[0]*R(.45,.6,.01)).toFixed(0);cs[1]=+(rv[1]*R(.45,.6,.01)).toFixed(0)}
  const pi=o.pi??R(.05,.15,.01),i=o.i??+((1+pi)*(1+R(.03,.08,.01))-1).toFixed(4),t=o.t??P([.3,.35,.4]),dep=I/N;
  const cf=k=>{const Rn=rv[k]*Math.pow(1+pi,k+1),Cn=cs[k]*Math.pow(1+pi,k+1);return Rn-Cn-t*(Rn-Cn-dep)};
  const cfW=k=>{const Rn=rv[k]*Math.pow(1+pi,k+1),Cn=cs[k]*Math.pow(1+pi,k+1),Dn=dep*Math.pow(1+pi,k+1);return Rn-Cn-t*(Rn-Cn-Dn)};
  const cfR=k=>rv[k]-cs[k]-t*(rv[k]-cs[k]-dep);
  const v=npv(i,[-I,cf(0),cf(1)]),w1=npv(i,[-I,cfW(0),cfW(1)]),w2=npv(i,[-I,cfR(0),cfR(1)]),rr=(1+i)/(1+pi)-1;
  return[{q:`Un proyecto requiere ${nf(I,0)} (miles de US$) y dura 2 años. Ingresos en términos reales: ${nf(rv[0],0)} y ${nf(rv[1],0)}; gastos reales: ${nf(cs[0],0)} y ${nf(cs[1],0)}. Se amortiza en línea recta (amortización fija en moneda nominal). Inflación ${pc(pi,0)} anual, tasa nominal ${pc(i,2)}, impuesto ${pc(t,0)}. ¿Cuál es el VAN (miles de US$)?`,
    ...mc(v,[w1,w2,npv(rr,[-I,cf(0),cf(1)])],x=>nf(x,1)),num:mnum(v,.004,""),
    exp:`Se inflan ingresos y gastos [(1 + π)<sup>t</sup>]; la amortización (${nf(dep,0)} por año) queda fija en nominal. Flujos nominales: ${nf(cf(0),1)} y ${nf(cf(1),1)}. VAN a ${pc(i,2)} = <b>${nf(v,1)}</b>. Mismo resultado en reales: se deflactan los flujos y se descuenta a la tasa real (1 + ${pc(i,2)})/(1 + ${pc(pi,0)}) − 1 = ${pc(rr,2)}. Errores típicos: inflar también la amortización (${nf(w1,1)}) o mezclar flujos reales con tasa nominal (${nf(w2,1)}).`}]});
def("gEPS",1,"Crecimiento fundamental","g = ROE × retención",(o={})=>{
  const BV=o.BV??R(400,1200,50),roe=o.roe??R(.08,.22,.005),NI=+(BV*roe).toFixed(1),po=o.po??R(.3,.9,.05),D=+(NI*po).toFixed(1),b=1-D/NI,g=(NI/BV)*b;
  return[{q:`Una empresa ganó US$ ${nf(NI,1)} M y pagó US$ ${nf(D,1)} M de dividendos. El patrimonio contable al inicio era US$ ${nf(BV,0)} M. Si mantiene ROE y payout en el tiempo, ¿a qué tasa crecen sus ganancias por acción?`,
    ...mc(g,[NI/BV,(NI/BV)*(D/NI),b],x=>pc(x,2)),num:pnum(g,.05),
    exp:`ROE = ${nf(NI,1)}/${nf(BV,0)} = ${pc(NI/BV,2)}; tasa de retención b = 1 − ${nf(D,1)}/${nf(NI,1)} = ${pc(b,1)}. g = ROE × b = <b>${pc(g,2)}</b>. Solo crece lo que se reinvierte, y crece al retorno que logra esa reinversión.`}]});
def("ddm",1,"Modelo de dividendos","Gordon",(o={})=>{
  const D0=o.D0??R(1,6,.1),g=o.g??R(.01,.06,.005),k=o.k??R(.08,.16,.005),v=D0*(1+g)/(k-g);
  return[{q:`Una acción acaba de pagar un dividendo de $${nf(D0,2)}. Los dividendos crecerán ${pc(g,1)} anual para siempre y el costo del equity es ${pc(k,1)}. ¿Cuánto vale la acción hoy?`,
    ...mc(v,[D0/(k-g),D0*(1+g)/k,D0/k],x=>mon(x,2)),num:mnum(v,.004,"$"),
    exp:`El dividendo que se descuenta es el próximo: D₁ = D₀(1 + g) = ${nf(D0*(1+g),3)}. P₀ = D₁/(k<sub>e</sub> − g) = ${nf(D0*(1+g),3)}/(${pc(k,1)} − ${pc(g,1)}) = <b>${mon(v,2)}</b>.`}]});
H.ddm=(o={})=>{const D0=o.D0??R(1,4,.1),g1=o.g1??R(.1,.25,.01),n=o.n??P([3,4,5]),g2=o.g2??R(.02,.04,.005),k=o.k??R(.1,.15,.005);
  let pv=0,D=D0;for(let t=1;t<=n;t++){D*=1+g1;pv+=D/Math.pow(1+k,t)}const TV=D*(1+g2)/(k-g2),v=pv+TV/Math.pow(1+k,n),bad=pv+TV/Math.pow(1+k,n+1),bad2=pv+D/(k-g2)/Math.pow(1+k,n);
  return[{q:`Dividendo recién pagado $${nf(D0,2)}. Crecerá ${pc(g1,0)} anual durante ${n} años y luego ${pc(g2,1)} para siempre. k<sub>e</sub> = ${pc(k,1)}. ¿Valor de la acción?`,
    ...mc(v,[bad,bad2,D0*(1+g2)/(k-g2)],x=>mon(x,2)),num:mnum(v,.004,"$"),
    exp:`VP de los ${n} dividendos de alto crecimiento = ${mon(pv,3)}. Valor terminal en el año ${n}: D<sub>${n+1}</sub>/(k − g₂) = ${nf(D*(1+g2),3)}/(${pc(k,1)} − ${pc(g2,1)}) = ${mon(TV,2)}, descontado ${n} años (no ${n+1}). Total <b>${mon(v,2)}</b>.`}]};
def("fcff",1,"FCFF y FCFE","Del EBITDA al FCFF",(o={})=>{
  const E=o.E??R(80,300,5),DA=o.DA??+(E*R(.15,.35,.01)).toFixed(0),t=o.t??P([.25,.3,.35]),cx=o.cx??+(E*R(.2,.45,.01)).toFixed(0),dW=o.dW??+(E*R(-.05,.12,.01)).toFixed(0),I=+(E*R(.05,.15,.01)).toFixed(0),
    v=(E-DA)*(1-t)+DA-cx-dW;
  return[{q:`EBITDA US$ ${nf(E,0)} M; amortizaciones ${nf(DA,0)}; intereses ${nf(I,0)}; capex ${nf(cx,0)}; aumento de capital de trabajo ${nf(dW,0)}; impuesto ${pc(t,0)}. ¿Cuál es el flujo de fondos libre de la firma (FCFF)?`,
    ...mc(v,[E*(1-t)-cx-dW,(E-DA)*(1-t)-cx-dW,(E-DA-I)*(1-t)+DA-cx-dW],x=>um(x,1)),num:mnum(v),
    exp:`FCFF = EBIT(1 − t) + D&A − capex − ΔCT, con EBIT = ${nf(E,0)} − ${nf(DA,0)} = ${nf(E-DA,0)}. ⇒ ${nf((E-DA)*(1-t),1)} + ${nf(DA,0)} − ${nf(cx,0)} − (${nf(dW,0)}) = <b>${um(v,1)}</b>. Los intereses <b>no</b> se restan: el FCFF es antes del pago a acreedores (el escudo fiscal va en la tasa WACC). El impuesto se calcula sobre el EBIT, no sobre el EBITDA.`}]});
def("fcfe",1,"FCFF y FCFE","Del FCFF al FCFE",(o={})=>{
  const F=o.F??R(40,200,5),I=o.I??R(5,30,1),t=o.t??P([.25,.3,.35]),dD=o.dD??R(-30,40,5),v=F-I*(1-t)+dD;
  return[{q:`Una empresa tiene FCFF de US$ ${nf(F,0)} M. Paga intereses por ${nf(I,0)}, la alícuota es ${pc(t,0)} y ${dD>=0?`toma nueva deuda neta por ${nf(dD,0)}`:`amortiza deuda neta por ${nf(-dD,0)}`}. ¿Cuál es el FCFE?`,
    ...mc(v,[F-I+dD,F-I*(1-t)-dD,F-I*(1-t)],x=>um(x,1)),num:mnum(v),
    exp:`FCFE = FCFF − intereses × (1 − t) + nueva deuda neta = ${nf(F,0)} − ${nf(I,0)} × ${nf(1-t,2)} ${dD>=0?"+":"−"} ${nf(Math.abs(dD),0)} = <b>${um(v,1)}</b>. Los intereses se restan netos del escudo fiscal porque el FCFF se calculó con impuesto sobre el EBIT (sin escudo).`}]});
def("coke",1,"Perpetuidades","Ingresos y costos con distinto crecimiento",(o={})=>{
  const Q=o.Q??R(1.5,4,.1),p=o.p??R(1,2,.05),c=o.c??+(p*R(.45,.7,.01)).toFixed(2),gp=o.gp??R(.03,.07,.01),gc=o.gc??R(.02,.06,.01),t=o.t??P([.3,.34,.35]),r=o.r??R(.1,.14,.01);
  const v=(1-t)*Q*(p/(r-gp)-c/(r-gc));
  return[{q:`Una embotelladora venderá ${nf(Q,1)} millones de botellas por año a perpetuidad. El año próximo cada una se vende a US$ ${nf(p,2)} y cuesta US$ ${nf(c,2)} (flujos a fin de año). Los ingresos crecen ${pc(gp,0)} anual y los costos ${pc(gc,0)}. Impuesto ${pc(t,0)}, costo de oportunidad ${pc(r,0)}. ¿Valor de la empresa?`,
    ...mc(v,[Q*(p/(r-gp)-c/(r-gc)),(1-t)*Q*(p-c)/(r-gp),(1-t)*Q*(p-c)/r],x=>um(x,2)),num:mnum(v),
    exp:`Cada perpetuidad con su propio crecimiento: VP ingresos = ${nf(Q*p,3)}/(${pc(r,0)} − ${pc(gp,0)}) = ${nf(Q*p/(r-gp),2)}; VP costos = ${nf(Q*c,3)}/(${pc(r,0)} − ${pc(gc,0)}) = ${nf(Q*c/(r-gc),2)}. Después de impuestos: (1 − ${pc(t,0)}) × ${nf(Q*(p/(r-gp)-c/(r-gc)),2)} = <b>${um(v,2)}</b>.`}]});

/* ───────── Módulo 2 · Costo de capital y estructura de capital ───────── */
def("capm",2,"CAPM","Costo del equity",(o={})=>{
  const rf=o.rf??R(.025,.05,.005),b=o.b??R(.6,1.6,.05),m=o.m??R(.05,.08,.005),crp=o.crp??P([0,0,R(.03,.08,.005)]),v=rf+b*m+crp;
  return[{q:`Tasa libre de riesgo ${pc(rf,1)}, beta apalancada ${nf(b,2)}, prima de mercado ${pc(m,1)}${crp?` y riesgo país ${pc(crp,1)}`:""}. ¿Costo del equity (k<sub>e</sub>)?`,
    ...mc(v,[rf+b*m,b*m+crp,rf+b*(m+rf)+crp],x=>pc(x,2)),num:pnum(v),
    exp:`k<sub>e</sub> = r<sub>f</sub> + β<sub>L</sub>(r<sub>m</sub> − r<sub>f</sub>)${crp?" + r<sub>país</sub>":""} = ${pc(rf,1)} + ${nf(b,2)} × ${pc(m,1)}${crp?` + ${pc(crp,1)}`:""} = <b>${pc(v,2)}</b>. Ojo: el dato es la <i>prima</i> (r<sub>m</sub> − r<sub>f</sub>), no el retorno de mercado.`}]});
def("hamada",2,"Beta y apalancamiento","Desapalancar y reapalancar (Hamada)",(o={})=>{
  const bL=o.bL??R(.8,1.8,.01),de=o.de??R(.2,1.2,.05),t=o.t??P([.25,.3,.35,.4]),dt=o.dt??R(.1,.8,.05),bu=bL/(1+(1-t)*de),v=bu*(1+(1-t)*dt);
  return[{q:`Las comparables tienen beta apalancada ${nf(bL,2)} con D/E = ${pc(de,0)}. La empresa a valuar apunta a D/E = ${pc(dt,0)}. Impuesto ${pc(t,0)}. ¿Qué beta apalancada corresponde a la empresa?`,
    ...mc(v,[bu,bu*(1+dt),bL*(1+(1-t)*dt)],x=>nf(x,3)),num:{v,tol:.005,unit:""},numq:"la beta apalancada",
    exp:`Hamada: β<sub>U</sub> = β<sub>L</sub>/[1 + (1 − t)D/E] = ${nf(bL,2)}/[1 + ${nf(1-t,2)} × ${nf(de,2)}] = ${nf(bu,3)}. Se reapalanca con la estructura objetivo: β<sub>L</sub> = ${nf(bu,3)} × [1 + ${nf(1-t,2)} × ${nf(dt,2)}] = <b>${nf(v,3)}</b>. Sirve para llevar betas de comparables (con su propia deuda) a la estructura de la empresa.`}]});
def("wacc",2,"WACC","Costo promedio ponderado",(o={})=>{
  const de=o.de??R(.2,1.2,.05),ke=o.ke??R(.09,.18,.005),kd=o.kd??R(.04,.1,.005),t=o.t??P([.25,.3,.35]),wd=de/(1+de),v=(1-wd)*ke+wd*kd*(1-t);
  return[{q:`Estructura objetivo D/E = ${pc(de,0)}; k<sub>e</sub> = ${pc(ke,1)}; costo de la deuda antes de impuestos ${pc(kd,1)}; impuesto ${pc(t,0)}. ¿WACC?`,
    ...mc(v,[(1-de)*ke+de*kd*(1-t),(1-wd)*ke+wd*kd,(ke+kd*(1-t))/2],x=>pc(x,2)),num:pnum(v),
    exp:`Pesos sobre el valor total: D/V = (D/E)/(1 + D/E) = ${pc(wd,2)}; E/V = ${pc(1-wd,2)}. WACC = ${pc(1-wd,2)} × ${pc(ke,1)} + ${pc(wd,2)} × ${pc(kd,1)} × (1 − ${pc(t,0)}) = <b>${pc(v,2)}</b>. Los pesos van a valor de mercado y la deuda entra neta del escudo fiscal.`}]});
H.wacc=(o={})=>{const rf=R(.03,.045,.005),m=R(.055,.075,.005),bL=R(.9,1.6,.01),dc=R(.3,1,.05),de=R(.2,.8,.05),t=P([.3,.35]),kd=R(.05,.09,.005),
  bu=bL/(1+(1-t)*dc),br=bu*(1+(1-t)*de),ke=rf+br*m,wd=de/(1+de),v=(1-wd)*ke+wd*kd*(1-t),bad=(1-wd)*(rf+bL*m)+wd*kd*(1-t);
  return[{q:`r<sub>f</sub> ${pc(rf,1)}; prima de mercado ${pc(m,1)}; beta de comparables ${nf(bL,2)} con D/E ${pc(dc,0)}; D/E objetivo de la empresa ${pc(de,0)}; k<sub>d</sub> ${pc(kd,1)}; t ${pc(t,0)}. ¿WACC?`,
    ...mc(v,[bad,(1-wd)*(rf+bu*m)+wd*kd*(1-t),(1-de)*ke+de*kd*(1-t)],x=>pc(x,2)),num:pnum(v),
    exp:`β<sub>U</sub> = ${nf(bL,2)}/[1 + ${nf(1-t,2)} × ${nf(dc,2)}] = ${nf(bu,3)}; β<sub>L</sub> objetivo = ${nf(br,3)}; k<sub>e</sub> = ${pc(ke,2)}. D/V = ${pc(wd,2)} ⇒ WACC = <b>${pc(v,2)}</b>. Usar la beta de las comparables sin ajustar mezcla su apalancamiento con el tuyo (${pc(bad,2)}).`}]};
def("taxShield",2,"Modigliani-Miller","Valor del escudo fiscal",(o={})=>{
  const VU=o.VU??R(300,1500,10),D=o.D??+(VU*R(.2,.6,.01)).toFixed(0),t=o.t??P([.25,.3,.35]),kd=o.kd??R(.05,.1,.005),v=VU+t*D;
  return[{q:`Una empresa sin deuda vale US$ ${nf(VU,0)} M. Emite deuda perpetua por ${nf(D,0)} a ${pc(kd,1)} para recomprar acciones. Con impuesto ${pc(t,0)} y sin costos de quiebra (MM con impuestos), ¿cuánto vale la empresa apalancada?`,
    ...mc(v,[VU,VU+t*kd*D,VU+D],x=>um(x,1)),num:mnum(v),
    exp:`Escudo anual = t × k<sub>d</sub> × D = ${nf(t*kd*D,2)}. Como perpetuidad descontada a k<sub>d</sub>: VP = t × D = ${nf(t*D,1)}. V<sub>L</sub> = V<sub>U</sub> + tD = <b>${um(v,1)}</b>. En la práctica ese beneficio se compensa con costos de distress, covenants y suba de k<sub>d</sub>: por eso existe una estructura óptima.`}]});
def("apv",2,"APV","Valor presente ajustado",(o={})=>{
  const F=o.F??R(20,90,1),ku=o.ku??R(.08,.13,.005),g=o.g??R(0,.03,.005),D=o.D??R(100,400,10),t=o.t??P([.25,.3,.35]),VU=F/(ku-g),ts=t*D,v=VU+ts-D;
  return[{q:`FCFF del año próximo US$ ${nf(F,0)} M, creciendo ${pc(g,1)} a perpetuidad; costo de capital desapalancado ${pc(ku,1)}. La empresa mantiene deuda perpetua constante de ${nf(D,0)}; impuesto ${pc(t,0)}. Por APV, ¿cuánto vale el equity?`,
    ...mc(v,[VU-D,VU+ts,F/(ku-g)+t*D*ku-D],x=>um(x,1)),num:mnum(v),
    exp:`APV = valor sin deuda + VP del escudo. V<sub>U</sub> = ${nf(F,0)}/(${pc(ku,1)} − ${pc(g,1)}) = ${nf(VU,1)}. Escudo perpetuo de una deuda constante = tD = ${nf(ts,1)}. Valor firma = ${nf(VU+ts,1)}; equity = firma − deuda = <b>${um(v,1)}</b>. El APV conviene cuando la deuda cambia mucho en el tiempo (LBO, desapalancamiento).`}]});
def("accretion",2,"Earnings accretion/dilution","EPS pro forma de una compra",(o={})=>{
  const NA=o.NA??R(50,300,5),SA=o.SA??R(20,100,5),pe=o.pe??R(10,22,.5),PA=+(NA/SA*pe).toFixed(2),NT=o.NT??+(NA*R(.15,.5,.01)).toFixed(1),peT=o.peT??R(8,24,.5),Pr=+(NT*peT).toFixed(0),
    kd=o.kd??R(.04,.09,.005),t=o.t??P([.25,.3,.35]),how=o.how??P(["deuda","acciones"]),eps0=NA/SA,
    epsD=(NA+NT-Pr*kd*(1-t))/SA,epsS=(NA+NT)/(SA+Pr/PA),e=how==="deuda"?epsD:epsS,acc=e/eps0-1,oth=(how==="deuda"?epsS:epsD)/eps0-1;
  return[{q:`El comprador gana US$ ${nf(NA,0)} M con ${nf(SA,0)} M de acciones a US$ ${nf(PA,2)}. Compra el 100% de un target que gana ${nf(NT,1)} pagando ${nf(Pr,0)} (P/E ${nf(Pr/NT,1)}×). Financia con ${how==="deuda"?`deuda al ${pc(kd,1)} (impuesto ${pc(t,0)})`:"emisión de acciones a precio de mercado"}. ¿Accretion (+) o dilution (−) del EPS del año 1?`,
    ...mc(acc,[oth,(NA+NT)/SA/eps0-1,-acc],x=>(x>=0?"+":"")+pc(x,1)),num:pnum(acc,.05),
    exp:`EPS actual = ${nf(eps0,3)}. ${how==="deuda"?`Con deuda: (${nf(NA,0)} + ${nf(NT,1)} − ${nf(Pr,0)} × ${pc(kd,1)} × ${nf(1-t,2)})/${nf(SA,0)} = ${nf(epsD,3)}`:`Con acciones: se emiten ${nf(Pr,0)}/${nf(PA,2)} = ${nf(Pr/PA,2)} M de acciones ⇒ (${nf(NA,0)} + ${nf(NT,1)})/${nf(SA+Pr/PA,2)} = ${nf(epsS,3)}`} ⇒ <b>${(acc>=0?"+":"")+pc(acc,1)}</b>. Reglas: con deuda es accretive si el earnings yield pagado (${pc(NT/Pr,2)}) supera k<sub>d</sub>(1 − t) = ${pc(kd*(1-t),2)}; con acciones, si el P/E del comprador (${nf(pe,1)}×) supera el P/E pagado (${nf(Pr/NT,1)}×).`}]});
def("roeLev",2,"Apalancamiento financiero","ROE con y sin deuda",(o={})=>{
  const A=o.A??R(500,2000,50),roa=o.roa??R(.08,.18,.005),EB=A*roa,dr=o.dr??R(.2,.6,.05),D=A*dr,kd=o.kd??R(.04,.12,.005),t=o.t??P([.25,.3,.35]),v=(EB-kd*D)*(1-t)/(A-D),u=EB*(1-t)/A;
  return[{q:`Activos US$ ${nf(A,0)} M con EBIT de ${nf(EB,1)} (ROA antes de impuestos ${pc(roa,1)}). Se financian ${pc(dr,0)} con deuda a ${pc(kd,1)}; impuesto ${pc(t,0)}. ¿ROE?`,
    ...mc(v,[u,(EB-kd*D)/(A-D),(EB-kd*D)*(1-t)/A],x=>pc(x,2)),num:pnum(v),
    exp:`Resultado neto = (EBIT − k<sub>d</sub>D)(1 − t) = (${nf(EB,1)} − ${nf(kd*D,1)}) × ${nf(1-t,2)} = ${nf((EB-kd*D)*(1-t),1)}. Equity = ${nf(A-D,0)} ⇒ ROE = <b>${pc(v,2)}</b> vs. ${pc(u,2)} sin deuda. ${roa>kd?"Como ROA > k<sub>d</sub>, la deuda apalanca el ROE hacia arriba":"Como ROA < k<sub>d</sub>, la deuda destruye ROE"}: es la condición para que endeudarse cree valor.`}]});
def("covMax",2,"Capacidad de endeudamiento","Deuda máxima por covenant",(o={})=>{
  const E=o.E??R(50,400,5),kd=o.kd??R(.05,.12,.005),x=o.x??P([2,2.5,3,4]),lv=o.lv??P([2.5,3,3.5,4]),dc=E/(x*kd),dl=lv*E,v=Math.min(dc,dl);
  return[{q:`EBITDA US$ ${nf(E,0)} M. Los bancos exigen cobertura EBITDA/intereses ≥ ${nf(x,1)}× y Deuda/EBITDA ≤ ${nf(lv,1)}×. La tasa es ${pc(kd,1)}. ¿Deuda máxima?`,
    ...mc(v,[Math.max(dc,dl),E*x/kd,dc+dl-v],x=>um(x,0)),num:mnum(v),
    exp:`Por cobertura: D ≤ EBITDA/(cobertura × k<sub>d</sub>) = ${nf(E,0)}/(${nf(x,1)} × ${pc(kd,1)}) = ${nf(dc,0)}. Por apalancamiento: D ≤ ${nf(lv,1)} × ${nf(E,0)} = ${nf(dl,0)}. Manda el más restrictivo: <b>${um(v,0)}</b>.`}]});

/* ───────── Módulo 3 · M&A ───────── */
def("adjPrice",3,"Ajuste de precio","Precio con EBITDA ajustado y capital de trabajo",(o={})=>{
  const E=o.E??R(30,120,1),G1=o.G1??R(2,8,.5),X=o.X??R(1,6,.5),M=o.M??R(5,9,.5),ND=o.ND??R(20,150,5),wt=o.wt??R(15,40,1),wa=o.wa??+(wt+R(-8,8,1)).toFixed(0),
    Ea=E-G1-X,v=M*Ea-ND+(wa-wt);
  return[{q:`Se negoció pagar ${nf(M,1)}× EBITDA menos deuda neta, con ajuste dólar por dólar del capital de trabajo contra un objetivo de ${nf(wt,0)}. El EBITDA informado es ${nf(E,0)}; el due diligence encuentra una ganancia no recurrente de ${nf(G1,1)} incluida y ${nf(X,1)} de gastos activados. Deuda neta ${nf(ND,0)}; capital de trabajo al cierre ${nf(wa,0)}. ¿Precio del equity (US$ M)?`,
    ...mc(v,[M*E-ND,M*Ea-ND,M*Ea-ND-(wa-wt)],x=>nf(x,1)),num:mnum(v,.004,""),
    exp:`EBITDA ajustado = ${nf(E,0)} − ${nf(G1,1)} (one-timer) − ${nf(X,1)} (gastos activados para inflar resultado) = ${nf(Ea,1)}. Valor firma = ${nf(M,1)} × ${nf(Ea,1)} = ${nf(M*Ea,1)}; menos deuda neta ${nf(ND,0)}; ${wa>=wt?"más":"menos"} el ${wa>=wt?"exceso":"faltante"} de capital de trabajo ${nf(Math.abs(wa-wt),0)} ⇒ <b>${nf(v,1)}</b>. Cada peso de EBITDA ficticio cuesta ${nf(M,1)} pesos de precio; el capital de trabajo ajusta 1 a 1.`}]});
def("premium",3,"Prima de control","Prima y múltiplos implícitos",(o={})=>{
  const p0=o.p0??R(20,200,.5),pr=o.pr??R(.15,.45,.01),N=o.N??R(50,300,5),off=+(p0*(1+pr)).toFixed(2),ND=o.ND??R(500,6000,50),EB=o.EB??+((off*N+ND)/R(8,15,.1)).toFixed(0),ev=off*N+ND;
  return[{q:`Se ofrecen US$ ${nf(off,2)} por acción por una empresa que cotizaba a ${nf(p0,2)} (${nf(N,0)} M de acciones). Deuda neta ${nf(ND,0)}; EBITDA ${nf(EB,0)}. ¿EV/EBITDA implícito en la oferta?`,
    ...mc(ev/EB,[off*N/EB,(p0*N+ND)/EB,(off*N-ND)/EB],x=>nf(x,1)+"×"),num:{v:ev/EB,tol:.02,unit:"×"},numq:"el múltiplo",
    exp:`Prima = ${nf(off,2)}/${nf(p0,2)} − 1 = ${pc(off/p0-1,1)}. Equity pagado = ${nf(off,2)} × ${nf(N,0)} = ${nf(off*N,0)}; EV = equity + deuda neta = ${nf(ev,0)} ⇒ EV/EBITDA = <b>${nf(ev/EB,1)}×</b>. El múltiplo de una transacción incluye la prima de control: por eso los «precedent transactions» dan más que los comparables de bolsa.`}]});

/* ───────── Módulo 4 · Valuación relativa y EBITDA ───────── */
def("ebitda",4,"EBITDA","EBITDA bottom-up",(o={})=>{
  const NI=o.NI??R(2,30,.1),T=o.T??+(NI*R(.3,.7,.01)).toFixed(1),F=o.F??R(5,40,.5),A=o.A??R(4,25,.5),X=o.X??P([0,R(1,6,.5),-R(1,4,.5)]),v=NI+T+F+A-X;
  return[{q:`Resultado final ${nf(NI,1)}; impuesto a las ganancias ${nf(T,1)}; gastos de financiación ${nf(F,1)}; amortizaciones (incluidas en costos y gastos) ${nf(A,1)}${X?`; resultado extraordinario ${X>0?"positivo":"negativo"} de ${nf(Math.abs(X),1)}`:""}. ¿EBITDA?`,
    ...mc(v,[NI+T+F,NI+T+A-X,NI+F+A-X],x=>nf(x,1)),num:mnum(v,.004,""),
    exp:`Bottom-up: resultado final + impuesto + gastos financieros + amortizaciones ${X?(X>0?"− extraordinario positivo":"+ extraordinario negativo"):""} = <b>${nf(v,1)}</b>. Mismo número que top-down (ventas − costos − gastos + amortizaciones). No hay una norma que lo defina: hay que leer qué incluye cada uno.`}]});
def("evBridge",4,"Múltiplos comparables","EV/EBITDA de un comparable",(o={})=>{
  const SB=o.SB??R(200,1000,50)*1000,pB=o.pB??R(4,20,.5),DB=o.DB??R(1,5,.5)*1e6,CB=o.CB??R(.2,2,.1)*1e6,IB=o.IB??R(.1,.5,.05)*1e6,EB=o.EB??R(1.5,4,.1)*1e6,
    EA=o.EA??R(.8,3,.1)*1e6,CA=o.CA??R(.1,1,.1)*1e6,DA=o.DA??P([0,R(.2,1,.1)*1e6]),evB=SB*pB+DB-CB-IB,m=evB/EB,v=m*EA+CA-DA,bad=(SB*pB/EB)*EA;
  return[{q:`Comparable BB: ${nf(SB,0)} acciones a $${nf(pB,1)}; deuda ${mon(DB,0)}; caja ${mon(CB,0)}; tenencia minoritaria en otra cotizante por ${mon(IB,0)}; EBITDA ${mon(EB,0)}. Target AA: EBITDA ${mon(EA,0)}; caja ${mon(CA,0)}; deuda ${mon(DA,0)}. ¿Equity value de AA por EV/EBITDA?`,
    ...mc(v,[bad,((SB*pB+DB-CB)/EB)*EA+CA-DA,m*EA],x=>mon(x,0)),num:mnum(v,.004,"$"),
    exp:`EV de BB = market cap ${mon(SB*pB,0)} + deuda − caja − inversiones no operativas = ${mon(evB,0)} ⇒ múltiplo ${nf(m,2)}×. EV de AA = ${nf(m,2)} × ${mon(EA,0)} = ${mon(m*EA,0)}; equity = EV + caja − deuda = <b>${mon(v,0)}</b>. La inversión minoritaria se resta porque no genera EBITDA.`}]});
def("compsUnit",4,"Múltiplos comparables","Múltiplo operativo por unidad",(o={})=>{
  const SA=o.SA??R(50,200,5)*1e6,pA=o.pA??R(3,12,.5),NDA=o.NDA??R(10,100,5)*1e6,qA=o.qA??R(80,200,10),fl=P([.2,.3,.4]),NDB=o.NDB??R(5,60,5)*1e6,SB=o.SB??R(20,100,5)*1e6,qB=o.qB??R(60,250,10),
    u=(SA*pA+NDA)/qA,v=(u*qB-NDB)/SB,b1=(SA*pA/qA*qB)/SB,b2=(u*qB+NDB)/SB;
  return[{q:`La automotriz pública A produce ${qA} autos/día, tiene deuda neta ${mon(NDA,0)} y ${nf(SA,0)} acciones a $${nf(pA,1)} (float ${pc(fl,0)}). La privada B produce ${qB} autos/día, con deuda neta ${mon(NDB,0)} y ${nf(SB,0)} acciones. ¿Valor por acción de B?`,
    ...mc(v,[b1,b2,v*fl],x=>mon(x,2)),num:mnum(v,.004,"$"),
    exp:`Company value de A = ${mon(SA*pA,0)} + ${mon(NDA,0)} = ${mon(SA*pA+NDA,0)} ⇒ ${mon(u,0)} por auto/día. B: ${qB} × ${mon(u,0)} = ${mon(u*qB,0)}; equity = − deuda neta ⇒ ${mon(u*qB-NDB,0)}/${nf(SB,0)} = <b>${mon(v,2)}</b>. El float no cambia el market cap: es un distractor.`}]});
def("land",4,"Transacciones comparables","Valor por hectárea",(o={})=>{
  const Pr=o.Pr??R(60,200,.25)*1e6,Dr=o.Dr??P([0,R(1,5,.5)*1e6]),Cr=o.Cr??R(.1,1,.05)*1e6,hr=o.hr??R(8,20,1)*1000,ht=o.ht??R(5,15,1)*1000,Dt=o.Dt??R(.5,4,.5)*1e6,Ct=o.Ct??R(.2,1.5,.05)*1e6,
    u=(Pr+Dr-Cr)/hr,v=u*ht-Dt+Ct;
  return[{q:`Hace poco se vendió el equity de una firma agrícola por ${mon(Pr,0)}: ${nf(hr,0)} hectáreas propias, deuda ${mon(Dr,0)}, caja ${mon(Cr,0)}. Se quiere valuar otra similar con ${nf(ht,0)} hectáreas, deuda ${mon(Dt,0)} y caja ${mon(Ct,0)}. ¿Equity value de referencia?`,
    ...mc(v,[Pr/hr*ht-Dt+Ct,u*ht,u*ht+Dt-Ct],x=>mon(x,0)),num:mnum(v,.004,"$"),
    exp:`Firm value de la referencia = precio del equity + deuda − caja = ${mon(Pr+Dr-Cr,0)} ⇒ ${mon(u,2)}/ha. Firm value del target = ${mon(u*ht,0)}; equity = − deuda + caja = <b>${mon(v,0)}</b>. El múltiplo se arma siempre sobre firm value si el denominador (hectáreas) es un activo operativo.`}]});
def("impliedG",4,"Valor terminal","Crecimiento implícito en un múltiplo de salida",(o={})=>{
  const E=o.E??R(500,5000,10),M=o.M??R(6,12,.5),F=o.F??+(E*R(.3,.5,.01)).toFixed(0),w=o.w??R(.07,.12,.001),TV=E*M,g=(TV*w-F)/(TV+F);
  return[{q:`En el último año proyectado el EBITDA es ${nf(E,0)} y el FCFF ${nf(F,0)}. El valor terminal se calcula con un múltiplo de salida de ${nf(M,1)}× EBITDA y el WACC es ${pc(w,1)}. ¿Qué crecimiento a perpetuidad del FCFF está implícito?`,
    ...mc(g,[w-F/TV,(TV*w-F)/TV,F/TV],x=>pc(x,2)),num:pnum(g,.05),
    exp:`VT = ${nf(M,1)} × ${nf(E,0)} = ${nf(TV,0)}. Igualando a Gordon: VT = FCFF(1 + g)/(WACC − g) ⇒ g = (VT × WACC − FCFF)/(VT + FCFF) = (${nf(TV*w,1)} − ${nf(F,0)})/${nf(TV+F,0)} = <b>${pc(g,2)}</b>. Buena práctica: chequear que el múltiplo de salida no implique un g irreal (mayor que la economía).`}]});

/* ───────── Módulo 5 · Venture capital y private equity ───────── */
def("prePost",5,"Pre-money y post-money","Ronda de equity",(o={})=>{
  const I=o.I??R(.5,5,.25),pre=o.pre??+(I*R(2.5,9,.5)).toFixed(2),N=o.N??R(5,20,1),pps=pre/N,ns=I/pps,post=pre+I,v=I/post;
  return[{q:`Un fondo invierte US$ ${nf(I,2)} M con valuación pre-money de ${nf(pre,2)} M. Los fundadores tienen ${nf(N,0)} M de acciones. ¿Qué porcentaje del equity post-money recibe el fondo?`,
    ...mc(v,[I/pre,ns/N,I/(post+I)],x=>pc(x,1)),num:pnum(v,.05),
    exp:`Precio por acción = pre/N = ${nf(pps,4)}; acciones nuevas = ${nf(I,2)}/${nf(pps,4)} = ${nf(ns,3)} M; post-money = ${nf(post,2)} ⇒ stake = I/post = <b>${pc(v,1)}</b> (no I/pre = ${pc(I/pre,1)}). Los fundadores se diluyen ese mismo porcentaje.`}]});
def("dilRounds",5,"Dilución","Dilución acumulada de fundadores",(o={})=>{
  const d=o.d??P([.1,.15,.2,.25]),k=o.k??R(3,7,1),s0=o.s0??P([1,.9,.8]),v=s0*Math.pow(1-d,k);
  return[{q:`Los fundadores tienen ${pc(s0,0)} antes de la seed. Levantan ${k} rondas y en cada una ceden ${pc(d,0)} del equity post-money (sin ejercer pro-rata). ¿Qué porcentaje conservan al final?`,
    ...mc(v,[s0-k*d,s0*(1-d*k/2),s0*Math.pow(1-d,k-1)],x=>pc(x,1)),num:pnum(v,.05),
    exp:`La dilución es multiplicativa: ${pc(s0,0)} × (1 − ${pc(d,0)})<sup>${k}</sup> = <b>${pc(v,1)}</b>. Por eso importa cuánto se diluye por ronda: con poca dilución por ronda (caso Stripe, < 5% después de la Serie A) los fundadores conservan el control tras muchas rondas.`}]});
def("ratchetT",5,"Anti-dilución","Full ratchet en un down round",(o={})=>{
  const F=o.F??R(5,10,.5),IA=o.IA??R(2,5,.5),PA=1,SA=IA/PA,IB=o.IB??R(2,5,.5),sB=o.sB??R(.3,.45,.025),SB=sB*(F+SA)/(1-sB),PB=IB/SB,aR=sB*IA/IB,v=1-sB-aR,np=F/(F+SA+SB);
  return[{q:`Fundadores con ${nf(F,1)} M de acciones. La Serie A invirtió US$ ${nf(IA,1)} M a $1,00 por acción con cláusula full ratchet. En la Serie B (down round) entran US$ ${nf(IB,1)} M y el inversor B exige ${pc(sB,1)} del equity post-money. ¿Qué porcentaje les queda a los fundadores?`,
    ...mc(v,[np,1-sB-SA/(F+SA+SB),aR],x=>pc(x,1)),num:pnum(v,.05),
    exp:`Sin protección B recibe ${nf(SB,2)} M de acciones (precio ${mon(PB,3)}) y los fundadores quedan con ${pc(np,1)}. Con full ratchet, A se reprecia al precio de B: obtiene por cada dólar lo mismo que B ⇒ A% = ${pc(sB,1)} × ${nf(IA,1)}/${nf(IB,1)} = ${pc(aR,1)}. Fundadores = 1 − ${pc(sB,1)} − ${pc(aR,1)} = <b>${pc(v,1)}</b>: absorben toda la dilución económica.`}]});
def("waAvg",5,"Anti-dilución","Weighted average (narrow o broad)",(o={})=>{
  const F=o.F??R(5,10,.5),IA=o.IA??R(2,5,.5),SA=IA,IB=o.IB??R(2,5,.5),sB=o.sB??R(.3,.45,.025),SB=sB*(F+SA)/(1-sB),PB=IB/SB,br=o.br??P([true,false]),
    wap=br?(1*(F+SA)+PB*SB)/(F+SA+SB):(1*SA+PB*SB)/(SA+SB),Aadj=IA/wap,aP=sB*Aadj/SB,v=1-sB-aP,fr=1-sB-sB*IA/IB;
  return[{q:`Fundadores ${nf(F,1)} M de acciones; Serie A invirtió US$ ${nf(IA,1)} M a $1,00 con anti-dilución <b>weighted average ${br?"broad-based":"narrow-based"}</b>. En la Serie B entran US$ ${nf(IB,1)} M y B exige ${pc(sB,1)} post-money. Con el método de clase, ¿qué porcentaje queda a los fundadores?`,
    ...mc(v,[fr,1-sB-sB*(IA/((1*(br?SA:F+SA)+PB*SB)/((br?SA:F+SA)+SB)))/SB,F/(F+SA+SB)],x=>pc(x,1)),num:pnum(v,.05),
    exp:`Sin protección B recibiría ${nf(SB,2)} M de acciones a ${mon(PB,3)}. Precio promedio ponderado (${br?"incluye fundadores":"solo A y B"}): ${nf(wap,4)}. Acciones ajustadas de A = ${nf(IA,1)}/${nf(wap,4)} = ${nf(Aadj,3)} M ⇒ A% = ${pc(sB,1)} × ${nf(Aadj,3)}/${nf(SB,3)} = ${pc(aP,1)}. Fundadores = <b>${pc(v,1)}</b> (con full ratchet serían ${pc(fr,1)}). Broad-based protege menos al VC y diluye menos a los fundadores.`}]});
def("waterfall",5,"Fondos de PE","Cascada de distribución y carry",(o={})=>{
  const S=o.S??R(50,300,10),n=o.n??R(3,7,1),f=o.f??P([.015,.02]),h=o.h??P([.08,.1]),c=o.c??.2,X=o.X??+(S*R(1.8,5,.1)).toFixed(0),fee=S*f*n,hu=S*h*n,rem=X-fee-S-hu,v=c*rem;
  return[{q:`Un fondo levanta US$ ${nf(S,0)} M de LPs, invierte todo y liquida en ${n} años por ${nf(X,0)}. Management fee ${pc(f,1)} anual sobre lo comprometido; hurdle ${pc(h,0)} anual simple; carried interest ${pc(c,0)}. ¿Cuánto cobra el GP de carry?`,
    ...mc(v,[c*(X-S),c*(X-S-hu),c*(X-fee-S)],x=>um(x,1)),num:mnum(v),
    exp:`Cascada: (1) fees ${nf(fee,1)}; (2) devolución del capital ${nf(S,0)}; (3) hurdle ${nf(hu,1)}; remanente = ${nf(rem,1)}; (4) carry ${pc(c,0)} = <b>${um(v,1)}</b>; (5) el ${pc(1-c,0)} restante (${nf(rem-v,1)}) va a los LPs. El GP gana fees aunque no haya ganancia; el carry solo si se supera el hurdle.`}]});
def("lbo",5,"LBO","TIR de un leveraged buyout",(o={})=>{
  const E0=o.E0??R(20,80,1),M1=o.M1??R(5,8,.5),L=o.L??R(.5,.75,.05),n=o.n??P([4,5]),gE=o.gE??R(.03,.12,.01),M2=o.M2??+(M1+R(-.5,1.5,.5)).toFixed(1),rp=o.rp??R(.3,.8,.05),
    EV0=E0*M1,D0=EV0*L,Eq0=EV0-D0,En=E0*Math.pow(1+gE,n),Dn=D0*(1-rp),Eqn=M2*En-Dn,mo=Eqn/Eq0,v=Math.pow(mo,1/n)-1,bad=Math.pow(M2*En/Eq0,1/n)-1;
  return[{q:`Un fondo compra una empresa con EBITDA ${nf(E0,0)} a ${nf(M1,1)}× (firm value ${nf(EV0,0)}), financiando ${pc(L,0)} con deuda. En ${n} años el EBITDA crece ${pc(gE,0)} anual, se repaga ${pc(rp,0)} de la deuda con la caja generada y se vende a ${nf(M2,1)}× EBITDA. ¿TIR del equity?`,
    ...mc(v,[bad,Math.pow(M2*En/EV0,1/n)-1,(mo-1)/n],x=>pc(x,1)),num:pnum(v,.1),
    exp:`Equity inicial = ${nf(EV0,0)} × ${pc(1-L,0)} = ${nf(Eq0,1)}. Salida: EV = ${nf(M2,1)} × ${nf(En,2)} = ${nf(M2*En,1)}; menos deuda remanente ${nf(Dn,1)} ⇒ equity ${nf(Eqn,1)}. MOIC = ${nf(mo,2)}× ⇒ TIR = MOIC<sup>1/${n}</sup> − 1 = <b>${pc(v,1)}</b>. Las tres palancas: crecer EBITDA, expandir múltiplo y desapalancar. Si se olvida restar la deuda a la salida se sobreestima (${pc(bad,1)}).`}]});
def("vcMethod",5,"Método VC","Participación requerida",(o={})=>{
  const X=o.X??R(50,400,10),n=o.n??R(4,7,1),r=o.r??P([.3,.4,.5,.6]),I=o.I??R(2,15,.5),post=X/Math.pow(1+r,n),v=I/post;
  return[{q:`Una startup podría valer US$ ${nf(X,0)} M en ${n} años (salida). El VC exige ${pc(r,0)} de TIR y aporta ${nf(I,1)} hoy. Sin dilución futura, ¿qué porcentaje del equity debe pedir?`,
    ...mc(v,[I/X,I/(post-I),I*(1+r*n)/X],x=>pc(x,1)),num:pnum(v,.05),
    exp:`Post-money hoy = valor de salida/(1 + TIR)<sup>n</sup> = ${nf(X,0)}/${nf(Math.pow(1+r,n),3)} = ${nf(post,2)}. Stake = I/post = <b>${pc(v,1)}</b>; pre-money = ${nf(post-I,2)}. Las TIR exigidas son altas porque la mayoría de las startups fracasa (en clase: 3% éxito, 30% venta, 67% fracaso).`}]});

/* ───────── Módulo 6 · IPO ───────── */
def("ipoDisc",6,"IPO discount","Valor por acción después de la IPO",(o={})=>{
  const N=o.N??R(10,100,5),V=o.V??+(N*R(5,40,.5)).toFixed(0),d=o.d??R(.05,.2,.01),n=o.n??+(N*R(.2,1,.05)).toFixed(0),v0=V/N,p=v0*(1-d),v=(V+n*p)/(N+n);
  return[{q:`Antes de la IPO el equity vale (intrínseco) US$ ${nf(V,0)} M con ${nf(N,0)} M de acciones. Se colocan ${nf(n,0)} M de acciones nuevas (100% primaria) con un descuento de ${pc(d,0)} sobre el valor intrínseco. ¿Valor intrínseco por acción después de la IPO?`,
    ...mc(v,[p,v0,(V+n*v0)/(N+n)*(1-d)],x=>mon(x,3)),num:mnum(v,.003,"$"),
    exp:`Precio IPO = ${mon(v0,3)} × (1 − ${pc(d,0)}) = ${mon(p,3)}. Post-money = ${nf(V,0)} + ${nf(n,0)} × ${nf(p,3)} = ${nf(V+n*p,1)} sobre ${nf(N+n,0)} M de acciones ⇒ <b>${mon(v,3)}</b>. El descuento es una transferencia de valor de los accionistas viejos a los nuevos; remunera la incertidumbre y la falta de liquidez inicial.`}]});
def("greenshoe",6,"Greenshoe","Sobrecolocación y estabilización",(o={})=>{
  const B=o.B??R(100,500,1),p=o.p??R(15,50,1),pm=o.pm??+(p*R(.75,.95,.01)).toFixed(2),f=.15,s=B*f,v=s*(p-pm);
  return[{q:`Los underwriters se comprometen a colocar ${nf(B,0)} M de acciones a $${nf(p,2)} y sobrecolocan 15% (greenshoe). Después de la IPO el precio cae a $${nf(pm,2)} y cubren toda la posición corta comprando en el mercado. ¿Resultado de esa cobertura?`,
    ...mc(v,[B*(p-pm),s*pm,(B+s)*(p-pm)],x=>um(x,1)),num:mnum(v),
    exp:`Se vendieron ${nf(B+s,0)} M de acciones a $${nf(p,2)}; la posición corta es de ${nf(s,1)} M. Si el precio baja, no se ejerce la opción: se recompran en el mercado, lo que sostiene el precio, y se gana ${nf(s,1)} × (${nf(p,2)} − ${nf(pm,2)}) = <b>${um(v,1)}</b>. Si el precio sube, se ejerce la greenshoe: la emisora entrega las acciones al precio de la IPO y no hay pérdida.`}]});
def("dutch",6,"Subastas","Precio de corte (subasta holandesa modificada)",(o={})=>{
  let bids,Q,c;for(let k=0;k<100;k++){const base=R(8,30,.5);bids=Array.from({length:6},(_,i)=>({p:+(base*(1.12-.04*i)).toFixed(2),q:R(5,30,1)}));Q=R(30,90,5);let cum=0;c=null;for(const b of bids){cum+=b.q;if(cum>=Q){c=b;break}}if(c&&c!==bids[0])break}
  const sorted=bids.slice().sort((a,b)=>b.p-a.p);let cum=0,pay=0;for(const b of sorted){const tk=Math.min(b.q,Q-cum);if(tk<=0)break;pay+=tk*b.p;cum+=tk}
  const v=c.p,ix=bids.indexOf(c);
  return[{q:`Se colocan ${Q} M de acciones. Ofertas recibidas (precio; cantidad en M): ${bids.map(b=>`$${nf(b.p,2)}; ${b.q}`).join(" · ")}. Con subasta holandesa modificada, ¿precio de corte?`,
    ...mc(`$${nf(v,2)}`,bids.filter(b=>b!==c).map(b=>`$${nf(b.p,2)}`).filter((_,i,a)=>true).slice(Math.max(0,ix-2),ix+1),x=>x),
    exp:`Se ordenan de mayor a menor precio y se acumula hasta cubrir ${Q} M: el corte es <b>$${nf(v,2)}</b>, y <i>todos</i> pagan ese precio (recaudación ${um(Q*v,1)}). Con adjudicación al precio ofrecido por cada uno (lo que la clase llama «pura») se recaudaría ${um(pay,1)}, pero dos inversores pagarían precios distintos por lo mismo.`}]});

/* ───────── Módulo 7 · Deuda, project finance y reestructuración ───────── */
def("dscr",7,"Covenants","DSCR y cobertura",(o={})=>{
  const CF=o.CF??R(40,200,1),D=o.D??R(150,800,10),r=o.r??R(.06,.12,.005),am=o.am??R(.08,.2,.01),mn=o.mn??P([1.2,1.25,1.3,1.5]),I=D*r,Pp=D*am,v=CF/(I+Pp);
  return[{q:`Un proyecto genera flujo disponible para el servicio de deuda de US$ ${nf(CF,0)} M. Deuda ${nf(D,0)} a ${pc(r,1)}; amortiza ${pc(am,0)} del capital este año. El covenant exige DSCR ≥ ${nf(mn,2)}×. ¿DSCR y cumple?`,
    ...mc(`${nf(v,2)}× — ${v>=mn?"cumple":"incumple"}`,[`${nf(CF/I,2)}× — ${CF/I>=mn?"cumple":"incumple"}`,`${nf(CF/Pp,2)}× — ${CF/Pp>=mn?"cumple":"incumple"}`,`${nf(v,2)}× — ${v>=mn?"incumple":"cumple"}`],x=>x),
    num:{v,tol:.01,unit:"×"},numq:"el DSCR",
    exp:`Servicio de deuda = intereses ${nf(I,1)} + capital ${nf(Pp,1)} = ${nf(I+Pp,1)}. DSCR = ${nf(CF,0)}/${nf(I+Pp,1)} = <b>${nf(v,2)}×</b> ⇒ ${v>=mn?"cumple":"incumple: es un evento de default técnico (con período de cura, según el contrato)"}. La cobertura de intereses (${nf(CF/I,2)}×) mira solo intereses; en project finance manda el DSCR.`}]});
def("canje",7,"Canje de deuda","Tender, hold-outs y bono nuevo",(o={})=>{
  const M=o.M??P([100,200,300,400,500]),h=o.h??P([.1,.15,.2,.25,.3,.4]),u=o.u??+(M*(1-h)*R(.05,.25,.01)).toFixed(0),acc=M*(1-h),nb=acc-u,tp=u/acc,ask=o.ask??P(["nuevo","tender"]);
  const q=`Un bono de US$ ${M} M se canjea a la par por un bono nuevo más un pago en efectivo. Se espera ${pc(h,0)} de hold-outs (cobran al vencimiento original). El pago upfront total es US$ ${u} M.`;
  return ask==="nuevo"?[{q:q+" ¿Monto del bono nuevo?",...mc(nb,[M-u,M*(1-h),M*(1-h)+u],x=>um(x,1)),num:mnum(nb),
      exp:`Adhieren ${nf(acc,0)} (${pc(1-h,0)} de ${M}). Canje a la par neto del efectivo: bono nuevo = ${nf(acc,0)} − ${u} = <b>${um(nb,1)}</b>. Hold-outs: ${nf(M*h,0)} al vencimiento original.`}]
   :[{q:q+" ¿Qué porcentaje de lo que entra al canje se paga en efectivo (% tender)?",...mc(tp,[u/M,u/(M*h),u/nb],x=>pc(x,2)),num:pnum(tp,.05),
      exp:`El tender se mide sobre lo que adhiere: ${u}/(${M} × ${pc(1-h,0)}) = ${u}/${nf(acc,0)} = <b>${pc(tp,2)}</b>. El resto (${nf(nb,0)}) se canjea por el bono nuevo.`}]});
def("recupero",7,"Recupero","Valor presente de un bono del canje",(o={})=>{
  const c=o.c??R(.02,.08,.005),n=o.n??R(5,15,1),y=o.y??R(.1,.22,.005),r=o.r??P([1,1,.8,.7]),pv=r*1000*(c*ann(y,n)+Math.pow(1+y,-n)),v=pv/1000;
  return[{q:`Por cada VN 1.000 de deuda vieja se entregan VN ${nf(r*1000,0)} de un bono bullet a ${n} años con cupón anual ${pc(c,1)}. La curva del emisor para ese plazo rinde ${pc(y,1)}. ¿Recupero (VP/VN original)?`,
    ...mc(v,[r,r*(c*n+1)/(1+y*n),r*Math.pow(1+y,-n)],x=>pc(x,1)),num:pnum(v,.05),
    exp:`VP = ${nf(r*1000,0)} × [${pc(c,1)} × (1 − 1,${String(Math.round(y*1000)).padStart(3,"0")}<sup>−${n}</sup>)/${pc(y,1)} + 1,${String(Math.round(y*1000)).padStart(3,"0")}<sup>−${n}</sup>] = ${nf(pv,1)} ⇒ recupero <b>${pc(v,1)}</b>; quita económica ${pc(1-v,1)}${r===1?" aunque la quita nominal sea 0%":""}. Plazo y cupón bajo son quitas que no se ven en el valor nominal.`}]});
H.recupero=(o={})=>{const cash=R(.35,.6,.01),y1=R(.12,.2,.005),y2=y1+R(.01,.04,.005),a={c:R(.08,.11,.005),n:5,r:R(.65,.8,.01)},b={c:R(.02,.045,.005),n:12,r:1},
  va=a.r*(a.c*ann(y1,a.n)+Math.pow(1+y1,-a.n)),vb=b.r*(b.c*ann(y2,b.n)+Math.pow(1+y2,-b.n)),L=[["Efectivo",cash],["Bono a 5 años con quita",va],["Bono par a 12 años",vb]].sort((x,y)=>y[1]-x[1]);
  return[{q:`Menú de un canje por VN 1.000: (i) efectivo ${nf(cash*1000,0)}; (ii) VN ${nf(a.r*1000,0)} de un bono a 5 años cupón ${pc(a.c,1)} (curva 5 años: ${pc(y1,1)}); (iii) VN 1.000 de un bono a 12 años cupón ${pc(b.c,1)} (curva 12 años: ${pc(y2,1)}). Bullets, cupones anuales. ¿Qué opción tiene mayor recupero?`,
    ...mc(L[0][0],[L[1][0],L[2][0],"Las tres tienen el mismo recupero"],x=>x),
    exp:`Recuperos: efectivo ${pc(cash,1)}; bono 5 años ${pc(va,1)}; bono par 12 años ${pc(vb,1)}. Gana <b>${L[0][0].toLowerCase()}</b>. Cada tramo se descuenta con la tasa de <i>su</i> plazo. El menú existe porque cada acreedor tiene su restricción: el fondo que compró barato quiere efectivo; el retail que no puede mostrar quita nominal elige el bono par aunque valga menos.`}]};
def("prelacion",7,"Quiebra y prelación","Recupero de quirografarios",(o={})=>{
  const V=o.V??R(200,600,10),gx=o.gx??+(V*R(.05,.1,.01)).toFixed(0),S=o.S??R(80,250,10),Cv=o.Cv??+(S*R(.6,1.2,.05)).toFixed(0),L=o.L??R(20,60,5),U=o.U??R(150,500,10);
  const net=V-gx,sec=Math.min(S,Cv),def_=S-sec,rem=net-sec-L,uTot=U+def_,v=Math.max(0,Math.min(1,rem/uTot));
  return[{q:`En la liquidación se obtienen US$ ${nf(V,0)} M; gastos del proceso ${nf(gx,0)}. Banco con hipoteca: crédito ${nf(S,0)}, el inmueble se vendió en ${nf(Cv,0)}. Créditos laborales con privilegio general ${nf(L,0)}. Quirografarios ${nf(U,0)}. ¿Qué porcentaje cobran los quirografarios?`,
    ...mc(v,[Math.max(0,Math.min(1,(net-S-L)/U)),Math.max(0,Math.min(1,rem/U)),Math.max(0,Math.min(1,(V-S-L)/U))],x=>pc(x,1)),num:pnum(v,.1),
    exp:`Neto de gastos = ${nf(net,0)}. El hipotecario cobra sobre su bien hasta ${nf(sec,0)}${def_>0?` y el saldo (${nf(def_,0)}) concurre como quirografario`:""}. Laborales ${nf(L,0)}. Quedan ${nf(rem,0)} para quirografarios por ${nf(uTot,0)} ⇒ <b>${pc(v,1)}</b>. El accionista cobra solo si sobra después de todos los acreedores.`}]});

/* ───────── Módulo 8 · Capital de trabajo y dividendos ───────── */
def("ccc",8,"Capital de trabajo","Ciclo de conversión de caja",(o={})=>{
  const Rv=o.Rv??R(2000,9000,100)*1000,cg=o.cg??R(.25,.6,.01),sg=o.sg??R(.2,.45,.01),C=Rv*cg,S=Rv*sg,dso=R(15,70,1),dio=R(20,120,1),dpo=R(15,60,1),
    AR=Math.round(Rv*dso/365),INV=Math.round(C*dio/365),AP=Math.round((C+S)*dpo/365),a=AR/Rv*365,b=INV/C*365,c=AP/(C+S)*365,v=a+b-c,alt=a+b-AP/C*365;
  return[{q:`Ventas ${mon(Rv,0)}; CMV ${mon(C,0)}; SG&A ${mon(S,0)}. Cuentas por cobrar ${mon(AR,0)}; inventarios ${mon(INV,0)}; cuentas por pagar ${mon(AP,0)}. Con las definiciones de clase (DPO sobre CMV + SG&A), ¿ciclo de conversión de caja en días?`,
    ...mc(v,[alt,a+b+c,a+c-b],x=>nf(x,1)+" días"),num:{v,tol:.6,unit:"días"},numq:"los días del ciclo",
    exp:`DSO = CxC/ventas × 365 = ${nf(a,1)}; DIO = inventarios/CMV × 365 = ${nf(b,1)}; DPO = CxP/(CMV + SG&A) × 365 = ${nf(c,1)}. CCC = DSO + DIO − DPO = <b>${nf(v,1)} días</b>. Cuanto más corto, menos caja inmoviliza el crecimiento (Dell llegó a 4 días; Apple, negativo).`}]});
H.ccc=(o={})=>{const C=R(2000,9000,10),d1=R(50,90,1),d2=R(25,45,1),v=C/365*(d1-d2),bad=C/12*(d1-d2)/30;
  return[{q:`Una empresa con CMV anual de US$ ${nf(C,0)} M baja sus días de inventario de ${d1} a ${d2} con un modelo «build to order». ¿Cuánta caja libera?`,
    ...mc(v,[C/12*(d1-d2)/12,C/365*d1,C/365*d2],x=>um(x,0)),num:mnum(v),
    exp:`Inventario = CMV/365 × DIO. Liberación = ${nf(C,0)}/365 × (${d1} − ${d2}) = <b>${um(v,0)}</b>. Además baja la obsolescencia: en el caso Dell, menos componentes en stock en una industria donde los precios caen rápido.`}]};
def("wkGrowth",8,"Capital de trabajo","Caja que consume el crecimiento",(o={})=>{
  const Rv=o.Rv??R(5,20,.5),g=o.g??R(.08,.3,.01),dso=R(20,60,1),dio=R(30,90,1),dpo=R(20,60,1),cg=R(.3,.6,.01),sg=R(.15,.35,.01),
    wk=Rv*(dso/365+cg*dio/365-(cg+sg)*dpo/365),v=wk*g;
  return[{q:`Ventas US$ ${nf(Rv,1)} M; CMV ${pc(cg,0)} y SG&A ${pc(sg,0)} de ventas; DSO ${dso}, DIO ${dio}, DPO ${dpo} días (DPO sobre CMV + SG&A). Si las ventas crecen ${pc(g,0)} con días y márgenes estables, ¿cuánta caja absorbe el capital de trabajo ese año?`,
    ...mc(v,[wk,Rv*g*(dso+dio-dpo)/365,wk*(1+g)],x=>um(x,2)),num:mnum(v),
    exp:`CT = CxC + inventarios − CxP = ${nf(Rv,1)} × [${dso}/365 + ${nf(cg,2)} × ${dio}/365 − ${nf(cg+sg,2)} × ${dpo}/365] = ${nf(wk,3)}. Con días estables el CT crece al ritmo de las ventas: ΔCT = ${nf(wk,3)} × ${pc(g,0)} = <b>${um(v,2)}</b> que restan del FCFF.`}]});
def("repoEPS",8,"Recompra de acciones","Efecto en el EPS",(o={})=>{
  const NI=o.NI??R(50,500,5),N=o.N??R(50,400,10),pe=o.pe??R(8,25,.5),Pp=+(NI/N*pe).toFixed(2),C=o.C??+(NI*R(1,4,.1)).toFixed(0),y=o.y??R(.02,.06,.005),t=o.t??P([.25,.3,.35]),
    eps0=NI/N,NIn=NI-C*y*(1-t),Nn=N-C/Pp,v=NIn/Nn/eps0-1;
  return[{q:`Ganancia neta US$ ${nf(NI,0)} M; ${nf(N,0)} M de acciones a $${nf(Pp,2)}. Se usan ${nf(C,0)} de caja (que rendía ${pc(y,1)} antes de impuestos; t = ${pc(t,0)}) para recomprar acciones a ese precio. ¿Variación del EPS?`,
    ...mc(v,[NI/Nn/eps0-1,NIn/N/eps0-1,-v],x=>(x>=0?"+":"")+pc(x,1)),num:pnum(v,.05),
    exp:`Acciones recompradas = ${nf(C,0)}/${nf(Pp,2)} = ${nf(C/Pp,2)} M. Resultado pro forma = ${nf(NI,0)} − ${nf(C,0)} × ${pc(y,1)} × ${nf(1-t,2)} = ${nf(NIn,2)}. EPS ${nf(eps0,3)} → ${nf(NIn/Nn,3)}: <b>${(v>=0?"+":"")+pc(v,1)}</b>. Es accretive si el earnings yield (1/P/E = ${pc(1/pe,2)}) supera el rendimiento neto de la caja (${pc(y*(1-t),2)}). Un dividendo del mismo monto deja el EPS igual (no cambia la cantidad de acciones) pero baja el precio.`}]});
def("split",8,"Splits y dividendos en acciones","Ajuste de precio",(o={})=>{
  const Pp=o.Pp??R(20,300,1),k=o.k??P(["split 2:1","split 3:1","split 5:1","dividendo en acciones del 10%","dividendo en acciones del 25%"]),f=k.startsWith("split")?+k[6]:1+parseInt(k.match(/\d+/)[0])/100,v=Pp/f;
  return[{q:`Una acción cotiza a $${nf(Pp,2)}. La empresa hace un ${k}. Sin otros cambios, ¿a qué precio debería cotizar después?`,
    ...mc(v,[Pp,Pp*f,Pp*(1-(f-1))],x=>mon(x,2)),num:mnum(v,.003,"$"),
    exp:`La cantidad de acciones se multiplica por ${nf(f,2)} y el valor total no cambia (no hay caja que salga ni cambia el activo): precio = ${nf(Pp,2)}/${nf(f,2)} = <b>${mon(v,2)}</b>. El P/E y el porcentaje de cada accionista quedan iguales; sirve para bajar el precio por acción o para «pagar» sin usar caja.`}]});
def("tsr",8,"Retorno al accionista","Dividend yield y TSR",(o={})=>{
  const P0=o.P0??R(20,150,.5),D=o.D??+(P0*R(.01,.07,.001)).toFixed(2),P1=o.P1??+(P0*R(.85,1.3,.01)).toFixed(2),EPS=+(D/R(.2,.8,.05)).toFixed(2),v=(P1-P0+D)/P0;
  return[{q:`Una acción valía $${nf(P0,2)} hace un año y hoy vale $${nf(P1,2)}. En el año pagó dividendos por $${nf(D,2)}; el EPS fue $${nf(EPS,2)}. ¿Retorno total al accionista (TSR)?`,
    ...mc(v,[(P1-P0)/P0,D/P0,(P1-P0+D)/P1],x=>pc(x,2)),num:pnum(v),
    exp:`TSR = (P₁ − P₀ + D)/P₀ = (${nf(P1,2)} − ${nf(P0,2)} + ${nf(D,2)})/${nf(P0,2)} = <b>${pc(v,2)}</b>: ganancia de capital ${pc((P1-P0)/P0,2)} + dividend yield ${pc(D/P0,2)}. Payout = D/EPS = ${pc(D/EPS,0)}.`}]});
def("fcfeDiv",8,"Política de dividendos","Capacidad de pago de dividendos (FCFE)",(o={})=>{
  const NI=o.NI??R(50,300,5),DA=+(NI*R(.2,.6,.01)).toFixed(0),cx=+(NI*R(.4,1,.01)).toFixed(0),dW=+(NI*R(-.1,.25,.01)).toFixed(0),nb=+(NI*R(-.3,.4,.01)).toFixed(0),v=NI+DA-cx-dW+nb;
  return[{q:`Resultado neto US$ ${nf(NI,0)} M; amortizaciones ${nf(DA,0)}; capex ${nf(cx,0)}; aumento de capital de trabajo ${nf(dW,0)}; ${nb>=0?`nueva deuda neta ${nf(nb,0)}`:`amortización neta de deuda ${nf(-nb,0)}`}. ¿Cuánto podría pagar de dividendos sin consumir caja (FCFE)?`,
    ...mc(v,[NI,NI+DA-cx-dW,NI-cx+dW+nb],x=>um(x,0)),num:mnum(v),
    exp:`FCFE = resultado neto + D&A − capex − ΔCT + deuda neta = <b>${um(v,0)}</b>. Pagar más que el FCFE se financia con caja o deuda; pagar menos acumula caja ociosa (el problema de agencia que motiva recompras o dividendos, como en Apple).`}]});

/* ───────── Parte B: ejercicios integradores para el simulacro ───────── */
function exB1(o={}){
  const F=[R(40,80,1),0,0];F[1]=+(F[0]*R(1.08,1.25,.01)).toFixed(0);F[2]=+(F[1]*R(1.05,1.2,.01)).toFixed(0);
  const rf=o.rf??R(.03,.045,.005),bu=o.bu??R(.7,1.1,.01),m=o.m??R(.055,.075,.005),g=o.g??R(0,.03,.005),D0=o.D0??R(300,600,30),am=D0/3,i=o.i??R(.08,.12,.005),kd=o.kd??R(.07,.1,.005),t=o.t??P([.3,.35]),
    ku=rf+bu*m,pvF=F.reduce((s,f,k)=>s+f/Math.pow(1+ku,k+1),0),TV=F[2]*(1+g)/(ku-g),pvTV=TV/Math.pow(1+ku,3),VU=pvF+pvTV,
    ts=[0,1,2].map(k=>(D0-am*k)*i*t),pvTS=ts.reduce((s,x,k)=>s+x/Math.pow(1+kd,k+1),0),APV=VU+pvTS,EQ=APV-D0;
  return{t:"Ejercicio · Valuación por APV",mod:2,topic:"APV",
    intro:`Se valúa una empresa comprada por un fondo de PE que irá repagando su deuda. FCFF proyectados (US$ M): año 1 ${F[0]}, año 2 ${F[1]}, año 3 ${F[2]}; desde el año 4 crecen ${pc(g,1)} a perpetuidad. Beta desapalancada ${nf(bu,2)}, r<sub>f</sub> ${pc(rf,1)}, prima de mercado ${pc(m,1)}. Deuda actual ${D0} al ${pc(i,1)} anual, intereses sobre saldo inicial, amortiza ${nf(am,0)} por año (termina en el año 3). Impuesto ${pc(t,0)}. Los escudos fiscales se descuentan a k<sub>d</sub> = ${pc(kd,1)}.`,
    parts:[
     {q:"a) Costo del capital desapalancado k<sub>u</sub> (%)",type:"num",v:ku*100,tol:.02,unit:"%",exp:`k<sub>u</sub> = ${pc(rf,1)} + ${nf(bu,2)} × ${pc(m,1)} = <b>${pc(ku,2)}</b>. En APV los flujos de la firma se descuentan como si no hubiera deuda.`},
     {q:"b) Valor terminal al año 3 (US$ M)",type:"num",v:TV,tol:Math.max(.5,TV*.004),unit:"M",exp:`VT = FCFF₃ × (1 + g)/(k<sub>u</sub> − g) = ${F[2]} × ${nf(1+g,3)}/(${pc(ku,2)} − ${pc(g,1)}) = <b>${nf(TV,1)}</b>.`},
     {q:"c) Valor de la firma sin deuda V<sub>U</sub> (US$ M)",type:"num",v:VU,tol:Math.max(.5,VU*.004),unit:"M",exp:`VP de los FCFF = ${nf(pvF,1)}; VP del VT = ${nf(pvTV,1)} ⇒ V<sub>U</sub> = <b>${nf(VU,1)}</b>.`},
     {q:"d) VP de los escudos fiscales (US$ M)",type:"num",v:pvTS,tol:Math.max(.1,pvTS*.005),unit:"M",exp:`Escudos = intereses × t: ${ts.map(x=>nf(x,2)).join(", ")}, descontados a ${pc(kd,1)} ⇒ <b>${nf(pvTS,2)}</b>. No hay escudo después del año 3 porque la deuda se cancela.`},
     {q:"e) Equity value (US$ M)",type:"num",v:EQ,tol:Math.max(.5,Math.abs(EQ)*.004),unit:"M",exp:`APV = ${nf(VU,1)} + ${nf(pvTS,2)} = ${nf(APV,1)}; equity = APV − deuda ${D0} = <b>${nf(EQ,1)}</b>.`},
     {q:"f) ¿Por qué se elige APV y no WACC en este caso?",type:"mc",...mc("Porque la deuda se repaga rápido y la estructura de capital cambia cada año; un WACC constante supone D/V fijo",["Porque el APV siempre da un valor mayor","Porque con APV no hace falta proyectar flujos","Porque el WACC no admite impuestos"],x=>x),exp:"El WACC con pesos fijos supone una estructura de capital estable. Con desapalancamiento (LBO, reestructuras) conviene separar el valor operativo (V<sub>U</sub>) del valor de la financiación (escudos), que es lo que hace el APV."}]}}
function exB2(o={}){
  let F,pB,SB,pC,SC,IB,IC,Tpre,sC,V,bP,cP,fP,Tot,price,nB,nC,tr=0;do{F=o.F??R(50,200,10)*1000;pB=o.pB??R(10,30,1);SB=o.SB??R(20,80,5)*1000;pC=o.pC??+(pB*R(.4,.7,.05)).toFixed(2);SC=o.SC??R(10,40,5)*1000;
    IB=SB*pB;IC=SC*pC;Tpre=F+SB+SC;sC=SC/Tpre;V=IC/sC;bP=IB/V;cP=IC/V;fP=1-bP-cP;Tot=F/fP;price=V/Tot;nB=bP*Tot;nC=cP*Tot;tr++}while(fP<.12&&tr<200);
  return{t:"Ejercicio · Down round con full ratchet",mod:5,topic:"Anti-dilución",
    intro:`Los fundadores tienen ${nf(F,0)} acciones ordinarias. El inversor B suscribió ${nf(SB,0)} preferidas a $${nf(pB,2)} (convertibles 1:1, full ratchet). Luego entra C con ${nf(SC,0)} preferidas a $${nf(pC,2)} (también full ratchet). Con el método de la práctica: el valor del equity surge del precio de C y B y C deben conservar el valor de lo que invirtieron.`,
    parts:[
     {q:"a) Valor total del equity implícito en la ronda de C ($)",type:"num",v:V,tol:Math.max(1,V*.003),unit:"$",exp:`Antes del ajuste C tendría ${nf(SC,0)}/${nf(Tpre,0)} = ${pc(sC,2)}. Equity = ${mon(IC,0)}/${pc(sC,2)} = <b>${mon(V,0)}</b> (= $${nf(pC,2)} × ${nf(Tpre,0)} acciones).`},
     {q:"b) Participación de B después del ajuste (%)",type:"num",v:bP*100,tol:.05,unit:"%",exp:`B conserva el valor invertido: ${mon(IB,0)}/${mon(V,0)} = <b>${pc(bP,2)}</b>.`},
     {q:"c) Participación de los fundadores (%)",type:"num",v:fP*100,tol:.05,unit:"%",exp:`C = ${mon(IC,0)}/${mon(V,0)} = ${pc(cP,2)}. Fundadores = 1 − ${pc(bP,2)} − ${pc(cP,2)} = <b>${pc(fP,2)}</b>.${fP<=0?" Con estos números los fundadores quedan sin participación: el ratchet se come todo el equity.":""}`},
     {q:"d) Total de acciones en circulación después del ajuste",type:"num",v:Tot,tol:Math.max(1,Tot*.003),unit:"acc.",exp:`Los fundadores no reciben acciones nuevas: ${nf(F,0)}/${pc(fP,2)} = <b>${nf(Tot,0)}</b>.`},
     {q:"e) Nuevo precio implícito por acción ($)",type:"num",v:price,tol:Math.max(.005,price*.004),unit:"$",exp:`${mon(V,0)}/${nf(Tot,0)} = <b>${mon(price,3)}</b>. Los fundadores valen ${mon(price*F,0)}.`},
     {q:"f) Nuevo factor de conversión de las preferidas de B (acciones ordinarias por preferida)",type:"num",v:nB/SB,tol:.01,unit:"",exp:`B pasa a ${nf(nB,0)} acciones ordinarias ⇒ ${nf(nB,0)}/${nf(SB,0)} = <b>${nf(nB/SB,3)}</b> por preferida (C: ${nf(nC/SC,3)}).`}]}}
function exB3(o={}){
  const bonds=[{y:2,M:100},{y:4,M:300},{y:6,M:200},{y:7,M:400}].map(b=>({...b,h:P([.1,.2,.3,.4]),u:0}));bonds.forEach(b=>{b.u=+(b.M*(1-b.h)*R(.05,.25,.01)).toFixed(0)});
  const k=o.k??R(0,3,1),b=bonds[k],acc=b.M*(1-b.h),nb=acc-b.u,tp=b.u/acc,up=bonds.reduce((s,x)=>s+x.u,0),y0=bonds[0].M*bonds[0].h+up,
    c=R(.02,.06,.005),n=R(8,14,1),yy=R(.12,.2,.005),pv=1000*(c*ann(yy,n)+Math.pow(1+yy,-n));
  return{t:"Ejercicio · Liability management: canje de bonos",mod:7,topic:"Canje de deuda",
    intro:`La compañía canjea en el año 0 cuatro bonos (VN en US$ M; vencimiento en años): ${bonds.map((x,i)=>`${"ABCD"[i]}: ${x.M}, año ${x.y}, hold-outs ${pc(x.h,0)}, upfront ${x.u}`).join(" · ")}. El canje es a la par, neto del efectivo; cada bono nuevo vence 3 años después del original; los hold-outs cobran al vencimiento original.`,
    parts:[
     {q:`a) % tender del bono ${"ABCD"[k]} (efectivo sobre lo que adhiere)`,type:"num",v:tp*100,tol:.05,unit:"%",exp:`${b.u}/(${b.M} × ${pc(1-b.h,0)}) = <b>${pc(tp,2)}</b>.`},
     {q:`b) Monto del bono nuevo que reemplaza a ${"ABCD"[k]} (US$ M)`,type:"num",v:nb,tol:.05,unit:"M",exp:`${nf(acc,0)} − ${b.u} = <b>${nf(nb,0)}</b>, vence en el año ${b.y+3}.`},
     {q:"c) Efectivo que se paga en el año 0 por los upfront de los cuatro bonos (US$ M)",type:"num",v:up,tol:.05,unit:"M",exp:`Suma de upfront = <b>${up}</b>. Los hold-outs de cada bono se pagan en su vencimiento original.`},
     {q:`d) Un acreedor recibe por VN 1.000 un bono par bullet a ${n} años con cupón ${pc(c,1)}. Con la curva a ${pc(yy,1)}, ¿recupero (%)?`,type:"num",v:pv/10,tol:.1,unit:"%",exp:`VP = ${nf(pv,1)} por cada 1.000 ⇒ <b>${pc(pv/1000,1)}</b>: «sin quita de capital» no es «sin pérdida».`},
     {q:"e) ¿Qué herramienta permite imponer el acuerdo a los hold-outs en Argentina?",type:"mc",...mc("El Acuerdo Preventivo Extrajudicial homologado judicialmente (con las mayorías legales)",["El pago de un early participation premium","Un tender por subasta holandesa modificada","El derecho de retiro de los acreedores"],x=>x),exp:"El APE homologado arrastra a los quirografarios disidentes (cramdown). Las CACs y los exit consents son las herramientas contractuales; el premio por adhesión temprana solo incentiva."}]}}
function exB4(o={}){
  const NA=R(15,40,1),SA=R(10,25,1),PA=R(12,25,.25),NT=+(NA*R(.25,.5,.01)).toFixed(1),Pr=+(NT*R(9,14,.5)).toFixed(0),kd=R(.06,.09,.005),t=.35,eps0=NA/SA,
    eD=(NA+NT-Pr*kd*(1-t))/SA,nS=Pr/PA,eS=(NA+NT)/(SA+nS),own=SA/(SA+nS);
  return{t:"Ejercicio · Financiar una adquisición: deuda o acciones",mod:2,topic:"Earnings accretion/dilution",
    intro:`Una empresa familiar gana US$ ${NA} M con ${SA} M de acciones que cotizan a $${nf(PA,2)}. Quiere comprar un competidor que gana ${nf(NT,1)} M pagando ${Pr} M. Puede financiar con deuda al ${pc(kd,1)} (t = 35%) o emitiendo acciones a precio de mercado.`,
    parts:[
     {q:"a) EPS actual ($)",type:"num",v:eps0,tol:.002,unit:"$",exp:`${NA}/${SA} = <b>${nf(eps0,3)}</b>.`},
     {q:"b) EPS pro forma financiando con deuda ($)",type:"num",v:eD,tol:.002,unit:"$",exp:`(${NA} + ${nf(NT,1)} − ${Pr} × ${pc(kd,1)} × 0,65)/${SA} = <b>${nf(eD,3)}</b>.`},
     {q:"c) EPS pro forma emitiendo acciones ($)",type:"num",v:eS,tol:.002,unit:"$",exp:`Se emiten ${Pr}/${nf(PA,2)} = ${nf(nS,3)} M de acciones ⇒ (${NA} + ${nf(NT,1)})/${nf(SA+nS,3)} = <b>${nf(eS,3)}</b>.`},
     {q:"d) Participación de los accionistas actuales si se paga con acciones (%)",type:"num",v:own*100,tol:.05,unit:"%",exp:`${SA}/${nf(SA+nS,3)} = <b>${pc(own,2)}</b>. Para una familia que quiere conservar el control, este número pesa tanto como el EPS.`},
     {q:"e) ¿Qué condición hace que la compra con deuda sea accretive?",type:"mc",...mc("Que el earnings yield pagado (resultado del target/precio) supere el costo de la deuda después de impuestos",["Que el P/E del comprador sea mayor que 10","Que la deuda sea a tasa variable","Que el target tenga más ventas que el comprador"],x=>x),exp:`Earnings yield pagado = ${nf(NT,1)}/${Pr} = ${pc(NT/Pr,2)} vs. k<sub>d</sub>(1 − t) = ${pc(kd*.65,2)}. Con acciones la condición es P/E del comprador > P/E pagado.`}]}}
const PB=[exB1,exB2,exB3,exB4];

return{G,mc,nf,pc,mon,um,P,R,sh,PB,npv,ann,
  list:()=>Object.values(G),hasHard:id=>!!H[id],
  make:(id,o)=>{o=o||{};const hd=o.lv===2&&H[id];return(hd?H[id](o):G[id].make(o)).map(x=>Object.assign({gen:id,mod:G[id].mod,topic:G[id].topic,hard:!!hd},x))}};
})();
if(typeof module!=="undefined")module.exports=FC_G;
