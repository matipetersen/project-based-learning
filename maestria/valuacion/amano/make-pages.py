#!/usr/bin/env python3
"""Genera las lecciones «a mano» de Valuación (valuacion/amano/*.html) con el mismo formato y estilo que las de FOS.
El estilo y el tablero de práctica (makeLab) se toman de fos/amano/paridad.html para que las dos materias se vean iguales.
Los tableros usan los generadores de la app (parent.__VAL), así que las cuentas coinciden con los ejercicios de la app.
Todos los números de los ejemplos resueltos se verificaron con Python antes de escribirlos."""
import os,re
H=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(os.path.dirname(H))
src=open(os.path.join(ROOT,"fos","amano","paridad.html"),encoding="utf-8").read()
SKEL=src[:src.index("<title>")]
STYLE=re.findall(r"<style>(.*?)</style>",src,re.S)[1]
js=src[src.index("<script>")+8:src.rindex("</script>")]
KIT=js[:js.index("function drawStatic")]  # fmt, css, pick, rnd, num, erf, N, bs, payoffChart, makeLab

PAGES=[("v-costo","1. Costo de capital"),("v-flujo","2. Flujo de fondos"),("v-cto","3. Capital de trabajo"),("v-vt","4. Valor terminal y equity"),("v-apple","5. Casos Apple y múltiplos")]
def nav(cur):return '<nav class="serie" aria-label="Lecciones a mano de Valuación">'+"".join(f'<a href="#am-{k}"{" aria-current=\"page\"" if k==cur else ""}>{t}</a>' for k,t in PAGES)+'</nav>'

LABKIT=r'''
const V=(()=>{try{return parent!==window&&parent.__VAL||null}catch(e){return null}})();
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function needApp(root){root.innerHTML='<p class="cap">Este tablero usa los ejercicios de la app: abrí la lección desde Valuación.</p>'}
/* Tablero con los generadores de la app: un campo por paso, la solución con la pista de cada paso. */
function gLab(root,keys){if(!V)return needApp(root);const ks=keys.filter(k=>V.G[k]);
 makeLab(root,r=>{const s=r.querySelector("[data-gen]").value,k=s==="r"?pick(ks):s,I=V.G[k].gen();
  const fields=I.steps.map((st,i)=>st.opts?["s"+i,st.l,st.c,st.opts]:["s"+i,st.l,st.a]);
  const sol=I.steps.map(st=>`${st.l}: ${st.opts?st.opts[st.c]:V.f(st.a,Math.abs(st.a)<10?3:2)}${st.u==="%"?"%":st.u==="pp"?" pp":""}. ${st.h}`);sol.push(String(I.exp||"").replace(/<[^>]+>/g,""));
  const o={prob:I.ctx+(I.q?" "+I.q:""),fields,sol,tol:0.01};r.__cur=o;return o},
 `<select data-gen aria-label="Tipo de ejercicio"><option value="r">Ejercicio al azar</option>${ks.map(k=>`<option value="${k}">${V.G[k].title}</option>`).join("")}</select>`)}
'''

def page(key,eyebrow,title,lead,body,labs):
    return (SKEL+f'<title>{title}</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n'
     '<link rel="preconnect" href="https://fonts.googleapis.com">\n'
     '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Source+Sans+3:wght@400;600;700&family=JetBrains+Mono:wght@400;600&display=swap">\n'
     f'<style>{STYLE}.ctrl select{{max-width:100%;min-width:0}}</style>\n<main>\n<header style="display:flex;flex-direction:column;gap:12px">\n  <span class="eyebrow">{eyebrow}</span>\n  <h1>{title}</h1>\n  <p class="lead">{lead}</p>\n{nav(key)}\n</header>\n'
     +body+'\n</main>\n<script>'+KIT+LABKIT+labs+'</script>\n</body></html>\n')

def sec(n,t,inner):return f'\n<section>\n  <h2><span class="n">{n}</span>{t}</h2>\n{inner}\n</section>\n'
def steps(*li):return '<ol class="steps">'+"".join(f'<li><div>{x}</div></li>' for x in li)+'</ol>'
def fbox(*l):return '<div class="f">'+"".join(f'<span>{x}</span>' for x in l)+'</div>'
def table(head,rows,num=()):
    return '<div class="tw"><table><thead><tr>'+"".join(f'<th>{h}</th>' for h in head)+'</tr></thead><tbody>'+"".join('<tr>'+"".join(f'<td{" class=\"n\"" if i in num else ""}>{c}</td>' for i,c in enumerate(r))+'</tr>' for r in rows)+'</tbody></table></div>'
trap=lambda x:f'<div class="trap">{x}</div>'
ok=lambda x:f'<div class="ok">{x}</div>'
exn=lambda x:f'<div class="exnote">{x}</div>'
lab=lambda i:f'<div class="lab" id="{i}"></div>'

# ───────────────────────── 1. Costo de capital ─────────────────────────
costo=page("v-costo","Valuación · Costo de capital","Costo de capital a mano",
 "CAPM, beta desde comparables, WACC con rating por cobertura, deuda tope y riesgo país. Paso a paso, con los errores que ya te pasaron y un tablero con los ejercicios de la app.",
 sec(1,"La idea en una frase",'<p>El costo de capital es <b>lo que exigen quienes ponen la plata</b>. Los accionistas exigen k_e, que sale del CAPM: una tasa sin riesgo más un premio proporcional al riesgo que no se puede diversificar (β). Los acreedores exigen k_d. El WACC promedia los dos con los pesos de <b>mercado</b> de deuda y equity, y le descuenta a la deuda el escudo fiscal.</p>'
  +fbox("<b>k_e</b> = r_f + β·(r_m − r_f)  [+ λ·CRP en emergentes]","<b>WACC</b> = E/(D + E)·k_e + D/(D + E)·k_d·(1 − t)"))
 +sec(2,"CAPM, Blume y la prima implícita",steps(
   "<b>Prima de mercado:</b> es r_m − r_f, no r_m. Si te dan el retorno del mercado, restale la tasa libre de riesgo.",
   "<b>Ajuste de Blume:</b> β ajustado = 0,67·β + 0,33. Con β = 1,30: 0,67 × 1,30 + 0,33 = <b>1,201</b>. Acerca el beta a 1 porque los betas extremos tienden a volver a la media.",
   "<b>Retorno de mercado implícito:</b> si un portafolio con β = 0,8 rinde 9% y r_f = 3%, la prima es (9 − 3)/0,8 = <b>7,5%</b>, así que r_m = 10,5%. Una acción con β = 1,2 rinde 3 + 1,2 × 7,5 = <b>12%</b>.")
  +trap("<b>Trampa que ya te pasó:</b> en el CAPM con retorno de mercado implícito, la prima se despeja dividiendo por el β del portafolio. Si usás r_p − r_f directo como prima, te da otro número."))
 +sec(3,"Beta desde comparables: desapalancar, promediar, reapalancar",
  '<p>El β de una comparable trae su propia estructura de deuda. Para usarlo en tu empresa, primero le sacás esa deuda (β desapalancado, el riesgo del negocio puro), promediás los negocios y después le ponés la deuda de tu empresa.</p>'
  +fbox("<b>β_U</b> = β_L / [1 + (1 − t)·D/E]  ← con el D/E de cada comparable","<b>β_L</b> = β_U·[1 + (1 − t)·D/E]  ← con el D/E de tu empresa")
  +'<p>Ejemplo: t = 25%. Comparable A: β 1,10, capitalización 2.000, deuda neta 500. Comparable B: β 0,90, capitalización 1.000, deuda neta 400. Tu empresa: capitalización 800, deuda neta 400.</p>'
  +table(["Paso","Cuenta","Resultado"],[["β_U de A","1,10 / [1 + 0,75 × 500/2.000]","0,9263"],["β_U de B","0,90 / [1 + 0,75 × 400/1.000]","0,6923"],["Promedio","(0,9263 + 0,6923)/2","0,8093"],["β_L de tu empresa","0,8093 × [1 + 0,75 × 400/800]","<b>1,1128</b>"]],num=(2,))
  +trap("<b>Trampa que ya te pasó:</b> promediar los β apalancados y reapalancar eso, o desapalancar cada comparable con el D/E de tu empresa. Cada comparable se desapalanca con su propio D/E; tu D/E aparece recién al final."))
 +sec(4,"WACC con rating por cobertura",
  '<p>Cuando la empresa no tiene rating, se lo «ponés» por su cobertura de intereses: EBIT/intereses te ubica en una banda de rating, la banda te da el default spread y k_d = r_f + spread.</p>'
  +steps("<b>Cobertura</b> = EBIT/intereses = 1.900/500 = <b>3,8</b>.",
   "<b>Banda:</b> con la tabla del ejercicio (2,5–3,5 → BB, spread 2%; 3,5–4,5 → BBB, 1%; 4,5–6 → A, 0,8%), 3,8 cae en <b>BBB</b>: spread 1%.",
   "<b>k_d</b> = r_f + spread = 2,5% + 1% = 3,5% → después de impuestos 3,5% × (1 − 0,25) = <b>2,625%</b>.",
   "<b>k_e</b> = r_f + β·ERP = 2,5% + 1,0 × 5% = <b>7,5%</b>.",
   "<b>Pesos a valor de mercado:</b> E = 100 millones de acciones × $200 = 20.000; D = 10.000; D/(D + E) = 1/3.",
   "<b>WACC</b> = 2/3 × 7,5% + 1/3 × 2,625% = 5,0% + 0,875% = <b>5,875%</b>.")
  +trap("<b>Trampa que ya te pasó (0 de 2):</b> usar el valor de libros del equity o olvidar que el spread se suma a r_f para obtener k_d. El equity es acciones × precio.")
  +exn("<b>Deuda tope por EBITDA:</b> si el banco presta hasta 3× EBITDA, D = 3 × EBITDA. Con ese D calculás D/E, reapalancás el β, sacás k_e y recién ahí el WACC. El orden importa: la deuda define el β."))
 +sec(5,"Riesgo país: Damodaran y Godfrey–Espinosa",
  table(["Método","Fórmula","Ejemplo"],[["Damodaran","k_e = r_f + β·ERP + λ·CRP, con CRP = spread soberano × σ acciones/σ bonos","Spread 7%, σ ratio 1,5 → CRP 10,5%. r_f 4%, β 1,1, ERP 5%, λ 0,8: k_e = 4 + 5,5 + 8,4 = <b>17,9%</b>"],
   ["Godfrey–Espinosa","k_e = r_f + β ajustado·ERP + spread, con β ajustado = β_L × 0,6 × σ local/σ EE.UU.","β_U 1,0, D/E 25%, t 30% → β_L 1,175. Factor 0,6 × 8/3 = 1,6 → β ajustado 1,88. r_f 2%, ERP 5%, EMBI 600 pb: k_e = 2 + 9,4 + 6 = <b>17,4%</b>"]])
  +trap("<b>Trampa que ya te pasó:</b> en Godfrey–Espinosa el riesgo país entra entero (el spread) y el β se ajusta por volatilidad relativa con la constante 0,6. En Damodaran el spread se multiplica por σ acciones/σ bonos y se pondera por λ."))
 +sec(6,"Receta para el examen",steps(
   "Identificá qué te piden: k_e, k_d o WACC. Anotá r_f, ERP, β, t.",
   "Si el β viene de comparables: desapalancá cada uno con su D/E, promediá, reapalancá con el tuyo.",
   "k_d: rating (o cobertura → rating) → spread → r_f + spread. Después × (1 − t).",
   "Pesos de mercado: E = acciones × precio. Si te dan D/E, D/(D + E) = (D/E)/(1 + D/E).",
   "Emergentes: sumá el riesgo país con el método que pide el enunciado.",
   "Chequeo: k_d(1 − t) < WACC < k_e."))
 +sec(7,"Practicá a mano",'<p>Hacé las cuentas en papel y cargá los resultados (podés usar coma decimal). Los porcentajes van sin el signo: 5,875 para 5,875%.</p>'+lab("lab1")),
 'gLab(document.getElementById("lab1"),["betac","betaq","waccn","capmrm","capm","wacc","circ","crp","gode","waccq","pr8","pr17"]);')

# ───────────────────────── 2. Flujo de fondos ─────────────────────────
WHY='''const WHY={FCFF:{"EBIT":"Es el resultado operativo: el punto de partida.","Impuestos sobre el EBIT":"Impuesto operativo, como si no hubiera deuda. El escudo de los intereses va en el WACC.","Depreciación y amortización":"Gasto sin salida de caja que ya restaste dentro del EBIT.","Capex":"Inversión en activo fijo.","Aumento de cuentas a cobrar":"Ventas que todavía no cobraste: caja atrapada.","Aumento de inventarios":"Caja inmovilizada en stock.","Aumento de cuentas a pagar":"Compras que todavía no pagaste: los proveedores financian la operación.","Aumento de la caja operativa":"Caja que la operación necesita tener: es capital de trabajo.","Aumento de la caja excedente":"No es operativa. Se suma al final, del EV al equity; contarla acá es doble conteo.","Intereses pagados":"El costo de la deuda ya está en el WACC. Restarlo acá es doble conteo.","Escudo fiscal de los intereses":"Ya está en el WACC, por k_d·(1 − t).","Emisión neta de deuda":"Es financiamiento, no operación.","Dividendos pagados":"Es un uso del flujo del accionista, no un flujo de la empresa.","Recompra de acciones":"Es un uso del flujo del accionista, no un flujo de la empresa.","Revaluación de PP&E (sin movimiento de caja)":"No mueve caja.","Ganancia por venta de un activo no operativo":"No es operativa: el activo no operativo se suma aparte, del EV al equity.","Pago de leases (leases tratados como deuda)":"Si el lease es deuda, su pago es financiero (y el EBITDA va antes del costo del lease)."},
FCFE:{"Intereses pagados":"Es lo que se lleva la deuda antes que el accionista.","Escudo fiscal de los intereses":"Partiste de impuestos sobre el EBIT; los intereses bajan el impuesto que realmente pagás.","Emisión neta de deuda":"La deuda nueva neta es caja disponible para el accionista."}};
const why=(v,l)=>(v==="FCFE"&&WHY.FCFE[l])||WHY.FCFF[l]||"";
function flowLab(root){if(!V)return needApp(root);
 makeLab(root,r=>{const F=V.genFlow(),ans=s=>s===1?0:s===-1?1:2,fi=x=>fmt(x,0);
  const fields=F.rows.map((r,i)=>["r"+i,`${r.l} (${fi(r.a)})`,ans(r.s),["Suma","Resta","No entra"]]);fields.push(["tot",`${F.v} resultante`,F.tot]);
  return r.__cur={prob:`Armá el ${F.v} con estas partidas (t = ${fmt(F.t*100,0)}%). Para cada una elegí si suma, resta o no entra, y después calculá el total.`,fields,tol:0.5,
   sol:[...F.rows.map(r=>`${r.l}: ${r.s===1?"suma":r.s===-1?"resta":"no entra"}. ${why(F.v,r.l)}`),`${F.v} = ${F.rows.filter(r=>r.s).map(r=>(r.s>0?"+ ":"− ")+fi(r.a)).join(" ")} = ${fi(F.tot)}`]}})}
'''
flujo=page("v-flujo","Valuación · Flujo de fondos","Flujo de fondos a mano",
 "Qué entra y qué no en el FCFF y en el FCFE, partida por partida y con el porqué de cada una. Del EBITDA al FCFF, del FCFF al FCFE, y un tablero para armar flujos hasta que salgan solos.",
 sec(1,"La idea en una frase",'<p>El <b>FCFF</b> es la caja que genera la operación para <b>todos</b> los que la financian, antes de pagarles: no lleva nada de deuda. El <b>FCFE</b> es lo que le queda al <b>accionista</b> después de pagarle a la deuda. Cada flujo va con su tasa: FCFF con el WACC, FCFE con k_e.</p>'
  +fbox("<b>FCFF</b> = EBIT·(1 − t) + Depreciación − Capex − ΔCTO","<b>FCFE</b> = FCFF − Intereses·(1 − t) + ΔDeuda neta"))
 +sec(2,"Partida por partida: suma, resta o no entra",
  '<p>Antes de calcular, clasificá cada partida con tres preguntas: <b>¿es operativa?</b> <b>¿mueve caja?</b> <b>¿ya está contada en la tasa?</b></p>'
  +table(["Partida","FCFF","FCFE","Por qué"],[
   ["EBIT","Suma","Suma","Resultado operativo: punto de partida."],
   ["Impuestos sobre el EBIT","Resta","Resta","Impuesto operativo, como si no hubiera deuda."],
   ["Depreciación y amortización","Suma","Suma","Gasto sin caja que ya restaste en el EBIT."],
   ["Capex","Resta","Resta","Inversión en activo fijo."],
   ["Aumento de cuentas a cobrar, inventarios o caja operativa","Resta","Resta","Capital de trabajo: caja atrapada en la operación."],
   ["Aumento de cuentas a pagar","Suma","Suma","Los proveedores financian la operación."],
   ["Intereses pagados","No entra","Resta","En el FCFF ya están en el WACC: restarlos es doble conteo."],
   ["Escudo fiscal de los intereses","No entra","Suma","En el FCFF está en k_d·(1 − t)."],
   ["Emisión neta de deuda","No entra","Suma","Financiamiento: solo le importa al accionista."],
   ["Caja excedente, dividendos, recompras, revaluaciones, venta de activos no operativos","No entra","No entra","No son flujo operativo (o no mueven caja)."]])
  +trap("<b>Tu patrón (0 de 3 en el armado):</b> la fórmula del FCFF te sale, pero al armarlo partida por partida metés intereses, dividendos o la caja excedente. Si una partida es de financiamiento o no mueve caja, en el FCFF no entra."))
 +sec(3,"Del EBITDA al FCFF, paso a paso",
  '<p>Ventas 1.000, margen EBITDA 25%, depreciación 40, capex 70, t = 30%. El capital de trabajo operativo aumenta 15.</p>'
  +steps("<b>EBITDA</b> = 1.000 × 25% = 250.","<b>EBIT</b> = 250 − 40 = <b>210</b>.","<b>NOPAT</b> = 210 × (1 − 0,30) = <b>147</b>. El impuesto va sobre el EBIT, no sobre el EBITDA.","<b>FCFF</b> = 147 + 40 − 70 − 15 = <b>102</b>.")
  +trap("<b>Trampa:</b> calcular el impuesto sobre el EBITDA (te da más impuesto del real) o sumar la depreciación sin haberla restado antes."))
 +sec(4,"Del FCFF al FCFE",
  '<p>Mismo caso: intereses 20, deuda nueva neta 10.</p>'
  +steps("<b>Intereses después de impuestos</b> = 20 × (1 − 0,30) = 14.","<b>FCFE</b> = 102 − 14 + 10 = <b>98</b>.")
  +exn("<b>Flujo y tasa juntos:</b> FCFF con el WACC te da el EV; FCFE con k_e te da directamente el equity. Mezclarlos (FCFE con WACC, o FCFF con k_e) es el error clásico de «tasa y flujo»."))
 +sec(5,"Receta para el examen",steps("Decidí qué flujo te piden (FCFF o FCFE) y con qué tasa se descuenta.","Clasificá cada partida: operativa, financiera o sin caja.","Impuesto sobre el EBIT (NOPAT).","Sumá depreciación, restá capex y la variación del capital de trabajo (aumento resta).","FCFE: restá intereses después de impuestos y sumá la deuda nueva neta.","Chequeo: en el FCFF no aparece ninguna palabra de deuda."))
 +sec(6,"Practicá: armar el flujo partida por partida",'<p>Para cada partida elegí si suma, resta o no entra; después calculá el total. Así se entrena la clasificación, que es donde fallás.</p>'+lab("lab1"))
 +sec(7,"Practicá: cálculos de flujo",'<p>Ejercicios de la app con números nuevos.</p>'+lab("lab2")),
 WHY+'flowLab(document.getElementById("lab1"));gLab(document.getElementById("lab2"),["fcff","fcffq","fcfpl","ebitdax","fcfe","fcfeab","pr3","pr9","reinv","ebitdagr"]);')

# ───────────────────────── 3. Capital de trabajo ─────────────────────────
cto=page("v-cto","Valuación · Capital de trabajo","Capital de trabajo a mano",
 "De los días a los saldos, de los saldos a la variación, y de la variación al flujo con el signo correcto. Con el ciclo de caja, la tabla de balance y el caso del capital de trabajo negativo.",
 sec(1,"La idea en una frase",'<p>El capital de trabajo operativo es <b>la plata que la operación tiene atrapada</b>: lo que vendiste y no cobraste, lo que compraste y está en stock, y la caja mínima para operar, menos lo que todavía no le pagaste a los proveedores. Al flujo no entra el nivel sino la <b>variación</b>: si aumenta, resta.</p>'
  +fbox("<b>CTO</b> = Cuentas a cobrar + Inventario + Caja operativa − Cuentas a pagar","<b>Efecto en el FCFF</b> = −(CTO final − CTO inicial)"))
 +sec(2,"De los días a los saldos",
  table(["Rubro","Fórmula","Base"],[["Cuentas a cobrar","Ventas × DSO/365","Ventas"],["Inventario","CMV × DIO/365","Costo de ventas"],["Cuentas a pagar","CMV × DPO/365","Costo de ventas"],["Ciclo de caja","DIO + DSO − DPO","Días"]])
  +trap("<b>Tu error de los 3 seguidos:</b> calcular inventario y proveedores sobre las ventas. Se calculan sobre el costo de ventas (CMV); solo las cuentas a cobrar van sobre ventas. Si el enunciado da los días sobre ventas, usá ventas."))
 +sec(3,"Ejemplo completo",
  '<p>Ventas: 2.000 en el año 0 y 2.200 en el año 1 (+10%). CMV = 60% de las ventas. DSO 45, DIO 60, DPO 30. Caja operativa = 2% de las ventas.</p>'
  +table(["Rubro","Año 0","Año 1"],[["Cuentas a cobrar (ventas × 45/365)","246,58","271,23"],["Inventario (CMV × 60/365)","197,26","216,99"],["Caja operativa (2% de ventas)","40,00","44,00"],["Cuentas a pagar (CMV × 30/365)","−98,63","−108,49"],["<b>CTO</b>","<b>385,21</b>","<b>423,73</b>"]],num=(1,2))
  +steps("<b>Variación</b> = 423,73 − 385,21 = <b>38,52</b> (aumentó).","<b>Efecto en el FCFF</b> = <b>−38,52</b>: con ventas que crecen y días constantes, el CTO crece al mismo ritmo y consume caja.","<b>Chequeo:</b> 10% × 385,21 = 38,52 ✓. Con días constantes, ΔCTO = g × CTO inicial.")
  +ok("<b>Ciclo de caja</b> = 60 + 45 − 30 = <b>75 días</b>: cada peso de venta queda 75 días atrapado antes de volver como caja."))
 +sec(4,"Desde una tabla de balance",
  '<p>Si te dan el balance, armá el CTO solo con los rubros operativos: inventarios + cuentas por cobrar − cuentas por pagar (más la caja operativa, si el enunciado la separa). La caja excedente, la deuda financiera y la deuda impositiva de largo plazo <b>no</b> integran el capital de trabajo.</p>'
  +exn("<b>Capital de trabajo negativo (Apple):</b> pasa de −27,76 a −27,13. Lo que importa es la variación: −27,13 − (−27,76) = +0,62, un aumento, que <b>resta</b> 0,62 del FCFF. El nivel negativo ya es financiamiento de proveedores; no suma por ser negativo."))
 +sec(5,"Cambio en los días",'<p>Si mejora la cobranza (baja el DSO) o se estira el pago a proveedores (sube el DPO), el CTO baja y libera caja: suma al flujo de ese año. El efecto es de una sola vez; después, con los días estables, el CTO vuelve a crecer con las ventas.</p>')
 +sec(6,"Receta para el examen",steps("Saldos con su base: cobros sobre ventas, inventario y proveedores sobre CMV.","CTO = cobrar + inventario + caja operativa − pagar, para los dos años.","Variación = final − inicial.","Al flujo, con signo contrario: aumento resta, baja suma.","Chequeo: con días constantes, ΔCTO = crecimiento × CTO inicial."))
 +sec(7,"Practicá a mano",lab("lab1")),
 'gLab(document.getElementById("lab1"),["cto","dwk","dwkdays","pr11"]);')

# ───────────────────────── 4. Valor terminal, APV y equity ─────────────────────────
vt=page("v-vt","Valuación · Valor terminal, APV y equity","Valor terminal y equity a mano",
 "Gordon con el flujo correcto, el descuento al año correcto, la g implícita en un múltiplo, el APV y el puente del EV al valor de la acción.",
 sec(1,"Gordon, paso a paso",
  fbox("<b>VT_n</b> = FCF_(n+1) / (WACC − g) = FCF_n·(1 + g) / (WACC − g)","<b>VP del VT</b> = VT_n / (1 + WACC)^n")
  +'<p>Último año explícito: año 5, con FCF₅ = 100. g = 2%, WACC = 9%.</p>'
  +steps("<b>FCF₆</b> = 100 × 1,02 = 102.","<b>VT₅</b> = 102/(9% − 2%) = <b>1.457,14</b>. Está expresado en el año 5, no en el 6.","<b>VP</b> = 1.457,14/1,09⁵ = 1.457,14/1,5386 = <b>947,04</b>.")
  +trap("<b>Trampas típicas:</b> usar FCF₅ en lugar de FCF₆ en el numerador, descontar el VT con exponente 6, o usar una g mayor o igual al WACC (el valor explota o da negativo)."))
 +sec(2,"La g implícita en un múltiplo",
  '<p>Si el VT vale M veces un flujo, despejás qué crecimiento perpetuo está suponiendo ese múltiplo. Depende de sobre qué flujo esté el múltiplo:</p>'
  +table(["Si M es…","g implícita"],[["VT / FCF_n (último año explícito)","g = (M·WACC − 1)/(M + 1)"],["VT / FCF_(n+1)","g = WACC − 1/M"]])
  +exn("<b>Apple (Clase 5):</b> VT = 30,2× EBITDA; M = VT/FCFF₂₀₃₁ = 37,39; WACC 9,4% → g = (37,39 × 0,094 − 1)/38,39 = <b>6,55%</b> nominal. Con 2,7% de inflación, g real = 1,0655/1,027 − 1 = 3,75%: demasiado para una perpetuidad."))
 +sec(3,"APV: la empresa sin deuda más el escudo",
  fbox("<b>APV</b> = V_U + VP(escudo fiscal)","V_U = FCFF / k_u · Con deuda perpetua, VP(escudo) = t·D")
  +'<p>FCFF perpetuo 100, k_u = 12%, D = 300, t = 30%.</p>'
  +steps("<b>V_U</b> = 100/12% = <b>833,33</b>.","<b>VP escudo</b> = 0,30 × 300 = <b>90</b>.","<b>APV</b> = 923,33. WACC equivalente = 100/923,33 = 10,83%. Equity = 923,33 − 300 = 623,33.")
  +trap("<b>Trampa:</b> descontar V_U con el WACC. El WACC ya incluye el escudo: si además lo sumás aparte, lo contás dos veces."))
 +sec(4,"Del EV al valor de la acción",
  table(["","Importe"],[["EV (valor operativo)","5.000"],["− Deuda financiera","−1.200"],["− Leases (si los tratás como deuda)","−300"],["+ Caja excedente","+250"],["<b>= Equity</b>","<b>3.750</b>"],["÷ 100 acciones","<b>37,50 por acción</b>"]],num=(1,))
  +trap("<b>Trampa:</b> restar la caja excedente en vez de sumarla, o restar leases cuando el EBITDA del múltiplo ya está después del costo del lease (doble conteo)."))
 +sec(5,"Receta para el examen",steps("VT con el flujo del año siguiente al último explícito.","Descontalo con el exponente del último año explícito.","Si te dan un múltiplo, convertilo a g implícita y juzgá si es razonable.","APV: k_u para la empresa sin deuda, escudo aparte.","Equity = EV − deuda − leases + caja excedente (+ activos no operativos)."))
 +sec(6,"Practicá a mano",lab("lab1")),
 'gLab(document.getElementById("lab1"),["gordon","gimpl","mperp","tvroc","fvg","apv","apvf","bridge","leases","pr19","pr15"]);')

# ───────────────────────── 5. Casos Apple y múltiplos ─────────────────────────
MCLAB='''function mcLab(root,bank){if(!V||!V[bank])return needApp(root);
 makeLab(root,r=>{const q=pick(V[bank]),o=shuffle(q.opts);return r.__cur={prob:q.q,fields:[["a","Tu respuesta",o.findIndex(x=>x.err===null),o.map(x=>x.s)]],sol:[q.exp]}})}
'''
apple=page("v-apple","Valuación · Clase 5","Casos Apple y múltiplos a mano",
 "Los números clave del caso Apple y el mecanismo detrás de cada uno, el efecto mix del margen bruto, la conciliación de PP&E, el pentágono de McKinsey y el ajuste de múltiplos entre mercados.",
 sec(1,"El caso en una tabla",
  '<p>Cada fila es una pregunta posible de examen: el número del caso, la cuenta y lo que hay que entender.</p>'
  +table(["Tema","Cuenta","Qué entender"],[
   ["β apalancado","1,09 × (1 + 0,83 × 0,20) = 1,27","Hamada con el D/E objetivo, no el actual."],
   ["Deuda adicional a 3× EBITDA","3 × 172 − 80 = 436","Tope menos la deuda que ya tiene."],
   ["EV/EBITDA implícito (current)","4.369/171,56 = 25,5×","Current = sobre el EBITDA de los últimos 12 meses; forward, sobre el proyectado."],
   ["Equity contra precio","4.369 − 80 + 137 = 4.426 → −11,5%","La caja excedente se suma; el DCF da menos que la capitalización."],
   ["g implícita en el VT","(37,39 × 0,094 − 1)/38,39 = 6,55%","Real 3,75%: demasiado alta para una perpetuidad."],
   ["VP del VT","3.546,9/1,093⁵ = 2.274","Exponente del último año explícito. El VT pesa ≈81% del DCF."],
   ["Capital de trabajo negativo","−27,13 − (−27,76) = +0,62 → resta","Importa la variación, no el nivel."],
   ["Intereses del año","(80,11 + 500,11)/2 × 4,51% = 13,08","Sobre la deuda promedio del año."],
   ["Lanzamiento del iPhone","Septiembre, al cierre del año fiscal","Las ventas aparecen en el primer trimestre del año siguiente."]])
  +ok("<b>Conclusión del caso:</b> ningún escenario de la tabla de sensibilidad da prima positiva (de −3,1% a −47,2%). Apple luce sobrevaluada, y el múltiplo de 30,2× ya exige un crecimiento real perpetuo elevado."))
 +sec(2,"Efecto mix del margen bruto",
  '<p>El margen bruto total cambia por tres motivos: cambia la mezcla (servicios pesa más), cambia el margen de servicios y cambia el de productos.</p>'
  +fbox("<b>Mix</b> = Δ share de servicios × (margen servicios₀ − margen productos₀)","<b>Servicios</b> = share₁ × Δ margen de servicios","<b>Productos</b> = (1 − share₁) × Δ margen de productos")
  +'<p>Servicios pasa de 20% a 22% de las ventas; su margen de 72% a 73%; productos de 37% a 36,5%.</p>'
  +steps("<b>Mix</b> = 0,02 × (72 − 37) = <b>0,70 pp</b>.","<b>Servicios</b> = 0,22 × 1 = <b>0,22 pp</b>.","<b>Productos</b> = 0,78 × (−0,5) = <b>−0,39 pp</b>.","<b>Total</b> = 0,53 pp. Chequeo: 44,00% → 44,53% ✓.")
  +trap("<b>Trampa que ya te pasó:</b> atribuir todo el cambio al mix. El mix se calcula con los márgenes iniciales; los cambios de margen, con el share final."))
 +sec(3,"Conciliación de PP&E",fbox("PP&E bruto inicial + capex − bajas = PP&E bruto final","Depreciación acumulada inicial + depreciación del año − depreciación de las bajas = final","Valor neto de las bajas = bajas brutas − su depreciación acumulada")
  +'<p>Si el neto de las bajas es chico, se dieron de baja activos casi totalmente amortizados.</p>')
 +sec(4,"Pentágono de McKinsey",
  '<p>Cinco valores ordenados: mercado → interno («tal como está») → con mejoras internas → con mejoras externas → con reestructuración.</p>'
  +table(["Concepto","Cuenta","Ejemplo (20 · 23 · 31 · 47 · 52)"],[["Oportunidad máxima para un tercero","Reestructuración − mercado","52 − 20 = 32"],["Piso del vendedor","Valor interno","23"],["Zona de acuerdo","De piso a techo","23 a 52: amplitud 29"]],num=(2,))
  +trap("<b>Trampa que ya te pasó:</b> tomar el valor de mercado como piso. El vendedor no vende por debajo de lo que la empresa vale para él (valor interno)."))
 +sec(5,"Ajuste de múltiplos entre mercados",
  fbox("Factor = múltiplo del mercado local / múltiplo del mercado de referencia","Múltiplo ajustado = múltiplo del comparable × factor")
  +'<p>Comparables de EE.UU. a 15× EBITDA; mercado local a 4,5× contra 15× del de referencia → factor 30% → múltiplo ajustado 4,5×. Con EBITDA 200: EV = 900.</p>'
  +exn("El factor es un cociente de <b>mercados</b>, no de empresas. Captura riesgo país, tasas y liquidez; hay que recalcularlo con datos actuales."))
 +sec(6,"Practicá: preguntas del caso Apple",'<p>Las 15 preguntas de la Clase 5 de la app, con la explicación de cada distractor.</p>'+lab("lab1"))
 +sec(7,"Practicá: cálculos del caso",lab("lab2")),
 MCLAB+'mcLab(document.getElementById("lab1"),"APPLE5");gLab(document.getElementById("lab2"),["mix","ppe","pent","mult","evx","spitz"]);')

for k,html in (("v-costo",costo),("v-flujo",flujo),("v-cto",cto),("v-vt",vt),("v-apple",apple)):
    open(os.path.join(H,k+".html"),"w",encoding="utf-8").write(html)
print("Lecciones a mano de Valuación generadas:",[k for k,_ in PAGES])
