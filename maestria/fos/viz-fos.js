/* <vzl> ===== Gráficos por lección de FOS (LVIZ[id](host)). Fuente: maestria/fos/viz-fos.js ===== */
const LVIZ=(function(){const F=VZ.fmt,pc=(x,d)=>F(x*100,d===undefined?1:d)+"%",ex=Math.exp,mo=v=>v+" meses";
const W=(h,o)=>VZ.widget(h,o);
const L={};
L.L1=h=>W(h,{title:"El forward es el spot capitalizado por el costo neto de mantenerlo",cap:"Mové la tasa, el ingreso del activo y el almacenamiento. Si el exponente (r + c − q) es negativo, el forward queda debajo del spot.",
 controls:[{id:"r",label:"Tasa libre de riesgo r",min:0,max:0.15,step:0.005,value:0.06,fmt:pc},{id:"q",label:"Ingreso del activo q (dividendo, tasa extranjera)",min:0,max:0.15,step:0.005,value:0.02,fmt:pc},{id:"c",label:"Almacenamiento c",min:0,max:0.05,step:0.005,value:0,fmt:pc}],
 draw:(v,{chart,read})=>{const S=100,k=v.r+v.c-v.q;VZ.line(chart,{x:[0,2],xLabel:"T (años)",yLabel:"Precio",dx:1,dy:0,zero:false,series:[{name:"Forward F₀ = S₀·e^((r + c − q)T)",f:T=>S*ex(k*T),slot:1,w:2.5},{name:"Spot S₀ = 100",f:()=>S,slot:2,dash:"5 4"}],marker:1});
  read.textContent=`Exponente r + c − q = ${pc(k)} → F₀ a 1 año = 100·e^(${F(k,3)}) = ${F(S*ex(k),2)}. ${k>0?"F > S: mantener el activo cuesta (contango).":k<0?"F < S: el activo rinde más de lo que cuesta mantenerlo.":"F = S."}`}});
L.L2=h=>W(h,{title:"Comprado y vendido son espejos: lo que gana uno lo pierde el otro",cap:"El contrato se pactó a K = 100. Mové el spot de hoy y el plazo que falta. El valor cero no está en S = K sino en S = K·e^(−r(T−t)).",
 controls:[{id:"S",label:"Spot hoy S",min:70,max:130,step:1,value:104,fmt:x=>F(x,0)},{id:"tau",label:"Plazo que falta T − t",min:0,max:12,step:1,value:6,fmt:mo},{id:"r",label:"Tasa r",min:0,max:0.15,step:0.005,value:0.05,fmt:pc}],
 draw:(v,{chart,read})=>{const K=100,pv=K*ex(-v.r*v.tau/12);VZ.line(chart,{x:[70,130],xLabel:"S hoy",yLabel:"Valor del contrato",dx:0,dy:0,
  series:[{name:"V comprado = S − K·e^(−r(T−t))",f:S=>S-pv,slot:1,w:2.5},{name:"V vendido = K·e^(−r(T−t)) − S",f:S=>pv-S,slot:2,w:2.5}],vlines:[{x:pv,label:"V = 0"}],marker:v.S});
  read.textContent=`K·e^(−r(T−t)) = 100·e^(−${F(v.r,3)}×${F(v.tau/12,2)}) = ${F(pv,2)}. Comprado: ${F(v.S,0)} − ${F(pv,2)} = ${F(v.S-pv,2)}. Vendido: ${F(pv,2)} − ${F(v.S,0)} = ${F(pv-v.S,2)}. En el vendido, K va primero y S resta.`}});
L.L3=h=>W(h,{title:"La cuenta de margen día por día",cap:"Futuro de 1.000 unidades pactado a 50. Cuando el saldo cae debajo del margen de mantenimiento, hay margin call y se repone hasta el margen inicial.",
 controls:[{id:"pos",label:"Posición",options:[["l","Comprado"],["s","Vendido"]],value:"l"},{id:"mi",label:"Margen inicial",min:2000,max:6000,step:250,value:4000,fmt:x=>F(x,0)},{id:"mm",label:"Margen de mantenimiento (% del inicial)",min:0.5,max:0.9,step:0.05,value:0.75,fmt:x=>F(x*100,0)+"%"}],
 draw:(v,{chart,read})=>{const P=[50,49.6,49.1,48.3,48.8,47.9,47.2,48,48.6,47.5,48.4],sg=v.pos==="l"?1:-1,mm=v.mi*v.mm,bal=[v.mi],calls=[];
  for(let d=1;d<P.length;d++){let b=bal[d-1]+sg*(P[d]-P[d-1])*1000;if(b<mm){calls.push({d,dep:v.mi-b});b=v.mi}bal.push(b)}
  const at=x=>bal[Math.min(bal.length-1,Math.max(0,Math.floor(x+1e-9)))];
  VZ.line(chart,{x:[0,10],xLabel:"día",yLabel:"Saldo de la cuenta",dx:0,dy:0,zero:false,y:[Math.min(...bal,mm)*0.85,Math.max(...bal,v.mi)*1.08],
   series:[{name:"Saldo",f:at,slot:1,w:2.5},{name:"Margen inicial",f:()=>v.mi,slot:2,dash:"5 4"},{name:"Mantenimiento",f:()=>mm,slot:3,dash:"2 3"}],
   dots:calls.map(c=>({x:c.d,y:v.mi,slot:1,label:"+"+F(c.dep,0)}))});
  read.textContent=calls.length?`${calls.length} margin call${calls.length>1?"s":""}: `+calls.map(c=>`día ${c.d}, depositás ${F(c.dep,0)} para volver a ${F(v.mi,0)}`).join("; ")+`. Colchón por unidad: (MI − MM)/1.000 = ${F((v.mi-mm)/1000,2)}.`:`Sin margin calls: ${v.pos==="l"?"el comprado":"el vendido"} ${v.pos==="l"?"pierde cuando el precio baja":"gana cuando el precio baja"}. Colchón por unidad: ${F((v.mi-mm)/1000,2)}.`}});
L.L4=h=>W(h,{title:"Contango o backwardation: lo decide el convenience yield",cap:"Spot 100, r = 5%, almacenamiento c = 2%. Subí el convenience yield y: cuando supera r + c, la curva de futuros queda debajo del spot.",
 controls:[{id:"y",label:"Convenience yield y",min:0,max:0.15,step:0.005,value:0.02,fmt:pc}],
 draw:(v,{chart,read})=>{const k=0.05+0.02-v.y;VZ.line(chart,{x:[0,2],xLabel:"T (años)",yLabel:"Precio",dx:1,dy:0,zero:false,series:[{name:"F(T) = S·e^((r + c − y)T)",f:T=>100*ex(k*T),slot:1,w:2.5},{name:"Spot = 100",f:()=>100,slot:2,dash:"5 4"}],marker:1});
  read.textContent=`r + c − y = ${pc(k)} → ${k>0?"contango: F > S, la curva sube.":k<0?"backwardation: F < S, la curva baja.":"curva plana."} F a 1 año = ${F(100*ex(k),2)}.`}});
L.L6=h=>W(h,{title:"FRA: el comprado (tomador a tasa fija) gana si la tasa sube",cap:"Nocional 1.000.000, período de 3 meses (τ = 0,25). El resultado en T₂ es L·τ·(r − K); en T₁ se descuenta con 1 + r·τ.",
 controls:[{id:"K",label:"Tasa pactada K",min:0.01,max:0.09,step:0.0025,value:0.05,fmt:pc},{id:"r",label:"Tasa que resultó r",min:0,max:0.1,step:0.0025,value:0.06,fmt:pc}],
 draw:(v,{chart,read})=>{const L=1e6,t=0.25,po=r=>L*t*(r-v.K);VZ.line(chart,{x:[0,0.1],xLabel:"tasa que resulta",yLabel:"Resultado en T₂",dx:2,dy:0,xticks:[0,0.02,0.04,0.06,0.08,0.1],
  series:[{name:"FRA comprado",f:po,slot:1,w:2.5},{name:"FRA vendido",f:r=>-po(r),slot:2,w:2.5}],vlines:[{x:v.K,label:"K"}],marker:v.r});
  read.textContent=`Comprado: 1.000.000 × 0,25 × (${pc(v.r,2)} − ${pc(v.K,2)}) = ${F(po(v.r),0)} en T₂; en T₁ vale ${F(po(v.r)/(1+v.r*t),0)}. El vendido gana lo mismo con signo contrario.`}});
L.L7=h=>W(h,{title:"Cobertura por duration: el futuro vendido compensa al bono",cap:"Cartera de bonos de 10.000.000. Cada contrato de futuro de tasa mueve 25 USD por punto básico. Mové la duration y mirá el total.",
 controls:[{id:"D",label:"Duration del bono (años)",min:1,max:10,step:0.5,value:4,fmt:x=>F(x,1)}],
 draw:(v,{chart,read})=>{const P=1e7,dv01=v.D*P*0.0001,n=Math.round(dv01/25);VZ.line(chart,{x:[-100,100],xLabel:"cambio de tasa (pb)",yLabel:"Resultado (USD)",dx:0,dy:0,
  series:[{name:"Bono",f:b=>-dv01*b,slot:1,w:2.5},{name:`${n} futuros vendidos`,f:b=>n*25*b,slot:2,w:2.5},{name:"Total cubierto",f:b=>n*25*b-dv01*b,slot:3,w:2.5}]});
  read.textContent=`DV01 = D·P·0,0001 = ${F(v.D,1)} × 10.000.000 × 0,0001 = ${F(dv01,0)} por pb. Contratos a vender = DV01 / 25 = ${F(dv01/25,1)} ≈ ${n}. Si la tasa sube, el bono pierde y el futuro vendido gana (precio = 100 − tasa).`}});
L.L8=h=>W(h,{title:"Swap: pagás fijo, cobrás variable",cap:"Nocional 1.000.000, pagos anuales a 4 años. La pata variable sigue la tasa de cada año; mové el nivel de tasas. Quien paga fijo gana si las tasas suben.",
 controls:[{id:"K",label:"Tasa fija del swap K",min:0.02,max:0.08,step:0.0025,value:0.045,fmt:pc},{id:"sh",label:"Desplazamiento de las tasas variables",min:-0.02,max:0.02,step:0.0025,value:0,fmt:x=>(x>=0?"+":"−")+pc(Math.abs(x),2)}],
 draw:(v,{chart,read})=>{const L=[0.03,0.04,0.05,0.06].map(x=>x+v.sh),fx=L.map(()=>-v.K*1e6),fl=L.map(x=>x*1e6),net=L.map((x,i)=>fl[i]+fx[i]);
  VZ.flows(chart,{cats:["Año 1","Año 2","Año 3","Año 4"],yLabel:"Flujo (USD)",series:[{name:"Pagás fijo",slot:1,vals:fx},{name:"Cobrás variable",slot:2,vals:fl},{name:"Neto",slot:3,vals:net}]});
  const s=net.reduce((a,b)=>a+b,0);read.textContent=`Tasas variables: ${L.map(x=>pc(x,1)).join(" · ")}. Neto sin descontar: ${F(s,0)}. ${s>0?"Las variables superan a la fija: ganás pagando fijo.":"La fija supera a las variables: perdés pagando fijo."}`}});
L.L9=h=>{W(h,{title:"Spread y probabilidad de default: exacta contra aproximada",cap:"s = λ(1 − R)/(1 − λ). La aproximación λ(1 − R) subestima el spread y el error crece con λ. Mové el recupero.",
 controls:[{id:"R",label:"Recupero R",min:0,max:0.8,step:0.05,value:0.4,fmt:x=>pc(x,0)},{id:"l",label:"λ (probabilidad de default)",min:0.01,max:0.3,step:0.01,value:0.1,fmt:x=>pc(x,0)}],
 draw:(v,{chart,read})=>{const ex_=l=>l*(1-v.R)/(1-l),ap=l=>l*(1-v.R);VZ.line(chart,{x:[0,0.3],xLabel:"λ",yLabel:"Spread s",dx:2,dy:2,
  series:[{name:"Exacta λ(1 − R)/(1 − λ)",f:ex_,slot:1,w:2.5},{name:"Aproximada λ(1 − R)",f:ap,slot:2,dash:"5 4"},{name:"Referencia s = λ",f:l=>l,slot:3,dash:"2 3"}],marker:v.l});
  const s=ex_(v.l);read.textContent=`Con λ = ${pc(v.l,0)} y R = ${pc(v.R,0)}: s = ${pc(s,2)} (aproximada ${pc(ap(v.l),2)}). Al revés: λ = s/(1 − R + s) = ${pc(s/(1-v.R+s),2)}. Mientras λ < R, λ > s.`}});
 W(h,{title:"Los flujos del comprador de protección",cap:"Nocional 1.000.000 a 5 años, spread anual s. Pagás la prima cada año hasta el default; ese año cobrás (1 − R)·N. El comprador gana si el spread sube (la protección que ya tiene vale más).",
 controls:[{id:"s",label:"Spread anual s",min:0.005,max:0.1,step:0.005,value:0.03,fmt:x=>pc(x,1)},{id:"d",label:"Año del default",options:[["0","Sin default"],["1","Año 1"],["2","Año 2"],["3","Año 3"],["4","Año 4"],["5","Año 5"]],value:"3"}],
 draw:(v,{chart,read})=>{const d=+v.d,R=0.4,N=1e6,yrs=[1,2,3,4,5],pr=yrs.map(y=>(d===0||y<=d)?-v.s*N:0),pay=yrs.map(y=>y===d?(1-R)*N:0);
  VZ.flows(chart,{cats:yrs.map(y=>"Año "+y),yLabel:"Flujo del comprador (USD)",series:[{name:"Prima pagada",slot:1,vals:pr},{name:"Cobro por default (1 − R)·N",slot:2,vals:pay}]});
  const tot=pr.reduce((a,b)=>a+b,0)+pay.reduce((a,b)=>a+b,0);read.textContent=d?`Pagaste ${d} prima${d>1?"s":""} de ${F(v.s*N,0)} y cobraste ${F((1-R)*N,0)} (recupero 40%). Neto sin descontar: ${F(tot,0)}.`:`Sin default pagás 5 primas: ${F(-tot,0)}. Es el costo del seguro.`}})};
L.L10=h=>W(h,{title:"Paridad put-call vista en el payoff",cap:"Payoffs al vencimiento con K = 100. Elegí la identidad: las patas punteadas suman exactamente la línea gruesa.",
 controls:[{id:"id",label:"Identidad",options:[["fw","Call comprado − put comprado = forward comprado"],["pp","Acción + put comprado = call comprado + bono (K)"],["cc","Acción − call vendido = bono (K) − put vendido"]],value:"fw"},{id:"S",label:"S al vencimiento",min:60,max:140,step:1,value:115,fmt:x=>F(x,0)}],
 draw:(v,{chart,read})=>{const K=100,C=S=>Math.max(S-K,0),P=S=>Math.max(K-S,0);let s;
  if(v.id==="fw")s=[{name:"Call comprado",f:C,slot:2,dash:"5 4"},{name:"Put vendido",f:S=>-P(S),slot:3,dash:"5 4"},{name:"Total = S − K (forward)",f:S=>S-K,slot:1,w:2.5}];
  else if(v.id==="pp")s=[{name:"Acción",f:S=>S,slot:2,dash:"5 4"},{name:"Put comprado",f:P,slot:3,dash:"5 4"},{name:"Total = máx(S, K)",f:S=>S+P(S),slot:1,w:2.5}];
  else s=[{name:"Acción",f:S=>S,slot:2,dash:"5 4"},{name:"Call vendido",f:S=>-C(S),slot:3,dash:"5 4"},{name:"Total = mín(S, K)",f:S=>S-C(S),slot:1,w:2.5}];
  VZ.line(chart,{x:[60,140],xLabel:"S al vencimiento",yLabel:"Payoff",dx:0,dy:0,series:s,vlines:[{x:K,label:"K"}],marker:v.S});
  const S=v.S;read.textContent=v.id==="fw"?`Con S = ${S}: call ${F(C(S),0)} − put ${F(P(S),0)} = ${F(S-K,0)} = S − K. Hoy: C − P = S − K·e^(−rT).`:v.id==="pp"?`Con S = ${S}: ${S} + ${F(P(S),0)} = ${F(S+P(S),0)}; call + K = ${F(C(S),0)} + 100 = ${F(C(S)+K,0)}. Hoy: S + P = C + K·e^(−rT).`:`Con S = ${S}: ${S} − ${F(C(S),0)} = ${F(S-C(S),0)}; K − put = 100 − ${F(P(S),0)} = ${F(K-P(S),0)}. Call cubierto = put vendido + préstamo dado de K·e^(−rT).`}});
L.L11=h=>W(h,{title:"Valor de la opción = intrínseco + extrínseco",cap:"Black-Scholes con K = 100, r = 5%. La distancia entre la curva y el intrínseco es el valor tiempo. En el put, muy dentro del dinero, la curva puede quedar debajo del intrínseco: ahí conviene ejercer el americano.",
 controls:[{id:"t",label:"Tipo",options:[["c","Call"],["p","Put"]],value:"c"},{id:"T",label:"Vencimiento",min:1,max:24,step:1,value:6,fmt:mo},{id:"sg",label:"Volatilidad σ",min:0.05,max:0.6,step:0.05,value:0.25,fmt:x=>pc(x,0)},{id:"S",label:"Precio de la acción S",min:50,max:150,step:1,value:90,fmt:x=>F(x,0)}],
 draw:(v,{chart,read})=>{const K=100,r=0.05,T=v.T/12,val=S=>VZ.bs(S,K,r,v.sg,T)[v.t],intr=S=>v.t==="c"?Math.max(S-K,0):Math.max(K-S,0);
  VZ.line(chart,{x:[50,150],xLabel:"S",yLabel:"Valor",dx:0,dy:0,series:[{name:(v.t==="c"?"Call":"Put")+" (Black-Scholes)",f:val,slot:1,w:2.5},{name:"Intrínseco",f:intr,slot:2,dash:"5 4"}],vlines:[{x:K,label:"K"}],marker:v.S});
  const a=val(v.S),b=intr(v.S),e=a-b;read.textContent=`Con S = ${v.S}: valor ${F(a,2)} = intrínseco ${F(b,2)} + extrínseco ${F(e,2)}. ${e<0?"Extrínseco negativo: el put europeo vale menos que ejercer; el americano se ejerce.":v.t==="c"?"El call sin dividendos siempre vale más vivo que ejercido: nunca se ejerce antes.":"Mientras el extrínseco sea positivo, conviene vender la opción, no ejercerla."}`}});
/* Estrategias: patas con primas de Black-Scholes (r = 5%, σ = 25%, T = 6 meses) */
const ST={bullc:{n:"Bull spread con calls",legs:[["c",90,1],["c",110,-1]]},bearp:{n:"Bear spread con puts",legs:[["p",110,1],["p",90,-1]]},bearc:{n:"Bear spread con calls (crédito)",legs:[["c",90,-1],["c",110,1]]},
 bullp:{n:"Bull spread con puts (crédito)",legs:[["p",110,-1],["p",90,1]]},str:{n:"Straddle comprado",legs:[["c",100,1],["p",100,1]]},sstr:{n:"Straddle vendido",legs:[["c",100,-1],["p",100,-1]]},
 strg:{n:"Strangle comprado",legs:[["c",110,1],["p",90,1]]},bf:{n:"Butterfly con calls",legs:[["c",90,1],["c",100,-2],["c",110,1]]},cc:{n:"Call cubierto",legs:[["s",0,1],["c",105,-1]]},
 pp:{n:"Put protectivo",legs:[["s",0,1],["p",95,1]]},csp:{n:"Cash secured put",legs:[["p",95,-1]]}};
L.L12=h=>W(h,{title:"Explorador de estrategias: cada pata y el resultado neto",cap:"Resultado al vencimiento con las primas pagadas o cobradas, sin capitalizarlas, como en clase (primas de Black-Scholes, S₀ = 100, σ = 25%, 6 meses). Las patas van punteadas; el neto es la línea gruesa.",
 controls:[{id:"k",label:"Estrategia",options:Object.keys(ST).map(k=>[k,ST[k].n]),value:"bullc"},{id:"S",label:"S al vencimiento",min:60,max:140,step:1,value:105,fmt:x=>F(x,0)}],
 draw:(v,{chart,read})=>{const s=ST[v.k],r=0.05,T=0.5,pr=(t,K)=>t==="s"?100:VZ.bs(100,K,r,0.25,T)[t],pay=(t,K,S)=>t==="s"?S:t==="c"?Math.max(S-K,0):Math.max(K-S,0);
  const legs=s.legs.map(([t,K,q])=>({t,K,q,p:pr(t,K)})),fv=1,cost=legs.reduce((a,l)=>a+l.q*l.p,0);
  const leg=l=>S=>l.q*(pay(l.t,l.K,S)-l.p*fv),tot=S=>legs.reduce((a,l)=>a+leg(l)(S),0);
  const nm=l=>(l.t==="s"?"Acción":(Math.abs(l.q)>1?Math.abs(l.q)+" ":"")+(l.t==="c"?"call":"put")+(Math.abs(l.q)>1?"s":"")+" "+(l.q>0?"comprado":"vendido")+(Math.abs(l.q)>1?"s":"")+" K = "+l.K);
  const grp={};legs.forEach(l=>{const g=(l.t+(l.q>0?"+":"-"));(grp[g]=grp[g]||[]).push(l)});const series=[],sl=[2,3];
  Object.values(grp).slice(0,2).forEach((g,i)=>series.push({name:g.map(nm).join(" y "),f:S=>g.reduce((a,l)=>a+leg(l)(S),0),slot:sl[i],dash:"5 4"}));
  series.push({name:"Resultado neto",f:tot,slot:1,w:3});
  const xs=[];for(let S=0;S<=160;S+=0.05)xs.push(S);const be=[];for(let i=1;i<xs.length;i++){const a=tot(xs[i-1]),b=tot(xs[i]);if((a<0&&b>=0)||(a>0&&b<=0))be.push(xs[i-1]+(xs[i]-xs[i-1])*a/(a-b))}
  const vals=xs.map(tot),mx=Math.max(...vals),mn=Math.min(...vals),slopeHi=tot(160)-tot(159);
  VZ.line(chart,{x:[60,140],xLabel:"S al vencimiento",yLabel:"Resultado",dx:0,dy:0,series,vlines:[...new Set(legs.filter(l=>l.t!=="s").map(l=>l.K))].map(K=>({x:K,label:"K "+K})),dots:be.filter(b=>b>=60&&b<=140).map(b=>({x:b,y:0,slot:1,label:F(b,1),below:true})),marker:v.S});
  read.innerHTML=`${cost>0?"Costo neto (débito)":"Crédito neto cobrado"}: <b>${F(Math.abs(cost),2)}</b>. Ganancia máxima: <b>${slopeHi>0.5?"ilimitada":F(mx,2)}</b> · Pérdida máxima: <b>${slopeHi<-0.5?"ilimitada":F(-mn,2)}</b>. Equilibrio: <b>${be.length?be.map(b=>F(b,2)).join(" y "):"no tiene"}</b>. En S = ${v.S}: ${F(tot(v.S),2)}.`}});
L.L13=h=>W(h,{title:"Copiá la opción con acciones y banco: el sistema de dos ecuaciones",cap:"S₀ = 100, K = 100. Mové u, d y la tasa. Antes de tocar «Siguiente paso», predecí: ¿Δ va a dar 0, 1 o algo en el medio?",
 controls:[{id:"t",label:"Opción",options:[["c","Call"],["p","Put"]],value:"c"},{id:"u",label:"Suba u",min:1.02,max:1.5,step:0.01,value:1.2,fmt:x=>F(x,2)},{id:"d",label:"Baja d",min:0.6,max:0.98,step:0.01,value:0.9,fmt:x=>F(x,2)},{id:"r",label:"Tasa del período",min:0,max:0.1,step:0.005,value:0.05,fmt:pc}],
 draw:(v,{chart,read})=>{const S=100,K=100,R=1+v.r,Su=S*v.u,Sd=S*v.d,pay=x=>v.t==="c"?Math.max(x-K,0):Math.max(K-x,0),Vu=pay(Su),Vd=pay(Sd),p=(R-v.d)/(v.u-v.d),D=(Vu-Vd)/(Su-Sd),B=(Vd-D*Sd)/R,V=D*S+B;
  const node=(x,y,a,b)=>`<rect x="${x-62}" y="${y-22}" width="124" height="44" rx="8" fill="var(--vz-card)" stroke="var(--vz-line)"/><text x="${x}" y="${y-4}" text-anchor="middle" font-size="12.5" fill="var(--vz-ink)">${a}</text><text x="${x}" y="${y+13}" text-anchor="middle" font-size="12" fill="var(--vz-mu)">${b}</text>`;
  const ok=v.d<R&&R<v.u;
  chart.innerHTML=`<svg viewBox="0 0 340 190" role="img" aria-label="Árbol binomial de un período"><line x1="132" y1="95" x2="206" y2="40" stroke="var(--vz-s2)" stroke-width="2"/><line x1="132" y1="95" x2="206" y2="150" stroke="var(--vz-s1)" stroke-width="2"/>
   <text x="150" y="58" font-size="11" fill="var(--vz-ink)">sube</text><text x="150" y="142" font-size="11" fill="var(--vz-ink)">baja</text>
   ${node(70,95,"S₀ = 100","V₀ = ?")}${node(268,40,`Sᵤ = ${F(Su,1)}`,`paga Vᵤ = ${F(Vu,2)}`)}${node(268,150,`S_d = ${F(Sd,1)}`,`paga V_d = ${F(Vd,2)}`)}</svg>`;
  if(!ok){read.textContent="Con d ≥ R o R ≥ u hay arbitraje y el método no aplica: elegí d menor que 1 + r y u mayor.";return}
  const steps=[`<b>1. Restá las ecuaciones.</b> B·${F(R,3)} está igual en las dos y se cancela: Δ·(${F(Su,1)} − ${F(Sd,1)}) = ${F(Vu,2)} − ${F(Vd,2)} → <b>Δ = ${F(D,4)}</b>.${Vd===0&&Vu>0||Vu===0&&Vd>0?" Un nodo paga 0: por eso Δ no es 1.":Math.abs(Math.abs(D)-1)<1e-9?" Los dos nodos pagan: Δ = 1 (o −1 en el put).":""}`,
   `<b>2. Reemplazá en la de baja.</b> ${F(D,4)} × ${F(Sd,1)} + B·${F(R,3)} = ${F(Vd,2)} → <b>B = ${F(B,2)}</b>${B<0?" (pedís prestado)":" (depositás)"}.`,
   `<b>3. Precio = lo que cuesta la cartera hoy.</b> ${F(D,4)} × 100 ${B<0?"−":"+"} ${F(Math.abs(B),2)} = <b>${F(V,2)}</b>.`,
   `<b>4. Verificá con el atajo.</b> p = (${F(R,3)} − ${F(v.d,2)})/(${F(v.u,2)} − ${F(v.d,2)}) = ${F(p,3)} → [${F(p,3)} × ${F(Vu,2)} + ${F(1-p,3)} × ${F(Vd,2)}]/${F(R,3)} = <b>${F((p*Vu+(1-p)*Vd)/R,2)}</b>. Mismo número.`];
  let k=0;const box=document.createElement("div"),btn=document.createElement("button");btn.type="button";btn.textContent="Siguiente paso";
  btn.style.cssText="font:inherit;font-weight:600;min-height:44px;padding:8px 14px;border-radius:8px;border:1px solid var(--vz-line);background:var(--vz-card);color:var(--vz-ink);cursor:pointer;margin-top:6px";
  const show=()=>{box.innerHTML=`<div>Si sube: <b>Δ·${F(Su,1)} + B·${F(R,3)} = ${F(Vu,2)}</b></div><div>Si baja: <b>Δ·${F(Sd,1)} + B·${F(R,3)} = ${F(Vd,2)}</b></div>`+steps.slice(0,k).map(x=>`<div style="margin-top:4px">${x}</div>`).join("");btn.hidden=k>=steps.length;btn.textContent=k?"Siguiente paso":"Resolver el primer paso"};
  btn.onclick=()=>{k++;show()};read.innerHTML="";read.append(box,btn);show()}});
L.L14=h=>{W(h,{title:"Delta: cuánto se mueve la opción por cada peso de la acción",cap:"K = 100, r = 5%, σ = 25%. Delta del call = N(d₁); delta del put = N(d₁) − 1. Acortá el plazo: la delta se vuelve un escalón en K.",
 controls:[{id:"T",label:"Vencimiento",min:1,max:24,step:1,value:6,fmt:mo},{id:"S",label:"Precio de la acción S",min:60,max:140,step:1,value:100,fmt:x=>F(x,0)}],
 draw:(v,{chart,read})=>{const T=v.T/12,dc=S=>VZ.N(VZ.bs(S,100,0.05,0.25,T).d1);VZ.line(chart,{x:[60,140],xLabel:"S",yLabel:"Delta",dx:0,dy:1,y:[-1.05,1.05],series:[{name:"Delta del call",f:dc,slot:1,w:2.5},{name:"Delta del put",f:S=>dc(S)-1,slot:2,w:2.5}],vlines:[{x:100,label:"K"}],marker:v.S});
  const d=dc(v.S);read.textContent=`Con S = ${v.S}: delta call ${F(d,3)}, delta put ${F(d-1,3)}. Cartera: Σ cantidad × delta, con signo menos si está vendida. Un put comprado aporta delta negativa; un put vendido, positiva.`}});
 W(h,{title:"Gamma: cuánto cambia la delta",cap:"Gamma es la misma para el call y el put, siempre positiva si estás comprado, máxima cerca de K y más alta cuanto menos plazo queda. Lejos de K, delta y gamma tienden a cero (o la delta a ±1).",
 controls:[{id:"T",label:"Vencimiento",min:1,max:24,step:1,value:6,fmt:mo}],
 draw:(v,{chart,read})=>{const T=v.T/12;VZ.line(chart,{x:[60,140],xLabel:"S",yLabel:"Gamma",dx:0,dy:3,series:[{name:"Gamma",f:S=>VZ.bs(S,100,0.05,0.25,T).g,slot:1,w:2.5}],vlines:[{x:100,label:"K"}]});
  read.textContent=`Gamma máxima ≈ ${F(VZ.bs(100,100,0.05,0.25,T).g,4)} en S ≈ K. Straddle comprado: delta cerca de 0, gamma y vega positivas, theta negativa.`}})};
return L})();
/* </vzl> */
