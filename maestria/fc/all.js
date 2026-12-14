/* Finanzas Corporativas · contenido propio: módulos, lecciones y banco de preguntas conceptuales.
   Redactado a partir de las clases teóricas (casos Berkshire/PCP, Winfield, MuMaté, Panera, Facebook, Vale, Nava Bharat, Pinewood, Dell, Apple),
   las prácticas y el repaso de final (sin copiar texto). nota: aclaración que se muestra después de responder. */
const FC_MODS=[
 {n:1,t:"Valor, flujos y matemática financiera",c:"Valuación intrínseca y relativa, perpetuidades, anualidades, FCFF y FCFE, flujos nominales y reales, Gordon y crecimiento fundamental."},
 {n:2,t:"Costo de capital y estructura de capital",c:"CAPM, Hamada, WACC, APV, Modigliani-Miller, apalancamiento, capacidad de deuda y financiar una compra con deuda o acciones."},
 {n:3,t:"Fusiones y adquisiciones",c:"Motivos y estructuras, proceso de venta, advisors y fees, due diligence, ajuste de precio, escrow, earn-outs y el caso Berkshire/PCP."},
 {n:4,t:"EBITDA y valuación relativa",c:"EBITDA, puente firm value–equity, comparables públicos y transacciones, múltiplos operativos y valor terminal."},
 {n:5,t:"Venture capital y private equity",c:"Rondas, pre y post-money, dilución, preferidas, anti-dilución, método VC, fondos, carry, LBOs y pactos de accionistas."},
 {n:6,t:"IPO",c:"Pros y contras de cotizar, proceso, prospecto, IPO discount, greenshoe, lock-up, subastas y tramos."},
 {n:7,t:"Deuda, project finance y reestructuración",c:"Bonos y préstamos, covenants y defaults, project finance, distress, liability management, canjes, holdouts, APE y quiebra."},
 {n:8,t:"Capital de trabajo y dividendos",c:"DSO, DIO, DPO, ciclo de caja, crecimiento y caja, modelo financiero, dividendos, recompras, splits y retorno al accionista."}];

const FC_LESSONS=[
/* ── Módulo 1 ── */
{id:"m1a",mod:1,t:"Qué es valuar: intrínseco vs. relativo",gens:[],qs:["f101","f102","f103","f104","f105","f106"],b:`
<p>Hay dos familias de métodos:</p>
<ul><li><b>Intrínseco (DCF)</b>: el valor es el valor presente de los flujos futuros descontados a una tasa que refleja su riesgo. Exige supuestos explícitos (crecimiento, márgenes, reinversión, tasa).</li>
<li><b>Relativo (múltiplos)</b>: el valor surge de cómo el mercado precia activos parecidos (comparables cotizantes o transacciones). Es rápido y tiene menos supuestos <i>explícitos</i>, pero hereda los errores del mercado y depende de que los comparables lo sean de verdad.</li></ul>
<p>Valuar tiene sentido si el mercado <b>a veces se equivoca pero corrige</b>: si nunca se equivoca no hay nada que ganar; si nunca corrige, no hay cómo cobrarlo. Por eso el que más gana con valuación intrínseca es el inversor de <b>horizonte largo</b>.</p>
<p>El enemigo número uno es el <b>sesgo</b>: leer opiniones ajenas, reunirse con el management o mirar el precio antes de valuar lo agrega. Valuar una empresa madura es más preciso, pero ahí la ventaja es de todos; la recompensa está en las difíciles (startups), justamente porque son más inciertas.</p>
<div class="f">Equity: flujos después de deuda y reinversión (FCFE) a k<sub>e</sub> &nbsp;·&nbsp; Firma: flujos antes de deuda (FCFF) a WACC</div>
<p class="key">Crecer solo agrega valor si la inversión que lo financia rinde más que su costo de capital (retorno excedente positivo). Crecer con retornos por debajo del costo destruye valor.</p>
<p>Métodos que se usan en la práctica: DCF (y su variante APV), múltiplos de comparables públicos, múltiplos de transacciones (incluyen prima de control), valor de liquidación (negocios con vida definida o en distress), TIR objetivo de fondos VC/PE, costo de reposición y precios objetivo de analistas (IPOs).</p>`},
{id:"m1b",mod:1,t:"Valor tiempo: perpetuidades y anualidades",gens:["perpG","annuity","coke"],qs:["f107","f108","f109","f110"],b:`
<div class="f">VF = VP(1 + r)<sup>n</sup> &nbsp;·&nbsp; VP = VF/(1 + r)<sup>n</sup></div>
<div class="f">Perpetuidad: VP = C₁/r &nbsp;·&nbsp; creciente: VP = C₁/(r − g) = C₀(1 + g)/(r − g)</div>
<div class="f">Anualidad vencida: VP = A·[1 − (1 + r)<sup>−n</sup>]/r &nbsp;·&nbsp; adelantada: × (1 + r)</div>
<p>Los errores clásicos son de <b>timing</b>: si el dato es el flujo del año 1, no se multiplica por (1 + g); si los pagos son al inicio de cada período, la anualidad es adelantada. Y las tasas tienen que estar en la misma unidad que los flujos: con cuotas mensuales se usa tasa mensual equivalente, (1 + r<sub>anual</sub>)<sup>1/12</sup> − 1 si la anual es efectiva.</p>
<p>Si ingresos y costos crecen a tasas distintas, se valúa cada perpetuidad por separado y se resta (y después se aplica el impuesto). Para comparar formas de pago (contado con descuento vs. cuotas), gana la de <b>menor valor presente</b> al costo de oportunidad.</p>
<p>Una perpetuidad creciente solo existe si g < r; y para una empresa, g de largo plazo no puede superar el crecimiento de la economía: si lo hiciera, terminaría siendo más grande que ella.</p>`},
{id:"m1c",mod:1,t:"Flujos: FCFF, FCFE, nominales y reales",gens:["fcff","fcfe","realNom"],qs:["f111","f112","f113","f114"],b:`
<div class="f">FCFF = EBIT(1 − t) + D&A − capex − ΔCT = EBITDA − impuesto sobre EBIT − capex − ΔCT</div>
<div class="f">FCFE = FCFF − intereses(1 − t) + nueva deuda − amortizaciones de deuda</div>
<p>El FCFF es la caja que genera el negocio para <b>todos</b> los financiadores; por eso el impuesto se calcula sobre el EBIT, sin el escudo de los intereses (el escudo entra en el WACC, con k<sub>d</sub>(1 − t)). El FCFE es lo que queda para el accionista después de pagar a los acreedores; se descuenta a k<sub>e</sub>.</p>
<p>Del P&amp;L al flujo: ventas − CMV − SG&amp;A = EBITDA; restar aumento de capital de trabajo, capex e impuestos (sin escudo) = FCFF; restar intereses, sumar el escudo y la variación de deuda = FCFE.</p>
<p><b>Nominal vs. real</b>: se puede trabajar en cualquiera de las dos, pero sin mezclar: flujos nominales con tasa nominal, reales con tasa real, (1 + i) = (1 + r)(1 + π). La trampa es la <b>amortización</b>: es fija en moneda nominal, así que su escudo fiscal pierde valor real con la inflación. Si se infla la amortización como si fuera un costo, se sobreestima el VAN.</p>`},
{id:"m1d",mod:1,t:"Dividendos y crecimiento",gens:["ddm","gEPS"],qs:["f115","f116","f117"],b:`
<div class="f">Gordon: P₀ = D₁/(k<sub>e</sub> − g) &nbsp;·&nbsp; D₁ = D₀(1 + g)</div>
<div class="f">g = ROE × b &nbsp;&nbsp; (b = tasa de retención = 1 − payout)</div>
<p>El crecimiento sostenible sale de reinvertir: lo que se retiene, invertido al ROE, hace crecer las ganancias. Con ROE 12,5% y payout 80%, g = 12,5% × 20% = 2,5%.</p>
<p>Si hay una etapa de alto crecimiento, se descuentan los dividendos uno por uno y se agrega un valor terminal con Gordon <b>al final</b> de esa etapa, descontado n años (no n + 1: el valor terminal en el año n ya incorpora D<sub>n+1</sub>).</p>
<p class="key">Un payout más alto no sube el valor por sí mismo: baja g. Solo crea valor retener si ROE > k<sub>e</sub>.</p>`},
/* ── Módulo 2 ── */
{id:"m2a",mod:2,t:"CAPM, beta y Hamada",gens:["capm","hamada"],qs:["f201","f202","f203","f204"],b:`
<div class="f">k<sub>e</sub> = r<sub>f</sub> + β<sub>L</sub>(r<sub>m</sub> − r<sub>f</sub>) [+ riesgo país] &nbsp;·&nbsp; β = cov(r<sub>i</sub>, r<sub>m</sub>)/var(r<sub>m</sub>)</div>
<div class="f">Hamada: β<sub>L</sub> = β<sub>U</sub>[1 + (1 − t)·D/E]</div>
<p>β = 1: la acción se mueve como el índice; β > 1, más riesgo sistemático; β < 1, menos. La beta apalancada mezcla riesgo de negocio y riesgo financiero: por eso para usar betas de comparables se las <b>desapalanca</b> con su propio D/E y se las <b>reapalanca</b> con la estructura objetivo de la empresa.</p>
<p>En el caso Berkshire/PCP la beta reportada de PCP (0,38) era mucho menor que la de sus comparables (≈1,8): con ella el WACC daba ≈5% y el DCF justificaba el precio pagado. Pero una beta tan baja para una metalúrgica no es creíble; la clase usa un promedio (≈1,1) y llega a un WACC ≈8%. Lección: antes de usar una beta, preguntarse si representa el riesgo del negocio.</p>
<p>A una empresa privada se le puede agregar una prima por iliquidez (en Winfield/MPIS, +3,5%).</p>`},
{id:"m2b",mod:2,t:"WACC, APV y Modigliani-Miller",gens:["wacc","taxShield","apv"],qs:["f205","f206","f207","f208"],b:`
<div class="f">WACC = k<sub>e</sub>·E/(D + E) + k<sub>d</sub>(1 − t)·D/(D + E) &nbsp;&nbsp; (valores de mercado)</div>
<p><b>MM sin impuestos</b>: el valor de la firma no depende de cómo se financia. <b>MM con impuestos</b>: la deuda agrega el valor del escudo fiscal; con deuda perpetua constante, VP(escudo) = t·D y V<sub>L</sub> = V<sub>U</sub> + tD.</p>
<p>El <b>APV</b> separa las dos cosas: valor del negocio sin deuda (FCFF descontados a k<sub>u</sub>, el costo del capital desapalancado) + valor presente de los escudos fiscales (descontados a k<sub>d</sub> si la deuda está fijada en montos). Conviene cuando la estructura de capital cambia mucho: LBOs, desapalancamientos, reestructuras. El WACC con pesos fijos supone una estructura estable.</p>
<p>Cuando se cambia la estructura de capital supuesta cambian a la vez k<sub>d</sub> (más deuda, más spread) y k<sub>e</sub> (más beta): no se puede mover uno solo.</p>`},
{id:"m2c",mod:2,t:"Estructura de capital óptima",gens:["roeLev","covMax"],qs:["f209","f210","f211","f212"],b:`
<p>El valor del negocio depende de las decisiones del lado izquierdo del balance (inversiones orgánicas, M&amp;A, capital de trabajo) <b>y</b> del lado derecho (emisiones, repagos, refinanciaciones, coberturas). La estructura óptima es la que maximiza el valor: mejora los flujos (numerador) y optimiza el costo de capital (denominador).</p>
<p>Más deuda trae escudos fiscales, pero también covenants (menos flexibilidad), suba de k<sub>d</sub> y de la beta, y riesgo de distress. Por eso el valor primero sube y después cae.</p>
<p><b>La deuda crea valor si</b> financia activos con ROA > k<sub>d</sub>, permite inversiones o compras que mejoran el flujo, o refinancia pasivos más caros o más cortos. <b>Destruye valor si</b> financia activos con ROA < k<sub>d</sub> o pérdidas, no calza con los flujos (deuda corta para activos largos, deuda en dólares para un negocio en pesos), el negocio es estacional o volátil, o ya tiene alto apalancamiento operativo (costos fijos).</p>
<div class="f">ROE = (EBIT − k<sub>d</sub>·D)(1 − t)/E</div>
<p>Una forma práctica de dimensionar la deuda: tests de cobertura (EBITDA/intereses, FCFF/intereses ≥ 2×) y Deuda/EBITDA, también en un escenario de estrés (en Winfield, con −20% de EBITDA la deuda soportable bajaba de ≈55% a ≈45%). Con más de ≈30% de endeudamiento una empresa puede dejar de ser grado de inversión.</p>`},
{id:"m2d",mod:2,t:"Financiar una compra: deuda o acciones",gens:["accretion"],qs:["f213","f214","f215","f216"],b:`
<p>El caso Winfield: una empresa familiar, estable, sin deuda, paga 60% de dividendos y cotiza a P/E bajo frente a competidores más grandes. Compra MPIS por $125M, que le agrega ≈50% de escala. ¿Deuda o acciones?</p>
<div class="f">Con deuda es accretive si NI<sub>target</sub>/precio > k<sub>d</sub>(1 − t) &nbsp;·&nbsp; con acciones, si P/E<sub>comprador</sub> > P/E pagado</div>
<p>Criterios para decidir (la clase los ordena): <b>flexibilidad</b> (¿queda caja y margen de covenants?), <b>riesgo</b> (índices crediticios, escenario de estrés), <b>ingreso</b> (EPS pro forma), <b>control</b> (pagar con acciones diluye a la familia), <b>timing</b> (emitir acciones cuando cotizan baratas es caro) y <b>otros</b> (tener a los vendedores como accionistas).</p>
<p>Conclusión del caso: comprar y financiar 100% con deuda (más EPS, sin dilución, cobertura holgada), revisar el payout para liberar caja y armar un plan de sinergias.</p>
<p class="key">EPS accretion no es creación de valor: una compra puede ser accretive y aun así pagar de más (Berkshire/PCP fue accretive porque la deuda le costaba ≈2,4% después de impuestos).</p>`},
/* ── Módulo 3 ── */
{id:"m3a",mod:3,t:"Motivos y estructuras de M&A",gens:[],qs:["f301","f302","f303","f304","f305"],b:`
<p><b>Para comprar</b>: integración vertical hacia atrás (asegurar insumos o tecnología) o hacia adelante (controlar la distribución), integración horizontal (market share, escala), compra defensiva, activos valiosos (marca, procesos), mejor management, una oportunidad de precio o financiación, o ganar tiempo frente al crecimiento orgánico. <b>Para vender</b>: exit decidido (monetizar), no deseado (no querer invertir para competir), forzado (regulación, expropiación), iliquidez, mercado comprador, falta de sucesión, conflictos entre socios.</p>
<p>Estructuras del lado comprador: compra de <b>activos</b> (deja afuera deudas y contingencias), de un <b>paquete</b> (hostil vía tender o negociada), <b>fusión</b>, <b>joint venture</b>, inversión minoritaria (con tag/drag/puts si es financiero; con call o ROFR si es estratégico) o acuerdos híbridos (licencias, suministro, offtake).</p>
<p>Del lado vendedor: <b>trade sale</b> de equity (vende todo, incluidas deudas ocultas) o de activos; <b>IPO</b> (vende una minoría, recauda sin perder control, fija un piso de valor); <b>spin-off</b> (las acciones de la subsidiaria se reparten a los accionistas de la matriz, con valuación «pure play») y <b>carve-out</b> (IPO de una parte de la subsidiaria).</p>
<p class="key">Para que el comprador cree valor, las mejoras que logra tienen que superar el costo de la transacción más la prima pagada, y no hay que pagar por encima del valor intrínseco.</p>`},
{id:"m3b",mod:3,t:"El proceso de venta y los advisors",gens:[],qs:["f306","f307","f308","f309"],b:`
<p>Etapas de un proceso sell-side: selección de advisors (pitch y mandato) → <b>infomemo</b> («vestir a la novia») → valuación → long list → teaser → <b>acuerdos de confidencialidad</b> → infomemo y process letter → data room y management presentations → <b>ofertas no vinculantes</b> → short list → due diligence → <b>ofertas vinculantes</b> → exclusividad → due diligence confirmatorio → negociación → <b>signing</b> → aprobaciones → <b>closing</b> y pago → toma de posesión.</p>
<p>Antes de vender hay que preparar la empresa en lo financiero (plan de negocios, salir de lo no core, sanear deuda, liberar garantías), contable (balances al día y sin salvedades, auditor de prestigio), impositivo (DDJJ al día, contingencias) y legal (libros, pacto de accionistas, permisos).</p>
<p><b>Fees</b>: retainer (fijo mensual, a veces acreditable contra el success fee), success fee (porcentaje del precio; creciente en el sell-side, decreciente en el buy-side), break-up fee y finder's fee. El vendedor no controla el timing si está en distress; el comprador no lo controla si hay subasta competida o el vendedor no tiene apuro.</p>
<p>Una oferta no vinculante fija precio o rango y sus condiciones (due diligence, financiamiento, ausencia de cambios materiales adversos). La vinculante es irrevocable, con plazo de vigencia y mecanismo de ajuste.</p>`},
{id:"m3c",mod:3,t:"Due diligence, ajuste de precio y contrato",gens:["adjPrice"],qs:["f310","f311","f312","f313","f314"],b:`
<p>Hallazgos típicos de due diligence: EBITDA inflado por <b>one-timers</b> o gastos activados, deudas exigibles clasificadas como capital de trabajo, cuentas a cobrar sobreestimadas, contingencias fiscales, laborales y ambientales.</p>
<p>El ajuste <b>pre-closing</b> tiene dos patas: ajustes al <b>EBITDA</b> (cada peso de EBITDA mal medido cuesta «múltiplo» pesos de precio) y ajustes <b>dólar por dólar</b> por variaciones de activos y pasivos (deuda nueva, capital de trabajo distinto del objetivo, cancelaciones). Post-closing: <b>escrow</b> (parte del precio depositada con cap, franquicias o baskets y plazo de supervivencia), <b>earn-outs</b> (precio atado a performance futura) y <b>representaciones y garantías</b> del vendedor.</p>
<p>El contrato de compraventa incluye representaciones del vendedor (no hay activos sobrevaluados ni pasivos ocultos), covenants pre-closing (no subir sueldos, no tomar deuda, no vender activos críticos) y post-closing (no competencia, confidencialidad), mecanismo de ajuste, break-up fee, condiciones precedentes (waivers de cláusulas de cambio de control, aprobaciones regulatorias, levantamiento de garantías) e indemnidades. A veces el comprador se reserva un <b>put</b> contra el vendedor.</p>
<p>Formas de pago: <b>efectivo</b> (el vendedor lo prefiere), <b>financiado</b> (el vendedor asume riesgo de crédito), <b>earn-out</b> (alinea si el vendedor sigue en el management), <b>en especie</b> o <b>en acciones</b> del comprador (difiere impuestos, el vendedor pasa a correr el riesgo del comprador).</p>`},
{id:"m3d",mod:3,t:"Evaluar un deal: Berkshire compra PCP",gens:["premium"],qs:["f315","f316","f317"],b:`
<p>Berkshire compra Precision Castparts en 2015 a $235 por acción: prima de 21%, ≈$37B de firm value, ≈13× EBITDA y ≈19× P/E.</p>
<ul><li><b>DCF</b> con WACC ≈8% y salida a 8× EBITDA: ≈$157 por acción. Solo se llega al precio pagado con WACC ≈5% (usando la beta de 0,38, poco creíble).</li>
<li><b>Comparables</b>: cotizan a ≈7× EBITDA y ≈14× P/E; PCP merece algo más por márgenes de 30% (contra ≈15%) y menos deuda, pero no tanto.</li>
<li><b>EPS</b>: la compra es accretive (≈3%) porque se financia con deuda barata frente al ROE de PCP; el purchase accounting (step-up de intangibles con su amortización) reduce ese efecto.</li></ul>
<p>El mercado castigó la acción: percibió sobrepago. Los criterios de Buffett (empresas grandes y simples, rentabilidad probada, poca deuda, management propio, precio pedido, nada de subastas ni hostiles, pago en efectivo) explican el «fit», no el precio.</p>
<p class="key">Para evaluar un deal: DCF, múltiplos públicos, múltiplos de transacciones, TIR vs. costo de capital, accretion/dilution, impacto crediticio y control. Ninguna métrica sola alcanza.</p>`},
/* ── Módulo 4 ── */
{id:"m4a",mod:4,t:"EBITDA",gens:["ebitda"],qs:["f401","f402","f403","f404"],b:`
<p>EBITDA = resultado antes de intereses, impuestos, depreciaciones y amortizaciones. Mide la generación de las actividades centrales, sin estructura de capital ni impuestos, y sin partidas que no son caja (amortizaciones).</p>
<div class="f">Top-down: ventas − costos − gastos de administración y comercialización + amortizaciones incluidas en ellos</div>
<div class="f">Bottom-up: resultado final + impuesto + gastos financieros + amortizaciones ± extraordinarios</div>
<p>No hay una norma contable que lo defina: cada empresa o contrato lo arma a su manera (EBITDA ajustado). Preguntas a hacerse: ¿incluye extraordinarios? ¿intereses ganados? ¿resultados de subsidiarias o dividendos de no controladas? ¿excluye todos los impuestos o solo ganancias? En un contrato de deuda o de compraventa esa definición vale plata.</p>
<p class="key">El EBITDA no es caja: ignora el capital de trabajo, el capex y los impuestos.</p>`},
{id:"m4b",mod:4,t:"Múltiplos: comparables y transacciones",gens:["evBridge","compsUnit","land"],qs:["f405","f406","f407","f408","f409"],b:`
<div class="f">Company value (EV) = equity (market cap) + deuda − caja − inversiones no operativas</div>
<p>Regla de consistencia: si el denominador corresponde a <b>todos</b> los financiadores (ventas, EBITDA, EBIT, unidades operativas), el numerador es EV; si corresponde al accionista (resultado neto, patrimonio), el numerador es el equity. TEV/EBITDA, TEV/ventas, TEV/suscriptor, $/hectárea, $/habitación, $/barril de reservas; P/E y P/BV para equity.</p>
<p>Pasos: (1) EV del comparable a partir de su market cap (todas las acciones; el float es irrelevante), sumando deuda y restando caja e inversiones que no generan el EBITDA; (2) múltiplo; (3) EV del target = múltiplo × su variable; (4) equity del target = EV − su deuda + su caja.</p>
<p><b>Comparables públicos</b> reflejan precios de minorías; <b>transacciones precedentes</b> incluyen prima de control, por eso dan múltiplos mayores. Limitaciones: calidad y representatividad de los comparables, diferencias de crecimiento, margen y riesgo.</p>`},
{id:"m4c",mod:4,t:"Modelo financiero y valor terminal",gens:["impliedG"],qs:["f410","f411","f412","f413"],b:`
<p>Un modelo financiero: supuestos (escenarios, macro, precios, volúmenes, costos, capital de trabajo, capex, financiamiento) → estados (P&amp;L, balance, flujo) → outputs (valuación, necesidad de fondos, KPIs, sensibilidades). Pasos de clase: históricos y ratios → P&amp;L hasta EBITDA → PP&amp;E y D&amp;A → capital de trabajo por días → deuda e intereses (sobre saldo inicial para evitar circularidad) → P&amp;L completo → balance → flujo (caja final cierra el balance) → <b>sanity checks</b> (activo = pasivo + PN, márgenes, Deuda/EBITDA, días de capital de trabajo, capex coherente con el crecimiento).</p>
<p>Buenas prácticas: código de colores (inputs, links, fórmulas, fuentes externas), mismas columnas por período en todas las hojas, supuestos en una sección propia, tres escenarios.</p>
<p><b>Horizonte</b>: hasta llegar a un estado estable (≈5 años en negocios maduros, 10+ en startups). <b>Valor terminal</b>: por perpetuidad (FCFF<sub>n+1</sub>/(WACC − g), chequeando el múltiplo implícito), por múltiplo de salida (chequeando el g implícito) o por liquidación si la vida es finita (concesiones).</p>
<div class="f">g implícito = (VT × WACC − FCFF<sub>n</sub>)/(VT + FCFF<sub>n</sub>)</div>
<p>En PCP, 8× EBITDA implicaba g ≈ 3,2%, y el valor terminal era ≈66% del valor: por eso pesa tanto el supuesto de salida.</p>`},
/* ── Módulo 5 ── */
{id:"m5a",mod:5,t:"Venture capital: rondas y dilución",gens:["prePost","dilRounds","vcMethod"],qs:["f501","f502","f503","f504","f505"],b:`
<p>Ciclo de una startup: pre-seed y seed (equipo e idea; FFF, ángeles, aceleradoras; SAFE o nota convertible), serie A (product-market fit; VCs; acciones preferidas), B/C (crecimiento), D/E y pre-IPO (escala; PE). El riesgo baja a medida que madura. El embudo es duro: en la estadística que muestra la clase, 3% de éxito, 30% de venta y 67% de fracaso.</p>
<div class="f">precio = pre-money/acciones previas &nbsp;·&nbsp; post-money = pre + inversión &nbsp;·&nbsp; stake = inversión/post</div>
<p>US$ 1M sobre US$ 5M pre-money: post 6M y el fondo tiene 16,7%, no 20%. Cada ronda le cuesta 15–25% del equity a los accionistas previos; la dilución es <b>multiplicativa</b> (20% en seis rondas deja a los fundadores con 26%). Stripe es el contraejemplo: diluyó < 5% por ronda después de la A y los fundadores retuvieron el control.</p>
<p>Si no se ejerce el derecho de suscripción, la dilución <i>porcentual</i> es la misma, pero el efecto en <i>valor</i> depende del precio de la nueva ronda: a precio mayor la tenencia vale más; en un <b>down round</b>, vale menos.</p>
<p><b>Método VC</b>: post-money hoy = valor de salida/(1 + TIR objetivo)<sup>n</sup>; stake requerido = inversión/post-money. El inversor necesita que la valuación crezca entre su post-money y el pre-money de la ronda siguiente.</p>
<div class="nota">En la práctica de VC, el ejemplo del inversor que no suscribe en una ronda a $0,50 dice que su tenencia baja a «100 × $1,50». La cuenta correcta es 100 × $0,50 = $50 (con $1,50 la tenencia subiría a $150, que es el otro ejemplo).</div>`},
{id:"m5b",mod:5,t:"Preferidas y anti-dilución",gens:["ratchetT","waAvg"],qs:["f506","f507","f508","f509","f510"],b:`
<p>Las <b>acciones preferidas</b> están entre la deuda y el equity: más senior que las ordinarias, menos que la deuda; prioridad en dividendos (a veces fijos y acumulativos) y en liquidación; pueden no votar (o votar «as converted»); suelen ser <b>convertibles</b> en ordinarias a un ratio pactado.</p>
<p>La cláusula <b>anti-dilución</b> protege al inversor en un down round ajustando su ratio de conversión:</p>
<ul><li><b>Full ratchet</b>: su precio de conversión baja al de la nueva ronda; queda indemne y los fundadores absorben toda la dilución económica. Es la más agresiva y puede espantar a nuevos inversores.</li>
<li><b>Weighted average</b>: el precio se ajusta a un promedio ponderado entre el precio original y el nuevo. <i>Narrow-based</i> pondera solo las acciones del inversor protegido y las nuevas; <i>broad-based</i> incluye todas las acciones (protege menos al VC).</li></ul>
<p>Ejemplo de clase (fundadores 7M; A: US$ 3M a $1; B: US$ 3M exigiendo 37,5%): sin protección los fundadores quedan con 43,75%; con weighted average broad, 39,4%; narrow, 34,4%; full ratchet, 25%.</p>
<p>Al negociar conviene definir qué cuenta como «acciones totales» (¿incluye el pool de stock options?) y prever renuncias a la preferencia para emisiones de opciones.</p>`},
{id:"m5c",mod:5,t:"Fondos de PE, LBOs y pactos",gens:["waterfall","lbo"],qs:["f511","f512","f513","f514","f515","f516"],b:`
<p>Un fondo es una sociedad donde los <b>LPs</b> (institucionales, family offices) ponen el capital y el <b>GP</b> lo gestiona. Dura 10–12 años; invierte en los primeros 5–6; tiene límites de concentración. El GP cobra <b>management fee</b> (1–2% anual) y <b>carried interest</b> (≈20% de la ganancia por encima del <b>hurdle</b> que se garantiza a los LPs, ej. 10%). VC exige TIR más altas que PE porque invierte en etapas más riesgosas.</p>
<p><b>LBO</b>: compra apalancada del control; la deuda la toma un vehículo (holding) con prenda sobre las acciones y se repaga con la caja del target (después de fusionarse). Targets ideales: subvaluados, con caja estable, poco capex, desapalancados, con activos monetizables y buen management. Cómo crea valor el fondo: comprar barato, <b>expandir el múltiplo</b>, apalancar y mejorar la operación. Por qué fallan: no conseguir financiamiento, no generar la caja, elegir mal el target, no poder salir a tiempo.</p>
<p><b>Pactos de accionistas</b>: tag along (sumarme a una venta), drag along (obligar a otro a vender conmigo), right of first refusal (igualar una oferta de un tercero), first offer (ofertar primero), registration rights (exigir que se registren mis acciones), put options, y salidas de punto muerto: <b>russian roulette</b> (uno ofrece comprar o vender al mismo precio y el otro elige) y <b>texas shootout</b> (sobres cerrados, gana el precio más alto).</p>
<div class="nota">El ejemplo simplificado de LBO de clase aplica el múltiplo de entrada y de salida al flujo y trata el resultado como el equity del fondo (100 → 500, TIR 50%), sin restar la deuda remanente a la salida. En un cálculo completo: equity de salida = EV de salida − deuda que queda.</div>`},
/* ── Módulo 6 ── */
{id:"m6a",mod:6,t:"Ir a bolsa: pros, contras y proceso",gens:[],qs:["f601","f602","f603","f604","f605"],b:`
<p><b>A favor</b>: fondeo de escala (y luego follow-ons y deuda en el mercado), valuación convalidada, acciones como moneda para M&amp;A, perfil de mercado, liquidez para fundadores y fondos, incentivos al management. <b>En contra</b>: dilución y pérdida de control, más governance y costos, presión por resultados trimestrales, información pública, escrutinio de analistas, riesgo de activistas.</p>
<p>Proceso: equipo (management, bancos, abogados, auditor) → <b>prospecto</b> (filing, revisiones del regulador, «red herring», versión final) → due diligence de bankers y research → <b>roadshow</b> y one-on-ones → <b>bookbuilding</b> → pricing y colocación → período de silencio del research (≈40 días) → estabilización.</p>
<p>Diferencias con un M&amp;A: en la IPO se vende una minoría, el proceso está regulado, el documento es público (prospecto) y <b>no incluye proyecciones</b> (las publican los analistas), y el precio lo fija la demanda. En un M&amp;A se puede vender el control, el infomemo es privado e incluye proyecciones, y el precio se negocia.</p>
<p>Informes de compañías públicas en EE.UU.: S-1 (prospecto), 10-K (anual auditado), 10-Q (trimestral), 8-K (hecho relevante), 13-D (quien pasa el 5%), proxy statements, formularios 3/4/5 (tenencias) y 144 (ventas de insiders).</p>`},
{id:"m6b",mod:6,t:"Pricing de una IPO",gens:["ipoDisc","greenshoe","dutch"],qs:["f606","f607","f608","f609","f610","f611"],b:`
<p>Oferta <b>primaria</b>: acciones nuevas, entra plata a la empresa (y diluye). <b>Secundaria</b>: los accionistas venden las suyas, la empresa no recibe nada. Puede ser combinada.</p>
<p><b>IPO discount</b>: se coloca por debajo del valor intrínseco para remunerar la incertidumbre y la iliquidez inicial y asegurar un buen after-market. Es mayor cuanto menos líquido y más incierto el papel. Es una transferencia de valor de los accionistas viejos a los nuevos.</p>
<p><b>Greenshoe</b> (over-allotment): el colocador vende ≈15% más de lo emitido y queda corto. Si el precio baja, recompra en el mercado (sostiene el precio y cierra el corto con ganancia); si sube, ejerce la opción y la emisora entrega las acciones al precio de la IPO. En Facebook (US$ 38), el precio cayó y los colocadores compraron en el mercado en vez de ejercer.</p>
<p><b>Lock-up</b>: prohíbe vender a insiders durante un período (evita sobreoferta; el precio suele resentirse cerca del vencimiento). Antes de la IPO los accionistas relevantes suelen <b>renunciar al derecho de preferencia</b> para dejar entrar a los nuevos.</p>
<p><b>Adjudicación</b>: con precio único (subasta holandesa modificada) se ordenan las ofertas y todos pagan el precio de corte; con precio individual cada uno paga lo que ofreció. <b>Tramo competitivo</b>: se oferta cantidad y precio, forma el corte, se puede quedar afuera. <b>No competitivo</b>: solo cantidad, toma el precio de corte y se asegura la adjudicación.</p>
<div class="nota">La clase llama «subasta holandesa pura» a la que adjudica a cada inversor su propio precio (y aclara que a veces se la llama «americana»). En la jerga de IPOs en EE.UU., «Dutch auction» suele referirse justamente a la de precio único (la que la clase llama «modificada»). Para el examen usá las definiciones de clase, pero sabé que la terminología no es uniforme.</div>`},
/* ── Módulo 7 ── */
{id:"m7a",mod:7,t:"Bonos, préstamos y covenants",gens:["dscr"],qs:["f701","f702","f703","f704","f705"],b:`
<p><b>Bonos</b>: se negocian en el mercado, inversores atomizados, tasa generalmente fija, un trustee representa a los tenedores, más regulación (oferta pública), calificación de riesgo. <b>Préstamos sindicados</b>: producto bancario, tasa generalmente variable, un agente administrativo centraliza, se decide en comités de crédito. Variantes: convertibles (opción del tenedor; tasa menor), callable (el emisor puede rescatar, con prima), PIK (intereses capitalizados), high yield, 144A (colocación privada a inversores calificados) y Reg S (solo no estadounidenses). En Argentina: ONs, ONs PyME (con garantía de SGR), cheques y pagarés.</p>
<p><b>Covenants</b>: límites que imponen los acreedores. Afirmativos (enviar balances, mantener seguros), negativos (no fusionarse, no dar garantías, no operar con afiliadas fuera de mercado) y <b>financieros</b>: cobertura de intereses (EBITDA/intereses), cobertura del servicio de deuda (DSCR = flujo/servicio), apalancamiento (Deuda/EBITDA, deuda/capitalización). La definición de «deuda» y de «EBITDA» del contrato es clave.</p>
<p><b>Eventos de default</b>: falta de pago, incumplimiento de covenants, falsedad en representaciones, <b>cross default</b> (default en otra deuda por encima de un umbral), concurso o quiebra. Puede haber período de cura; después, aceleración.</p>
<p>Condiciones precedentes del desembolso: documentación, sindicación completa, comisiones pagas y ausencia de <b>MAC</b> (cambio material adverso).</p>`},
{id:"m7b",mod:7,t:"Project finance",gens:[],qs:["f706","f707","f708","f709"],b:`
<p>Financia un proyecto de activos fijos (infraestructura, energía, minería) a través de un <b>SPV</b>: una sociedad aparte cuyos activos y flujos son la garantía. Los sponsors aportan el equity y buscan el ROE de lo que queda después de servir la deuda; la deuda es alta y <b>sin recurso</b> (o con recurso limitado) contra los sponsors.</p>
<p>Ventajas para los sponsors: limitan su responsabilidad al capital aportado, no afectan su rating ni sus covenants, y pueden apalancar más que en su propio balance.</p>
<p>Riesgos y mitigantes: construcción (contrato llave en mano, garantía de sobrecostos del sponsor), abastecimiento (contratos <b>take or pay</b>), demanda y precio (contratos <b>off-take</b> de largo plazo), financieros (calzar plazos y flujos), cambiario (calzar monedas), regulatorios, políticos y fuerza mayor (seguros específicos).</p>
<p>El covenant central es el <b>DSCR</b> (flujo disponible/servicio de deuda); suele exigirse ≥ 1,2–1,5× y cuentas de reserva.</p>`},
{id:"m7c",mod:7,t:"Distress y liability management",gens:["canje","recupero"],qs:["f710","f711","f712","f713","f714","f715"],b:`
<p>Causas típicas del distress: deuda para activos con ROA < k<sub>d</sub> o para pérdidas, inversiones que no generan lo esperado, descalce de plazos o monedas, flujos estacionales, alto apalancamiento operativo, negocios cíclicos.</p>
<p>Primero, <b>soluciones operativas</b> (bajar costos, salir de lo no rentable, cobrar antes, liquidar inventario, diferir pagos, tax planning), cada una con su costo. Después, <b>capitalizar</b> (nuevas acciones, capitalizar deuda, suspender dividendos). Recién entonces reestructurar pasivos: modificar términos (plazo, tasa, PIK, waivers) o reemplazarlos (<b>exchange offer</b>, o tender seguido de nueva emisión).</p>
<p>Diseño de un canje: un <b>menú</b> de opciones porque cada acreedor tiene otro precio de reserva (el fondo que compró bajo la par quiere efectivo; el banco quiere maximizar recupero; el minorista no puede mostrar quita nominal). Cláusulas: cap por tramo, <b>participación mínima</b>, derechos de retiro (enmendar una oferta los gatilla) y alocación (pro-rata, primero en llegar, <b>early participation premium</b>).</p>
<div class="f">Recupero = VP de lo recibido (a la curva de cada plazo)/VN de la deuda original</div>
<p>Hay tres palancas de quita: capital (visible), tasa y plazo (invisibles en el nominal). Un bono par a 12 años con cupón 4% descontado al 19% vale ≈308 por cada 1.000: quita económica ≈69% con quita nominal cero.</p>
<p><b>Holdouts</b>: el que no entra cobra el 100% si la reestructuración funciona (free riding); el problema crece con el éxito. Herramientas: participación mínima, <b>CACs</b> (una mayoría calificada modifica la serie), <b>exit consents</b> (los que entran votan quitarle protecciones al bono viejo) y la vía judicial (APE).</p>`},
{id:"m7d",mod:7,t:"APE, concurso y quiebra",gens:["prelacion"],qs:["f716","f717","f718","f719"],b:`
<p>El <b>Acuerdo Preventivo Extrajudicial</b> se negocia en privado con los acreedores y se homologa judicialmente si alcanza las mayorías legales: entonces arrastra a los quirografarios disidentes (<b>cramdown</b>): su crédito se nova y pierden la acción individual. Un holdout solo puede oponerse por motivos tasados (omisión o exageración fraudulenta del activo o pasivo, falta de mayorías), no por estar en desacuerdo con la quita.</p>
<p>Los acreedores con <b>privilegio especial</b> (hipoteca, prenda) <b>no</b> quedan arrastrados salvo que firmen; conservan sus derechos y pueden ejecutar la garantía. Por eso un APE exige un doble carril: acuerdo con quirografarios y refinanciación con privilegiados (que los quirografarios ponen como condición).</p>
<p><b>Concurso preventivo</b> (equivalente al Chapter 11): refinanciación integral bajo control judicial, con verificación de créditos (evita pasivos ficticios para manipular mayorías). <b>Quiebra</b> (Chapter 7): liquidación de activos para pagar según prelación: privilegios especiales sobre ciertos bienes (gastos de conservación, laborales de 6 meses, impuestos sobre el bien, hipotecas y prendas), gastos del concurso, privilegios generales y, al final, <b>quirografarios</b>. El accionista cobra solo el remanente.</p>
<p>El análisis del caso Pinewood: valor por DCF vs. valor de liquidación, ¿la propuesta resuelve el stress de forma duradera?, ¿hay incentivos para que los acreedores acepten?, ¿queda valor para el accionista?</p>`},
/* ── Módulo 8 ── */
{id:"m8a",mod:8,t:"Capital de trabajo",gens:["ccc","wkGrowth"],qs:["f801","f802","f803","f804","f805"],b:`
<p>El capital de trabajo son los activos operativos (cuentas a cobrar, inventarios, otros créditos) menos los pasivos operativos (cuentas a pagar, anticipos de clientes, deudas fiscales y sociales), desde que empieza la producción hasta que se cobra. Activos fijos y deuda financiera no lo integran.</p>
<div class="f">DSO = CxC/ventas × 365 &nbsp;·&nbsp; DIO = inventario/CMV × 365 &nbsp;·&nbsp; DPO = CxP/(CMV + SG&amp;A) × 365</div>
<div class="f">Ciclo de conversión de caja = DSO + DIO − DPO</div>
<p>Con días estables, el capital de trabajo crece al ritmo de las ventas y <b>consume caja</b>. En el ejemplo de clase (crecer 15% anual), empeorar 3 días por año cada ratio bajaba la valuación de $9,9M a $9,1M; mejorarlos la subía a $10,8M.</p>
<p><b>Dell</b>: el modelo directo «build to order» bajó el inventario de 71 a 33 días (libera ≈$660M con CMV de $6,3B) y reduce obsolescencia en una industria con precios que caen. El ciclo pasó de 80 días a 4: crecer sin consumir caja. <b>Apple</b> tiene ciclo negativo: cobra antes de pagar.</p>
<p>Trade-offs: estirar pagos puede encarecer compras o tensar proveedores; dar más plazo a clientes puede vender más pero requiere recargar intereses. Saltos fuera del curso ordinario pueden ser deuda encubierta y en un M&amp;A generan ajuste de precio. El IVA va al balance, no al resultado.</p>`},
{id:"m8b",mod:8,t:"Devolver caja: dividendos y recompras",gens:["repoEPS","split","tsr","fcfeDiv"],qs:["f806","f807","f808","f809","f810","f811"],b:`
<p><b>Cuándo devolver</b>: hay caja excedente y faltan proyectos con VAN positivo, compras o deuda cara para rescatar; para evitar que el management la malgaste (agencia); para atraer inversores que buscan dividendos o igualar a los comparables; para dar señales. <b>Cuándo no</b>: startups o flujos inestables, covenants o regulaciones que lo prohíben, distress, proyectos con VAN positivo pendientes.</p>
<p><b>Dividendo</b>: predecible, señal de confianza, pero crea expectativa de permanencia (recortarlo castiga el precio). <b>Recompra</b>: más flexible (ideal con flujos inestables o extraordinarios), señal de que la acción está barata, sube el EPS al reducir acciones, y diluye a quienes venden. Financieramente, ambos bajan activo y equity por el mismo monto.</p>
<p>Formas de recompra: tender offer (precio fijo o subasta), en el mercado, negociada en privado. <b>Splits y dividendos en acciones</b>: cambian la cantidad de acciones y ajustan el precio; no mueven caja, activo, equity ni porcentajes.</p>
<div class="f">Payout = dividendos/resultado &nbsp;·&nbsp; dividend yield = D/P &nbsp;·&nbsp; TSR = (P₁ − P₀ + D)/P₀</div>
<p><b>Dell</b>: con la caja liberada recompró acciones (US$ 495M) y rescató bonos al 11%; comparando por EPS, reinvertir en capex rendía más que recomprar, y recomprar más que rescatar deuda. <b>Apple</b> (2012): $121B de caja, 69% offshore; repatriarla costaba ≈35% de impuesto, por eso el programa se financió con el flujo local.</p>`}];

const FC_BANK=[
/* ── Módulo 1 ── */
{id:"f101",mod:1,t:"Valuación",q:"Cuando valuás un activo esperando ganar con eso, estás suponiendo implícitamente que el mercado:",o:["Siempre tiene razón","Siempre está equivocado","Se equivoca a veces pero termina corrigiendo","Se equivoca a veces y nunca corrige"],k:2,e:"Necesitás que el mercado se equivoque para que tu valuación tenga una oportunidad, y que corrija para poder cobrarla."},
{id:"f102",mod:1,t:"Valuación",q:"Para minimizar el sesgo en una valuación conviene:",o:["Leer primero qué opinan otros analistas","Reunirse con el management antes de modelar","Mirar el precio de mercado para anclar el rango","Ninguna de esas acciones: todas agregan sesgo"],k:3,e:"Opiniones ajenas, el relato del management y el precio de mercado contaminan los supuestos. La recomendación es formar la propia visión primero."},
{id:"f103",mod:1,t:"Valuación",q:"Una empresa madura y estable y una startup muy incierta. ¿Qué afirmación es correcta?",o:["La madura se valúa con más precisión, pero la recompensa de valuar bien es mayor en la startup","La startup se valúa con más precisión y además rinde más valuarla","La madura se valúa con más precisión y también rinde más valuarla","Las dos se valúan con igual precisión porque el DCF es el mismo"],k:0,e:"Con historia estable todos llegan a valores parecidos: no hay ventaja. En la startup la incertidumbre es alta, pero justamente ahí está el premio para quien la valúa mejor."},
{id:"f104",mod:1,t:"Valuación",q:"¿Qué inversor obtiene más beneficio de la valuación intrínseca?",o:["Horizonte corto y cree que el mercado siempre se equivoca","Horizonte largo y cree que el mercado se equivoca pero corrige con el tiempo","Horizonte corto y cree que el mercado corrige rápido","Cualquiera que crea que el mercado siempre tiene razón"],k:1,e:"Hace falta que el mercado corrija (si no, no se cobra) y tiempo para que lo haga."},
{id:"f105",mod:1,t:"Valuación",q:"Para valuar el equity descontando flujos, ¿qué combinación es válida?",o:["Flujos después de reinversión y de pagos de deuda, a k<sub>e</sub>","Flujos después de reinversión y de pagos de deuda, al WACC","Flujos después de reinversión y antes de deuda, a k<sub>e</sub>","Flujos antes de reinversión y de deuda, a k<sub>e</sub>"].map(x=>x.replace(/<sub>e<\/sub>/g,"e")),k:0,e:"FCFE (después de servir la deuda) se descuenta al costo del equity. Los flujos antes de deuda (FCFF) se descuentan al WACC y dan el valor de la firma."},
{id:"f106",mod:1,t:"Valuación",q:"Crecer más, ¿siempre agrega valor?",o:["Sí: más crecimiento siempre es mejor","Solo si el crecimiento viene con retornos sobre el capital mayores que su costo","Solo si el crecimiento es orgánico y no por adquisiciones","No: el crecimiento nunca tiene valor en un DCF"],k:1,e:"Crecer exige reinvertir hoy (menos flujo cercano) a cambio de más flujo futuro. El intercambio solo conviene si la inversión rinde más que el costo de capital (retorno excedente positivo).",nota:"Es la pregunta 8 del repaso de final: «crecimiento más alto agrega valor solo si viene acompañado de rendimientos excedentes positivos»."},
{id:"f107",mod:1,t:"Perpetuidades",q:"El flujo que se cobra por primera vez dentro de un año es C₁ y crece g. La fórmula correcta del valor actual es:",o:["C₁/(r − g)","C₁(1 + g)/(r − g)","C₁/(r + g)","C₁/r − g"],k:0,e:"Gordon descuenta el primer flujo futuro. Multiplicar por (1 + g) corresponde a cuando el dato es el flujo de hoy (C₀)."},
{id:"f108",mod:1,t:"Anualidades",q:"Un proveedor ofrece tres cuotas anuales iguales pagaderas al inicio de cada año. Para su valor presente se usa:",o:["Anualidad vencida multiplicada por (1 + r)","Anualidad vencida dividida por (1 + r)","Perpetuidad con crecimiento","La suma simple de las cuotas"],k:0,e:"Si los pagos son al inicio, cada uno se descuenta un período menos: anualidad adelantada = vencida × (1 + r)."},
{id:"f109",mod:1,t:"Anualidades",q:"Con cuotas mensuales y una tasa efectiva anual del 18%, la tasa mensual que corresponde es:",o:["(1,18)^(1/12) − 1 ≈ 1,39%","18%/12 = 1,5%","18% × 12","(1,18)^12 − 1"],k:0,e:"Si la anual es efectiva, la mensual equivalente es la raíz duodécima. Dividir por 12 corresponde a una tasa nominal anual."},
{id:"f110",mod:1,t:"Perpetuidades",q:"Para una perpetuidad creciente de los flujos de una empresa, la tasa g de largo plazo:",o:["Puede ser cualquiera mientras sea menor que el WACC","No debería superar el crecimiento de largo plazo de la economía","Debe ser igual a la inflación más el ROE","Debe ser igual al crecimiento de los primeros años proyectados"],k:1,e:"Matemáticamente basta g < r, pero una empresa que crezca para siempre más que la economía terminaría siendo más grande que ella."},
{id:"f111",mod:1,t:"FCFF",q:"¿Por qué al calcular el FCFF el impuesto se aplica sobre el EBIT y no sobre el resultado antes de impuestos?",o:["Porque el escudo fiscal de los intereses ya está en el WACC con kd(1 − t)","Porque los intereses no son deducibles","Porque el FCFF se descuenta a ke","Porque así da un flujo más alto"],k:0,e:"El FCFF es el flujo para todos los financiadores, como si no hubiera deuda. El beneficio impositivo de la deuda se reconoce en la tasa (kd neto de impuestos); contarlo también en el flujo sería duplicarlo."},
{id:"f112",mod:1,t:"FCFE",q:"Para pasar del FCFF al FCFE:",o:["Se restan los intereses netos del escudo y se suma la variación neta de deuda","Se suman los intereses y se resta la deuda nueva","Se restan capex y capital de trabajo","Se descuenta al WACC"],k:0,e:"FCFE = FCFF − intereses × (1 − t) + nueva deuda − amortizaciones."},
{id:"f113",mod:1,t:"Nominal y real",q:"En un proyecto con inflación, ¿qué partida NO debe inflarse al pasar de flujos reales a nominales?",o:["La amortización contable de los activos","Los ingresos por ventas","Los gastos de efectivo","El capital de trabajo"],k:0,e:"La amortización se calcula sobre el costo histórico: es fija en moneda nominal. Por eso la inflación erosiona el valor real de su escudo fiscal."},
{id:"f114",mod:1,t:"Nominal y real",q:"Con inflación de 10% y tasa nominal de 15,5%, la tasa real es:",o:["5,0%","5,5%","4,5%","25,5%"],k:0,e:"(1 + 15,5%)/(1 + 10%) − 1 = 5,0%. Restar directamente (5,5%) es solo una aproximación."},
{id:"f115",mod:1,t:"Crecimiento",q:"Un banco gana 100, paga 80 de dividendos y su patrimonio contable es 800. Con ROE y payout constantes, ¿cuánto crece su EPS?",o:["2,5%","12,5%","10%","8%"],k:0,e:"ROE = 12,5%; retención = 20%. g = 12,5% × 20% = 2,5%.",nota:"Es el ejercicio 3 del repaso de final (Banco DBK)."},
{id:"f116",mod:1,t:"Modelo de dividendos",q:"En un modelo de dos etapas, el valor terminal calculado con Gordon al final del año n:",o:["Se descuenta n años porque ya está expresado al momento n","Se descuenta n + 1 años porque usa D<sub>n+1</sub>","No se descuenta","Se descuenta al crecimiento g"].map(x=>x.replace(/<sub>n\+1<\/sub>/,"(n+1)")),k:0,e:"D(n+1)/(k − g) da el valor en el momento n. Descontarlo n + 1 años es un error clásico."},
{id:"f117",mod:1,t:"Crecimiento",q:"Una empresa con ROE menor que su costo del equity sube su tasa de retención. ¿Qué pasa con el valor de la acción?",o:["Baja: crece más, pero reinvirtiendo a un retorno menor que el exigido","Sube, porque g aumenta","No cambia: la política de dividendos es irrelevante siempre","Sube, porque baja el payout"],k:0,e:"Retener solo crea valor si ROE > ke. Con ROE < ke, cada peso retenido vale menos de un peso."},
/* ── Módulo 2 ── */
{id:"f201",mod:2,t:"CAPM",q:"Una acción con beta 1,4 respecto de su índice:",o:["Tiene más riesgo sistemático que el mercado: tiende a amplificar sus movimientos","Tiene menos riesgo total que el mercado","Tiene la misma volatilidad que el índice","No está correlacionada con el mercado"],k:0,e:"β > 1 implica que la acción reacciona más que el índice: mayor riesgo sistemático y, en CAPM, mayor retorno exigido."},
{id:"f202",mod:2,t:"Beta y apalancamiento",q:"¿Para qué sirve la ecuación de Hamada?",o:["Para desapalancar betas de comparables y reapalancarlas con la estructura de la empresa","Para calcular el costo de la deuda","Para estimar la prima de mercado","Para convertir tasas nominales en reales"],k:0,e:"β<sub>L</sub> = β<sub>U</sub>[1 + (1 − t)D/E]: separa el riesgo del negocio del riesgo financiero, que depende de cuánta deuda tiene cada empresa."},
{id:"f203",mod:2,t:"Beta",q:"En el caso Berkshire/PCP, PCP reportaba beta 0,38 y sus comparables ≈1,8. ¿Qué es lo más razonable?",o:["Desconfiar de la beta de 0,38 y usar una más representativa (ej. promedio con comparables)","Usar 0,38 porque es la beta de la empresa","Usar 1,8 sin ajuste por apalancamiento","Usar beta 1 por convención"],k:0,e:"Una beta tan baja para una industria cíclica no parece representar su riesgo. Con ella el WACC daba ≈5% y justificaba el precio pagado; con una beta ajustada (≈1,1) el WACC sube a ≈8% y el DCF queda muy por debajo."},
{id:"f204",mod:2,t:"CAPM",q:"Valuando una empresa privada chica con betas de comparables públicos, suele agregarse:",o:["Una prima adicional por iliquidez o tamaño","Un descuento en la tasa por menor regulación","Nada: la beta ya captura todo","Una prima por tener menos deuda"],k:0,e:"En el caso Winfield/MPIS se suma 3,5% por ser una compañía privada: sus acciones no se pueden vender en un mercado líquido."},
{id:"f205",mod:2,t:"WACC",q:"En el WACC, los pesos de deuda y equity deben medirse:",o:["Según valores de mercado (o de la estructura objetivo)","Según valores contables del último balance","Por la proporción de intereses sobre dividendos","Siempre 50/50"],k:0,e:"El WACC es el costo de oportunidad de financiar hoy los activos: se pondera por valores de mercado o por la estructura que se mantendrá en el tiempo."},
{id:"f206",mod:2,t:"Modigliani-Miller",q:"Según MM con impuestos y sin costos de quiebra, una empresa que reemplaza equity por deuda perpetua D:",o:["Aumenta su valor en t × deuda","No cambia su valor","Aumenta su valor en el monto total de la deuda","Pierde valor por el mayor riesgo"],k:0,e:"El valor presente de los escudos de una deuda perpetua es t·kd·D/kd = t·D. Sin impuestos (MM original) el valor no dependería de la financiación."},
{id:"f207",mod:2,t:"APV",q:"¿Cuándo conviene el APV en lugar de un WACC constante?",o:["Cuando la estructura de capital cambia mucho en el tiempo (LBO, desapalancamiento)","Cuando no hay impuestos","Cuando la empresa no tiene deuda","Cuando los flujos son perpetuos y constantes"],k:0,e:"APV = valor sin deuda + VP de los escudos. No necesita suponer una relación D/V fija, cosa que sí hace el WACC."},
{id:"f208",mod:2,t:"WACC",q:"Si en un modelo se aumenta la deuda supuesta, ¿qué hay que revisar además de los pesos?",o:["El kd (más spread) y la beta apalancada (más ke)","Solo el peso de la deuda","La tasa libre de riesgo","Nada más"],k:0,e:"Más deuda sube el riesgo del accionista (Hamada) y el del acreedor (spread). Mover solo los pesos sobreestima el beneficio del endeudamiento."},
{id:"f209",mod:2,t:"Estructura de capital",q:"El fondeo con deuda crea valor cuando:",o:["Financia activos con ROA mayor que kd","Financia pérdidas operativas","Financia activos de largo plazo con deuda de corto","Se toma en dólares para un negocio en pesos"],k:0,e:"Si el activo rinde más que lo que cuesta la deuda, el diferencial queda para el accionista. Las otras tres son motivos clásicos de distress."},
{id:"f210",mod:2,t:"Estructura de capital",q:"¿Por qué el valor de la firma no crece indefinidamente con más deuda?",o:["Porque más deuda trae covenants, mayor kd, mayor beta y riesgo de distress que terminan pesando más que los escudos","Porque los intereses no son deducibles","Porque el WACC baja siempre con más deuda","Porque la deuda no tiene costo"],k:0,e:"Hay un punto en que los costos de la deuda superan el beneficio impositivo: esa es la estructura óptima."},
{id:"f211",mod:2,t:"Apalancamiento",q:"Un negocio con altos costos fijos (alto apalancamiento operativo):",o:["Soporta menos deuda, porque su resultado ya es muy sensible a las ventas","Soporta más deuda porque sus costos son previsibles","Es indiferente al nivel de deuda","Debe financiarse solo con deuda de corto plazo"],k:0,e:"El apalancamiento operativo y el financiero se multiplican: una caída de ventas se amplifica dos veces."},
{id:"f212",mod:2,t:"Capacidad de endeudamiento",q:"Para dimensionar cuánta deuda puede tomar una empresa conviene:",o:["Usar tests de cobertura y Deuda/EBITDA, también en un escenario de estrés","Tomar la máxima que ofrezcan los bancos","Igualar la deuda al patrimonio contable","Mirar solo el rating actual"],k:0,e:"En Winfield: con cobertura FCFF/intereses > 2× la deuda podía ser ≈55%; en un estrés de −20% de EBITDA, ≈45%."},
{id:"f213",mod:2,t:"Accretion/dilution",q:"Una compra pagada con acciones es accretive si:",o:["El P/E del comprador es mayor que el P/E que paga por el target","El P/E del comprador es menor que el pagado","El target tiene más deuda","El precio de la acción del comprador baja"],k:0,e:"Emitir acciones caras (P/E alto) para comprar ganancias baratas (P/E bajo) sube el EPS. En PCP pasaba al revés: P/E de Berkshire < P/E pagado, por eso convenía pagar con deuda."},
{id:"f214",mod:2,t:"Accretion/dilution",q:"Una compra con deuda es accretive si:",o:["El resultado del target sobre el precio pagado supera kd(1 − t)","El target tiene P/E mayor que el comprador","La deuda es a tasa variable","El comprador no paga dividendos"],k:0,e:"Se compara el earnings yield pagado con el costo neto de la deuda."},
{id:"f215",mod:2,t:"Financiar una compra",q:"En el caso Winfield, ¿qué argumento pesa a favor de financiar con deuda y no con acciones?",o:["Pagar con acciones diluye el control de la familia y emitir con la acción barata es caro","La deuda no tiene ningún riesgo","Las acciones dan más EPS","Los bancos no prestan a empresas familiares"],k:0,e:"Con deuda: más EPS, sin dilución, cobertura holgada. Con acciones: dilución de la familia, mal timing y tener a los vendedores como accionistas."},
{id:"f216",mod:2,t:"Accretion/dilution",q:"Que una compra sea EPS accretive implica que:",o:["El EPS pro forma sube; no garantiza que el precio pagado esté por debajo del valor","Crea valor para el comprador necesariamente","El precio pagado es menor que el DCF","El ROE del target es mayor que su costo de capital"],k:0,e:"Berkshire/PCP fue accretive porque la deuda era barata, aunque el precio superaba el DCF y los múltiplos de comparables."},
/* ── Módulo 3 ── */
{id:"f301",mod:3,t:"Motivos de M&A",q:"Comprar a un proveedor para asegurar insumos o tecnología es una integración:",o:["Vertical hacia atrás","Vertical hacia adelante","Horizontal","De conglomerado"],k:0,e:"Hacia atrás = aguas arriba en la cadena (proveedores). Hacia adelante = distribución y clientes. Horizontal = competidores."},
{id:"f302",mod:3,t:"Estructuras de M&A",q:"¿Qué ventaja tiene para el comprador adquirir activos en vez de acciones?",o:["No hereda deudas registradas ni contingencias ocultas","Paga siempre menos impuestos","Obtiene automáticamente los contratos de la sociedad","Es un trámite más corto con más aprobaciones"],k:0,e:"En la compra de equity el comprador asume todo, incluidas deudas «ocultas». En la de activos elige qué lleva."},
{id:"f303",mod:3,t:"Estructuras de M&A",q:"En un spin-off:",o:["Las acciones de la subsidiaria se distribuyen pro-rata a los accionistas de la matriz","La subsidiaria vende 20% de su equity en una IPO","La matriz vende la subsidiaria a un fondo","Dos empresas se fusionan en una nueva"],k:0,e:"El carve-out es la IPO de una parte de la subsidiaria; el spin-off reparte sus acciones entre los accionistas de la matriz."},
{id:"f304",mod:3,t:"Motivos de M&A",q:"Para que una compra cree valor para el comprador:",o:["Las mejoras y sinergias deben superar el costo de la transacción más la prima pagada","Basta con que tenga sentido estratégico","Basta con que sea EPS accretive","El target tiene que ser más grande que el comprador"],k:0,e:"Muchos deals tienen sentido estratégico y aun así destruyen valor porque se paga de más."},
{id:"f305",mod:3,t:"Estructuras de M&A",q:"Un inversor financiero que compra una minoría suele negociar:",o:["Derechos de governance y salida: tag along, drag along, puts, registration rights","Una call option para tomar el control y derechos de preferencia (ROFR)","Un contrato de suministro de insumos","Un management fee por operar la empresa"],k:0,e:"El estratégico busca un camino al control (call, ROFR); el financiero, poder salir (tag, drag, puts, IPO)."},
{id:"f306",mod:3,t:"Proceso de venta",q:"¿Qué documento se le envía a los candidatos después de firmar el acuerdo de confidencialidad?",o:["El infomemo con la process letter","El contrato de compraventa","El prospecto aprobado por la CNV","La oferta vinculante"],k:0,e:"El teaser es anónimo y va antes del NDA; después llegan el infomemo y las reglas del proceso."},
{id:"f307",mod:3,t:"Proceso de venta",q:"Una oferta no vinculante típicamente:",o:["Fija un precio o rango indicativo sujeto a due diligence, financiamiento y ausencia de cambios materiales","Es irrevocable y con plazo de vigencia","Incluye el precio final con ajustes ya calculados","Obliga al vendedor a venderle"],k:0,e:"La vinculante es la irrevocable, con plazo, mecanismo de ajuste y condiciones acotadas."},
{id:"f308",mod:3,t:"Advisors",q:"En un mandato sell-side, el success fee suele ser:",o:["Un porcentaje creciente con el precio, para alinear al advisor con vender caro","Un porcentaje decreciente con el precio","Un monto fijo independiente del precio","Pagado por el comprador"],k:0,e:"Creciente en el sell-side (premia vender caro), decreciente en el buy-side (premia comprar barato)."},
{id:"f309",mod:3,t:"Proceso de venta",q:"¿En cuál de estas situaciones el vendedor NO controla el timing?",o:["Distress operativo o financiero","Subasta con muchos compradores","Vendedor solvente sin apuro","Negocio sin regulación especial"],k:0,e:"Con EBITDA negativo, default o conflictos societarios, el tiempo juega en contra del vendedor."},
{id:"f310",mod:3,t:"Ajuste de precio",q:"Si se paga 8× EBITDA y el due diligence descubre 2 de gastos activados para inflar resultado, el precio debería bajar:",o:["16","2","8","Nada, porque es una partida contable"],k:0,e:"El precio se fija sobre el EBITDA: cada peso ficticio de EBITDA cuesta el múltiplo. Los ajustes de balance (deuda, capital de trabajo) en cambio son dólar por dólar."},
{id:"f311",mod:3,t:"Ajuste de precio",q:"Una cuenta escrow en un M&A sirve para:",o:["Retener parte del precio para cubrir contingencias o pasivos ocultos que aparezcan después del cierre","Pagar el success fee del advisor","Garantizar el financiamiento del comprador","Depositar el break-up fee"],k:0,e:"Se pacta monto máximo (cap), franquicias (baskets), plazo de supervivencia, moneda e institución depositaria."},
{id:"f312",mod:3,t:"Contrato",q:"Un earn-out es:",o:["Una parte del precio que se paga si el negocio alcanza ciertas metas después del cierre","Un descuento por pago al contado","La comisión del abogado","El precio de ejercicio de un put"],k:0,e:"Permite cerrar diferencias de valuación y alinea al vendedor si sigue en el management. Exige definir bien métricas y contabilidad."},
{id:"f313",mod:3,t:"Contrato",q:"¿Qué es una condición precedente típica del cierre?",o:["Obtener waivers de las cláusulas de cambio de control en préstamos y contratos","Que el comprador pague el break-up fee","Que el vendedor firme el non-compete","Que se publique el infomemo"],k:0,e:"Sin esos waivers el cambio de accionista podría acelerar deudas o rescindir contratos clave. También: aprobaciones regulatorias, levantar garantías, habilitaciones."},
{id:"f314",mod:3,t:"Formas de pago",q:"Desde el punto de vista del vendedor, cobrar en acciones del comprador:",o:["Puede diferir impuestos pero lo expone al riesgo del negocio del comprador","Es siempre preferible al efectivo","Elimina todo riesgo","Obliga a pagar intereses al comprador"],k:0,e:"«Cash is king»: los vendedores prefieren efectivo salvo motivos fiscales. En acciones pasan a ser socios del comprador, con su riesgo."},
{id:"f315",mod:3,t:"Caso Berkshire/PCP",q:"¿Por qué la compra de PCP resultaba EPS accretive para Berkshire?",o:["Porque el costo de la deuda después de impuestos (≈2,4%) era muy inferior al ROE de PCP","Porque se pagó un múltiplo bajo","Porque se financió con acciones de Berkshire","Porque no hubo purchase accounting"],k:0,e:"La deuda barata explica el accretion, aun con un precio por encima del DCF y de los múltiplos de comparables."},
{id:"f316",mod:3,t:"Purchase accounting",q:"El step-up de intangibles al registrar una compra a valor razonable:",o:["Genera más amortización y reduce el resultado contable post-compra","Aumenta el EBITDA del comprador","Reduce el goodwill a cero","No afecta ningún resultado"],k:0,e:"Los intangibles de vida definida revaluados se amortizan: menos resultado neto (aunque no cambia la caja ni el EBITDA)."},
{id:"f317",mod:3,t:"Caso Berkshire/PCP",q:"¿Cuál de estos NO es un criterio de Buffett para comprar empresas?",o:["Participar en subastas competitivas para conseguir el mejor activo","Rentabilidad probada y consistente","Management propio establecido","Precio pedido explícito antes de negociar"],k:0,e:"Berkshire no participa en subastas ni en compras hostiles, prefiere pagar en efectivo y negocios simples con poca deuda."},
/* ── Módulo 4 ── */
{id:"f401",mod:4,t:"EBITDA",q:"Resultado final 3.900; impuesto 2.100; gastos financieros 18.000; amortizaciones 10.700. EBITDA:",o:["34.700","24.000","6.000","16.700"],k:0,e:"Bottom-up: 3.900 + 2.100 + 18.000 + 10.700 = 34.700. Top-down da lo mismo: ventas − costos − gastos + amortizaciones."},
{id:"f402",mod:4,t:"EBITDA",q:"¿Qué afirmación sobre el EBITDA es correcta?",o:["No hay una norma contable que lo defina de forma estricta","Es igual al flujo de caja operativo","Incluye la variación del capital de trabajo","Se calcula después de impuestos"],k:0,e:"Cada empresa o contrato lo define a su modo (EBITDA ajustado). No es caja: ignora capital de trabajo, capex e impuestos."},
{id:"f403",mod:4,t:"EBITDA",q:"¿Por qué el EBITDA prescinde de los intereses?",o:["Para medir la operación independientemente de cómo se financia la empresa","Porque los intereses no son gasto","Porque así lo exige la ley","Para incluir el escudo fiscal"],k:0,e:"Al ser antes de intereses e impuestos, permite comparar empresas con distinta estructura de capital."},
{id:"f404",mod:4,t:"EBITDA",q:"En un contrato de deuda, la definición de EBITDA importa porque:",o:["De ella dependen los covenants financieros (cobertura, Deuda/EBITDA)","Determina la tasa libre de riesgo","Fija el precio de las acciones","Es la base del impuesto a las ganancias"],k:0,e:"Incluir o no extraordinarios, intereses ganados o dividendos de no controladas puede cambiar si una empresa cumple o incumple."},
{id:"f405",mod:4,t:"Múltiplos",q:"¿Qué numerador corresponde al múltiplo con denominador EBITDA?",o:["Company value (EV)","Market cap","Patrimonio contable","Precio por acción"],k:0,e:"El EBITDA es para todos los financiadores, así que va contra el EV. Contra resultado neto o patrimonio se usa el equity."},
{id:"f406",mod:4,t:"Múltiplos",q:"Al pasar del market cap de un comparable a su EV, una participación minoritaria en otra empresa cotizante:",o:["Se resta, porque no genera el EBITDA del comparable","Se suma, porque es un activo","Se ignora","Se multiplica por el float"],k:0,e:"EV = market cap + deuda − caja − inversiones no operativas. Si no se resta, el múltiplo queda inflado."},
{id:"f407",mod:4,t:"Múltiplos",q:"El float (porcentaje que cotiza libremente) de un comparable:",o:["No cambia su market cap: se usan todas las acciones","Reduce el market cap proporcionalmente","Se usa para calcular la deuda","Define el múltiplo EV/EBITDA"],k:0,e:"El precio de mercado vale para todas las acciones; el float afecta la liquidez, no el valor total."},
{id:"f408",mod:4,t:"Transacciones comparables",q:"¿Por qué los múltiplos de transacciones precedentes suelen ser mayores que los de comparables cotizantes?",o:["Porque incluyen una prima de control","Porque usan EBITDA proyectado","Porque son empresas más chicas","Porque excluyen la deuda"],k:0,e:"El precio de bolsa es el de una minoría; en una compra del control se paga además por decidir."},
{id:"f409",mod:4,t:"Múltiplos",q:"¿Cuándo es más adecuada la valuación relativa?",o:["Cuando el activo es similar a muchos otros que se negocian en mercados regulares","Cuando el activo es único y sin comparables","Cuando hay comparables pero ninguno tiene precio","Nunca: es siempre inferior al DCF"],k:0,e:"Hacen falta comparables con precio. Su ventaja: rapidez y menos supuestos explícitos; su costo: menor precisión."},
{id:"f410",mod:4,t:"Valor terminal",q:"Si el valor terminal se calcula por múltiplo de salida, una buena práctica es:",o:["Calcular el crecimiento a perpetuidad implícito y ver si es razonable","Usar el múltiplo de la transacción actual","Suponer que el múltiplo no afecta el valor","Descontarlo un año más"],k:0,e:"Y al revés: si se usa Gordon, calcular el múltiplo implícito y compararlo con comparables."},
{id:"f411",mod:4,t:"Modelo financiero",q:"En un modelo, proyectar intereses sobre el saldo promedio de deuda:",o:["Puede crear una referencia circular que obliga a habilitar el cálculo iterativo","Es obligatorio","Elimina el problema del capital de trabajo","Hace innecesario el flujo de caja"],k:0,e:"Intereses → resultado → caja → deuda → intereses. Por eso se suele usar el saldo inicial."},
{id:"f412",mod:4,t:"Modelo financiero",q:"¿Cuál NO es un sanity check típico de un modelo financiero?",o:["Que el resultado neto sea igual al EBITDA","Que activo = pasivo + patrimonio","Que márgenes y días de capital de trabajo sean razonables","Que el capex acompañe al crecimiento de ventas"],k:0,e:"El resultado neto nunca es igual al EBITDA salvo casos triviales. Los otros tres son chequeos de la clase."},
{id:"f413",mod:4,t:"Modelo financiero",q:"¿Hasta cuándo conviene extender el horizonte de proyección?",o:["Hasta que el negocio alcance un estado estable de crecimiento y márgenes","Siempre exactamente 5 años","Hasta que la deuda se cancele","Lo más corto posible para reducir errores"],k:0,e:"≈5 años para negocios maduros; 10 o más para startups. El valor terminal solo tiene sentido en estado estable."},
/* ── Módulo 5 ── */
{id:"f501",mod:5,t:"Pre y post-money",q:"Un VC invierte 1M con pre-money de 5M. ¿Cuánto se diluyen los fundadores?",o:["16,7%","20%","25%","5%"],k:0,e:"Post = 6M; stake = 1/6 = 16,7%. El 20% sale de dividir por el pre-money, que es el error típico."},
{id:"f502",mod:5,t:"Dilución",q:"Si en una ronda la empresa emite a un precio menor que el que pagaste y no suscribís:",o:["Tu porcentaje baja igual que en cualquier dilución, y además tu tenencia vale menos","Tu porcentaje no cambia","Tu tenencia vale más porque hay más acciones","Tu porcentaje sube"],k:0,e:"La dilución porcentual depende de cuántas acciones se emiten; el efecto en valor, del precio. En un down round perdés en las dos dimensiones."},
{id:"f503",mod:5,t:"Venture capital",q:"¿Qué distingue principalmente a VC de PE?",o:["VC invierte en etapas tempranas con más riesgo y exige TIR más altas","VC compra siempre el control","PE invierte solo en startups","VC usa más deuda"],k:0,e:"PE financia empresas en crecimiento o maduras (a menudo con control y deuda: LBO); VC, startups por etapas."},
{id:"f504",mod:5,t:"Venture capital",q:"Desde el punto de vista del inversor de una ronda, ¿qué necesita que pase?",o:["Que la valuación suba entre su post-money y el pre-money de la ronda siguiente","Que no haya más rondas","Que la empresa pague dividendos","Que los fundadores vendan"],k:0,e:"Si la próxima ronda es a menor valuación (down round), el inversor pierde valor salvo que tenga anti-dilución."},
{id:"f505",mod:5,t:"Venture capital",q:"Al elegir un VC, ¿cuál de estas preguntas apunta a que sea «smart money»?",o:["¿Puede presentarme clientes, socios y futuros inversores, y ya enfrentó los desafíos que vienen?","¿Cuánto cobra de management fee?","¿Su fondo es más grande que el de la competencia?","¿Acepta no tener asiento en el directorio?"],k:0,e:"El aporte más allá del dinero: red, experiencia, reclutamiento, ejecución de transacciones. También importa si redoblará la apuesta y si comparte la visión."},
{id:"f506",mod:5,t:"Acciones preferidas",q:"Las acciones preferidas de un VC típicamente:",o:["Son más senior que las ordinarias pero más junior que la deuda, y convertibles","Son más senior que la deuda garantizada","Tienen voto plural obligatorio","No pueden convertirse en ordinarias"],k:0,e:"Prioridad en dividendos y liquidación, a veces dividendo fijo acumulativo, convertibles a un ratio pactado."},
{id:"f507",mod:5,t:"Anti-dilución",q:"En un down round con cláusula full ratchet:",o:["El precio de conversión del inversor baja al de la nueva ronda y los fundadores absorben toda la dilución económica","El inversor y los fundadores se reparten la dilución por mitades","El nuevo inversor paga el precio original","Los fundadores reciben acciones compensatorias"],k:0,e:"Es la protección más agresiva: deja indemne al VC y puede desalentar a nuevos inversores."},
{id:"f508",mod:5,t:"Anti-dilución",q:"Entre weighted average narrow-based y broad-based, ¿cuál protege más al VC?",o:["Narrow-based","Broad-based","Protegen igual","Ninguna protege"],k:0,e:"Broad incluye todas las acciones en el promedio, así que el precio ajustado baja menos: protege menos al VC y diluye menos a los fundadores."},
{id:"f509",mod:5,t:"Anti-dilución",q:"Al negociar una cláusula anti-dilución, a los fundadores les conviene:",o:["Que «acciones totales» incluya el pool de stock options y que se excluyan las emisiones por opciones","Aceptar full ratchet para cerrar rápido","Que el promedio sea narrow-based","Que no se defina qué son acciones totales"],k:0,e:"Una definición amplia de acciones totales suaviza el ajuste, y excluir las emisiones de opciones evita gatillos innecesarios."},
{id:"f510",mod:5,t:"Método VC",q:"Con el método VC, si el inversor sube su TIR exigida y todo lo demás queda igual:",o:["Pide un porcentaje mayor del equity (post-money más bajo)","Pide un porcentaje menor","El porcentaje no cambia","La valuación de salida baja"],k:0,e:"Post-money = salida/(1 + TIR)ⁿ: una TIR mayor baja el post-money y sube I/post."},
{id:"f511",mod:5,t:"Fondos de PE",q:"El carried interest del GP es:",o:["Un porcentaje (≈20%) de la ganancia por encima del hurdle de los LPs","El 2% anual sobre el capital comprometido","El capital que aporta el GP","La comisión del colocador"],k:0,e:"El 1–2% anual es el management fee. El carry solo se cobra si el fondo supera el retorno mínimo garantizado."},
{id:"f512",mod:5,t:"LBO",q:"¿Cuál es un target típico de un LBO?",o:["Empresa con caja estable, poco capex y poca deuda","Startup sin ventas","Empresa con flujos muy volátiles y mucho capex","Empresa ya muy endeudada"],k:0,e:"El LBO se paga con la caja del target: necesita flujos predecibles y capacidad de endeudamiento."},
{id:"f513",mod:5,t:"LBO",q:"¿Cuál NO es una palanca de creación de valor de un fondo en un LBO?",o:["Pagar un precio de compra lo más alto posible","Expandir el múltiplo de salida","Mejorar la operación y el flujo","Apalancar la compra y repagar deuda"],k:0,e:"El fondo busca comprar barato. Las otras tres son las palancas clásicas."},
{id:"f514",mod:5,t:"Pactos de accionistas",q:"El derecho de tag along permite:",o:["Sumarme a una venta que hace otro accionista, en las mismas condiciones","Obligar a otro accionista a vender conmigo","Comprar primero las acciones de un socio que vende","Registrar mis acciones en la CNV"],k:0,e:"Drag along es el inverso (obligar a otro); first refusal es la preferencia para comprar."},
{id:"f515",mod:5,t:"Pactos de accionistas",q:"En una russian roulette entre dos socios:",o:["Uno propone un precio y el otro elige comprar o vender a ese precio","Ambos presentan sobres cerrados y gana el precio más alto","Un tercero fija el precio","El socio mayoritario compra siempre"],k:0,e:"Incentiva a proponer un precio justo. El sobre cerrado es el texas shootout. Supone fuerzas parejas: si uno no tiene plata, pierde."},
{id:"f516",mod:5,t:"Fondos de PE",q:"Un fondo que hace 5× en 4 años tiene una TIR aproximada de:",o:["50%","125%","100%","25%"],k:0,e:"5^(1/4) − 1 ≈ 49,5%. Dividir 400% por 4 años (100%) ignora la capitalización."},
/* ── Módulo 6 ── */
{id:"f601",mod:6,t:"IPO",q:"¿Cuál es una desventaja de ser una compañía pública?",o:["Presión por resultados de corto plazo y apertura de información al mercado","Mejor acceso a financiamiento","Acciones como moneda para adquisiciones","Liquidez para los accionistas"],k:0,e:"Más costos, governance, escrutinio de analistas, riesgo de activistas y pérdida de control. Las otras tres son ventajas."},
{id:"f602",mod:6,t:"IPO",q:"En una oferta secundaria:",o:["Accionistas existentes venden sus acciones y la empresa no recibe fondos","La empresa emite acciones nuevas y recibe los fondos","La empresa recompra acciones","Se emiten bonos convertibles"],k:0,e:"Primaria = acciones nuevas, fondos para la empresa (diluye). Secundaria = monetización de accionistas."},
{id:"f603",mod:6,t:"IPO",q:"A diferencia del infomemo de un M&A, el prospecto de una IPO:",o:["Es público y no incluye proyecciones de la empresa","Es privado e incluye proyecciones","No requiere aprobación del regulador","Lo redacta el comprador"],k:0,e:"Las proyecciones para inversores las publican los analistas de research."},
{id:"f604",mod:6,t:"IPO",q:"El formulario 10-Q es:",o:["La información financiera trimestral","El prospecto de emisión","El reporte anual auditado","El aviso de un hecho relevante"],k:0,e:"S-1 prospecto, 10-K anual, 10-Q trimestral, 8-K hecho relevante, 13-D quien pasa el 5%."},
{id:"f605",mod:6,t:"IPO",q:"¿Qué es el roadshow?",o:["La serie de presentaciones del management a inversores institucionales antes del pricing","La negociación con el regulador","El período de silencio de los analistas","La estabilización post-IPO"],k:0,e:"Incluye presentaciones grupales y reuniones uno a uno; con eso se arma el libro de órdenes (bookbuilding)."},
{id:"f606",mod:6,t:"IPO discount",q:"El IPO discount es mayor cuando:",o:["La acción será poco líquida y hay más incertidumbre sobre su valor","La empresa es grande y conocida","Hay mucha demanda en el libro","La oferta es solo secundaria"],k:0,e:"El descuento remunera la incertidumbre y la iliquidez para asegurar un buen after-market."},
{id:"f607",mod:6,t:"Greenshoe",q:"Si después de la IPO el precio sube, el colocador:",o:["Ejerce la greenshoe: la emisora le entrega las acciones adicionales al precio de la IPO","Recompra en el mercado a precio más alto","Pierde la diferencia","Cancela la sobrecolocación"],k:0,e:"Si el precio cae, recompra en el mercado (sostiene el precio). Si sube, ejerce la opción y cubre el corto sin pérdida."},
{id:"f608",mod:6,t:"Greenshoe",q:"¿Cuál es el objetivo principal de la greenshoe?",o:["Dar al colocador capacidad de estabilizar el precio después de la IPO","Recaudar más para la empresa en cualquier caso","Evitar el lock-up","Bajar las comisiones"],k:0,e:"Típicamente ≈15% adicional por ≈30 días. En Facebook el precio cayó y los colocadores compraron en el mercado."},
{id:"f609",mod:6,t:"Lock-up",q:"El lock-up:",o:["Prohíbe a insiders vender sus acciones durante un período posterior a la IPO","Obliga a la empresa a pagar dividendos","Fija el precio máximo de la IPO","Limita la cantidad de analistas"],k:0,e:"Evita una sobreoferta que deprima el precio; hay evidencia de presión vendedora cerca de su vencimiento."},
{id:"f610",mod:6,t:"Subastas",q:"En el tramo no competitivo de una licitación:",o:["Se ofrece solo cantidad, se toma el precio de corte y se asegura la adjudicación","Se ofrece precio y cantidad y forma el corte","Se puede quedar afuera por precio","Solo participan bancos"],k:0,e:"El competitivo forma el precio de corte y puede dejar inversores afuera."},
{id:"f611",mod:6,t:"Subastas",q:"Según la clase, la subasta holandesa modificada:",o:["Asigna a todos un único precio de corte","Asigna a cada inversor su propio precio","Adjudica por orden de llegada","No ordena las ofertas"],k:0,e:"Se ordenan las ofertas y se corta donde se cubre el 100%; todos pagan ese precio. Es más equitativa que adjudicar a cada uno su precio.",nota:"La terminología no es uniforme: en IPOs de EE.UU. «Dutch auction» suele designar la de precio único."},
/* ── Módulo 7 ── */
{id:"f701",mod:7,t:"Bonos y préstamos",q:"Frente a un préstamo sindicado, un bono típicamente:",o:["Tiene inversores más atomizados, se negocia en el mercado y tiene un trustee","Es a tasa variable y lo administra un agente","No requiere oferta pública ni calificación","Se decide en un comité de crédito bancario"],k:0,e:"El préstamo sindicado es producto bancario, generalmente a tasa variable, con agente administrativo."},
{id:"f702",mod:7,t:"Bonos",q:"Un bono PIK:",o:["Capitaliza los intereses en lugar de pagarlos en efectivo","Es convertible en acciones","Puede ser rescatado por el emisor","Paga cupones mensuales"],k:0,e:"Pay-in-kind: los intereses se suman al capital. Se usa en reestructuras para aliviar la caja."},
{id:"f703",mod:7,t:"Covenants",q:"¿Cuál es un covenant financiero?",o:["Mantener Deuda/EBITDA por debajo de cierto nivel","Enviar los estados contables en plazo","Mantener los activos asegurados","No fusionarse sin consentimiento"],k:0,e:"Los otros son afirmativos (informar, asegurar) o negativos (no fusionarse)."},
{id:"f704",mod:7,t:"Default",q:"La cláusula de cross default:",o:["Hace que un default en otra deuda por encima de un umbral sea default también en este préstamo","Permite al emisor rescatar el bono","Obliga a capitalizar intereses","Cambia la ley aplicable"],k:0,e:"Evita que un acreedor quede atrás si otro ya puede ejecutar."},
{id:"f705",mod:7,t:"Préstamos",q:"Una cláusula MAC en un préstamo permite:",o:["No desembolsar si hubo un cambio material adverso en la empresa, la industria o la macro","Cambiar la tasa cuando quiera el banco","Extender el plazo automáticamente","Convertir la deuda en acciones"],k:0,e:"Es una condición precedente del desembolso."},
{id:"f706",mod:7,t:"Project finance",q:"La deuda de un project finance típicamente es:",o:["Sin recurso (o con recurso limitado) contra los sponsors","Garantizada por todo el balance de los sponsors","De corto plazo y revolving","Emitida por los sponsors"],k:0,e:"La toma el SPV; los acreedores cobran del proyecto. Los sponsors arriesgan su aporte de capital."},
{id:"f707",mod:7,t:"Project finance",q:"Para mitigar el riesgo de demanda y precio de un proyecto se usan:",o:["Contratos off-take de largo plazo","Contratos take or pay con proveedores","Seguros de fuerza mayor","Garantías de sobrecostos"],k:0,e:"Take or pay cubre el abastecimiento; la garantía del sponsor, los sobrecostos de construcción; los seguros, riesgos políticos y fuerza mayor."},
{id:"f708",mod:7,t:"Project finance",q:"Para un sponsor, una ventaja del SPV es:",o:["No afectar su rating ni sus propios covenants","Garantizar personalmente toda la deuda","Consolidar la deuda en su balance","Evitar todo control de los bancos"],k:0,e:"Además limita su responsabilidad al capital aportado."},
{id:"f709",mod:7,t:"Project finance",q:"En project finance, el covenant más relevante suele ser:",o:["DSCR = flujo disponible/(intereses + capital)","P/E","Dividend yield","Rotación de inventarios"],k:0,e:"Mide si el flujo del proyecto alcanza para servir la deuda de cada período."},
{id:"f710",mod:7,t:"Distress",q:"Ante un distress financiero, lo primero que conviene buscar es:",o:["Soluciones operativas que generen caja","Un concurso preventivo","Un canje de deuda","Pagar dividendos para dar señales"],k:0,e:"La refinanciación desgasta el perfil comercial; primero se agotan las palancas operativas, después capitalización y recién entonces reestructurar pasivos."},
{id:"f711",mod:7,t:"Liability management",q:"¿Por qué un canje ofrece un menú de instrumentos en vez de una sola propuesta?",o:["Porque cada tipo de acreedor tiene un precio de reserva y una restricción distintos","Porque la ley lo exige","Para que todos elijan lo mismo","Para evitar los derechos de retiro"],k:0,e:"El fondo que compró bajo la par quiere efectivo; el banco, maximizar recupero; el minorista, evitar quita nominal. El menú es autoselección."},
{id:"f712",mod:7,t:"Recupero",q:"Un bono entregado a la par, a 12 años con cupón 4%, descontado al 19%:",o:["Tiene quita nominal 0% pero una quita económica cercana al 70%","No tiene quita","Tiene quita nominal del 69%","Vale más que el nominal"],k:0,e:"VP ≈ 308 por cada 1.000. Plazo y cupón bajo son quitas invisibles en el nominal."},
{id:"f713",mod:7,t:"Recupero",q:"Para comparar el recupero de tramos con distinto plazo:",o:["Se descuenta cada uno con la tasa de su propio plazo en la curva","Se usa una tasa única para todos","Se compara el valor nominal","Se compara el cupón"],k:0,e:"Una tasa única distorsiona la comparación entre tramos cortos y largos."},
{id:"f714",mod:7,t:"Holdouts",q:"Los exit consents funcionan así:",o:["Los acreedores que aceptan el canje votan, al salir, quitarle protecciones al bono viejo","El emisor paga más a quien entra primero","Una mayoría modifica los términos para toda la serie","El juez extiende el acuerdo a los disidentes"],k:0,e:"Degradan la posición del holdout. Las CACs son la mayoría que modifica la serie; el APE, la vía judicial."},
{id:"f715",mod:7,t:"Liability management",q:"Enmendar una oferta de canje en curso para mejorar un tramo:",o:["Gatilla derechos de retiro y puede hacer perder adhesiones ya conseguidas","No tiene costo","Obliga a pagar early participation premium a todos","Cancela la condición de participación mínima"],k:0,e:"Antes de enmendar hay que comparar la adhesión que se pone en riesgo con la que se espera ganar."},
{id:"f716",mod:7,t:"APE",q:"Un APE homologado judicialmente:",o:["Arrastra a los acreedores quirografarios disidentes","Arrastra a todos los acreedores, incluidos los hipotecarios que no firmaron","No tiene efectos sobre quienes no firmaron","Requiere unanimidad"],k:0,e:"Los privilegiados especiales solo quedan obligados si firman: por eso hay que negociar en doble carril."},
{id:"f717",mod:7,t:"APE",q:"Un holdout puede oponerse a la homologación de un APE si:",o:["Demuestra omisión o exageración fraudulenta del activo o pasivo, o falta de mayorías","No está de acuerdo con la quita","Compró el bono en el mercado secundario","Quiere cobrar el 100%"],k:0,e:"Las causales están tasadas; el mero desacuerdo económico no alcanza."},
{id:"f718",mod:7,t:"Quiebra",q:"En una quiebra, ¿quién cobra último?",o:["Los accionistas","Los quirografarios","Los acreedores laborales","Los hipotecarios sobre su bien"],k:0,e:"El accionista solo recibe el remanente después de todos los acreedores; los quirografarios cobran después de los privilegiados."},
{id:"f719",mod:7,t:"Concurso",q:"El equivalente estadounidense del concurso preventivo es:",o:["Chapter 11","Chapter 7","Rule 144A","Regulation S"],k:0,e:"Chapter 7 es la liquidación (quiebra). El «prepackaged Chapter 11» se parece al APE."},
/* ── Módulo 8 ── */
{id:"f801",mod:8,t:"Capital de trabajo",q:"¿Qué NO forma parte del capital de trabajo operativo?",o:["La deuda financiera de corto plazo","Las cuentas por cobrar","Los inventarios","Las cuentas por pagar a proveedores"],k:0,e:"El capital de trabajo son activos y pasivos operativos. La deuda financiera es financiación, aunque sea corriente."},
{id:"f802",mod:8,t:"Ciclo de caja",q:"Con DSO 20, DIO 60 y DPO 30 días, el ciclo de conversión de caja es:",o:["50 días","110 días","10 días","70 días"],k:0,e:"20 + 60 − 30 = 50."},
{id:"f803",mod:8,t:"Capital de trabajo",q:"Una empresa que crece 15% anual con días de capital de trabajo estables:",o:["Consume caja: el capital de trabajo crece con las ventas","Libera caja","No mueve el capital de trabajo","Reduce su ciclo de caja"],k:0,e:"Más ventas = más cuentas a cobrar e inventario. Si además los días empeoran, el consumo se multiplica."},
{id:"f804",mod:8,t:"Caso Dell",q:"¿Cuál es la fuente de la ventaja de Dell en capital de trabajo?",o:["El modelo de venta directa «build to order», que reduce inventarios","Pagar a proveedores al contado","Vender con más plazo a minoristas","Mantener stock alto de componentes"],k:0,e:"Cuando Dell sumó ventas indirectas a retailers perdió parte de esa ventaja; al volver al modelo directo la recuperó."},
{id:"f805",mod:8,t:"Capital de trabajo",q:"Estirar el plazo de pago a proveedores:",o:["Libera caja pero puede encarecer compras o tensar el abastecimiento","Siempre crea valor","Aumenta el DSO","Reduce el EBITDA a cero"],k:0,e:"Cada decisión de capital de trabajo tiene un trade-off en el P&L. Y un salto fuera del curso ordinario puede ser deuda encubierta."},
{id:"f806",mod:8,t:"Dividendos",q:"¿Cuál es un motivo para NO pagar dividendos?",o:["Tener proyectos con VAN positivo pendientes de financiar","Tener caja ociosa sin proyectos","Que los comparables paguen dividendos","Querer atraer inversores que buscan ingresos"],k:0,e:"Si hay inversiones que rinden más que el costo de capital, conviene retener. Los otros tres son motivos para pagar."},
{id:"f807",mod:8,t:"Recompras",q:"Frente a un dividendo, una recompra de acciones:",o:["Es más flexible y puede señalizar que la acción está barata","Genera una expectativa de pago permanente","No reduce la cantidad de acciones","Siempre baja el EPS"],k:0,e:"El dividendo es predecible pero difícil de recortar; la recompra se adapta a flujos inestables o extraordinarios."},
{id:"f808",mod:8,t:"Splits",q:"Un split 2:1:",o:["Duplica las acciones y reduce el precio a la mitad, sin cambiar valor ni porcentajes","Duplica el valor de la empresa","Reduce el patrimonio","Es un pago en efectivo"],k:0,e:"No hay caja ni cambia el activo o el equity; el P/E queda igual."},
{id:"f809",mod:8,t:"Dividendos",q:"Pagar un dividendo de $1M en efectivo:",o:["Reduce activo y equity en $1M y el precio por acción baja","No cambia el balance","Aumenta el EPS","Reduce la cantidad de acciones"],k:0,e:"Financieramente equivale a una recompra del mismo monto; la diferencia es que la recompra baja la cantidad de acciones."},
{id:"f810",mod:8,t:"Retorno al accionista",q:"El TSR (total shareholder return) mide:",o:["Ganancia de capital más dividendos sobre el precio inicial","Solo los dividendos sobre el precio","El ROE contable","El payout"],k:0,e:"TSR = (P₁ − P₀ + D)/P₀ = variación de precio + dividend yield."},
{id:"f811",mod:8,t:"Caso Apple",q:"¿Por qué Apple en 2012 financió su programa de dividendos con flujo local y no con la caja offshore?",o:["Porque repatriar esa caja disparaba un impuesto de alrededor del 35%","Porque la caja offshore estaba invertida en acciones propias","Porque los covenants lo prohibían","Porque la caja offshore era insuficiente"],k:0,e:"El 69% de los $121B estaba en subsidiarias offshore; repatriarlo costaba ≈$29B de impuestos."}];
if(typeof module!=="undefined")module.exports={FC_MODS,FC_LESSONS,FC_BANK};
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
/* FC · app: lecciones, práctica adaptativa con repaso espaciado, simulacro y progreso.
   Guarda registros inmutables en la colección "game": {cid, kind, ..., xp, at}. */
const FC=(()=>{
const {G,PB,nf,pc,sh}=FC_G;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const MOD=Object.fromEntries(FC_MODS.map(m=>[m.n,m])),BANK=Object.fromEntries(FC_BANK.map(b=>[b.id,b])),LES=Object.fromEntries(FC_LESSONS.map(l=>[l.id,l]));
const LS={get(k,d){try{const v=localStorage.getItem("fc-ui:"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("fc-ui:"+k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem("fc-ui:"+k)}catch(e){}}};
const GOAL=150,L="ABCDE",NA=30,PTA=2,PTB=20,PASS=60;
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
const ITEMS=[...FC_BANK.map(b=>({qk:"b:"+b.id,mod:b.mod,t:b.t})),...FC_G.list().map(g=>({qk:"g:"+g.id,mod:g.mod,t:g.topic}))];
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
const modLevels=(st,now)=>Object.fromEntries(FC_MODS.map(m=>[m.n,mastery(modItems(m.n),st,now).lv]));
const dueCount=(st,now,mod)=>ITEMS.filter(q=>(!mod||q.mod===mod)&&st[q.qk]&&now>=st[q.qk].due).length;
const lvBadge=lv=>`<span class="lv lv${lv}" title="Nivel de dominio"><span class="dots" aria-hidden="true">${[1,2,3,4].map(i=>`<i class="${i<=lv?"on":""}"></i>`).join("")}</span>${LVL[lv]}</span>`;

/* ───────── ítems ───────── */
const LETTERREF=/(^|\s)[A-D](\s|,|$)|anteriores/;
function fromBank(b,shuffle=true){let idx=b.o.map((_,i)=>i);if(shuffle&&!b.o.some(o=>LETTERREF.test(o)))idx=sh(idx);
  return{qk:"b:"+b.id,src:"bank",id:b.id,mod:b.mod,topic:b.t,q:esc(b.q),opts:idx.map(i=>b.o[i]),key:idx.indexOf(b.k),cat:b.cat!=null?b.o[b.cat]:null,exp:b.e,nota:b.nota||"",ex:b.ex||0}}
const HARDP=.3;
function fromGen(id,i,o){if(o===undefined)o={lv:FC_G.hasHard(id)&&Math.random()<HARDP?2:1};const arr=FC_G.make(id,o),k=i!=null?i:Math.floor(Math.random()*arr.length),x=arr[k];
  return Object.assign({qk:"g:"+id,src:"gen",id,calc:true,ex:0},x)}
function genGroup(id,o){return FC_G.make(id,o).map(x=>Object.assign({qk:"g:"+id,src:"gen",id,calc:true,ex:0},x))}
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
  const tags=`<span class="tag">M${it.mod} · ${esc(it.topic)}</span>${it.calc?`<span class="tag">números nuevos</span>`:""}${it.hard?`<span class="tag hd">versión exigente</span>`:""}`;
  const useNum=o.numMode&&it.num;el.__it=it;
  el.innerHTML=`${o.head||""}<div>${tags}</div><p class="q">${it.q}</p>
   <div class="conf" role="group" aria-label="Confianza antes de responder"><span class="mu">Antes de responder:</span><button class="chip" data-c="seguro" aria-pressed="false">Seguro</button><button class="chip" data-c="dudo" aria-pressed="false">Dudo</button><button class="chip" data-c="adivino" aria-pressed="false">Adivino</button></div>
   ${useNum?`${it.numq?`<p class="sm" style="margin:0 0 6px">Escribí <b>${esc(it.numq)}</b>.</p>`:""}<div class="num"><input id="numin" inputmode="decimal" autocomplete="off" aria-label="Tu respuesta${it.num.unit?" en "+esc(it.num.unit):""}" placeholder="${it.num.unit==="%"?"ej. 12,34":"tu número"}"><span class="mu">${esc(it.num.unit||"")}</span><button class="btn pri" id="numgo">Comprobar</button></div>`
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
  const rd=readSet(),acc=accBy(r=>r.les||null),next=FC_LESSONS.find(l=>!rd.has(l.id)),st=srsState(),now=Date.now(),nd=dueCount(st,now);
  v.innerHTML=`<div class="card"><h2>Cómo usar la app</h2><p class="sm mu">Seguí las lecciones en orden: cada una termina con preguntas y cálculos con números nuevos en cada intento. Lo que respondés vuelve en «Repaso de hoy» cada vez más espaciado: al día siguiente, a los 3 días, a la semana… Si lo errás, vuelve enseguida. «Simulacro» arma un examen de 30 preguntas + 2 ejercicios de desarrollo.</p>
   ${nd?`<button class="btn pri" id="go-rev">Repaso de hoy: ${nd} ${nd===1?"pregunta":"preguntas"}</button> `:""}${next?`<button class="btn${nd?"":" pri"}" data-l="${next.id}">Seguí por acá: ${esc(next.t)}</button>`:`<p><b>Leíste todas las lecciones.</b> Ahora: repaso diario y simulacros.</p>`}</div>`+
   FC_MODS.map(m=>{const ls=FC_LESSONS.filter(l=>l.mod===m.n),dn=ls.filter(l=>rd.has(l.id)).length,ms=mastery(modItems(m.n),st,now);
    return`<div class="card"><div class="row" style="justify-content:space-between"><h2>Módulo ${m.n} · ${esc(m.t)}</h2><span class="xs mu">${dn}/${ls.length} leídas</span></div>
     <div class="row" style="margin:2px 0 6px">${lvBadge(ms.lv)}<span class="meter" style="flex:1;max-width:160px;margin:0"><i style="width:${Math.round(ms.ret*100)}%"></i></span>${ms.due?`<span class="xs mu">${ms.due} para repasar</span>`:""}</div>
     <p class="sm mu" style="margin:0 0 4px">${esc(m.c)}</p>
     ${ls.map(l=>{const a=acc[l.id];return`<button class="les" data-l="${l.id}"><span>${esc(l.t)}</span><span class="st${rd.has(l.id)?" done":""}">${rd.has(l.id)?"✓ leída":"sin leer"}${a?` · ${a.c}/${a.n}`:""}</span></button>`}).join("")}</div>`}).join("");
  v.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{lview=b.dataset.l;renderLesson(lview);window.scrollTo(0,0)});
  if($("go-rev"))$("go-rev").onclick=()=>{setPk("rev");$("f-mod").value="0";LS.set("pm","0");setTab("play");window.scrollTo(0,0)}}
function lessonItems(l){return sh([...l.qs.map(id=>fromBank(BANK[id])),...sh(l.gens).slice(0,3).map(g=>fromGen(g))])}
function renderLesson(id){const l=LES[id],v=$("v-learn"),m=MOD[l.mod],ix=FC_LESSONS.indexOf(l),nx=FC_LESSONS[ix+1];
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
  const bank=FC_BANK.filter(b=>okMod(b.mod)),gens=FC_G.list().filter(g=>okMod(g.mod));
  if(pk==="teo")bank.forEach(b=>out.push({k:"b:"+b.id,t:b.t,mk:()=>fromBank(b)}));
  else if(pk==="hard")gens.filter(g=>FC_G.hasHard(g.id)).forEach(g=>out.push({k:"g:"+g.id,t:g.topic,mk:()=>fromGen(g.id,null,{lv:2})}));
  else if(pk==="calc")gens.forEach(g=>out.push({k:"g:"+g.id,t:g.topic,mk:()=>fromGen(g.id)}));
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
function initPractice(){const s=$("f-mod");s.innerHTML=`<option value="0">Todos los módulos</option>`+FC_MODS.map(m=>`<option value="${m.n}">${m.n}. ${esc(m.t)}</option>`).join("");
  s.value=LS.get("pm","0");s.onchange=()=>{LS.set("pm",s.value);showPractice()};
  $("f-num").checked=LS.get("pn",false);$("f-num").onchange=()=>{LS.set("pn",$("f-num").checked);showPractice()};
  document.querySelectorAll("#v-play .chip[data-k]").forEach(b=>{b.setAttribute("aria-pressed",String(b.dataset.k===pk));b.onclick=()=>{setPk(b.dataset.k);showPractice()}})}
function setPk(k){pk=k;LS.set("pk",pk);recent=[];document.querySelectorAll("#v-play .chip[data-k]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.k===k)))}

/* ───────── Simulacro ───────── */
let EX=LS.get("exam",null),exTimer=0;
/* Formato supuesto: la cátedra no publicó un modelo del final (virtual, 60% de la nota). Parte A: 20 de teoría repartidas por módulo + 10 cálculos; Parte B: 2 de los 3 ejercicios integradores. */
function buildExam(mode){const hv=mode==="hard",per={1:3,2:3,3:3,4:2,5:3,6:2,7:2,8:2},teo=[];
  FC_MODS.forEach(m=>teo.push(...sh(FC_BANK.filter(b=>b.mod===m.n)).slice(0,per[m.n]).map(b=>fromBank(b))));
  const calc=sh(FC_G.list()).slice(0,NA-teo.length).map(g=>fromGen(g.id,null,{lv:hv&&FC_G.hasHard(g.id)?2:1}));
  const A=sh([...teo,...calc]).map((it,n)=>Object.assign(it,{n:n+1}));
  return{mode,t0:Date.now(),stage:"A",cur:0,A,ansA:A.map(()=>null),B:sh(PB).slice(0,2).map(f=>f({})),ansB:[[],[]]}}
const exLab=m=>m==="hard"?"Exigente":"Normal";
const keep=()=>LS.set("exam",EX);
function renderExam(){const v=$("v-exam");clearInterval(exTimer);
  if(!EX){const hist=log.filter(r=>r.kind==="exam").sort((a,b)=>b.at-a.at);
    v.innerHTML=`<div class="card"><h2>Simulacro de final</h2><p class="sm"><b>Formato supuesto.</b> No hay un final anterior; el repaso de la cátedra anticipa preguntas de opción múltiple, ejercicios cortos y cálculos de <b>DDM, APV y WACC</b>. Este simulacro: <b>Parte A</b>, ${NA} preguntas de opción múltiple de ${PTA} puntos, <b>sin descuento por error</b> (${NA*PTA}); <b>Parte B</b>, 2 ejercicios integradores de ${PTB} puntos (${2*PTB}). Tomá ${PASS} como referencia de aprobado.</p>
     <p class="sm mu">Si conseguís un final anterior, pasámelo y armo el simulacro con ese formato y esas preguntas.</p>
     <p class="sm mu">La <b>versión exigente</b> usa en los cálculos la variante con un paso más (g implícito, DDM en dos etapas, WACC con beta reapalancada, menú de canje, inventario liberado tipo Dell).</p>
     <div class="opts"><button class="btn pri" id="e-mix">Simulacro (todo el programa)</button><button class="btn" id="e-hard">Simulacro, versión exigente</button></div></div>
     ${hist.length?`<div class="card"><h3>Simulacros anteriores</h3><table><tr><th>Fecha</th><th>Tipo</th><th>A</th><th>B</th><th>Total</th></tr>${hist.slice(0,10).map(h=>`<tr><td>${new Date(h.at).toLocaleDateString("es-AR")}</td><td>${exLab(h.mode)}</td><td>${nf(h.a,1)}</td><td>${nf(h.b,1)}</td><td class="${h.pass?"pass":"fail"}">${nf(h.total,1)}</td></tr>`).join("")}</table></div>`:""}`;
    $("e-mix").onclick=()=>{EX=buildExam("mix");keep();renderExam()};$("e-hard").onclick=()=>{EX=buildExam("hard");keep();renderExam()};return}
  if(EX.stage==="A")return renderA();if(EX.stage==="B")return renderB();return renderResult()}
function clock(el){const f=()=>{const s=Math.floor((Date.now()-EX.t0)/1000);el.textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};f();exTimer=setInterval(f,1000)}
function renderA(){const v=$("v-exam"),k=EX.cur,it=EX.A[k],a=EX.ansA[k],n=EX.ansA.filter(x=>x!=null).length;
  v.innerHTML=`<div class="card"><div class="row" style="justify-content:space-between"><b>Parte A · ${k+1} de ${NA}</b><span class="sm mu">Respondidas ${n} · en blanco ${NA-n} · <span id="clk"></span></span></div>
   <div style="margin-top:8px"><span class="tag">M${it.mod} · ${esc(it.topic)}</span>${it.hard?`<span class="tag hd">versión exigente</span>`:""}</div><p class="q">${it.q}</p>
   <div class="opts">${it.opts.map((t,i)=>`<button class="opt${a===i?" sel":""}" data-free="1" data-i="${i}" aria-pressed="${a===i}"><span class="L">${L[i]}</span><span>${t}</span></button>`).join("")}</div>
   <div class="row" style="margin-top:10px"><button class="btn" id="a-prev"${k?"":" disabled"}>‹ Anterior</button><button class="btn" id="a-blank"${a==null?" disabled":""}>Dejar en blanco</button><button class="btn pri" id="a-next">${k<NA-1?"Siguiente ›":"Ir a la Parte B ›"}</button></div>
   <div class="grid" aria-label="Preguntas">${EX.A.map((_,i)=>`<button class="cell${EX.ansA[i]!=null?" ans":""}${i===k?" cur":""}" data-j="${i}" aria-label="Pregunta ${i+1}${EX.ansA[i]!=null?", respondida":""}">${i+1}</button>`).join("")}</div>
   <div class="row"><button class="btn" id="a-toB">Pasar a la Parte B</button><button class="btn" id="a-quit">Abandonar simulacro</button></div></div>`;
  clock($("clk"));
  v.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;EX.ansA[k]=EX.ansA[k]===i?null:i;keep();renderA()});
  const go=j=>{EX.cur=j;keep();renderA()};
  $("a-prev").onclick=()=>go(k-1);$("a-blank").onclick=()=>{EX.ansA[k]=null;keep();renderA()};
  $("a-next").onclick=()=>k<NA-1?go(k+1):toB();$("a-toB").onclick=toB;
  v.querySelectorAll(".cell").forEach(b=>b.onclick=()=>go(+b.dataset.j));
  $("a-quit").onclick=()=>{if(confirm("¿Abandonar el simulacro? No se guarda el resultado.")){EX=null;LS.del("exam");renderExam()}}}
function toB(){EX.stage="B";keep();renderExam();window.scrollTo(0,0)}
function renderB(){const v=$("v-exam");
  v.innerHTML=`<div class="row" style="margin-bottom:8px"><button class="btn" id="b-back">‹ Volver a la Parte A</button><span class="sm mu">Tiempo: <span id="clk"></span></span></div>`+EX.B.map((ex,e)=>`<div class="card"><h3>${esc(ex.t)} <span class="mu sm">(${PTB} puntos)</span></h3><div class="datos">${ex.intro}</div>
   ${ex.parts.map((p,j)=>{const a=EX.ansB[e][j];return`<div class="part"><p style="margin:0 0 8px">${p.q}</p>${p.type==="num"?`<div class="num"><input data-e="${e}" data-j="${j}" inputmode="decimal" autocomplete="off" aria-label="Respuesta ${esc(p.q.slice(0,2))}" value="${a!=null?esc(a):""}"><span class="mu">${esc(p.unit)}</span></div>`
     :`<div class="opts">${p.opts.map((t,i)=>`<button class="opt${a===i?" sel":""}" data-free="1" data-e="${e}" data-j="${j}" data-i="${i}" aria-pressed="${a===i}"><span class="L">${L[i]}</span><span>${t}</span></button>`).join("")}</div>`}</div>`}).join("")}</div>`).join("")+
   `<div class="card"><button class="btn pri" id="b-done">Entregar examen</button> <span class="sm mu">Se corrige todo junto al entregar.</span></div>`;
  clock($("clk"));
  v.querySelectorAll("input[data-e]").forEach(inp=>inp.oninput=()=>{EX.ansB[+inp.dataset.e][+inp.dataset.j]=inp.value;keep()});
  v.querySelectorAll(".opt[data-e]").forEach(b=>b.onclick=()=>{const e=+b.dataset.e,j=+b.dataset.j,i=+b.dataset.i;EX.ansB[e][j]=EX.ansB[e][j]===i?null:i;keep();
    v.querySelectorAll(`.opt[data-e="${e}"][data-j="${j}"]`).forEach(x=>{const s=+x.dataset.i===EX.ansB[e][j];x.classList.toggle("sel",s);x.setAttribute("aria-pressed",String(s))})});
  $("b-back").onclick=()=>{EX.stage="A";keep();renderExam()};
  $("b-done").onclick=()=>{const blanks=EX.ansA.filter(x=>x==null).length;if(!confirm(`¿Entregar? Parte A: ${NA-blanks} respondidas, ${blanks} en blanco.`))return;grade();EX.stage="done";keep();renderExam();window.scrollTo(0,0)}}
function grade(){let c=0,w=0;EX.A.forEach((it,i)=>{const a=EX.ansA[i];if(a==null)return;if(a===it.key)c++;else w++});
  const bp=EX.B.map((ex,e)=>{const each=PTB/ex.parts.length;return ex.parts.map((p,j)=>{const a=EX.ansB[e][j];const ok=p.type==="num"?a!=null&&a!==""&&numOk(parseNum(a,p.v),p):a===p.key;return ok?each:0})});
  const A=+(PTA*c).toFixed(2),B1=+bp[0].reduce((s,x)=>s+x,0).toFixed(2),B2=+bp[1].reduce((s,x)=>s+x,0).toFixed(2),B=+(B1+B2).toFixed(2),T=+(A+B).toFixed(2),pass=T>=PASS;
  EX.res={c,w,bl:NA-c-w,A,B1,B2,B,T,pass,bp,min:Math.round((Date.now()-EX.t0)/60000)};
  EX.A.forEach((it,i)=>{const a=EX.ansA[i];if(a==null)return;recordQ(it,a===it.key,it.opts[a],null,"exam",{xp:0})});
  EX.B.forEach((ex,e)=>ex.parts.forEach((p,j)=>{const a=EX.ansB[e][j];if(a==null||a==="")return;const qk="pb:"+ex.mod+String.fromCharCode(97+j);save({cid:"q:"+qk,kind:"q",qk,src:"exam",mod:ex.mod,topic:ex.topic,title:p.q.slice(0,140),correct:bp[e][j]>0,answer:p.type==="num"?String(a):p.opts[a],xp:0})}));
  save({cid:"exam:"+EX.mode,kind:"exam",mode:EX.mode,title:EX.mode==="hard"?"Simulacro exigente":"Simulacro",a:A,b:B,b1:B1,b2:B2,total:T,pass,right:c,wrong:w,blank:NA-c-w,min:EX.res.min,xp:Math.max(10,Math.round(T/2))});
  toast(`Simulacro: ${nf(T,1)} puntos (+${Math.max(10,Math.round(T/2))} XP)`)}
function renderResult(){const v=$("v-exam"),r=EX.res;
  const why=r.pass?`Por encima de ${PASS}: aprobado según la referencia`:`Debajo de ${PASS}`;
  v.innerHTML=`<div class="card"><div class="eyebrow">Simulacro ${exLab(EX.mode).toLowerCase()} · formato supuesto · ${r.min} min</div><div class="score ${r.pass?"pass":"fail"}">${nf(r.T,1)} / 100</div><p><b>${why}</b></p>
   <table><tr><td>Parte A</td><td>${r.c} bien · ${r.w} mal · ${r.bl} en blanco</td><td><b>${nf(r.A,1)}</b> / ${NA*PTA}</td></tr><tr><td>Parte B · ${esc(EX.B[0].t.replace("Ejercicio · ",""))}</td><td></td><td><b>${nf(r.B1,1)}</b> / ${PTB}</td></tr><tr><td>Parte B · ${esc(EX.B[1].t.replace("Ejercicio · ",""))}</td><td></td><td><b>${nf(r.B2,1)}</b> / ${PTB}</td></tr></table>
   ${r.bl?`<p class="sm mu">Dejaste ${r.bl} en blanco: sin descuento por error, conviene responder todo.</p>`:""}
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
  const dom=FC_MODS.map(m=>{const its=modItems(m.n),ms=mastery(its,st,now),tops=[...new Set(its.map(q=>q.t))];
    return`<details class="dom"><summary><span>${m.n}. ${esc(m.t)}</span>${lvBadge(ms.lv)}<span class="meter"><i style="width:${Math.round(ms.ret*100)}%"></i></span></summary>
     <p class="xs mu" style="margin:4px 0">Vistas ${ms.seen}/${ms.n} · retención ${Math.round(ms.ret*100)}% · ${ms.due} para repasar hoy</p>
     ${tops.map(t=>{const mt=mastery(its.filter(q=>q.t===t),st,now);return`<div class="bar tl"><span>${esc(t)} <span class="xs mu">(${mt.seen}/${mt.n})</span></span><span class="meter"><i style="width:${Math.round(mt.ret*100)}%"></i></span><span class="xs">${LVL[mt.lv]}</span></div>`}).join("")}</details>`}).join("");
  v.innerHTML=`<div class="card"><h2>Dominio</h2><p class="sm mu">El nivel sube cuando respondés bien <b>después de dejar pasar tiempo</b>, no por repetir el mismo día. «Sólido»: viste casi todo y lo recordás a los 3 días o más. «Dominado»: lo recordás a una o dos semanas. Si dejás de repasar, baja solo.</p>
   <p class="sm">Para repasar hoy: <b>${nd}</b> · próximos 7 días: <b>${wk}</b></p>${dom}</div>
   <div class="card"><h2>Resumen</h2><table><tr><td>Preguntas respondidas</td><td><b>${as.length}</b></td></tr><tr><td>Acierto general</td><td><b>${as.length?Math.round(ok/as.length*100)+"%":"—"}</b></td></tr><tr><td>Lecciones leídas</td><td><b>${rd.size}/${FC_LESSONS.length}</b></td></tr><tr><td>Simulacros</td><td><b>${ex.length}</b>${ex.length?` · último ${nf(ex[ex.length-1].total,1)} · mejor ${nf(Math.max(...ex.map(e=>e.total)),1)}`:""}</td></tr></table></div>
   <div class="card"><h2>Acierto por módulo</h2>${FC_MODS.map(m=>bar(`${m.n}. ${esc(m.t)} <span class="xs mu">(${(byM[m.n]||{n:0}).n})</span>`,byM[m.n])).join("")}</div>
   <div class="card"><h2>Temas más flojos</h2>${weak.length?weak.map(([t,a])=>bar(`${esc(t)} <span class="xs mu">(${a.n})</span>`,a)).join(""):`<p class="sm mu">Aparecen cuando respondas al menos 3 preguntas de un tema.</p>`}</div>
   <div class="card"><h2>Calibración</h2><p class="sm mu">Cuánto acertás según la confianza que marcaste antes de responder. Si «Seguro» no acierta claramente más que «Dudo», estás sobreestimando lo que sabés: esos temas, a repasar.</p>
    ${bar("Seguro",byC.seguro)}${bar("Dudo",byC.dudo)}${bar("Adivino",byC.adivino)}</div>
   ${ex.length?`<div class="card"><h2>Simulacros</h2><table><tr><th>Fecha</th><th>Tipo</th><th>A</th><th>B</th><th>Total</th></tr>${ex.slice().reverse().map(h=>`<tr><td>${new Date(h.at).toLocaleDateString("es-AR")}</td><td>${exLab(h.mode)}</td><td>${nf(h.a,1)}</td><td>${nf(h.b,1)}</td><td class="${h.pass?"pass":"fail"}">${nf(h.total,1)}</td></tr>`).join("")}</table></div>`:""}`}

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
