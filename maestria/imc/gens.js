/* IMC · generadores de ejercicios con números nuevos en cada intento.
   Cada generador devuelve una o varias preguntas autocontenidas:
   {q, opts, key, exp, num:{v,tol,unit,alt}}  (num permite responder escribiendo el número).
   make(o): o permite fijar los datos (los tests reproducen las preguntas del final 04/09/2024). */
const IMC_G=(()=>{
const R=(a,b,s=1)=>{const n=Math.round((b-a)/s);return +(a+s*Math.floor(Math.random()*(n+1))).toFixed(10)};
const P=a=>a[Math.floor(Math.random()*a.length)];
const nf=(x,d=2)=>{if(!isFinite(x))return String(x);const s=Math.abs(x).toFixed(d).split("."),i=s[0].replace(/\B(?=(\d{3})+(?!\d))/g,".");return(x<0&&+Math.abs(x).toFixed(d)!==0?"−":"")+i+(d?","+s[1]:"")};
const pc=(x,d=2)=>nf(x*100,d)+"%";
const mon=(x,d=2)=>(x<0?"−":"")+"$"+nf(Math.abs(x),d);
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* opciones: correcta + distractores (errores típicos). Si faltan, completa con variaciones de ±7%, ±14%… */
function mc(v,ws,f){const right=typeof v==="string"?v:f(v),seen=new Set([right]),out=[];
  for(const w of ws){if(w==null)continue;if(typeof w!=="string"&&!isFinite(w))continue;const s=typeof w==="string"?w:f(w);if(!seen.has(s)){seen.add(s);out.push(s)}if(out.length===3)break}
  if(typeof v==="string"){for(const s of ["Ninguna de las anteriores","No se puede determinar con estos datos","Depende del perfil del inversor"])if(out.length<3&&!seen.has(s)){seen.add(s);out.push(s)}}
  else for(let k=1;out.length<3&&k<40;k++){const s=f(v*(1+0.07*Math.ceil(k/2)*(k%2?1:-1)));if(!seen.has(s)){seen.add(s);out.push(s)}}
  const opts=sh([right,...out]);return{opts,key:opts.indexOf(right)}}
const MES=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],DIA=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
const fd=d=>`${d.getUTCDate()}-${MES[d.getUTCMonth()]}-${String(d.getUTCFullYear()).slice(2)}`;
const addD=(d,n)=>new Date(d.getTime()+n*864e5);
function d360(a,b){let d1=Math.min(a.getUTCDate(),30),d2=b.getUTCDate();if(d2===31&&d1===30)d2=30;
  return(b.getUTCFullYear()-a.getUTCFullYear())*360+(b.getUTCMonth()-a.getUTCMonth())*30+(d2-d1)}
const pnum=(v,tol=.02)=>({v:v*100,tol,unit:"%"});
const G={};
function def(id,mod,topic,name,make){G[id]={id,mod,topic,name,make}}

/* ───────── Módulo 2 · Cálculo financiero ───────── */
const CAP=[[2,"semestral"],[4,"trimestral"],[12,"mensual"],[365,"diaria"]];
def("tnaTea",2,"Cálculo financiero","TNA → TEA",(o={})=>{
  const m=o.m?CAP.find(c=>c[0]===o.m):P(CAP),j=o.j??P([R(.03,.12,.0025),R(.2,.6,.01)]),v=Math.pow(1+j/m[0],m[0])-1,m2=m[0]===12?4:12;
  return[{q:`Una colocación paga una TNA del ${pc(j)} con capitalización ${m[1]}. ¿Cuál es la TEA?`,
    ...mc(v,[j,Math.pow(1+j/m2,m2)-1,m[0]!==365?Math.exp(j)-1:null,j*(1+j/2)],x=>pc(x)),num:pnum(v),
    exp:`La TNA es una tasa <b>nominal</b>: se divide por la cantidad de capitalizaciones del año y se compone.<br>TEA = (1 + TNA/m)<sup>m</sup> − 1 = (1 + ${pc(j)}/${m[0]})<sup>${m[0]}</sup> − 1 = <b>${pc(v)}</b>.<br>Con más capitalizaciones por año la TEA crece (el límite es la capitalización continua: e<sup>TNA</sup> − 1 = ${pc(Math.exp(j)-1)}).`}]});
def("teaTna",2,"Cálculo financiero","TEA → TNA",(o={})=>{
  const m=o.m?CAP.find(c=>c[0]===o.m):P(CAP.slice(0,3)),i=o.i??P([R(.03,.12,.0025),R(.2,.8,.01)]),v=m[0]*(Math.pow(1+i,1/m[0])-1);
  return[{q:`Querés obtener una TEA del ${pc(i)}. ¿Qué TNA con capitalización ${m[1]} tenés que pedir?`,
    ...mc(v,[i,Math.log(1+i),i/m[0]*12/12*m[0]*(1-i/4),12*(Math.pow(1+i,1/12)-1)],x=>pc(x)),num:pnum(v),
    exp:`Se despeja la TNA de TEA = (1 + TNA/m)<sup>m</sup> − 1:<br>TNA = m × [(1 + TEA)<sup>1/m</sup> − 1] = ${m[0]} × [(1 + ${pc(i)})<sup>1/${m[0]}</sup> − 1] = <b>${pc(v)}</b>.<br>Siempre TNA &lt; TEA cuando hay más de una capitalización por año.`}]});
def("continua",2,"Cálculo financiero","Capitalización continua",(o={})=>{
  const C=o.C??P([100000,250000,1000000]),r=o.r??R(.03,.4,.005),T=o.T??P([.5,1.5,2,3]),v=C*Math.exp(r*T);
  return[{q:`Invertís ${mon(C,0)} a una tasa del ${pc(r)} anual con capitalización continua durante ${nf(T,1)} años. ¿Cuánto tenés al final?`,
    ...mc(v,[C*Math.pow(1+r,T),C*(1+r*T),C*Math.pow(1+r/12,12*T)],x=>mon(x)),num:{v,tol:Math.max(1,v*1e-4),unit:"$"},
    exp:`Con capitalización continua: Monto = C × e<sup>r·T</sup> = ${mon(C,0)} × e<sup>${nf(r,4)} × ${nf(T,1)}</sup> = <b>${mon(v)}</b>.<br>Es el máximo posible para una misma tasa nominal: capitalizar mensual da ${mon(C*Math.pow(1+r/12,12*T))}.`}]});
def("unDia",2,"Cálculo financiero","Tasa a un día",(o={})=>{
  const p=o.p??P([100,250,1000]),j=o.j??R(.2,.6,.05),v=p*(1+j/365);
  return[{q:`Un activo vale ${mon(p,0)} y la TNA a un día es del ${pc(j,0)}. ¿Qué precio esperás mañana (arbitraje con la tasa)?`,
    ...mc(v,[p*(1+j),p*(1+j/12),"No se puede determinar"],x=>mon(x)),num:{v,tol:.01,unit:"$"},
    exp:`La tasa de un día es TNA/365 = ${pc(j)}/365 = ${pc(j/365,4)}. Precio esperado = ${mon(p,0)} × (1 + ${pc(j/365,4)}) = <b>${mon(v)}</b>.<br>Trampa típica: aplicar la tasa anual entera a un solo día.`}]});
def("directo",2,"Cálculo financiero","Rendimiento directo y TEA",(o={})=>{
  const j=o.j??P([R(.03,.1,.0025),R(.25,.5,.01)]),d=o.d??P([30,60,90,180]),dir=j*d/365,tea=Math.pow(1+dir,365/d)-1,w=o.w??P([0,1]);
  if(w===0)return[{q:`Un plazo fijo a ${d} días paga una TNA del ${pc(j)} (base 365). ¿Cuál es el rendimiento directo del período?`,
    ...mc(dir,[j*d/360,j,Math.pow(1+j,d/365)-1],x=>pc(x,3)),num:pnum(dir,.005),
    exp:`Rendimiento directo = TNA × días/365 = ${pc(j)} × ${d}/365 = <b>${pc(dir,3)}</b>. Es lo que gana el capital en ese plazo, sin anualizar.`}];
  return[{q:`Un plazo fijo a ${d} días paga una TNA del ${pc(j)} (base 365) y lo renovás siempre en las mismas condiciones. ¿Cuál es la TEA?`,
    ...mc(tea,[j,dir,Math.pow(1+j*d/360,360/d)-1+.0005,Math.pow(1+dir,12)-1],x=>pc(x)),num:pnum(tea),
    exp:`Directo = ${pc(j)} × ${d}/365 = ${pc(dir,3)}. Renovar ${nf(365/d,2)} veces por año: TEA = (1 + ${pc(dir,3)})<sup>365/${d}</sup> − 1 = <b>${pc(tea)}</b>.`}]});

/* ───────── Módulo 3 · Bonos ───────── */
def("bey",3,"Precio y TIR","Bond Equivalent Yield",(o={})=>{
  const i=o.i??R(.05,.6,.01),v=2*(Math.sqrt(1+i)-1);
  return[{q:`Un bono cotiza a una TIR (efectiva anual) del ${pc(i,0)}. ¿Cuál es su Bond Equivalent Yield (BEY)?`,
    ...mc(v,[i,Math.pow(1+i/2,2)-1,"No se puede calcular sin conocer la capitalización"],x=>pc(x)),num:pnum(v),
    exp:`La BEY expresa la TIR como tasa nominal con capitalización <b>semestral</b> (la convención de los Treasuries):<br>BEY = 2 × [(1 + TIR)<sup>1/2</sup> − 1] = 2 × [(1 + ${pc(i,0)})<sup>0,5</sup> − 1] = <b>${pc(v)}</b>.<br>Siempre BEY &lt; TIR efectiva.`}]});
def("zeroIssue",3,"Precio y TIR","Emisión de un cupón cero",(o={})=>{
  const M=o.M??P([50,100,200,250]),n=o.n??P([1,2,3,5]),r=o.r??R(.05,.15,.005),p=100/Math.pow(1+r,n),N=M*1e6/p;
  return[{q:`Necesitás recaudar hoy US$ ${M} millones. Emitís bonos cupón cero a ${n} año${n>1?"s":""}, valor nominal 100, y el mercado los descuenta al ${pc(r,1)} anual. ¿Cuántos bonos tenés que vender?`,
    ...mc(N,[M*1e6*p/100,N*100,M*1e6/100],x=>nf(x,0)+" bonos"),num:{v:N,tol:Math.max(5,N*2e-4),unit:"bonos"},
    exp:`Precio de cada bono = 100/(1 + ${pc(r,1)})<sup>${n}</sup> = ${nf(p,4)}. Bonos = ${nf(M*1e6,0)} / ${nf(p,4)} = <b>${nf(N,0)}</b>.<br>Más bonos que ${nf(M*1e6/100,0)} porque se colocan bajo la par: al vencimiento pagás ${nf(N*100/1e6,2)} millones.`}]});
def("bond1y",3,"Precio y TIR","Valuación relativa",(o={})=>{
  const c=o.c??P([.06,.08,.1,.12]),T=o.T??P([1,1.5,2]),y=o.y??R(.06,.16,.005),cf=c/2*100;
  let v=0,vs=0,ts=[];for(let t=.5;t<=T+1e-9;t+=.5){const f=cf+(Math.abs(t-T)<1e-9?100:0);v+=f/Math.pow(1+y,t);vs+=f/Math.pow(1+y/2,2*t);ts.push(t)}
  const all=(c/2*100*ts.length+100)/Math.pow(1+y,T);
  return[{q:`Querés valuar un bono a ${nf(T,1)} año${T>1?"s":""} que paga cupones semestrales de $${nf(cf,0)} y $100 al vencimiento. Un bono de igual plazo y riesgo (otra estructura de pagos) rinde una TIR efectiva anual del ${pc(y,1)}. ¿Cuánto vale tu bono?`,
    ...mc(v,[vs,all,100*(1+c)/(1+y)],x=>mon(x)),num:{v,tol:.02,unit:"$"},
    exp:`Valuación relativa: descontás <b>cada flujo</b> a la TIR del comparable, con el plazo en años: ${ts.map(t=>`${nf(cf+(Math.abs(t-T)<1e-9?100:0),0)}/(1+${pc(y,1)})<sup>${nf(t,1)}</sup>`).join(" + ")} = <b>${mon(v)}</b>.<br>Si tomaras ${pc(y,1)} como TNA semestral (dividir por 2) daría ${mon(vs)}: otra convención, otro precio.`}]});
def("cleanDirty",3,"Operatoria de bonos","Precio limpio y sucio",(o={})=>{
  const c=o.c??P([.05,.06,.08,.1,.12]),R0=o.R??P([100,100,80,60]);
  let last=o.last??new Date(Date.UTC(P([2025,2026]),Math.floor(Math.random()*12),1+Math.floor(Math.random()*28)));
  let tr=o.trade??addD(last,R(20,170));while(!o.trade&&(tr.getUTCDay()===0||tr.getUTCDay()>=5))tr=addD(tr,1);
  const lag=o.lag??1,st=addD(tr,lag),days=d360(last,st),acc=R0*c*days/360,dirty=o.dirty??R(R0*.95,R0*1.1,.5),v=dirty-acc,
    act=Math.round((st-last)/864e5),w1=dirty-R0*c*act/365,w2=dirty-R0*c*d360(last,tr)/360,w3=dirty+acc;
  return[{q:`Bono con valor residual $${R0}, cupón ${pc(c,0)} anual pagadero semestralmente, base 30/360. Último pago: ${fd(last)}. Concertás el ${DIA[tr.getUTCDay()]} ${fd(tr)} con liquidación T+${lag} (sin feriados). Si el precio sucio (dirty) es $${nf(dirty,2)}, ¿cuál es el precio limpio (clean)?`,
    ...mc(v,[w1,w2,w3,dirty-R0*c*d360(last,addD(st,1))/360],x=>mon(x)),num:{v,tol:.011,unit:"$"},
    exp:`Los intereses corridos se cuentan hasta la <b>liquidación</b> (${fd(st)}), no hasta la concertación. Días 30/360 desde ${fd(last)}: ${days}.<br>Intereses corridos = ${R0} × ${pc(c,0)} × ${days}/360 = ${nf(acc,4)}.<br>Clean = dirty − corridos = ${nf(dirty,2)} − ${nf(acc,4)} = <b>${mon(v)}</b>.`}]});
def("mdConv",3,"Medidas de riesgo","Duration modificada y convexidad",(o={})=>{
  const MD=o.MD??R(2,9,.05),bp=o.bp??P([25,50,75,100,-25,-50,-100]),p=o.p??R(80,120,.5),C=o.C??R(20,90,.05),dy=bp/1e4,
    d1=-MD*dy,d2=d1+.5*C*dy*dy,np=p*(1+d2),s=bp>0?"sube":"baja";
  const dat=`Un bono tiene modified duration ${nf(MD,2)}, convexidad ${nf(C,2)} y precio $${nf(p,2)}. La TIR ${s} ${Math.abs(bp)} puntos básicos.`;
  return[{q:`${dat} Usando solo la duration, ¿cuál es el cambio porcentual del precio?`,
    ...mc(d1,[-d1,-MD*dy*p/100*100,-Math.sign(bp)*MD/100],x=>(x>0?"+":"")+pc(x)),num:pnum(d1),
    exp:`%ΔP ≈ −MD × Δy = −${nf(MD,2)} × ${nf(dy*100,2)}% = <b>${(d1>0?"+":"")+pc(d1)}</b>. TIR y precio se mueven en sentido contrario.<br>En pesos sería ${mon(p*d1)}, pero la pregunta pide el <i>porcentaje</i>.`},
   {q:`${dat} Usando duration <b>y</b> convexidad, ¿cuál es el nuevo precio?`,
    ...mc(np,[p*(1+d1),p*(1+d1+C*dy*dy),p*(1-d1+.5*C*dy*dy)],x=>mon(x)),num:{v:np,tol:.011,unit:"$"},
    exp:`%ΔP ≈ −MD·Δy + ½·Convexidad·Δy² = ${pc(d1,3)} + ½ × ${nf(C,2)} × (${nf(dy,4)})² = ${pc(d1,3)} + ${pc(.5*C*dy*dy,3)} = ${pc(d2,3)}.<br>Nuevo precio = ${nf(p,2)} × (1 ${d2<0?"−":"+"} ${pc(Math.abs(d2),3)}) = <b>${mon(np)}</b>. La convexidad siempre suma (con convexidad positiva).`}]});
def("dv01",3,"Medidas de riesgo","DV01",(o={})=>{
  const p=o.p??R(60,120,.5),MD=o.MD??R(1,9,.05),VN=o.VN??P([100000,500000,1000000]),v=MD*p/100*VN*1e-4;
  return[{q:`Tenés VN ${nf(VN,0)} de un bono que cotiza a $${nf(p,2)} cada 100 de VN, con modified duration ${nf(MD,2)}. ¿Cuál es el DV01 de la posición?`,
    ...mc(v,[MD*p*VN*1e-4,MD*p/100*VN*1e-2,MD*VN*1e-4],x=>mon(x)),num:{v,tol:Math.max(.01,v*1e-3),unit:"$"},
    exp:`DV01 ≈ MD × valor de mercado × 0,0001. Valor de mercado = ${nf(p,2)}/100 × ${nf(VN,0)} = ${mon(p/100*VN)}.<br>DV01 = ${nf(MD,2)} × ${mon(p/100*VN)} × 0,0001 = <b>${mon(v)}</b> por cada punto básico.`}]});
def("dv01Hedge",3,"Medidas de riesgo","Inmunizar con DV01",(o={})=>{
  const pa=o.pa??R(100,500,.1),ma=o.ma??R(.2,.6,.01),va=o.va??P([500000,1000000]),pb=o.pb??R(100,300,.1),mb=o.mb??R(.6,1.6,.01),
    ya=o.ya??P([50,75,100]),yb=o.yb??P([125,150,200]),N=ma*pa*va*ya/(mb*pb*yb);
  return[{q:`Estás largo VN ${nf(va,0)} del bono A (precio $${nf(pa,1)} c/100 VN, MD ${nf(ma,2)}). Esperás que su TIR baje ${ya} pb y la del bono B (precio $${nf(pb,1)}, MD ${nf(mb,2)}) baje ${yb} pb. Para que la cartera no cambie de valor, ¿qué posición tomás en B?`,
    ...mc("Vender "+nf(N,0)+" VN",["Vender "+nf(ma*pa*va/(mb*pb),0)+" VN","Comprar "+nf(N,0)+" VN","Vender "+nf(ma*va*ya/(mb*yb),0)+" VN"],x=>x),num:{v:N,tol:Math.max(10,N*2e-3),unit:"VN"},
    exp:`Igualás las variaciones en pesos: MD<sub>A</sub>·P<sub>A</sub>·VN<sub>A</sub>·Δy<sub>A</sub> = MD<sub>B</sub>·P<sub>B</sub>·VN<sub>B</sub>·Δy<sub>B</sub> (precios por unidad de VN).<br>Ganancia esperada en A = ${nf(ma,2)} × ${nf(pa/100,3)} × ${nf(va,0)} × ${ya/100}% = ${mon(ma*pa/100*va*ya/1e4)}.<br>VN<sub>B</sub> = ${mon(ma*pa/100*va*ya/1e4)} / (${nf(mb,2)} × ${nf(pb/100,3)} × ${yb/100}%) = <b>${nf(N,0)}</b>, en posición <b>vendida</b> (el long gana si bajan las tasas; el short tiene que perder lo mismo).`}]});
def("paridad",3,"Operatoria de bonos","Valor técnico y paridad",(o={})=>{
  const R0=o.R??P([100,100,75,50]),c=o.c??P([.04,.05,.07,.09]),days=o.days??R(15,170),acc=R0*c*days/360,pc0=o.p??R(R0*.6,R0*1.08,.25),VT=R0+acc,v=(pc0+acc)/VT;
  return[{q:`Un bono amortizó parte del capital: le quedan $${R0} de valor residual cada 100 de VN. Cupón ${pc(c,0)} anual, ${days} días corridos (30/360) desde el último pago. Cotiza dirty a $${nf(pc0+acc,2)}. ¿Cuál es su paridad?`,
    ...mc(v,[(pc0+acc)/100,pc0/VT,(pc0+acc)/R0],x=>pc(x)),num:pnum(v,.05),
    exp:`Valor técnico = residual + intereses corridos = ${R0} + ${R0} × ${pc(c,0)} × ${days}/360 = ${nf(VT,3)}.<br>Paridad (operando dirty) = precio dirty / valor técnico = ${nf(pc0+acc,2)} / ${nf(VT,3)} = <b>${pc(v)}</b> → ${v<1?"cotiza bajo la par":"cotiza sobre la par"}.<br>Error típico: dividir por 100 (el VN original) cuando el bono ya amortizó.`}]});
def("cer",3,"Operatoria de bonos","Bonos CER: ajuste de capital",(o={})=>{
  const c0=o.c0??R(200,400,.01),k=o.k??R(1.3,4,.01),c1=+(c0*k).toFixed(2),cup=o.cup??P([.01,.02,.04]),days=o.days??R(20,160),
    adj=100*c1/c0,acc=adj*cup*days/360,v=adj+acc;
  return[{q:`Un bono CER emitido con CER inicial ${nf(c0,2)} paga cupón real ${pc(cup,0)} anual (30/360). Hoy el CER es ${nf(c1,2)} y pasaron ${days} días desde el último cupón. ¿Cuál es el valor técnico cada 100 de VN?`,
    ...mc(v,[adj,100+100*cup*days/360,100*c1/c0+100*cup*days/360],x=>nf(x,2)),num:{v,tol:.02,unit:""},
    exp:`Capital ajustado = 100 × CER<sub>hoy</sub>/CER<sub>inicial</sub> = 100 × ${nf(c1,2)}/${nf(c0,2)} = ${nf(adj,3)}.<br>Los intereses se calculan sobre el capital <b>ajustado</b>: ${nf(adj,3)} × ${pc(cup,0)} × ${days}/360 = ${nf(acc,3)}.<br>Valor técnico = <b>${nf(v,2)}</b>.`}]});

/* ───────── Módulo 3 · Curva y forwards ───────── */
def("fwdCont",3,"Curva y forwards","Forward con tasas continuas",(o={})=>{
  const t1=o.t1??P([30,60,90]),t2=o.t2??2*t1,r1=o.r1??P([R(.03,.06,.0025),R(.3,.45,.005)]),r2=o.r2??(r1+R(-.02,.04,.0025)),
    F=(r2*t2-r1*t1)/(t2-t1),bp=Math.round((F-r1)*1e4),w=o.w??P([0,1]);
  if(w===0)return[{q:`Con tasas continuas, la tasa a ${t1} días es ${pc(r1,2)} y a ${t2} días ${pc(r2,2)} (anuales). ¿Cuál es la tasa forward implícita entre el día ${t1} y el ${t2}?`,
    ...mc(F,[(r1+r2)/2,r2,r2-r1+r2*0],x=>pc(x)),num:pnum(F),
    exp:`Continua: R<sub>1</sub>T<sub>1</sub> + F(T<sub>2</sub>−T<sub>1</sub>) = R<sub>2</sub>T<sub>2</sub> ⇒ F = (R<sub>2</sub>T<sub>2</sub> − R<sub>1</sub>T<sub>1</sub>)/(T<sub>2</sub> − T<sub>1</sub>) = (${pc(r2)}×${t2} − ${pc(r1)}×${t1})/${t2-t1} = <b>${pc(F)}</b>.`}];
  const dir=bp>=0?"suba":"baje",ab=Math.abs(bp),f=x=>`Invertir a ${t1} días y renovar solo si esperás que la tasa ${x>=0?"suba":"baje"} más de ${Math.abs(x)} pb`;
  return[{q:`Con tasas continuas, la tasa a ${t1} días es ${pc(r1,1)} y a ${t2} días ${pc(r2,1)} (anuales). ¿Qué recomendás?`,
    ...mc(f(bp),[f(Math.round((r2-r1)*1e4)),f(bp+100),f(bp-100)],x=>x),
    exp:`Forward ${t1}→${t2} = (${pc(r2,1)}×${t2} − ${pc(r1,1)}×${t1})/${t2-t1} = ${pc(F)}. Es la tasa a la que hoy podés “trabar” la renovación.<br>Ir corto y renovar solo conviene si esperás que la tasa a ${t1} días, dentro de ${t1} días, quede por encima de ${pc(F)}: que ${dir} <b>más de ${ab} pb</b> respecto de hoy. Con exactamente ${ab} pb sos indiferente.`}]});
function curve(o){const r6=o.r6??R(.02,.06,.0001),r12=o.r12??+(r6+R(-.01,.01,.0001)).toFixed(4),r24=o.r24??+(r12+R(-.012,.01,.0001)).toFixed(4);
  const d6=r6/2,f612=2*((1+r12)/(1+d6)-1),f1224=Math.pow(1+r24,2)/(1+r12)-1,f1224s=(1+2*r24)/(1+r12)-1;return{r6,r12,r24,d6,f612,f1224,f1224s}}
def("fwdSimple",3,"Curva y forwards","Forwards con la curva",(o={})=>{
  const k=curve(o),w=o.w??P([0,1,2]),tab=`Curva (TNA, 30/360): 6 meses ${pc(k.r6)}, 1 año ${pc(k.r12)}, 2 años ${pc(k.r24)}.`;
  if(w===0)return[{q:`${tab} ¿Qué rendimiento directo obtenés a seis meses?`,...mc(k.d6,[k.r6,Math.pow(1+k.r6,.5)-1-0.0004,k.r6/12*6/2],x=>pc(x,3)),num:pnum(k.d6,.005),
    exp:`Directo 6 meses = TNA × 180/360 = ${pc(k.r6)} / 2 = <b>${pc(k.d6,3)}</b>.`}];
  if(w===1)return[{q:`${tab} ¿Cuál es la forward a 6 meses dentro de 6 meses, expresada como TNA?`,...mc(k.f612,[2*k.r12-k.r6,(1+k.r12)/(1+k.d6)-1,k.r12],x=>pc(x)),num:pnum(k.f612),
    exp:`(1 + ${pc(k.d6,3)}) × (1 + F/2) = 1 + ${pc(k.r12)} ⇒ F/2 = ${pc(k.f612/2,4)} ⇒ F = <b>${pc(k.f612)}</b> TNA.<br>Sin multiplicar por 2 te queda el directo del semestre (${pc(k.f612/2,3)}), no la TNA.`}];
  return[{q:`${tab} ¿Qué tasa a 1 año espera el mercado dentro de 1 año? (para 2 años, capitalización anual)`,...mc(k.f1224,[2*k.r24-k.r12+.0003,k.r24,k.r24-k.r12+k.r24*0+k.r12/2],x=>pc(x)),num:{v:k.f1224*100,tol:.02,unit:"%",alt:[k.f1224s*100]},
    exp:`(1 + r<sub>1</sub>) × (1 + F<sub>1,2</sub>) = (1 + r<sub>2</sub>)<sup>2</sup> ⇒ F = (1 + ${pc(k.r24)})² / (1 + ${pc(k.r12)}) − 1 = <b>${pc(k.f1224)}</b>.<br>Si tratás la tasa a 2 años como simple (1 + 2 × ${pc(k.r24)}) da ${pc(k.f1224s)}: aclará siempre la convención.`}]});
def("defaultProb",3,"Riesgo de default","Probabilidad de default implícita",(o={})=>{
  const T=o.T??P([1,2,3]),rf=o.rf??R(.01,.05,.005),REC=o.REC??P([.2,.25,.3,.4]),pi=o.pi??R(.04,.3,.01),
    p=o.p??((1-pi)+pi*REC)*100/Math.pow(1+rf,T),tir=Math.pow(100/p,1/T)-1,v=(1-p*Math.pow(1+rf,T)/100)/(1-REC);
  return[{q:`Un bono cupón cero a ${T} año${T>1?"s":""} de un emisor con riesgo de default vale hoy $${nf(p,2)} (VN 100, TIR ${pc(tir)}). La tasa libre de riesgo es ${pc(rf,1)} y el recupero en default, ${pc(REC,0)} del VN. Con neutralidad al riesgo, ¿qué probabilidad de default (acumulada hasta el vencimiento) descuenta el precio?`,
    ...mc(v,[1-p*Math.pow(1+rf,T)/100,(tir-rf)/(1-REC),1-Math.pow(1-v,1/T)],x=>pc(x)),num:pnum(v,.05),
    exp:`Neutral al riesgo: P = [(1 − π)·100 + π·REC·100] / (1 + r<sub>f</sub>)<sup>T</sup>.<br>Valor esperado al vencimiento = ${nf(p,2)} × (1 + ${pc(rf,1)})<sup>${T}</sup> = ${nf(p*Math.pow(1+rf,T),3)}.<br>100 − π × (100 − ${nf(REC*100,0)}) = ${nf(p*Math.pow(1+rf,T),3)} ⇒ π = <b>${pc(v)}</b>.<br>Olvidarse del recupero da ${pc(1-p*Math.pow(1+rf,T)/100)} (subestima π).`}]});

/* ───────── Módulo 4 · Acciones ───────── */
def("roe",4,"Análisis fundamental","ROE y apalancamiento",(o={})=>{
  const a=o.a??R(.08,.25,.01),i=o.i??R(.03,.12,.005),L=o.L??P([.5,1,2,3]),t=o.t??P([0,0,.25,.35]),v=(a+L*(a-i))*(1-t);
  return[{q:`Una empresa tiene ROA ${pc(a,0)}, paga una tasa promedio de ${pc(i,1)} sobre su deuda y su relación deuda/patrimonio es ${nf(L,1)}.${t?` Alícuota de impuestos: ${pc(t,0)}.`:" Ignorá impuestos."} ¿Cuál es el ROE?`,
    ...mc(v,[a*(1-t),(a+(a-i))*(1-t),t?a+L*(a-i):a*(1+L)*(1-t),a*(1+L)],x=>pc(x,1)),num:pnum(v,.06),
    exp:`ROE = [ROA + D/E × (ROA − i)] × (1 − t) = [${pc(a,0)} + ${nf(L,1)} × (${pc(a,0)} − ${pc(i,1)})] × (1 − ${pc(t,0)}) = <b>${pc(v,1)}</b>.<br>${a>i?"Como ROA &gt; costo de la deuda, el apalancamiento <b>sube</b> el ROE (y también su riesgo).":"Como ROA &lt; costo de la deuda, el apalancamiento <b>baja</b> el ROE."}`}]});
def("pbv",4,"Múltiplos","P/BV y ROE",(o={})=>{
  const bv=o.bv??P([100,200,500]),ra=o.ra??R(.08,.25,.01),rb=o.rb??R(.06,.2,.01),k=o.k??P([0,1,-1]),ma=o.ma??bv*R(1.5,4,.5),
    mb=o.mb??(k===0?ma/ra*rb:ma/ra*rb*(k>0?1.4:.65)),qa=ma/bv/ra,qb=mb/bv/rb;
  const O=["Vender A y comprar B: A está cara","Vender B y comprar A: B está cara","Indiferente: la diferencia de P/BV se explica por la de ROE","No se puede comparar sin el P/E"];
  const key=Math.abs(qa-qb)/qb<.02?2:qa>qb?0:1;
  return[{q:`Dos empresas casi idénticas con el mismo patrimonio neto ($${bv} M). A vale $${nf(ma,0)} M y tiene ROE ${pc(ra,0)}; B vale $${nf(mb,0)} M y tiene ROE ${pc(rb,0)}. Mirando solo el P/BV, ¿qué hacés?`,
    opts:O,key,num:null,
    exp:`P/BV de A = ${nf(ma/bv,2)}; de B = ${nf(mb/bv,2)}. Pero un P/BV mayor se justifica con un ROE mayor: comparo P/BV por punto de ROE.<br>A: ${nf(ma/bv,2)}/${nf(ra*100,0)} = ${nf(qa/100,4)}; B: ${nf(mb/bv,2)}/${nf(rb*100,0)} = ${nf(qb/100,4)}.<br>${key===2?"Son iguales: <b>indiferente</b>.":key===0?"A paga más por cada punto de ROE: <b>A está cara</b>.":"B paga más por cada punto de ROE: <b>B está cara</b>."}`}]});
def("gordon",4,"Análisis fundamental","Modelo de Gordon",(o={})=>{
  const D=o.D??R(1,6,.1),g=o.g??R(.01,.06,.005),ke=o.ke??+(g+R(.04,.1,.005)).toFixed(4),v=D*(1+g)/(ke-g);
  return[{q:`Una acción acaba de pagar un dividendo de $${nf(D,2)}, que crecerá al ${pc(g,1)} anual para siempre. El costo del equity es ${pc(ke,1)}. ¿Cuánto vale hoy?`,
    ...mc(v,[D/(ke-g),D*(1+g)/ke,D*(1+g)/(ke+g)],x=>mon(x)),num:{v,tol:.02,unit:"$"},
    exp:`P<sub>0</sub> = D<sub>1</sub>/(k<sub>e</sub> − g) con D<sub>1</sub> = D<sub>0</sub>(1 + g) = ${nf(D*(1+g),3)}.<br>P<sub>0</sub> = ${nf(D*(1+g),3)} / (${pc(ke,1)} − ${pc(g,1)}) = <b>${mon(v)}</b>. Error típico: usar el dividendo ya pagado (D<sub>0</sub>).`}]});

/* ───────── Módulo 5 · Portafolios ───────── */
const SC=[[.5,.3,.2],[.4,.4,.2],[.25,.5,.25],[.6,.25,.15],[.5,.25,.25]];
def("scen",5,"Riesgo y retorno","Escenarios: retorno, volatilidad y Sharpe",(o={})=>{
  const p=o.p??P(SC),rb=o.rb??R(.05,.18,.01),rg=o.rg??+(rb+R(.03,.15,.01)).toFixed(2),rm=o.rm??R(-.2,0,.01),rf=o.rf??R(.01,.05,.005),r=[rb,rg,rm];
  const E=p.reduce((s,x,k)=>s+x*r[k],0),V=p.reduce((s,x,k)=>s+x*(r[k]-E)**2,0),sd=Math.sqrt(V),sh=(E-rf)/sd,avg=(rb+rg+rm)/3,
    sdu=Math.sqrt(r.reduce((s,x)=>s+(x-avg)**2,0)/3);
  if(o.rb==null&&E-rf<.02)return G.scen.make(o);
  const pre=o.pre||"",dat=o.dat??`El activo A tiene tres escenarios: base (prob. ${pc(p[0],0)}, retorno ${pc(rb,0)}), bueno (${pc(p[1],0)}, ${pc(rg,0)}) y malo (${pc(p[2],0)}, ${pc(rm,0)}).`;
  return[{q:`${dat} ¿Cuál es el retorno esperado a un año?`,...mc(E,[avg,rb,p[0]*rb+p[1]*rg],x=>pc(x)),num:pnum(E),
    exp:pre+`E[r] = Σ prob × retorno = ${pc(p[0],0)}×${pc(rb,0)} + ${pc(p[1],0)}×${pc(rg,0)} + ${pc(p[2],0)}×(${pc(rm,0)}) = <b>${pc(E)}</b>.`},
   {q:`${dat} ¿Cuál es la volatilidad (desvío estándar) del retorno?`,...mc(sd,[sdu,V,sd*sd*10],x=>pc(x,1)),num:pnum(sd,.06),
    exp:pre+`σ² = Σ prob × (r − E[r])² = ${r.map((x,k)=>`${pc(p[k],0)}×(${pc(x-E,2)})²`).join(" + ")} = ${nf(V*1e4,2)} (%²).<br>σ = √σ² = <b>${pc(sd,1)}</b>. Los desvíos se ponderan por probabilidad, no en partes iguales (eso daría ${pc(sdu,1)}).`},
   {q:`${dat} Con una tasa libre de riesgo de ${pc(rf,1)}, ¿cuál es el Sharpe ratio?`,...mc(sh,[E/sd,(E-rf)/V,(E-rf)/sdu],x=>nf(x,2)),num:{v:sh,tol:.011,unit:""},
    exp:pre+`E[r] = ${pc(E)}, σ = ${pc(sd)}. Sharpe = (E[r] − r<sub>f</sub>)/σ = (${pc(E)} − ${pc(rf,1)})/${pc(sd)} = <b>${nf(sh,2)}</b>: exceso de retorno por unidad de riesgo total.`}]});
def("beta",6,"CAPM","Beta",(o={})=>{
  const cv=o.cv??R(.001,.006,.0001),vm=o.vm??R(.001,.004,.0001),v=cv/vm;
  return[{q:`La covarianza entre el activo A y el mercado es ${pc(cv)} y la varianza del mercado es ${pc(vm)}. ¿Cuál es el beta de A?`,
    ...mc(v,[vm/cv,cv/Math.sqrt(vm)/10,1],x=>nf(x,2)),num:{v,tol:.011,unit:""},
    exp:`β = Cov(r<sub>A</sub>, r<sub>M</sub>)/Var(r<sub>M</sub>) = ${pc(cv)}/${pc(vm)} = <b>${nf(v,2)}</b>.${v>1?" Mayor a 1: amplifica los movimientos del mercado.":" Menor a 1: más defensivo que el mercado."}`}]});
def("port2",5,"Diversificación","Volatilidad de una cartera de dos activos",(o={})=>{
  const w=o.w??R(.2,.8,.1),s1=o.s1??R(.1,.3,.01),s2=o.s2??R(.15,.45,.01),rho=o.rho??R(-.5,.9,.05),w2=1-w,
    v=Math.sqrt(w*w*s1*s1+w2*w2*s2*s2+2*w*w2*rho*s1*s2);
  return[{q:`Armás una cartera con ${pc(w,0)} en A (σ ${pc(s1,0)}) y ${pc(w2,0)} en B (σ ${pc(s2,0)}). La correlación entre ambos es ${nf(rho,2)}. ¿Cuál es la volatilidad de la cartera?`,
    ...mc(v,[w*s1+w2*s2,Math.sqrt(w*w*s1*s1+w2*w2*s2*s2),Math.sqrt(w*w*s1*s1+w2*w2*s2*s2+w*w2*rho*s1*s2)],x=>pc(x)),num:pnum(v,.03),
    exp:`σ<sub>p</sub> = √(w²σ<sub>A</sub>² + (1−w)²σ<sub>B</sub>² + 2w(1−w)ρσ<sub>A</sub>σ<sub>B</sub>) = <b>${pc(v)}</b>.<br>El promedio ponderado (${pc(w*s1+w2*s2)}) solo vale con ρ = 1: con ρ &lt; 1 diversificar reduce riesgo.`}]});
def("mpr",6,"CAPM","Market price of risk",(o={})=>{
  const rm=o.rm??R(.07,.12,.0025),rf=o.rf??R(.02,.05,.0025),sm=o.sm??R(.14,.22,.005),v=(rm-rf)/(sm*sm);
  return[{q:`El mercado tiene retorno esperado ${pc(rm)}, volatilidad ${pc(sm,1)} y la tasa libre es ${pc(rf)}. ¿Cuál es el “market price of risk” del CAPM?`,
    ...mc(v,[(rm-rf)/sm,rm/(sm*sm),(rm-rf)/(sm*sm)/2],x=>nf(x,2)),num:{v,tol:.011,unit:""},
    exp:`Market price of risk = (E[r<sub>M</sub>] − r<sub>f</sub>)/Var(M) = ${pc(rm-rf)}/${nf(sm*sm,4)} = <b>${nf(v,2)}</b>.<br>No es el Sharpe del mercado (que divide por el <i>desvío</i>: ${nf((rm-rf)/sm,2)}).`}]});
def("capm",6,"CAPM","Retorno requerido (CAPM)",(o={})=>{
  const rf=o.rf??R(.02,.05,.0025),b=o.b??R(.4,1.8,.05),rm=o.rm??+(rf+R(.04,.08,.0025)).toFixed(4),v=rf+b*(rm-rf);
  return[{q:`Tasa libre de riesgo ${pc(rf)}, retorno esperado del mercado ${pc(rm)} y beta ${nf(b,2)}. Según el CAPM, ¿qué retorno exigís a la acción?`,
    ...mc(v,[rf+b*rm,b*rm,rm+b*(rm-rf)],x=>pc(x)),num:pnum(v),
    exp:`E[r] = r<sub>f</sub> + β × (E[r<sub>M</sub>] − r<sub>f</sub>) = ${pc(rf)} + ${nf(b,2)} × (${pc(rm)} − ${pc(rf)}) = <b>${pc(v)}</b>. La prima de mercado se multiplica por beta; la tasa libre no.`}]});
def("alloc",5,"Asignación de capital","Utilidad y cuánto poner en el riesgoso",(o={})=>{
  const A=o.A??P([1,2,3,4]),E=o.E??R(.08,.15,.005),rf=o.rf??R(.02,.05,.005),s=o.s??R(.15,.3,.01),v=(E-rf)/(2*A*s*s),w=o.w??P([0,1]),
    E2=o.E2??+(E-R(.02,.05,.005)).toFixed(3),s2=o.s2??+(s*R(.4,.7,.05)).toFixed(3),u1=E-A*s*s,u2=E2-A*s2*s2;
  if(w===0)return[{q:`Con la función de utilidad del curso, U = E[r] − A·σ², y A = ${A}: el portafolio X tiene E[r] ${pc(E,1)} y σ ${pc(s,1)}; el Y, E[r] ${pc(E2,1)} y σ ${pc(s2,1)}. ¿Cuál elige y con qué utilidad?`,
    ...mc(`${u1>=u2?"X":"Y"}, con U = ${pc(Math.max(u1,u2),2)}`,[`${u1>=u2?"Y":"X"}, con U = ${pc(Math.min(u1,u2),2)}`,`X, con U = ${pc(E-A*s,2)}`,`${E-.5*A*s*s>=E2-.5*A*s2*s2?"X":"Y"}, con U = ${pc(Math.max(E-.5*A*s*s,E2-.5*A*s2*s2),2)}`],x=>x),num:null,
    exp:`U(X) = ${pc(E,1)} − ${A} × (${pc(s,1)})² = ${pc(E,1)} − ${pc(A*s*s,2)} = ${pc(u1,2)}.<br>U(Y) = ${pc(E2,1)} − ${A} × (${pc(s2,1)})² = ${pc(u2,2)}.<br>Elige el de mayor utilidad: <b>${u1>=u2?"X":"Y"}</b>. Ojo: el curso usa U = E[r] − A·σ² (sin el ½ de Bodie-Kane-Marcus); restá A por la <i>varianza</i>, no por el desvío.`}];
  return[{q:`Un inversor con A = ${A} (utilidad del curso: U = E[r] − A·σ²) combina un portafolio riesgoso (E[r] ${pc(E,1)}, σ ${pc(s,0)}) con la tasa libre de ${pc(rf,1)}. ¿Qué proporción pone en el riesgoso?`,
    ...mc(v,[(E-rf)/(A*s*s),(E-rf)/(2*A*s),E/(2*A*s*s)],x=>pc(x,1)),num:pnum(v,.06),
    exp:`U(w) = r<sub>f</sub> + w(E[r] − r<sub>f</sub>) − A·w²σ². Derivando e igualando a cero: w* = (E[r] − r<sub>f</sub>)/(2·A·σ²) = (${pc(E,1)} − ${pc(rf,1)})/(2 × ${A} × ${nf(s*s,4)}) = <b>${pc(v,1)}</b>.${v>1?" Más de 100%: se endeuda a la tasa libre.":""}<br>Con la versión de libro (U = E − ½Aσ²) da ${pc((E-rf)/(A*s*s),1)}: la diferencia es solo la escala de A.`}]});
def("cal",5,"Asignación de capital","Capital Allocation Line",(o={})=>{
  const rf=o.rf??R(.02,.05,.005),E=o.E??R(.08,.14,.005),s=o.s??R(.1,.25,.01),w=o.w??R(.2,1.4,.1),ep=w*E+(1-w)*rf,sp=w*s,k=o.k??P([0,1,2]);
  if(k===0)return[{q:`Ponés ${pc(w,0)} en un portafolio riesgoso R (E[r] ${pc(E,1)}, σ ${pc(s,0)}) y el resto en el activo libre (${pc(rf,1)}). ¿Cuál es la volatilidad de tu cartera?`,
    ...mc(sp,[Math.sqrt(w)*s,w*s+(1-w)*rf,s],x=>pc(x,1)),num:pnum(sp,.06),exp:`El libre no tiene varianza ni covaría: σ<sub>P</sub> = w × σ<sub>R</sub> = ${pc(w,0)} × ${pc(s,0)} = <b>${pc(sp,1)}</b>.${w>1?" Con w &gt; 1 te endeudás a r<sub>f</sub> y el riesgo sube más que proporcionalmente al capital propio.":""}`}];
  if(k===1)return[{q:`Ponés ${pc(w,0)} en un portafolio riesgoso R (E[r] ${pc(E,1)}, σ ${pc(s,0)}) y el resto en el activo libre (${pc(rf,1)}). ¿Cuál es el retorno esperado?`,
    ...mc(ep,[w*E,(E+rf)/2,w*(E-rf)],x=>pc(x,2)),num:pnum(ep,.03),exp:`E[r<sub>P</sub>] = w·E[r<sub>R</sub>] + (1 − w)·r<sub>f</sub> = ${pc(w,0)} × ${pc(E,1)} + ${pc(1-w,0)} × ${pc(rf,1)} = <b>${pc(ep,2)}</b>.`}];
  return[{q:`Un portafolio riesgoso R tiene E[r] ${pc(E,1)} y σ ${pc(s,0)}; la tasa libre es ${pc(rf,1)}. ¿Cuál es la pendiente de la CAL que genera R?`,
    ...mc((E-rf)/s,[E/s,(E-rf)/(s*s),s/(E-rf)],x=>nf(x,2)),num:{v:(E-rf)/s,tol:.011,unit:""},exp:`Pendiente = (E[r<sub>R</sub>] − r<sub>f</sub>)/σ<sub>R</sub> = (${pc(E,1)} − ${pc(rf,1)})/${pc(s,0)} = <b>${nf((E-rf)/s,2)}</b>: es el <b>Sharpe ratio</b> de R. El portafolio óptimo (ORP) es el que da la CAL más empinada.`}]});
def("cov2",5,"Diversificación","Covarianza y correlación con escenarios",(o={})=>{
  const p=o.p??P(SC),a=o.a??[R(.08,.16,.01),R(.2,.36,.01),R(-.15,-.05,.01)],b=o.b??[R(.06,.1,.01),R(-.08,0,.01),R(.12,.22,.01)];
  const Ea=p.reduce((t,x,k)=>t+x*a[k],0),Eb=p.reduce((t,x,k)=>t+x*b[k],0),cv=p.reduce((t,x,k)=>t+x*(a[k]-Ea)*(b[k]-Eb),0),
    sa=Math.sqrt(p.reduce((t,x,k)=>t+x*(a[k]-Ea)**2,0)),sb=Math.sqrt(p.reduce((t,x,k)=>t+x*(b[k]-Eb)**2,0)),rho=cv/(sa*sb),k=o.k??P([0,1]);
  const dat=`Escenarios: soft landing (prob. ${pc(p[0],0)}), aceleración (${pc(p[1],0)}) y recesión (${pc(p[2],0)}). Acción cíclica A: ${a.map(x=>pc(x,0)).join(" / ")}; acción defensiva B: ${b.map(x=>pc(x,0)).join(" / ")}.`;
  if(k===0)return[{q:`${dat} ¿Cuál es la covarianza entre A y B?`,...mc(cv,[-cv,p.reduce((t,x,k)=>t+x*a[k]*b[k],0),cv/3],x=>nf(x*1e4,1)+" (%²)"),num:{v:cv*1e4,tol:.6,unit:"%²"},
    exp:`E[A] = ${pc(Ea,2)}, E[B] = ${pc(Eb,2)}. Cov = Σ p·(A − E[A])(B − E[B]) = ${p.map((x,k)=>`${pc(x,0)}×(${nf((a[k]-Ea)*100,2)})×(${nf((b[k]-Eb)*100,2)})`).join(" + ")} = <b>${nf(cv*1e4,1)} %²</b> (= ${pc(cv,2)} en decimales). Negativa: cuando A está arriba de su media, B está abajo.`}];
  return[{q:`${dat} ¿Cuál es el coeficiente de correlación entre A y B?`,...mc(rho,[-rho,cv/(sa+sb)*10,rho/2],x=>nf(x,2)),num:{v:rho,tol:.011,unit:""},
    exp:`Cov = ${nf(cv*1e4,1)} %²; σ<sub>A</sub> = ${pc(sa,1)}; σ<sub>B</sub> = ${pc(sb,1)}. ρ = Cov/(σ<sub>A</sub>·σ<sub>B</sub>) = <b>${nf(rho,2)}</b>. Entre −1 y 1: a diferencia de la covarianza, se puede comparar entre pares de activos.`}]});
def("annual",5,"Riesgo y retorno","Retornos logarítmicos y anualización",(o={})=>{
  const k=o.k??P([0,1]);
  if(k===0){const p0=o.p0??R(80,400,.01),p1=o.p1??+(p0*P([R(.85,.98,.001),R(1.02,1.15,.001)])).toFixed(2),v=Math.log(p1/p0);
    return[{q:`Un ETF cerró el mes anterior a $${nf(p0,2)} y este mes a $${nf(p1,2)} (sin dividendos). ¿Cuál es el retorno logarítmico mensual?`,...mc(v,[p1/p0-1+(Math.abs(p1/p0-1-v)<5e-5?.001:0),Math.log(p0/p1),(p1-p0)/p1],x=>pc(x,2)),num:pnum(v,.011),
      exp:`r = ln(P<sub>t</sub>/P<sub>t−1</sub>) = ln(${nf(p1,2)}/${nf(p0,2)}) = <b>${pc(v,2)}</b>. Es casi igual al retorno simple (${pc(p1/p0-1,2)}) para variaciones chicas; los log se suman en el tiempo.`}]}
  const m=o.m??R(.004,.015,.0005),sd=o.sd??R(.03,.09,.001),w=o.w??P([0,1]),v=w?sd*Math.sqrt(12):m*12;
  return[{q:`Con retornos mensuales, la media es ${pc(m,2)} y el desvío estándar ${pc(sd,2)}. ¿Cuál es ${w?"la volatilidad anual":"el retorno medio anual"}?`,...mc(v,w?[sd*12,sd*Math.sqrt(252),sd]:[m*Math.sqrt(12),Math.pow(1+m,12)-1+.002,m],x=>pc(x,2)),num:pnum(v,.02),
    exp:w?`La varianza escala con el tiempo; el desvío, con la raíz: σ<sub>anual</sub> = σ<sub>mensual</sub> × √12 = ${pc(sd,2)} × 3,464 = <b>${pc(v,2)}</b>. (Con datos diarios: × √252.)`:`La media escala con el tiempo: ${pc(m,2)} × 12 = <b>${pc(v,2)}</b> (×252 con datos diarios).`}]});
def("var",5,"VaR","VaR paramétrico (complemento)",(o={})=>{
  const V=o.V??P([1e6,5e6,1e7]),s=o.s??R(.15,.45,.01),d=o.d??P([1,10,20]),c=o.c??P([[.95,1.645],[.99,2.326]]),v=c[1]*s*Math.sqrt(d/252)*V,c2=c[0]===.95?2.326:1.645;
  return[{q:`Cartera de ${mon(V,0)} con volatilidad anual ${pc(s,0)} (retorno medio ≈ 0, normal, 252 días hábiles). ¿Cuál es el VaR a ${d} día${d>1?"s":""} con ${pc(c[0],0)} de confianza?`,
    ...mc(v,[c[1]*s*d/252*V,c[1]*s*V,c2*s*Math.sqrt(d/252)*V],x=>mon(x,0)),num:{v,tol:Math.max(1,v*2e-3),unit:"$"},
    exp:`σ del horizonte = ${pc(s,0)} × √(${d}/252) = ${pc(s*Math.sqrt(d/252),3)}. VaR = z × σ × valor = ${c[1]} × ${pc(s*Math.sqrt(d/252),3)} × ${mon(V,0)} = <b>${mon(v,0)}</b>.<br>Lectura: con ${pc(c[0],0)} de confianza no perdés más que eso en ${d} día${d>1?"s":""}; no dice cuánto perdés en el ${pc(1-c[0],0)} restante.`}]});


/* ───────── Versión exigente: la misma pregunta con un detalle más (como pasó en el final de FOS) ───────── */
const H={};
const MDm=(D,y,m)=>D/(1+y/m);
H.tnaTea=o=>{const a=P([[12,"mensual"],[2,"semestral"],[365,"diaria"]]),b=P(CAP.filter(c=>c[0]!==a[0]&&c[0]!==365)),j=R(.2,.6,.01),
  v=b[0]*(Math.pow(1+j/a[0],a[0]/b[0])-1),tea=Math.pow(1+j/a[0],a[0])-1;
  return[{q:`Un banco ofrece una TNA del ${pc(j,0)} con capitalización ${a[1]}. Otro te pide la tasa como TNA con capitalización ${b[1]}. ¿Qué TNA ${b[1]} es <b>equivalente</b>?`,
   ...mc(v,[j,tea,b[0]*(Math.pow(1+j/a[0],b[0]/a[0])-1)],x=>pc(x)),num:pnum(v),
   exp:`Paso intermedio: llevar todo a TEA. TEA = (1 + ${pc(j,0)}/${a[0]})<sup>${a[0]}</sup> − 1 = ${pc(tea)}.<br>Después despejar la TNA de la otra capitalización: ${b[0]} × [(1 + TEA)<sup>1/${b[0]}</sup> − 1] = <b>${pc(v)}</b>.<br>Las TNA no se comparan entre sí si capitalizan distinto.`}]};
H.teaTna=o=>{const i=R(.2,.8,.01),d=P([30,45,60,90,120]),v=Math.pow(1+i,d/365)-1;
  return[{q:`La TEA de una inversión es ${pc(i,0)}. ¿Qué rendimiento efectivo obtenés en un plazo de ${d} días (base 365)?`,
   ...mc(v,[i*d/365,i*d/360,Math.pow(1+i,d/360)-1],x=>pc(x,3)),num:pnum(v,.005),
   exp:`Una tasa <b>efectiva</b> se lleva a otro plazo componiendo, no proporcionalmente: (1 + ${pc(i,0)})<sup>${d}/365</sup> − 1 = <b>${pc(v,3)}</b>.<br>Proporcional (${pc(i*d/365,3)}) sobrestima: eso se hace con una tasa <i>nominal</i>.`}]};
H.continua=o=>{const i=R(.05,.6,.01),C=P([100000,250000,1000000]),T=P([.5,1,2]),rc=Math.log(1+i),v=C*Math.exp(rc*T);
  return[{q:`Un banco paga una TEA del ${pc(i,0)}. Otro ofrece <b>la misma</b> rentabilidad, pero expresada como tasa con capitalización continua. ¿Cuál es esa tasa continua?`,
   ...mc(rc,[i,Math.exp(i)-1,12*(Math.pow(1+i,1/12)-1)],x=>pc(x)),num:pnum(rc),
   exp:`e<sup>r</sup> = 1 + TEA ⇒ r = ln(1 + ${pc(i,0)}) = <b>${pc(rc)}</b>. Siempre menor que la TEA. (Con ${mon(C,0)} durante ${nf(T,1)} años tendrías ${mon(v)} en cualquiera de los dos.)`}]};
H.unDia=o=>{const p=P([100,250,1000]),j=R(.2,.6,.05),fer=P([0,1]),d=3+fer,v=p*(1+j*d/365);
  return[{q:`Hoy es viernes. Un activo vale ${mon(p,0)} y la TNA de caución es ${pc(j,0)}.${fer?" El lunes es feriado.":""} ¿Qué precio esperás para el próximo día hábil (arbitraje con la tasa)?`,
   ...mc(v,[p*(1+j/365),p*(1+j*d/360),p*(1+j*(d-1)/365)],x=>mon(x)),num:{v,tol:.01,unit:"$"},
   exp:`La caución que tomás el viernes vence el próximo hábil (${fer?"martes":"lunes"}): son <b>${d} días corridos</b> de interés. Precio = ${mon(p,0)} × (1 + ${pc(j,0)} × ${d}/365) = <b>${mon(v)}</b>.<br>Trampa: tomar un solo día.`}]};
H.directo=o=>{const j=R(.25,.5,.01),d=P([30,60,90]),dir=j*d/360,tea=Math.pow(1+dir,365/d)-1;
  return[{q:`Un plazo fijo a ${d} días paga una TNA del ${pc(j)} <b>base 360</b>, y lo renovás siempre igual. ¿Cuál es la TEA (año de 365 días)?`,
   ...mc(tea,[Math.pow(1+j*d/365,365/d)-1,Math.pow(1+dir,360/d)-1,j],x=>pc(x)),num:pnum(tea),
   exp:`Directo = ${pc(j)} × ${d}/<b>360</b> = ${pc(dir,3)}. El año sigue teniendo 365 días, así que renovás 365/${d} veces: TEA = (1 + ${pc(dir,3)})<sup>365/${d}</sup> − 1 = <b>${pc(tea)}</b>.<br>Dos detalles distintos: base de la tasa (360) y cantidad de renovaciones (365/${d}).`}]};
H.bey=o=>{const b=R(.05,.5,.01),v=Math.pow(1+b/2,2)-1;
  return[{q:`Un Treasury cotiza a una TIR de ${pc(b,0)} expresada como Bond Equivalent Yield. ¿Cuál es la TIR efectiva anual?`,
   ...mc(v,[b,2*(Math.sqrt(1+b)-1),Math.exp(b)-1],x=>pc(x)),num:pnum(v),
   exp:`La BEY es una TNA con capitalización semestral: TEA = (1 + ${pc(b,0)}/2)² − 1 = <b>${pc(v)}</b>. Es el camino inverso del ejercicio habitual.`}]};
H.zeroIssue=o=>{const M=P([50,100,200]),n=P([1,2,3]),r=R(.05,.15,.005),f=P([.005,.01,.015]),p=100/Math.pow(1+r,n),N=M*1e6/(p*(1-f)),N0=M*1e6/p;
  return[{q:`Necesitás recaudar <b>netos</b> US$ ${M} millones. Emitís bonos cupón cero a ${n} año${n>1?"s":""}, VN 100, que el mercado descuenta al ${pc(r,1)} anual. El colocador cobra una comisión de ${pc(f,1)} sobre lo recaudado. ¿Cuántos bonos tenés que vender?`,
   ...mc(N,[N0,N0*(1+f),M*1e6/100/(1-f)],x=>nf(x,0)+" bonos"),num:{v:N,tol:Math.max(5,N*2e-4),unit:"bonos"},
   exp:`Precio = 100/(1 + ${pc(r,1)})<sup>${n}</sup> = ${nf(p,4)}. Neto por bono = ${nf(p,4)} × (1 − ${pc(f,1)}) = ${nf(p*(1-f),4)}.<br>Bonos = ${nf(M*1e6,0)} / ${nf(p*(1-f),4)} = <b>${nf(N,0)}</b>. Sin la comisión serían ${nf(N0,0)}; multiplicar por (1 + f) da ${nf(N0*(1+f),0)}, que no alcanza.`}]};
H.bond1y=o=>{const c=P([.06,.08,.1]),T=P([1,1.5,2]),y=R(.06,.16,.005),cf=c/2*100;let v=0,ve=0;
  for(let t=.5;t<=T+1e-9;t+=.5){const f=cf+(Math.abs(t-T)<1e-9?100:0);v+=f/Math.pow(1+y/2,2*t);ve+=f/Math.pow(1+y,t)}
  return[{q:`Querés valuar un bono a ${nf(T,1)} año${T>1?"s":""} con cupones semestrales de $${nf(cf,0)} y $100 al vencimiento. Un Treasury de igual plazo rinde ${pc(y,1)} <b>expresado como BEY</b> (TNA semestral). ¿Cuánto vale tu bono?`,
   ...mc(v,[ve,(cf*2*T+100)/Math.pow(1+y,T),100*(1+c)/(1+y)],x=>mon(x)),num:{v,tol:.02,unit:"$"},
   exp:`BEY ${pc(y,1)} ⇒ tasa semestral ${pc(y/2,2)}. Descontás cada flujo por semestres: Σ flujo/(1 + ${pc(y/2,2)})<sup>semestre</sup> = <b>${mon(v)}</b>.<br>Si usaras ${pc(y,1)} como efectiva anual daría ${mon(ve)}: el dato es el mismo, la convención cambia el precio.`}]};
H.cleanDirty=o=>{const c=P([.05,.06,.08,.1]),R0=P([80,75,60,50]),fer=P([0,1]),lag=P([1,2]);
  let last=new Date(Date.UTC(P([2025,2026]),Math.floor(Math.random()*12),1+Math.floor(Math.random()*28))),tr=addD(last,R(20,160));
  while(tr.getUTCDay()!==5)tr=addD(tr,1);
  let st=tr,h=0,fd2=null;while(h<lag){st=addD(st,1);const wd=st.getUTCDay();if(wd===0||wd===6)continue;if(fer&&!fd2){fd2=st;continue}h++}
  const days=d360(last,st),acc=R0*c*days/360,dirty=R(R0*.95,R0*1.1,.5),v=dirty-acc,naive=addD(tr,lag),w1=dirty-R0*c*d360(last,naive)/360,w2=dirty-100*c*days/360,w3=dirty-R0*c*d360(last,tr)/360;
  return[{q:`Bono amortizable: valor residual $${R0} cada 100 VN, cupón ${pc(c,0)} anual pagadero semestralmente sobre el residual, base 30/360. Último pago: ${fd(last)}. Concertás el <b>viernes</b> ${fd(tr)} con liquidación T+${lag}${fer?`; el ${DIA[fd2.getUTCDay()]} ${fd(fd2)} es <b>feriado</b>`:""}. Precio sucio: $${nf(dirty,2)}. ¿Precio limpio?`,
   ...mc(v,[w1,w2,w3],x=>mon(x)),num:{v,tol:.011,unit:"$"},
   exp:`T+${lag} cuenta días <b>hábiles</b>: saltás el fin de semana${fer?" y el feriado":""} ⇒ liquida el ${DIA[st.getUTCDay()]} ${fd(st)}. Días 30/360 desde ${fd(last)}: ${days}.<br>Corridos sobre el <b>residual</b>: ${R0} × ${pc(c,0)} × ${days}/360 = ${nf(acc,4)}. Clean = ${nf(dirty,2)} − ${nf(acc,4)} = <b>${mon(v)}</b>.<br>Sumar ${lag} día${lag>1?"s":""} corrido${lag>1?"s":""} da ${mon(w1)}; calcular sobre 100 da ${mon(w2)}.`}]};
H.mdConv=o=>{const m=P([1,2]),y=R(.04,.14,.005),D=R(2,9,.05),MD=MDm(D,y,m),bp=P([25,50,75,100,-50,-100]),p=R(80,120,.5),C=R(20,90,.05),dy=bp/1e4,
  d1=-MD*dy,d2=d1+.5*C*dy*dy,np=p*(1+d2),w1=-D*dy,s=bp>0?"sube":"baja";
  const dat=`Un bono tiene duration <b>de Macaulay</b> ${nf(D,2)} años, TIR ${pc(y,1)} ${m===1?"efectiva anual":"(TNA con capitalización semestral)"}, convexidad ${nf(C,2)} y precio $${nf(p,2)}. La TIR ${s} ${Math.abs(bp)} pb.`,
   pre=`Primero la modified: MD = D/(1 + y${m===2?"/2":""}) = ${nf(D,2)}/${nf(1+y/m,4)} = ${nf(MD,3)}.<br>`;
  return[{q:`${dat} Usando solo la duration, ¿cambio porcentual del precio?`,...mc(d1,[w1,-MDm(D,y,1)*dy,-d1],x=>(x>0?"+":"")+pc(x)),num:pnum(d1),
    exp:pre+`%ΔP ≈ −MD × Δy = −${nf(MD,3)} × ${nf(dy*100,2)}% = <b>${(d1>0?"+":"")+pc(d1)}</b>. Usar la Macaulay directamente da ${pc(w1)}.`},
   {q:`${dat} Usando duration y convexidad, ¿nuevo precio?`,...mc(np,[p*(1+w1+.5*C*dy*dy),p*(1+d1),p*(1+d1+C*dy*dy)],x=>mon(x)),num:{v:np,tol:.011,unit:"$"},
    exp:pre+`%ΔP ≈ ${pc(d1,3)} + ½ × ${nf(C,2)} × (${nf(dy,4)})² = ${pc(d2,3)} ⇒ <b>${mon(np)}</b>.`}]};
H.dv01=o=>{const p=R(60,120,.5),y=R(.04,.14,.005),D=R(1,9,.05),MD=MDm(D,y,1),VN=P([100000,500000,1000000]),R0=P([80,75,60,50]),v=MD*p/100*VN*R0/100*1e-4;
  return[{q:`Tenés VN ${nf(VN,0)} de un bono que ya amortizó: valor residual $${R0} cada 100 VN. Cotiza a $${nf(p,2)} cada 100 de <b>valor residual</b>. Duration de Macaulay ${nf(D,2)}, TIR efectiva ${pc(y,1)}. ¿DV01 de la posición?`,
   ...mc(v,[D*p/100*VN*R0/100*1e-4,MD*p/100*VN*1e-4,MD*p*VN*R0/100*1e-4],x=>mon(x)),num:{v,tol:Math.max(.01,v*1e-3),unit:"$"},
   exp:`Dos detalles: (1) MD = ${nf(D,2)}/(1 + ${pc(y,1)}) = ${nf(MD,3)}; (2) valor de mercado = VN × residual × precio = ${nf(VN,0)} × ${R0/100} × ${nf(p/100,4)} = ${mon(VN*R0/100*p/100)}.<br>DV01 = ${nf(MD,3)} × ${mon(VN*R0/100*p/100)} × 0,0001 = <b>${mon(v)}</b>.`}]};
H.dv01Hedge=o=>{const pa=R(100,500,.1),pb=R(100,300,.1),y1=R(.02,.12,.005),y2=R(.03,.14,.005),Da=R(.2,.8,.01),Db=R(.8,2,.01),ma=MDm(Da,y1,1),mb=MDm(Db,y2,1),
  va=P([500000,1000000]),ya=P([50,75,100]),yb=P([125,150,200]),N=ma*pa*va*ya/(mb*pb*yb),Nw=Da*pa*va*ya/(Db*pb*yb);
  return[{q:`Estás largo VN ${nf(va,0)} del bono A (precio $${nf(pa,1)} c/100 VN, duration <b>Macaulay</b> ${nf(Da,2)}, TIR ${pc(y1,1)}). Esperás que su TIR baje ${ya} pb y la de B (precio $${nf(pb,1)}, Macaulay ${nf(Db,2)}, TIR ${pc(y2,1)}) baje ${yb} pb. ¿Qué posición tomás en B para inmunizar?`,
   ...mc("Vender "+nf(N,0)+" VN",["Vender "+nf(Nw,0)+" VN","Comprar "+nf(N,0)+" VN","Vender "+nf(ma*pa*va/(mb*pb),0)+" VN"],x=>x),num:{v:N,tol:Math.max(10,N*2e-3),unit:"VN"},
   exp:`MD<sub>A</sub> = ${nf(Da,2)}/${nf(1+y1,3)} = ${nf(ma,4)}; MD<sub>B</sub> = ${nf(Db,2)}/${nf(1+y2,3)} = ${nf(mb,4)}.<br>VN<sub>B</sub> = MD<sub>A</sub>·P<sub>A</sub>·VN<sub>A</sub>·Δy<sub>A</sub> / (MD<sub>B</sub>·P<sub>B</sub>·Δy<sub>B</sub>) = <b>${nf(N,0)}</b> vendidos. Con las Macaulay sin convertir: ${nf(Nw,0)}.`}]};
H.paridad=o=>{const R0=P([100,75,50]),c=P([.04,.05,.07,.09]),days=R(15,170),acc=R0*c*days/360,cl=R(R0*.6,R0*1.08,.25),VT=R0+acc,v=(cl+acc)/VT;
  return[{q:`Bono con valor residual $${R0} cada 100 VN, cupón ${pc(c,0)} anual sobre el residual, ${days} días (30/360) desde el último pago. Cotiza <b>limpio</b> a $${nf(cl,2)}. ¿Cuál es su paridad?`,
   ...mc(v,[cl/VT,cl/R0,(cl+acc)/100],x=>pc(x)),num:pnum(v,.05),
   exp:`Corridos = ${R0} × ${pc(c,0)} × ${days}/360 = ${nf(acc,3)}. Sucio = ${nf(cl,2)} + ${nf(acc,3)} = ${nf(cl+acc,3)}. Valor técnico = ${nf(VT,3)}.<br>Paridad = sucio / VT = <b>${pc(v)}</b>. (Equivale a limpio/residual = ${pc(cl/R0)} solo si no hubiera corridos.)`}]};
H.cer=o=>{const c0=R(200,400,.01),k=R(1.3,4,.01),c1=+(c0*k).toFixed(2),cup=P([.01,.02,.04]),days=R(20,160),R0=P([75,50,25]),adj=R0*c1/c0,acc=adj*cup*days/360,v=adj+acc;
  return[{q:`Un bono CER (CER de emisión ${nf(c0,2)}) ya amortizó: le queda un residual de ${R0}% del VN. Paga cupón real ${pc(cup,0)} anual (30/360) sobre el residual ajustado. CER aplicable hoy ${nf(c1,2)}; ${days} días desde el último cupón. ¿Valor técnico cada 100 VN original?`,
   ...mc(v,[100*c1/c0*(1+cup*days/360),adj,R0*(1+cup*days/360)],x=>nf(x,2)),num:{v,tol:.02,unit:""},
   exp:`Residual ajustado = ${R0} × ${nf(c1,2)}/${nf(c0,2)} = ${nf(adj,3)}. Corridos = ${nf(adj,3)} × ${pc(cup,0)} × ${days}/360 = ${nf(acc,3)}.<br>VT = <b>${nf(v,2)}</b>. Olvidarse de la amortización da ${nf(100*c1/c0*(1+cup*days/360),2)}.`}]};
H.fwdCont=o=>{const t1=P([90,180]),t2=2*t1,e1=R(.04,.4,.005),e2=+(e1+R(-.02,.04,.0025)).toFixed(4),r1=Math.log(1+e1),r2=Math.log(1+e2),F=(r2*t2-r1*t1)/(t2-t1),Fw=(e2*t2-e1*t1)/(t2-t1);
  return[{q:`Las tasas a ${t1} y ${t2} días son ${pc(e1,2)} y ${pc(e2,2)}, expresadas como <b>TEA</b>. ¿Cuál es la forward entre el día ${t1} y el ${t2}, expresada como tasa continua?`,
   ...mc(F,[Fw,Math.exp(F)-1,(r1+r2)/2],x=>pc(x)),num:pnum(F),
   exp:`Primero a continuas: r = ln(1 + TEA) ⇒ ${pc(r1)} y ${pc(r2)}.<br>F = (${pc(r2)}×${t2} − ${pc(r1)}×${t1})/${t2-t1} = <b>${pc(F)}</b> (como TEA: ${pc(Math.exp(F)-1)}). Aplicar la fórmula continua a las TEA da ${pc(Fw)}.`}]};
H.defaultProb=o=>{const T=P([2,3,5]),rf=R(.01,.05,.005),REC=P([.2,.3,.4]),h=R(.02,.12,.005),pi=1-Math.pow(1-h,T),p=((1-pi)+pi*REC)*100/Math.pow(1+rf,T),tir=Math.pow(100/p,1/T)-1;
  return[{q:`Un cupón cero a ${T} años vale $${nf(p,2)} (VN 100, TIR ${pc(tir)}). Tasa libre ${pc(rf,1)}, recupero ${pc(REC,0)}. Con neutralidad al riesgo y probabilidad de default <b>constante cada año</b>, ¿cuál es la probabilidad <b>anual</b> de default?`,
   ...mc(h,[pi,pi/T,(tir-rf)/(1-REC)],x=>pc(x)),num:pnum(h,.05),
   exp:`Acumulada: ${nf(p,2)} × (1 + ${pc(rf,1)})<sup>${T}</sup> = 100 − π(100 − ${nf(REC*100,0)}) ⇒ π = ${pc(pi)}.<br>Sobrevivir ${T} años: (1 − h)<sup>${T}</sup> = 1 − π ⇒ h = 1 − (1 − ${pc(pi)})<sup>1/${T}</sup> = <b>${pc(h)}</b>. Dividir por ${T} (${pc(pi/T)}) es la aproximación lineal.`}]};
H.roe=o=>{const a=R(.08,.25,.01),i=R(.03,.12,.005),da=P([.2,.25,.4,.5,.6]),L=da/(1-da),t=o.t??P([0,.25,.35]),v=(a+L*(a-i))*(1-t),w=(a+da*(a-i))*(1-t);
  return[{q:`Una empresa tiene ROA ${pc(a,0)}, paga ${pc(i,1)} sobre su deuda y su deuda representa el ${pc(da,0)} de los <b>activos</b>.${t?` Impuestos: ${pc(t,0)}.`:" Ignorá impuestos."} ¿Cuál es el ROE?`,
   ...mc(v,[w,a*(1-t),(a+(1/da)*(a-i))*(1-t)],x=>pc(x,1)),num:pnum(v,.06),
   exp:`La fórmula usa D/E, no D/A: D/E = ${pc(da,0)}/(1 − ${pc(da,0)}) = ${nf(L,3)}.<br>ROE = [${pc(a,0)} + ${nf(L,3)} × (${pc(a,0)} − ${pc(i,1)})] × (1 − ${pc(t,0)}) = <b>${pc(v,1)}</b>. Con D/A directo daría ${pc(w,1)}.`}]};
H.gordon=o=>{let rf,b,mrp,ke,roe,pay,g,eps;do{rf=R(.02,.05,.005);b=R(.6,1.4,.05);mrp=R(.04,.07,.005);ke=rf+b*mrp;roe=R(.08,.2,.01);pay=P([.4,.5,.6,.7]);g=roe*(1-pay);eps=R(2,8,.1)}while(ke-g<.02);
  const D=eps*pay,v=D*(1+g)/(ke-g);
  return[{q:`Una acción acaba de ganar $${nf(eps,2)} por acción y reparte el ${pc(pay,0)} como dividendo. ROE estable ${pc(roe,0)}. Tasa libre ${pc(rf,1)}, beta ${nf(b,2)}, prima de mercado ${pc(mrp,1)}. ¿Valor por Gordon?`,
   ...mc(v,[D/(ke-g),eps*(1+g)/(ke-g),D*(1+roe*pay)/(ke-roe*pay)],x=>mon(x)),num:{v,tol:.02,unit:"$"},
   exp:`k<sub>e</sub> (CAPM) = ${pc(rf,1)} + ${nf(b,2)} × ${pc(mrp,1)} = ${pc(ke)}. g = ROE × retención = ${pc(roe,0)} × ${pc(1-pay,0)} = ${pc(g)}. D<sub>0</sub> = ${nf(eps,2)} × ${pc(pay,0)} = ${nf(D,3)}.<br>P = ${nf(D,3)} × (1 + ${pc(g)}) / (${pc(ke)} − ${pc(g)}) = <b>${mon(v)}</b>. Errores: usar D<sub>0</sub>, descontar las ganancias en vez del dividendo, o g = ROE × payout.`}]};
H.scen=o=>{const p=P(SC),P0=P([50,80,100,120,150,200]),Dv=P([0,1,2,3]);let rb,rg,rm,rf,E;
  do{rb=R(.05,.18,.01);rg=+(rb+R(.03,.15,.01)).toFixed(2);rm=R(-.2,0,.01);rf=R(.01,.05,.005);E=p[0]*rb+p[1]*rg+p[2]*rm}while(E-rf<.02);
  const px=r=>nf(+(P0*(1+r)-Dv).toFixed(2),2);
  return G.scen.make({p,rb,rg,rm,rf,dat:`La acción A vale hoy $${P0}. En un año${Dv?` paga un dividendo de $${Dv} y`:""} su precio será: escenario base (prob. ${pc(p[0],0)}) $${px(rb)}, bueno (${pc(p[1],0)}) $${px(rg)}, malo (${pc(p[2],0)}) $${px(rm)}.`,
    pre:`Primero los retornos: r = (P<sub>1</sub>${Dv?" + D":""} − P<sub>0</sub>)/P<sub>0</sub> ⇒ ${pc(rb,0)}, ${pc(rg,0)} y ${pc(rm,0)}${Dv?" (el dividendo es parte del retorno)":""}.<br>`})};
H.port2=o=>{const w=R(.2,.8,.1),s1=R(.1,.3,.01),s2=R(.15,.45,.01),rho=R(-.5,.9,.05),cv=+(rho*s1*s2).toFixed(4),w2=1-w,v=Math.sqrt(w*w*s1*s1+w2*w2*s2*s2+2*w*w2*cv);
  return[{q:`Cartera: ${pc(w,0)} en A (σ ${pc(s1,0)}) y ${pc(w2,0)} en B (σ ${pc(s2,0)}). La <b>covarianza</b> entre A y B es ${nf(cv,4)}. ¿Volatilidad de la cartera?`,
   ...mc(v,[Math.sqrt(Math.max(0,w*w*s1*s1+w2*w2*s2*s2+2*w*w2*cv*s1*s2)),w*s1+w2*s2,Math.sqrt(w*w*s1*s1+w2*w2*s2*s2+w*w2*cv)],x=>pc(x)),num:pnum(v,.03),
   exp:`Con la covarianza no multiplicás por los desvíos: σ<sub>p</sub>² = w²σ<sub>A</sub>² + (1−w)²σ<sub>B</sub>² + 2w(1−w)·Cov = ${nf(v*v,5)} ⇒ σ<sub>p</sub> = <b>${pc(v)}</b>.<br>(ρ implícito = ${nf(cv/(s1*s2),2)}.) Tratar la covarianza como si fuera ρ es el error típico.`}]};
H.var=o=>{const V=P([1e6,5e6,1e7]);let r=[];for(let k=0;k<20;k++)r.push(R(-.04,.035,.001));r[Math.floor(Math.random()*20)]=R(-.07,-.045,.001);
  const s=r.slice().sort((a,b)=>a-b),q=s[0]+.95*(s[1]-s[0]),v=-q*V;
  return[{q:`Estas son las últimas 20 variaciones diarias de una cartera de ${mon(V,0)}: ${r.map(x=>pc(x,1)).join("; ")}. ¿VaR histórico diario al 95%, con el percentil de Excel (PERCENTIL.INC, interpola)?`,
   ...mc(v,[-s[0]*V,-s[1]*V,-(s[0]+s[1])/2*V],x=>mon(x,0)),num:{v,tol:Math.max(1,v*3e-3),unit:"$",alt:[-s[0]*V,-s[1]*V]},
   exp:`Ordenás de menor a mayor: ${s.slice(0,3).map(x=>pc(x,1)).join(", ")}… PERCENTIL.INC ubica el 5% en la posición (n − 1)·0,05 + 1 = 1,95: entre la peor (${pc(s[0],1)}) y la segunda (${pc(s[1],1)}).<br>Percentil = ${pc(s[0],1)} + 0,95 × (${pc(s[1],1)} − ${pc(s[0],1)}) = ${pc(q,3)} ⇒ VaR = <b>${mon(v,0)}</b>.<br>Con 20 datos la convención pesa: la peor da ${mon(-s[0]*V,0)} y la segunda ${mon(-s[1]*V,0)}. Si el enunciado no la aclara, explicá cuál usás.`}]};
H.beta=o=>{const rho=R(.3,.9,.05),si=R(.2,.5,.01),sm=R(.12,.25,.01),v=rho*si/sm;
  return[{q:`La correlación entre la acción A y el mercado es ${nf(rho,2)}; la volatilidad de A es ${pc(si,0)} y la del mercado ${pc(sm,0)}. ¿Beta de A?`,
   ...mc(v,[rho,rho*sm/si,si/sm],x=>nf(x,2)),num:{v,tol:.011,unit:""},
   exp:`Cov = ρ·σ<sub>A</sub>·σ<sub>M</sub> ⇒ β = Cov/σ<sub>M</sub>² = ρ·σ<sub>A</sub>/σ<sub>M</sub> = ${nf(rho,2)} × ${pc(si,0)}/${pc(sm,0)} = <b>${nf(v,2)}</b>. La correlación sola no es beta.`}]};
H.capm=o=>{const rf=R(.02,.05,.0025),mrp=R(.04,.07,.0025),w=R(.2,.8,.1),b1=R(.4,1,.05),b2=R(1.1,1.8,.05),bp=w*b1+(1-w)*b2,v=rf+bp*mrp;
  return[{q:`Tu cartera tiene ${pc(w,0)} en una acción con beta ${nf(b1,2)} y el resto en otra con beta ${nf(b2,2)}. Tasa libre ${pc(rf)} y <b>prima de mercado</b> ${pc(mrp)}. ¿Retorno requerido de la cartera?`,
   ...mc(v,[rf+bp*(mrp-rf),rf+(b1+b2)/2*mrp,bp*mrp],x=>pc(x)),num:pnum(v),
   exp:`β<sub>p</sub> = ${pc(w,0)} × ${nf(b1,2)} + ${pc(1-w,0)} × ${nf(b2,2)} = ${nf(bp,3)}. El dato ya es la <i>prima</i> (E[r<sub>M</sub>] − r<sub>f</sub>): no restes r<sub>f</sub> otra vez.<br>E[r] = ${pc(rf)} + ${nf(bp,3)} × ${pc(mrp)} = <b>${pc(v)}</b>.`}]};
H.cal=o=>{const rf=R(.02,.04,.005),rb=+(rf+R(.01,.03,.005)).toFixed(3),E=R(.08,.14,.005),s=R(.1,.25,.01),w=R(1.2,1.6,.1),v=w*E+(1-w)*rb;
  return[{q:`Ponés ${pc(w,0)} de tu capital en un portafolio riesgoso (E[r] ${pc(E,1)}, σ ${pc(s,0)}). Prestar te rinde ${pc(rf,1)}, pero <b>endeudarte cuesta ${pc(rb,1)}</b>. ¿Retorno esperado de tu cartera?`,
   ...mc(v,[w*E+(1-w)*rf,w*E,E],x=>pc(x,2)),num:pnum(v,.03),
   exp:`Con w &gt; 1 te financiás: el ${pc(w-1,0)} prestado cuesta ${pc(rb,1)}, no ${pc(rf,1)}.<br>E[r] = ${pc(w,0)} × ${pc(E,1)} − ${pc(w-1,0)} × ${pc(rb,1)} = <b>${pc(v,2)}</b>. Por eso la CAL se quiebra en el ORP: a la derecha tiene menos pendiente.`}]};
H.annual=o=>{let m,rf;do{m=R(.0002,.0008,.00005);rf=R(.02,.05,.005)}while(m*252-rf<.02);const sd=R(.008,.02,.0005),Ea=m*252,Sa=sd*Math.sqrt(252),v=(Ea-rf)/Sa;
  return[{q:`Con log-retornos <b>diarios</b>, la media es ${pc(m,3)} y el desvío ${pc(sd,2)}. Tasa libre anual ${pc(rf,1)}. ¿Sharpe <b>anual</b>?`,
   ...mc(v,[(Ea-rf)/(sd*252),(m-rf)/sd,Ea/Sa],x=>nf(x,2)),num:{v,tol:.011,unit:""},
   exp:`Anualizás cada parte: media × 252 = ${pc(Ea,2)}; desvío × √252 = ${pc(Sa,2)}.<br>Sharpe = (${pc(Ea,2)} − ${pc(rf,1)})/${pc(Sa,2)} = <b>${nf(v,2)}</b>. No mezclés la r<sub>f</sub> anual con datos diarios.`}]};

/* ───────── Parte B: ejercicios de desarrollo (formato del final, 15 puntos cada uno) ───────── */
function parteB1(o={}){
  const A={n:"T"+P(["5","2","3"])+"X"+P(["4","5","6"]),p:o.pa??R(150,500,.1),y:o.ya0??R(-.02,.05,.001),md:o.ma??R(.2,.5,.01)},
    B={n:"TZX"+P(["26","27","28"]),p:o.pb??R(120,300,.1),y:o.yb0??+(A.y+R(.01,.06,.001)).toFixed(3),md:o.mb??R(.65,1.5,.01)},
    VA=o.va??1000000,da=o.da??P([50,75,100]),db=o.db??P([125,150,200]),N=A.md*A.p*VA*da/(B.md*B.p*db),
    ra=o.ra??P([25,50,75,100]),rb=o.rb??P([75,100,150,200,250]),pl=A.md*A.p/100*VA*ra/1e4-B.md*B.p/100*N*rb/1e4;
  const fa=x=>(x<0?"−":"+")+mon(Math.abs(x),0);
  return{t:"Ejercicio 1 · Bonos CER, curva y DV01",
    intro:o.lv===2?`Dos bonos ajustables por CER: <b>${A.n}</b> (corto) precio $${nf(A.p,1)} c/100 VN, TIR real ${pc(A.y,1)}, duration <b>de Macaulay</b> ${nf(A.md*(1+A.y),3)}; <b>${B.n}</b> (largo) precio $${nf(B.p,1)}, TIR real ${pc(B.y,1)}, Macaulay ${nf(B.md*(1+B.y),3)}. (TIR efectivas anuales.)`:`Dos bonos ajustables por CER: <b>${A.n}</b> (corto) precio $${nf(A.p,1)} c/100 VN, TIR real ${pc(A.y,1)}, modified duration ${nf(A.md,2)}; <b>${B.n}</b> (largo) precio $${nf(B.p,1)}, TIR real ${pc(B.y,1)}, MD ${nf(B.md,2)}.`,
    parts:[
     {q:"a) Mirando las TIR, ¿qué te dicen sobre la cobertura contra la inflación?",type:"mc",...(()=>{const ok=A.y>0?"Con TIR real positiva, mantenidos al vencimiento le ganan a la inflación medida por CER, pero la cobertura no es plena: el CER ajusta con rezago y es un índice general":"El corto tiene TIR real negativa: aun ajustando por CER, rinde menos que la inflación medida si se mantiene al vencimiento";
        return mc(ok,["Cubren plenamente cualquier escenario porque el capital se ajusta todos los días por la inflación del mes","No cubren: una TIR positiva significa que la inflación supera el rendimiento","Solo el bono largo cubre, porque el corto vence antes de que se publique la inflación"],x=>x)})(),
      exp:`Un bono CER promete TIR real: si la TIR es ${A.y>0?"positiva":"negativa"}, al vencimiento el rendimiento ${A.y>0?"supera":"queda por debajo de"} la inflación <i>medida por el CER</i>. Plena no es: el CER tiene rezago, mide un índice general (no tu canasta) y, si vendés antes, el precio depende de la TIR de ese momento.`},
     {q:`b) Si la próxima inflación sorprende al alza y la curva CER baja más en el tramo largo, ¿qué pasa con el spread ${B.n} − ${A.n}?`,type:"mc",
      ...mc("Se achica: bull flattener",["Se amplía: bull steepener","Se achica: bear flattener","Se amplía: bear steepener"],x=>x),
      exp:`Bajan las TIR (bull) y bajan más las largas: el spread largo − corto se <b>achica</b> → la curva se aplana: <b>bull flattener</b>. Estrategia asociada: comprar el tramo largo.`},
     {q:`c) Estás largo VN ${nf(VA,0)} de ${A.n} y querés inmunizar ante una baja de ${da} pb en su TIR y de ${db} pb en la de ${B.n}. ¿Cuántos VN de ${B.n} vendés?`,type:"num",v:N,tol:Math.max(50,N*.003),unit:"VN",
      exp:(o.lv===2?`Primero la modified: MD = Macaulay/(1 + TIR) ⇒ ${A.n}: ${nf(A.md*(1+A.y),3)}/${nf(1+A.y,3)} = ${nf(A.md,2)}; ${B.n}: ${nf(B.md*(1+B.y),3)}/${nf(1+B.y,3)} = ${nf(B.md,2)}.<br>`:"")+`Igualás DV01 × movimiento: ${nf(A.md,2)} × ${nf(A.p/100,3)} × ${nf(VA,0)} × ${da} pb = ${nf(B.md,2)} × ${nf(B.p/100,3)} × VN × ${db} pb.<br>Ganancia esperada en el largo: ${mon(A.md*A.p/100*VA*da/1e4,2)}. VN<sub>${B.n}</sub> = <b>${nf(N,0)}</b> vendidos.`},
     {q:`d) Después del dato, la TIR de ${A.n} bajó ${ra} pb y la de ${B.n} ${rb} pb. ¿Resultado neto de la cartera, en $? (positivo = ganancia)`,type:"num",v:pl,tol:Math.max(5,Math.abs(pl)*.01),unit:"$",
      exp:`Largo ${A.n}: +${nf(A.md,2)} × ${mon(A.p/100*VA,0)} × ${ra/100}% = ${fa(A.md*A.p/100*VA*ra/1e4)}.<br>Corto ${B.n}: −${nf(B.md,2)} × ${mon(B.p/100*N,0)} × ${rb/100}% = ${fa(-B.md*B.p/100*N*rb/1e4)}.<br>Neto = <b>${fa(pl)}</b>. ${Math.abs(pl)<1?"Neutral.":pl>0?"La cobertura sobró: el largo ganó más de lo que perdió el corto.":"El corto perdió más de lo que ganó el largo: el tramo largo bajó más de lo previsto (la cobertura era de más)."}`}]}}
function parteB2(o={}){
  const k=curve(o),rl=o.rl??R(.025,.045,.0005),dn=k.f1224<k.r12,ch=k.f1224-k.r12,chs=k.f1224s-k.r12,exr=o.ex??+(k.f1224+(P([-1,1]))*R(.004,.012,.0005)).toFixed(4);
  return{t:"Ejercicio 2 · Curva de Treasuries y tasas forward",
    intro:`Curva de Treasuries (TNA, 30/360): 6 meses ${pc(k.r6)}, 1 año ${pc(k.r12)}, 2 años ${pc(k.r24)}, 3 años ${pc(rl)}. Para plazos mayores a un año, capitalización anual.`,
    parts:[
     {q:"a) ¿Qué rendimiento directo obtenés de aquí a seis meses? (%)",type:"num",v:k.d6*100,tol:.006,unit:"%",exp:`${pc(k.r6)} × 180/360 = <b>${pc(k.d6,3)}</b>.`},
     {q:"b) ¿Qué tasa obtenés a un año? (%)",type:"num",v:k.r12*100,tol:.006,unit:"%",exp:`Es la TNA a un año: con 30/360 y un solo pago, directo = TNA = <b>${pc(k.r12)}</b>.`},
     {q:"c) ¿Forward a 6 meses dentro de 6 meses, como TNA? (%)",type:"num",v:k.f612*100,tol:.012,unit:"%",exp:`(1 + ${pc(k.d6,3)})(1 + F/2) = 1 + ${pc(k.r12)} ⇒ F = <b>${pc(k.f612)}</b>.`},
     {q:"d) ¿Qué tasa a 12 meses espera el mercado dentro de 12 meses? (%)",type:"num",v:k.f1224*100,alt:[k.f1224s*100],tol:.012,unit:"%",
      exp:`(1 + ${pc(k.r24)})² / (1 + ${pc(k.r12)}) − 1 = <b>${pc(k.f1224)}</b>. Si la tasa a 2 años se trata como simple: (1 + 2×${pc(k.r24)})/(1 + ${pc(k.r12)}) − 1 = ${pc(k.f1224s)} (se acepta, aclarando la convención).`},
     {q:"e) ¿Qué dice la curva forward sobre las expectativas de tasas?",type:"mc",...mc(dn?"Que el mercado espera bajas de tasas":"Que el mercado espera subas de tasas",[dn?"Que el mercado espera subas de tasas":"Que el mercado espera bajas de tasas","Que el mercado espera tasas estables","Nada: las forwards no contienen información de expectativas"],x=>x),
      exp:`Forward 1 año dentro de 1 año = ${pc(k.f1224)} ${dn?"&lt;":"&gt;"} spot a 1 año ${pc(k.r12)}: bajo la hipótesis de expectativas, el mercado descuenta <b>${dn?"bajas":"subas"}</b>.`},
     {q:"f) ¿De qué magnitud es el cambio esperado en la tasa spot a un año? (en puntos porcentuales, con signo)",type:"num",v:ch*100,alt:[chs*100],tol:.012,unit:"pp",
      exp:`${pc(k.f1224)} − ${pc(k.r12)} = <b>${nf(ch*100,2)} pp</b> (${nf(chs*100,2)} pp con la convención simple).`},
     {q:`g) Esperás que la tasa a 1 año dentro de un año sea ${pc(exr)}. ¿Qué hacés con los Treasuries a 1 y 2 años?`,type:"mc",
      ...mc(exr<k.f1224?"Comprar el de 2 años y vender el de 1 año":"Vender el de 2 años y comprar el de 1 año",[exr<k.f1224?"Vender el de 2 años y comprar el de 1 año":"Comprar el de 2 años y vender el de 1 año","Comprar ambos en igual monto","No hacer nada: la curva ya refleja tu expectativa"],x=>x),
      exp:`Tu tasa esperada (${pc(exr)}) ${exr<k.f1224?"es menor":"es mayor"} que la forward (${pc(k.f1224)}). ${exr<k.f1224?"Si la tasa termina más baja, el bono a 2 años se valoriza más que lo que descuenta el mercado: <b>long 2 años, short 1 año</b>.":"Si la tasa termina más alta, el bono a 2 años pierde: <b>short 2 años, long 1 año</b> (y renovás a la tasa más alta)."}`}]}}
return{G,mc,nf,pc,mon,P,R,sh,parteB1,parteB2,d360,
  list:()=>Object.values(G),hasHard:id=>!!H[id],
  make:(id,o)=>{o=o||{};const hd=o.lv===2&&H[id];return(hd?H[id](o):G[id].make(o)).map(x=>Object.assign({gen:id,mod:G[id].mod,topic:G[id].topic,hard:!!hd},x))}};
})();
if(typeof module!=="undefined")module.exports=IMC_G;
