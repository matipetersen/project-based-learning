/* PyE · generadores de ejercicios con números nuevos en cada intento.
   Cada generador devuelve preguntas autocontenidas {q, opts, key, exp, num:{v,tol,unit,alt}}.
   H[id] es la «versión exigente» del mismo ejercicio (un detalle más en el enunciado).
   Incluye las funciones estadísticas que en clase se calculan con Excel (NORM.DIST, NORM.INV, T.DIST, T.INV, BINOM.DIST, POISSON.DIST). */
const PYE_G=(()=>{
const R=(a,b,s=1)=>{const n=Math.round((b-a)/s);return +(a+s*Math.floor(Math.random()*(n+1))).toFixed(10)};
const P=a=>a[Math.floor(Math.random()*a.length)];
const nf=(x,d=2)=>{if(!isFinite(x))return String(x);const s=Math.abs(x).toFixed(d).split("."),i=s[0].replace(/\B(?=(\d{3})+(?!\d))/g,".");return(x<0&&+Math.abs(x).toFixed(d)!==0?"−":"")+i+(d?","+s[1]:"")};
const pc=(x,d=2)=>nf(x*100,d)+"%";
const mon=(x,d=2)=>(x<0?"−":"")+"$"+nf(Math.abs(x),d);
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* opciones: correcta + distractores (errores típicos). Si faltan, completa con variaciones de ±7%, ±14%… */
function mc(v,ws,f){const right=typeof v==="string"?v:f(v),seen=new Set([right]),out=[];
  for(const w of ws){if(w==null)continue;if(typeof w!=="string"&&!isFinite(w))continue;const s=typeof w==="string"?w:f(w);if(!seen.has(s)){seen.add(s);out.push(s)}if(out.length===3)break}
  if(typeof v==="string"){for(const s of ["Ninguna de las anteriores","No se puede determinar con estos datos","Depende del nivel de confianza elegido"])if(out.length<3&&!seen.has(s)){seen.add(s);out.push(s)}}
  else for(let k=1;out.length<3&&k<40;k++){const s=f(v===0?(k%2?1:-1)*.01*Math.ceil(k/2):v*(1+0.07*Math.ceil(k/2)*(k%2?1:-1)));if(!seen.has(s)){seen.add(s);out.push(s)}}
  if(typeof v!=="string"){const sc=Math.max(Math.abs(v),...ws.filter(w=>typeof w==="number"&&isFinite(w)).map(Math.abs),.01);for(let k=1;out.length<3&&k<40;k++){const s=f(v+(k%2?1:-1)*sc*.15*Math.ceil(k/2));if(!seen.has(s)){seen.add(s);out.push(s)}}}
  const opts=sh([right,...out]);return{opts,key:opts.indexOf(right)}}
const pnum=(v,tol=.02)=>({v:v*100,tol,unit:"%"});

/* ───────── funciones estadísticas ───────── */
/* Φ(x): Abramowitz-Stegun 26.2.17 (error < 7,5·10⁻⁸) */
function Phi(x){if(x<0)return 1-Phi(-x);const t=1/(1+.2316419*x),d=.3989422804014327*Math.exp(-x*x/2);
  return 1-d*t*(.319381530+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))))}
/* Φ⁻¹(p): algoritmo de Acklam (error relativo < 1,2·10⁻⁹), igual a NORM.S.INV */
function zInv(p){const a=[-39.69683028665376,220.9460984245205,-275.9285104469687,138.357751867269,-30.66479806614716,2.506628277459239],
  b=[-54.47609879822406,161.5858368580409,-155.6989798598866,66.80131188771466,-13.28068155288572],c=[-.007784894002430293,-.3223964580411365,-2.400758277161838,-2.549732539343734,4.374664141464968,2.938163982698783],
  d=[.007784695709041462,.3224671290700398,2.445134137142996,3.754408661907416],pl=.02425;let q,r;
  if(p<pl){q=Math.sqrt(-2*Math.log(p));return(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1)}
  if(p>1-pl){q=Math.sqrt(-2*Math.log(1-p));return-(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1)}
  q=p-.5;r=q*q;return(((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q/(((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1)}
function lgam(x){const c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,.1208650973866179e-2,-.5395239384953e-5];
  let y=x,t=x+5.5;t-=(x+.5)*Math.log(t);let s=1.000000000190015;for(const k of c)s+=k/++y;return-t+Math.log(2.5066282746310005*s/x)}
function betacf(a,b,x){let qab=a+b,qap=a+1,qam=a-1,c=1,d=1-qab*x/qap;if(Math.abs(d)<1e-300)d=1e-300;d=1/d;let h=d;
  for(let m=1;m<=300;m++){const m2=2*m;let aa=m*(b-m)*x/((qam+m2)*(a+m2));d=1+aa*d;if(Math.abs(d)<1e-300)d=1e-300;c=1+aa/c;if(Math.abs(c)<1e-300)c=1e-300;d=1/d;h*=d*c;
    aa=-(a+m)*(qab+m)*x/((a+m2)*(qap+m2));d=1+aa*d;if(Math.abs(d)<1e-300)d=1e-300;c=1+aa/c;if(Math.abs(c)<1e-300)c=1e-300;d=1/d;const del=d*c;h*=del;if(Math.abs(del-1)<3e-14)break}return h}
function ibeta(a,b,x){if(x<=0)return 0;if(x>=1)return 1;const bt=Math.exp(lgam(a+b)-lgam(a)-lgam(b)+a*Math.log(x)+b*Math.log(1-x));
  return x<(a+1)/(a+b+2)?bt*betacf(a,b,x)/a:1-bt*betacf(b,a,1-x)/b}
/* T.DIST(t, df, TRUE) */
function tCdf(t,df){const x=df/(df+t*t),p=.5*ibeta(df/2,.5,x);return t>0?1-p:p}
/* T.INV(p, df) por bisección */
function tInv(p,df){let lo=-60,hi=60;for(let i=0;i<200;i++){const m=(lo+hi)/2;if(tCdf(m,df)<p)lo=m;else hi=m}return(lo+hi)/2}
/* F.DIST.RT(F, d1, d2) */
function fRt(F,d1,d2){return ibeta(d2/2,d1/2,d2/(d2+d1*F))}
const lchoose=(n,k)=>lgam(n+1)-lgam(k+1)-lgam(n-k+1);
const bpmf=(k,n,p)=>k<0||k>n?0:Math.exp(lchoose(n,k)+k*Math.log(p)+(n-k)*Math.log(1-p));
const bcdf=(k,n,p)=>{let s=0;for(let i=0;i<=Math.min(k,n);i++)s+=bpmf(i,n,p);return Math.min(1,s)};
const ppmf=(k,l)=>k<0?0:Math.exp(-l+k*Math.log(l)-lgam(k+1));
const pcdf=(k,l)=>{let s=0;for(let i=0;i<=k;i++)s+=ppmf(i,l);return Math.min(1,s)};
/* PERCENTILE.INC de Excel: posición (n−1)·k con interpolación lineal */
function pctInc(a,k){const s=a.slice().sort((x,y)=>x-y),h=(s.length-1)*k,i=Math.floor(h);return i+1<s.length?s[i]+(h-i)*(s[i+1]-s[i]):s[i]}
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const sd=a=>{const m=mean(a);return Math.sqrt(a.reduce((s,x)=>s+(x-m)*(x-m),0)/(a.length-1))};
const ZT={.9:1.645,.95:1.96,.99:2.576};  /* lo que dan las tablas: se aceptan también */

const G={},H={};
function def(id,mod,topic,name,make){G[id]={id,mod,topic,name,make}}
const lst=(a,f)=>a.map(f).join(" · ");

/* ───────── Módulo 1 · Retornos y estadística descriptiva ───────── */
def("geo",1,"Media aritmética y geométrica","Retorno promedio anual efectivo",(o={})=>{
  const n=o.n??P([3,4,5]),rs=o.rs??Array.from({length:n},()=>R(-.3,.45,.01));if(!rs.some(r=>r<0))rs[0]=-R(.1,.3,.01);
  const ar=mean(rs),gm=Math.pow(rs.reduce((p,r)=>p*(1+r),1),1/rs.length)-1;
  return[{q:`Un fondo tuvo estos retornos anuales: ${lst(rs,r=>pc(r,0))}. ¿Cuál fue su retorno anual efectivo (el que, compuesto ${rs.length} años, da el mismo capital final)?`,
    ...mc(gm,[ar,Math.pow(1+ar,rs.length)-1,rs.reduce((p,r)=>p*(1+r),1)-1],x=>pc(x)),num:pnum(gm,.05),
    exp:`Es la <b>media geométrica</b>: (Π(1 + r<sub>t</sub>))<sup>1/${rs.length}</sup> − 1 = <b>${pc(gm)}</b>. La aritmética (${pc(ar)}) sobreestima el crecimiento porque ignora que una pérdida se aplica sobre un capital ya cambiado; siempre geométrica ≤ aritmética, y la brecha crece con la volatilidad.`}]});
H.geo=(o={})=>{const a=o.a??R(.3,.8,.05),b=-(a/(1+a));
  return[{q:`Una acción sube ${pc(a,0)} un año y al siguiente baja ${pc(-b,2)}. ¿Cuál es su media aritmética y cuál su retorno efectivo anual?`,
    ...mc(`Aritmética ${pc((a+b)/2)}; efectivo 0,00%`,[`Aritmética 0,00%; efectivo ${pc((a+b)/2)}`,`Las dos dan ${pc((a+b)/2)}`,`Aritmética ${pc((a+b)/2)}; efectivo ${pc(a+b)}`],x=>x),
    exp:`(1 + ${pc(a,0)})(1 − ${pc(-b,2)}) = 1: el capital termina igual, así que el efectivo (geométrico) es <b>0%</b>, aunque la media aritmética da ${pc((a+b)/2)}. Por eso los retornos multi-período se promedian con la geométrica.`}]};
def("twr",1,"Retorno ponderado por tiempo","Time-weighted return",(o={})=>{
  const V0=o.V0??R(80,150,5)*1000,r1=o.r1??R(-.1,.2,.01),V1=V0*(1+r1),D=o.D??R(20,80,5)*1000,r2=o.r2??R(-.1,.2,.01),V2=(V1+D)*(1+r2),
    tw=(1+r1)*(1+r2)-1,naive=(V2-V0)/V0;
  return[{q:`Una cartera vale ${mon(V0,0)} al 1/1. El 30/6, justo antes de que el cliente aporte ${mon(D,0)}, vale ${mon(V1,0)}. El 31/12 vale ${mon(V2,0)}. ¿Cuál es el retorno ponderado por tiempo (time-weighted) del año?`,
    ...mc(tw,[naive,(V2-V0-D)/V0,r1+r2],x=>pc(x)),num:pnum(tw,.05),
    exp:`Se corta el año en el aporte: r<sub>1</sub> = ${nf(V1,0)}/${nf(V0,0)} − 1 = ${pc(r1)}; r<sub>2</sub> = ${nf(V2,0)}/(${nf(V1,0)} + ${nf(D,0)}) − 1 = ${pc(r2)}. TWR = (1 + r<sub>1</sub>)(1 + r<sub>2</sub>) − 1 = <b>${pc(tw)}</b>.<br>No depende del aporte, que el administrador no controla: por eso es la medida estándar de la industria. El money-weighted (TIR) sí depende.`}]});
def("cv",1,"Dispersión","Coeficiente de variación",(o={})=>{
  const m1=o.m1??R(50,90,5),s1=o.s1??R(10,20,1),m2=o.m2??R(600,900,25),s2=o.s2??R(15,40,1),c1=s1/m1,c2=s2/m2;
  return[{q:`Las PyMEs de una muestra venden en promedio ${nf(m1,0)} con desvío ${nf(s1,0)}; las corporaciones, ${nf(m2,0)} con desvío ${nf(s2,0)}. ¿Cuál es el coeficiente de variación de las PyMEs y qué grupo es relativamente más disperso?`,
    ...mc(`${pc(c1,1)}; ${c1>c2?"las PyMEs":"las corporaciones"}`,[`${pc(c1,1)}; ${c1>c2?"las corporaciones":"las PyMEs"}`,`${pc(c2,1)}; las corporaciones`,`${pc(m1/s1/100,1)}; las PyMEs`],x=>x),
    num:pnum(c1,.1),
    exp:`CV = s/x̄ = ${nf(s1,0)}/${nf(m1,0)} = <b>${pc(c1,1)}</b> (corporaciones: ${pc(c2,1)}). El desvío ${s2>s1?"es mayor en las corporaciones":"es parecido"}, pero está en la unidad de la variable: con medias tan distintas hay que comparar el riesgo <b>relativo</b>, y ahí ${c1>c2?"las PyMEs son más dispersas":"las corporaciones son más dispersas"}.`}]});
def("tasas",1,"Media aritmética y geométrica","Tasa equivalente y efectiva anual",(o={})=>{
  const rs=o.rs??Array.from({length:4},()=>R(.02,.09,.0025)),cap=rs.reduce((p,r)=>p*(1+r),1),tea=cap-1,eq=Math.pow(cap,1/4)-1,ar=mean(rs);
  return[{q:`Un plazo fijo trimestral se renovó 4 veces con tasas efectivas trimestrales de ${lst(rs,r=>pc(r))}. ¿Cuál es la tasa trimestral equivalente (la constante que da el mismo capital final)?`,
    ...mc(eq,[ar,tea/4,Math.pow(1+ar,4)-1],x=>pc(x,3)),num:pnum(eq,.01),
    exp:`El capital se multiplica: Π(1 + r) = ${nf(cap,4)} ⇒ TEA = <b>${pc(tea)}</b> y la equivalente trimestral es ${nf(cap,4)}<sup>1/4</sup> − 1 = <b>${pc(eq,3)}</b>, la media geométrica. La aritmética (${pc(ar,3)}) supone interés simple; la geométrica corresponde a interés compuesto (capitalización).`}]});

/* ───────── Módulo 2 · Medidas de riesgo y análisis técnico ───────── */
def("sharpe",2,"Ratios de performance","Sharpe y Treynor",(o={})=>{
  const E=o.E??R(.08,.2,.005),s=o.s??R(.12,.35,.01),rf=o.rf??R(.02,.05,.005),v=(E-rf)/s;
  return[{q:`Un fondo rinde en promedio ${pc(E,1)} anual con desvío ${pc(s,0)}. La tasa libre de riesgo es ${pc(rf,1)}. ¿Cuál es su ratio de Sharpe?`,
    ...mc(v,[E/s,(E-rf)/(s*s),s/(E-rf)],x=>nf(x,3)),num:{v,tol:.005,unit:""},
    exp:`Sharpe = (E[R] − r<sub>f</sub>)/σ = (${pc(E,1)} − ${pc(rf,1)})/${pc(s,0)} = <b>${nf(v,3)}</b>: exceso de retorno por unidad de riesgo <b>total</b>. Es como la inversa del coeficiente de variación, pero sobre la prima de riesgo, que es más estable que el retorno.`}]});
H.sharpe=(o={})=>{const rf=o.rf??R(.02,.05,.005),A={E:R(.09,.16,.005),s:R(.15,.3,.01),b:R(.6,1.0,.05)},B={E:R(.1,.18,.005),s:R(.25,.4,.01),b:R(1.1,1.6,.05)};
  const sA=(A.E-rf)/A.s,sB=(B.E-rf)/B.s,tA=(A.E-rf)/A.b,tB=(B.E-rf)/B.b;
  if(Math.sign(sA-sB)===Math.sign(tA-tB))return H.sharpe(o);
  const sw=sA>sB?"A":"B",tw=tA>tB?"A":"B";
  return[{q:`Fondo A: retorno ${pc(A.E,1)}, desvío ${pc(A.s,0)}, beta ${nf(A.b,2)}. Fondo B: ${pc(B.E,1)}, ${pc(B.s,0)}, beta ${nf(B.b,2)}. r<sub>f</sub> = ${pc(rf,1)}. ¿Qué fondo gana con cada ratio?`,
    ...mc(`Sharpe: ${sw}; Treynor: ${tw}`,[`Sharpe: ${tw}; Treynor: ${sw}`,`${sw} en los dos`,`${tw} en los dos`],x=>x),
    exp:`Sharpe A = ${nf(sA,3)}, B = ${nf(sB,3)}. Treynor A = ${pc(tA)}, B = ${pc(tB)}. Treynor divide por beta (riesgo sistemático) y Sharpe por desvío (riesgo total). Difieren cuando un fondo tiene mucho riesgo diversificable: para alguien que pone todo en un fondo, importa Sharpe; si es una parte chica de una cartera diversificada, Treynor.`}]};
def("varEmp",2,"VaR y CVaR","VaR empírico (percentil)",(o={})=>{
  const n=20,xs=o.xs??Array.from({length:n},()=>R(-.12,.1,.001)),k=o.k??.05,s=xs.slice().sort((a,b)=>a-b),v=pctInc(xs,k),h=(n-1)*k;
  return[{q:`Estos son ${n} retornos mensuales de una acción (ordenados): ${lst(s,x=>pc(x,1))}. ¿Cuál es el VaR empírico al ${pc(1-k,0)} con PERCENTILE.INC?`,
    ...mc(v,[s[0],s[1],s[Math.round(n*k)],mean(xs)-1.645*sd(xs)],x=>pc(x,2)),num:pnum(v,.03),
    exp:`PERCENTILE.INC ubica el percentil ${pc(k,0)} en la posición (n − 1)·k = ${nf(h,2)} contando desde 0: entre ${pc(s[Math.floor(h)],1)} y ${pc(s[Math.floor(h)+1],1)}, a ${nf(h-Math.floor(h),2)} del camino ⇒ <b>${pc(v,2)}</b>. Lectura: con ${pc(1-k,0)} de confianza, en condiciones normales no se pierde más que eso en un mes. Con 20 datos el VaR al ${pc(1-k,0)} se apoya en uno o dos meses: por eso el VaR empírico pide muchos datos.`}]});
H.varEmp=(o={})=>{const n=20,xs=o.xs??Array.from({length:n},()=>R(-.15,.1,.001)),k=.1,s=xs.slice().sort((a,b)=>a-b);
  if(!o.xs&&new Set(s.slice(0,4)).size<4)return H.varEmp(o);
  const v=pctInc(xs,k),tail=s.filter(x=>x<v),cv=mean(tail);
  return[{q:`Retornos mensuales ordenados (${n}): ${lst(s,x=>pc(x,1))}. El VaR al 90% con PERCENTILE.INC es ${pc(v,2)}. ¿Cuál es el VaR condicional (AVERAGEIF de los retornos menores al VaR)?`,
    ...mc(cv,[v,s[0],mean(s.slice(0,3))],x=>pc(x,2)),num:pnum(cv,.03),
    exp:`Retornos por debajo de ${pc(v,2)}: ${lst(tail,x=>pc(x,1))}. Promedio = <b>${pc(cv,2)}</b>. El CVaR (expected shortfall) dice cuánto se pierde <i>en promedio cuando se quiebra el VaR</i>: dos activos con el mismo VaR pueden tener colas muy distintas.`}]};
def("rsi",2,"Análisis técnico","RSI",(o={})=>{
  const up=o.up??R(.5,3,.05),dn=o.dn??R(.5,3,.05),v=100-100/(1+up/dn);
  return[{q:`En los últimos 14 días la suba promedio de los días alcistas fue ${nf(up,2)} y la baja promedio de los días bajistas fue ${nf(dn,2)}. ¿Cuánto da el RSI y qué señal da?`,
    ...mc(`${nf(v,1)}; ${v>70?"sobrecompra (señal de venta)":v<30?"sobreventa (señal de compra)":"zona neutral"}`,[`${nf(100-v,1)}; ${100-v>70?"sobrecompra (señal de venta)":100-v<30?"sobreventa (señal de compra)":"zona neutral"}`,`${nf(100*up/(up+dn)+5,1)}; zona neutral`,`${nf(v,1)}; ${v>70?"sobreventa (señal de compra)":v<30?"sobrecompra (señal de venta)":"señal de compra"}`],x=>x),
    num:{v,tol:.15,unit:""},
    exp:`RSI = 100 − 100/(1 + ${nf(up,2)}/${nf(dn,2)}) = <b>${nf(v,1)}</b>. Va de 0 a 100: arriba de 70 se lee sobrecompra (vender) y debajo de 30 sobreventa (comprar).`}]});
def("ema",2,"Análisis técnico","Media móvil exponencial y Bollinger",(o={})=>{
  const n=o.n??P([10,20]),a=2/(n+1),e0=o.e0??R(80,120,.5),p=o.p??+(e0*R(.95,1.05,.005)).toFixed(2),v=a*p+(1-a)*e0;
  return[{q:`La media móvil exponencial de ${n} días de una acción ayer era ${nf(e0,2)}. Hoy cierra en ${nf(p,2)}. Con α = 2/(n + 1), ¿cuánto vale la EMA hoy?`,
    ...mc(v,[(p+e0)/2,(1-a)*p+a*e0,e0+(p-e0)/n],x=>nf(x,3)),num:{v,tol:.01,unit:""},
    exp:`α = 2/${n+1} = ${nf(a,4)}. EMA<sub>t</sub> = α·P<sub>t</sub> + (1 − α)·EMA<sub>t−1</sub> = ${nf(a,4)} × ${nf(p,2)} + ${nf(1-a,4)} × ${nf(e0,2)} = <b>${nf(v,3)}</b>. A diferencia de la media simple, pesa más el dato más reciente.`}]});
def("boll",2,"Análisis técnico","Bandas de Bollinger",(o={})=>{
  const m=o.m??R(80,150,.5),s=o.s??R(1.5,6,.1),pr=o.pr??+(m+P([-1,1])*R(1.5,2.8,.1)*s).toFixed(2),up=m+2*s,lo=m-2*s,sig=pr>up?"cerró arriba de la banda superior: señal de venta":pr<lo?"cerró debajo de la banda inferior: señal de compra":"está dentro de las bandas: sin señal";
  return[{q:`La media móvil de 21 días es ${nf(m,2)} y el desvío estándar de esos 21 precios es ${nf(s,2)}. Hoy el precio cierra en ${nf(pr,2)}. ¿Qué dicen las bandas de Bollinger?`,
    ...mc(`Bandas ${nf(lo,2)} – ${nf(up,2)}; el precio ${sig}`,[`Bandas ${nf(m-s,2)} – ${nf(m+s,2)}; el precio ${pr>m+s?"cerró arriba de la banda superior: señal de venta":"cerró debajo de la banda inferior: señal de compra"}`,`Bandas ${nf(lo,2)} – ${nf(up,2)}; el precio ${pr>up?"cerró arriba de la banda superior: señal de compra":"cerró debajo de la banda inferior: señal de venta"}`,`Bandas ${nf(m-3*s,2)} – ${nf(m+3*s,2)}; el precio está dentro de las bandas: sin señal`],x=>x),
    exp:`Bandas = media móvil ± 2 desvíos = ${nf(m,2)} ± ${nf(2*s,2)} ⇒ [${nf(lo,2)}; ${nf(up,2)}]. Cerrar arriba de la superior se lee sobrecompra (venta) y debajo de la inferior, sobreventa (compra). Bandas que se angostan (squeeze) anticipan un movimiento grande, sin decir hacia dónde.`}]});
def("msi",2,"Análisis técnico","Market Sentiment Index",(o={})=>{
  const N=o.N??P([40,50,80,100]),be=o.be??R(Math.round(N*.1),Math.round(N*.9),1),v=be/N;
  return[{q:`Se encuesta a ${N} inversores: ${be} creen que el mercado baja el mes que viene y el resto que sube. ¿Cuánto da el Market Sentiment Index y qué sugiere el enfoque contrarian?`,
    ...mc(`${nf(v,2)}; ${v>=.6?"momento de comprar (consenso bajista)":v<=.4?"momento de vender (consenso alcista)":"sin señal clara"}`,[`${nf(1-v,2)}; ${1-v>=.6?"momento de comprar (consenso bajista)":1-v<=.4?"momento de vender (consenso alcista)":"sin señal clara"}`,`${nf(v,2)}; ${v>=.6?"momento de vender (consenso bajista)":"momento de comprar (consenso alcista)"}`,`${nf(be/(N-be),2)}; sin señal clara`],x=>x),
    num:{v,tol:.005,unit:""},
    exp:`MSI = bajistas/(alcistas + bajistas) = ${be}/${N} = <b>${nf(v,2)}</b> (1 = todos bajistas). Es un indicador contrarian: «cuando el MSI está alto es momento de comprar; cuando está bajo, de irse». Si casi todos ya son bajistas, ya vendieron.`}]});

/* ───────── Módulo 3 · Probabilidad y decisiones ───────── */
def("bayes",3,"Probabilidad condicional y Bayes","Bayes",(o={})=>{
  const pD=o.pD??R(.02,.15,.01),sens=o.sens??R(.7,.95,.05),fp=o.fp??R(.05,.25,.01),pS=sens*pD+fp*(1-pD),v=sens*pD/pS;
  return[{q:`El ${pc(pD,0)} de los clientes de un banco entra en default. Un modelo de scoring marca como «riesgoso» al ${pc(sens,0)} de los que después defaultean y al ${pc(fp,0)} de los que pagan. Si un cliente sale marcado, ¿qué probabilidad tiene de defaultear?`,
    ...mc(v,[sens,sens*pD,1-fp],x=>pc(x,1)),num:pnum(v,.2),
    exp:`Probabilidad total: P(marca) = ${pc(sens,0)} × ${pc(pD,0)} + ${pc(fp,0)} × ${pc(1-pD,0)} = ${pc(pS,2)}. Bayes: P(D|marca) = ${pc(sens,0)} × ${pc(pD,0)}/${pc(pS,2)} = <b>${pc(v,1)}</b>. Mucho menos que ${pc(sens,0)}: con un evento raro, la mayoría de las alarmas son falsos positivos.`}]});
def("ev",3,"Valor esperado","Valor esperado y desvío de escenarios",(o={})=>{
  const p=o.p??P([[.5,.3,.2],[.25,.5,.25],[.3,.4,.3],[.2,.5,.3]]),x=o.x??[R(800,1600,100),R(100,600,100),-R(200,900,100)],e=p.reduce((s,q,i)=>s+q*x[i],0),va=p.reduce((s,q,i)=>s+q*(x[i]-e)**2,0),s=Math.sqrt(va);
  return[{q:`Una acción paga ${mon(x[0],0)} si la economía crece (prob. ${pc(p[0],0)}), ${mon(x[1],0)} si se mantiene (${pc(p[1],0)}) y ${mon(x[2],0)} si cae (${pc(p[2],0)}). ¿Cuál es el desvío estándar del pago?`,
    ...mc(s,[va,sd(x),Math.sqrt(p.reduce((t,q,i)=>t+q*x[i]*x[i],0))],x=>mon(x,1)),num:{v:s,tol:Math.max(1,s*.005),unit:"$"},
    exp:`E = Σp·x = ${mon(e,1)}. Var = Σp·(x − E)² = ${nf(va,1)}. σ = √Var = <b>${mon(s,1)}</b>. No se usa el desvío muestral de los tres valores (eso ignora las probabilidades).`}]});
def("tree",3,"Árboles de decisión","Árbol con prueba de mercado",(o={})=>{
  const S=o.S??R(300,800,50)*1000,F=o.F??-R(80,200,10)*1000,q=o.q??R(.4,.6,.05),a=o.a??R(.7,.9,.05),b=o.b??R(.05,.2,.05),c=o.c??R(5,30,5)*1000,
    p=q*a+(1-q)*b,ev0=Math.max(0,p*S+(1-p)*F),eA=Math.max(0,a*S+(1-a)*F),eB=Math.max(0,b*S+(1-b)*F),evT=q*eA+(1-q)*eB-c,best=Math.max(ev0,evT);
  return[{q:`Lanzar un producto gana ${mon(S,0)} si es un éxito y pierde ${mon(-F,0)} si fracasa; no lanzar da 0. Se puede hacer antes una prueba de mercado que cuesta ${mon(c,0)}: sale favorable con prob. ${pc(q,0)}; si sale favorable, P(éxito) = ${pc(a,0)}, y si no, ${pc(b,0)}. Sin prueba, P(éxito) = ${pc(p,1)}. ¿Cuál es el valor esperado de la mejor estrategia?`,
    ...mc(best,[p*S+(1-p)*F,q*(a*S+(1-a)*F)+(1-q)*(b*S+(1-b)*F)-c,q*eA+(1-q)*eB],x=>mon(x,0)),num:{v:best,tol:Math.max(50,Math.abs(best)*.002),unit:"$"},
    exp:`Se resuelve de atrás hacia adelante (backward induction).<br>Sin prueba: VE(lanzar) = ${pc(p,1)} × ${nf(S,0)} − ${pc(1-p,1)} × ${nf(-F,0)} = ${mon(p*S+(1-p)*F,0)} ⇒ ${mon(ev0,0)}.<br>Con prueba favorable: ${mon(a*S+(1-a)*F,0)} ⇒ ${a*S+(1-a)*F>0?"lanzar":"no lanzar"} (${mon(eA,0)}). Desfavorable: ${mon(b*S+(1-b)*F,0)} ⇒ ${b*S+(1-b)*F>0?"lanzar":"no lanzar"} (${mon(eB,0)}).<br>VE(probar) = ${pc(q,0)} × ${nf(eA,0)} + ${pc(1-q,0)} × ${nf(eB,0)} − ${nf(c,0)} = ${mon(evT,0)}.<br>Mejor: <b>${evT>ev0?"hacer la prueba":"no hacer la prueba"}</b>, VE = <b>${mon(best,0)}</b>. La prueba vale porque permite <i>no lanzar</i> en el escenario malo.`}]});
H.tree=(o={})=>{const S=o.S??R(300,800,50)*1000,F=o.F??-R(80,200,10)*1000,q=o.q??R(.4,.6,.05),a=o.a??R(.7,.9,.05),b=o.b??R(.05,.2,.05),
    p=q*a+(1-q)*b,ev0=Math.max(0,p*S+(1-p)*F),eA=Math.max(0,a*S+(1-a)*F),eB=Math.max(0,b*S+(1-b)*F),evsi=q*eA+(1-q)*eB-ev0;
  if(!o.S&&evsi<5000)return H.tree(o);
  return[{q:`Mismo árbol: éxito ${mon(S,0)}, fracaso −${mon(-F,0)}, no lanzar 0. Prueba de mercado favorable con prob. ${pc(q,0)}; P(éxito | favorable) = ${pc(a,0)}, P(éxito | desfavorable) = ${pc(b,0)}. ¿Cuánto es lo máximo que convendría pagar por la prueba (valor de la información muestral)?`,
    ...mc(evsi,[q*eA+(1-q)*eB,ev0,q*S-ev0],x=>mon(x,0)),num:{v:evsi,tol:Math.max(50,Math.abs(evsi)*.002),unit:"$"},
    exp:`P(éxito) sin prueba = ${pc(q,0)} × ${pc(a,0)} + ${pc(1-q,0)} × ${pc(b,0)} = ${pc(p,1)} ⇒ VE sin información = ${mon(ev0,0)}.<br>Con la prueba gratis: ${pc(q,0)} × ${nf(eA,0)} + ${pc(1-q,0)} × ${nf(eB,0)} = ${mon(q*eA+(1-q)*eB,0)}.<br>Valor de la información = diferencia = <b>${mon(evsi,0)}</b>. Si la prueba cuesta más, no conviene. La información solo vale si puede cambiar la decisión.`}]};

/* ───────── Módulo 4 · Utilidad y portafolios ───────── */
def("ce",4,"Utilidad esperada","Equivalente cierto",(o={})=>{
  const u=o.u??P(["sqrt","ln"]),x1=o.x1??R(1,6,1)*1e6,x2=o.x2??x1+R(1,6,1)*1e6,p=o.p??R(.3,.7,.1),
    U=u==="sqrt"?Math.sqrt:Math.log,Ui=u==="sqrt"?y=>y*y:Math.exp,EU=p*U(x1)+(1-p)*U(x2),EC=Ui(EU),EV=p*x1+(1-p)*x2;
  return[{q:`Un inversor con utilidad u(x) = ${u==="sqrt"?"√x":"ln(x)"} enfrenta una lotería que paga ${mon(x1,0)} con prob. ${pc(p,0)} y ${mon(x2,0)} con prob. ${pc(1-p,0)}. ¿Cuál es su equivalente cierto?`,
    ...mc(EC,[EV,EU,EV-(EC-EV)],x=>mon(x,0)),num:{v:EC,tol:Math.max(100,EC*.0005),unit:"$"},
    exp:`UE = ${pc(p,0)}·u(${nf(x1,0)}) + ${pc(1-p,0)}·u(${nf(x2,0)}) = ${nf(EU,4)}. EC = u<sup>−1</sup>(UE) = <b>${mon(EC,0)}</b>, menor que el valor esperado ${mon(EV,0)}: la utilidad es cóncava (aversión al riesgo). Prima de riesgo = VE − EC = ${mon(EV-EC,0)}.`}]});
H.ce=(o={})=>{const W=o.W??R(1.5,3,.5)*1e6,L=o.L??+(W*R(.6,.9,.05)).toFixed(0),p=o.p??R(.6,.85,.05),EU=p*Math.log(W)+(1-p)*Math.log(W-L),EC=Math.exp(EU),EV=p*W+(1-p)*(W-L);
  return[{q:`Juan tiene un auto que valía ${mon(W,0)} y quedó como chatarra (vale ${mon(W-L,0)}). Si el juicio sale bien (prob. ${pc(p,0)}) el seguro le paga y vuelve a tener ${mon(W,0)}. Con u(x) = ln(x), ¿cuál es el mínimo que aceptaría hoy por ceder el juicio?`,
    ...mc(EC,[EV,p*W,EV-(W-L)],x=>mon(x,0)),num:{v:EC,tol:Math.max(100,EC*.0005),unit:"$"},
    exp:`UE = ${pc(p,0)}·ln(${nf(W,0)}) + ${pc(1-p,0)}·ln(${nf(W-L,0)}) = ${nf(EU,4)} ⇒ EC = e<sup>UE</sup> = <b>${mon(EC,0)}</b> de riqueza total. Lo que acepta es ese monto (si la pregunta pide lo que se le paga además de la chatarra, se resta ${mon(W-L,0)}). El valor esperado es ${mon(EV,0)}: la diferencia es la prima por riesgo que está dispuesto a resignar.`}]};
def("port2",4,"Varianza de un portafolio","Riesgo de un portafolio de dos activos",(o={})=>{
  const w=o.w??R(.2,.8,.1),s1=o.s1??R(.1,.35,.01),s2=o.s2??R(.1,.35,.01),rho=o.rho??R(-.5,.8,.1),v=Math.sqrt(w*w*s1*s1+(1-w)**2*s2*s2+2*w*(1-w)*rho*s1*s2);
  return[{q:`Un portafolio tiene ${pc(w,0)} en X (desvío ${pc(s1,0)}) y ${pc(1-w,0)} en Y (desvío ${pc(s2,0)}). La correlación es ${nf(rho,1)}. ¿Cuál es el desvío del portafolio?`,
    ...mc(v,[w*s1+(1-w)*s2,Math.sqrt(w*w*s1*s1+(1-w)**2*s2*s2),v*v],x=>pc(x)),num:pnum(v,.05),
    exp:`σ<sub>p</sub>² = w²σ<sub>X</sub>² + (1 − w)²σ<sub>Y</sub>² + 2w(1 − w)ρσ<sub>X</sub>σ<sub>Y</sub> = ${nf(v*v,5)} ⇒ σ<sub>p</sub> = <b>${pc(v)}</b>. El promedio ponderado de desvíos (${pc(w*s1+(1-w)*s2)}) solo vale con ρ = 1; con ρ < 1 la diversificación baja el riesgo.`}]});
H.port2=(o={})=>{const E1=o.E1??R(.08,.14,.005),E2=o.E2??R(.05,.1,.005),s1=o.s1??R(.2,.32,.01),s2=o.s2??R(.12,.25,.01),rho=o.rho??R(-.2,.5,.1),rf=o.rf??R(.02,.05,.005);
  let best=null;for(let w=0;w<=1.0001;w+=.1){const E=w*E1+(1-w)*E2,s=Math.sqrt(w*w*s1*s1+(1-w)**2*s2*s2+2*w*(1-w)*rho*s1*s2),sr=(E-rf)/s;if(!best||sr>best.sr)best={w:+w.toFixed(1),sr,E,s}}
  return[{q:`E(X) = ${pc(E1,1)}, σ<sub>X</sub> = ${pc(s1,0)}; E(Y) = ${pc(E2,1)}, σ<sub>Y</sub> = ${pc(s2,0)}; ρ = ${nf(rho,1)}; r<sub>f</sub> = ${pc(rf,1)}. Probando pesos en X de 0% a 100% de a 10 puntos, ¿qué peso en X maximiza el ratio de Sharpe?`,
    ...mc(pc(best.w,0),[pc(Math.min(1,best.w+.2),0),pc(Math.max(0,best.w-.2),0),"100%","0%"],x=>x),num:{v:best.w*100,tol:10.5,unit:"%"},
    exp:`Para cada w: E = wE<sub>X</sub> + (1 − w)E<sub>Y</sub>, σ con la fórmula de dos activos, Sharpe = (E − r<sub>f</sub>)/σ. El máximo está en w = <b>${pc(best.w,0)}</b> (E = ${pc(best.E)}, σ = ${pc(best.s)}, Sharpe = ${nf(best.sr,3)}). Es el portafolio tangente: el que se combina con el activo libre de riesgo.`}]};
def("minvar",4,"Varianza de un portafolio","Portafolio de mínima varianza",(o={})=>{
  const s1=o.s1??R(.1,.35,.01),s2=o.s2??R(.1,.35,.01),rho=o.rho??R(-.6,.6,.1),w=(s2*s2-rho*s1*s2)/(s1*s1+s2*s2-2*rho*s1*s2);
  if(w<0||w>1)return G.minvar.make(Object.assign({},o,{rho:0}));
  return[{q:`Dos activos con desvíos ${pc(s1,0)} (A) y ${pc(s2,0)} (B) y correlación ${nf(rho,1)}. ¿Qué peso en A tiene el portafolio de mínima varianza?`,
    ...mc(w,[s2/(s1+s2),s2*s2/(s1*s1+s2*s2),1-w],x=>pc(x,1)),num:pnum(w,.2),
    exp:`w<sub>A</sub> = (σ<sub>B</sub>² − ρσ<sub>A</sub>σ<sub>B</sub>)/(σ<sub>A</sub>² + σ<sub>B</sub>² − 2ρσ<sub>A</sub>σ<sub>B</sub>) = <b>${pc(w,1)}</b>. Es el vértice izquierdo de la frontera: lo que queda arriba de él es la frontera eficiente (Markowitz).`}]});
def("beta",4,"Beta CAPM","Beta",(o={})=>{
  const rho=o.rho??R(.3,.9,.05),si=o.si??R(.2,.5,.01),sm=o.sm??R(.12,.22,.01),cov=rho*si*sm,b=cov/(sm*sm);
  return[{q:`El desvío anual de una acción es ${pc(si,0)}, el del mercado ${pc(sm,0)} y la correlación entre ambos ${nf(rho,2)}. ¿Cuál es el beta de la acción?`,
    ...mc(b,[rho,cov/(si*sm),si/sm,cov],x=>nf(x,3)),num:{v:b,tol:.01,unit:""},
    exp:`β = cov(R<sub>i</sub>, R<sub>m</sub>)/var(R<sub>m</sub>) = ρσ<sub>i</sub>/σ<sub>m</sub> = ${nf(rho,2)} × ${pc(si,0)}/${pc(sm,0)} = <b>${nf(b,3)}</b>. En una cartera diversificada lo que pesa de cada activo es su covarianza con el resto, no su varianza: por eso el riesgo relevante es el beta.`}]});

/* ───────── Módulo 5 · Distribuciones y VaR ───────── */
def("varNorm",5,"VaR normal","VaR normal",(o={})=>{
  const M=o.M??R(10,200,10),mu=o.mu??R(0,.015,.0025),s=o.s??R(.015,.05,.0025),k=o.k??P([.01,.05,.1]),z=zInv(k),r=mu+z*s,v=M*r;
  return[{q:`Los activos de un banco valen US$ ${nf(M,0)} millones, con variación semanal esperada de ${pc(mu,2)} y desvío ${pc(s,2)} (normal). ¿Cuál es el VaR normal semanal al ${pc(k,0)} en millones?`,
    ...mc(v,[M*z*s,M*(mu-z*s),M*(-mu+z*s)],x=>"US$ "+nf(x,2)+" M"),num:{v,tol:Math.max(.02,Math.abs(v)*.004),unit:"M",alt:[-v,M*(mu+(k===.05?-1.645:k===.01?-2.33:-1.28)*s)]},
    exp:`R<sub>VaR</sub> = NORM.INV(${nf(k,2)}; ${pc(mu,2)}; ${pc(s,2)}) = μ + z·σ = ${pc(mu,2)} ${z<0?"−":"+"} ${nf(Math.abs(z),4)} × ${pc(s,2)} = ${pc(r,3)}. VaR = M<sub>0</sub> × R<sub>VaR</sub> = <b>US$ ${nf(v,2)} M</b> (una pérdida de ${nf(-v,2)} M). Error típico: olvidar sumar la media.`}]});
H.varNorm=(o={})=>{const M=o.M??R(10,100,5),s=o.s??R(.008,.025,.001),T=o.T??P([5,10,20]),k=o.k??P([.01,.05]),z=zInv(k),v=M*z*s*Math.sqrt(T);
  return[{q:`Una posición de US$ ${nf(M,0)} millones tiene retornos diarios normales con media 0 y desvío ${pc(s,1)}, independientes entre días. ¿Cuál es el VaR al ${pc(k,0)} a ${T} días?`,
    ...mc(v,[M*z*s,M*z*s*T,M*z*s*Math.sqrt(T)/2],x=>"US$ "+nf(x,2)+" M"),num:{v,tol:Math.max(.02,Math.abs(v)*.004),unit:"M",alt:[-v]},
    exp:`Con retornos independientes la varianza escala con T: σ<sub>T</sub> = σ√T = ${pc(s,1)} × √${T} = ${pc(s*Math.sqrt(T),2)}. VaR = M × z × σ<sub>T</sub> = ${nf(M,0)} × (${nf(z,4)}) × ${pc(s*Math.sqrt(T),2)} = <b>US$ ${nf(v,2)} M</b>. No se multiplica por T: eso supone que todos los días son igual de malos a la vez.`}]};
def("normProb",5,"Distribución normal","Probabilidad con la normal",(o={})=>{
  const mu=o.mu??R(2000,5000,100),s=o.s??+(mu*R(.08,.2,.01)).toFixed(0),a=o.a??+(mu-R(.3,1.5,.1)*s).toFixed(0),b=o.b??+(mu+R(-.2,1.2,.1)*s).toFixed(0),v=Phi((b-mu)/s)-Phi((a-mu)/s);
  return[{q:`La demanda mensual de un producto es normal con media ${nf(mu,0)} y desvío ${nf(s,0)} unidades. ¿Qué probabilidad hay de que esté entre ${nf(a,0)} y ${nf(b,0)}?`,
    ...mc(v,[Phi((b-mu)/s),1-Phi((a-mu)/s),Phi((b-mu)/s)+Phi((a-mu)/s)-1],x=>pc(x,1)),num:pnum(v,.3),
    exp:`z<sub>a</sub> = (${nf(a,0)} − ${nf(mu,0)})/${nf(s,0)} = ${nf((a-mu)/s,3)}; z<sub>b</sub> = ${nf((b-mu)/s,3)}. P = Φ(z<sub>b</sub>) − Φ(z<sub>a</sub>) = ${nf(Phi((b-mu)/s),4)} − ${nf(Phi((a-mu)/s),4)} = <b>${pc(v,1)}</b>. En Excel: NORM.DIST(b; μ; σ; TRUE) − NORM.DIST(a; μ; σ; TRUE).`}]});
def("normInv",5,"Distribución normal","Percentil de la normal",(o={})=>{
  const mu=o.mu??R(2000,5000,100),s=o.s??+(mu*R(.1,.2,.01)).toFixed(0),pr=o.pr??R(200,900,10),k=o.k??P([.1,.2,.25]),q=mu+zInv(k)*s,v=q*pr;
  return[{q:`La demanda mensual de cerveza de un bar es normal con media ${nf(mu,0)} litros y desvío ${nf(s,0)}. Cada litro se vende a $${nf(pr,0)}. ¿Cuánto ingresa en un mes «malo», definido como el que solo se da o empeora en el ${pc(k,0)} de los casos?`,
    ...mc(v,[(mu+zInv(1-k)*s)*pr,(mu-s)*pr,mu*pr*(1-k)],x=>mon(x,0)),num:{v,tol:Math.max(pr,v*.003),unit:"$"},
    exp:`Es el percentil ${pc(k,0)}: NORM.INV(${nf(k,2)}; ${nf(mu,0)}; ${nf(s,0)}) = ${nf(mu,0)} + (${nf(zInv(k),4)}) × ${nf(s,0)} = ${nf(q,1)} litros. Ingreso = ${nf(q,1)} × ${nf(pr,0)} = <b>${mon(v,0)}</b>.`}]});
def("binom",5,"Binomial y Poisson","Binomial",(o={})=>{
  const n=o.n??P([20,30,50]),p=o.p??P([.01,.02,.03,.05]),k=o.k??1,v=1-bcdf(k,n,p);
  return[{q:`Cada celular sale defectuoso con prob. ${pc(p,0)}, independiente. Se venden en cajas de ${n} y la garantía devuelve la caja si tiene <b>más de ${k}</b> defectuoso${k>1?"s":""}. ¿Qué probabilidad hay de que una caja active la garantía?`,
    ...mc(v,[1-bcdf(k-1,n,p),bpmf(k+1,n,p),1-Phi((k+.5-n*p)/Math.sqrt(n*p*(1-p)))-.01],x=>pc(x,2)),num:pnum(v,.05),
    exp:`X ~ Bin(${n}; ${nf(p,2)}). P(X > ${k}) = 1 − P(X ≤ ${k}) = 1 − ${Array.from({length:k+1},(_,i)=>`P(${i})`).join(" − ")} = 1 − ${nf(bcdf(k,n,p),4)} = <b>${pc(v,2)}</b>. En Excel: 1 − BINOM.DIST(${k}; ${n}; ${nf(p,2)}; TRUE). Ojo con «más de» vs. «al menos».`}]});
H.binom=(o={})=>{const n=o.n??50,p=o.p??.01,N=o.N??P([10,15,20]),k=o.k??P([2,3,4]),q=1-bcdf(1,n,p),v=1-bcdf(k-1,N,q);
  return[{q:`Defecto con prob. ${pc(p,0)}; cajas de ${n}; la garantía se activa si una caja tiene más de un defectuoso. Comprás ${N} cajas. ¿Qué probabilidad hay de que <b>al menos ${k}</b> cajas activen la garantía?`,
    ...mc(v,[bpmf(k,N,q),1-bcdf(k,N,q),N*q],x=>pc(x,2)),num:pnum(v,.05),
    exp:`Dos binomiales anidadas. Por caja: q = P(X > 1) con X ~ Bin(${n}; ${nf(p,2)}) = ${pc(q,3)}. Cajas que activan: Y ~ Bin(${N}; ${nf(q,4)}). P(Y ≥ ${k}) = 1 − P(Y ≤ ${k-1}) = <b>${pc(v,2)}</b>.`}]};
def("poisson",5,"Binomial y Poisson","Poisson",(o={})=>{
  const l=o.l??R(2,8,1),k=o.k??R(2,Math.max(3,l+2),1),v=1-pcdf(k-1,l);
  return[{q:`En hora pico ocurren en promedio ${l} accidentes por día en una autopista (Poisson). ¿Qué probabilidad hay de que haya <b>al menos ${k}</b> en un día?`,
    ...mc(v,[1-pcdf(k,l),ppmf(k,l),pcdf(k-1,l)],x=>pc(x,2)),num:pnum(v,.05),
    exp:`P(X ≥ ${k}) = 1 − P(X ≤ ${k-1}) = 1 − Σ e<sup>−${l}</sup>${l}<sup>x</sup>/x! (x = 0…${k-1}) = 1 − ${nf(pcdf(k-1,l),4)} = <b>${pc(v,2)}</b>. En Excel: 1 − POISSON.DIST(${k-1}; ${l}; TRUE). En la Poisson media = varianza = λ.`}]});
def("newsv",5,"Inventarios con demanda incierta","Stock óptimo (newsvendor)",(o={})=>{
  const mu=o.mu??R(400,1200,50),s=o.s??R(80,250,10),cu=o.cu??R(5,20,1),co=o.co??R(3,15,1),cr=cu/(cu+co),Q=mu+zInv(cr)*s;
  return[{q:`La demanda diaria de un producto perecedero es normal con media ${mu} y desvío ${s}. Cada unidad vendida deja $${cu} de ganancia y cada unidad producida y no vendida pierde $${co}. ¿Cuál es el stock diario óptimo (sin decimales)?`,
    ...mc(Math.round(Q),[mu,Math.round(mu+zInv(co/(cu+co))*s),Math.round(mu+zInv(cu/co>1?.95:.05)*s)],x=>nf(x,0)),num:{v:Q,tol:1.6,unit:""},
    exp:`Se produce hasta que la probabilidad de vender la última unidad iguala el cociente crítico: P(D ≤ Q*) = c<sub>u</sub>/(c<sub>u</sub> + c<sub>o</sub>) = ${cu}/${cu+co} = ${nf(cr,4)}. Q* = NORM.INV(${nf(cr,4)}; ${mu}; ${s}) = ${mu} + ${nf(zInv(cr),4)} × ${s} = <b>${nf(Q,1)} ≈ ${Math.round(Q)}</b>. Si el margen supera la pérdida, conviene producir más que la media.`}]});

/* ───────── Módulo 6 · Simulación de Montecarlo ───────── */
def("invT",6,"Generar observaciones aleatorias","Método de la inversa",(o={})=>{
  const u=o.u??R(.05,.95,.01),t=o.t??P(["unif","norm","exp"]);let q,v,how,ws;
  if(t==="unif"){const a=R(1,3,1),b=a+R(1,4,1);v=a+(b-a)*u;q=`Uniforme(${a}; ${b})`;how=`a + (b − a)·u = ${a} + ${b-a} × ${nf(u,2)}`;ws=[a+(b-a)*(1-u),b*u,(a+b)/2]}
  else if(t==="norm"){const m=R(50,150,10),s=R(5,25,5);v=m+zInv(u)*s;q=`N(${m}; ${s}²)`;how=`NORM.INV(${nf(u,2)}; ${m}; ${s}) = ${m} + (${nf(zInv(u),4)}) × ${s}`;ws=[m-zInv(u)*s,m+u*s,m*u]}
  else{const l=R(.5,3,.5);v=-Math.log(1-u)/l;q=`Exponencial con λ = ${nf(l,1)}`;how=`F⁻¹(u) = −ln(1 − u)/λ = −ln(${nf(1-u,2)})/${nf(l,1)}`;ws=[-Math.log(u)/l,u/l,1/l]}
  return[{q:`En una planilla, RAND() devolvió u = ${nf(u,2)}. Con el método de la función inversa, ¿qué observación de una ${q} genera?`,
    ...mc(v,ws,x=>nf(x,3)),num:{v,tol:Math.max(.01,Math.abs(v)*.003),unit:""},
    exp:`Se aplica la inversa de la acumulada al número uniforme: x = F<sup>−1</sup>(u). Acá: ${how} = <b>${nf(v,3)}</b>. Funciona porque si U ~ U(0,1), F<sup>−1</sup>(U) tiene distribución F.`}]});
def("mcErr",6,"Precisión de la simulación","Cantidad de simulaciones",(o={})=>{
  const s=o.s??R(5,40,1)*1000,e=o.e??R(.5,3,.5)*1000,c=o.c??P([.95,.99]),z=zInv(1-(1-c)/2),n=Math.ceil((z*s/e)**2);
  return[{q:`En una simulación del VAN de un proyecto, el desvío de los VAN simulados es ${mon(s,0)}. ¿Cuántas simulaciones hacen falta para estimar el VAN medio con un error máximo de ${mon(e,0)} al ${pc(c,0)} de confianza?`,
    ...mc(n,[Math.ceil(z*s/e),Math.ceil((s/e)**2),Math.ceil((1.645*s/e)**2)],x=>nf(x,0)),num:{v:n,tol:Math.max(2,n*.01),unit:"",alt:[Math.ceil((ZT[c]*s/e)**2)]},
    exp:`La media de n simulaciones tiene error estándar σ/√n. Para que z·σ/√n ≤ e: n ≥ (zσ/e)² = (${nf(z,3)} × ${nf(s,0)}/${nf(e,0)})² = <b>${nf(n,0)}</b>. Para la mitad de error hacen falta cuatro veces más simulaciones.`}]});
def("mcVan",6,"VAN simulado","Probabilidad de VAN negativo",(o={})=>{
  const m=o.m??R(-20,60,5)*1000,s=o.s??R(30,90,5)*1000,v=Phi(-m/s);
  return[{q:`Al simular 2.000 veces el VAN de un proyecto, el histograma se parece a una normal con media ${mon(m,0)} y desvío ${mon(s,0)}. ¿Qué probabilidad hay de que el VAN sea nulo o negativo?`,
    ...mc(v,[1-v,Phi(-m/s/Math.sqrt(2000)),.5],x=>pc(x,1)),num:pnum(v,.3),
    exp:`P(VAN ≤ 0) = NORM.DIST(0; ${nf(m,0)}; ${nf(s,0)}; TRUE) = Φ(${nf(-m/s,3)}) = <b>${pc(v,1)}</b>. Con la simulación también se puede contar directamente la proporción de escenarios con VAN ≤ 0 (COUNTIF/n), sin suponer normalidad.`}]});

/* ───────── Módulo 7 · Estimación y tests ───────── */
def("ciMean",7,"Intervalos de confianza","IC para la media",(o={})=>{
  const n=o.n??P([36,50,64,100,400]),x=o.x??R(20,400,.5),s=o.s??+(x*R(.08,.3,.01)).toFixed(2),c=o.c??P([.9,.95,.99]),z=zInv(1-(1-c)/2),e=z*s/Math.sqrt(n);
  return[{q:`En una muestra de ${n} casos la media es ${nf(x,2)} y el desvío ${nf(s,2)}. ¿Cuál es el intervalo de confianza al ${pc(c,0)} para la media poblacional (n grande)?`,
    ...mc(`${nf(x-e,2)} a ${nf(x+e,2)}`,[`${nf(x-z*s,2)} a ${nf(x+z*s,2)}`,`${nf(x-e/z*1.645,2)} a ${nf(x+e/z*1.645,2)}`,`${nf(x-z*s/n,2)} a ${nf(x+z*s/n,2)}`],x=>x),
    num:{v:x+e,tol:Math.max(.02,e*.01),unit:"",alt:[x+ZT[c]*s/Math.sqrt(n)]},numq:"el límite superior",
    exp:`Error estándar = s/√n = ${nf(s,2)}/${nf(Math.sqrt(n),2)} = ${nf(s/Math.sqrt(n),3)}. Margen = z × EE = ${nf(z,3)} × ${nf(s/Math.sqrt(n),3)} = ${nf(e,3)}. IC = <b>[${nf(x-e,2)}; ${nf(x+e,2)}]</b>. Con n grande el TCL permite usar z aunque la población no sea normal.`}]});
H.ciMean=(o={})=>{const n=o.n??P([10,12,15,20,25]),x=o.x??R(20,100,.5),s=o.s??+(x*R(.08,.3,.01)).toFixed(2),c=o.c??P([.9,.95,.99]),t=tInv(1-(1-c)/2,n-1),z=zInv(1-(1-c)/2),e=t*s/Math.sqrt(n);
  return[{q:`Población normal, varianza desconocida. Una muestra de <b>${n}</b> casos da media ${nf(x,2)} y desvío ${nf(s,2)}. ¿Cuál es el IC al ${pc(c,0)} para la media?`,
    ...mc(`${nf(x-e,2)} a ${nf(x+e,2)}`,[`${nf(x-z*s/Math.sqrt(n),2)} a ${nf(x+z*s/Math.sqrt(n),2)}`,`${nf(x-tInv(1-(1-c)/2,n)*s/Math.sqrt(n)*1.04,2)} a ${nf(x+tInv(1-(1-c)/2,n)*s/Math.sqrt(n)*1.04,2)}`,`${nf(x-t*s,2)} a ${nf(x+t*s,2)}`],x=>x),
    num:{v:x+e,tol:Math.max(.02,e*.01),unit:""},numq:"el límite superior",
    exp:`Con σ desconocida y n chico se usa la t de Student con n − 1 = ${n-1} grados de libertad: t = T.INV(${nf(1-(1-c)/2,3)}; ${n-1}) = ${nf(t,3)} (la z sería ${nf(z,3)}). Margen = ${nf(t,3)} × ${nf(s,2)}/√${n} = ${nf(e,3)} ⇒ <b>[${nf(x-e,2)}; ${nf(x+e,2)}]</b>. La t tiene colas más pesadas: el intervalo es más ancho.`}]};
def("ciProp",7,"Intervalos de confianza","IC para una proporción",(o={})=>{
  const n=o.n??P([400,450,1000,1600]),x=o.x??Math.round(n*R(.2,.8,.01)),c=o.c??P([.9,.95,.99]),p=x/n,z=zInv(1-(1-c)/2),e=z*Math.sqrt(p*(1-p)/n);
  return[{q:`En una encuesta aleatoria de ${nf(n,0)} personas, ${nf(x,0)} dicen que votarían al candidato. ¿Cuál es el IC al ${pc(c,0)} para la proporción poblacional?`,
    ...mc(`${pc(p-e,1)} a ${pc(p+e,1)}`,[`${pc(p-e/2,1)} a ${pc(p+e/2,1)}`,`${pc(p-z*Math.sqrt(p*(1-p)),1)} a ${pc(p+z*Math.sqrt(p*(1-p)),1)}`,`${pc(p-2*e,1)} a ${pc(p+2*e,1)}`],x=>x),
    num:{v:(p+e)*100,tol:.15,unit:"%"},numq:"el límite superior",
    exp:`p̂ = ${nf(x,0)}/${nf(n,0)} = ${pc(p,1)}. EE = √(p̂(1 − p̂)/n) = ${nf(Math.sqrt(p*(1-p)/n),4)}. Margen = ${nf(z,3)} × EE = ${pc(e,2)} ⇒ <b>[${pc(p-e,1)}; ${pc(p+e,1)}]</b>. Vale por la aproximación normal a la binomial con n grande.`}]});
def("nSize",7,"Tamaño muestral","Tamaño de muestra para la media",(o={})=>{
  const mu=o.mu??R(100,600,1),s=o.s??+(mu*R(.06,.2,.01)).toFixed(0),ep=o.ep??P([.02,.03,.04,.05]),c=o.c??P([.9,.95,.99]),z=zInv(1-(1-c)/2),e=ep*mu,n=Math.ceil((z*s/e)**2);
  return[{q:`Se quiere estimar el costo medio (≈ $${nf(mu,0)}, desvío $${nf(s,0)}) con un error máximo del ${pc(ep,0)} de la media y ${pc(c,0)} de confianza. ¿Qué tamaño de muestra hace falta?`,
    ...mc(n,[Math.ceil(z*s/e),Math.ceil((z*s/ep)**2/1e4),Math.ceil((z*s/e)**2/2)],x=>nf(x,0)),num:{v:n,tol:1.5,unit:"",alt:[Math.ceil((ZT[c]*s/e)**2)]},
    exp:`Error tolerable e = ${pc(ep,0)} × ${nf(mu,0)} = ${nf(e,2)}. n = (zσ/e)² = (${nf(z,3)} × ${nf(s,0)}/${nf(e,2)})² = ${nf((z*s/e)**2,2)} ⇒ se redondea <b>hacia arriba</b>: <b>${n}</b>.`}]});
H.nSize=(o={})=>{const p=o.p??R(.3,.8,.05),e=o.e??P([.02,.03,.05]),c=o.c??P([.9,.95,.99]),z=zInv(1-(1-c)/2),n=Math.ceil(z*z*p*(1-p)/e/e);
  return[{q:`Un sondeo quiere estimar la proporción de interesados (se espera ≈ ${pc(p,0)}) con un error máximo de ${pc(e,0)} y ${pc(c,0)} de confianza. ¿Qué tamaño de muestra necesita?`,
    ...mc(n,[Math.ceil(z*z*.25/e/e),Math.ceil(z*p*(1-p)/e/e),Math.ceil(z*z*p/e/e)],x=>nf(x,0)),num:{v:n,tol:1.5,unit:"",alt:[Math.ceil(ZT[c]**2*p*(1-p)/e/e)]},
    exp:`n = z²·p(1 − p)/e² = ${nf(z,3)}² × ${nf(p,2)} × ${nf(1-p,2)}/${nf(e,2)}² = ${nf(z*z*p*(1-p)/e/e,2)} ⇒ <b>${n}</b> (hacia arriba). Sin idea previa de p se usa 0,5, el caso más conservador (${Math.ceil(z*z*.25/e/e)}).`}]};
def("tTest",7,"Test de hipótesis","Test t para la media",(o={})=>{
  const n=o.n??P([20,25,30,40,50,81]),m0=o.m0??R(4,200,1),s=o.s??+(m0*R(.1,.3,.01)).toFixed(2),x0=o.x??+(m0+R(-.6,.6,.05)*s/Math.sqrt(n)*R(1,5,.5)).toFixed(2),x=x0===m0?+(m0+s/Math.sqrt(n)).toFixed(2):x0,al=o.al??P([.01,.05]),
    up=x>m0,t=(x-m0)/(s/Math.sqrt(n)),pv=up?1-tCdf(t,n-1):tCdf(t,n-1),rej=pv<=al;
  return[{q:`Se quiere probar que la media es ${up?"mayor":"menor"} a ${nf(m0,2)}. Una muestra de ${n} da media ${nf(x,2)} y desvío ${nf(s,2)}. Al ${pc(al,0)}, ¿cuál es el estadístico t y qué se decide?`,
    ...mc(`t = ${nf(t,2)}; ${rej?"se rechaza H₀ (p-valor < α)":"no se rechaza H₀ (p-valor > α)"}`,[`t = ${nf(t,2)}; ${rej?"no se rechaza H₀ (p-valor > α)":"se rechaza H₀ (p-valor < α)"}`,`t = ${nf((x-m0)/s,2)}; ${rej?"no se rechaza H₀ (p-valor > α)":"se rechaza H₀ (p-valor < α)"}`,`t = ${nf((x-m0)/(s/n),2)}; se acepta H₀`],x=>x),
    num:{v:t,tol:.02,unit:""},numq:"el estadístico t",
    exp:`H₀: μ ${up?"≤":"≥"} ${nf(m0,2)} vs. H₁: μ ${up?">":"<"} ${nf(m0,2)} (la afirmación a probar va en H₁). t = (${nf(x,2)} − ${nf(m0,2)})/(${nf(s,2)}/√${n}) = <b>${nf(t,2)}</b>. Con ${n-1} g.l., p-valor (una cola) = ${nf(pv,4)} ${rej?"≤":">"} ${nf(al,2)} ⇒ <b>${rej?"se rechaza H₀":"no se rechaza H₀"}</b>. Nunca se «acepta» H₀: a lo sumo no hay evidencia contra ella.`}]});
def("propTest",7,"Test de hipótesis","Test para una proporción",(o={})=>{
  const n=o.n??P([350,500,1000,1508]),p0=o.p0??P([.3,.5,.65]),x=o.x??Math.round(n*(p0+R(-.01,.06,.005))),al=o.al??.05,ph=x/n,z=(ph-p0)/Math.sqrt(p0*(1-p0)/n),pv=1-Phi(z),rej=pv<=al;
  return[{q:`Se afirma que más del ${pc(p0,0)} de los clientes prefiere el producto. En una muestra de ${nf(n,0)}, ${nf(x,0)} lo prefieren. Al ${pc(al,0)}, ¿qué se concluye?`,
    ...mc(`z = ${nf(z,2)}; ${rej?"se rechaza H₀: hay evidencia de que supera el "+pc(p0,0):"no se rechaza H₀: no hay evidencia suficiente"}`,[`z = ${nf(z,2)}; ${rej?"no se rechaza H₀: no hay evidencia suficiente":"se rechaza H₀: hay evidencia de que supera el "+pc(p0,0)}`,`z = ${nf((ph-p0)/Math.sqrt(ph*(1-ph)),2)}; no se rechaza H₀: no hay evidencia suficiente`,`z = ${nf(z*2,2)}; se rechaza H₀: hay evidencia de que supera el ${pc(p0,0)}`],x=>x),
    num:{v:z,tol:.03,unit:"",alt:[(ph-p0)/Math.sqrt(ph*(1-ph)/n)]},numq:"el estadístico z",
    exp:`H₀: p ≤ ${nf(p0,2)}; H₁: p > ${nf(p0,2)}. p̂ = ${pc(ph,2)}. z = (p̂ − p₀)/√(p₀(1 − p₀)/n) = <b>${nf(z,2)}</b>; p-valor = ${nf(pv,4)} ⇒ ${rej?"menor":"mayor"} que ${nf(al,2)}: <b>${rej?"se rechaza H₀":"no se rechaza H₀"}</b>. El crítico a una cola al 5% es 1,645.`}]});
def("abTest",7,"A/B testing","Test de diferencia de proporciones",(o={})=>{
  const n1=o.n1??R(100,2000,50),n2=o.n2??R(100,2000,50),p1=o.p1??R(.02,.1,.005),x1=Math.round(n1*p1),x2=o.x2??Math.round(n2*(p1+R(-.01,.04,.005))),a1=x1/n1,a2=x2/n2,pp=(x1+x2)/(n1+n2),
    se=Math.sqrt(pp*(1-pp)*(1/n1+1/n2)),z=(a2-a1)/se,pv=2*(1-Phi(Math.abs(z))),rej=pv<=.05;
  return[{q:`A/B test de la página: versión A, ${nf(n1,0)} visitas y ${x1} compras; versión B, ${nf(n2,0)} visitas y ${x2} compras. ¿Es significativa la diferencia de conversión al 5% (dos colas)?`,
    ...mc(`z = ${nf(z,2)}; ${rej?"sí, la diferencia es significativa":"no, la diferencia no es significativa"}`,[`z = ${nf(z,2)}; ${rej?"no, la diferencia no es significativa":"sí, la diferencia es significativa"}`,`z = ${nf((a2-a1)/Math.sqrt(a1*(1-a1)/n1),2)}; sí, la diferencia es significativa`,`z = ${nf(z/2,2)}; no, la diferencia no es significativa`],x=>x),
    num:{v:z,tol:.03,unit:"",alt:[(a2-a1)/Math.sqrt(a1*(1-a1)/n1+a2*(1-a2)/n2)]},numq:"el estadístico z",
    exp:`Conversión A = ${pc(a1,2)}, B = ${pc(a2,2)}. Proporción combinada = ${pc(pp,2)}. EE = √(p̄(1 − p̄)(1/n<sub>A</sub> + 1/n<sub>B</sub>)) = ${nf(se,4)}. z = <b>${nf(z,2)}</b>, p-valor = ${nf(pv,4)} ⇒ <b>${rej?"significativa":"no significativa"}</b> (crítico 1,96). Con pocas conversiones, diferencias que parecen grandes suelen no serlo.`}]});
def("paired",7,"Test de hipótesis","Test de medias apareadas",(o={})=>{
  const n=o.n??R(30,150,5),d=o.d??R(.01,.08,.001),s=o.s??R(.1,.35,.005),al=o.al??P([.01,.05]),t=d/(s/Math.sqrt(n)),crit=tInv(1-al/2,n-1),rej=Math.abs(t)>crit;
  return[{q:`Se comparan ${n} pares de bancos (uno argentino y uno brasileño parecidos). La diferencia media del ratio crédito/activo es ${nf(d,4)} con desvío de las diferencias ${nf(s,4)}. Test a dos colas al ${pc(al,0)}, H₀: medias iguales. ¿Qué se concluye?`,
    ...mc(`t = ${nf(t,2)}; ${rej?"se rechaza H₀":"no se rechaza H₀"}`,[`t = ${nf(t,2)}; ${rej?"no se rechaza H₀":"se rechaza H₀"}`,`t = ${nf(d/s,2)}; no se rechaza H₀`,`t = ${nf(d/(s/n),2)}; se rechaza H₀`],x=>x),
    num:{v:t,tol:.02,unit:""},numq:"el estadístico t",
    exp:`Con muestras apareadas se trabaja con las diferencias: t = d̄/(s<sub>d</sub>/√n) = ${nf(d,4)}/(${nf(s,4)}/√${n}) = <b>${nf(t,2)}</b>. Crítico t(${nf(1-al/2,3)}; ${n-1}) = ${nf(crit,3)} ⇒ <b>${rej?"se rechaza":"no se rechaza"}</b> H₀. Aparear elimina la variación entre bancos y gana precisión.`}]});

/* ───────── Módulo 8 · Regresión ───────── */
def("ols",8,"Mínimos cuadrados","Pendiente y ordenada por MCO",(o={})=>{
  const sx=o.sx??R(5,20,.5),sy=o.sy??R(5,25,.5),r=o.r??R(.3,.95,.05)*P([1,-1]),mx=o.mx??R(20,60,1),my=o.my??R(40,90,1),b1=r*sy/sx,b0=my-b1*mx,x0=o.x0??mx+R(-10,10,1),y0=b0+b1*x0;
  return[{q:`Con datos de x (media ${mx}, desvío ${nf(sx,1)}) e y (media ${my}, desvío ${nf(sy,1)}) y correlación ${nf(r,2)}, se estima ŷ = β₀ + β₁x por MCO. ¿Qué predice el modelo para x = ${x0}?`,
    ...mc(y0,[my+r*(x0-mx),b1*x0,my+(sy/sx)*(x0-mx)],x=>nf(x,2)),num:{v:y0,tol:.05,unit:""},
    exp:`β₁ = cov(x,y)/var(x) = r·s<sub>y</sub>/s<sub>x</sub> = ${nf(r,2)} × ${nf(sy,1)}/${nf(sx,1)} = ${nf(b1,4)}. La recta pasa por las medias: β₀ = ȳ − β₁x̄ = ${nf(b0,3)}. ŷ(${x0}) = <b>${nf(y0,2)}</b>.`}]});
def("corrT",8,"Correlación","Test de correlación",(o={})=>{
  const n=o.n??R(12,60,1),r=o.r??R(.15,.7,.01),t=r*Math.sqrt(n-2)/Math.sqrt(1-r*r),crit=tInv(.975,n-2),rej=t>crit;
  return[{q:`Con ${n} observaciones la correlación muestral entre dos retornos es ${nf(r,2)}. ¿Es significativamente distinta de cero al 5% (dos colas)?`,
    ...mc(`t = ${nf(t,2)}; ${rej?"sí":"no"} (crítico ${nf(crit,2)})`,[`t = ${nf(t,2)}; ${rej?"no":"sí"} (crítico ${nf(crit,2)})`,`t = ${nf(r*Math.sqrt(n),2)}; sí (crítico 1,96)`,`t = ${nf(r/Math.sqrt(1-r*r),2)}; no (crítico ${nf(crit,2)})`],x=>x),
    num:{v:t,tol:.02,unit:""},numq:"el estadístico t",
    exp:`H₀: ρ = 0. t = r√(n − 2)/√(1 − r²) = ${nf(r,2)} × √${n-2}/√${nf(1-r*r,4)} = <b>${nf(t,2)}</b> ~ t(${n-2}). Crítico al 5% = ${nf(crit,3)} ⇒ <b>${rej?"significativa":"no significativa"}</b>. Correlaciones moderadas con pocos datos pueden ser azar.`}]});
def("fStat",8,"Significación global","Test F y R² ajustado",(o={})=>{
  const n=o.n??R(25,120,1),k=o.k??R(2,6,1),R2=o.R2??R(.05,.7,.01),F=(R2/k)/((1-R2)/(n-k-1)),p=fRt(F,k,n-k-1);
  return[{q:`Una regresión con ${k} regresores y ${n} observaciones tiene R² = ${nf(R2,2)}. ¿Cuánto vale el estadístico F de significación global?`,
    ...mc(F,[R2/(1-R2),(R2/k)/((1-R2)/n),(R2*(n-k-1))/((1-R2))],x=>nf(x,2)),num:{v:F,tol:Math.max(.02,F*.005),unit:""},
    exp:`F = (R²/k)/((1 − R²)/(n − k − 1)) = (${nf(R2,2)}/${k})/(${nf(1-R2,2)}/${n-k-1}) = <b>${nf(F,2)}</b>, que sigue una F(${k}; ${n-k-1}). Significance F = ${nf(p,4)} ⇒ ${p<.05?"el modelo es globalmente significativo al 5%":"no es significativo al 5%: el conjunto de regresores no explica a Y"}. Equivale a testear SSR/k contra SSE/(n − k − 1).`}]});
H.fStat=(o={})=>{const n=o.n??R(20,80,1),k=o.k??R(3,8,1),R2=o.R2??R(.1,.6,.01),adj=1-(1-R2)*(n-1)/(n-k-1);
  return[{q:`Regresión con ${n} observaciones y ${k} regresores, R² = ${nf(R2,3)}. ¿Cuánto vale el R² ajustado?`,
    ...mc(adj,[R2,1-(1-R2)*n/(n-k),R2*(n-k-1)/(n-1)],x=>nf(x,4)),num:{v:adj,tol:.002,unit:""},
    exp:`R̄² = 1 − (1 − R²)(n − 1)/(n − k − 1) = 1 − ${nf(1-R2,3)} × ${n-1}/${n-k-1} = <b>${nf(adj,4)}</b>. Castiga por regresores: si se agrega una variable que no aporta, el R² sube igual pero el ajustado puede bajar (y hasta ser negativo). Se usa para comparar modelos anidados, no se interpreta como % explicado.`}]};
def("dummy",8,"Variables dummy","Predicción con dummy e interacción",(o={})=>{
  const b0=o.b0??R(-1,1,.01),b1=o.b1??R(.3,1,.01),b2=o.b2??R(-1.5,1.5,.01),b3=o.b3??R(-.3,.3,.01),x=o.x??R(3,12,1),D=o.D??P([0,1]),y=b0+b1*x+b2*D+b3*D*x;
  return[{q:`Se estima Ŷ = ${nf(b0,2)} + ${nf(b1,2)}·X ${b2<0?"−":"+"} ${nf(Math.abs(b2),2)}·D ${b3<0?"−":"+"} ${nf(Math.abs(b3),2)}·(D × X), donde Y son visitas al cajero por mes, X el ingreso en miles y D = 1 si es hombre. ¿Cuántas veces se espera que vaya ${D?"un hombre":"una mujer"} con ingreso de ${x} mil?`,
    ...mc(y,D?[b0+b1*x,b0+b2+b1*x,b0+(b1+b3)*x]:[b0+b2+b1*x,b0+b2+(b1+b3)*x,b0+(b1+b3)*x],x=>nf(x,2)),num:{v:y,tol:.02,unit:""},
    exp:`${D?`Para hombres (D = 1): Ŷ = (${nf(b0,2)} ${b2<0?"−":"+"} ${nf(Math.abs(b2),2)}) + (${nf(b1,2)} ${b3<0?"−":"+"} ${nf(Math.abs(b3),2)})·X`:`Para mujeres (D = 0): Ŷ = ${nf(b0,2)} + ${nf(b1,2)}·X`} ⇒ con X = ${x}: <b>${nf(y,2)}</b>. La dummy sola cambia la ordenada; la interacción D × X cambia la pendiente (por cada mil de ingreso, un hombre suma ${nf(b1+b3,2)} visitas y una mujer ${nf(b1,2)}).`}]});
def("tCoef",8,"Significación individual","Test t de un coeficiente",(o={})=>{
  const n=o.n??R(30,250,5),k=o.k??R(1,5,1),b=o.b??R(.2,2,.01)*P([1,-1]),se=o.se??+(Math.abs(b)*R(.25,.9,.01)).toFixed(3),t=b/se,df=n-k-1,p=2*(1-tCdf(Math.abs(t),df));
  return[{q:`En una regresión con ${n} observaciones y ${k} regresor${k>1?"es":""}, un coeficiente estimado vale ${nf(b,2)} con error estándar ${nf(se,3)}. ¿Es significativo al 5%?`,
    ...mc(`t = ${nf(t,2)}; ${p<.05?"sí":"no"} (p-valor ${nf(p,3)})`,[`t = ${nf(t,2)}; ${p<.05?"no":"sí"} (p-valor ${nf(Math.min(.999,p*3+.06),3)})`,`t = ${nf(se/b,2)}; no (p-valor ${nf(.5,3)})`,`t = ${nf(b*se,2)}; sí (p-valor ${nf(.001,3)})`],x=>x),
    num:{v:t,tol:.02,unit:""},numq:"el estadístico t",
    exp:`H₀: β = 0. t = β̂/EE = ${nf(b,2)}/${nf(se,3)} = <b>${nf(t,2)}</b> con n − k − 1 = ${df} g.l. p-valor (dos colas) = ${nf(p,4)} ⇒ <b>${p<.05?"significativo":"no significativo"}</b> al 5%. Regla práctica: |t| > 2 suele bastar con muestras grandes; lo más directo es mirar el p-valor.`}]});

/* ───────── Parte B: ejercicios integradores para el simulacro ───────── */
function exB1(o={}){
  const M=o.M??R(10,50,5),w=o.w??R(.3,.7,.1),EA=o.EA??R(.008,.02,.001),EB=o.EB??R(.004,.012,.001),sA=o.sA??R(.05,.1,.005),sB=o.sB??R(.02,.06,.005),rho=o.rho??R(-.3,.6,.1),k=.01,
    Ep=w*EA+(1-w)*EB,sp=Math.sqrt(w*w*sA*sA+(1-w)**2*sB*sB+2*w*(1-w)*rho*sA*sB),r=Ep+zInv(k)*sp,VaR=M*r,rf=o.rf??.003,shp=(Ep-rf)/sp,
    wmv=(sB*sB-rho*sA*sB)/(sA*sA+sB*sB-2*rho*sA*sB);
  return{t:"Ejercicio · Riesgo de un portafolio y VaR",mod:5,topic:"VaR normal",
    intro:`Un fondo de US$ ${nf(M,0)} millones invierte ${pc(w,0)} en la acción A y ${pc(1-w,0)} en el bono B. Retornos mensuales normales: A con media ${pc(EA,1)} y desvío ${pc(sA,1)}; B con media ${pc(EB,1)} y desvío ${pc(sB,1)}; correlación ${nf(rho,1)}. Tasa libre de riesgo mensual ${pc(rf,1)}.`,
    parts:[
     {q:"a) Retorno esperado mensual del portafolio (%)",type:"num",v:Ep*100,tol:.02,unit:"%",exp:`E = ${pc(w,0)} × ${pc(EA,1)} + ${pc(1-w,0)} × ${pc(EB,1)} = <b>${pc(Ep,3)}</b>.`},
     {q:"b) Desvío estándar mensual del portafolio (%)",type:"num",v:sp*100,tol:.03,unit:"%",exp:`σ<sub>p</sub> = √(w²σ<sub>A</sub>² + (1 − w)²σ<sub>B</sub>² + 2w(1 − w)ρσ<sub>A</sub>σ<sub>B</sub>) = <b>${pc(sp,3)}</b>.`},
     {q:"c) VaR normal mensual al 1%, en millones de US$ (negativo si es pérdida)",type:"num",v:VaR,alt:[-VaR],tol:Math.max(.02,Math.abs(VaR)*.006),unit:"M",exp:`R<sub>VaR</sub> = E + z<sub>1%</sub>σ = ${pc(Ep,3)} − 2,3263 × ${pc(sp,3)} = ${pc(r,3)}. VaR = ${nf(M,0)} × ${pc(r,3)} = <b>US$ ${nf(VaR,2)} M</b>.`},
     {q:"d) Ratio de Sharpe mensual del portafolio",type:"num",v:shp,tol:.005,unit:"",exp:`(${pc(Ep,3)} − ${pc(rf,1)})/${pc(sp,3)} = <b>${nf(shp,3)}</b>.`},
     {q:"e) Si además se quiere saber cuánto se pierde en promedio cuando se quiebra el VaR, ¿qué medida se usa?",type:"mc",...mc("El VaR condicional (expected shortfall)",["El VaR incremental","El VaR marginal","El rango intercuartil"],x=>x),exp:"El <b>CVaR</b> promedia la cola mala. El incremental mide cuánto cambia el VaR al sacar o agregar una posición; el marginal, la derivada respecto del peso."},
     {q:"f) Peso en A del portafolio de mínima varianza (%)",type:"num",v:wmv*100,tol:.2,unit:"%",exp:`w<sub>A</sub> = (σ<sub>B</sub>² − ρσ<sub>A</sub>σ<sub>B</sub>)/(σ<sub>A</sub>² + σ<sub>B</sub>² − 2ρσ<sub>A</sub>σ<sub>B</sub>) = <b>${pc(wmv,1)}</b>.`}]}}
function exB2(o={}){
  const n=o.n??P([48,60,72,120]),a=o.a??R(-.005,.01,.001),b=o.b??R(.6,1.6,.01),se=o.se??R(.1,.3,.01),rm=o.rm??R(-.03,.04,.005),
    t1=(b-1)/se,t0=b/se,R2=t0*t0/(t0*t0+n-2),F=(R2/1)/((1-R2)/(n-2)),tc=tInv(.975,n-2),lo=b-tc*se,hi=b+tc*se,yh=a+b*rm;
  return{t:"Ejercicio · Beta CAPM por regresión",mod:8,topic:"Beta CAPM",
    intro:`Se regresan ${n} retornos mensuales en exceso de una acción contra los del mercado: R<sub>i</sub> − r<sub>f</sub> = α + β(R<sub>m</sub> − r<sub>f</sub>) + e. Resultados: α̂ = ${nf(a,4)}, β̂ = ${nf(b,2)} con error estándar ${nf(se,2)}, R² = ${nf(R2,4)}.`,
    parts:[
     {q:"a) Estadístico t para H₀: β = 0",type:"num",v:t0,tol:.02,unit:"",exp:`t = ${nf(b,2)}/${nf(se,2)} = <b>${nf(t0,2)}</b> ⇒ ${Math.abs(t0)>tc?"significativo":"no significativo"} al 5% (crítico ${nf(tc,3)}).`},
     {q:"b) Estadístico t para H₀: β = 1 (¿la acción es más riesgosa que el mercado?)",type:"num",v:t1,tol:.02,unit:"",exp:`t = (${nf(b,2)} − 1)/${nf(se,2)} = <b>${nf(t1,2)}</b>. ${Math.abs(t1)>tc?"Se rechaza β = 1 al 5%.":"No se puede rechazar β = 1 al 5%: el beta no es estadísticamente distinto del de mercado."}`},
     {q:"c) Límite superior del IC al 95% para β",type:"num",v:hi,tol:.01,unit:"",exp:`β̂ ± t<sub>0,975; ${n-2}</sub> × EE = ${nf(b,2)} ± ${nf(tc,3)} × ${nf(se,2)} ⇒ [${nf(lo,3)}; <b>${nf(hi,3)}</b>].`},
     {q:"d) Estadístico F de significación global",type:"num",v:F,tol:Math.max(.05,F*.005),unit:"",exp:`Con un regresor F = (R²/1)/((1 − R²)/(n − 2)) = ${nf(R2,4)}/(${nf(1-R2,4)}/${n-2}) = <b>${nf(F,2)}</b>: en la regresión simple F = t² del coeficiente (${nf(t0,3)}² = ${nf(t0*t0,2)}).`},
     {q:`e) Retorno en exceso esperado de la acción si el mercado rinde ${pc(rm,1)} en exceso (%)`,type:"num",v:yh*100,tol:.02,unit:"%",exp:`${nf(a,4)} + ${nf(b,2)} × ${pc(rm,1)} = <b>${pc(yh,3)}</b>.`},
     {q:"f) ¿Por qué se usan retornos mensuales y no diarios para estimar el beta?",type:"mc",...mc("Los diarios tienen más ruido y problemas de autocorrelación, heterocedasticidad y sincronización",["Porque Excel no admite más de 100 observaciones","Porque con datos diarios el R² siempre es 1","Porque el CAPM solo vale para un mes"],x=>x),exp:"El CAPM es un modelo de mediano plazo; los retornos diarios tienen ruido de corto plazo y problemas econométricos (incluido el non-frequent trading)."}]}}
function exB3(o={}){
  const S=o.S??R(300,700,50)*1000,F=o.F??-R(80,200,10)*1000,q=o.q??R(.4,.6,.05),a=o.a??R(.7,.9,.05),b=o.b??R(.05,.2,.05),c=o.c??R(5,30,5)*1000,
    p=q*a+(1-q)*b,eNo=p*S+(1-p)*F,ev0=Math.max(0,eNo),eA=Math.max(0,a*S+(1-a)*F),eB=Math.max(0,b*S+(1-b)*F),evT=q*eA+(1-q)*eB-c,evsi=q*eA+(1-q)*eB-ev0,pf=a*q/p;
  return{t:"Ejercicio · Árbol de decisión y valor de la información",mod:3,topic:"Árboles de decisión",
    intro:`Una empresa decide si lanzar un producto. Éxito: gana ${mon(S,0)}; fracaso: pierde ${mon(-F,0)}; no lanzar: 0. Puede hacer antes una prueba que cuesta ${mon(c,0)}: sale favorable con prob. ${pc(q,0)}; P(éxito | favorable) = ${pc(a,0)}; P(éxito | desfavorable) = ${pc(b,0)}.`,
    parts:[
     {q:"a) Probabilidad de éxito sin hacer la prueba (%)",type:"num",v:p*100,tol:.05,unit:"%",exp:`Probabilidad total: ${pc(q,0)} × ${pc(a,0)} + ${pc(1-q,0)} × ${pc(b,0)} = <b>${pc(p,1)}</b>.`},
     {q:"b) Valor esperado de lanzar sin prueba ($)",type:"num",v:eNo,tol:Math.max(50,Math.abs(eNo)*.002),unit:"$",exp:`${pc(p,1)} × ${nf(S,0)} − ${pc(1-p,1)} × ${nf(-F,0)} = <b>${mon(eNo,0)}</b>.`},
     {q:"c) Valor esperado de la estrategia «hacer la prueba y decidir según el resultado» ($, neto del costo)",type:"num",v:evT,tol:Math.max(50,Math.abs(evT)*.002),unit:"$",exp:`${pc(q,0)} × ${nf(eA,0)} + ${pc(1-q,0)} × ${nf(eB,0)} − ${nf(c,0)} = <b>${mon(evT,0)}</b>.`},
     {q:"d) Valor de la información de la prueba ($)",type:"num",v:evsi,tol:Math.max(50,Math.abs(evsi)*.002),unit:"$",exp:`VE con prueba gratis − VE sin prueba = ${mon(q*eA+(1-q)*eB,0)} − ${mon(ev0,0)} = <b>${mon(evsi,0)}</b>.`},
     {q:"e) Si el producto fue un éxito, ¿qué probabilidad había de que la prueba hubiera salido favorable? (%)",type:"num",v:pf*100,tol:.1,unit:"%",exp:`Bayes: P(fav | éxito) = P(éxito | fav)·P(fav)/P(éxito) = ${pc(a,0)} × ${pc(q,0)}/${pc(p,1)} = <b>${pc(pf,1)}</b>.`},
     {q:"f) Con un decisor averso al riesgo (utilidad cóncava), el valor de la prueba en equivalente cierto respecto del calculado con valores esperados es…",type:"mc",...mc("Distinto en general: hay que rehacer el árbol con utilidades y comparar equivalentes ciertos",["Siempre igual: la información no depende de las preferencias","Siempre cero","Siempre el doble"],x=>x),exp:"Con aversión al riesgo se reemplazan los pagos por utilidades, se resuelve el árbol y se convierte a equivalente cierto. Como la prueba reduce el riesgo, suele valer más para un averso."}]}}
const PB=[exB1,exB2,exB3];

return{G,mc,nf,pc,mon,P,R,sh,PB,Phi,zInv,tCdf,tInv,fRt,bpmf,bcdf,ppmf,pcdf,pctInc,
  list:()=>Object.values(G),hasHard:id=>!!H[id],
  make:(id,o)=>{o=o||{};const hd=o.lv===2&&H[id];return(hd?H[id](o):G[id].make(o)).map(x=>Object.assign({gen:id,mod:G[id].mod,topic:G[id].topic,hard:!!hd},x))}};
})();
if(typeof module!=="undefined")module.exports=PYE_G;
