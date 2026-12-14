/* Contabilidad Financiera · generadores de ejercicios con números nuevos en cada intento.
   Cada generador devuelve preguntas autocontenidas {q, opts, key, exp, num:{v,tol,unit,alt}}.
   H[id] es la «versión exigente» del mismo ejercicio. Montos en pesos (miles) salvo que se indique. */
const CF_G=(()=>{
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

const ps=x=>(x<0?"−":"")+"$ "+nf(Math.abs(x),0);
const inum=(v,unit="$")=>({v,tol:Math.max(.5,Math.abs(v)*.001),unit});
const k10=(a,b)=>R(a,b,10);
/* opción múltiple a partir de una lista fija de rótulos */
const lab=(right,all)=>{const o=sh(all.filter(x=>x!==right)).slice(0,3);const opts=sh([right,...o]);return{opts,key:opts.indexOf(right)}};

const G={},H={};
function def(id,mod,topic,name,make){G[id]={id,mod,topic,name,make}}

/* ───────── Módulo 1 · Estados contables y EBITDA ───────── */
def("ebitdaTD",1,"EBITDA","EBITDA de arriba hacia abajo",(o={})=>{
  const V=o.V??k10(8000,20000),C=o.C??Math.round(V*R(.45,.6,.01)/10)*10,A=o.A??Math.round(V*R(.08,.14,.01)/10)*10,K=o.K??Math.round(V*R(.06,.12,.01)/10)*10,
    a1=o.a1??k10(300,900),a2=o.a2??k10(50,200),a3=o.a3??k10(30,150),F=k10(200,900),e=V-C-A-K+a1+a2+a3,ebit=V-C-A-K;
  return[{q:`Ventas ${ps(V)}; costo de ventas ${ps(C)} (incluye amortizaciones por ${ps(a1)}); gastos de administración ${ps(A)} (incluyen amortizaciones por ${ps(a2)}); gastos de comercialización ${ps(K)} (incluyen amortizaciones por ${ps(a3)}); gastos financieros ${ps(F)}. ¿Cuál es el EBITDA?`,
    ...mc(e,[ebit,ebit-F,e-F,ebit+a1],ps),num:inum(e),
    exp:`Top-down: ventas − costo − administración − comercialización = ${ps(ebit)} (resultado operativo) y se suman las amortizaciones que estaban dentro de esos rubros: ${ps(a1)} + ${ps(a2)} + ${ps(a3)} ⇒ <b>${ps(e)}</b>. Los gastos financieros no se restan: el EBITDA es antes de intereses.`}]});
def("ebitdaBU",1,"EBITDA","EBITDA de abajo hacia arriba",(o={})=>{
  const RF=o.RF??k10(1000,5000),T=o.T??Math.round(RF*.35/.65/10)*10,EX=o.EX??P([1,-1])*k10(100,600),RC=o.RC??k10(100,500),GF=o.GF??k10(500,3000),AM=o.AM??k10(500,2500),
    e=RF+T-EX-RC+GF+AM;
  const exs=EX>0?`una ganancia extraordinaria de ${ps(EX)}`:`una pérdida extraordinaria de ${ps(-EX)}`;
  return[{q:`Resultado final ${ps(RF)}; impuesto a las ganancias ${ps(T)}; ${exs}; ganancia por inversiones en sociedades controladas ${ps(RC)}; gastos financieros ${ps(GF)}; amortizaciones ${ps(AM)}. ¿EBITDA (sin extraordinarios ni resultados de controladas)?`,
    ...mc(e,[RF+T+GF+AM,RF+T+EX-RC+GF+AM,RF+T-EX+RC+GF+AM,RF+GF+AM],ps),num:inum(e),
    exp:`Bottom-up: resultado final + impuesto ${EX>0?"− ganancia":"+ pérdida"} extraordinaria − resultado de controladas + gastos financieros + amortizaciones = ${ps(RF)} + ${ps(T)} ${EX>0?"−":"+"} ${ps(Math.abs(EX))} − ${ps(RC)} + ${ps(GF)} + ${ps(AM)} = <b>${ps(e)}</b>. Una ganancia que estaba sumada en el resultado se resta para «sacarla»; una pérdida se suma.`}]});
def("patrimonio",1,"Ecuación patrimonial","Resultados no asignados por diferencia",(o={})=>{
  const cj=k10(100,800),cc=k10(500,2500),bc=k10(500,3000),bu=k10(2000,8000),dc=k10(300,2000),df=k10(500,4000),pv=k10(50,400),cap=k10(1000,3000),rl=Math.round(cap*R(.05,.2,.01)/10)*10,
    A=cj+cc+bc+bu,Pa=dc+df+pv,PN=A-Pa,rna=PN-cap-rl;
  return[{q:`Caja ${ps(cj)}, cuentas a cobrar ${ps(cc)}, bienes de cambio ${ps(bc)}, bienes de uso ${ps(bu)}; deudas comerciales ${ps(dc)}, deudas financieras ${ps(df)}, previsiones ${ps(pv)}; capital ${ps(cap)}, reserva legal ${ps(rl)}. ¿Cuánto suman los resultados no asignados?`,
    ...mc(rna,[PN,A-dc-df-cap-rl,rna+rl,A-Pa-cap],ps),num:inum(rna),
    exp:`Activo = ${ps(A)}; pasivo = ${ps(Pa)} (las previsiones son pasivo); PN = A − P = ${ps(PN)}. RNA = PN − capital − reserva legal = <b>${ps(rna)}</b>.`}]});
const RUBROS=[["Previsión para juicios laborales","Pasivo"],["Llave de negocio","Activo no corriente"],["Prima de emisión","Patrimonio neto"],["Mercaderías en el depósito","Activo corriente"],
  ["Aportes irrevocables a cuenta de futuras suscripciones","Patrimonio neto"],["IVA a pagar","Pasivo"],["Plazo fijo a 60 días","Activo corriente"],["Participación en una sociedad controlada","Activo no corriente"],
  ["Sueldos a pagar y cargas sociales","Pasivo"],["Reserva por revalúo técnico","Patrimonio neto"],["Rodados de la empresa","Activo no corriente"],["Previsión para deudores incobrables","Activo corriente"],
  ["Dividendos a pagar (ya declarados por la asamblea)","Pasivo"],["Anticipos recibidos de clientes","Pasivo"]];
def("rubro",1,"Rubros","Clasificar una cuenta",(o={})=>{const [c,r]=o.c?RUBROS.find(x=>x[0]===o.c):P(RUBROS);
  const why={"Pasivo":"Es una obligación con terceros (o una estimación de ella, como las previsiones).","Activo no corriente":"Es un bien o derecho que no se realizará dentro de los doce meses.","Activo corriente":"Es un bien o derecho que se realiza dentro de los doce meses.","Patrimonio neto":"Pertenece a los accionistas: aportes, ajustes, reservas o resultados."}[r];
  return[{q:`¿Dónde se expone «${c}»?`,...lab(r,["Activo corriente","Activo no corriente","Pasivo","Patrimonio neto"]),
    exp:`<b>${r}</b>. ${why}${c.startsWith("Previsión para deudores")?" Ojo: la previsión por incobrables es regularizadora del activo (resta de las cuentas a cobrar), no un pasivo.":""}${c.startsWith("Dividendos")?" Una vez declarado por la asamblea, el dividendo deja de ser PN y pasa a ser una deuda con los accionistas.":""}`}]});
def("resultado",1,"Estado de resultados","Resultado final",(o={})=>{
  const V=k10(10000,30000),C=Math.round(V*R(.5,.62,.01)/10)*10,A=Math.round(V*R(.08,.12,.01)/10)*10,K=Math.round(V*R(.06,.1,.01)/10)*10,F=k10(300,1500),EX=P([1,-1])*k10(100,500),t=.35,
    rai=V-C-A-K-F+EX,rf=rai*(1-t);
  return[{q:`Ventas ${ps(V)}; costo de ventas ${ps(C)}; gastos de administración ${ps(A)}; de comercialización ${ps(K)}; de financiación ${ps(F)}; ${EX>0?"ingreso":"egreso"} extraordinario ${ps(Math.abs(EX))}. Impuesto a las ganancias 35% sobre el resultado antes de impuestos. ¿Resultado final?`,
    ...mc(Math.round(rf),[Math.round((V-C-A-K)*(1-t)-F+EX),Math.round((rai-EX)*(1-t)),Math.round(rai),Math.round((V-C-A-K)*(1-t))],ps),num:inum(rf),
    exp:`Resultado antes de impuestos = ${ps(V)} − ${ps(C)} − ${ps(A)} − ${ps(K)} − ${ps(F)} ${EX>0?"+":"−"} ${ps(Math.abs(EX))} = ${ps(rai)}. Resultado final = ${ps(rai)} × 0,65 = <b>${ps(rf)}</b>.`}]});

/* ───────── Módulo 2 · Flujo de efectivo, balance y auditoría ───────── */
def("cobranzas",2,"Flujo de efectivo","Cobranzas",(o={})=>{const ei=k10(500,3000),v=k10(5000,20000),ef=k10(500,3000),c=ei+v-ef;
  return[{q:`Cuentas a cobrar al inicio ${ps(ei)}, ventas del ejercicio (todas a crédito) ${ps(v)}, cuentas a cobrar al cierre ${ps(ef)}. ¿Cuánto se cobró?`,
    ...mc(c,[v,v+ef-ei,ei+v],ps),num:inum(c),exp:`Cobranzas = EI + ventas − EF = ${ps(ei)} + ${ps(v)} − ${ps(ef)} = <b>${ps(c)}</b>. Si las cuentas a cobrar suben, se cobró menos de lo vendido.`}]});
def("compras",2,"Flujo de efectivo","Compras y pagos",(o={})=>{const cmv=k10(3000,12000),ei=k10(500,3000),ef=k10(500,3000),cp=cmv+ef-ei;
  return[{q:`El costo de las mercaderías vendidas fue ${ps(cmv)}; los bienes de cambio pasaron de ${ps(ei)} a ${ps(ef)}. ¿Cuánto se compró en el ejercicio?`,
    ...mc(cp,[cmv,cmv+ei-ef,cmv+ef],ps),num:inum(cp),exp:`CMV = EI + compras − EF ⇒ compras = CMV + EF − EI = ${ps(cmv)} + ${ps(ef)} − ${ps(ei)} = <b>${ps(cp)}</b>.`}]});
H.compras=(o={})=>{const cmv=k10(3000,12000),ei=k10(500,3000),ef=k10(500,3000),cp=cmv+ef-ei,g=k10(500,3000),pi=k10(400,2000),pf=k10(400,2000),pg=pi+cp+g-pf;
  return[{q:`CMV ${ps(cmv)}; bienes de cambio inicial ${ps(ei)} y final ${ps(ef)}; gastos (todos a crédito, sin amortizaciones) ${ps(g)}; cuentas a pagar inicial ${ps(pi)} y final ${ps(pf)}. ¿Cuánto se pagó a proveedores y por gastos?`,
    ...mc(pg,[cmv+g,pi+cmv+g-pf,pi+cp-pf,cp+g],ps),num:inum(pg),
    exp:`Compras = CMV + EF − EI = ${ps(cp)}. Pagos = EI(CP) + compras + gastos − EF(CP) = ${ps(pi)} + ${ps(cp)} + ${ps(g)} − ${ps(pf)} = <b>${ps(pg)}</b>.`}]};
def("capex",2,"Flujo de efectivo","Capex a partir del balance",(o={})=>{const ei=k10(3000,9000),am=k10(300,1200),ef=ei+k10(-200,1500),cx=ef-ei+am;
  return[{q:`Bienes de uso netos: ${ps(ei)} al inicio y ${ps(ef)} al cierre. La amortización del ejercicio fue ${ps(am)} y no hubo bajas. ¿Cuánto se invirtió (capex)?`,
    ...mc(cx,[ef-ei,ei-ef-am,ef-ei-am],ps),num:inum(cx),
    exp:`EF = EI + altas − amortización ⇒ capex = EF − EI + amortización = ${ps(ef)} − ${ps(ei)} + ${ps(am)} = <b>${ps(cx)}</b>. El material, en la derivación del método indirecto, escribe EI − EF − amortización: es el mismo número con el signo cambiado (${ps(ei-ef-am)}).`}]});
H.capex=(o={})=>{const ei=k10(3000,9000),am=k10(300,1200),vr=k10(100,800),pv=vr+k10(-100,300),ef=ei+k10(-200,1500),alt=ef-ei+vr+am,cf=pv-alt;
  return[{q:`Bienes de uso netos: ${ps(ei)} al inicio y ${ps(ef)} al cierre; amortización del ejercicio ${ps(am)}. Se vendió una máquina con valor residual ${ps(vr)} en ${ps(pv)} al contado. ¿Cuál es el cash flow de inversiones (con signo)?`,
    ...mc(cf,[-(ef-ei+am),pv-(ef-ei+am),vr-alt,-alt],ps),num:inum(cf),numq:"el flujo con signo (negativo si sale caja)",
    exp:`EF = EI + altas − bajas (valor residual) − amortización ⇒ altas = ${ps(ef)} − ${ps(ei)} + ${ps(vr)} + ${ps(am)} = ${ps(alt)}. Cash flow de inversiones = − altas + cobro por la venta = −${ps(alt)} + ${ps(pv)} = <b>${ps(cf)}</b>. El resultado por la venta (${ps(pv-vr)}) no es caja: la caja es el precio cobrado.`}]};
def("flujoInd",2,"Flujo de efectivo","Método indirecto",(o={})=>{
  const E=k10(2000,8000),dcc=k10(-500,800),dbc=k10(-500,800),dcp=k10(-400,600),cx=k10(500,3000),nd=k10(0,2000),cn=k10(0,1500),dv=k10(0,800),tx=k10(200,1200),
    op=E-dcc-dbc+dcp,dc=op-cx+nd-cn-dv-tx;const s=x=>x>=0?`subieron ${ps(x)}`:`bajaron ${ps(-x)}`;
  return[{q:`EBITDA ${ps(E)}. Las cuentas a cobrar ${s(dcc)}, los bienes de cambio ${s(dbc)} y las cuentas a pagar ${s(dcp)}. ¿Cuál es el cash flow operativo?`,
    ...mc(op,[E+dcc+dbc-dcp,E-dcc-dbc-dcp,E],ps),num:inum(op),numq:"el cash flow operativo en pesos",
    exp:`Un aumento de activos operativos consume caja; un aumento de pasivos operativos la libera: ${ps(E)} ${dcc>=0?"−":"+"} ${ps(Math.abs(dcc))} ${dbc>=0?"−":"+"} ${ps(Math.abs(dbc))} ${dcp>=0?"+":"−"} ${ps(Math.abs(dcp))} = <b>${ps(op)}</b>.`},
   {q:`Con ese cash flow operativo de ${ps(op)}, capex ${ps(cx)}, nuevos préstamos ${ps(nd)}, cancelaciones de deuda ${ps(cn)}, dividendos en efectivo ${ps(dv)} e impuestos pagados ${ps(tx)}: ¿variación de la caja?`,
    ...mc(dc,[op-cx+nd+cn-dv-tx,op-cx-tx,op+cx+nd-cn-dv-tx],ps),num:inum(dc),numq:"la variación con signo (negativa si la caja baja)",
    exp:`Δcaja = operativo − capex + (préstamos − cancelaciones − dividendos) − impuestos = ${ps(op)} − ${ps(cx)} + ${ps(nd)} − ${ps(cn)} − ${ps(dv)} − ${ps(tx)} = <b>${ps(dc)}</b>.`}]});
def("ccNota",2,"Notas y anexos","Nota de cuentas por cobrar",(o={})=>{const d=k10(2000,12000),n=k10(2000,12000),m=k10(500,5000),j=k10(500,6000),pr=Math.round((m+j)*R(.15,.5,.01)/10)*10,v=d+n+m+j-pr;
  return[{q:`Cuentas por cobrar documentadas ${ps(d)}, no documentadas ${ps(n)}, morosas ${ps(m)}, en gestión judicial ${ps(j)}, previsión para créditos de cobro dudoso ${ps(pr)}. ¿Qué saldo se expone en el rubro?`,
    ...mc(v,[v+pr,d+n,v+pr*2,d+n-pr],ps),num:inum(v),exp:`Se suman todas las categorías y se resta la previsión (regularizadora del activo): <b>${ps(v)}</b>.`}]});
const OPIN=[["Los estados contables presentan razonablemente la situación y no hay observaciones.","Favorable sin salvedades"],
  ["Hay una discrepancia de valuación significativa pero acotada a un rubro, cuyo efecto el auditor puede cuantificar.","Favorable con salvedad determinada"],
  ["Hay un juicio en curso cuyo desenlace y efecto el auditor no puede estimar.","Favorable con salvedad indeterminada"],
  ["Las discrepancias de valuación son tan generalizadas que los estados no presentan razonablemente la situación.","Opinión adversa"],
  ["La falta de elementos de juicio es tan grave que el auditor no puede formarse una opinión.","Abstención de opinión"]];
def("auditOp",2,"Informe de auditoría","Tipo de opinión",(o={})=>{const [s,r]=P(OPIN);
  return[{q:`${s} ¿Qué opinión corresponde?`,...lab(r,OPIN.map(x=>x[1])),
    exp:`<b>${r}</b>. Las salvedades determinadas vienen de discrepancias (valuación, exposición, falta de uniformidad); las indeterminadas, de falta de elementos o incertidumbres. La adversa es el caso límite de la determinada; la abstención, el de la indeterminada.`}]});
const ETAPAS=[[[0,-1,1],"Proyecto en desarrollo: la inversión se financia con terceros"],[[1,-1,0],"Inversión financiada con generación propia"],[[1,0,-1],"Proyecto maduro: desendeudamiento"],[[-1,0,1],"La operación consume caja y se cubre con financiamiento"]];
def("cfEtapa",2,"Flujo de efectivo","Leer el flujo por etapas",(o={})=>{const [sg,r]=P(ETAPAS),a=k10(50,500),w=x=>x>0?ps(a):x<0?ps(-a):ps(0);
  return[{q:`Cash flow operativo ${w(sg[0])}, de inversiones ${w(sg[1])}, financiero ${w(sg[2])}: total cero. ¿Qué describe mejor a la empresa?`,...lab(r,ETAPAS.map(x=>x[1])),
    exp:`<b>${r}</b>. El signo de cada bloque cuenta la historia: quién genera la caja (operación o terceros) y a qué se destina (inversión o devolución de deuda).`}]});

/* ───────── Módulo 3 · Registración ───────── */
const OPS=[["Se cobra en efectivo una cuenta a cobrar","Permutativa"],["Se compra un rodado a crédito","Permutativa"],["Se paga el alquiler del mes","Modificativa"],
  ["Los accionistas integran en efectivo un aumento de capital","Modificativa"],["Se vende al contado mercadería por más de lo que costó","Mixta"],["Se cancela una deuda pagando menos que su saldo (quita)","Mixta"],
  ["La asamblea distribuye un dividendo en acciones (capitaliza resultados)","Permutativa"],["La asamblea declara un dividendo en efectivo","Modificativa"],["Se devenga el sueldo del mes, a pagar el mes próximo","Modificativa"],
  ["Se vende un bien de uso por menos de su valor residual","Mixta"]];
def("opTipo",3,"Variaciones patrimoniales","Permutativa, modificativa o mixta",(o={})=>{const [s,r]=P(OPS);
  const why={"Permutativa":"no cambia el patrimonio neto total: cambia la composición de activos y pasivos (o del propio PN).","Modificativa":"cambia el patrimonio neto: aporte o retiro de los propietarios, o un ingreso/egreso del período.","Mixta":"combina un cambio permutativo con un resultado: lo que entra no es igual a lo que sale y la diferencia va a resultados."}[r];
  return[{q:`${s}. ¿Qué tipo de operación es?`,...lab(r,["Permutativa","Modificativa","Mixta","No genera registración"]),exp:`<b>${r}</b>: ${why}`}]});
const ASI=[["La asamblea declara un dividendo en efectivo","Resultados no asignados a Dividendos a pagar",["Dividendos a pagar a Caja","Caja a Resultados no asignados","Dividendos a pagar a Resultados no asignados"]],
  ["Se paga un dividendo ya declarado","Dividendos a pagar a Caja",["Resultados no asignados a Caja","Caja a Dividendos a pagar","Resultados no asignados a Dividendos a pagar"]],
  ["La asamblea capitaliza resultados (dividendo en acciones)","Resultados no asignados a Capital",["Capital a Resultados no asignados","Resultados no asignados a Dividendos a pagar","Caja a Capital"]],
  ["Se constituye la reserva legal","Resultados no asignados a Reserva legal",["Reserva legal a Resultados no asignados","Caja a Reserva legal","Reserva legal a Capital"]],
  ["Se recibe un remito de mercadería sin la factura","Mercaderías a Proveedores – facturas a recibir",["Proveedores a Mercaderías","Mercaderías a Caja","No se registra hasta recibir la factura"]],
  ["Se toma un préstamo bancario acreditado en cuenta","Banco a Préstamos bancarios",["Préstamos bancarios a Banco","Banco a Intereses ganados","Capital a Banco"]],
  ["Se registra la amortización del ejercicio","Amortizaciones (gasto) a Amortización acumulada de bienes de uso",["Bienes de uso a Amortizaciones","Caja a Amortizaciones","Amortización acumulada a Bienes de uso"]],
  ["Se emite una orden de compra a un proveedor","No genera asiento contable",["Mercaderías a Proveedores","Proveedores a Caja","Mercaderías a Caja"]]];
def("asiento",3,"Libro diario","Elegir el asiento",(o={})=>{const [s,r,w]=P(ASI);
  return[{q:`${s}. ¿Qué asiento corresponde (debe «a» haber)?`,...mc(r,w,x=>x),exp:`<b>${r}</b>. ${s.includes("orden de compra")?"La orden de compra expresa intención, no obligación: no se registra. El remito sí dispara la provisión de factura a recibir.":"Lo que aumenta un activo o un gasto va al debe; lo que aumenta un pasivo, el PN o un ingreso va al haber."}`}]});
def("refund",3,"Refundición","Asiento de refundición",(o={})=>{const v=k10(8000,20000),ig=k10(50,400),cmv=Math.round(v*R(.5,.62,.01)/10)*10,su=k10(800,2500),al=k10(200,800),am=k10(200,700),it=k10(100,600),
    rai=v+ig-cmv-su-al-am-it,tx=Math.round(Math.max(0,rai)*.35),r=rai-tx;
  return[{q:`Saldos de resultado al cierre: ventas ${ps(v)}, intereses ganados ${ps(ig)}, CMV ${ps(cmv)}, sueldos ${ps(su)}, alquileres ${ps(al)}, amortizaciones ${ps(am)}, intereses perdidos ${ps(it)}, impuesto a las ganancias ${ps(tx)}. ¿Qué importe se transfiere a «Resultado del ejercicio»?`,
    ...mc(r,[rai,r-ig,r+2*am,v-cmv],ps),num:inum(r),
    exp:`La refundición debita los resultados positivos y acredita los negativos para dejarlos en cero; la diferencia es el resultado: ${ps(v+ig)} − ${ps(cmv+su+al+am+it+tx)} = <b>${ps(r)}</b>, que va a Resultados no asignados.`}]});

/* ───────── Módulo 4 · Financiación del activo ───────── */
def("reservaLegal",4,"Reservas","Reserva legal",(o={})=>{
  const cap=o.cap??k10(2000,10000),rl0=o.rl0??Math.round(cap*P([0,R(.05,.19,.01)])/10)*10,g=o.g??k10(500,6000),need=cap*.2-rl0,rl=Math.min(g*.05,need);
  return[{q:`Capital ${ps(cap)}; reserva legal acumulada ${ps(rl0)}; ganancia del ejercicio ${ps(g)} (sin pérdidas acumuladas). ¿Cuánto debe destinarse a reserva legal?`,
    ...mc(rl,[g*.05,g*.2,need,cap*.05],x=>ps(Math.round(x))),num:inum(rl),
    exp:`Art. 70 LGS: 5% de la ganancia del ejercicio hasta que la reserva alcance el 20% del capital. 5% × ${ps(g)} = ${ps(g*.05)}; falta para el tope ${ps(cap*.2)} − ${ps(rl0)} = ${ps(need)} ⇒ <b>${ps(Math.round(rl))}</b>.`}]});
def("prima",4,"Prima de emisión","Prima de emisión",(o={})=>{const n=o.n??R(100,2000,10)*1000,vn=1,p=o.p??R(1.5,6,.25),gm=o.gm??k10(1000,20000),pr=n*(p-vn)-gm;
  return[{q:`Se emiten ${nf(n,0)} acciones de VN $ 1 a $ ${nf(p,2)} cada una; los gastos de emisión son ${ps(gm)}. ¿Qué importe integra la reserva especial por prima de emisión?`,
    ...mc(pr,[n*(p-vn),n*p-gm,n*p],ps),num:inum(pr),
    exp:`Prima = (precio − VN) × acciones = ${ps(n*(p-vn))}; descontados los gastos de emisión (art. 202 LGS): <b>${ps(pr)}</b>. Al capital van solo ${ps(n*vn)} (el valor nominal).`}]});
const RANK=["Deuda con garantía real (prenda o hipoteca)","Deuda quirografaria («clean»)","Deuda subordinada","Acciones preferidas","Acciones ordinarias"];
def("ranking",4,"Instrumentos","Prelación entre instrumentos",(o={})=>{let i,j;do{i=Math.floor(Math.random()*5);j=Math.floor(Math.random()*5)}while(i===j);const a=RANK[i],b=RANK[j],r=i<j?a:b;
  return[{q:`En una liquidación, entre «${a}» y «${b}», ¿quién cobra primero?`,...mc(r,[i<j?b:a,"Cobran a prorrata","Depende de la fecha de emisión"],x=>x),
    exp:`Orden de clase: ${RANK.join(" › ")}. Cobra primero <b>${r}</b>.`}]});

/* ───────── Módulo 5 · Capital social (LGS) ───────── */
def("integracion",5,"Suscripción e integración","Integración mínima",(o={})=>{const cs=o.cs??k10(1000,20000),es=o.es??P([0,k10(500,8000)]),m=es+.25*cs;
  return[{q:`Se constituye una S.A. (no unipersonal): se suscriben ${ps(cs)} en efectivo${es?` y ${ps(es)} en especie`:""}. ¿Qué monto mínimo debe integrarse al constituirla?`,
    ...mc(m,[.25*(cs+es),cs+es,.25*cs,es+.5*cs],x=>ps(Math.round(x))),num:inum(m),
    exp:`Art. 187 LGS: el efectivo se integra al menos 25% (${ps(.25*cs)}) y los aportes no dinerarios se integran totalmente${es?` (${ps(es)})`:""} ⇒ <b>${ps(m)}</b>. El saldo se integra en el plazo del estatuto, que no puede superar dos años (art. 166).`}]});
const QAS=["Se constituye y aprueba","Se constituye pero no aprueba","No se constituye"];
def("quorum",5,"Asambleas","Quórum y mayorías",(o={})=>{const ex=o.ex??P([true,false]),cv=o.cv??P([1,2]),pr=o.pr??R(.25,.8,.05),fav=o.fav??R(.3,.8,.05);
  const qn=ex?(cv===1?.6:.3):(cv===1?.5000001:0),ok=pr>=qn,ap=fav>.5,r=!ok?QAS[2]:ap?QAS[0]:QAS[1];
  return[{q:`Asamblea ${ex?"extraordinaria":"ordinaria"} en ${cv===1?"primera":"segunda"} convocatoria: están presentes acciones que representan el ${pc(pr,0)} del capital con voto; el ${pc(fav,0)} de los votos presentes vota a favor. El estatuto no fija quórum ni mayorías especiales y el tema no es de los del último párrafo del art. 244.`,...lab(r,QAS.concat(["Se constituye y aprueba solo si hay unanimidad"])),
    exp:`Quórum: ${ex?"extraordinaria 60% en primera y 30% en segunda (art. 244)":"ordinaria mayoría de las acciones con voto en primera y cualquier número en segunda (art. 243)"}. Mayoría: absoluta de los votos presentes. ⇒ <b>${r}</b>.`}]});
H.quorum=(o={})=>{const tot=k10(1000,5000),prop=Math.round(tot*R(.05,.15,.01)/10)*10,pres=Math.round((tot-prop)*R(.45,.75,.01)/10)*10,fav=Math.round(pres*R(.55,.95,.01)/10)*10,base=tot-prop,ok=fav>base/2;
  const r=ok?"Se aprueba":"No se aprueba";
  return[{q:`Una S.A. con ${nf(tot,0)} acciones de un voto tiene ${nf(prop,0)} acciones propias en cartera. En asamblea extraordinaria se trata un cambio fundamental del objeto: votan a favor ${nf(fav,0)} acciones (presentes ${nf(pres,0)}). ¿Se aprueba?`,
    ...lab(r,["Se aprueba","No se aprueba","No se constituye la asamblea","Se aprueba solo en segunda convocatoria"]),
    exp:`Cambio fundamental del objeto: último párrafo del art. 244 ⇒ mayoría de las acciones con derecho a voto (no de las presentes). Las acciones propias en cartera no computan (art. 221): base ${nf(base,0)}, mayoría > ${nf(base/2,0)}. A favor ${nf(fav,0)} ⇒ <b>${r}</b>.`}]};
def("reduccion",5,"Reducción de capital","Reducción obligatoria",(o={})=>{const cap=k10(2000,10000),rv=k10(200,2000),th=rv+.5*cap,L=Math.round(th*R(.7,1.3,.01)/10)*10,ob=L>th,r=ob?"Sí: la reducción es obligatoria":"No: a lo sumo puede ser voluntaria";
  return[{q:`Capital ${ps(cap)}, reservas ${ps(rv)}, pérdidas acumuladas ${ps(L)}. ¿Es obligatoria la reducción de capital?`,
    ...lab(r,["Sí: la reducción es obligatoria","No: a lo sumo puede ser voluntaria","Sí, pero solo si lo pide un acreedor","No: la reducción nunca es obligatoria"]),
    exp:`Art. 206 LGS: es obligatoria cuando las pérdidas insumen las reservas y el 50% del capital: umbral ${ps(rv)} + ${ps(cap*.5)} = ${ps(th)}. Pérdidas ${ps(L)} ⇒ <b>${r}</b>.`},
   {q:`Con capital ${ps(cap)} y reservas ${ps(rv)}, ¿a partir de qué monto de pérdidas la reducción se vuelve obligatoria?`,...mc(th,[.5*cap,rv+cap,.5*(cap+rv)],ps),num:inum(th),
    exp:`Reservas + 50% del capital = <b>${ps(th)}</b> (art. 206).`}]});
def("receso",5,"Derecho de receso","Reembolso por receso",(o={})=>{const pn=k10(5000,40000),na=R(1000,20000,100),vn=1,ten=R(50,900,10),pm=+(pn/na*R(.6,1.6,.05)).toFixed(2),v=pn/na*ten;
  return[{q:`Un accionista con ${nf(ten,0)} acciones (VN $ 1) ejerce el receso. El último balance muestra PN ${ps(pn*1000)} con ${nf(na,0)} mil acciones en circulación; la acción cotiza a $ ${nf(pm,2)}. ¿Cuánto se le reembolsa?`,
    ...mc(Math.round(v),[ten*vn,Math.round(ten*pm)],ps),num:inum(v),
    exp:`Art. 245 LGS: por el valor del último balance. Valor libros por acción = ${ps(pn*1000)}/${nf(na*1000,0)} = $ ${nf(pn/na,4)} ⇒ ${nf(ten,0)} × $ ${nf(pn/na,4)} = <b>${ps(Math.round(v))}</b>. No es la cotización ni el VN.`}]});
def("acrecer",5,"Preferencia y acrecer","Derecho de acrecer",(o={})=>{let N,sa,sb,sc,u,ea,eb;
  N=R(100,1000,10)*100;sa=R(.2,.5,.05);sb=R(.1,.4,.05);sc=1-sa-sb;if(sc<.05){sb=.2;sa=.4;sc=.4}
  ea=N*sa;eb=N*sb;u=N*sc;const a=ea+u*ea/(ea+eb);
  return[{q:`Se emiten ${nf(N,0)} acciones nuevas. A tiene el ${pc(sa,0)}, B el ${pc(sb,0)} y C el ${pc(sc,0)}. C no suscribe; A y B ejercen preferencia y acrecer por todo lo disponible. ¿Cuántas acciones suscribe A en total?`,
    ...mc(Math.round(a),[ea,ea+u/2,ea+u*sa],x=>nf(Math.round(x),0)),num:{v:a,tol:1,unit:"acc."},
    exp:`Preferencia (art. 194): A ${nf(ea,0)}, B ${nf(eb,0)}. Sobrante ${nf(u,0)} se acrece en proporción a lo suscripto en esta emisión: A recibe ${nf(u,0)} × ${nf(ea,0)}/${nf(ea+eb,0)} = ${nf(u*ea/(ea+eb),1)} ⇒ total <b>${nf(Math.round(a),0)}</b>.`}]});

/* ───────── Módulo 6 · Dividendos y consolidación ───────── */
def("divMax",6,"Dividendos","Dividendo máximo",(o={})=>{const cap=k10(3000,10000),rl0=Math.round(cap*R(0,.12,.01)/10)*10,L=k10(0,1500),g=L+k10(500,5000),base=g-L,rl=Math.min(base*.05,cap*.2-rl0),d=base-rl;
  return[{q:`Ganancia del ejercicio ${ps(g)}; pérdidas acumuladas de ejercicios anteriores ${ps(L)}; capital ${ps(cap)}; reserva legal acumulada ${ps(rl0)}. Supuesto: la reserva legal se calcula como 5% de la ganancia una vez absorbidas las pérdidas. ¿Dividendo máximo en efectivo?`,
    ...mc(Math.round(d),[g-g*.05,g,base,g-L-g*.05],x=>ps(Math.round(x))),num:inum(d),
    exp:`Art. 71: primero se cubren pérdidas anteriores ⇒ ${ps(base)}. Reserva legal: min(5% × ${ps(base)}; tope 20% del capital − ${ps(rl0)}) = ${ps(Math.round(rl))}. Dividendo máximo <b>${ps(Math.round(d))}</b> (ganancias realizadas y líquidas, art. 224).`}]});
def("divAcc",6,"Dividendos","Dividendo en acciones",(o={})=>{const cap=R(1000,10000,100)*1000,D=Math.round(cap*R(.05,.3,.01)/1000)*1000,ten=R(1000,50000,500),nw=ten*D/cap;
  return[{q:`Capital ${ps(cap)} en acciones de VN $ 1. La asamblea capitaliza ${ps(D)} de resultados no asignados (dividendo en acciones). ¿Cuántas acciones nuevas recibe un accionista con ${nf(ten,0)} acciones?`,
    ...mc(Math.round(nw),[D/1000,ten*D/(cap+D),ten*.05],x=>nf(Math.round(x),0)),num:{v:nw,tol:1,unit:"acc."},
    exp:`Art. 189: se respeta la proporción. Por cada acción se entregan ${nf(D/cap,4)} nuevas ⇒ ${nf(ten,0)} × ${nf(D/cap,4)} = <b>${nf(Math.round(nw),0)}</b>. Asiento: Resultados no asignados a Capital. No sale caja y el porcentaje no cambia.`}]});
def("consol",6,"Consolidación","Participación de terceros",(o={})=>{const p=o.p??P([.6,.7,.75,.8,.9]),cap=k10(300,1000),rl=k10(20,150),rn=k10(100,800),pnb=cap+rl+rn,t=(1-p)*pnb;
  return[{q:`A tiene el ${pc(p,0)} de B. El PN de B es: capital ${ps(cap)}, reserva legal ${ps(rl)}, resultados no asignados ${ps(rn)}. En el consolidado, ¿cuánto se expone como participación de terceros?`,
    ...mc(Math.round(t),[p*pnb,(1-p)*cap,pnb],x=>ps(Math.round(x))),num:inum(t),
    exp:`PN de B = ${ps(pnb)}; terceros = ${pc(1-p,0)} × ${ps(pnb)} = <b>${ps(Math.round(t))}</b>. Asiento de eliminación: capital, reserva y RNA de B a Participación en sociedades controladas (${ps(p*pnb)}) y a Participación de terceros.`}]});
H.consol=(o={})=>{const p=P([.6,.7,.75,.8,.9]),pnb=k10(800,3000),pr=Math.round(p*pnb*R(1.05,1.5,.01)/10)*10,ll=pr-p*pnb,aA=k10(2000,6000),aB=k10(1500,5000),ac=aA+aB+ll;
  return[{q:`A pagó ${ps(pr)} por el ${pc(p,0)} de B (PN de B ${ps(pnb)}, valores contables iguales a los corrientes). Activos de A sin la inversión ${ps(aA)}; activos de B ${ps(aB)}. ¿Total del activo consolidado?`,
    ...mc(Math.round(ac),[aA+aB,aA+aB+pr,aA+aB+p*pnb],x=>ps(Math.round(x))),num:inum(ac),
    exp:`VPP = ${pc(p,0)} × ${ps(pnb)} = ${ps(p*pnb)}; llave de negocio = ${ps(pr)} − ${ps(p*pnb)} = ${ps(ll)}. La inversión se elimina contra el PN de B y la diferencia queda como llave: activo = ${ps(aA)} + ${ps(aB)} + ${ps(ll)} = <b>${ps(Math.round(ac))}</b>.`}]};

/* ───────── Parte B · ejercicios integradores ───────── */
function exB1(o={}){
  const V=k10(15000,30000),C=Math.round(V*R(.5,.6,.01)/10)*10,Gx=Math.round(V*R(.15,.2,.01)/10)*10,AM=k10(600,1500),
    cc0=k10(1500,4000),cc1=cc0+k10(-300,900),bc0=k10(1500,4000),bc1=bc0+k10(-300,900),cp0=k10(1000,3000),cp1=cp0+k10(-300,700),bu0=k10(5000,12000),bu1=bu0+k10(-300,2000),
    nd=k10(0,3000),cn=k10(0,2000),dv=k10(0,1000),tx=k10(500,2000),
    E=V-C-Gx+AM,dct=(cc0-cc1)+(bc0-bc1)+(cp1-cp0),op=E+dct,cx=bu1-bu0+AM,dc=op-cx+nd-cn-dv-tx;
  const st=op>0&&nd-cn-dv<0?"Genera caja con la operación y la destina a invertir y devolver financiamiento":op>0?"Genera caja operativa pero necesita financiamiento neto para invertir":"La operación consume caja";
  return{t:"Ejercicio · Estado de flujo de efectivo (método indirecto)",mod:2,topic:"Flujo de efectivo",
    intro:`Ventas ${ps(V)}; costo de ventas ${ps(C)}; gastos de administración y comercialización ${ps(Gx)}. Las amortizaciones del ejercicio (${ps(AM)}) están incluidas en costo y gastos. Saldos inicial → final: cuentas a cobrar ${ps(cc0)} → ${ps(cc1)}; bienes de cambio ${ps(bc0)} → ${ps(bc1)}; cuentas a pagar ${ps(cp0)} → ${ps(cp1)}; bienes de uso netos ${ps(bu0)} → ${ps(bu1)} (sin bajas). Nuevos préstamos ${ps(nd)}, cancelaciones ${ps(cn)}, dividendos pagados ${ps(dv)}, impuestos pagados ${ps(tx)}.`,
    parts:[{q:"a) EBITDA ($)",type:"num",v:E,tol:1,unit:"$",exp:`${ps(V)} − ${ps(C)} − ${ps(Gx)} + ${ps(AM)} = <b>${ps(E)}</b>.`},
     {q:"b) Efecto de la variación del capital de trabajo sobre la caja ($, con signo)",type:"num",v:dct,tol:1,unit:"$",exp:`(EI − EF) de cuentas a cobrar y bienes de cambio + (EF − EI) de cuentas a pagar = ${ps(cc0-cc1)} + ${ps(bc0-bc1)} + ${ps(cp1-cp0)} = <b>${ps(dct)}</b>.`},
     {q:"c) Capex ($)",type:"num",v:cx,tol:1,unit:"$",exp:`EF − EI + amortización = ${ps(bu1)} − ${ps(bu0)} + ${ps(AM)} = <b>${ps(cx)}</b>.`},
     {q:"d) Variación de la caja del ejercicio ($, con signo)",type:"num",v:dc,tol:1,unit:"$",exp:`Operativo ${ps(op)} − capex ${ps(cx)} + préstamos ${ps(nd)} − cancelaciones ${ps(cn)} − dividendos ${ps(dv)} − impuestos ${ps(tx)} = <b>${ps(dc)}</b>.`},
     {q:"e) ¿Qué lectura del flujo es correcta?",type:"mc",...mc(st,["Genera caja con la operación y la destina a invertir y devolver financiamiento","Genera caja operativa pero necesita financiamiento neto para invertir","La operación consume caja","El EBITDA es igual al cash flow operativo"].filter(x=>x!==st),x=>x),exp:`Cash flow operativo ${ps(op)}; financiamiento neto (préstamos − cancelaciones − dividendos) ${ps(nd-cn-dv)} ⇒ <b>${st}</b>.`}]}}
function exB2(o={}){
  const cap=k10(4000,12000),rl0=Math.round(cap*R(.05,.15,.01)/10)*10,L=k10(200,1500),g=L+k10(1500,6000),base=g-L,rl=Math.min(base*.05,cap*.2-rl0),d=base-rl,fr=R(.3,.7,.05),dc=Math.round(d*fr/10)*10,da=Math.round((d-dc)/10)*10,pr=R(.31,.55,.01);
  return{t:"Ejercicio · Asamblea y distribución de resultados",mod:6,topic:"Dividendos",
    intro:`Una S.A. (no comprendida en el art. 299) cierra con ganancia del ejercicio ${ps(g)} y pérdidas acumuladas de ejercicios anteriores ${ps(L)}. Capital ${ps(cap)} (acciones de VN $ 1), reserva legal acumulada ${ps(rl0)}. Supuesto: la reserva legal se calcula sobre la ganancia una vez absorbidas las pérdidas.`,
    parts:[{q:"a) Reserva legal a constituir ($)",type:"num",v:rl,tol:1,unit:"$",exp:`5% × (${ps(g)} − ${ps(L)}) = ${ps(base*.05)}, con tope 20% del capital − ${ps(rl0)} = ${ps(cap*.2-rl0)} ⇒ <b>${ps(Math.round(rl))}</b>.`},
     {q:"b) Dividendo máximo distribuible ($)",type:"num",v:d,tol:1,unit:"$",exp:`${ps(base)} − ${ps(Math.round(rl))} = <b>${ps(Math.round(d))}</b>.`},
     {q:`c) Si se paga ${ps(dc)} en efectivo y ${ps(da)} en acciones, ¿cuántas acciones nuevas se emiten?`,type:"num",v:da,tol:1,unit:"acc.",exp:`Con VN $ 1: <b>${nf(da,0)}</b> acciones (Resultados no asignados a Capital), en proporción a las tenencias (art. 189).`},
     {q:`d) La asamblea extraordinaria en segunda convocatoria reúne el ${pc(pr,0)} de las acciones con voto. ¿Se constituye?`,type:"mc",...mc("Sí: en segunda convocatoria basta el 30%",["No: hace falta el 60%","No: hace falta mayoría absoluta del capital","Sí, pero solo para temas ordinarios"],x=>x),exp:`Art. 244: 60% en primera, 30% en segunda (salvo que el estatuto fije otro). ${pc(pr,0)} ≥ 30% ⇒ <b>se constituye</b>.`},
     {q:"e) ¿Puede el directorio pagar un dividendo anticipado a mitad del ejercicio siguiente?",type:"mc",...mc("No: solo pueden hacerlo las sociedades del art. 299; si no, los directores responden solidaria e ilimitadamente",["Sí, si hay caja suficiente","Sí, con aprobación del síndico","Sí, si el estatuto lo autoriza"],x=>x),exp:`Art. 224: dividendos anticipados o de balances especiales solo en sociedades del art. 299 (sujetas a fiscalización estatal permanente).`}]}}
function exB3(o={}){
  const p=P([.6,.7,.75,.8,.9]),cb=k10(400,1500),rb=k10(30,200),nb=k10(100,1200),pnb=cb+rb+nb,pr=Math.round(p*pnb*R(1.05,1.4,.01)/10)*10,vpp=p*pnb,ll=pr-vpp,t=(1-p)*pnb,
    aA=k10(3000,8000),aB=k10(2000,6000),pnA=k10(2000,5000),ac=aA+aB+ll;
  return{t:"Ejercicio · Consolidación",mod:6,topic:"Consolidación",
    intro:`A compra el ${pc(p,0)} de B pagando ${ps(pr)}. PN de B: capital ${ps(cb)}, reserva legal ${ps(rb)}, resultados no asignados ${ps(nb)} (valores contables = valores corrientes). Activos de A sin la inversión ${ps(aA)}; activos de B ${ps(aB)}; PN de A ${ps(pnA)}.`,
    parts:[{q:"a) Valor patrimonial proporcional de la inversión ($)",type:"num",v:vpp,tol:1,unit:"$",exp:`${pc(p,0)} × ${ps(pnb)} = <b>${ps(vpp)}</b>.`},
     {q:"b) Llave de negocio ($)",type:"num",v:ll,tol:1,unit:"$",exp:`Precio − VPP = ${ps(pr)} − ${ps(vpp)} = <b>${ps(ll)}</b>.`},
     {q:"c) Participación de terceros en el consolidado ($)",type:"num",v:t,tol:1,unit:"$",exp:`${pc(1-p,0)} × ${ps(pnb)} = <b>${ps(t)}</b>.`},
     {q:"d) Total del activo consolidado ($)",type:"num",v:ac,tol:1,unit:"$",exp:`${ps(aA)} + ${ps(aB)} + llave ${ps(ll)} = <b>${ps(ac)}</b> (la inversión se elimina).`},
     {q:"e) ¿Para qué NO es adecuado el modelo consolidado, según la clase?",type:"mc",...mc("Para proyectar la capacidad de pago de la controlante, porque mezcla flujos de la holding y de la operativa",["Para mostrar el tamaño del grupo","Para cumplir el art. 62 LGS","Para eliminar operaciones entre sociedades del grupo"],x=>x),exp:`El consolidado no individualiza los flujos de la controlante vs. la controlada y esconde la subordinación estructural: la holding cobra solo dividendos, después de los acreedores de la operativa.`}]}}
function exB4(o={}){
  const K=R(1000,5000,100)*1000,N=R(200,2000,100)*1000,p=R(1.5,4,.25),gm=R(5,40,1)*1000,h=R(.1,.4,.05),oth=R(.1,.3,.05),pr=N*(p-1)-gm,pref=h*N,u=N*oth,acr=u*pref/(N-u),tot=pref+acr;
  return{t:"Ejercicio · Aumento de capital con prima",mod:5,topic:"Capital social",
    intro:`Una S.A. tiene capital ${ps(K)} (acciones ordinarias de VN $ 1). La asamblea extraordinaria aprueba emitir ${nf(N,0)} acciones a $ ${nf(p,2)} con gastos de emisión ${ps(gm)}. El accionista X tiene el ${pc(h,0)}. Accionistas con el ${pc(oth,0)} no suscriben; todos los demás ejercen preferencia y acrecer.`,
    parts:[{q:"a) Reserva especial por prima de emisión ($)",type:"num",v:pr,tol:1,unit:"$",exp:`${nf(N,0)} × ($ ${nf(p,2)} − $ 1) − ${ps(gm)} = <b>${ps(pr)}</b>.`},
     {q:"b) Acciones que X suscribe por preferencia",type:"num",v:pref,tol:1,unit:"acc.",exp:`${pc(h,0)} × ${nf(N,0)} = <b>${nf(pref,0)}</b> (art. 194).`},
     {q:"c) Acciones adicionales que X recibe por acrecer",type:"num",v:acr,tol:1,unit:"acc.",exp:`Sobrante ${nf(u,0)} × lo suscripto por X / lo suscripto por los que acrecen = ${nf(u,0)} × ${nf(pref,0)}/${nf(N-u,0)} = <b>${nf(acr,1)}</b>.`},
     {q:"d) Mínimo que X debe integrar en efectivo al suscribir ($)",type:"num",v:.25*tot*p,tol:1,unit:"$",exp:`Supuesto: el 25% del art. 187 se aplica sobre el precio de suscripción. ${nf(tot,1)} acciones × $ ${nf(p,2)} × 25% = <b>${ps(.25*tot*p)}</b>.`},
     {q:"e) Un accionista que votó en contra, ¿puede ejercer el receso?",type:"mc",...mc("Sí: es un aumento de competencia de la extraordinaria que implica desembolso (art. 245)",["No: el receso solo procede en fusiones","No: nunca procede en aumentos de capital","Sí, pero solo si la sociedad cotiza"],x=>x),exp:`Art. 245: los disconformes pueden separarse en aumentos de capital que competan a la asamblea extraordinaria y que impliquen desembolso; se reembolsa al valor del último balance.`}]}}
const PB=[exB1,exB2,exB3,exB4];

return{G,mc,nf,pc,mon,ps,P,R,sh,PB,
  list:()=>Object.values(G),hasHard:id=>!!H[id],
  make:(id,o)=>{o=o||{};const hd=o.lv===2&&H[id];return(hd?H[id](o):G[id].make(o)).map(x=>Object.assign({gen:id,mod:G[id].mod,topic:G[id].topic,hard:!!hd},x))}};
})();
if(typeof module!=="undefined")module.exports=CF_G;
