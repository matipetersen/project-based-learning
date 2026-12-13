/* TFI · generadores de ejercicios con números nuevos en cada intento.
   Cada generador devuelve preguntas autocontenidas {q, opts, key, exp, num:{v,tol,unit,alt}}.
   H[id] es la «versión exigente» del mismo ejercicio (un detalle más en el enunciado). */
const TFI_G=(()=>{
const R=(a,b,s=1)=>{const n=Math.round((b-a)/s);return +(a+s*Math.floor(Math.random()*(n+1))).toFixed(10)};
const P=a=>a[Math.floor(Math.random()*a.length)];
const nf=(x,d=2)=>{if(!isFinite(x))return String(x);const s=Math.abs(x).toFixed(d).split("."),i=s[0].replace(/\B(?=(\d{3})+(?!\d))/g,".");return(x<0&&+Math.abs(x).toFixed(d)!==0?"−":"")+i+(d?","+s[1]:"")};
const pc=(x,d=2)=>nf(x*100,d)+"%";
const mon=(x,d=2)=>(x<0?"−":"")+"$"+nf(Math.abs(x),d);
const usd=(x,d=1)=>(x<0?"−":"")+"US$ "+nf(Math.abs(x),d);
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* opciones: correcta + distractores (errores típicos). Si faltan, completa con variaciones de ±7%, ±14%… */
function mc(v,ws,f){const right=typeof v==="string"?v:f(v),seen=new Set([right]),out=[];
  for(const w of ws){if(w==null)continue;if(typeof w!=="string"&&!isFinite(w))continue;const s=typeof w==="string"?w:f(w);if(!seen.has(s)){seen.add(s);out.push(s)}if(out.length===3)break}
  if(typeof v==="string"){for(const s of ["Ninguna de las anteriores","No se puede determinar con estos datos","Depende del régimen cambiario"])if(out.length<3&&!seen.has(s)){seen.add(s);out.push(s)}}
  else for(let k=1;out.length<3&&k<40;k++){const s=f(v===0?(k%2?1:-1)*.01*Math.ceil(k/2):v*(1+0.07*Math.ceil(k/2)*(k%2?1:-1)));if(!seen.has(s)){seen.add(s);out.push(s)}}
  const opts=sh([right,...out]);return{opts,key:opts.indexOf(right)}}
const pnum=(v,tol=.02)=>({v:v*100,tol,unit:"%"});
const G={},H={};
function def(id,mod,topic,name,make){G[id]={id,mod,topic,name,make}}

/* ───────── Módulo 1 · Moneda, tasas y tipo de cambio ───────── */
def("fisher",1,"Fisher y tasas","Tasa real ex ante",(o={})=>{
  const i=o.i??P([R(.04,.12,.0025),R(.3,1.2,.01)]),pi=o.pi??+(i*R(.3,.9,.05)).toFixed(4),v=(1+i)/(1+pi)-1;
  return[{q:`La tasa nominal a un año es ${pc(i)} y la inflación esperada para ese año es ${pc(pi)}. ¿Cuál es la tasa real esperada (Fisher, fórmula exacta)?`,
    ...mc(v,[i-pi,(i-pi)/(1+i),i+pi,i/(1+pi)],x=>pc(x)),num:Object.assign(pnum(v),{alt:[(i-pi)*100].filter(()=>i<.15)}),
    exp:`Fisher: (1 + i) = (1 + r)(1 + π<sup>e</sup>) ⇒ r = (1 + ${pc(i)})/(1 + ${pc(pi)}) − 1 = <b>${pc(v)}</b>.<br>La aproximación i − π<sup>e</sup> = ${pc(i-pi)} sirve con tasas bajas; con inflación alta exagera la tasa real (acá la diferencia es ${nf((i-pi-v)*100,2)} pp).`}]});
H.fisher=(o={})=>{const i=o.i??R(.04,.6,.0025),r=o.r??R(-.02,.06,.0025),v=(1+i)/(1+r)-1;
  return[{q:`Un bono nominal a 2 años rinde ${pc(i)} efectivo anual y uno ajustable por inflación (CER/TIPS) del mismo plazo rinde ${pc(r)} real anual. ¿Qué inflación anual descuenta el mercado (breakeven, exacto)?`,
    ...mc(v,[i-r,i+r,(1+i)/(1-r)-1,Math.pow((1+i)/(1+r),2)-1],x=>pc(x)),num:Object.assign(pnum(v),{alt:i<.15?[(i-r)*100]:[]}),
    exp:`Es Fisher al revés: (1 + π<sup>e</sup>) = (1 + i)/(1 + r) ⇒ π<sup>e</sup> = (1 + ${pc(i)})/(1 + ${pc(r)}) − 1 = <b>${pc(v)}</b> por año.<br>Detalles: las dos tasas son anuales y del mismo plazo, así que no hay que elevar al cuadrado; y con r negativa la inflación implícita <i>supera</i> a la tasa nominal. Es breakeven: incluye prima por riesgo inflacionario y de liquidez, no es una expectativa pura.`}]};

def("taylor",1,"Regla de Taylor","Tasa de la regla",(o={})=>{
  const pi=o.pi??R(.01,.08,.0025),gap=o.gap??R(-.03,.03,.0025),ps=.02,rn=.02,v=rn+pi+.5*(pi-ps)+.5*gap;
  return[{q:`Regla de Taylor (1993): i = r<sub>n</sub> + π + 0,5(π − π*) + 0,5·brecha, con r<sub>n</sub> = 2% y π* = 2%. La inflación es ${pc(pi)} y la brecha del producto ${pc(gap)}. ¿Qué tasa nominal recomienda la regla?`,
    ...mc(v,[rn+.5*(pi-ps)+.5*gap,rn+pi+.5*(pi-ps)-.5*gap,pi+.5*(pi-ps)+.5*gap,rn+pi+1.5*(pi-ps)+.5*gap],x=>pc(x)),num:pnum(v),
    exp:`i = 2% + ${pc(pi)} + 0,5 × (${pc(pi)} − 2%) + 0,5 × (${pc(gap)}) = <b>${pc(v)}</b>.<br>Lectura: la tasa real implícita (i − π) es ${pc(v-pi)}: ${v-pi>rn?"más contractiva":"más expansiva"} que la neutral de 2%, porque ${pi>ps?"la inflación está sobre la meta":"la inflación está bajo la meta"}${gap>0?" y la economía está recalentada":gap<0?" y hay capacidad ociosa":""}.`}]});
H.taylor=(o={})=>{const fp=o.fp??P([.5,.75,1,1.5]),fy=o.fy??P([.25,.5,1]),dp=o.dp??P([1,2,3]),dy=o.dy??P([-2,-1,1]),di=dp*(1+fp)+fy*dy,dr=di-dp;
  return[{q:`Un banco central sigue i = r<sub>n</sub> + π + ${nf(fp,2)}(π − π*) + ${nf(fy,2)}·brecha. La inflación sube ${dp} pp y la brecha del producto cambia ${dy>0?"+":""}${dy} pp. ¿Cuántos puntos cambia la tasa <b>real</b> (i − π)?`,
    ...mc(dr,[di,fp*dp,dp*fp-fy*dy,dp],x=>(x>0?"+":"")+nf(x,2)+" pp"),num:{v:dr,tol:.01,unit:"pp"},
    exp:`Δi = (1 + ${nf(fp,2)}) × ${dp} + ${nf(fy,2)} × (${dy}) = ${nf(di,2)} pp. La real cambia Δi − Δπ = ${nf(di,2)} − ${dp} = <b>${dr>0?"+":""}${nf(dr,2)} pp</b>.<br>El detalle: con coeficiente sobre (π − π*) positivo, la nominal sube <i>más</i> que la inflación (principio de Taylor) y la real sube; ${dy<0?"pero la caída del producto la modera.":"si no, la política sería pasiva y la inflación se autoalimentaría."}`}]};

def("realDep",1,"Tipo de cambio y traslado","Depreciación real con pass-through",(o={})=>{
  const e=o.e??R(.1,.8,.05),b=o.b??P([.05,.1,.3,.5,.7]),pi=b*e,v=(1+e)/(1+pi)-1;
  return[{q:`El peso se deprecia ${pc(e,0)} contra el dólar y el traslado a precios (pass-through) es ${pc(b,0)}. Sin inflación externa ni otros shocks, ¿cuánto se deprecia el tipo de cambio <b>real</b>?`,
    ...mc(v,[e*(1-b),e,b*e,(1+e)*(1+b*e)-1],x=>pc(x,1)),num:Object.assign(pnum(v,.05),{alt:[e*(1-b)*100]}),
    exp:`La inflación inducida es ${pc(b,0)} × ${pc(e,0)} = ${pc(pi,1)}. Real: (1 + ${pc(e,0)})/(1 + ${pc(pi,1)}) − 1 = <b>${pc(v,1)}</b> (aprox. e(1 − β) = ${pc(e*(1-b),1)}).<br>${b>=.5?"Con traslado alto (típico de economías con memoria inflacionaria), la mayor parte de la devaluación nominal se licúa en precios: poca ganancia real.":"Con traslado bajo (típico de metas de inflación creíbles), la devaluación nominal se vuelve mayormente real."}`}]});
H.realDep=(o={})=>{const e=o.e??R(.1,.6,.05),b=o.b??P([.1,.3,.5]),ps=o.ps??R(.01,.05,.005),pl=o.pl??R(.02,.08,.005),pi=pl+b*e,v=(1+e)*(1+ps)/(1+pi)-1;
  return[{q:`En un año el peso se deprecia ${pc(e,0)}, la inflación local "de base" es ${pc(pl,1)} y además la devaluación se traslada a precios en un ${pc(b,0)}. La inflación de EE. UU. es ${pc(ps,1)}. ¿Cuánto varía el tipo de cambio real bilateral?`,
    ...mc(v,[(1+e)/(1+pi)-1,(1+e)/(1+b*e)-1,e-pi,(1+e)*(1+ps)/(1+pl)-1],x=>pc(x,1)),num:pnum(v,.06),
    exp:`Inflación local total = ${pc(pl,1)} + ${pc(b,0)} × ${pc(e,0)} = ${pc(pi,1)}.<br>TCR = E·P*/P ⇒ (1 + ${pc(e,0)})(1 + ${pc(ps,1)})/(1 + ${pc(pi,1)}) − 1 = <b>${pc(v,1)}</b>.<br>Los detalles: la inflación externa <i>suma</i> depreciación real y la inflación local de base la resta, además del traslado.`}]};

/* ───────── Módulo 2 · Regímenes y política cambiaria activa ───────── */
def("tablita",2,"Credibilidad cambiaria","Devaluación esperada y tasa",(o={})=>{
  const w=o.w??P([0,1]),p=o.p??P([.6,.7,.75,.8,.9]),d1=o.d1??P([.05,.1,.15]),d2=o.d2??P([.4,.5,.6,1]),ed=p*d1+(1-p)*d2,is=o.is??R(.03,.06,.005),ip=(1+is)*(1+ed)-1;
  if(w===0)return[{q:`Una tablita anuncia una devaluación de ${pc(d1,0)} para el año. El mercado le asigna ${pc(p,0)} de probabilidad a que se cumpla y ${pc(1-p,0)} a una corrección de ${pc(d2,0)}. ¿Cuál es la devaluación esperada?`,
    ...mc(ed,[d1,(d1+d2)/2,p*d1,(1-p)*d2],x=>pc(x,1)),num:pnum(ed,.05),
    exp:`E[dev] = ${pc(p,0)} × ${pc(d1,0)} + ${pc(1-p,0)} × ${pc(d2,0)} = <b>${pc(ed,1)}</b>.<br>Ese es el problema de credibilidad: precios, salarios y tasas se fijan con ${pc(ed,1)}, no con el ${pc(d1,0)} anunciado. Si el ancla no se cree, la inflación converge lento y el tipo de cambio real se aprecia.`}];
  return[{q:`Un tipo de cambio lleva años fijo pero el mercado asigna ${pc(1-p,0)} de probabilidad a una devaluación de ${pc(d2,0)} en el próximo año (y ${pc(p,0)} a una de ${pc(d1,0)}). La tasa en dólares es ${pc(is,1)}. Con paridad descubierta, ¿qué tasa en pesos exige un inversor neutral al riesgo?`,
    ...mc(ip,[is+d1,is+ed-.0,is,(1+is)*(1+d2)-1],x=>pc(x,1)),num:Object.assign(pnum(ip,.05),{alt:[(is+ed)*100]}),
    exp:`Devaluación esperada = ${pc(p,0)} × ${pc(d1,0)} + ${pc(1-p,0)} × ${pc(d2,0)} = ${pc(ed,1)}.<br>Paridad descubierta: (1 + i) = (1 + i*)(1 + E[dev]) ⇒ i = (1 + ${pc(is,1)})(1 + ${pc(ed,1)}) − 1 = <b>${pc(ip,1)}</b> (aprox. ${pc(is+ed,1)}).<br>Es el <b>peso problem</b>: un diferencial de tasas persistente aunque el tipo de cambio no se mueva, porque descuenta un evento poco probable pero grande.`}]});
H.tablita=(o={})=>{const s=o.s??[[P([.5,.6]),P([.02,.05])],[P([.25,.3]),P([.2,.3])]];const p3=+(1-s[0][0]-s[1][0]).toFixed(2),d3=o.d3??P([.8,1,1.5]),ed=s[0][0]*s[0][1]+s[1][0]*s[1][1]+p3*d3,is=o.is??R(.03,.06,.005),ip=(1+is)*(1+ed)-1,iq=is+ed;
  return[{q:`Escenarios para el año: ${pc(s[0][0],0)} de que se mantenga la pauta (${pc(s[0][1],0)} de devaluación), ${pc(s[1][0],0)} de un ajuste moderado (${pc(s[1][1],0)}) y el resto de una maxidevaluación del ${pc(d3,0)}. Tasa en dólares ${pc(is,1)}. ¿Tasa en pesos que iguala el retorno esperado (paridad descubierta exacta)?`,
    ...mc(ip,[iq,(1+is)*(1+s[0][1])-1,is+s[0][0]*s[0][1]+s[1][0]*s[1][1],(1+is)*(1+(s[0][1]+s[1][1]+d3)/3)-1],x=>pc(x,1)),num:pnum(ip,.05),
    exp:`El detalle es el tercer escenario: su probabilidad no está escrita, es 1 − ${pc(s[0][0],0)} − ${pc(s[1][0],0)} = ${pc(p3,0)}.<br>E[dev] = ${pc(s[0][0],0)}×${pc(s[0][1],0)} + ${pc(s[1][0],0)}×${pc(s[1][1],0)} + ${pc(p3,0)}×${pc(d3,0)} = ${pc(ed,1)}.<br>i = (1 + ${pc(is,1)})(1 + ${pc(ed,1)}) − 1 = <b>${pc(ip,1)}</b>. (La suma simple da ${pc(iq,1)}: con devaluaciones de este tamaño, el término cruzado ya pesa.)`}]};

def("cip",2,"Paridad cubierta y controles","Forward por paridad cubierta",(o={})=>{
  const S=o.S??R(800,1500,5),i=o.i??R(.25,.6,.01),is=o.is??R(.03,.055,.0025),h=o.h??P([.25,.5,1]),F=S*Math.pow((1+i)/(1+is),h);
  return[{q:`Spot ${nf(S,0)} pesos por dólar, tasa en pesos ${pc(i,0)} efectiva anual, tasa en dólares ${pc(is,2)} efectiva anual. Sin controles ni costos, ¿qué forward a ${h===1?"un año":h===.5?"6 meses":"3 meses"} es consistente con la paridad cubierta?`,
    ...mc(F,[S*(1+i-is),S*(1+(i-is)*h),S*Math.pow(1+i,h),S*Math.pow((1+is)/(1+i),h)],x=>nf(x,1)),num:{v:F,tol:Math.max(.6,F*6e-4),unit:"$/US$"},
    exp:`Paridad cubierta: F = S × [(1 + i)/(1 + i*)]<sup>h</sup> = ${nf(S,0)} × (${nf(1+i,2)}/${nf(1+is,4)})<sup>${nf(h,2)}</sup> = <b>${nf(F,1)}</b>.<br>Si el forward cotizara por debajo, convendría tomar dólares, pasarlos a pesos, colocarlos y cubrirse comprando dólares a plazo: el arbitraje lo corrige. Con controles de capital, la brecha (diferencial de tasas − prima forward) puede persistir: es la medida típica de su efectividad.`}]});
def("tobin",2,"Paridad cubierta y controles","Impuesto a la entrada y brecha sostenible",(o={})=>{
  const t=o.t??P([.01,.02,.03,.04,.06]),m=o.m??12,v=t*12/m;
  return[{q:`Un país aplica un impuesto (o encaje no remunerado equivalente) de ${pc(t,0)} sobre los capitales que entran, pagado una sola vez. Un inversor evalúa una colocación cubierta a ${m} meses. Aproximadamente, ¿cuánto puede superar el diferencial de tasas anual a la prima forward anual sin que entre el arbitraje?`,
    ...mc(v,[t/2,t*m/12*2,0,t*2],x=>pc(x,1)),num:pnum(v,.05),
    exp:`El impuesto se paga una vez y se "amortiza" en el plazo de la inversión: brecha anual ≈ ${pc(t,0)} × 12/${m} = <b>${pc(v,1)}</b>.<br>Por eso un impuesto así permite al banco central subir la tasa (o sostener el tipo de cambio) en ese margen sin atraer capital: en Chile 90s, del orden de 3%.`}]});
H.tobin=(o={})=>{const t=o.t??P([.01,.02,.03]),m=o.m??P([1,3,6]),v=t*12/m;
  return[{q:`Impuesto de ${pc(t,0)} a la entrada de capitales, pagado una sola vez. Un inversor de corto plazo coloca cubierto a <b>${m} ${m===1?"mes":"meses"}</b>. ¿Qué brecha anualizada (diferencial de tasas − prima forward) puede sostenerse sin arbitraje?`,
    ...mc(v,[t,t*m/12,t*12,t*6/m],x=>pc(x,1)),num:pnum(v,.1),
    exp:`El detalle es el plazo: el ${pc(t,0)} se come en ${m} ${m===1?"mes":"meses"}, así que anualizado equivale a ${pc(t,0)} × 12/${m} = <b>${pc(v,1)}</b>.<br>Esa es la gracia de un impuesto tipo Tobin: castiga mucho más al capital de corto plazo ("golondrina") que al de largo plazo, que lo diluye en años.`}]};

def("carry",2,"Costo de la intervención","Costo de carry de las reservas",(o={})=>{
  const X=o.X??P([20,30,40,50]),embi=o.embi??R(200,800,25),tp=o.tp??R(-50,150,25),c=(embi+tp)/1e4,v=X*c;
  return[{q:`Un banco central acumula reservas por ${usd(X,0)} mil millones financiados, en el margen, con deuda soberana. El EMBI es ${embi} pb y la prima por plazo de los Treasuries (5 años − Fed Funds) es ${tp} pb. Aproximá el costo anual de carry.`,
    ...mc(v,[X*embi/1e4,X*tp/1e4,X*(embi-tp)/1e4,X*c*12],x=>usd(x,2)+" mil M"),num:{v,tol:Math.max(.01,v*.01),unit:"US$ mil M"},
    exp:`Carry ≈ reservas × (EMBI + prima por plazo) = ${nf(X,0)} × (${embi} + ${tp}) pb = ${nf(X,0)} × ${pc(c,2)} = <b>${usd(v,2)} mil millones por año</b>.<br>Es la aproximación de Levy Yeyati y Gómez (2022): el país se endeuda a tasa soberana y coloca las reservas a la tasa corta de EE. UU. En su muestra, el carry promedio fue −0,59% anual del stock intervenido.`}]});
H.carry=(o={})=>{const X=o.X??P([20,30,40]),embi=o.embi??R(200,700,25),tp=o.tp??R(0,150,25),val=o.val??R(-.01,.02,.0025),c=(embi+tp)/1e4,v=X*(val-c);
  return[{q:`Un banco central que "se apoya contra el viento" compró ${usd(X,0)} mil millones. En el año, la ganancia de valuación (por la depreciación del peso posterior a la compra) fue ${pc(val,2)} del stock. EMBI ${embi} pb, prima por plazo ${tp} pb. ¿Resultado neto anual de la intervención? (positivo = ganancia)`,
    ...mc(v,[X*val,-X*c,X*(val+c),X*(c-val)],x=>usd(x,2)+" mil M"),num:{v,tol:Math.max(.01,Math.abs(v)*.01),unit:"US$ mil M"},
    exp:`Neto = valuación − carry = ${nf(X,0)} × (${pc(val,2)} − ${pc(c,2)}) = <b>${usd(v,2)} mil millones</b>.<br>En Levy Yeyati y Gómez (2022) el promedio fue +0,35% de valuación − 0,59% de carry = <b>−0,24%</b>: comprar barato y vender caro no alcanza para pagar el costo de financiar las reservas. Igual puede valer como seguro (autoseguro, −0,38%).`}]};

/* ───────── Módulo 3 · Dolarización ───────── */
def("mvp",3,"Dolarización financiera","Cartera de mínima varianza",(o={})=>{
  const w=o.w??P([0,1]);
  if(w===0){const sp=o.sp??R(.02,.1,.005),se=o.se??R(.08,.25,.01);let rho=o.rho??R(.3,.95,.05),v=rho*sp/se;
    return[{q:`En una economía, el desvío estándar de la inflación es ${pc(sp,1)}, el de la variación del tipo de cambio nominal ${pc(se,0)} y la correlación entre ambas ${nf(rho,2)}. Según Ize y Levy Yeyati, ¿qué proporción en dólares tiene la cartera de mínima varianza de un ahorrista local?`,
      ...mc(v,[rho,sp/se,rho*se/sp>1?null:rho*se/sp,rho*sp*sp/(se*se)],x=>pc(x,1)),num:pnum(v,.1),
      exp:`Con s ≈ e − π, la MVP es el beta de la inflación sobre la devaluación: Cov(π,e)/Var(e) = ρ·σ<sub>π</sub>/σ<sub>e</sub> = ${nf(rho,2)} × ${pc(sp,1)}/${pc(se,0)} = <b>${pc(v,1)}</b>.<br>Es el <b>pass-through</b>. Cuanto más se traslada el dólar a precios, más estable es el valor real del depósito en dólares y más conviene dolarizarse.`}]}
  let sp,ss,rho,v;do{sp=o.sp??R(.02,.12,.005);ss=o.ss??R(.05,.2,.01);rho=o.rho??R(-.6,.4,.05);v=(sp*sp+rho*sp*ss)/(sp*sp+ss*ss+2*rho*sp*ss)}while(!(v>.05&&v<.95)&&o.sp==null);
  const vb=sp*sp/(sp*sp+ss*ss);
  return[{q:`Volatilidad de la inflación ${pc(sp,1)}, volatilidad del tipo de cambio real ${pc(ss,0)} y correlación entre inflación y depreciación real ${nf(rho,2)}. ¿Qué proporción de la cartera de mínima varianza va a dólares?`,
    ...mc(v,[vb,sp/(sp+ss),(sp*sp)/(sp*sp+ss*ss+2*sp*ss),1-v],x=>pc(x,1)),num:pnum(v,.1),
    exp:`MVP = [Var(π) + Cov(π,s)] / [Var(π) + Var(s) + 2Cov(π,s)].<br>Var(π) = ${nf(sp*sp*1e4,2)}, Var(s) = ${nf(ss*ss*1e4,2)}, Cov = ${nf(rho,2)} × ${nf(sp*100,1)} × ${nf(ss*100,0)} = ${nf(rho*sp*ss*1e4,2)} (en %²).<br>MVP = ${nf((sp*sp+rho*sp*ss)*1e4,2)}/${nf((sp*sp+ss*ss+2*rho*sp*ss)*1e4,2)} = <b>${pc(v,1)}</b>.<br>Más volatilidad de la inflación ⇒ más dólares; más volatilidad del tipo de cambio real ⇒ menos. Por eso flotar con metas de inflación desdolariza.`}]});
H.mvp=(o={})=>{const sp0=o.sp0??R(.06,.15,.01),sp1=o.sp1??+(sp0*R(.3,.6,.05)).toFixed(4),ss0=o.ss0??R(.05,.1,.01),ss1=o.ss1??+(ss0*R(1.5,2.5,.1)).toFixed(4),f=(a,b)=>a*a/(a*a+b*b),v0=f(sp0,ss0),v1=f(sp1,ss1),d=v1-v0;
  return[{q:`Un país pasa de tipo de cambio administrado a flotación con metas de inflación: la volatilidad de la inflación baja de ${pc(sp0,1)} a ${pc(sp1,1)} y la del tipo de cambio real sube de ${pc(ss0,1)} a ${pc(ss1,1)}. Suponé correlación nula entre inflación y tipo de cambio real. ¿Cuántos puntos cambia la proporción en dólares de la cartera de mínima varianza?`,
    ...mc(d,[v1,-v0,f(sp1,ss0)-v0,f(sp0,ss1)-v0],x=>(x>0?"+":"")+nf(x*100,1)+" pp"),num:{v:d*100,tol:.15,unit:"pp"},
    exp:`Con Cov = 0, MVP = Var(π)/[Var(π) + Var(s)].<br>Antes: ${nf(sp0*sp0*1e4,2)}/(${nf(sp0*sp0*1e4,2)} + ${nf(ss0*ss0*1e4,2)}) = ${pc(v0,1)}. Después: ${nf(sp1*sp1*1e4,2)}/(${nf(sp1*sp1*1e4,2)} + ${nf(ss1*ss1*1e4,2)}) = ${pc(v1,1)}.<br>Cambio: <b>${nf(d*100,1)} pp</b>. Los dos movimientos juegan a favor del peso: es el argumento de Ize y Levy Yeyati para flotación + metas como herramienta de desdolarización (lo contrario de lo que hizo Bolivia, que estabilizó el tipo de cambio real).`}]};

def("balance",3,"Efecto balance","Patrimonio tras una devaluación",(o={})=>{
  const A=o.A??P([100,200,500]),dsh=o.dsh??P([.3,.4,.5,.6]),D=A*dsh,x=o.x??P([.5,.8,1,1.5,2]),E1=A-D*(1+x),E0=A-D;
  return[{q:`Una empresa de servicios (ingresos en pesos) tiene activos por $${nf(A,0)} y deuda en dólares equivalente a $${nf(D,0)}; el resto es patrimonio. El dólar sube ${pc(x,0)}. ¿Cuál es su patrimonio neto después de la devaluación, en pesos?`,
    ...mc(E1,[E0,A*(1+x)-D*(1+x),A-D*x,E0*(1+x)],x=>mon(x,0)),num:{v:E1,tol:.6,unit:"$"},
    exp:`La deuda pasa a $${nf(D,0)} × (1 + ${pc(x,0)}) = $${nf(D*(1+x),0)}; los activos no cambian (son no transables).<br>PN = ${nf(A,0)} − ${nf(D*(1+x),0)} = <b>${mon(E1,0)}</b> (antes ${mon(E0,0)}).${E1<0?" Queda con patrimonio negativo: quebrada.":""}<br>Es el dual de la deflación de deuda de Fisher: sube el valor real de la deuda sin que suban los activos. Por eso en economías dolarizadas la devaluación es <b>contractiva</b>.`}]});
H.balance=(o={})=>{const A=o.A??P([200,500]),dsh=o.dsh??P([.4,.5,.6]),D=A*dsh,x=o.x??P([.5,1,1.5]),tau=o.tau??P([.2,.3,.5]),E0=A-D,E1=A*(1+tau*x)-D*(1+x),ch=E1/E0-1;
  return[{q:`Activos $${nf(A,0)}, de los cuales ${pc(tau,0)} son transables (su valor en pesos sigue al dólar); deuda en dólares equivalente a $${nf(D,0)}. El dólar sube ${pc(x,0)}. ¿Cuánto varía el patrimonio neto, en %?`,
    ...mc(ch,[(A-D*(1+x))/E0-1,(A*(1+x)-D*(1+x))/E0-1,(A*(1+tau)-D*(1+x))/E0-1,-x],x=>pc(x,1)),num:pnum(ch,.1),
    exp:`Activos: ${nf(A*(1-tau),0)} no transables + ${nf(A*tau,0)} × ${nf(1+x,2)} = ${nf(A*(1+tau*x),1)}. Deuda: ${nf(D,0)} × ${nf(1+x,2)} = ${nf(D*(1+x),1)}.<br>PN: ${nf(E0,0)} → ${nf(E1,1)} ⇒ <b>${pc(ch,1)}</b>.<br>El detalle es el calce parcial: la parte transable del activo compensa. Por eso el descalce en la convertibilidad era mayor (y más letal) en los sectores no transables.`}]};

/* ───────── Módulo 4 · Bancos, transmisión y emergentes ───────── */
def("sw",4,"Racionamiento de crédito","Umbral de Stiglitz-Weiss",(o={})=>{
  let y,C,pb,Rr,th;do{y=o.y??R(20,40,1);C=o.C??R(0,10,1);pb=o.pb??R(2,8,1);Rr=o.R??R(y-pb+1,y+15,1);th=(pb+Rr-y)/(Rr-C)}while(!(th>.05&&th<.9)&&o.y==null);
  const dR=o.dR??P([2,3,5]),th2=(pb+Rr+dR-y)/(Rr+dR-C);
  return[{q:`En Stiglitz-Weiss, todos los proyectos tienen retorno esperado y = ${y}, el colateral es C = ${C}, el ingreso de reserva del deudor π̄ = ${pb} y el banco cobra R = ${Rr}. Solo piden prestado los deudores con riesgo θ ≥ θ* = (π̄ + R − y)/(R − C). Si el banco sube R en ${dR}, ¿cuál es el nuevo θ*?`,
    ...mc(th2,[th,(pb+Rr+dR-y)/(Rr-C),(Rr+dR-y)/(Rr+dR-C),(pb+Rr-y)/(Rr+dR-C)],x=>nf(x,3)),num:{v:th2,tol:.002,unit:""},
    exp:`Antes: θ* = (${pb} + ${Rr} − ${y})/(${Rr} − ${C}) = ${nf(th,3)}. Con R = ${Rr+dR}: θ* = (${pb} + ${Rr+dR} − ${y})/(${Rr+dR} − ${C}) = <b>${nf(th2,3)}</b>.<br>Sube el umbral: los deudores menos riesgosos (θ entre ${nf(th,3)} y ${nf(th2,3)}) dejan de pedir. Es <b>selección adversa</b>: subir la tasa empeora la cartera, así que el banco puede preferir racionar crédito antes que subirla.`}]});
H.sw=(o={})=>{let y,C,pb,Rr,th;do{y=o.y??R(20,40,1);C=o.C??R(2,10,1);pb=o.pb??R(2,8,1);Rr=o.R??R(y-pb+1,y+15,1);th=(pb+Rr-y)/(Rr-C)}while(!(th>.05&&th<.9)&&o.y==null);
  const dC=o.dC??P([2,3,4]),th2=(pb+Rr-y)/(Rr-C-dC);
  return[{q:`Stiglitz-Weiss: y = ${y}, π̄ = ${pb}, R = ${Rr}, colateral C = ${C}. El banco exige ${dC} más de colateral sin cambiar la tasa. ¿Nuevo umbral de riesgo θ* = (π̄ + R − y)/(R − C)?`,
    ...mc(th2,[th,(pb+Rr-y)/(Rr-C+dC),(pb+Rr-y-dC)/(Rr-C),(Rr-y)/(Rr-C-dC)],x=>nf(x,3)),num:{v:th2,tol:.002,unit:""},
    exp:`Con C = ${C+dC}: θ* = (${pb} + ${Rr} − ${y})/(${Rr} − ${C+dC}) = <b>${nf(th2,3)}</b> (antes ${nf(th,3)}).<br>El detalle: el colateral entra restando en el denominador. Más colateral también sube θ* en este contrato único; por eso el banco usa un <b>menú</b> (alta tasa sin colateral / baja tasa con colateral) para que los deudores se autoseleccionen: el riesgoso elige no dejar colateral, el seguro sí.`}]};

def("pd",4,"Integración financiera","Diversificación de cartera (PD)",(o={})=>{
  const fea=o.fea??R(20,120,5),mk=o.mk??R(80,400,10),fel=o.fel??R(10,Math.min(150,mk*.6),5),v=fea/(fea+mk-fel);
  return[{q:`Un país tiene activos externos de renta variable (FEA) por US$ ${fea} mil M, capitalización bursátil local de US$ ${mk} mil M, de los cuales US$ ${fel} mil M están en manos de no residentes (FEL). ¿Qué indicador de diversificación PD = FEA/(FEA + capitalización − FEL) obtenés?`,
    ...mc(v,[fea/mk,fea/(fea+mk),fel/mk,(fea-fel)/mk],x=>pc(x,1)),num:pnum(v,.1),
    exp:`El denominador es la riqueza en acciones de los residentes: lo que tienen afuera (${fea}) + lo local que no está en manos de extranjeros (${mk} − ${fel}).<br>PD = ${fea}/(${fea} + ${mk} − ${fel}) = <b>${pc(v,1)}</b>.<br>Si los residentes invirtieran según el peso de su mercado en el mundo, PD sería cercano a 1: valores bajos son el <b>home bias</b>.`}]});

/* ───────── Módulo 5 · Deuda, default y corridas ───────── */
def("dd",5,"Corridas bancarias","Pagos en Diamond-Dybvig",(o={})=>{
  const L=o.L??R(.5,.9,.05),Rr=o.R??R(1.1,1.6,.05),C1=.5,w=o.w??P([0,1,2]);
  const cases=[["el otro depositante corre y vos no",L-C1,[C1,L/2,Rr/2]],["los dos corren",L/2,[C1,L,Rr/2]],["ninguno corre",Rr/2,[Rr,L/2,C1]]][w];
  return[{q:`Diamond-Dybvig con dos depositantes que pusieron ½ cada uno. El proyecto vale L = ${nf(L,2)} si se liquida en t = 1 y R = ${nf(Rr,2)} en t = 2. El depósito paga C<sub>1</sub> = ½ al que retira en t = 1 (si alcanza). ¿Cuánto cobrás si ${cases[0]}?`,
    ...mc(cases[1],cases[2],x=>nf(x,3)),num:{v:cases[1],tol:.002,unit:""},
    exp:`Matriz (vos, el otro): ninguno corre → R/2 = ${nf(Rr/2,3)} cada uno; los dos corren → se liquida y se reparte L/2 = ${nf(L/2,3)}; uno corre → el que corre cobra C<sub>1</sub> = 0,5 y el que se queda, L − C<sub>1</sub> = ${nf(L-C1,3)}.<br>Respuesta: <b>${nf(cases[1],3)}</b>.<br>Dos equilibrios de Nash: si el otro no corre, conviene quedarse (${nf(Rr/2,3)} &gt; 0,5); si el otro corre, conviene correr (${nf(L/2,3)} &gt; ${nf(L-C1,3)}). La corrida es una profecía autocumplida, aun con un banco solvente.`,
    nota:"En la slide de clase la matriz tiene las etiquetas cruzadas (aparece R/2 en «corre-corre»). Según el texto de los handouts, si los dos retiran se reparte L; si nadie retira, R."}]});
H.dd=(o={})=>{const L=o.L??R(.5,.9,.05),Rr=o.R??R(1.1,1.6,.05),v=L/2;
  return[{q:`Diamond-Dybvig: L = ${nf(L,2)}, R = ${nf(Rr,2)}, C<sub>1</sub> = ½. Un seguro de depósitos le garantiza al depositante que <b>no</b> retira un piso g si el otro corre. ¿Cuál es el piso mínimo que elimina el equilibrio de corrida (no correr pasa a ser mejor respuesta aunque el otro corra)?`,
    ...mc(v,[L-.5,.5,Rr/2,L],x=>nf(x,3)),num:{v,tol:.002,unit:""},
    exp:`Si el otro corre, correr te da L/2 = ${nf(L/2,3)}; quedarte te da L − ½ = ${nf(L-.5,3)} sin seguro. Con el piso g, quedarte paga g: no correr es mejor respuesta si g ≥ <b>${nf(v,3)}</b>.<br>Y si nadie corre, R/2 = ${nf(Rr/2,3)} &gt; ½: no correr queda como estrategia dominante, la corrida desaparece y el seguro no se usa. Con depósitos dolarizados, ese piso exige dólares que el banco central no emite: se pierde el prestamista de última instancia.`}]};

/* ───────── Módulo 6 · Gestión de deuda ───────── */
def("debt",6,"Dinámica de la deuda","Superávit primario que estabiliza",(o={})=>{
  const b=o.b??P([.4,.6,.8,.9,1.2]),r=o.r??R(.01,.08,.005),g=o.g??R(-.01,.05,.005),w=o.w??P([0,1]),s=(r-g)/(1+g)*b;
  if(w===0)return[{q:`Deuda pública ${pc(b,0)} del PIB, tasa de interés real ${pc(r,1)} y crecimiento real ${pc(g,1)}. ¿Qué resultado primario (en % del PIB, positivo = superávit) estabiliza el cociente deuda/PIB?`,
    ...mc(s,[(r-g)*b,r*b,(r-g)/(1+r)*b,-s],x=>pc(x,2)),num:Object.assign(pnum(s,.02),{alt:[(r-g)*b*100]}),
    exp:`Δb = d + [(r − g)/(1 + g)]·b, con d = déficit primario. Para Δb = 0: superávit = (${pc(r,1)} − ${pc(g,1)})/(1 + ${pc(g,1)}) × ${pc(b,0)} = <b>${pc(s,2)} del PIB</b>.<br>${r>g?"Con r &gt; g la deuda crece sola: hace falta superávit.":r<g?"Con g &gt; r la deuda se licúa sola: se puede tener déficit primario y aun así estabilizar.":"Con r = g alcanza con equilibrio primario."} Ojo: Eichengreen y Panizza encuentran solo 3 casos de superávits de 5% del PIB sostenidos 10 años.`}];
  const d=o.d??R(-.02,.04,.005),db=d+(r-g)/(1+g)*b;
  return[{q:`Deuda ${pc(b,0)} del PIB, tasa real ${pc(r,1)}, crecimiento real ${pc(g,1)} y un <b>déficit</b> primario de ${pc(d,1)} del PIB${d<0?" (es decir, superávit)":""}. ¿Cuántos puntos del PIB cambia la deuda en el año?`,
    ...mc(db,[d+(r-g)*b,d,(r-g)/(1+g)*b,d-(r-g)/(1+g)*b],x=>(x>0?"+":"")+nf(x*100,2)+" pp"),num:{v:db*100,tol:.02,unit:"pp",alt:[(d+(r-g)*b)*100]},
    exp:`Δb = d + (r − g)/(1 + g)·b = ${pc(d,1)} + (${pc(r,1)} − ${pc(g,1)})/${nf(1+g,3)} × ${pc(b,0)} = <b>${nf(db*100,2)} pp del PIB</b>.<br>Descomposición: ${nf(d*100,2)} pp por el resultado primario (flujo) y ${nf((r-g)/(1+g)*b*100,2)} pp por el efecto "bola de nieve" del stock.`}]});
H.debt=(o={})=>{const b=o.b??P([.5,.6,.8]),a=o.a??P([.5,.7,.8]),z=o.z??P([.2,.3,.5]),r=o.r??R(.02,.07,.005),g=o.g??R(-.01,.03,.005),b1=b*(1-a)+b*a*(1+z),s=(r-g)/(1+g)*b1,s0=(r-g)/(1+g)*b;
  return[{q:`Deuda ${pc(b,0)} del PIB, ${pc(a,0)} en moneda extranjera. Una depreciación <b>real</b> de ${pc(z,0)} revalúa la deuda en dólares de golpe. Después, tasa real ${pc(r,1)} y crecimiento ${pc(g,1)}. ¿Qué superávit primario estabiliza ahora la deuda/PIB?`,
    ...mc(s,[s0,(r-g)/(1+g)*b*(1+z),(r-g)*b1,(r-g)/(1+g)*b*a*(1+z)],x=>pc(x,2)),num:pnum(s,.02),
    exp:`Primero el efecto balance del Estado: b' = ${pc(b,0)} × [(1 − ${pc(a,0)}) + ${pc(a,0)} × ${nf(1+z,2)}] = ${pc(b1,1)} del PIB.<br>Superávit = (${pc(r,1)} − ${pc(g,1)})/(1 + ${pc(g,1)}) × ${pc(b1,1)} = <b>${pc(s,2)}</b> (sin el shock: ${pc(s0,2)}).<br>Es la versión fiscal del efecto balance: con deuda dolarizada, la devaluación real que necesita el sector externo empeora la solvencia.`}]};

/* ───────── Módulo 8 · Monedas digitales ───────── */
def("stable",8,"Stablecoins","Respaldo y multiplicación",(o={})=>{
  const X=o.X??P([100,200,500]),e=o.e??P([.1,.2,.25,.5]),T=X/e;
  return[{q:`Una stablecoin custodial emite ${nf(X,0)} millones contra ${nf(X,0)} millones de reservas líquidas. Si los tokens depositados se pudieran prestar y re-depositar, con una reserva del ${pc(e,0)} sobre cada depósito, ¿a cuánto podría llegar el stock total de tokens en circulación?`,
    ...mc(T,[X,X*(1+e),X/(1-e),X*e],x=>nf(x,0)+" M"),num:{v:T,tol:.6,unit:"M"},
    exp:`Multiplicador = 1/encaje = 1/${pc(e,0)} = ${nf(1/e,1)}. Stock = ${nf(X,0)} × ${nf(1/e,1)} = <b>${nf(T,0)} millones</b>, con las mismas ${nf(X,0)} de reservas.<br>Cobertura = ${pc(e,0)}: una corrida de más de ese porcentaje no se puede pagar a la par. Por eso la segunda condición para que una stablecoin sea "estable" es que sus depósitos <b>no se presten</b>; si no, es una caja de conversión con cuasidineros, como los argendólares de 2001.`}]});

/* ───────── Parte B · ejercicios de desarrollo numérico ───────── */
function exB1(o={}){
  const A=o.A??P([100,200]),D=A*(o.dsh??P([.4,.5])),x=o.x??P([.5,1,1.5]),sp=o.sp??R(.03,.08,.005),se=o.se??R(.1,.2,.01),rho=o.rho??R(.5,.9,.05),beta=rho*sp/se,
    p=o.p??P([.8,.85,.9]),d2=o.d2??P([.5,1]),is=o.is??R(.03,.05,.005),ed=(1-p)*d2,ip=(1+is)*(1+ed)-1,E1=A-D*(1+x);
  return{t:"Ejercicio · Dolarización, efecto balance y peso problem",mod:3,topic:"Efecto balance",
    intro:`Una economía con tipo de cambio fijo hace años. Desvío de la inflación ${pc(sp,1)}, de la devaluación nominal ${pc(se,0)}, correlación ${nf(rho,2)}. Tasa en dólares ${pc(is,1)}; el mercado asigna ${pc(1-p,0)} de probabilidad a una devaluación de ${pc(d2,0)} en el año (y ${pc(p,0)} a ninguna). Una empresa no transable tiene activos $${nf(A,0)} y deuda en dólares equivalente a $${nf(D,0)}.`,
    parts:[
     {q:"a) Proporción en dólares de la cartera de mínima varianza (%)",type:"num",v:beta*100,tol:.1,unit:"%",exp:`ρσ<sub>π</sub>/σ<sub>e</sub> = ${nf(rho,2)} × ${pc(sp,1)}/${pc(se,0)} = <b>${pc(beta,1)}</b>: es el pass-through.`},
     {q:"b) Tasa en pesos consistente con paridad descubierta (%)",type:"num",v:ip*100,alt:[(is+ed)*100],tol:.06,unit:"%",exp:`E[dev] = ${pc(1-p,0)} × ${pc(d2,0)} = ${pc(ed,1)}; i = (1 + ${pc(is,1)})(1 + ${pc(ed,1)}) − 1 = <b>${pc(ip,1)}</b> (aprox. ${pc(is+ed,1)}).`},
     {q:"c) ¿Cómo se llama el diferencial de tasas que persiste aunque el tipo de cambio no se mueva?",type:"mc",...mc("Peso problem",["Prima por plazo","Brecha de producto","Señoreaje"],x=>x),exp:"Es el <b>peso problem</b>: el mercado descuenta un evento improbable pero grande (el término nació con el peso mexicano)."},
     {q:`d) Si la devaluación ocurre, patrimonio neto de la empresa en pesos ($)`,type:"num",v:E1,tol:.6,unit:"$",exp:`${nf(A,0)} − ${nf(D,0)} × ${nf(1+x,2)} = <b>${mon(E1,0)}</b>. Activos no transables, deuda indexada al dólar: efecto balance.`},
     {q:"e) ¿Qué combinación de régimen reduce el incentivo a dolarizarse según el modelo de cartera?",type:"mc",...mc("Flotación con metas de inflación: baja la volatilidad de la inflación y sube la del tipo de cambio real",["Fijar el tipo de cambio real devaluando al ritmo de la inflación","Prohibir los depósitos en dólares","Subir los encajes en pesos"],x=>x),exp:"Menos Var(π) y más Var(s) bajan la MVP. Fijar el tipo de cambio real (Bolivia) hace lo contrario: vuelve al dólar el activo más seguro."}]}}
function exB2(o={}){
  const b=o.b??P([.6,.8,.9]),r=o.r??R(.03,.07,.005),g=o.g??R(0,.03,.005),d=o.d??R(.01,.03,.005),a=o.a??P([.6,.7]),z=o.z??P([.3,.5]),
    s=(r-g)/(1+g)*b,db=d+(r-g)/(1+g)*b,b1=b+db,b2=b1*(1-a)+b1*a*(1+z),s2=(r-g)/(1+g)*b2;
  return{t:"Ejercicio · Sostenibilidad de la deuda pública",mod:6,topic:"Dinámica de la deuda",
    intro:`Deuda ${pc(b,0)} del PIB, ${pc(a,0)} en dólares. Tasa real ${pc(r,1)}, crecimiento real ${pc(g,1)}, déficit primario ${pc(d,1)} del PIB. Usá Δb = d + (r − g)/(1 + g)·b.`,
    parts:[
     {q:"a) Superávit primario que estabiliza la deuda/PIB (% del PIB)",type:"num",v:s*100,alt:[(r-g)*b*100],tol:.02,unit:"%",exp:`(${pc(r,1)} − ${pc(g,1)})/${nf(1+g,3)} × ${pc(b,0)} = <b>${pc(s,2)}</b>.`},
     {q:"b) Con el déficit actual, deuda/PIB al final del año (%)",type:"num",v:b1*100,alt:[(b+d+(r-g)*b)*100],tol:.03,unit:"%",exp:`Δb = ${pc(d,1)} + ${pc((r-g)/(1+g)*b,2)} = ${pc(db,2)} ⇒ b = <b>${pc(b1,2)}</b>.`},
     {q:`c) Sobre esa deuda, una depreciación real de ${pc(z,0)}: nueva deuda/PIB (%)`,type:"num",v:b2*100,tol:.05,unit:"%",exp:`${pc(b1,2)} × [${pc(1-a,0)} + ${pc(a,0)} × ${nf(1+z,2)}] = <b>${pc(b2,2)}</b>.`},
     {q:"d) Nuevo superávit primario que estabiliza (% del PIB)",type:"num",v:s2*100,tol:.03,unit:"%",exp:`(${pc(r,1)} − ${pc(g,1)})/${nf(1+g,3)} × ${pc(b2,2)} = <b>${pc(s2,2)}</b>.`},
     {q:"e) ¿Qué dice la evidencia sobre estabilizar solo con superávit primario?",type:"mc",...mc("Superávits altos y sostenidos son rarísimos (Eichengreen y Panizza: 3 casos de 5% del PIB por 10 años); hace falta crecimiento o menor tasa",["Es la vía habitual: la mayoría de los países sostiene superávits de 5% por una década","Es irrelevante: la deuda/PIB depende solo de la tasa","Solo funciona con tipo de cambio fijo"],x=>x),exp:"La otra palanca es g &gt; r (crecer más rápido que la tasa real), o bajar r. Por eso los ajustes puramente fiscales con recesión suelen fracasar: bajan g."}]}}
const PB=[exB1,exB2];
return{G,mc,nf,pc,mon,usd,P,R,sh,PB,
  list:()=>Object.values(G),hasHard:id=>!!H[id],
  make:(id,o)=>{o=o||{};const hd=o.lv===2&&H[id];return(hd?H[id](o):G[id].make(o)).map(x=>Object.assign({gen:id,mod:G[id].mod,topic:G[id].topic,hard:!!hd},x))}};
})();
if(typeof module!=="undefined")module.exports=TFI_G;
