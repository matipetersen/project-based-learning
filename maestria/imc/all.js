/* IMC · contenido propio: módulos, lecciones y banco de preguntas conceptuales.
   Las preguntas marcadas con ex:n reproducen el concepto de la pregunta n del final del 04/09/2024 (redactadas de nuevo).
   cat: índice de la opción que marcó la clave oficial cuando difiere de la correcta (se muestra como advertencia). */
const IMC_MODS=[
 {n:1,t:"Mercados y macrofinance",c:"Qué es el mercado de capitales, cómo se regula y cómo leer la economía en los precios."},
 {n:2,t:"Operatoria, instrumentos y cálculo",c:"Primario y secundario, inversores, cómo se opera, long/short, cripto y tasas."},
 {n:3,t:"Renta fija",c:"Bonos: términos, precio y TIR, duration, DV01, convexidad, curva, forwards y default."},
 {n:4,t:"Acciones",c:"Derechos, apalancamiento, valuación por flujos y múltiplos, estilos y análisis técnico."},
 {n:5,t:"Portafolios",c:"Riesgo y retorno, diversificación, frontera eficiente, asignación, Sharpe y VaR."},
 {n:6,t:"Asset pricing",c:"CAPM, beta, SML y APT."}];

const IMC_LESSONS=[
/* ── Módulo 1 ── */
{id:"m1a",mod:1,t:"Sistema financiero vs. mercado de capitales",gens:[],qs:["x10","c101","c102","x09"],b:`
<p>La inversión real (máquinas, plantas, proyectos) se financia con ahorro. Hay dos caminos para que el ahorro llegue a quien invierte:</p>
<ul><li><b>Sistema financiero (bancos):</b> el ahorrista deposita y el banco presta. El depositante tiene un crédito contra el <i>banco</i>, no contra el que tomó el préstamo. El banco gana el <b>spread</b> entre la tasa activa y la pasiva y asume el riesgo de crédito.</li>
<li><b>Mercado de capitales:</b> el ahorrista compra directamente el instrumento (bono, acción) del emisor. <b>No hay intermediación</b>: el retorno depende directamente del emisor y del destino de los fondos. Brokers y mercados solo conectan puntas.</li></ul>
<p><b>Regulación.</b> La bancaria busca <i>proteger al depositante</i>: encajes, requisitos de capital, seguro de depósitos. La del mercado de capitales <b>no garantiza que no pierdas</b>: busca que la información sea completa, oportuna y pareja para todos (régimen de oferta pública, prospectos, hechos relevantes, sanción al uso de información privilegiada). En Argentina regula la CNV; en EE. UU., la SEC.</p>
<p class="key">Idea clave: en el banco el riesgo lo absorbe el intermediario; en el mercado de capitales lo asumís vos, con información transparente.</p>`},
{id:"m1b",mod:1,t:"Macrofinance: leer la economía en los precios",gens:[],qs:["x17","c103","c104","c105","c106"],b:`
<p><b>Macrofinance</b> es inferir qué espera el mercado de las variables macro (crecimiento, inflación, tasas, riesgo) mirando <i>precios</i> de activos, en lugar de encuestas o modelos econométricos.</p>
<ul><li><b>Curva de tasas:</b> su pendiente resume expectativas de tasas y crecimiento. Una curva <b>invertida</b> (cortas &gt; largas, p. ej. 2 vs. 10 años) históricamente anticipa recesiones.</li>
<li><b>Inflación esperada (breakeven):</b> TIR de un bono nominal − TIR real de un bono indexado del mismo plazo (TIPS en EE. UU., CER en Argentina).</li>
<li><b>Spreads de crédito:</b> rendimiento corporativo (sobre todo high yield) − Treasury. Se amplían cuando sube la aversión al riesgo.</li>
<li><b>VIX:</b> volatilidad implícita de opciones sobre el S&amp;P 500 a 30 días (“índice del miedo”).</li>
<li><b>Dólar, commodities y acciones cíclicas vs. defensivas</b>: termómetros del ciclo global.</li></ul>
<p class="key">Precio = señal. La pregunta no es “qué va a pasar” sino “qué ya está descontado” y si tu visión difiere.</p>`},
{id:"m1c",mod:1,t:"Recorrido 2008 → hoy",gens:[],qs:["x18","x02","c107","c108"],b:`
<ul><li><b>2008:</b> quiebra de Lehman (15/09/2008). La Fed lleva la tasa a 0–0,25% (dic-2008) y arranca el <b>QE</b>: compra masiva de bonos con emisión de dinero, que baja las tasas largas y sostiene los precios de los activos. La respuesta que se considera clave en el curso es esa emisión contra compra de activos (el rescate del Tesoro, TARP, fue en octubre de 2008).</li>
<li><b>2013, taper tantrum:</b> el solo anuncio de reducir las compras dispara las tasas largas y golpea a emergentes.</li>
<li><b>2014–2019, intento de normalización:</b> fin del QE, subas de tasa (dic-2015 a dic-2018) y reducción del balance. Casi todos los activos sufren, pero las <b>acciones de EE. UU. rinden bien</b> gracias al crecimiento sólido.</li>
<li><b>2020:</b> COVID. Tasa a cero y QE sin límite: rebote fuerte de activos de riesgo.</li>
<li><b>2022–2023:</b> inflación alta, la Fed sube tasas de forma agresiva (de 0 a 5,25–5,50%). Caen juntos bonos y acciones: la diversificación tradicional 60/40 falla.</li>
<li><b>Desde sep-2024:</b> comienzan los recortes.</li></ul>
<p class="key">Patrón: la tasa de la Fed es la tasa de descuento del mundo. Sube la tasa → baja el valor presente de todo, salvo que el crecimiento compense.</p>`},
/* ── Módulo 2 ── */
{id:"m2a",mod:2,t:"Primario, secundario y quiénes invierten",gens:[],qs:["x19","c201","c202","c203","x11"],b:`
<p><b>Mercado primario:</b> el emisor coloca títulos nuevos y recibe los fondos. <b>Secundario:</b> los inversores comercian entre sí; el emisor no recibe nada, pero el secundario da <i>liquidez</i> y precio, y eso abarata el primario.</p>
<p><b>Oferta pública</b> (régimen regulado, prospecto, cualquier inversor) vs. <b>oferta privada</b> (inversores calificados, menos requisitos). En una oferta pública el <b>colocador/underwriter</b> arma el libro (<i>bookbuilding</i>), fija precio y puede ampliar la emisión si hay demanda (<b>greenshoe</b>).</p>
<p><b>Inversores:</b></p>
<ul><li><b>Minoristas</b>, vía bancas privadas o brokers (en Argentina, ALyC).</li>
<li><b>Fondos comunes de inversión</b> (mutual funds) y <b>ETFs</b>: delegan la gestión, con reglas de inversión.</li>
<li><b>Fondos de pensión y aseguradoras:</b> horizonte largo, muy regulados.</li>
<li><b>Hedge funds:</b> estrategias libres (macro, distressed, long/short), comisión típica <b>2% de administración + 20% de ganancias</b> sobre un umbral.</li>
<li><b>Family offices:</b> administran el patrimonio de una familia. <b>Investment trusts:</b> fondos cerrados que cotizan.</li></ul>`},
{id:"m2b",mod:2,t:"Cómo se opera: exchange, OTC, bid/ask",gens:[],qs:["x20","x26","x45","c204","c205"],b:`
<p><b>Exchange</b> (mercado organizado, p. ej. NYSE, BYMA): libro central de órdenes, contraparte central, precios públicos. Allí operan principalmente las <b>acciones</b>. <b>OTC</b> (over the counter): negociación bilateral entre dealers; allí opera la mayor parte de los <b>bonos</b>, swaps y divisas.</p>
<p><b>Bid</b> = mejor precio de compra; <b>ask/offer</b> = mejor precio de venta. Hay operación cuando alguien está dispuesto a vender a un precio <b>menor o igual</b> al bid (o comprar a un precio mayor o igual al ask). El <b>spread</b> bid–ask es el costo de liquidez.</p>
<p><b>Broker</b> busca contraparte y cobra comisión, sin tomar posición. <b>Dealer / broker-dealer</b> puede comprar y vender contra su propio libro (queda con posición: hace market making).</p>
<p>Órdenes: <b>de mercado</b> (ejecuta ya al mejor precio disponible) vs. <b>límite</b> (fija el peor precio aceptable).</p>`},
{id:"m2c",mod:2,t:"Long, short, repo y caución",gens:[],qs:["x27","x21","x25","c206","c207"],b:`
<p><b>Long:</b> comprás, ganás si sube. <b>Short:</b> vendés algo que no tenés; para entregarlo lo <b>tomás prestado</b> (préstamo o alquiler de títulos) y después lo recomprás. Ganás si baja; la pérdida potencial es ilimitada.</p>
<p><b>Short squeeze (GameStop, 2021):</b> muchos inversores cortos; minoristas coordinados en redes compran en masa; la suba obliga a los cortos a recomprar, lo que empuja más el precio. No fue por buenos resultados de la empresa.</p>
<p><b>Repo (pase):</b> vendés un título hoy y pactás recomprarlo a un precio mayor en una fecha futura. Económicamente es un <b>préstamo garantizado</b>: la diferencia entre ambos precios es el <b>costo de fondeo</b> (la tasa). Es un instrumento de muy corto plazo. El <i>reverse repo</i> es la otra punta (presta el dinero).</p>
<p><b>Caución</b> (Argentina): préstamo de dinero a muy corto plazo con garantía de títulos, en el mercado. La “colocadora” presta pesos; la “tomadora” se fondea.</p>`},
{id:"m2d",mod:2,t:"Cripto: blockchain, consenso y stablecoins",gens:[],qs:["x07","x08","x15","x16","c208"],b:`
<p><b>Blockchain:</b> registro <b>público y distribuido</b> de transacciones, agrupadas en bloques encadenados por <b>hashes</b>. Elimina la necesidad de un tercero de confianza que valide.</p>
<p><b>Seguridad</b> = criptografía (firmas con clave privada) + función <b>hash</b> (cambiar un bloque cambia todos los siguientes) + <b>regla de consenso</b> (proof of work en Bitcoin, proof of stake en Ethereum) que decide qué versión del registro vale.</p>
<ul><li><b>Bitcoin:</b> reserva de valor, oferta limitada a 21 millones.</li>
<li><b>Ethereum:</b> plataforma de <b>contratos inteligentes</b>; base de DeFi (finanzas descentralizadas: préstamos, exchanges sin intermediario).</li>
<li><b>Stablecoins</b> (USDT, USDC): tokens <b>anclados al valor de un activo</b>, típicamente el dólar; son el “dinero” de la infraestructura DeFi.</li>
<li><b>NFT:</b> tokenizan activos <i>únicos</i> (no fungibles) — eso no es una stablecoin.</li>
<li><b>Ripple (XRP):</b> red pensada para que <b>entidades financieras</b> hagan transferencias y pagos internacionales sobre blockchain.</li></ul>`},
{id:"m2e",mod:2,t:"Cálculo financiero: TNA, TEA, directo y continua",gens:["tnaTea","teaTna","directo","continua","unDia"],qs:["c209","c210","c211"],b:`
<p><b>TNA</b> (nominal anual): tasa de referencia, <i>no</i> se compone por sí sola. <b>Tasa del período</b> = TNA × días/base (base 365 en pesos; 360 en convenciones 30/360). Ese rendimiento del período es el <b>directo</b>.</p>
<p><b>TEA</b> (efectiva anual): lo que realmente ganás en un año reinvirtiendo.</p>
<div class="f">TEA = (1 + TNA/m)<sup>m</sup> − 1 &nbsp;&nbsp;&nbsp; TNA = m·[(1 + TEA)<sup>1/m</sup> − 1]</div>
<p>Con más capitalizaciones (m) la TEA sube; el límite es la <b>capitalización continua</b>: monto = C·e<sup>r·T</sup>; TEA = e<sup>r</sup> − 1. En continua las tasas se suman en el tiempo, lo que simplifica forwards.</p>
<p><b>Ejemplo:</b> TNA 10% capitalizable trimestral → TEA = (1,025)<sup>4</sup> − 1 = 10,38%. Un plazo fijo a 30 días al 36% TNA: directo = 36% × 30/365 = 2,96%; TEA = 1,0296<sup>365/30</sup> − 1 = 42,4%.</p>
<p><b>TIR</b> de un flujo con fechas irregulares: la tasa efectiva que hace VP = precio, con exponentes (t − t<sub>0</sub>)/365 (lo que hace XIRR en Excel).</p>`},
/* ── Módulo 3 ── */
{id:"m3a",mod:3,t:"Bonos: términos básicos y tipos",gens:["paridad","cer"],qs:["x24","x23","c301","c302","c303","c304"],b:`
<ul><li><b>Valor nominal (VN):</b> el capital original de cada lámina.</li>
<li><b>Valor residual:</b> capital todavía no amortizado. Los cupones se calculan sobre este valor.</li>
<li><b>Intereses corridos:</b> devengados desde el último cupón hasta la fecha de liquidación.</li>
<li><b>Valor técnico = residual + intereses corridos</b>: lo que pagaría el emisor si rescatara hoy. (Con ajuste de capital, el residual se ajusta: CER<sub>hoy</sub>/CER<sub>inicial</sub>.)</li>
<li><b>Paridad</b> = precio / valor técnico (operando dirty) o precio clean / residual. 100% = a la par; al vencimiento converge a 100%.</li></ul>
<p><b>Prelación</b> (seniority), de mayor a menor: senior secured → senior unsecured → subordinada → acciones preferidas → ordinarias.</p>
<p><b>Tipos:</b> tasa fija; <b>flotante</b> (tasa de referencia + spread, p. ej. BADLAR/TAMAR o SOFR); <b>ajustable</b> (CER, TIPS); <b>cupón cero</b> (se compra con descuento); con opciones (<b>callable</b>: el emisor puede rescatar → vale menos; <b>putable</b>: el tenedor puede devolverlo → vale más; <b>convertible</b> en acciones); <b>ABS/MBS</b>: pagan con los flujos de una cartera de activos (préstamos, hipotecas) y suelen tener tramos con distinta prioridad.</p>`},
{id:"m3b",mod:3,t:"Operatoria: fechas, precio limpio y sucio",gens:["cleanDirty"],qs:["x05","c305","c306"],b:`
<p><b>Concertación</b> (trade date): se pacta la operación. <b>Liquidación</b> (settlement): se intercambian títulos y dinero; la valuación se hace a esa fecha. Hoy la mayoría de los bonos liquida <b>T+1</b> (un día hábil después); algunos, contado inmediato. Ojo: hasta 2024 el plazo normal en Argentina era T+2 — las preguntas viejas pueden asumirlo.</p>
<p><b>Precio sucio (dirty)</b> = lo que pagás. <b>Precio limpio (clean)</b> = dirty − intereses corridos. El clean no “salta” cuando se paga un cupón; por eso se usa para comparar.</p>
<div class="f">Corridos = residual × tasa cupón × días/base &nbsp;&nbsp; (30/360: cada mes cuenta 30 días)</div>
<p><b>Ejemplo:</b> residual 100, cupón 10% anual pagadero semestral, último pago 13-ene, concertás lunes 21-mar con T+1 → liquida 22-mar. Días 30/360: 2×30 + 9 = 69. Corridos = 100 × 10% × 69/360 = 1,9167. Si dirty = 101 → clean = 99,08.</p>
<p>Cerca del vencimiento, un bono que cotiza <b>bajo la par</b> va a converger a su valor técnico: conviene mantenerlo (salvo riesgo de default).</p>`},
{id:"m3c",mod:3,t:"Precio y TIR",gens:["bey","zeroIssue","bond1y"],qs:["c307","c308","c309"],b:`
<p>Precio = valor presente de los flujos descontados a la <b>TIR</b>: P = Σ F<sub>n</sub>/(1 + TIR)<sup>(t<sub>n</sub> − t<sub>0</sub>)/365</sup>. Precio y TIR son dos caras de la misma moneda: sube la TIR, baja el precio.</p>
<p>La TIR supone que <b>reinvertís los cupones a la misma TIR</b> y que mantenés hasta el vencimiento.</p>
<ul><li>TIR = cupón (en TEA) → a la par. TIR &lt; cupón → sobre la par. TIR &gt; cupón → bajo la par.</li></ul>
<p><b>Bond Equivalent Yield:</b> la TIR expresada como nominal con capitalización semestral (convención de Treasuries): BEY = 2·[(1 + TIR)<sup>1/2</sup> − 1]. TIR 50% → BEY 44,95%.</p>
<p><b>Valuación relativa:</b> para valuar un bono sin precio, descontás sus flujos a la TIR de un bono comparable (mismo emisor/riesgo y plazo). <b>Arbitraje / ley de precio único:</b> mismos flujos, mismo precio.</p>
<p><b>Cupón cero:</b> P = 100/(1 + r)<sup>T</sup>. Para recaudar M emitís M/P láminas.</p>`},
{id:"m3d",mod:3,t:"Duration, DV01 y convexidad",gens:["mdConv","dv01","dv01Hedge"],qs:["x04","c310","c311","c312","c313"],b:`
<p><b>Duration de Macaulay:</b> plazo promedio de los flujos ponderado por su valor presente (en años). Un cupón cero tiene duration = plazo. <b>Modified duration</b> = Macaulay/(1 + TIR): sensibilidad porcentual del precio a la tasa (es la <i>primera</i> derivada, dividida por el precio).</p>
<div class="f">%ΔP ≈ −MD·Δy + ½·Convexidad·Δy² &nbsp;&nbsp;&nbsp; DV01 ≈ MD × P × 0,0001</div>
<ul><li>Más plazo → más duration. Más cupón → menos duration. Más TIR → menos duration.</li>
<li><b>Convexidad</b> (segunda derivada / P): con convexidad positiva el precio sube más de lo que baja ante movimientos iguales. A igual duration, más convexidad vale más.</li>
<li><b>DV01</b>: cambio en $ ante 1 pb. Una posición es <b>DV01 neutral</b> si el DV01 del largo y del corto se compensan.</li></ul>
<p><b>Ejemplo:</b> MD 6,55, precio 110, TIR +50 pb: %ΔP = −3,28% ; con convexidad 62,35: −3,275% + 0,078% = −3,20% → nuevo precio 106,48.</p>
<p><b>Inmunizar con dos bonos:</b> VN<sub>B</sub> = MD<sub>A</sub>·P<sub>A</sub>·VN<sub>A</sub>·Δy<sub>A</sub> / (MD<sub>B</sub>·P<sub>B</sub>·Δy<sub>B</sub>), con signo opuesto.</p>`},
{id:"m3e",mod:3,t:"Curva de rendimientos y estrategias",gens:["fwdCont","fwdSimple"],qs:["x44","c314","c315","c316","c317"],b:`
<p>La curva relaciona TIR y plazo. Explicaciones: <b>expectativas</b> (la tasa larga es el promedio de las cortas esperadas), <b>preferencia por liquidez</b> (prima por plazo) y segmentación.</p>
<p><b>Forwards</b> implícitas (hipótesis de expectativas): (1 + r<sub>1</sub>)<sup>T<sub>1</sub></sup>(1 + f)<sup>T<sub>2</sub>−T<sub>1</sub></sup> = (1 + r<sub>2</sub>)<sup>T<sub>2</sub></sup>. En continua: f = (r<sub>2</sub>T<sub>2</sub> − r<sub>1</sub>T<sub>1</sub>)/(T<sub>2</sub> − T<sub>1</sub>). Si las forwards están por debajo del spot, el mercado espera bajas.</p>
<p><b>Movimientos</b> (bull = bajan tasas, bear = suben):</p>
<ul><li><b>Bull flattener:</b> las largas bajan más que las cortas. Suele aparecer al salir de una recesión. Estrategia: long bonos largos.</li>
<li><b>Bear flattener:</b> las cortas suben más (la Fed sube). Short bonos cortos.</li>
<li><b>Bull steepener:</b> las cortas bajan más (la Fed recorta). Long bonos cortos.</li>
<li><b>Bear steepener:</b> las largas suben más (más inflación o riesgo esperado). Short bonos largos.</li></ul>
<p>Para apostar a la <i>forma</i> de la curva sin apostar al nivel, las posiciones se arman <b>DV01 neutral</b>.</p>`},
{id:"m3f",mod:3,t:"Bonos con riesgo de default",gens:["defaultProb"],qs:["x39","c318","c319"],b:`
<p>Con riesgo de crédito, el flujo prometido puede no pagarse. Variables: probabilidad de default (π, creciente con el plazo) y <b>recupero</b> (REC, fracción del VN que cobrás si hay default; depende de cada caso, se suele suponer 25–40%).</p>
<div class="f">Neutral al riesgo (cupón cero): P = [(1 − π)·100 + π·REC·100] / (1 + r<sub>f</sub>)<sup>T</sup></div>
<p>Con el precio de mercado despejás la <b>probabilidad implícita</b>: “qué descuenta el mercado”. Ejemplo: P = 89,39, T = 2, r<sub>f</sub> = 2%, REC = 30% → valor esperado = 89,39 × 1,02² = 93,0 ⇒ π = (100 − 93)/(100 − 30) = 10%.</p>
<p>Aproximación rápida: spread ≈ π<sub>anual</sub> × (1 − REC).</p>
<p><b>Curva con riesgo:</b> no responde solo a expectativas de tasa. Si el default se concentra en los primeros años la curva es <b>invertida</b> (cortos con TIR más alta); si está repartido, plana. Ejemplo: bonos argentinos en dólares en 2023.</p>`},
/* ── Módulo 4 ── */
{id:"m4a",mod:4,t:"Acciones: derechos, tipos y apalancamiento",gens:["roe"],qs:["x47","c401","c402","c403"],b:`
<p>La acción es una parte del capital: da derecho a <b>voto</b>, a <b>dividendos</b> y al <b>residuo</b> en liquidación (cobra último). Responsabilidad limitada: la pérdida máxima es lo invertido.</p>
<ul><li><b>Ordinarias:</b> votan; dividendo variable.</li>
<li><b>Preferidas:</b> dividendo fijo o con fórmula y prioridad de cobro sobre las ordinarias; en general <b>sin voto</b>. Híbrido entre bono y acción.</li>
<li><b>ADR</b> (EE. UU.) y <b>CEDEAR</b> (Argentina): certificados que representan acciones extranjeras.</li></ul>
<p><b>Apalancamiento:</b> si la empresa rinde sobre sus activos más que lo que paga por la deuda, la deuda le suma rendimiento al accionista (y riesgo).</p>
<div class="f">ROE = [ROA + D/E × (ROA − i)] × (1 − t)</div>
<p>Ejemplo: activos 100, ROA 20%, deuda 50 al 8%, patrimonio 50, impuestos 35%: ROE = (20 − 4) × 0,65 / 50 = 20,8% (sin deuda sería 13%). Sin impuestos, ROA 15%, i 7%, D/E 2 → ROE = 15% + 2 × 8% = 31%.</p>`},
{id:"m4b",mod:4,t:"Valuación: flujos de fondos y múltiplos",gens:["gordon","pbv"],qs:["x48","x32x","c404","c405","c406"],b:`
<p><b>Por flujos de fondos (DCF):</b></p>
<ul><li><b>Valor de la firma:</b> flujo libre de la firma (FCFF, antes de pagar a los acreedores) descontado al <b>WACC</b>.</li>
<li><b>Valor del equity:</b> flujo libre del accionista (FCFE, después de intereses y deuda) descontado al <b>costo del equity (k<sub>e</sub>)</b>. Equity = firma − deuda neta.</li>
<li>El flujo operativo es el mismo; cambian el <b>flujo final</b> y la <b>tasa</b> (si la empresa tiene deuda; sin deuda WACC = k<sub>e</sub>).</li>
<li><b>Gordon</b>: P<sub>0</sub> = D<sub>1</sub>/(k<sub>e</sub> − g).</li></ul>
<p><b>Por múltiplos</b> (valuación relativa contra comparables):</p>
<ul><li><b>P/E</b> = precio/utilidad por acción. Alto si se espera crecimiento o el riesgo es bajo.</li>
<li><b>P/BV</b> = valor de mercado / patrimonio neto. Se justifica con el ROE: P/BV = (ROE − g)/(k<sub>e</sub> − g). Un P/BV más alto no es caro si el ROE es proporcionalmente más alto.</li>
<li><b>EV/EBITDA</b>, con EV = capitalización + deuda neta: compara empresas con distinta estructura de capital.</li></ul>`},
{id:"m4c",mod:4,t:"Estilos, ciclo y análisis técnico",gens:[],qs:["x30","x35","x50","c407","c408","c409"],b:`
<p><b>Value vs. growth:</b> value cotiza barato contra fundamentos (múltiplos bajos, dividendos); growth descuenta crecimiento fuerte y sufre más cuando <b>suben las tasas</b> (flujos lejanos, duration alta).</p>
<p><b>Cíclicas vs. defensivas:</b> las cíclicas (bancos, industria, materiales, consumo discrecional) acompañan al ciclo; las <b>defensivas</b> (utilities, consumo básico, salud) sostienen ganancias en recesión: convienen cuando la economía se desacelera.</p>
<p><b>Índices:</b> S&amp;P 500 ponderado por capitalización; Dow Jones ponderado por precio; Merval en Argentina.</p>
<p><b>Análisis técnico:</b> estudia <b>precios y volúmenes históricos</b>, con supuestos: el precio descuenta todo, hay tendencias, la historia se repite.</p>
<ul><li>Tendencia, soportes y resistencias; medias móviles (cruce de la de 50 sobre la de 200 ruedas = “golden cross”).</li>
<li><b>RSI</b> (0–100): &gt; 70 sobrecompra, <b>&lt; 30 sobreventa</b>.</li>
<li>MACD; el volumen confirma los movimientos.</li></ul>
<p>El análisis fundamental mira valor (flujos, múltiplos); el técnico, el comportamiento del precio.</p>`},
/* ── Módulo 5 ── */
{id:"m5a",mod:5,t:"Riesgo, retorno y Sharpe",gens:["scen","annual"],qs:["x36","x37","c501","c502","c507","c508","c509","c522"],b:`
<p>Un portafolio busca <b>rentabilidad, seguridad y liquidez</b>, objetivos en tensión: a mayor liquidez, menor rentabilidad; a mayor rentabilidad, menor seguridad; a mayor seguridad, menor liquidez. Las inversiones financieras se distinguen de las productivas por ser fraccionables, líquidas, diversificables y flexibles en el tiempo.</p>
<p><b>Retorno</b>: R = (P<sub>t</sub> − P<sub>t−1</sub> + flujos)/P<sub>t−1</sub> ≈ ln[(P<sub>t</sub> + flujos)/P<sub>t−1</sub>]. Se usa el período de revisión de la cartera (diario si mirás mark-to-market diario) y se anualiza: media × 252 (diario) o × 12 (mensual); el desvío, × √252 o × √12. <b>Exceso de retorno</b> (prima de riesgo): r<sub>A</sub> − r<sub>f</sub>.</p>
<p><b>Por escenarios</b>: E[r] = Σ p·r; σ = √Σ p·(r − E[r])². Ejemplo del curso con r<sub>f</sub> = 5%:</p>
<div class="f">Escenario (prob.)      XLY (cíclico)  XLP (defensivo)<br>Soft landing (50%)       14%            9%<br>Aceleración (20%)        34%           −6%<br>Recesión (30%)          −11%           19%<br>E[r]                    10,5%          9,0%<br>σ                       16,0%          8,7%<br>Sharpe                  0,34           0,46</div>
<p><b>Sharpe</b> = (E[r] − r<sub>f</sub>)/σ. XLY rinde más, pero XLP paga más por unidad de riesgo. El desvío del exceso de retorno es igual al del retorno (r<sub>f</sub> es constante).</p>
<p><b>Riesgo</b> total = sistemático (de mercado, no diversificable) + no sistemático (idiosincrático, se elimina diversificando). Para el inversor diversificado solo importa el sistemático, medido por <b>beta</b>; por eso solo ese se paga.</p>`},
{id:"m5b",mod:5,t:"Diversificación y frontera eficiente (Markowitz)",gens:["cov2","port2"],qs:["x49","c503","c519","c520","c523"],b:`
<div class="f">σ<sub>p</sub>² = Σ w<sub>i</sub>²σ<sub>i</sub>² + 2·ΣΣ w<sub>i</sub>w<sub>j</sub>·Cov<sub>ij</sub> &nbsp;&nbsp; ρ = Cov/(σ<sub>i</sub>σ<sub>j</sub>)</div>
<p>El riesgo de la cartera <b>no</b> es el promedio de los desvíos: depende de cómo se mueven juntos. La covarianza da el signo; la <b>correlación</b> (−1 a 1) permite comparar. En el ejemplo, Cov(XLY, XLP) ≈ −1,35% y ρ ≈ −0,98: el 50/50 tiene E[r] 9,75%, σ 3,9% y Sharpe 1,22, mejor que cada activo solo.</p>
<p>Variando las ponderaciones: el retorno es <b>lineal</b> (no tiene máximo interior), el desvío tiene un mínimo y el Sharpe un máximo. En el ejemplo de clase ambos se dan con 65% XLP / 35% XLY (σ 1,2%, Sharpe 3,66). Ojo: que coincidan es propio de ese ejemplo (correlación casi −1); en general el de mínima varianza y el de máximo Sharpe son distintos.</p>
<p>Las carteras por debajo del punto de mínima varianza están <b>dominadas</b> (mismo riesgo, menos retorno). La <b>frontera eficiente</b> (Markowitz) sale de dos programas equivalentes: maximizar retorno para una varianza dada, o minimizar varianza para un retorno dado, con Σw = 1 y, si no se permite venta en corto, w ≥ 0.</p>
<p>Agregar un activo solo aporta si <b>mejora el Sharpe máximo</b>: uno con el mismo retorno y correlación casi 1 con otro no suma nada.</p>`},
{id:"m5c",mod:5,t:"Activo libre de riesgo, CAL y portafolio óptimo",gens:["cal"],qs:["x46","c504","c510","c511"],b:`
<p>Con un activo libre (F) y un portafolio riesgoso R, ponés w en R y 1 − w en F:</p>
<div class="f">E[r<sub>P</sub>] = w·E[r<sub>R</sub>] + (1 − w)·r<sub>f</sub> &nbsp;&nbsp; σ<sub>P</sub> = w·σ<sub>R</sub></div>
<p>Todas esas combinaciones forman una recta: la <b>Capital Allocation Line</b>. Su pendiente es (E[r<sub>R</sub>] − r<sub>f</sub>)/σ<sub>R</sub>: el <b>Sharpe de R</b>.</p>
<p>Si elegís un R cualquiera, siempre hay otro R' con CAL más empinada que da el mismo retorno con menos riesgo. La mejor CAL es la tangente a la frontera: el <b>Optimal Risky Portfolio (ORP)</b>, el de <b>máximo Sharpe</b>. Cualquier cartera riesgosa a su izquierda está dominada por una mezcla de F y el ORP.</p>
<p><b>Separation property</b>: el problema se resuelve en dos etapas. (1) Técnica e igual para todos: frontera, ORP y CAL. (2) Subjetiva: cuánto riesgo tomar (dónde pararse en la CAL), según la aversión al riesgo.</p>`},
{id:"m5d",mod:5,t:"Aversión al riesgo, perfiles y VaR",gens:["alloc","var"],qs:["x06","x11","x12","c505","c506","c512","c513","c514","c515","c516","c517","c518","c521"],b:`
<p><b>Actitudes</b>: averso (a igual retorno prefiere menos varianza), neutral (solo mira el retorno: pone 100% en el activo de mayor retorno), amante (a igual retorno prefiere más varianza; puede elegir fuera de la frontera).</p>
<div class="f">Utilidad del curso: U = E[r] − A·σ² &nbsp;&nbsp; (A &gt; 0 averso, A = 0 neutral, A &lt; 0 amante; U(F) = r<sub>f</sub>)</div>
<p>El averso elige el punto de la CAL donde una curva de indiferencia es tangente. Maximizando U sobre la CAL: w* = (E[r] − r<sub>f</sub>)/(2·A·σ²). (Los libros suelen usar U = E − ½Aσ², que da w* = (E − r<sub>f</sub>)/(Aσ²); usá la del curso.)</p>
<p><b>Perfiles</b>: conservador (large cap value, ETF, bonos grado de inversión, cash), moderado, agresivo (small y large cap growth, high yield, real estate). Tolerancia: edad, familia, riqueza e ingresos, psicología.</p>
<p><b>Proceso de portfolio management</b>: 1) policy statement (metas y restricciones), 2) estrategia, 3) implementación, 4) monitoreo y actualización. <b>Objetivos</b>: preservación de capital (rendir al menos la inflación), apreciación de capital, ingreso corriente, retorno total. <b>Restricciones</b>: liquidez, horizonte, impuestos, legales y regulatorias, circunstancias únicas. Enfoque <b>top down</b> (macro → sectores → empresas) o bottom up.</p>
<p><b>VaR</b>: pérdida ante un evento de probabilidad x% (típicamente 1%), usado como límite de exposición. <b>Histórico</b>: tomás las variaciones observadas en una ventana, las ordenás y tomás la caída del percentil 1. <b>Stress VaR</b>: escenarios extremos (p. ej. 2008), para “cisnes negros”; lo usan los bancos para requisitos de capital. (La versión paramétrica, z·σ·√t, es un complemento que no está en las filminas.)</p>
<p><b>Límites del enfoque media-varianza</b>: si los retornos no son normales (asimetría, colas gruesas) el desvío no alcanza. El <b>VIX</b> (volatilidades implícitas ATM a un mes del S&amp;P 500) sube fuerte en caídas y poco en subas: evidencia de aversión al riesgo.</p>`},
/* ── Módulo 6 ── */
{id:"m6a",mod:6,t:"CAPM",gens:["beta","capm","mpr"],qs:["c601","c602","c603","c605","c606","c607","c608","c619","c620"],b:`
<p>Valuar es descontar flujos inciertos: la clave es la <b>tasa de descuento</b>. En activos financieros se usa valuación <b>relativa</b> (precio de un activo dado el de otros, por arbitraje). El CAPM tiene un enfoque absoluto (equilibrio), aunque se implementa de forma relativa; el APT es totalmente relativo.</p>
<div class="f">E[r<sub>i</sub>] = r<sub>f</sub> + β<sub>i</sub>·(E[r<sub>M</sub>] − r<sub>f</sub>) &nbsp;&nbsp; β<sub>i</sub> = Cov(i, M)/Var(M)</div>
<p><b>Construcción</b>: Markowitz (frontera eficiente) → Merton (existe un único portafolio tangente: la “oferta” de activos riesgosos) → Sharpe (agrega la utilidad: la “demanda”; en equilibrio todos tienen el mismo portafolio tangente, en distinta proporción según su aversión). Resultado: relación <b>lineal</b> entre retorno y riesgo de mercado.</p>
<p><b>Market price of risk</b> = (E[r<sub>M</sub>] − r<sub>f</sub>)/Var(M): el exceso de retorno exigido por unidad de varianza de mercado. <b>No</b> es el Sharpe del mercado (que divide por σ). Si un activo ofreciera otro ratio, nadie lo querría o todos querrían solo ese: no sería equilibrio.</p>
<p><b>Implicancias</b>: valuación simple (β, k<sub>e</sub>); modelos como el <b>single-index</b> requieren estimar muchas menos variables que Markowitz; las <b>estrategias pasivas</b> son eficientes (no hay premio por buscar alfa).</p>
<p><b>Crítica de Roll (1977)</b>: el problema no es teórico sino de testeo. El portafolio de mercado es <b>inobservable</b>; con un proxy (S&amp;P 500, Merval) solo testeás si el proxy es eficiente, no el CAPM, y podés sobre o subestimar la tasa de descuento.</p>`},
{id:"m6b",mod:6,t:"APT",gens:[],qs:["x01","c604","c609","c610","c611","c612","c613"],b:`
<p><b>Arbitrage Pricing Theory</b> (Stephen Ross): nace por la dificultad de elegir el proxy del mercado. Cualquier factor que afecte los retornos “califica”; el retorno esperado es proporcional a la sensibilidad a cada factor. Ross encontró como principales: <b>inflación, producción industrial, propensión al riesgo y tasas de interés</b>.</p>
<div class="f">r<sub>i</sub> = λ<sub>0</sub> + λ<sub>1</sub>·F<sub>1i</sub> + … + λ<sub>k</sub>·F<sub>ki</sub> + ε<sub>i</sub> &nbsp;&nbsp; E[R<sub>i</sub>] = R<sub>f</sub> + Σ b<sub>ik</sub>·λ<sub>k</sub></div>
<p><b>Supuestos</b>: competencia perfecta; se prefiere más riqueza a menos; retornos generados por un modelo lineal de k factores; más activos que factores (n &gt; k). Divide el riesgo sistemático en varios componentes no especificados de antemano.</p>
<p><b>Ventajas frente al CAPM</b>: no supone normalidad; supuestos de utilidad mínimos; varios factores; vale para cualquier subconjunto de activos; el portafolio de mercado no tiene rol especial; se extiende a varios períodos. Su fundamento es la <b>ley de un solo precio</b>: mismo riesgo, mismo retorno esperado; si no, hay arbitraje (inversión nula y riesgo nulo deben dar retorno nulo).</p>
<p><b>Críticas</b>: Roll y Ross (1984) lo testearon con resultados favorables pero no concluyentes. Shanken: los factores no son observables, distintos conjuntos de factores son equivalentes y no se puede identificar cuáles explican los retornos. En la práctica se usa mucho más el <b>CAPM</b> (beta, k<sub>e</sub>, crecimiento vía k<sub>e</sub>–ROE).</p>`},
{id:"m6c",mod:6,t:"Mercados eficientes",gens:["unDia"],qs:["c614","c615","c616","c617","c618"],b:`
<p><b>Hipótesis de mercados eficientes</b>: los precios incorporan en todo momento toda la información disponible.</p>
<ul><li><b>Débil</b>: la información de precios y volúmenes pasados (el análisis técnico no da ganancias extraordinarias).</li>
<li><b>Semi-fuerte</b>: además, toda la información <b>pública</b> (tampoco el análisis fundamental con datos públicos).</li>
<li><b>Fuerte</b>: toda la información, incluida la <b>no pública</b>.</li></ul>
<p>Si una acción vale $100 y aparece información que la lleva a $110, nadie vende a 100 y la demanda es infinita: el precio salta casi al instante.</p>
<div class="f">E[p<sub>t+1</sub>] = p<sub>t</sub>·(1 + r<sub>O/N</sub>/365) &nbsp;&nbsp; p<sub>t+1</sub> = p<sub>t</sub>·(1 + r<sub>O/N</sub>/365) + ε<sub>t+1</sub>, con E[ε] = 0</div>
<p>Si el precio esperado fuera mayor, convendría endeudarse un día para comprar; si fuera menor, nadie querría la acción. El precio sigue un <b>random walk</b>. Paradoja: si fuera cierto, nadie gastaría recursos en analizar activos… y sin analistas los precios no serían eficientes.</p>`}];


const IMC_BANK=[
/* ── Final 04/09/2024: preguntas conceptuales (redacción propia) ── */
{id:"x01",ex:1,mod:6,t:"CAPM y APT",q:"¿Qué distingue al modelo APT del CAPM?",o:["Supone mercados de competencia perfecta","El retorno esperado depende de varios factores de riesgo","Supone que los inversores prefieren más riqueza a menos","Exige equilibrio entre oferta y demanda de activos"],k:1,e:"Ojo: competencia perfecta (A) y «más riqueza es mejor» (C) <b>también</b> figuran en las filminas como supuestos del APT; no lo distinguen. Lo propio del APT es que el retorno lo explican <b>varios factores</b> (modelo lineal de k factores), derivado por no arbitraje. D es una idea de equilibrio, más propia del CAPM."},
{id:"x02",ex:2,mod:1,t:"Historia de mercados",q:"Durante el intento de normalizar la política monetaria de EE. UU. (2014–2019), ¿qué pasó con los activos?",o:["La mayoría sufrió, pero las acciones de EE. UU. rindieron bien por el crecimiento sólido","Todos los activos cayeron porque la suba de tasas aumenta la tasa de descuento","Solo sufrió la renta fija de EE. UU.; las acciones de EE. UU. y emergentes no","Solo cayeron las acciones de EE. UU. porque la suba de tasas frena el crecimiento"],k:0,e:"La suba de tasas golpeó a casi todos los activos (bonos, emergentes), pero el crecimiento de EE. UU. compensó en sus acciones."},
{id:"x04",ex:4,mod:3,t:"Medidas de riesgo",q:"La modified duration de un bono es:",o:["El plazo promedio del cupón ponderado por el precio","La derivada segunda del precio respecto de la tasa","Una medida de sensibilidad del precio ante cambios en la tasa de descuento","Las opciones B y C"],k:2,cat:3,e:"La MD es la sensibilidad (primera derivada / precio). La derivada segunda es la <b>convexidad</b>, así que “B y C” es incorrecta.",nota:"La clave oficial del 04/09/2024 marcó “B y C”. Conceptualmente es C (confianza alta). Si vuelve a aparecer igual, sabé que la cátedra la corrigió así."},
{id:"x05",ex:5,mod:3,t:"Operatoria de bonos",q:"Un bono cotiza bajo la par y falta una semana para el vencimiento. ¿Qué hacés con tu tenencia?",o:["Vendo: el precio va a bajar hasta el valor técnico","Mantengo: el precio va a subir hasta converger al valor técnico","Es indistinto: ya cotiza al valor técnico","Depende de la TIR frente a la tasa del cupón"],k:1,e:"Al vencimiento se cobra el valor técnico: la paridad converge a 100%. Si cotiza por debajo, el precio tiene que subir (salvo default)."},
{id:"x06",ex:6,mod:5,t:"Asignación de capital",q:"Si la aversión al riesgo es mayor que 0 (modelo media-varianza), el inversor:",o:["Pone todo en el activo libre de riesgo","Invierte en el activo riesgoso, pero en menor proporción","Es neutral al riesgo","Ninguna de las anteriores"],k:1,e:"y* = (E[r] − r<sub>f</sub>)/(2Aσ²) con la utilidad del curso (U = E − Aσ²): con A &gt; 0 y prima positiva, y* es positivo pero menor cuanto mayor es A."},
{id:"x07",ex:7,mod:2,t:"Cripto",q:"¿De qué depende la seguridad de un criptoactivo?",o:["Del cifrado criptográfico","De la regla de consenso","Del uso de funciones hash","De todas las anteriores"],k:3,e:"Firmas criptográficas, hashes que encadenan bloques y consenso que define la cadena válida: las tres."},
{id:"x08",ex:8,mod:2,t:"Cripto",q:"Una stablecoin permite:",o:["Anclar un token al valor de un activo","Tokenizar activos únicos","Usar infraestructura DeFi sin intermediarios","Todas, excepto la B"],k:3,e:"Anclan el valor a un activo (típicamente el dólar) y se usan como medio de pago dentro de DeFi. Tokenizar activos únicos es un NFT, no una stablecoin."},
{id:"x09",ex:9,mod:1,t:"Regulación",q:"¿Qué característica corresponde a la regulación del mercado de capitales?",o:["Es baja o casi inexistente","No busca evitar pérdidas sino que la información sea transparente","Busca evitar pérdidas protegiendo el capital del inversor","Ninguna de las anteriores"],k:1,e:"Proteger el capital es lógica bancaria (depositante). El mercado de capitales regula la <b>información</b>: completa, pública y simultánea."},
{id:"x10",ex:10,mod:1,t:"Mercado de capitales",q:"¿Qué característica NO corresponde al mercado de capitales?",o:["Canaliza el ahorro hacia la inversión","Los inversores pueden ser personas humanas o jurídicas, locales o extranjeras","El retorno depende directamente del destino de los fondos","Hay un diferencial entre la tasa de financiamiento y la de colocación de los ahorros"],k:3,e:"El spread entre tasa activa y pasiva es propio del <b>sistema bancario</b> (intermediación). En el mercado de capitales el retorno depende directamente del emisor y del destino de los fondos (eso sí lo caracteriza)."},
{id:"x11",ex:11,mod:5,t:"Perfiles",q:"¿Qué activo, en general, NO incluiría un inversor conservador?",o:["Empresas de valor de gran capitalización","Los principales índices accionarios","Bonos de alto rendimiento (high yield)","Liquidez"],k:2,e:"High yield = bonos por debajo de grado de inversión: riesgo de crédito alto."},
{id:"x12",ex:12,mod:5,t:"Perfiles",q:"Al definir el policy statement, el portfolio manager busca:",o:["Identificar los objetivos","Conocer liquidez, horizonte e impuestos, entre otras restricciones","Definir cómo se implementará la estrategia","Todas, excepto la C"],k:3,e:"Objetivos + restricciones. La implementación (selección de activos) viene después."},
{id:"x15",ex:15,mod:2,t:"Cripto",q:"El proyecto Ripple busca:",o:["Ser una alternativa similar a Ethereum","Que las entidades financieras hagan transferencias sobre blockchain","Nada: es una memecoin sin utilidad","Ser una stablecoin atada al dólar"],k:1,e:"Ripple/XRP apunta a pagos y transferencias entre instituciones financieras."},
{id:"x16",ex:16,mod:2,t:"Cripto",q:"¿Qué concepto SÍ es propio de blockchain?",o:["Intercambio de valor","Registro público distribuido","Requiere que un tercero verifique la transacción","Ninguna de las anteriores"],k:1,cat:2,e:"Blockchain es un <b>registro público</b> y su gracia es justamente no necesitar un tercero que verifique.",nota:"La clave oficial del 04/09/2024 marcó “requiere un tercero”, que contradice la definición (confianza alta en que es un error, o la pregunta original decía “NO es”). Leé bien si dice SÍ o NO."},
{id:"x17",ex:17,mod:1,t:"Macrofinance",q:"¿Qué significa “macrofinance”?",o:["Entender qué se espera de las variables económicas leyendo los precios de mercado","Recopilar las proyecciones de los analistas","Armar modelos econométricos para predecir la economía","Ninguna de las anteriores"],k:0,e:"Precios como señales de expectativas: curva, breakevens, spreads, volatilidad."},
{id:"x18",ex:18,mod:1,t:"Historia de mercados",q:"Según el curso, ¿cuál fue la política clave que permitió a EE. UU. salir de la crisis de 2008?",o:["La baja de la tasa de interés","El rescate del Tesoro aprobado en el otoño de 2008","La emisión de dinero contra compra de activos financieros (QE)","La baja de impuestos y el mayor gasto público"],k:2,e:"Con la tasa ya en cero, la herramienta decisiva fue el <b>QE</b>: comprar activos emitiendo dinero para bajar las tasas largas.",nota:"Es una pregunta de interpretación: la clave oficial marca el QE."},
{id:"x19",ex:19,mod:2,t:"Inversores",q:"¿Qué tipo de inversor cobra 2% de administración y 20% de las ganancias sobre cierto umbral?",o:["Investment trusts","Hedge funds","Family offices","Fondos de pensión"],k:1,e:"El esquema “2 y 20” es típico de los hedge funds."},
{id:"x20",ex:20,mod:2,t:"Operatoria",q:"El bid es $100. ¿Con qué offer se concreta la operación?",o:["Offer $99","Offer $100","Offer $101","Con A y B, pero no con C"],k:3,e:"Hay cruce si alguien vende a un precio menor o igual al que otro paga: $99 y $100 sí; $101 no."},
{id:"x21",ex:21,mod:2,t:"Instrumentos",q:"¿Cuál de estos instrumentos de renta fija NO es de largo plazo?",o:["Repo / reverse repo","Deuda corporativa","MBS o ABS","Bonos a tasa flotante"],k:0,e:"El repo es un préstamo garantizado de muy corto plazo (money market)."},
{id:"x23",ex:23,mod:3,t:"Tipos de bonos",q:"¿Qué distingue a un asset-backed security (ABS)?",o:["Puede tener tramos con distinta prioridad de pago","Tiene calificación al momento de la oferta","Sus pagos provienen de los flujos de los activos que lo respaldan","Tiene opción de rescate anticipado"],k:2,e:"Lo distintivo es el respaldo: los pagos salen de una cartera de activos (préstamos, hipotecas, cupones de tarjeta). Los tramos existen, pero no lo definen."},
{id:"x24",ex:24,mod:3,t:"Operatoria de bonos",q:"¿Qué diferencia de cálculo hay entre valor técnico y valor residual?",o:["Uno ajusta capital y el otro no","La fecha de valuación","El técnico suma los intereses hasta el próximo pago","Ninguna de las anteriores"],k:3,e:"Valor técnico = residual + intereses <b>corridos</b> (desde el último pago hasta hoy), no “hasta el próximo pago”. Por eso ninguna es correcta tal como están redactadas."},
{id:"x25",ex:25,mod:2,t:"Long y short",q:"¿Qué NO corresponde al short squeeze de GameStop?",o:["La suba abrupta obligó a los cortos a cerrar posiciones","El precio subió por buenos resultados financieros","Hubo minoristas operando coordinados por redes sociales","Se habían vendido acciones que no estaban en cartera"],k:1,e:"No hubo noticias de resultados que lo justificaran: fue dinámica de posicionamiento."},
{id:"x26",ex:26,mod:2,t:"Operatoria",q:"¿En qué se diferencia el broker del broker-dealer?",o:["Interactúa entre compradores y vendedores","Busca contrapartes","El broker-dealer puede quedarse con posición en su libro","Opera en mercados regulados y OTC"],k:2,e:"El dealer opera por cuenta propia y toma posición; el broker solo intermedia."},
{id:"x27",ex:27,mod:2,t:"Long y short",q:"¿Qué característica corresponde a un repo (pase)?",o:["El inversor pide prestadas acciones","El inversor debe tener previamente el título","La diferencia entre precio de venta y de recompra es el costo de fondeo","Todas, excepto la A"],k:2,e:"Venta con pacto de recompra: la diferencia de precios es el interés. Pedir prestado acciones es un préstamo de títulos (para un short), no un repo.",nota:"La clave oficial marca C. Ojo: quien se fondea con un repo sí necesita tener el título, por eso D tienta (confianza moderada en C como respuesta de cátedra)."},
{id:"x30",ex:30,mod:4,t:"Estilos",q:"Si la economía está por entrar en desaceleración o recesión, conviene:",o:["Acciones defensivas","Acciones cíclicas","Growth si están subiendo las tasas","Ninguna de las anteriores"],k:0,e:"Utilities, consumo básico y salud sostienen ganancias en recesión."},
{id:"x35",ex:35,mod:4,t:"Análisis técnico",q:"Mirando solo el RSI, ¿qué nivel indica sobreventa?",o:["Menor a 30","Igual a 50","Mayor a 50","Mayor a 70"],k:0,e:"RSI &lt; 30: sobreventa; &gt; 70: sobrecompra."},
{id:"x36",ex:36,mod:5,t:"Riesgo y retorno",q:"Analizar solo la relación riesgo-retorno (media y desvío) es relevante:",o:["Para cualquier distribución de retornos","Para un inversor averso al riesgo","Para distribuciones normales","B y C"],k:3,e:"Media y desvío describen por completo una normal; y al neutral el desvío no le importa: importa para el averso."},
{id:"x37",ex:37,mod:5,t:"Riesgo y retorno",q:"¿Qué afirmación sobre el riesgo es INCORRECTA?",o:["Puede medirse con el desvío estándar del rendimiento","No es relevante para un neutral al riesgo","Con diversificación, el riesgo no sistemático deja de ser relevante","Con diversificación, el riesgo sistemático deja de ser relevante"],k:3,e:"El sistemático <b>no</b> se diversifica: por eso se paga."},
{id:"x39",ex:39,mod:3,t:"Riesgo de default",q:"Compraste hace 5 años un bono brasileño a 10 años. La probabilidad de default no cambió, pero subió la tasa libre de riesgo. ¿Cómo está tu posición?",o:["Gané: podría vender a un precio más alto","Perdí porque estoy más cerca del vencimiento","Perdí: tendría que vender a un precio menor","No se puede determinar con esta información"],k:2,e:"Sube r<sub>f</sub> con el mismo riesgo de crédito → sube la TIR → baja el precio.",nota:"Clave oficial: C. Podría discutirse D (no sabés a qué precio compraste ni cuánto cobraste de cupones); confianza moderada en que la cátedra espera C."},
{id:"x44",ex:44,mod:3,t:"Curva",q:"En un bull flattener esperarías:",o:["Que las tasas largas bajen más rápido que las cortas","Comprar bonos largos","Que aparezca después de una recesión","Todas las anteriores"],k:3,e:"Bull (bajan tasas) + flattener (bajan más las largas): long bonos largos; típico al salir de una recesión."},
{id:"x45",ex:45,mod:4,t:"Mercados",q:"Las acciones operan principalmente en:",o:["Mercados regulados (exchanges)","OTC","Ambos por igual","Depende del país (en EE. UU., OTC)"],k:0,e:"Las acciones se negocian sobre todo en exchanges; los bonos, mayormente OTC."},
{id:"x46",ex:46,mod:5,t:"Frontera eficiente",q:"Con la frontera eficiente y una tasa libre de riesgo, el inversor combina riesgosos y libre de riesgo de modo que:",o:["El Sharpe del portafolio riesgoso sea máximo","El retorno esperado del portafolio riesgoso sea máximo","Cualquier portafolio de la frontera sirve porque es eficiente","Según su perfil elige un portafolio eficiente y lo combina con el libre"],k:0,e:"Todos eligen el <b>portafolio tangente</b> (máximo Sharpe); el perfil solo define la mezcla con r<sub>f</sub>. D confunde: el perfil no cambia qué cartera riesgosa se elige."},
{id:"x47",ex:47,mod:4,t:"Tipos de acciones",q:"¿Qué NO es característico de una acción preferida?",o:["Es parte del capital social","Da derecho a dividendos","Da derecho a voto en la asamblea","Bajo ciertas condiciones, el dividendo es fijo o tiene fórmula"],k:2,e:"Las preferidas en general no votan: a cambio tienen prioridad y dividendo fijo."},
{id:"x48",ex:48,mod:4,t:"Valuación",q:"¿En qué difiere valuar por el valor de la firma y por el valor del equity?",o:["El flujo operativo es distinto","La tasa de descuento es distinta si la empresa no tiene deuda","El flujo de fondos final es distinto","B y C, pero no A"],k:2,cat:1,e:"Firma: FCFF al WACC. Equity: FCFE al k<sub>e</sub>. El flujo final cambia. La tasa cambia si la empresa <b>tiene</b> deuda; sin deuda, WACC = k<sub>e</sub>. Por eso B está mal redactada y la correcta es C.",nota:"La clave oficial del 04/09/2024 marcó B. Confianza moderada-alta en que es C; probablemente quisieron decir “si tiene deuda”."},
{id:"x49",ex:49,mod:5,t:"Diversificación",q:"Dos activos tienen correlación 0,95. La diversificación:",o:["No conviene: son casi idénticos","Sigue siendo recomendable","Solo sirve con correlación negativa","A y C"],k:1,e:"Con ρ &lt; 1 siempre baja el riesgo; con 0,95 el beneficio es chico pero existe."},
{id:"x50",ex:50,mod:4,t:"Análisis técnico",q:"El análisis técnico se basa en:",o:["Que las empresas nunca convergen a sus fundamentos","El análisis de los precios históricos","Los múltiplos de valuación","A y B, pero no C"],k:1,e:"Precios y volúmenes pasados. No necesita negar los fundamentos."},
{id:"x32x",mod:4,t:"Múltiplos",q:"Una empresa tiene P/BV 3 y ROE 15%; otra comparable tiene P/BV 2 y ROE 10%. Solo por estos datos:",o:["La primera está cara","La segunda está cara","Están igual de valuadas: el P/BV más alto se justifica por el ROE","No se puede comparar sin el P/E"],k:2,e:"3/15 = 2/10 = 0,2: pagan lo mismo por cada punto de ROE."},
/* ── Preguntas propias ── */
{id:"c101",mod:1,t:"Mercado de capitales",q:"En un depósito a plazo fijo, ¿contra quién tiene crédito el ahorrista?",o:["Contra la empresa a la que el banco le prestó","Contra el banco","Contra el Banco Central","Contra el mercado de capitales"],k:1,e:"El banco intermedia y asume el riesgo de sus préstamos; el depositante tiene crédito contra el banco."},
{id:"c102",mod:1,t:"Regulación",q:"¿Qué herramienta es propia de la regulación bancaria y NO del mercado de capitales?",o:["Prospecto de emisión","Encajes y requisitos de capital","Régimen de hechos relevantes","Prohibición de usar información privilegiada"],k:1,e:"Encajes y capital mínimo protegen al depositante. Las otras tres apuntan a la transparencia del mercado."},
{id:"c103",mod:1,t:"Macrofinance",q:"La TIR de un bono nominal a 5 años es 4,3% y la de un TIPS a 5 años es 1,9%. ¿Qué inflación anual descuenta el mercado?",o:["Alrededor de 2,4%","Alrededor de 6,2%","Alrededor de 1,9%","No se puede inferir"],k:0,e:"Breakeven ≈ nominal − real = 4,3% − 1,9% = 2,4% (más exacto: 1,043/1,019 − 1 = 2,36%)."},
{id:"c104",mod:1,t:"Macrofinance",q:"Una curva de Treasuries invertida (2 años por encima de 10 años) se interpreta en general como:",o:["Señal de recesión futura y bajas de tasa esperadas","Señal de inflación creciente a largo plazo","Señal de exceso de oferta de bonos largos sin contenido macro","Señal de que la Fed va a subir tasas por varios años"],k:0,e:"El mercado espera que las tasas cortas bajen (típicamente porque la economía se enfría)."},
{id:"c105",mod:1,t:"Macrofinance",q:"¿Qué mide el VIX?",o:["La volatilidad histórica del Dow Jones","La volatilidad implícita en opciones sobre el S&P 500 a 30 días","El spread de bonos high yield","La volatilidad del dólar contra el euro"],k:1,e:"Es volatilidad implícita (expectativa), no histórica."},
{id:"c106",mod:1,t:"Macrofinance",q:"Si los spreads de los bonos high yield se amplían fuerte mientras caen las acciones, el mercado está diciendo:",o:["Más aversión al riesgo y mayor probabilidad de defaults","Que va a subir la inflación","Que la Fed va a subir tasas","Que mejora el crecimiento"],k:0,e:"El spread es la compensación por riesgo de crédito: sube cuando el mercado teme defaults."},
{id:"c107",mod:1,t:"Historia de mercados",q:"El “taper tantrum” de 2013 fue:",o:["La suba de tasas largas cuando la Fed anunció que reduciría sus compras de bonos","La caída de las acciones por la primera suba de tasas","El default de Grecia","La crisis de los bancos regionales"],k:0,e:"El solo anuncio de reducir el QE hizo saltar las tasas largas y golpeó a emergentes."},
{id:"c108",mod:1,t:"Historia de mercados",q:"¿Qué tuvo de particular 2022 para un portafolio 60% acciones / 40% bonos?",o:["Ambos cayeron juntos por la suba agresiva de tasas","Los bonos compensaron la caída de las acciones","Las acciones subieron y los bonos cayeron","Ambos subieron por el QE"],k:0,e:"Con inflación alta, la suba de tasas golpeó a la vez a bonos (precio) y acciones (descuento): la correlación se volvió positiva."},
{id:"c201",mod:2,t:"Mercado primario",q:"Cuando dos inversores comercian una acción en el mercado secundario, la empresa emisora:",o:["Recibe los fondos de la venta","No recibe nada, pero se beneficia de la liquidez y el precio","Recibe una comisión","Debe autorizar la operación"],k:1,e:"El emisor recibe fondos solo en el primario."},
{id:"c202",mod:2,t:"Mercado primario",q:"La opción greenshoe en una colocación permite:",o:["Ampliar la emisión si hay exceso de demanda","Recomprar la emisión si el precio cae","Bajar el precio de colocación","Pagar dividendos anticipados"],k:0,e:"Permite sobreadjudicar (típicamente hasta ~15%) cuando la demanda supera la oferta."},
{id:"c203",mod:2,t:"Inversores",q:"Una diferencia clave entre un fondo común abierto y un ETF:",o:["El ETF cotiza en bolsa durante el día; el fondo abierto se suscribe y rescata al valor de cuotaparte del día","El fondo abierto no puede invertir en acciones","El ETF no tiene comisiones","El fondo abierto cotiza en bolsa"],k:0,e:"El ETF se compra y vende en el mercado como una acción."},
{id:"c204",mod:2,t:"Operatoria",q:"Querés comprar una acción sin pagar más de $50. ¿Qué orden usás?",o:["Orden de mercado","Orden límite a $50","Orden stop a $50","Venta en corto"],k:1,e:"La orden límite fija el peor precio aceptable; la de mercado ejecuta a lo que haya."},
{id:"c205",mod:2,t:"Operatoria",q:"Si el bid es 99,50 y el ask 100,20, el spread bid–ask representa:",o:["El costo de liquidez de entrar y salir","La comisión del broker","El rendimiento esperado","La volatilidad diaria"],k:0,e:"Comprar al ask y vender al bid de inmediato te cuesta el spread."},
{id:"c206",mod:2,t:"Long y short",q:"Para vender en corto una acción necesitás:",o:["Tomarla prestada (alquiler o préstamo de títulos)","Tenerla en cartera","Un repo","Una opción de compra"],k:0,e:"Vendés algo que no tenés: lo pedís prestado y lo devolvés después."},
{id:"c207",mod:2,t:"Long y short",q:"¿Cuál es la pérdida máxima de una venta en corto?",o:["Lo invertido","El precio de venta","Ilimitada","Cero, si hay garantía"],k:2,e:"El precio puede subir sin techo."},
{id:"c208",mod:2,t:"Cripto",q:"¿Qué es un NFT?",o:["Un token que representa un activo único, no intercambiable uno a uno","Una stablecoin","Un protocolo de consenso","Un exchange descentralizado"],k:0,e:"No fungible: cada token es distinto."},
{id:"c209",mod:2,t:"Cálculo financiero",q:"Para una misma TNA, ¿con qué capitalización obtenés la TEA más alta?",o:["Anual","Semestral","Mensual","Continua"],k:3,e:"Cuantas más capitalizaciones, mayor TEA; la continua es el límite superior."},
{id:"c210",mod:2,t:"Cálculo financiero",q:"Con base 30/360, ¿cuántos días hay entre el 15-ene y el 15-mar?",o:["59","60","58","61"],k:1,e:"Dos meses de 30 días = 60, aunque febrero tenga 28."},
{id:"c211",mod:2,t:"Cálculo financiero",q:"La TIR de un flujo con fechas irregulares (lo que calcula XIRR) es:",o:["Una tasa efectiva anual con exponentes en días/365","Una TNA con capitalización diaria","Un promedio de las tasas de cada período","Una tasa nominal mensual"],k:0,e:"Descuenta cada flujo con (1 + TIR)<sup>días/365</sup>."},
{id:"c301",mod:3,t:"Tipos de bonos",q:"Un bono callable, comparado con uno igual sin opción:",o:["Vale menos, porque el emisor puede rescatarlo cuando le conviene","Vale más, por la flexibilidad","Vale lo mismo","Tiene más convexidad"],k:0,e:"El inversor le vende una opción al emisor: cobra menos precio (más TIR)."},
{id:"c302",mod:3,t:"Tipos de bonos",q:"Orden de prelación de cobro, de mayor a menor:",o:["Senior secured, senior unsecured, subordinada, preferidas, ordinarias","Preferidas, senior secured, subordinada, ordinarias","Subordinada, senior unsecured, senior secured, ordinarias","Ordinarias, preferidas, subordinada, senior"],k:0,e:"Primero la deuda garantizada; último, el accionista ordinario."},
{id:"c303",mod:3,t:"Tipos de bonos",q:"Un bono a tasa flotante (referencia + spread) tiene:",o:["Duration baja: la tasa se ajusta a cada período","Duration igual a su plazo","Duration más alta que un bono fijo equivalente","Convexidad negativa"],k:0,e:"Como el cupón sigue a la tasa, el precio se mueve poco ante cambios de tasa."},
{id:"c304",mod:3,t:"Tipos de bonos",q:"Un bono CER ajusta:",o:["El capital por inflación; los intereses se calculan sobre el capital ajustado","Solo el cupón por inflación","El precio por tipo de cambio","Nada: paga tasa fija"],k:0,e:"El residual se multiplica por CER<sub>hoy</sub>/CER<sub>inicial</sub> y el cupón real se aplica sobre ese capital."},
{id:"c305",mod:3,t:"Operatoria de bonos",q:"Los intereses corridos se cuentan hasta:",o:["La fecha de liquidación","La fecha de concertación","El próximo pago de cupón","El vencimiento"],k:0,e:"El comprador paga los intereses devengados hasta que recibe el título (settlement)."},
{id:"c306",mod:3,t:"Operatoria de bonos",q:"¿Por qué se cotiza en precio limpio?",o:["Porque no salta al pagarse el cupón y permite comparar","Porque incluye los intereses corridos","Porque es lo que efectivamente se paga","Porque es obligatorio por ley"],k:0,e:"El precio sucio cae el día del cupón aunque nada haya cambiado; el limpio no."},
{id:"c307",mod:3,t:"Precio y TIR",q:"Un bono paga cupón 6% y su TIR es 8%. Entonces:",o:["Cotiza bajo la par","Cotiza sobre la par","Cotiza a la par","Depende de la duration"],k:0,e:"TIR &gt; cupón ⇒ el precio tiene que ser menor que el nominal."},
{id:"c308",mod:3,t:"Precio y TIR",q:"¿Qué supuesto implícito tiene la TIR?",o:["Reinvertir los cupones a la misma TIR y mantener hasta el vencimiento","Que la tasa libre de riesgo no cambia","Que el bono no tiene riesgo de default","Que la curva es plana a la tasa del cupón"],k:0,e:"Si reinvertís a otra tasa o vendés antes, el retorno realizado difiere de la TIR."},
{id:"c309",mod:3,t:"Precio y TIR",q:"La BEY de un bono es siempre:",o:["Menor que su TIR efectiva anual","Mayor que su TIR efectiva anual","Igual a la TIR","Igual al cupón"],k:0,e:"Es una tasa nominal semestral: 2[(1+TIR)<sup>½</sup> − 1] &lt; TIR."},
{id:"c310",mod:3,t:"Medidas de riesgo",q:"¿Qué bono tiene mayor duration?",o:["Un cupón cero a 10 años","Un bono a 10 años con cupón 8%","Un bono a 5 años con cupón 2%","Un bono a 10 años con cupón 12%"],k:0,e:"Sin cupones, toda la ponderación está al final: duration = 10."},
{id:"c311",mod:3,t:"Medidas de riesgo",q:"A igual duration, si las tasas se mueven fuerte en cualquier dirección, preferís el bono con:",o:["Más convexidad","Menos convexidad","Más cupón","Menos TIR"],k:0,e:"Con convexidad positiva ganás más cuando bajan las tasas y perdés menos cuando suben."},
{id:"c312",mod:3,t:"Medidas de riesgo",q:"El DV01 se expresa en:",o:["Pesos o dólares por punto básico","Porcentaje del precio","Años","Puntos básicos"],k:0,e:"La duration es porcentual; el DV01 es en moneda."},
{id:"c313",mod:3,t:"Medidas de riesgo",q:"Una posición “DV01 neutral” busca:",o:["No ganar ni perder ante movimientos paralelos de la curva","Eliminar el riesgo de default","Maximizar la TIR","Tener duration cero en cada bono"],k:0,e:"Compensa el DV01 de largos y cortos: queda expuesta solo a cambios de forma de la curva."},
{id:"c314",mod:3,t:"Curva",q:"Las cortas bajan más que las largas porque la Fed recorta tasas. ¿Qué movimiento es y qué estrategia?",o:["Bull steepener: long bonos cortos","Bear flattener: short bonos cortos","Bull flattener: long bonos largos","Bear steepener: short bonos largos"],k:0,e:"Bajan tasas (bull) y se empina (las cortas caen más)."},
{id:"c315",mod:3,t:"Curva",q:"Suben más las tasas largas que las cortas por mayor inflación esperada:",o:["Bear steepener","Bull steepener","Bear flattener","Bull flattener"],k:0,e:"Suben tasas (bear) y la curva se empina."},
{id:"c316",mod:3,t:"Curva",q:"Según la hipótesis de expectativas, una curva con pendiente positiva indica que el mercado espera:",o:["Subas de las tasas cortas","Bajas de las tasas cortas","Tasas estables","Recesión"],k:0,e:"La tasa larga promedia las cortas esperadas: si es mayor, se esperan subas (sin prima por plazo)."},
{id:"c317",mod:3,t:"Curva",q:"La tasa forward implícita entre 1 y 2 años es:",o:["La tasa que hoy podés trabar para invertir de 1 a 2 años","La tasa a 2 años dentro de un año","El promedio entre la tasa a 1 y a 2 años","La tasa que fija la Fed"],k:0,e:"Se garantiza hoy comprando el bono a 2 años y vendiendo el de 1 año."},
{id:"c318",mod:3,t:"Riesgo de default",q:"Con el mismo precio de mercado, si suponés un recupero más alto, la probabilidad de default implícita:",o:["Sube","Baja","No cambia","Se vuelve negativa"],k:0,e:"La pérdida esperada (π·(1 − REC)) está fija por el precio: si cada default cuesta menos, tienen que ser más probables."},
{id:"c319",mod:3,t:"Riesgo de default",q:"Si el mercado espera un default concentrado en los próximos dos años, la curva del emisor suele ser:",o:["Invertida","Positiva y empinada","Plana en cero","Igual a la curva libre de riesgo"],k:0,e:"Los bonos cortos cargan casi todo el riesgo y rinden más que los largos."},
{id:"c401",mod:4,t:"Apalancamiento",q:"Si el ROA es menor que el costo de la deuda, más apalancamiento:",o:["Baja el ROE","Sube el ROE","No cambia el ROE","Elimina el riesgo"],k:0,e:"ROE = ROA + D/E·(ROA − i): con ROA &lt; i el término es negativo."},
{id:"c402",mod:4,t:"Tipos de acciones",q:"Un CEDEAR es:",o:["Un certificado en Argentina que representa acciones extranjeras","Una acción preferida argentina","Un bono convertible","Un ETF de bonos"],k:0,e:"Equivalente local al ADR."},
{id:"c403",mod:4,t:"Tipos de acciones",q:"En una liquidación, el accionista ordinario cobra:",o:["Último, lo que quede (residual claim)","Primero","Junto con los acreedores senior","Antes que las preferidas"],k:0,e:"Después de todos los acreedores y de las preferidas."},
{id:"c404",mod:4,t:"Valuación",q:"Para pasar del valor de la firma al valor del equity:",o:["Restás la deuda neta","Sumás la deuda","Multiplicás por el beta","Restás los dividendos"],k:0,e:"Equity = firma − (deuda − caja)."},
{id:"c405",mod:4,t:"Múltiplos",q:"Un P/E alto, frente a sus comparables, suele reflejar:",o:["Expectativas de crecimiento alto o menor riesgo","Que la acción está barata","Alto endeudamiento","Bajas ganancias futuras esperadas"],k:0,e:"Pagás más por cada peso de ganancia actual porque esperás que crezca."},
{id:"c406",mod:4,t:"Múltiplos",q:"¿Por qué usar EV/EBITDA en lugar de P/E para comparar empresas?",o:["Porque neutraliza diferencias de estructura de capital","Porque incluye los dividendos","Porque usa precios históricos","Porque ignora la deuda"],k:0,e:"EV incluye la deuda y el EBITDA es antes de intereses: compara negocios, no financiamientos."},
{id:"c407",mod:4,t:"Estilos",q:"Si suben las tasas de interés, ¿qué acciones suelen sufrir más?",o:["Growth: su valor depende de flujos lejanos","Value con dividendos altos","Bancos","Utilities reguladas"],k:0,e:"Duration alta: más sensibles a la tasa de descuento."},
{id:"c408",mod:4,t:"Análisis técnico",q:"Un “golden cross” es:",o:["La media móvil corta cruza hacia arriba a la larga","El RSI supera 70","El precio rompe un soporte","El volumen cae a la mitad"],k:0,e:"Típicamente la de 50 ruedas cruza por encima de la de 200: señal alcista."},
{id:"c409",mod:4,t:"Índices",q:"El S&P 500 se pondera por:",o:["Capitalización de mercado","Precio","Igual peso","Ganancias"],k:0,e:"El Dow Jones es el que pondera por precio."},
{id:"c501",mod:5,t:"Riesgo y retorno",q:"Dos activos tienen el mismo retorno esperado. Un inversor averso al riesgo elige:",o:["El de menor desvío","El de mayor desvío","Es indiferente","El de mayor beta"],k:0,e:"Con igual media, menos varianza ⇒ más utilidad."},
{id:"c502",mod:5,t:"Riesgo y retorno",q:"El Sharpe ratio mide:",o:["Exceso de retorno por unidad de riesgo total","Retorno por unidad de beta","Retorno absoluto","Riesgo de default"],k:0,e:"(E[r] − r<sub>f</sub>)/σ. El de retorno por beta es el índice de Treynor."},
{id:"c503",mod:5,t:"Diversificación",q:"Con correlación −1 entre dos activos riesgosos:",o:["Se puede armar una cartera sin riesgo","La diversificación no sirve","El riesgo es el promedio ponderado","El retorno esperado es cero"],k:0,e:"Con ponderaciones adecuadas σ<sub>p</sub> = 0."},
{id:"c504",mod:5,t:"Frontera eficiente",q:"La CAL óptima es la recta que:",o:["Sale de la tasa libre y es tangente a la frontera eficiente","Une la tasa libre con el portafolio de mínima varianza","Une los dos activos más riesgosos","Es horizontal en la tasa libre"],k:0,e:"Tangente = máxima pendiente = máximo Sharpe."},
{id:"c505",mod:5,t:"VaR",q:"Un VaR diario de $1 millón al 95% significa:",o:["En 95 de cada 100 días la pérdida no supera $1 millón","La pérdida máxima posible es $1 millón","En 5 de cada 100 días se pierde exactamente $1 millón","El retorno esperado es −$1 millón"],k:0,e:"No dice cuánto se pierde en el 5% peor."},
{id:"c506",mod:5,t:"Asignación de capital",q:"Un inversor neutral al riesgo (A = 0) frente a un activo con prima positiva:",o:["Invierte todo lo posible en el activo riesgoso","Pone todo en el libre de riesgo","Divide 50/50","No invierte"],k:0,e:"Solo le importa la media: maximiza el retorno esperado."},
{id:"c507",mod:5,t:"Riesgo y retorno",q:"Para pasar a anual un desvío estimado con retornos mensuales:",o:["Se multiplica por √12","Se multiplica por 12","Se divide por 12","No hace falta: el desvío no depende del período"],k:0,e:"La media escala con el tiempo (×12); la varianza también (×12), así que el desvío escala con √12. Con datos diarios: ×252 y ×√252."},
{id:"c508",mod:5,t:"Riesgo y retorno",q:"¿Por qué se usan retornos logarítmicos, ln(P<sub>t</sub>/P<sub>t−1</sub>)?",o:["Son aditivos en el tiempo y aproximan bien al retorno simple para variaciones chicas","Siempre son mayores que los retornos simples","Eliminan el riesgo sistemático","Evitan tener que anualizar"],k:0,e:"El retorno de varios períodos es la suma de los log-retornos. Para variaciones chicas ln(1 + R) ≈ R; para grandes, el log es menor que el simple."},
{id:"c509",mod:5,t:"Riesgo y retorno",q:"Un ETF cíclico rinde en promedio más que uno defensivo, pero tiene menor Sharpe. Esto significa que:",o:["Paga menos exceso de retorno por cada unidad de riesgo","Es una peor inversión para cualquier inversor","Tiene menor riesgo sistemático","Su retorno esperado es menor que r<sub>f</sub>"],k:0,e:"Es el caso XLY/XLP del curso. Que la cartera combinada mejore depende de la correlación; el Sharpe solo no dice cuál comprar."},
{id:"c510",mod:5,t:"Frontera eficiente",q:"La pendiente de la Capital Allocation Line que combina r<sub>f</sub> con un portafolio riesgoso R es:",o:["El Sharpe de R","La beta de R","El retorno esperado de R","La varianza de R"],k:0,e:"E[r<sub>P</sub>] = r<sub>f</sub> + [(E[r<sub>R</sub>] − r<sub>f</sub>)/σ<sub>R</sub>]·σ<sub>P</sub>."},
{id:"c511",mod:5,t:"Frontera eficiente",q:"La «separation property» dice que:",o:["La elección del portafolio riesgoso óptimo es igual para todos; la proporción en él depende de cada inversor","Cada inversor tiene un portafolio riesgoso óptimo distinto según su aversión","El riesgo sistemático se separa del idiosincrático diversificando","Se puede separar el retorno en factores"],k:0,e:"Etapa técnica (frontera, ORP, CAL) y etapa subjetiva (cuánto riesgo tomar). El ORP no depende de A."},
{id:"c512",mod:5,t:"Asignación de capital",q:"Con la utilidad del curso U = E[r] − A·σ², A = 3, E[r] = 12% y σ = 20%, la utilidad es:",o:["0","0,06","0,10","0,12"],k:0,e:"0,12 − 3·0,20² = 0,12 − 0,12 = 0: el inversor está indiferente entre esa cartera y un activo libre que rinda 0%. Con la fórmula del libro (½) daría 0,06."},
{id:"c513",mod:5,t:"Perfiles",q:"¿Cuál de estos NO es un objetivo de inversión típico del policy statement?",o:["Maximizar la beta de la cartera","Preservación del capital","Ingreso corriente","Retorno total"],k:0,e:"Objetivos: preservación de capital, apreciación de capital, ingreso corriente y retorno total (con o sin benchmark)."},
{id:"c514",mod:5,t:"Perfiles",q:"El orden del proceso de portfolio management es:",o:["Policy statement → estrategia → implementación → monitoreo","Estrategia → policy statement → implementación → monitoreo","Implementación → policy statement → monitoreo → estrategia","Selección de activos → policy statement → monitoreo"],k:0,e:"Primero metas y restricciones; recién después la estrategia y su implementación; y monitorear y actualizar siempre."},
{id:"c515",mod:5,t:"VaR",q:"El VaR histórico al 99% se calcula:",o:["Ordenando las variaciones observadas y tomando la del percentil 1","Multiplicando el desvío por 2,33 suponiendo normalidad","Simulando una crisis como la de 2008","Promediando las peores pérdidas"],k:0,e:"Es el método de las filminas. B es el paramétrico; C es el stress VaR; D se parece al expected shortfall."},
{id:"c516",mod:5,t:"VaR",q:"El stress VaR:",o:["Mide la pérdida bajo escenarios extremos tipo «cisne negro»; los bancos lo usan para requisitos de capital","Es el VaR calculado con los últimos 30 días","Supone retornos normales","Es igual al VaR histórico al 95%"],k:0,e:"Usa períodos de estrés (p. ej. 2008) que una ventana normal no captura."},
{id:"c517",mod:5,t:"Riesgo y retorno",q:"El VIX sube mucho cuando el S&amp;P 500 cae y poco cuando sube. Esto refleja:",o:["Aversión al riesgo: se paga más por protegerse de caídas","Que el mercado es neutral al riesgo","Que los retornos son exactamente normales","Que la volatilidad no se puede medir"],k:0,e:"El VIX es la volatilidad implícita de opciones ATM a un mes del S&amp;P 500; su asimetría muestra que el mercado no trata igual las subas que las bajas."},
{id:"c518",mod:5,t:"Asignación de capital",q:"Un inversor amante del riesgo (A &lt; 0):",o:["Puede elegir una cartera fuera de la frontera eficiente","Siempre elige el portafolio de mínima varianza","Solo invierte en el activo libre","Se comporta igual que uno neutral"],k:0,e:"A igual retorno prefiere más varianza: la frontera eficiente (mín. varianza por retorno) no es su criterio."},
{id:"c519",mod:5,t:"Frontera eficiente",q:"Conviene agregar un activo nuevo a una cartera eficiente si:",o:["Aumenta el Sharpe máximo alcanzable","Tiene retorno esperado alto","Tiene desvío bajo","Siempre: más activos es más diversificación"],k:0,e:"Si tiene el mismo retorno y correlación ≈ 1 con algo que ya tenés, no aporta: la frontera no se mueve."},
{id:"c520",mod:5,t:"Frontera eficiente",q:"El modelo de Markowitz puede plantearse como:",o:["Maximizar el retorno para una varianza dada, o minimizar la varianza para un retorno dado","Maximizar la beta sujeto al presupuesto","Minimizar el retorno sujeto a la varianza","Igualar el Sharpe de todos los activos"],k:0,e:"Ambos programas, con Σw = 1 (y w ≥ 0 si no hay venta en corto), trazan la misma frontera."},
{id:"c521",mod:5,t:"Perfiles",q:"¿Cuál NO es una restricción del policy statement?",o:["El retorno esperado del mercado","Liquidez","Horizonte de inversión","Impuestos"],k:0,e:"Restricciones: liquidez, horizonte, impuestos, legales y regulatorias, circunstancias únicas."},
{id:"c522",mod:5,t:"Riesgo y retorno",q:"Una inversión financiera, frente a una productiva, se caracteriza por ser:",o:["Fraccionable, líquida, diversificable y flexible en el tiempo","Indivisible e ilíquida","Siempre libre de riesgo","De plazo fijo y no negociable"],k:0,e:"Por eso se pueden armar carteras con cualquier ponderación y rebalancear."},
{id:"c523",mod:5,t:"Diversificación",q:"El coeficiente de correlación entre dos activos:",o:["Está entre −1 y 1","Está entre 0 y 1","Puede ser cualquier número real","Es igual a la covarianza"],k:0,e:"ρ = Cov/(σ<sub>1</sub>σ<sub>2</sub>). Normaliza la covarianza para poder comparar."},
{id:"c605",mod:6,t:"CAPM",q:"El «market price of risk» del CAPM es:",o:["(E[r<sub>M</sub>] − r<sub>f</sub>)/Var(M)","(E[r<sub>M</sub>] − r<sub>f</sub>)/σ<sub>M</sub>","E[r<sub>M</sub>] − r<sub>f</sub>","β·(E[r<sub>M</sub>] − r<sub>f</sub>)"],k:0,e:"Exceso de retorno por unidad de <b>varianza</b> de mercado. B es el Sharpe del mercado: no es lo mismo."},
{id:"c606",mod:6,t:"CAPM",q:"La crítica de Roll (1977) al CAPM sostiene que:",o:["El portafolio de mercado es inobservable, así que el modelo no se puede testear con un proxy","El CAPM es teóricamente inconsistente","La beta no existe","Los inversores no son aversos al riesgo"],k:0,e:"Con S&amp;P 500 o Merval solo testeás si el proxy es eficiente, y podés estimar mal la tasa de descuento."},
{id:"c607",mod:6,t:"CAPM",q:"El CAPM se construye sobre:",o:["Markowitz (frontera), Merton (portafolio tangente) y Sharpe (utilidad y equilibrio)","Ross (factores) y Shanken","Fama y French","Modigliani y Miller"],k:0,e:"Merton aporta la «oferta» (un único tangente); Sharpe la «demanda» (utilidad): en equilibrio todos tienen el mismo tangente."},
{id:"c608",mod:6,t:"CAPM",q:"Una implicancia práctica del CAPM es que:",o:["Las estrategias pasivas son eficientes","Conviene buscar activos con alto riesgo idiosincrático","El análisis técnico da retornos extraordinarios","Cada inversor necesita un portafolio riesgoso distinto"],k:0,e:"Si todos tienen el portafolio de mercado, replicarlo (pasivo) es lo óptimo. También habilita el single-index model."},
{id:"c609",mod:6,t:"CAPM y APT",q:"Según Ross, ¿cuál NO está entre los principales factores del APT?",o:["Tamaño de la empresa","Inflación","Producción industrial","Tasas de interés"],k:0,e:"Ross: inflación, producción industrial, propensión al riesgo de los inversores y tasas. Tamaño es un factor de Fama-French."},
{id:"c610",mod:6,t:"CAPM y APT",q:"El APT se fundamenta en:",o:["La ley de un solo precio (no arbitraje)","El equilibrio entre oferta y demanda con utilidad cuadrática","La normalidad de los retornos","La existencia del portafolio de mercado"],k:0,e:"Mismo riesgo ⇒ mismo retorno esperado; inversión nula y riesgo nulo ⇒ retorno nulo."},
{id:"c611",mod:6,t:"CAPM y APT",q:"¿Cuál es una ventaja del APT frente al CAPM?",o:["No necesita suponer normalidad ni dar un rol especial al portafolio de mercado","Identifica exactamente cuáles son los factores","Es el más usado en la práctica para calcular k<sub>e</sub>","Usa un único factor"],k:0,e:"Pero no dice cuáles son los factores (Shanken) y en la práctica se usa el CAPM."},
{id:"c612",mod:6,t:"CAPM y APT",q:"La crítica de Shanken al APT es que:",o:["Los factores no son observables y no se puede identificar cuáles explican los retornos","Supone normalidad","Depende del portafolio de mercado","Solo vale para un período"],k:0,e:"Distintos conjuntos de factores son equivalentes. Roll y Ross (1984) lo testearon con resultados no concluyentes."},
{id:"c613",mod:6,t:"CAPM y APT",q:"En el APT, E[R<sub>i</sub>] = R<sub>f</sub> + Σ b<sub>ik</sub>·λ<sub>k</sub>. Los λ<sub>k</sub> son:",o:["Las primas de riesgo de cada factor","Las sensibilidades del activo a cada factor","Los pesos del activo en la cartera","Las betas respecto del mercado"],k:0,e:"b<sub>ik</sub> = sensibilidad del activo i al factor k; λ<sub>k</sub> = premio por unidad de exposición al factor k."},
{id:"c614",mod:6,t:"Mercados eficientes",q:"Si se cumple la forma débil de eficiencia:",o:["El análisis técnico no permite obtener ganancias extraordinarias","Nadie gana con información privilegiada","El análisis fundamental no sirve","Los precios no cambian"],k:0,e:"Débil = precios y volúmenes pasados ya incorporados. B corresponde a la fuerte; C a la semi-fuerte."},
{id:"c615",mod:6,t:"Mercados eficientes",q:"La forma semi-fuerte dice que los precios incorporan:",o:["Toda la información pública","Solo los precios pasados","Toda la información, incluida la privada","Solo los balances"],k:0,e:"Débil ⊂ semi-fuerte ⊂ fuerte."},
{id:"c616",mod:6,t:"Mercados eficientes",q:"Bajo eficiencia, si la tasa overnight es 36% TNA y la acción vale $100, el precio esperado mañana es:",o:["$100,10","$100,36","$136","$100"],k:0,e:"100·(1 + 0,36/365) = 100,0986 ≈ 100,10. Si fuera mayor, conviene tomar deuda para comprar; si menor, nadie la tiene."},
{id:"c617",mod:6,t:"Mercados eficientes",q:"En un mercado eficiente, p<sub>t+1</sub> = p<sub>t</sub>(1 + r/365) + ε<sub>t+1</sub>. El término ε:",o:["Tiene esperanza cero (random walk)","Es siempre positivo","Es predecible con precios pasados","Es la prima de riesgo"],k:0,e:"Las sorpresas son impredecibles: el precio sigue un random walk alrededor de su rendimiento requerido."},
{id:"c618",mod:6,t:"Mercados eficientes",q:"La «paradoja» de la eficiencia de mercado es que:",o:["Si fuera cierta nadie analizaría activos, y sin analistas los precios no serían eficientes","Los precios eficientes siempre suben","El mercado eficiente elimina el riesgo sistemático","Los mercados eficientes no tienen volatilidad"],k:0,e:"La eficiencia la producen justamente quienes buscan ganarle al mercado."},
{id:"c619",mod:6,t:"CAPM",q:"Si un activo ofreciera un exceso de retorno por unidad de riesgo de mercado menor que el market price of risk:",o:["Nadie querría tenerlo hasta que su precio baje","Todos querrían solo ese activo","Sería el portafolio de mercado","Su beta sería cero"],k:0,e:"Con un ratio menor nadie lo demanda; mayor, todos lo quieren: en ambos casos no hay equilibrio."},
{id:"c620",mod:6,t:"CAPM",q:"El single-index model, implicancia del CAPM, sirve para:",o:["Estimar muchas menos variables que con Markowitz (betas en lugar de todas las covarianzas)","Eliminar el riesgo sistemático","Calcular el VaR histórico","Testear la forma fuerte de eficiencia"],k:0,e:"Con n activos, Markowitz pide n(n−1)/2 covarianzas; el índice único, n betas y la varianza del mercado."},
{id:"c601",mod:6,t:"CAPM",q:"En el CAPM, ¿qué riesgo se remunera?",o:["Solo el sistemático (beta)","El total (desvío)","Solo el idiosincrático","Ninguno"],k:0,e:"El idiosincrático se diversifica: no se paga."},
{id:"c602",mod:6,t:"CAPM",q:"La SML relaciona:",o:["Retorno esperado con beta, para cualquier activo","Retorno con desvío, para carteras eficientes","Precio con TIR","Retorno con tamaño"],k:0,e:"La CML es la que usa σ y vale solo para eficientes."},
{id:"c603",mod:6,t:"CAPM",q:"Una acción rindió 14% y el CAPM le exigía 11%. Su alfa es:",o:["+3%","−3%","14%","11%"],k:0,e:"Alfa = observado − requerido."},
{id:"c604",mod:6,t:"CAPM y APT",q:"El modelo de Fama-French agrega al mercado:",o:["Tamaño (SMB) y valor (HML)","Inflación y producción","Momentum y liquidez","Tasa y tipo de cambio"],k:0,e:"Tres factores: mercado, tamaño y valor."}];

/* Secuencia del final del 04/09/2024: g = generador (con números nuevos), i = índice dentro del grupo */
const IMC_EXAM24=[{b:"x01"},{b:"x02"},{g:"bey"},{b:"x04"},{b:"x05"},{b:"x06"},{b:"x07"},{b:"x08"},{b:"x09"},{b:"x10"},
 {b:"x11"},{b:"x12"},{g:"beta"},{g:"unDia"},{b:"x15"},{b:"x16"},{b:"x17"},{b:"x18"},{b:"x19"},{b:"x20"},
 {b:"x21"},{g:"cleanDirty"},{b:"x23"},{b:"x24"},{b:"x25"},{b:"x26"},{b:"x27"},{g:"mdConv",i:0},{g:"mdConv",i:1},{b:"x30"},
 {g:"roe",o:{t:0}},{g:"pbv"},{g:"fwdCont",o:{w:1}},{g:"defaultProb"},{b:"x35"},{b:"x36"},{b:"x37"},{g:"bond1y"},{b:"x39"},{g:"zeroIssue"},
 {g:"scen",i:0},{g:"scen",i:1},{g:"scen",i:2},{b:"x44"},{b:"x45"},{b:"x46"},{b:"x47"},{b:"x48"},{b:"x49"},{b:"x50"}];
if(typeof module!=="undefined")module.exports={IMC_MODS,IMC_LESSONS,IMC_BANK,IMC_EXAM24};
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
/* IMC · app: lecciones, práctica adaptativa, simulacro en formato del final y progreso.
   Guarda registros inmutables en la colección "game": {cid, kind, ..., xp, at}. */
const IMC=(()=>{
const {G,parteB1,parteB2,nf,pc,sh}=IMC_G;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const MOD=Object.fromEntries(IMC_MODS.map(m=>[m.n,m])),BANK=Object.fromEntries(IMC_BANK.map(b=>[b.id,b])),LES=Object.fromEntries(IMC_LESSONS.map(l=>[l.id,l]));
const LS={get(k,d){try{const v=localStorage.getItem("imc-ui:"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("imc-ui:"+k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem("imc-ui:"+k)}catch(e){}}};
const GOAL=150,L="ABCDE",PTS=1.4;
let log=[],col=null,writing=Promise.resolve();

/* ───────── registros y marcador ───────── */
function save(r){r=Object.assign({at:Date.now()},r);log.push(r);if(col)writing=writing.then(()=>col.add(r)).catch(()=>setSync("No se pudo guardar el último resultado.",true));renderStats();return r}
const dayKey=t=>{const d=new Date(t);return d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate()};
const xpTot=()=>log.reduce((s,r)=>s+(r.xp||0),0);
const level=x=>Math.floor(Math.sqrt(x/40))+1;
function streak(){const days=new Set(log.filter(r=>r.xp>0).map(r=>dayKey(r.at)));let n=0;const d=new Date();if(!days.has(dayKey(d)))d.setDate(d.getDate()-1);while(days.has(dayKey(d))){n++;d.setDate(d.getDate()-1)}return n}
function renderStats(){const x=xpTot(),h=log.filter(r=>dayKey(r.at)===dayKey(Date.now())).reduce((s,r)=>s+(r.xp||0),0);
  $("s-lvl").textContent=level(x);$("s-xp").textContent=nf(x,0);$("s-streak").textContent=streak();$("s-day").textContent=(h>=GOAL?"✓ ":"")+h+"/"+GOAL;$("s-dm").style.width=Math.min(100,h/GOAL*100)+"%"}
function setSync(t,w){const s=$("sync");s.textContent=t;s.className=w?"warn":""}
let tt=0;function toast(t){const e=$("toast");e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,2600)}
const answers=()=>log.filter(r=>r.kind==="q");
function accBy(f){const m={};answers().forEach(r=>{const k=f(r);if(k==null)return;(m[k]=m[k]||{n:0,c:0}).n++;if(r.correct)m[k].c++});return m}
function lastByKey(){const m={};answers().slice().sort((a,b)=>a.at-b.at).forEach(r=>m[r.qk]=r);return m}
const readSet=()=>new Set(log.filter(r=>r.kind==="lesson").map(r=>r.les));

/* ───────── repaso espaciado y dominio ─────────
   Cada pregunta del banco ("b:id") y cada tipo de cálculo ("g:id") está en una caja. Acertar cuando ya tocaba repasar
   la sube de caja y espacia el próximo repaso (1, 3, 7, 16, 35, 75, 150 días); errar la vuelve a 0 y queda para repasar ya.
   Acertar antes de tiempo no suma (no premia el «estudio de último momento»); acertar marcando «Adivino» no la sube.
   Si pasa mucho tiempo sin repasar, la caja efectiva baja (olvido): así el dominio refleja lo que recordás hoy. */
const DAY=864e5,IV=[0,1,3,7,16,35,75,150];
const ITEMS=[...IMC_BANK.map(b=>({qk:"b:"+b.id,mod:b.mod,t:b.t})),...IMC_G.list().map(g=>({qk:"g:"+g.id,mod:g.mod,t:g.topic}))];
function srsState(){const st={};answers().slice().sort((a,b)=>a.at-b.at).forEach(r=>{if(!r.qk)return;const s=st[r.qk]||(st[r.qk]={box:0,due:0,n:0,last:0});s.n++;s.last=r.at;
  if(!r.correct){s.box=0;s.due=r.at}
  else if(r.conf==="adivino"){if(r.at>=s.due)s.due=r.at+DAY}
  else if(r.at>=s.due){s.box=Math.min(s.box+1,IV.length-1);s.due=r.at+IV[s.box]*DAY*(r.conf==="dudo"?.6:1)}});return st}
function effBox(s,now){if(!s||!s.box)return 0;const over=(now-s.due)/(IV[s.box]*DAY);return over>0?Math.max(0,s.box-Math.floor(Math.log2(1+over))):s.box}
const LVL=["Sin empezar","Iniciado","En práctica","Sólido","Dominado"];
function mastery(items,st,now){let seen=0,sum=0,due=0;items.forEach(q=>{const s=st[q.qk];if(!s)return;seen++;sum+=Math.min(effBox(s,now),5)/5;if(now>=s.due)due++});
  const n=items.length||1,cov=seen/n,ret=sum/n;
  const lv=!seen?0:cov>=.95&&ret>=.7?4:cov>=.85&&ret>=.4?3:cov>=.5&&ret>=.15?2:1;return{lv,cov,ret,due,seen,n:items.length}}
const modItems=m=>ITEMS.filter(q=>q.mod===m);
const modLevels=(st,now)=>Object.fromEntries(IMC_MODS.map(m=>[m.n,mastery(modItems(m.n),st,now).lv]));
const dueCount=(st,now,mod)=>ITEMS.filter(q=>(!mod||q.mod===mod)&&st[q.qk]&&now>=st[q.qk].due).length;
const lvBadge=lv=>`<span class="lv lv${lv}" title="Nivel de dominio"><span class="dots" aria-hidden="true">${[1,2,3,4].map(i=>`<i class="${i<=lv?"on":""}"></i>`).join("")}</span>${LVL[lv]}</span>`;

/* ───────── ítems ───────── */
const LETTERREF=/(^|\s)[A-D](\s|,|$)|anteriores/;
function fromBank(b,shuffle=true){let idx=b.o.map((_,i)=>i);if(shuffle&&!b.o.some(o=>LETTERREF.test(o)))idx=sh(idx);
  return{qk:"b:"+b.id,src:"bank",id:b.id,mod:b.mod,topic:b.t,q:esc(b.q),opts:idx.map(i=>b.o[i]),key:idx.indexOf(b.k),cat:b.cat!=null?b.o[b.cat]:null,exp:b.e,nota:b.nota||"",ex:b.ex||0}}
const HARDP=.3;
function fromGen(id,i,o){if(o===undefined)o={lv:IMC_G.hasHard(id)&&Math.random()<HARDP?2:1};const arr=IMC_G.make(id,o),k=i!=null?i:Math.floor(Math.random()*arr.length),x=arr[k];
  return Object.assign({qk:"g:"+id,src:"gen",id,calc:true,ex:0},x)}
function genGroup(id,o){return IMC_G.make(id,o).map(x=>Object.assign({qk:"g:"+id,src:"gen",id,calc:true,ex:0},x))}
function parseNum(s,v){s=String(s).trim().replace(/[\s$%]/g,"").replace(/−/g,"-");if(!s)return NaN;
  const hasD=s.includes("."),hasC=s.includes(",");
  if(hasD&&hasC){s=s.lastIndexOf(",")>s.lastIndexOf(".")?s.replace(/\./g,"").replace(",","."):s.replace(/,/g,"")}
  else if(hasC)s=s.replace(/\./g,"").replace(",",".");
  else if(hasD&&/^-?\d{1,3}(\.\d{3})+$/.test(s)&&Math.abs(v)>=1000)s=s.replace(/\./g,"");
  return parseFloat(s)}
const numOk=(x,n)=>isFinite(x)&&[n.v,...(n.alt||[])].some(v=>Math.abs(x-v)<=n.tol);
const fmtNum=n=>n.unit==="%"?nf(n.v,2)+"%":n.unit==="$"?(n.v<0?"−$":"$")+nf(Math.abs(n.v),2):n.unit==="pp"?nf(n.v,2)+" pp":nf(n.v,Math.abs(n.v)>=1000?0:2)+(n.unit?" "+n.unit:"");

/* Pregunta con corrección inmediata (lecciones y práctica). done(ok, respuesta, confianza) */
function renderQ(el,it,o){
  const tags=`<span class="tag">M${it.mod} · ${esc(it.topic)}</span>${it.ex?`<span class="tag ex">Final 04/09/2024 · P${it.ex}</span>`:""}${it.calc?`<span class="tag">números nuevos</span>`:""}${it.hard?`<span class="tag hd">versión exigente</span>`:""}`;
  const useNum=o.numMode&&it.num;el.__it=it;
  el.innerHTML=`${o.head||""}<div>${tags}</div><p class="q">${it.q}</p>
   <div class="conf" role="group" aria-label="Confianza antes de responder"><span class="mu">Antes de responder:</span><button class="chip" data-c="seguro" aria-pressed="false">Seguro</button><button class="chip" data-c="dudo" aria-pressed="false">Dudo</button><button class="chip" data-c="adivino" aria-pressed="false">Adivino</button></div>
   ${useNum?`<div class="num"><input id="numin" inputmode="decimal" autocomplete="off" aria-label="Tu respuesta${it.num.unit?" en "+esc(it.num.unit):""}" placeholder="${it.num.unit==="%"?"ej. 12,34":"tu número"}"><span class="mu">${esc(it.num.unit||"")}</span><button class="btn pri" id="numgo">Comprobar</button></div>`
    :`<div class="opts">${it.opts.map((t,i)=>`<button class="opt" data-i="${i}"><span class="L">${L[i]}</span><span>${t}</span></button>`).join("")}</div>`}
   <div class="fbbox"></div>`;
  let conf=null,doneF=false;
  el.querySelectorAll(".conf .chip").forEach(b=>b.onclick=()=>{if(doneF)return;conf=b.dataset.c;el.querySelectorAll(".conf .chip").forEach(x=>x.setAttribute("aria-pressed",String(x===b)))});
  function finish(ok,ans,shown){doneF=true;el.querySelectorAll(".conf .chip").forEach(b=>b.disabled=true);
    const fb=document.createElement("div");fb.className="fb "+(ok?"ok":"no");
    fb.innerHTML=`<b>${ok?"Bien.":"No."}</b> ${ok?"":`Correcta: <b>${shown}</b>. `}${it.exp}`+(it.cat?`<div class="nota"><b>Ojo con la clave oficial:</b> marcó «${it.cat}». ${it.nota}</div>`:it.nota?`<div class="nota">${it.nota}</div>`:"");
    el.querySelector(".fbbox").appendChild(fb);o.done(ok,ans,conf)}
  if(useNum){const inp=el.querySelector("#numin"),go=()=>{const x=parseNum(inp.value,it.num.v);if(!isFinite(x)){inp.focus();return}inp.disabled=true;el.querySelector("#numgo").disabled=true;finish(numOk(x,it.num),inp.value,fmtNum(it.num))};
    el.querySelector("#numgo").onclick=go;inp.onkeydown=e=>{if(e.key==="Enter")go()};}
  else el.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(doneF)return;const i=+b.dataset.i,ok=i===it.key;
    el.querySelectorAll(".opt").forEach(x=>{x.disabled=true;x.classList.remove("arm");if(+x.dataset.i===it.key)x.classList.add("good")});if(!ok)b.classList.add("wrong");
    finish(ok,it.opts[i],L[it.key]+") "+it.opts[it.key])});
}
function recordQ(it,ok,ans,conf,src,extra){const xp=ok?(it.calc?15:10):2,quiet=src==="exam",b4=quiet?null:modLevels(srsState(),Date.now())[it.mod];
  const r=save(Object.assign({cid:"q:"+it.qk,kind:"q",qk:it.qk,src,mod:it.mod,topic:it.topic,title:String(it.q).replace(/<[^>]+>/g,"").slice(0,140),correct:ok,answer:String(ans).replace(/<[^>]+>/g,"").slice(0,120),conf:conf||null,ex:it.ex||0,xp},extra||{}));
  if(!quiet&&MOD[it.mod]){const now=modLevels(srsState(),Date.now())[it.mod];
    if(now>b4&&now>=2){const cid="lvl:"+it.mod+":"+now,first=!log.some(x=>x.cid===cid),bonus=first?[0,0,20,40,80][now]:0;
      save({cid,kind:"lvl",mod:it.mod,lv:now,title:`Módulo ${it.mod}: ${LVL[now]}`,xp:bonus});
      toast(`Módulo ${it.mod} sube a «${LVL[now]}»${bonus?` · +${bonus} XP`:""}`)}}
  return r.xp}

/* ───────── Aprender ───────── */
let lview=null;
function renderLearn(){const v=$("v-learn");if(lview)return renderLesson(lview);
  const rd=readSet(),acc=accBy(r=>r.les||null),next=IMC_LESSONS.find(l=>!rd.has(l.id)),st=srsState(),now=Date.now(),nd=dueCount(st,now);
  v.innerHTML=`<div class="card"><h2>Cómo usar la app</h2><p class="sm mu">Recursás desde cero: seguí las lecciones en orden (cada una termina con preguntas y cálculos con números nuevos). Lo que respondés vuelve en «Repaso de hoy» cada vez más espaciado: al día siguiente, a los 3 días, a la semana… Si lo errás, vuelve enseguida. «Simulacro» reproduce el final: 50 preguntas que restan si las errás + 2 ejercicios de desarrollo.</p>
   ${nd?`<button class="btn pri" id="go-rev">Repaso de hoy: ${nd} ${nd===1?"pregunta":"preguntas"}</button> `:""}${next?`<button class="btn${nd?"":" pri"}" data-l="${next.id}">Seguí por acá: ${esc(next.t)}</button>`:`<p><b>Leíste todas las lecciones.</b> Ahora: repaso diario y simulacros.</p>`}</div>`+
   IMC_MODS.map(m=>{const ls=IMC_LESSONS.filter(l=>l.mod===m.n),dn=ls.filter(l=>rd.has(l.id)).length,ms=mastery(modItems(m.n),st,now);
    return`<div class="card"><div class="row" style="justify-content:space-between"><h2>Módulo ${m.n} · ${esc(m.t)}</h2><span class="xs mu">${dn}/${ls.length} leídas</span></div>
     <div class="row" style="margin:2px 0 6px">${lvBadge(ms.lv)}<span class="meter" style="flex:1;max-width:160px;margin:0"><i style="width:${Math.round(ms.ret*100)}%"></i></span>${ms.due?`<span class="xs mu">${ms.due} para repasar</span>`:""}</div>
     <p class="sm mu" style="margin:0 0 4px">${esc(m.c)}</p>
     ${ls.map(l=>{const a=acc[l.id];return`<button class="les" data-l="${l.id}"><span>${esc(l.t)}</span><span class="st${rd.has(l.id)?" done":""}">${rd.has(l.id)?"✓ leída":"sin leer"}${a?` · ${a.c}/${a.n}`:""}</span></button>`}).join("")}</div>`}).join("");
  v.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{lview=b.dataset.l;renderLesson(lview);window.scrollTo(0,0)});
  if($("go-rev"))$("go-rev").onclick=()=>{setPk("rev");$("f-mod").value="0";LS.set("pm","0");setTab("play");window.scrollTo(0,0)}}
function lessonItems(l){return sh([...l.qs.map(id=>fromBank(BANK[id])),...sh(l.gens).slice(0,3).map(g=>fromGen(g))])}
function renderLesson(id){const l=LES[id],v=$("v-learn"),m=MOD[l.mod],ix=IMC_LESSONS.indexOf(l),nx=IMC_LESSONS[ix+1];
  v.innerHTML=`<div class="row" style="margin-bottom:8px"><button class="btn" id="l-back">‹ Módulos</button></div>
   <article class="card lesson"><div class="eyebrow">Módulo ${m.n} · ${esc(m.t)}</div><h2>${esc(l.t)}</h2>${l.b}
   <div class="row" style="margin-top:12px"><button class="btn pri" id="l-go">Practicar esta lección (${l.qs.length+Math.min(3,l.gens.length)})</button>${nx?`<button class="btn" id="l-next">Siguiente lección ›</button>`:""}</div></article><div id="l-quiz"></div>`;
  $("l-back").onclick=()=>{lview=null;renderLearn()};if(nx)$("l-next").onclick=()=>{lview=nx.id;renderLesson(nx.id);window.scrollTo(0,0)};
  $("l-go").onclick=()=>{const items=lessonItems(l);let k=0,ok=0;const box=$("l-quiz");$("l-go").disabled=true;
    const step=()=>{if(k>=items.length){const first=!readSet().has(l.id);save({cid:"lesson:"+l.id,kind:"lesson",les:l.id,mod:l.mod,title:l.t,score:ok+"/"+items.length,xp:first?20:5});
        box.innerHTML=`<div class="card"><h3>Lección completa: ${ok}/${items.length}</h3><p class="sm mu">${ok===items.length?"Impecable.":ok>=items.length*.6?"Bien. Lo que erraste vuelve en «Repasar errores».":"Releé la lección y volvé a intentarlo: estas preguntas cambian números en cada intento."}</p><div class="row">${nx?`<button class="btn pri" id="q-next">Siguiente lección ›</button>`:""}<button class="btn" id="q-again">Repetir</button></div></div>`;
        if(nx)$("q-next").onclick=()=>{lview=nx.id;renderLesson(nx.id);window.scrollTo(0,0)};$("q-again").onclick=()=>renderLesson(l.id);renderStats();return}
      const it=items[k],c=document.createElement("div");c.className="card";box.appendChild(c);
      renderQ(c,it,{head:`<div class="xs mu">Pregunta ${k+1} de ${items.length}</div>`,numMode:false,done:(g,ans,conf)=>{if(g)ok++;recordQ(it,g,ans,conf,"lesson",{les:l.id});
        const nb=document.createElement("div");nb.className="row";nb.style.marginTop="10px";nb.innerHTML=`<button class="btn pri">${k+1<items.length?"Siguiente":"Terminar"}</button>`;c.appendChild(nb);
        nb.querySelector("button").onclick=()=>{nb.remove();k++;step();box.lastElementChild&&box.lastElementChild.scrollIntoView({block:"start",behavior:"smooth"})}}})};
    step();box.firstElementChild.scrollIntoView({block:"start",behavior:"smooth"})}}

/* ───────── Practicar ───────── */
let pk=LS.get("pk","mix"),recent=[],pcur=null;
function candidates(){const mod=+$("f-mod").value,last=lastByKey(),out=[];
  const okMod=m=>!mod||m===mod;
  const bank=IMC_BANK.filter(b=>okMod(b.mod)),gens=IMC_G.list().filter(g=>okMod(g.mod));
  if(pk==="teo")bank.forEach(b=>out.push({k:"b:"+b.id,t:b.t,mk:()=>fromBank(b)}));
  else if(pk==="hard")gens.filter(g=>IMC_G.hasHard(g.id)).forEach(g=>out.push({k:"g:"+g.id,t:g.topic,mk:()=>fromGen(g.id,null,{lv:2})}));
  else if(pk==="calc")gens.forEach(g=>out.push({k:"g:"+g.id,t:g.topic,mk:()=>fromGen(g.id)}));
  else if(pk==="exam"){bank.filter(b=>b.ex).forEach(b=>out.push({k:"b:"+b.id,t:b.t,mk:()=>fromBank(b)}));
    [...new Set(IMC_EXAM24.filter(e=>e.g).map(e=>e.g))].filter(g=>okMod(G[g].mod)).forEach(g=>out.push({k:"g:"+g,t:G[g].topic,mk:()=>fromGen(g)}))}
  else{bank.forEach(b=>out.push({k:"b:"+b.id,t:b.t,mk:()=>fromBank(b)}));gens.forEach(g=>out.push({k:"g:"+g.id,t:g.topic,w:2.2,mk:()=>fromGen(g.id)}))}
  if(pk==="err"||pk==="rev"){const all=[];bank.forEach(b=>all.push({k:"b:"+b.id,t:b.t,mk:()=>fromBank(b)}));gens.forEach(g=>all.push({k:"g:"+g.id,t:g.topic,mk:()=>fromGen(g.id)}));
    if(pk==="err")return all.filter(c=>last[c.k]&&!last[c.k].correct);
    const st=srsState(),now=Date.now();return all.filter(c=>st[c.k]&&now>=st[c.k].due)}
  return out}
function pickPractice(){const cs=candidates();if(!cs.length)return null;const acc=accBy(r=>r.topic),last=lastByKey(),st=srsState(),now=Date.now();
  let pool=cs.filter(c=>!recent.includes(c.k));if(!pool.length)pool=cs;
  /* En «Repaso de hoy» van primero las más atrasadas. En el resto, lo que toca repasar pesa más y lo bien aprendido que todavía no vence, mucho menos. */
  if(pk==="rev")return pool.slice().sort((a,b)=>{const f=c=>{const s=st[c.k];return s.box?(now-s.due)/(IV[s.box]*DAY):99};return f(b)-f(a)})[0];
  const w=pool.map(c=>{const a=acc[c.t]||{n:0,c:0},p=(a.c+1)/(a.n+2),s=st[c.k];let x=(c.w||1)*(.5+2*(1-p)+(last[c.k]?0:.8)+(last[c.k]&&!last[c.k].correct?1.5:0));
    if(s)x=now>=s.due?x+1.5:x*(s.box>=3?.15:s.box>=1?.4:1);return x});
  let r=Math.random()*w.reduce((s,x)=>s+x,0);for(let i=0;i<pool.length;i++){r-=w[i];if(r<=0)return pool[i]}return pool[pool.length-1]}
function nextDue(){const st=srsState(),now=Date.now(),mod=+$("f-mod").value,ds=ITEMS.filter(q=>(!mod||q.mod===mod)&&st[q.qk]&&st[q.qk].due>now).map(q=>st[q.qk].due);return ds.length?Math.min(...ds):null}
function showPractice(){const card=$("play-card"),c=pickPractice();
  if(!c){if(pk==="rev"){const nx=nextDue();card.innerHTML=`<p><b>Nada para repasar ahora${+$("f-mod").value?" en este módulo":""}.</b> ${nx?`Lo próximo vence el ${new Date(nx).toLocaleDateString("es-AR",{weekday:"long",day:"numeric",month:"numeric"})}.`:"Respondé preguntas en las lecciones o en «Mezcla» y van a volver acá cuando toque repasarlas."}</p><p class="sm mu">Repasar antes de tiempo no sube la pregunta de nivel: el espaciado es lo que fija la memoria.</p>`;return}
    card.innerHTML=pk==="err"?`<p><b>No tenés errores pendientes</b> en este filtro. Cada pregunta que erres vuelve acá hasta que la aciertes.</p>`:`<p>No hay preguntas con este filtro.</p>`;return}
  const it=c.mk();pcur=it;recent=[c.k,...recent.filter(x=>x!==c.k)].slice(0,12);
  renderQ(card,it,{numMode:$("f-num").checked,done:(ok,ans,conf)=>{const xp=recordQ(it,ok,ans,conf,"practice");
    const nb=document.createElement("div");nb.className="row";nb.style.marginTop="10px";nb.innerHTML=`<button class="btn pri" id="p-next">Siguiente ›</button><span class="sm mu">+${xp} XP</span>`;card.appendChild(nb);
    $("p-next").onclick=()=>{showPractice();card.scrollIntoView({block:"start",behavior:"smooth"})};$("p-next").focus({preventScroll:true})}})}
function initPractice(){const s=$("f-mod");s.innerHTML=`<option value="0">Todos los módulos</option>`+IMC_MODS.map(m=>`<option value="${m.n}">${m.n}. ${esc(m.t)}</option>`).join("");
  s.value=LS.get("pm","0");s.onchange=()=>{LS.set("pm",s.value);showPractice()};
  $("f-num").checked=LS.get("pn",false);$("f-num").onchange=()=>{LS.set("pn",$("f-num").checked);showPractice()};
  document.querySelectorAll("#v-play .chip[data-k]").forEach(b=>{b.setAttribute("aria-pressed",String(b.dataset.k===pk));b.onclick=()=>{setPk(b.dataset.k);showPractice()}})}
function setPk(k){pk=k;LS.set("pk",pk);recent=[];document.querySelectorAll("#v-play .chip[data-k]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.k===k)))}

/* ───────── Simulacro ───────── */
let EX=LS.get("exam",null),exTimer=0;
function buildExam(mode){let A;
  const hv=mode==="f24h",eo=e=>Object.assign({},e.o,{lv:hv?2:1});
  if(mode==="f24"||hv){const grp={};A=IMC_EXAM24.map((e,n)=>{let it;if(e.b)it=fromBank(BANK[e.b]);else if(e.i!=null){grp[e.g]=grp[e.g]||genGroup(e.g,eo(e));it=grp[e.g][e.i]}else it=fromGen(e.g,null,eo(e));return Object.assign(it,{n:n+1})})}
  else{const per={1:6,2:8,3:9,4:6,5:7,6:5},teo=[];IMC_MODS.forEach(m=>teo.push(...sh(IMC_BANK.filter(b=>b.mod===m.n)).slice(0,per[m.n]).map(b=>fromBank(b))));
    const calc=sh(IMC_G.list()).slice(0,50-teo.length).map(g=>fromGen(g.id));A=sh([...teo,...calc]).map((it,n)=>Object.assign(it,{n:n+1}))}
  return{mode,t0:Date.now(),stage:"A",cur:0,A,ansA:A.map(()=>null),B:[parteB1({lv:hv?2:1}),parteB2()],ansB:[[],[]]}}
const keep=()=>LS.set("exam",EX);
function renderExam(){const v=$("v-exam");clearInterval(exTimer);
  if(!EX){const hist=log.filter(r=>r.kind==="exam").sort((a,b)=>b.at-a.at);
    v.innerHTML=`<div class="card"><h2>Simulacro de final</h2><p class="sm">Formato del final de IMC: <b>Parte A</b>, 50 preguntas de opción múltiple de 1,40 puntos; <b>cada error resta 1,40</b> y en blanco vale 0 (70 puntos). <b>Parte B</b>, 2 ejercicios de 15 puntos (30). Aprobás con <b>50 o más</b> en total y <b>al menos 15 en la práctica</b>.</p>
     <p class="sm mu">En FOS y Valuación el final repitió las preguntas del modelo, pero con <b>más o menos detalles</b>. La <b>versión exigente</b> mantiene las 50 preguntas y agrega un detalle a cada cálculo: duration de Macaulay en vez de modificada, bonos amortizados, feriados en la liquidación, D/A en vez de D/E, comisiones, etc. Si te sale bien esta, la versión simplificada también; solo cuidá no meter un detalle que el enunciado no pide.</p>
     <p class="sm mu">Con 4 opciones, adivinar al azar resta en promedio 0,70 por pregunta. Respondé solo si podés descartar dos opciones y te inclinás por una.</p>
     <div class="opts"><button class="btn pri" id="e-f24">Final del 04/09/2024, mismas preguntas con números nuevos</button><button class="btn" id="e-f24h">Mismo final, versión exigente: cada cálculo con un detalle más</button><button class="btn" id="e-mix">Simulacro mezclado (todo el programa)</button></div></div>
     ${hist.length?`<div class="card"><h3>Simulacros anteriores</h3><table><tr><th>Fecha</th><th>Tipo</th><th>A</th><th>B</th><th>Total</th></tr>${hist.slice(0,10).map(h=>`<tr><td>${new Date(h.at).toLocaleDateString("es-AR")}</td><td>${h.mode==="f24"?"Final 04/09/24":h.mode==="f24h"?"Final 04/09/24 +":"Mezclado"}</td><td>${nf(h.a,1)}</td><td>${nf(h.b,1)}</td><td class="${h.pass?"pass":"fail"}">${nf(h.total,1)}</td></tr>`).join("")}</table></div>`:""}`;
    $("e-f24").onclick=()=>{EX=buildExam("f24");keep();renderExam()};$("e-f24h").onclick=()=>{EX=buildExam("f24h");keep();renderExam()};$("e-mix").onclick=()=>{EX=buildExam("mix");keep();renderExam()};return}
  if(EX.stage==="A")return renderA();if(EX.stage==="B")return renderB();return renderResult()}
function clock(el){const f=()=>{const s=Math.floor((Date.now()-EX.t0)/1000);el.textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};f();exTimer=setInterval(f,1000)}
function renderA(){const v=$("v-exam"),k=EX.cur,it=EX.A[k],a=EX.ansA[k],n=EX.ansA.filter(x=>x!=null).length;
  v.innerHTML=`<div class="card"><div class="row" style="justify-content:space-between"><b>Parte A · ${k+1} de 50</b><span class="sm mu">Respondidas ${n} · en blanco ${50-n} · <span id="clk"></span></span></div>
   <div style="margin-top:8px"><span class="tag">M${it.mod} · ${esc(it.topic)}</span>${EX.mode!=="mix"?`<span class="tag ex">P${it.n}</span>`:""}${it.hard?`<span class="tag hd">versión exigente</span>`:""}</div><p class="q">${it.q}</p>
   <div class="opts">${it.opts.map((t,i)=>`<button class="opt${a===i?" sel":""}" data-free="1" data-i="${i}" aria-pressed="${a===i}"><span class="L">${L[i]}</span><span>${t}</span></button>`).join("")}</div>
   <div class="row" style="margin-top:10px"><button class="btn" id="a-prev"${k?"":" disabled"}>‹ Anterior</button><button class="btn" id="a-blank"${a==null?" disabled":""}>Dejar en blanco</button><button class="btn pri" id="a-next">${k<49?"Siguiente ›":"Ir a la Parte B ›"}</button></div>
   <div class="grid" aria-label="Preguntas">${EX.A.map((_,i)=>`<button class="cell${EX.ansA[i]!=null?" ans":""}${i===k?" cur":""}" data-j="${i}" aria-label="Pregunta ${i+1}${EX.ansA[i]!=null?", respondida":""}">${i+1}</button>`).join("")}</div>
   <div class="row"><button class="btn" id="a-toB">Pasar a la Parte B</button><button class="btn" id="a-quit">Abandonar simulacro</button></div></div>`;
  clock($("clk"));
  v.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;EX.ansA[k]=EX.ansA[k]===i?null:i;keep();renderA()});
  const go=j=>{EX.cur=j;keep();renderA()};
  $("a-prev").onclick=()=>go(k-1);$("a-blank").onclick=()=>{EX.ansA[k]=null;keep();renderA()};
  $("a-next").onclick=()=>k<49?go(k+1):toB();$("a-toB").onclick=toB;
  v.querySelectorAll(".cell").forEach(b=>b.onclick=()=>go(+b.dataset.j));
  $("a-quit").onclick=()=>{if(confirm("¿Abandonar el simulacro? No se guarda el resultado.")){EX=null;LS.del("exam");renderExam()}}}
function toB(){EX.stage="B";keep();renderExam();window.scrollTo(0,0)}
function renderB(){const v=$("v-exam");
  v.innerHTML=`<div class="row" style="margin-bottom:8px"><button class="btn" id="b-back">‹ Volver a la Parte A</button><span class="sm mu">Tiempo: <span id="clk"></span></span></div>`+EX.B.map((ex,e)=>`<div class="card"><h3>${esc(ex.t)} <span class="mu sm">(15 puntos)</span></h3><div class="datos">${ex.intro}</div>
   ${ex.parts.map((p,j)=>{const a=EX.ansB[e][j];return`<div class="part"><p style="margin:0 0 8px">${p.q}</p>${p.type==="num"?`<div class="num"><input data-e="${e}" data-j="${j}" inputmode="decimal" autocomplete="off" aria-label="Respuesta ${esc(p.q.slice(0,2))}" value="${a!=null?esc(a):""}"><span class="mu">${esc(p.unit)}</span></div>`
     :`<div class="opts">${p.opts.map((t,i)=>`<button class="opt${a===i?" sel":""}" data-free="1" data-e="${e}" data-j="${j}" data-i="${i}" aria-pressed="${a===i}"><span class="L">${L[i]}</span><span>${t}</span></button>`).join("")}</div>`}</div>`}).join("")}</div>`).join("")+
   `<div class="card"><button class="btn pri" id="b-done">Entregar examen</button> <span class="sm mu">Corregís todo junto, como en el final.</span></div>`;
  clock($("clk"));
  v.querySelectorAll("input[data-e]").forEach(inp=>inp.oninput=()=>{EX.ansB[+inp.dataset.e][+inp.dataset.j]=inp.value;keep()});
  v.querySelectorAll(".opt[data-e]").forEach(b=>b.onclick=()=>{const e=+b.dataset.e,j=+b.dataset.j,i=+b.dataset.i;EX.ansB[e][j]=EX.ansB[e][j]===i?null:i;keep();
    v.querySelectorAll(`.opt[data-e="${e}"][data-j="${j}"]`).forEach(x=>{const s=+x.dataset.i===EX.ansB[e][j];x.classList.toggle("sel",s);x.setAttribute("aria-pressed",String(s))})});
  $("b-back").onclick=()=>{EX.stage="A";keep();renderExam()};
  $("b-done").onclick=()=>{const blanks=EX.ansA.filter(x=>x==null).length;if(!confirm(`¿Entregar? Parte A: ${50-blanks} respondidas, ${blanks} en blanco.`))return;grade();EX.stage="done";keep();renderExam();window.scrollTo(0,0)}}
function grade(){let c=0,w=0;EX.A.forEach((it,i)=>{const a=EX.ansA[i];if(a==null)return;if(a===it.key)c++;else w++});
  const bp=EX.B.map((ex,e)=>{const each=15/ex.parts.length;return ex.parts.map((p,j)=>{const a=EX.ansB[e][j];const ok=p.type==="num"?a!=null&&a!==""&&numOk(parseNum(a,p.v),p):a===p.key;return ok?each:0})});
  const A=+(PTS*(c-w)).toFixed(2),B1=+bp[0].reduce((s,x)=>s+x,0).toFixed(2),B2=+bp[1].reduce((s,x)=>s+x,0).toFixed(2),B=+(B1+B2).toFixed(2),T=+(A+B).toFixed(2),pass=T>=50&&B>=15;
  EX.res={c,w,bl:50-c-w,A,B1,B2,B,T,pass,bp,min:Math.round((Date.now()-EX.t0)/60000)};
  EX.A.forEach((it,i)=>{const a=EX.ansA[i];if(a==null)return;recordQ(it,a===it.key,it.opts[a],null,"exam",{xp:0})});
  EX.B.forEach((ex,e)=>ex.parts.forEach((p,j)=>{const a=EX.ansB[e][j];if(a==null||a==="")return;save({cid:"q:pb"+(e+1)+String.fromCharCode(97+j),kind:"q",qk:"pb"+(e+1)+String.fromCharCode(97+j),src:"exam",mod:3,topic:e?"Curva y forwards":"Medidas de riesgo",title:p.q.slice(0,140),correct:bp[e][j]>0,answer:p.type==="num"?String(a):p.opts[a],xp:0})}));
  save({cid:"exam:"+EX.mode,kind:"exam",mode:EX.mode,title:EX.mode==="f24"?"Simulacro final 04/09/2024":EX.mode==="f24h"?"Simulacro final 04/09/2024 (exigente)":"Simulacro mezclado",a:A,b:B,b1:B1,b2:B2,total:T,pass,right:c,wrong:w,blank:50-c-w,min:EX.res.min,xp:Math.max(10,Math.round(T/2))});
  toast(`Simulacro: ${nf(T,1)} puntos (+${Math.max(10,Math.round(T/2))} XP)`)}
function renderResult(){const v=$("v-exam"),r=EX.res;
  const why=r.pass?"Aprobado":r.B<15?"Desaprobado: menos de 15 en la práctica":"Desaprobado: menos de 50 en total";
  v.innerHTML=`<div class="card"><div class="eyebrow">${EX.mode==="f24"?"Final 04/09/2024 · números nuevos":EX.mode==="f24h"?"Final 04/09/2024 · versión exigente":"Simulacro mezclado"} · ${r.min} min</div><div class="score ${r.pass?"pass":"fail"}">${nf(r.T,1)} / 100</div><p><b>${why}</b></p>
   <table><tr><td>Parte A</td><td>${r.c} bien · ${r.w} mal · ${r.bl} en blanco</td><td><b>${nf(r.A,1)}</b> / 70</td></tr><tr><td>Parte B · Ejercicio 1</td><td></td><td><b>${nf(r.B1,1)}</b> / 15</td></tr><tr><td>Parte B · Ejercicio 2</td><td></td><td><b>${nf(r.B2,1)}</b> / 15</td></tr></table>
   ${r.w?`<p class="sm mu">Los ${r.w} errores te restaron ${nf(r.w*PTS,1)} puntos. ${r.w>r.c/3?"Son muchos: dejá en blanco lo que no puedas razonar.":""}</p>`:""}
   <div class="row"><button class="btn pri" id="r-new">Nuevo simulacro</button></div></div>
   <div class="card"><h3>Parte A: revisión</h3><div class="grid">${EX.A.map((it,i)=>{const a=EX.ansA[i];return`<button class="cell ${a==null?"blank":a===it.key?"good":"wrong"}" data-j="${i}" aria-label="Pregunta ${i+1}: ${a==null?"en blanco":a===it.key?"bien":"mal"}">${i+1}</button>`}).join("")}</div><div id="r-one"></div></div>
   <div class="card"><h3>Parte B: revisión</h3>${EX.B.map((ex,e)=>`<h3 style="margin-top:10px">${esc(ex.t)}</h3><div class="datos">${ex.intro}</div>${ex.parts.map((p,j)=>{const a=EX.ansB[e][j],ok=r.bp[e][j]>0;
     return`<div class="part"><p style="margin:0">${p.q}</p><p class="sm" style="margin:4px 0"><span class="${ok?"pass":"fail"}">${ok?"✓":"✗"}</span> Tu respuesta: ${a==null||a===""?"—":p.type==="num"?esc(a):esc(p.opts[a])} · Correcta: <b>${p.type==="num"?fmtNum(p):esc(p.opts[p.key])}</b></p><div class="fb ${ok?"ok":"no"}">${p.exp}</div></div>`}).join("")}`).join("")}</div>`;
  const one=j=>{const it=EX.A[j],a=EX.ansA[j];$("r-one").innerHTML=`<div class="part"><div class="xs mu">Pregunta ${j+1}</div><p class="q">${it.q}</p><div class="opts">${it.opts.map((t,i)=>`<div class="opt ${i===it.key?"good":i===a?"wrong":""}"><span class="L">${L[i]}</span><span>${t}</span></div>`).join("")}</div><div class="fb ${a===it.key?"ok":"no"}">${a==null?"En blanco. ":""}${it.exp}${it.cat?`<div class="nota"><b>Clave oficial:</b> «${it.cat}». ${it.nota}</div>`:it.nota?`<div class="nota">${it.nota}</div>`:""}</div></div>`};
  v.querySelectorAll("#v-exam .grid .cell").forEach(b=>b.onclick=()=>{one(+b.dataset.j);$("r-one").scrollIntoView({block:"nearest",behavior:"smooth"})});
  const first=EX.A.findIndex((it,i)=>EX.ansA[i]!==it.key);one(first<0?0:first);
  $("r-new").onclick=()=>{EX=null;LS.del("exam");renderExam()}}

/* ───────── Progreso ───────── */
function renderProg(){const v=$("v-prog"),as=answers(),ok=as.filter(r=>r.correct).length,rd=readSet(),byM=accBy(r=>r.mod),byT=accBy(r=>r.topic),byC=accBy(r=>r.conf),ex=log.filter(r=>r.kind==="exam").sort((a,b)=>a.at-b.at);
  const bar=(lab,a)=>`<div class="bar"><span>${lab}</span><span class="meter"><i style="width:${a&&a.n?a.c/a.n*100:0}%"></i></span><span>${a&&a.n?Math.round(a.c/a.n*100)+"%":"—"}</span></div>`;
  const weak=Object.entries(byT).filter(([,a])=>a.n>=3).sort((x,y)=>x[1].c/x[1].n-y[1].c/y[1].n).slice(0,6);
  const st=srsState(),now=Date.now(),wk=ITEMS.filter(q=>st[q.qk]&&st[q.qk].due>now&&st[q.qk].due<=now+7*DAY).length,nd=dueCount(st,now);
  const dom=IMC_MODS.map(m=>{const its=modItems(m.n),ms=mastery(its,st,now),tops=[...new Set(its.map(q=>q.t))];
    return`<details class="dom"><summary><span>${m.n}. ${esc(m.t)}</span>${lvBadge(ms.lv)}<span class="meter"><i style="width:${Math.round(ms.ret*100)}%"></i></span></summary>
     <p class="xs mu" style="margin:4px 0">Vistas ${ms.seen}/${ms.n} · retención ${Math.round(ms.ret*100)}% · ${ms.due} para repasar hoy</p>
     ${tops.map(t=>{const mt=mastery(its.filter(q=>q.t===t),st,now);return`<div class="bar tl"><span>${esc(t)} <span class="xs mu">(${mt.seen}/${mt.n})</span></span><span class="meter"><i style="width:${Math.round(mt.ret*100)}%"></i></span><span class="xs">${LVL[mt.lv]}</span></div>`}).join("")}</details>`}).join("");
  v.innerHTML=`<div class="card"><h2>Dominio</h2><p class="sm mu">El nivel sube cuando respondés bien <b>después de dejar pasar tiempo</b>, no por repetir el mismo día. «Sólido»: viste casi todo y lo recordás a los 3 días o más. «Dominado»: lo recordás a una o dos semanas. Si dejás de repasar, baja solo.</p>
   <p class="sm">Para repasar hoy: <b>${nd}</b> · próximos 7 días: <b>${wk}</b></p>${dom}</div>
   <div class="card"><h2>Resumen</h2><table><tr><td>Preguntas respondidas</td><td><b>${as.length}</b></td></tr><tr><td>Acierto general</td><td><b>${as.length?Math.round(ok/as.length*100)+"%":"—"}</b></td></tr><tr><td>Lecciones leídas</td><td><b>${rd.size}/${IMC_LESSONS.length}</b></td></tr><tr><td>Simulacros</td><td><b>${ex.length}</b>${ex.length?` · último ${nf(ex[ex.length-1].total,1)} · mejor ${nf(Math.max(...ex.map(e=>e.total)),1)}`:""}</td></tr></table></div>
   <div class="card"><h2>Acierto por módulo</h2>${IMC_MODS.map(m=>bar(`${m.n}. ${esc(m.t)} <span class="xs mu">(${(byM[m.n]||{n:0}).n})</span>`,byM[m.n])).join("")}</div>
   <div class="card"><h2>Temas más flojos</h2>${weak.length?weak.map(([t,a])=>bar(`${esc(t)} <span class="xs mu">(${a.n})</span>`,a)).join(""):`<p class="sm mu">Aparecen cuando respondas al menos 3 preguntas de un tema.</p>`}</div>
   <div class="card"><h2>Calibración</h2><p class="sm mu">Cuánto acertás según la confianza que marcaste antes de responder. En el final, una respuesta mal resta lo mismo que suma una bien: si «Adivino» acierta menos del 50%, en el examen dejalas en blanco.</p>
    ${bar("Seguro",byC.seguro)}${bar("Dudo",byC.dudo)}${bar("Adivino",byC.adivino)}</div>
   ${ex.length?`<div class="card"><h2>Simulacros</h2><table><tr><th>Fecha</th><th>Tipo</th><th>A</th><th>B</th><th>Total</th></tr>${ex.slice().reverse().map(h=>`<tr><td>${new Date(h.at).toLocaleDateString("es-AR")}</td><td>${h.mode==="f24"?"Final 04/09/24":h.mode==="f24h"?"Final 04/09/24 +":"Mezclado"}</td><td>${nf(h.a,1)}</td><td>${nf(h.b,1)}</td><td class="${h.pass?"pass":"fail"}">${nf(h.total,1)}</td></tr>`).join("")}</table></div>`:""}`}

/* ───────── pestañas y arranque ───────── */
const TABS=["learn","play","exam","prog"];let tab=LS.get("tab","learn");
function setTab(t){if(!TABS.includes(t))t="learn";tab=t;TABS.forEach(x=>{$("v-"+x).hidden=x!==t;$("t-"+x).setAttribute("aria-selected",String(x===t))});LS.set("tab",t);
  if(t==="learn")renderLearn();else if(t==="play")showPractice();else if(t==="exam")renderExam();else renderProg()}
TABS.forEach(t=>$("t-"+t).onclick=()=>setTab(t));
document.querySelector("nav.tabs").addEventListener("keydown",e=>{if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft")return;const i=TABS.indexOf(tab),j=(i+(e.key==="ArrowRight"?1:3))%4;setTab(TABS[j]);$("t-"+TABS[j]).focus()});
document.addEventListener("keydown",e=>{if(tab!=="play"||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;const i="1234".indexOf(e.key)>=0?"1234".indexOf(e.key):"abcd".indexOf(e.key.toLowerCase());
  if(i<0||e.metaKey||e.ctrlKey||e.altKey)return;const b=document.querySelectorAll("#play-card .opt")[i];if(b&&!b.disabled)b.click()});
initPractice();renderStats();setTab(tab);
(async()=>{const use=window.claude&&window.claude.use;const db=use?await window.claude.use("db").catch(()=>null):null;
  if(!db){setSync("En esta vista el progreso no se guarda: se pierde al cerrar la página.",true);return}
  col=db.collection("game");const timer=setTimeout(()=>setSync("Todavía no se pudo leer el progreso guardado.",true),10000);
  col.onSnapshot(snap=>{clearTimeout(timer);setSync("El progreso se guarda en tu cuenta.");
    const remote=((snap&&snap.docs)||[]).map(d=>typeof d.data==="function"?d.data():d).filter(r=>r&&r.cid&&typeof r.at==="number"),keys=new Set(remote.map(r=>r.cid+"|"+r.at));
    log=[...remote,...log.filter(r=>!keys.has(r.cid+"|"+r.at))];renderStats();if(tab==="prog")renderProg();if(tab==="learn"&&!lview)renderLearn();if(tab==="exam"&&!EX)renderExam()},
   ()=>{clearTimeout(timer);setSync("No se pudo conectar al guardado del progreso.",true)})})();
/* Pantalla táctil: el primer toque marca la opción y el segundo la confirma (no aplica al simulacro, donde la respuesta se puede cambiar). */
(function(){if(!(window.matchMedia&&matchMedia("(pointer:coarse)").matches))return;let armed=null;
 document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".opt");if(!b||b.disabled||b.hasAttribute("data-free")||b.tagName!=="BUTTON")return;
  if(armed===b){b.classList.remove("arm");armed=null;return}
  e.stopPropagation();e.preventDefault();if(armed)armed.classList.remove("arm");armed=b;b.classList.add("arm")},true)})();
return{get log(){return log},set log(x){log=x},save,setTab,srsState,effBox,mastery,modItems,modLevels,dueCount,ITEMS,IV,DAY,buildExam,parseNum,numOk,get EX(){return EX},set EX(x){EX=x}};
})();
