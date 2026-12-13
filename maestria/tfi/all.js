/* TFI · contenido propio: módulos, lecciones, banco de preguntas conceptuales y preguntas de desarrollo.
   Redactado a partir del programa y los handouts del curso (Levy Yeyati, MFin UTDT 2025); no reproduce el material. */
const TFI_MODS=[
 {n:1,t:"Moneda, tasas y tipo de cambio",c:"Dinero e inflación, Fisher, Cook-Hahn, reglas de Taylor, las tres nociones de tipo de cambio, trilema y regímenes."},
 {n:2,t:"Regímenes en el tiempo y política cambiaria activa",c:"Tablitas, visión bipolar, metas de inflación, intervención, controles y el costo de las reservas."},
 {n:3,t:"Dolarización",c:"Sustitución de moneda vs. de activos, cartera de mínima varianza, efecto balance, El Salvador y la convertibilidad."},
 {n:4,t:"Bancos, transmisión y emergentes",c:"Roles y regulación bancaria, Stiglitz-Weiss, canales de transmisión, integración financiera y exceso de correlación."},
 {n:5,t:"Deuda soberana, default y corridas",c:"Por qué pagan los países, costo del default, Baker vs. Brady y corridas à la Diamond-Dybvig."},
 {n:6,t:"Gestión de deuda y FMI",c:"Costo-riesgo, dinámica de la deuda, perímetro y pasivos contingentes, prestamista de última instancia internacional."},
 {n:7,t:"Crisis y estabilizaciones",c:"Argentina 2001, la crisis global 2008, lecciones cruzadas y planes de estabilización."},
 {n:8,t:"Monedas digitales",c:"Cripto, stablecoins, diseño y motivaciones de las CBDC, casos."}];

const TFI_LESSONS=[
/* ── Módulo 1 ── */
{id:"m1a",mod:1,t:"Dinero, inflación y la curva de tasas",gens:["fisher"],qs:["a101","a102","a103","a104"],b:`
<p>Punto de partida: equilibrio en el mercado de dinero, <b>M/P = L(i, Y)</b>. Despejando, P = M/L(r + π<sup>e</sup>, Y): el nivel de precios depende de la cantidad de dinero y de su demanda, que cae cuando sube la tasa nominal.</p>
<div class="f">Fisher: i = r + π<sup>e</sup>  (exacta: 1 + i = (1 + r)(1 + π<sup>e</sup>))</div>
<p><b>Qué predice la teoría.</b> Con precios rígidos, una expansión monetaria baja la tasa real en el corto plazo (efecto liquidez) y, más adelante, sube la inflación esperada. La curva de tasas debería <b>rotar</b>: bajan las cortas y suben (o bajan menos) las largas, que incorporan más inflación futura.</p>
<p><b>Qué muestran los datos.</b> Cook y Hahn (1989) regresan tasas de 1 a 30 años contra la tasa de fondos federales: cuando la Fed baja la tasa, <b>toda la curva se desplaza en paralelo</b>, en la misma dirección. No hay empinamiento.</p>
<p><b>Por qué.</b> Información asimétrica: el banco central sabe más que el mercado sobre la inflación futura (Romer y Romer, 2000). Si baja la tasa, el mercado infiere que la Fed ve menos inflación, y baja su propia expectativa: caen también las tasas largas.</p>
<p class="key">La tasa de política no solo mueve la liquidez: también es una señal sobre lo que sabe el banco central.</p>`},
{id:"m1b",mod:1,t:"Reglas de Taylor y el índice de condiciones monetarias",gens:["taylor"],qs:["a105","a106","a107","a108"],b:`
<div class="f">i = r<sub>n</sub> + π + φ<sub>π</sub>(π − π*) + φ<sub>y</sub>(ln Y − ln Y<sub>n</sub>)</div>
<p>Taylor (1993) estimó para la Fed φ<sub>π</sub> = φ<sub>y</sub> = 0,5, con tasa real neutral ≈ 2% y meta ≈ 2%. La regla describe y prescribe: si la inflación supera la meta, la tasa nominal sube <i>más</i> que la inflación (sube la real); si hay capacidad ociosa, baja.</p>
<p><b>Curva de Taylor:</b> el trade-off entre volatilidad de la inflación y volatilidad del producto. Ponderar más la inflación da menos volatilidad nominal y más volatilidad real, y viceversa.</p>
<p><b>Índice de condiciones monetarias (ICM):</b> ICM = i − φ<sub>y</sub>·e. Suma el efecto de la tasa y del tipo de cambio sobre la demanda, con un supuesto implícito: <b>la depreciación es expansiva</b>. En emergentes eso suele fallar: con dolarización financiera la depreciación contrae (efecto balance) y el traslado a precios es alto.</p>
<p class="key">Si un banco central emergente sube la tasa cuando salta el dólar, no lo hace por la demanda agregada: lo hace porque el dólar es unidad de cuenta (traslado a precios) y activo financiero (corridas).</p>`},
{id:"m1c",mod:1,t:"Tres nociones de tipo de cambio",gens:["realDep"],qs:["a109","a110","a111","a112"],b:`
<p>Un mismo precio, tres roles distintos, cada uno con su métrica:</p>
<ul><li><b>Precio relativo</b> (bienes transables vs. no transables): competitividad. Se mide con el <b>tipo de cambio real multilateral</b>.</li>
<li><b>Unidad de cuenta</b>: referencia para fijar precios y salarios. Se mide con el <b>pass-through</b> (traslado de la devaluación a precios): del orden de 5–10% con inflación baja y anclada, más de 50% con inflación alta.</li>
<li><b>Activo financiero</b>: reserva de valor y refugio. Se mide por su correlación con el riesgo país (EMBI), con las tasas de la Fed y con el ciclo financiero global.</li></ul>
<p>Muchos errores de diagnóstico vienen de mezclar roles: leer como pérdida de competitividad lo que es una dolarización de carteras, o creer que una devaluación nominal es real cuando el traslado es alto.</p>
<div class="f">Depreciación real ≈ (1 + e)/(1 + β·e) − 1  (β = pass-through)</div>
<p class="key">Cuanto mayor el traslado, menos real es la devaluación nominal y más se parece el dólar a una unidad de cuenta.</p>`},
{id:"m1d",mod:1,t:"Trilema y taxonomía de regímenes",gens:[],qs:["a113","a114","a115","a116","a117"],b:`
<p><b>Trilema de Mundell:</b> de tres aspiraciones (estabilidad cambiaria, autonomía monetaria, libre movilidad de capitales) solo se pueden tener dos.</p>
<ul><li>Caja de conversión: estabilidad + movilidad (Hong Kong). Se resigna política monetaria.</li>
<li>Controles de capital: estabilidad + autonomía (Bretton Woods).</li>
<li>Flotación: autonomía + movilidad.</li></ul>
<p>Históricamente (Obstfeld, Shambaugh y Taylor, 2005): el patrón oro resignó la política monetaria activa; Bretton Woods, la movilidad de capitales; la era de flotación, la estabilidad cambiaria.</p>
<p><b>Escalera de regímenes</b>, de más flexible a más rígido: flotación pura → flotación sucia (administrada) → bandas → crawling peg/tablita → fijo → caja de conversión; fuera de la escalera, la dolarización oficial. Diferencia clave entre fijo y caja: en la caja la emisión es endógena a la entrada de dólares (no hay emisión autónoma).</p>
<p><b>Flotar o fijar.</b> Flotar amortigua <b>shocks reales</b> (términos de intercambio); fijar amortigua <b>shocks nominales</b> (demanda de dinero), ancla expectativas y evita el efecto balance de una devaluación con deudas en dólares. La superfijación suma disciplina monetaria y, con dolarización financiera, quita la tentación de licuar deudas (Calvo y Guidotti). Pero la mayoría de los shocks son reales: Edwards y Levy Yeyati (2003) muestran que los regímenes rígidos amplifican los shocks de términos de intercambio (sobre todo los negativos) y que los flexibles crecen más.</p>
<p class="key">La regla de manual (flotar si los shocks son reales) choca en emergentes con la dolarización: por eso el "miedo a flotar".</p>`},
/* ── Módulo 2 ── */
{id:"m2a",mod:2,t:"Del ancla cambiaria a las metas de inflación",gens:["tablita"],qs:["a201","a202","a203","a204","a205"],b:`
<p><b>70s–80s.</b> En países con inflación crónica, la estabilización se hacía con ancla cambiaria: <b>tablitas</b> que anuncian la devaluación futura para guiar precios y salarios. Funcionan si (1) los agentes miran el dólar para fijar precios y (2) creen el anuncio. El problema era fiscal: déficits financiados con emisión contradecían la pauta. El Plan Austral (1985) bajó la inflación a ≈ 2,5% mensual en sus primeros nueve meses, pero sucumbió al déficit (Machinea, 2022). Las crisis de esta época inspiran los modelos de primera generación (Krugman): fundamentos fiscales inconsistentes con el ancla terminan en ataque especulativo. En Europa, el SME cae en 1992 (miércoles negro) y en 1993 amplía sus bandas al ±15%.</p>
<p><b>Credibilidad.</b> Si el mercado asigna probabilidad a una corrección, la devaluación esperada supera la anunciada y las tasas en pesos la incorporan.</p>
<p><b>90s.</b> El Plan Brady convierte préstamos en bonos y crea la deuda emergente como clase de activo (EMBI), con inversores atomizados y procíclicos. Debate de regímenes: la <b>visión bipolar</b> (Fischer, 2001: solo sobreviven los extremos, flotación libre o fijación dura) vs. la <b>unipolar</b> de Calvo (superfijación).</p>
<p><b>2000s.</b> La caída de la convertibilidad entierra la visión bipolar: la fijación dura también se puede atacar, y el "estabilizador automático" falla cuando aparecen cuasimonedas. Se generalizan las <b>metas de inflación con flotación</b>: Mishkin (2004) pide meta numérica pública, compromiso institucional, transparencia y rendición de cuentas.</p>
<p><b>Límites de las metas en emergentes:</b> menos ganancia con inflación ya baja; 2% es poco (shocks de oferta, peso de alimentos); el tipo de cambio importa igual. De ahí las "metas 2.0" con intervención cambiaria y la propuesta de Blanchard de metas de 4%.</p>`},
{id:"m2b",mod:2,t:"Intervención cambiaria y controles",gens:["cip","tobin"],qs:["a206","a207","a208","a209","a210"],b:`
<p>La política cambiaria activa vuelve en los 2000 por dos motivos que se mezclan: <b>prudencial</b> (estabilizar, evitar sobrerreacciones y burbujas; Cárdenas et al., 2011) y <b>mercantilista</b> (mantener la moneda subvaluada para proteger la producción). La desdolarización de los 2000 bajó el miedo al efecto balance y volvió a hacer atractiva la depreciación.</p>
<p><b>Leaning against the wind (LAW):</b> comprar cuando la moneda se aprecia y vender cuando se deprecia (Brasil 2007–09). El discurso de Bernanke de 2013 (tapering) mostró cuánto se mueven los tipos de cambio emergentes como activos financieros globales.</p>
<p><b>Taxonomía.</b> (1) Comprar o vender flujos: intervención esterilizada spot o a futuro del banco central, compras del Tesoro. (2) Encarecer los flujos: impuesto tipo Tobin, encajes no remunerados, restricciones cuantitativas (un impuesto infinito), cepo.</p>
<p><b>Cómo se ve un control.</b> En Chile (90s), un impuesto del orden de 3%. Se detecta como brecha entre el diferencial de tasas y la prima forward (violación de la paridad cubierta), o como diferencia entre el precio local de una acción y su ADR. Un impuesto de 6% permite subir 6% la tasa (o sostener 6% el tipo de cambio) sin atraer arbitraje.</p>
<div class="f">Paridad cubierta: F = S·[(1 + i)/(1 + i*)]<sup>h</sup></div>
<p><b>Medición.</b> La intervención es endógena: se vende cuando el peso se deprecia, así que la correlación simple sugiere que "vender deprecia". Corrigiendo eso, Blanchard et al. (2015) encuentran que la intervención sí reduce la depreciación.</p>`},
{id:"m2c",mod:2,t:"El costo de intervenir y las reservas",gens:["carry"],qs:["a211","a212","a213","a214"],b:`
<p>¿Cuánto cuesta apoyarse contra el viento? Levy Yeyati y Gómez (2022), para Argentina, Brasil, Corea, México, Rusia y Turquía, separan dos componentes (promedios anuales):</p>
<ul><li><b>Valuación</b> (comprar barato, vender caro): <b>+0,35%</b>.</li>
<li><b>Carry</b> (endeudarse a tasa soberana y colocar a tasa corta de EE. UU.; aproximado con EMBI + prima por plazo): <b>−0,59%</b>.</li>
<li><b>Total LAW: −0,24%</b>; como autoseguro, −0,38%.</li></ul>
<p>Conclusión: la intervención no "se paga sola", pero cuesta poco frente a los beneficios de estabilidad.</p>
<p><b>Reservas.</b> Pilares de su administración: seguridad, liquidez y rendimiento, en ese orden. Composición: oro, DEG (derechos especiales de giro), posición en el FMI y divisas. Las reservas reducen el spread soberano: en las regresiones del curso, reservas/PIB entran con signo negativo y deuda/PIB con signo positivo.</p>
<p class="key">Acumular reservas es comprar un seguro: tiene prima (el carry) y paga en las corridas.</p>`},
/* ── Módulo 3 ── */
{id:"m3a",mod:3,t:"Sustitución de moneda vs. sustitución de activos",gens:["mvp","tablita"],qs:["a301","a302","a303","a304","a305"],b:`
<p><b>Sustitución de moneda</b> (el dólar como medio de pago): la proporción de liquidez en pesos depende negativamente de la tasa en pesos y positivamente de la tasa en dólares. Con paridad descubierta, depende de la depreciación esperada. El <b>peso problem</b> explica diferenciales de tasas persistentes con tipo de cambio quieto: el mercado descuenta un evento poco probable pero grande. Más la memoria inflacionaria.</p>
<p><b>Sustitución de activos</b> (Ize y Levy Yeyati, 2003): el ahorrista elige la moneda de su cartera para minimizar el riesgo de su retorno <i>real</i>. La volatilidad real del depósito en pesos viene de la inflación; la del depósito en dólares, del tipo de cambio real.</p>
<div class="f">MVP = [Var(π) + Cov(π,s)] / [Var(π) + Var(s) + 2·Cov(π,s)]<br>con s ≈ e − π: MVP = Cov(π,e)/Var(e) = pass-through</div>
<p>Si el traslado es total, el tipo de cambio real no se mueve y el dólar es el activo sin riesgo real: domina al peso.</p>
<p><b>Implicaciones.</b> (1) Flotación + metas de inflación minimizan el incentivo a dolarizarse (menos Var π, más Var s). Bolivia hizo lo contrario: estabilizó el tipo de cambio real devaluando al ritmo de la inflación, y el dólar ganó. (2) Los activos indexados al IPC (UF chilena, UI uruguaya, CER) dominan al dólar para el ahorrista local. (3) Residentes y no residentes usan distinta unidad de cuenta: para desarrollar un mercado en moneda local hacen falta inversores institucionales locales.</p>
<p class="key">La dolarización argentina es sobre todo financiera: pesos en el bolsillo, dólares en el banco. Por eso no hubo hiperinflación a la salida de la convertibilidad.</p>`},
{id:"m3b",mod:3,t:"Efecto balance y desdolarización",gens:["balance"],qs:["a306","a307","a308","a309","a310"],b:`
<p>Empresa con activos no transables por 100, deuda en dólares por 50 y patrimonio 50. Si el dólar se duplica, la deuda pasa a 100 y el patrimonio a 0. Es el dual de la <b>deflación de deuda</b> de Fisher (1933): allí caían los precios y subía el peso real de deudas nominales; acá sube el valor de la deuda sin que suban los activos.</p>
<p>El descalce está en algún lado: o en el deudor (y se vuelve riesgo de crédito del banco) o en el banco. Aunque se limiten las posiciones abiertas, quedan el <b>riesgo de liquidez</b> (no hay prestamista de última instancia en dólares) y el de crédito.</p>
<p><b>Tres tipos de dolarización:</b> de pagos (sustitución de moneda), real (unidad de cuenta, medida por el traslado) y financiera (reserva de valor).</p>
<p><b>Herramientas para desdolarizar:</b> costos de transacción, regulación prudencial (encajes y previsiones mayores para dólares), estabilización macro y desarrollo del mercado local en moneda doméstica. Casos: Perú desdolarizó con una batería de instrumentos y metas de inflación híbridas; Bolivia, con apreciación y crawling peg; Uruguay adoptó metas pero sigue muy dolarizado.</p>`},
{id:"m3c",mod:3,t:"Dolarización oficial y convertibilidad",gens:[],qs:["a311","a312","a313","a314","a315"],b:`
<p><b>El Salvador (dolarización de jure).</b> La promesa era menor riesgo país y tasas más bajas. Comparado con vecinos, no logró spreads menores ni ventajas en tasas activas o inflación, y en 2008 su costo de financiamiento fue <i>más</i> sensible: en una crisis global el dólar se aprecia, la economía se encarece y, sin poder realinear, ajusta por cantidades. Pierde política monetaria, prestamista de última instancia y señoreaje, y es prácticamente irreversible.</p>
<p><b>Convertibilidad (1991): cuatro expectativas.</b> (1) Estabilización nominal; (2) credibilidad que traería inversión y crecimiento; (3) disciplina fiscal; (4) disciplina monetaria (no financiar al Tesoro). Se sumaban la "disciplina de mercado" y el "piloto automático": en una corrida, la base se contrae, suben las tasas y eso frena la corrida.</p>
<p><b>Resultados.</b> La estabilización fue exitosa: inflación promedio de 787% anual en los 80 a 21,4% en los 90 (incluyendo los primeros años). El crecimiento per cápita mejoró pero con más volatilidad. El financiamiento fue procíclico y, en 2001, el gobierno emitió cuasimonedas (LECOP y bonos provinciales), violando la disciplina monetaria. El descalce era mayor en los no transables. Las dos premisas económicas (disciplina y estabilizador automático) no se verificaron.</p>`},
/* ── Módulo 4 ── */
{id:"m4a",mod:4,t:"Para qué sirven los bancos y cómo se los regula",gens:[],qs:["a401","a402","a403","a404","a405"],b:`
<p>Tres roles, tres riesgos, tres respuestas regulatorias:</p>
<ul><li><b>Sistema de pagos</b> → riesgo de liquidez → cámaras compensadoras, ventanilla de liquidez del banco central.</li>
<li><b>Agente de inversión</b> (selecciona y monitorea deudores) → problema de agencia: el accionista tiene una opción (gana el upside, el depositante paga el downside) y le conviene el riesgo excesivo → <b>requisitos de capital</b>.</li>
<li><b>Transformación de plazos</b> → corridas (Diamond-Dybvig) → prestamista de última instancia y seguro de depósitos.</li></ul>
<p><b>Basilea.</b> I (1988): capital mínimo sobre activos ponderados por riesgo. II (2004): tres pilares (capital, supervisión, disciplina de mercado) y modelos internos. III (2010), tras la crisis: más y mejor capital y dos ratios de liquidez, <b>LCR</b> (cobertura de liquidez de corto plazo) y <b>NSFR</b> (fondeo estable neto), ambos ≥ 1.</p>
<p><b>Competencia y riesgo.</b> Keeley (1990): más competencia erosiona el valor de la licencia bancaria (franchise value); con menos que perder, los bancos toman más riesgo.</p>`},
{id:"m4b",mod:4,t:"Racionamiento de crédito y transmisión monetaria",gens:["sw"],qs:["a406","a407","a408","a409","a410"],b:`
<p><b>Stiglitz-Weiss (1981): selección adversa.</b> Todos los proyectos tienen igual retorno esperado y, pero distinto riesgo θ (que solo conoce el deudor). Con un contrato de tasa R y colateral C, piden prestado los que tienen θ ≥ θ*:</p>
<div class="f">θ* = (π̄ + R − y)/(R − C)   y   ∂θ*/∂R &gt; 0</div>
<p>Subir la tasa espanta a los mejores deudores: la cartera empeora. El beneficio del banco puede alcanzar un máximo antes de igualar oferta y demanda: hay <b>racionamiento</b>, exceso de demanda de crédito que no se resuelve con precio.</p>
<p><b>Screening con colateral:</b> un menú (tasa alta sin colateral / tasa baja con colateral). El deudor riesgoso no quiere arriesgar colateral; el seguro sí. Así se autoseleccionan.</p>
<p><b>Canales de transmisión</b> de la tasa: tasa de interés (costo del capital), precios de activos (q de Tobin, riqueza), <b>crédito</b> (préstamos bancarios y hoja de balance: la prima de financiamiento externo), tipo de cambio, flujo de caja, nivel de precios inesperado y liquidez de los hogares. El <b>acelerador financiero</b> de Bernanke: un shock deteriora balances, sube la prima de financiamiento externo y amplifica el ciclo. En 2008, los spreads subieron más de lo que bajó la tasa de política.</p>`},
{id:"m4c",mod:4,t:"Emergentes y ciclo financiero global",gens:["pd"],qs:["a411","a412","a413","a414","a415"],b:`
<p><b>¿Qué es un emergente?</b> La definición práctica es tautológica: un país es emergente si está en los índices emergentes (EMBI, MSCI EM).</p>
<p><b>Globalización financiera.</b> De jure (índice Chinn-Ito de apertura legal) vs. de facto (stocks de activos y pasivos externos, Lane y Milesi-Ferretti). No coinciden: Chile tenía controles en los 90 y estaba muy integrado de hecho.</p>
<p><b>¿Sirvió?</b> Prasad, Rogoff y Wei (2007) encuentran beneficios escasos: la integración no suavizó el consumo (su beta respecto del producto sigue cerca de 1).</p>
<div class="f">PD<sub>equity</sub> = FEA/(FEA + capitalización − FEL)</div>
<p>Mide cuánto de la riqueza accionaria de los residentes está afuera; valores bajos = home bias.</p>
<p><b>Exceso de correlación.</b> El primer componente principal explica 36% de los retornos accionarios emergentes en 2000–04 y 62% antes de Lehman. <b>Paradoja de la diversificación:</b> cuanto más se diversifica globalmente, más correlacionados quedan los mercados, y menos sirve diversificar. Los ETF agravan el efecto benchmark: ≈ 20% de la capitalización emergente; más participación de ETF, mayores betas globales (Converse, Levy Yeyati y Williams).</p>`},
/* ── Módulo 5 ── */
{id:"m5a",mod:5,t:"¿Por qué pagan los países?",gens:[],qs:["a501","a502","a503","a504","a505","a506"],b:`
<p>Los defaults vienen en olas que siguen a expansiones del crédito externo (1870s, 1930s, 1980s, fines de los 90). Las crisis cuestan producto: según distintos estudios, varios puntos acumulados en los años siguientes.</p>
<p><b>Voluntad vs. capacidad de pago; iliquidez vs. insolvencia.</b> Japón, con deuda de ≈ 225% del PIB, paga tasas bajísimas: la deuda alta no alcanza para explicar el default.</p>
<p><b>Por qué pagan:</b></p>
<ul><li><b>Reputación</b> (Eaton-Gersovitz, 1981): el que no paga pierde acceso al crédito. Requiere coordinación de acreedores (Club de Londres).</li>
<li><b>Sanciones</b> (Bulow-Rogoff, 1989): embargos, cañoneras ayer, Fragata Libertad y holdouts hoy.</li>
<li><b>Costo económico del default</b> (Dooley, 2000): los acreedores diseñan contratos que lo maximizan: cross-default, equal sharing, pari passu, cláusulas de unanimidad (lo opuesto a las cláusulas de acción colectiva).</li></ul>
<p><b>Qué no cuadra.</b> La teoría supone mercados anticíclicos y defaults oportunistas. En la práctica los mercados son procíclicos y los defaults responden a incapacidad. Levy Yeyati y Panizza (2011), con datos trimestrales: el producto cae <i>antes</i> del default y crece levemente después; el default marca el piso, no el inicio. (En Argentina la caída anual de 2002 es arrastre estadístico de 2001.)</p>
<p class="key">Los gobiernos defaultean tarde: comparan costos políticos, no económicos. Riesgo moral institucional a costa del contribuyente local.</p>`},
{id:"m5b",mod:5,t:"Baker, Brady y las reestructuraciones",gens:[],qs:["a507","a508","a509","a510","a511"],b:`
<p><b>Stocks vs. flujos.</b> Un problema de stock (deuda impagable) compromete la solvencia y requiere quita o transferencia neta. Un problema de flujo (falta de liquidez) requiere financiamiento durante el ajuste. Refinanciar un problema de stock no lo resuelve.</p>
<p><b>Plan Baker (1985):</b> reprogramación y dinero fresco, sin quita (para que los bancos no reconocieran pérdidas). Resultado: <b>resaca de deuda</b> (debt overhang: la deuda es impuesto futuro, inhibe la inversión) y la "década perdida".</p>
<p><b>Plan Brady (1989):</b> acepta la quita. Convierte préstamos en bonos negociables: <b>Par</b> (sin quita de capital, tasa fija baja) y <b>Discount</b> (con quita, tasa flotante); cupones step-up que posponen la carga; principal garantizado con bonos cupón cero del Tesoro de EE. UU. Crea la deuda emergente como clase de activo.</p>
<p><b>Después:</b> el FMI propone un mecanismo de reestructuración soberana (SDRM) que no prospera; se generalizan las <b>cláusulas de acción colectiva</b> (una mayoría calificada obliga a todos). Uruguay 2003: reperfilamiento voluntario y temprano. Argentina 2005/2010: reestructuración después del default formal, con holdouts.</p>`},
{id:"m5c",mod:5,t:"Corridas: Diamond-Dybvig",gens:["dd"],qs:["a512","a513","a514","a515"],b:`
<p>Dos depositantes ponen ½ cada uno. El banco invierte en un proyecto que vale <b>L &lt; 1</b> si se liquida en t = 1 y <b>R &gt; 1</b> en t = 2. El depósito paga ½ al que retira en t = 1.</p>
<table><tr><th></th><th>El otro no corre</th><th>El otro corre</th></tr><tr><td>No corro</td><td>R/2</td><td>L − ½</td></tr><tr><td>Corro</td><td>½</td><td>L/2</td></tr></table>
<p>Dos equilibrios de Nash: nadie corre (eficiente) o todos corren (ineficiente). La corrida es una <b>profecía autocumplida</b> que puede tumbar a un banco solvente. ¿Por qué correría alguien? Porque R/2 se volvió menos atractivo o, sobre todo, por información imperfecta: nadie quiere ser el último.</p>
<p><b>Remedios:</b> suspensión de la convertibilidad (impopular), banca angosta (narrow banking, con sus contraindicaciones), seguro de depósitos y, detrás, un <b>prestamista de última instancia</b>.</p>
<p><b>En dólares:</b> el banco central no imprime dólares. Puede acumular un colchón, pero paga carry (endeudarse a tasa soberana para colocar a tasa baja). Con dolarización de jure o de facto se pierde el prestamista de última instancia. La versión soberana es el sudden stop.</p>`},
/* ── Módulo 6 ── */
{id:"m6a",mod:6,t:"Gestión de deuda: costo, riesgo y dinámica",gens:["debt"],qs:["a601","a602","a603","a604","a605"],b:`
<p><b>Objetivo:</b> cubrir las necesidades de financiamiento al menor costo posible en el mediano plazo, con un nivel prudente de riesgo. Es un problema de costo-riesgo, no de minimizar la tasa de hoy.</p>
<p><b>Riesgos:</b> de tasa de interés (proxy: % a tasa variable, tiempo promedio de refijación), de refinanciamiento (vencimientos de corto plazo, vida promedio), cambiario (% en moneda extranjera), de liquidez y de liquidación.</p>
<p><b>Restricciones:</b> mercados poco profundos (trade-off entre plazo y moneda: largo en dólares o corto en pesos), economías dolarizadas, países de bajos ingresos (crédito concesional) y dolarizados oficialmente.</p>
<p><b>Marco MTDS</b> (FMI-Banco Mundial): estrategia de mediano plazo en 8 pasos, de objetivos y costos/riesgos de la cartera actual a la elección de estrategia. Colombia usa el valor presente medio del servicio como costo y el CVaR como riesgo, con límite de concentración de vencimientos.</p>
<div class="f">Δb = d + [(r − g)/(1 + g)]·b<br>superávit que estabiliza: s* = [(r − g)/(1 + g)]·b</div>
<p>Deuda (stock) ≠ déficit (flujo). Se estabiliza con superávit primario o con g &gt; r. Eichengreen y Panizza: solo 3 casos de superávits de 5% del PIB sostenidos 10 años.</p>`},
{id:"m6b",mod:6,t:"Perímetro, pasivos contingentes y hoja de balance",gens:[],qs:["a606","a607","a608","a609","a610"],b:`
<p><b>Perímetro.</b> ¿Qué deuda contar? Gobiernos subnacionales, banco central, empresas públicas, tenencias cruzadas entre organismos; bruta vs. neta.</p>
<p><b>Pasivos contingentes</b> ("esqueletos en el placard"): garantías, rescates bancarios, juicios, desastres naturales, asociaciones público-privadas. Bova et al. (2016), 80 países 1990–2014: los del sector financiero son los más caros, en promedio ≈ 9,7% del PIB cuando se materializan. El descalce privado masivo es un pasivo contingente del Estado.</p>
<p><b>Enfoque de hoja de balance</b> (Nueva Zelanda, 1989): mirar activos y pasivos del sector público, no solo la deuda. Balance actuarial = valor presente esperado de (ingresos − egresos − costos operativos) + reservas.</p>
<p><b>Instrumentos contingentes:</b> bonos atados al PIB, bonos catastróficos, deuda atada a commodities, CoCos: pagan menos en los malos estados del mundo. <b>Deuda ESG:</b> bonos verdes, sociales, sostenibles (uso de fondos) y vinculados a la sostenibilidad (el cupón depende de metas, SPT).</p>
<p><b>América Latina en los 2000:</b> los ratios de deuda externa y en moneda extranjera dibujan una "pipa de Nike" (caen y vuelven a subir); los plazos se alargan; salto de deuda en 2020.</p>`},
{id:"m6c",mod:6,t:"El prestamista de última instancia internacional",gens:[],qs:["a611","a612","a613","a614","a615"],b:`
<p><b>Principios de Bagehot (1873):</b> prestar <b>mucho</b>, en forma <b>automática</b>, a tasa de <b>penalidad</b> y contra <b>buen colateral</b>.</p>
<p><b>¿Es el FMI un prestamista de última instancia?</b> Cumple "mucho" y "tasa de penalidad", pero no "automático": evalúa, pide acciones previas y llega tarde. No tiene colateral (lo reemplaza la condicionalidad) y asume riesgo de crédito. Los únicos que pueden actuar como tales son los emisores de monedas de reserva (Fed, BCE, BoJ, China), con swaps para pocos países.</p>
<p><b>Menú del FMI:</b> Stand-By y Servicio Ampliado (condicionales, lentos); <b>Línea de Crédito Flexible</b> (precalificación: México, Colombia, Chile, Perú); Línea de Precaución y Liquidez; Instrumento de Financiamiento Rápido (automático pero chico); emisión de DEG.</p>
<p><b>Argentina 2001:</b> el BCRA asiste con adelantos y redescuentos a bancos que pierden depósitos, dentro de lo que permite la caja de conversión.</p>
<p class="key">Sin prestamista internacional, un emergente enfrenta corridas à la Diamond-Dybvig: es el problema irresuelto de la arquitectura financiera posterior a Bretton Woods.</p>`},
/* ── Módulo 7 ── */
{id:"m7a",mod:7,t:"Argentina 2001: auge y caída de la convertibilidad",gens:[],qs:["a701","a702","a703","a704","a705"],b:`
<p><b>Principio de Ana Karenina:</b> las crisis exitosas se parecen; cada fracaso combina sus propias causas. Para 2001: dólar fuerte, caída de términos de intercambio, crisis rusa de 1998 (sudden stop), devaluación del real en 1999, ruptura de la Alianza, deuda en dólares y, al final, el retiro del FMI en diciembre de 2001 (Perry y Servén, 2002).</p>
<ul><li><b>1991–98:</b> crecimiento promedio 6,4%. El Tequila (1995) se lleva ≈ 20% de los depósitos y se supera con ayuda del FMI. 1996 era el momento para salir ordenadamente.</li>
<li><b>2000:</b> renuncia el vicepresidente Chacho Álvarez; el EMBI pasa de ≈ 650 a más de 1.000 pb. "Blindaje" para cubrir necesidades de US$ 22 mil millones.</li>
<li><b>Marzo 2001:</b> López Murphy anuncia un recorte de ≈ $4.500 millones y renuncia; salen US$ 5.500 millones de depósitos.</li>
<li><b>Vuelve Cavallo:</b> plan de competitividad, impuesto al cheque, reforma de la carta orgánica del BCRA, bono patriótico.</li>
<li><b>Megacanje (junio):</b> 46 bonos, ≈ US$ 29.500 millones, a tasas de ≈ 15%, difiriendo ≈ US$ 16.000 millones de vencimientos más allá de 2005: alivio de flujo a costo de stock.</li>
<li><b>Julio:</b> Ley de Déficit Cero (recorte de 13% en salarios y jubilaciones); el FMI agrega US$ 8.000 millones. <b>Noviembre:</b> canje local por préstamos garantizados (≈ US$ 40.000 millones a ≈ 7%). Diciembre: corralito, default, devaluación en enero de 2002.</li></ul>
<p>Los indicadores prudenciales bancarios lucían sanos hasta el final: capital/activos ponderados ≈ 21% en 2000. El riesgo era sistémico (moneda), no idiosincrático.</p>`},
{id:"m7b",mod:7,t:"La crisis global de 2008: cuatro causas",gens:[],qs:["a706","a707","a708","a709","a710","a711"],b:`
<p>Las causas se entrelazan; no hay que buscar una sino la combinación.</p>
<p><b>1. Monetaria: dinero fácil.</b> La <b>Gran Moderación</b> (desde mediados de los 80, baja volatilidad de inflación y producto: se bajaron las dos a la vez, no hubo movimiento sobre la curva de Taylor). Tres lecturas: cambio estructural (just-in-time, tecnología), buena suerte (sin shocks petroleros) o mejor política (fin de la "hiperactividad real" de los 70). Con inflación baja, la Fed no subió tasas aunque los activos se inflaban: apunta a precios de bienes, no de activos. La <b>teoría Maradona</b> (Mervyn King): el mercado reacciona a lo que espera que haga el banco central. El <b>empacho de ahorros</b>: China y los exportadores de commodities ahorran en activos de reserva estadounidenses y aplanan la parte larga de la curva.</p>
<p><b>2. Prudencial.</b> Un regulador prescindente (Greenspan, objetivista) y la confianza en Basilea, ratings y autorregulación de los grandes bancos.</p>
<p><b>3. Ingeniería financiera.</b> Securitización: hipotecas (prime, jumbo, Alt-A, subprime, NINJA) empaquetadas en MBS y CDO por tramos (equity, mezzanine, senior). Funciona si la correlación entre defaults es baja; en una crisis sistémica la correlación sube y todos los tramos caen juntos: diversificación ilusoria. Agencias de calificación con conflicto (paga el emisor) y AAA tratados igual por Basilea.</p>
<p><b>4. Política.</b> Rajan (<i>Fault Lines</i>): la tasa de propietarios se estanca cuando globalización y tecnología golpean a la clase media; el subprime reemplaza al crédito hipotecario tradicional en lugar de admitir que el sueño de la casa propia no era para todos.</p>
<p><b>Cisne negro vs. rey dragón.</b> El cisne negro está fuera de la distribución y exculpa al decisor; el rey dragón estaba en el sistema pero se lo dejó afuera al simplificar el modelo. 2008 fue un rey dragón: predecible.</p>`},
{id:"m7c",mod:7,t:"Respuesta, lecciones y planes de estabilización",gens:[],qs:["a712","a713","a714","a715","a716"],b:`
<p><b>Respuesta.</b> La crisis aguda arranca con Lehman (septiembre 2008). Bernanke, estudioso de los años 30 (cuando la Fed hizo lo contrario), lleva la tasa a cero y, como los spreads no bajaban, compra riesgo directamente: TAF, TSLF, facilidades para commercial paper y fondos de money market, compras de títulos de las GSE (Fannie Mae, Freddie Mac), préstamo a AIG y compra de Treasuries (QE). El G20 de Londres (2009) coordina tasas cero, QE y estímulo fiscal.</p>
<p><b>Lecciones de 2008 para la región:</b> pocas y genéricas: los bancos latinoamericanos tenían poca exposición a estructurados. No fue el boom de crédito sino el de securitización.</p>
<p><b>Lecciones de las crisis emergentes para el mundo:</b> todas fueron <b>crisis de moneda</b>: posición neta deudora en dólares de corto plazo + corrida + efecto balance sin prestamista en dólares = corrida autovalidada aun sin problema de solvencia. Los indicadores microprudenciales no avisan (Argentina 2000 parecía un paciente sano). La resolución exige separar stock (quita) de flujo (financiamiento y ajuste).</p>
<p><b>¿Por qué crecen las economías tras devaluar?</b> No tanto por competitividad: Gluzmann y Guzmán (2011) no encuentran más exportaciones ni menos importaciones reales con moneda subvaluada, sino más ahorro e inversión, por la caída del salario real y la licuación de deudas (pesificación): un "Díaz Alejandro en reversa", una transferencia regresiva de riqueza.</p>
<p><b>Planes de estabilización en Argentina:</b> Austral (1985) y Primavera (1988; los handouts dicen 1987): anclas cambiarias que caen por el déficit; Convertibilidad (1991): ancla dura por ley; devaluación compensada (2002): salida con pesificación asimétrica y compensación a los bancos; metas de inflación (2016): flotación con meta, abandonada tras la corrida cambiaria de 2018.</p>`},
/* ── Módulo 8 ── */
{id:"m8a",mod:8,t:"Cripto y stablecoins",gens:["stable"],qs:["a801","a802","a803","a804","a805"],b:`
<p><b>Criptoactivos:</b> activos digitales emitidos en forma privada con criptografía y registros distribuidos (DLT): la red valida por consenso y nadie puede alterar el registro solo. Según FINMA, tres tipos de token: <b>de pago</b> (criptomonedas), <b>de utilidad</b> (acceso a un servicio en blockchain) y <b>de activos</b> (deuda o participaciones: security tokens).</p>
<p><b>Sin respaldo</b> (Bitcoin, 2009): su valor depende de consensos colectivos frágiles. Hay unas 15.000 criptomonedas, pero las 20 principales concentran 90% de la capitalización (pico ≈ US$ 3 billones en 2021).</p>
<p><b>Stablecoins:</b> (1) <b>algorítmicas</b>, que defienden la paridad con contratos inteligentes y otros cripto, cerca de un Ponzi (Terra/Luna); (2) <b>custodiales</b>, que funcionan como caja de conversión con reservas líquidas.</p>
<p><b>Dos condiciones para ser estables:</b> (1) respaldo real y verificable (las dudas sobre Tether revelaron que menos de la mitad estaba en activos líquidos de alta calidad); (2) que los depósitos <b>no se presten</b>: si se prestan, se multiplican sobre las mismas reservas y quedan expuestos a una corrida, como los argendólares de 2001.</p>
<p><b>Trilema de Buterin</b> (escalabilidad): una cadena no puede ser descentralizada, segura y escalable a la vez. Un trilema mundelliano, pero criptográfico. Uso en pagos fuera del ecosistema: marginal, salvo remesas.</p>`},
{id:"m8b",mod:8,t:"CBDC: qué son y cómo se diseñan",gens:[],qs:["a806","a807","a808","a809","a810"],b:`
<p><b>CBDC:</b> pasivo digital del banco central, denominado en la unidad de cuenta nacional. No es una cripto privada: su valor es el de la moneda nacional.</p>
<p><b>Cuatro decisiones de diseño:</b></p>
<ul><li><b>Universalidad:</b> minorista (acceso general) o mayorista (entre instituciones); doméstica o transfronteriza. Según el Atlantic Council, 52% de las iniciativas son minoristas. Suiza considera que una minorista no compensa sus riesgos.</li>
<li><b>Anonimato:</b> intrínseco al efectivo; en una CBDC es una decisión. Ningún banco central considera una totalmente anónima (lavado, terrorismo); hay propuestas de anonimato para montos bajos con límites.</li>
<li><b>Rol del banco central y del sector privado</b> (Auer et al., 2020): <b>directa</b> (el banco central lleva cuentas y pagos), <b>híbrida</b> (derecho directo contra el banco central, pagos operados por intermediarios; la preferida y la usada por China y el Caribe) e <b>indirecta o sintética</b> (proveedores con 100% de encaje en el banco central: no es estrictamente CBDC porque el derecho es contra el proveedor).</li>
<li><b>Remuneración:</b> posible, pero la aleja del billete. Ninguna CBDC vigente paga interés; China no la remunera porque la piensa como M0.</li></ul>
<p class="key">Acceso general + anónima + sin interés se parece al efectivo; cuanto más se aleja de eso, más se parece a un depósito digital.</p>`},
{id:"m8c",mod:8,t:"CBDC: para qué, riesgos y casos",gens:[],qs:["a811","a812","a813","a814","a815","a816"],b:`
<p><b>Motivaciones</b> (encuesta BIS a 86 bancos centrales): sistemas de pagos (en todos lados), estabilidad financiera, inclusión financiera (sobre todo emergentes) y política monetaria (en declive en avanzados).</p>
<ul><li><b>Política monetaria:</b> una CBDC remunerada transmitiría la tasa a todos y sería un piso para las tasas; permitiría tasas negativas efectivas (el billete no se puede gravar). Pero si la moneda es débil, una CBDC no frena la dolarización: el problema es macro, no tecnológico.</li>
<li><b>Estabilidad financiera:</b> riesgo de <b>desintermediación</b> (compite con los depósitos, que son el fondeo más estable) y de <b>corridas digitales</b> más rápidas. Mitigación: topes de tenencia o de transacción. En ciertas condiciones, la competencia podría subir la tasa de depósitos y aumentar la intermediación.</li>
<li><b>Pagos:</b> los sistemas de pago rápido logran casi lo mismo. <b>PIX</b> (Brasil, 2020): gratis entre personas, ≈ 0,2% a comercios, más de 150 millones de usuarios en dos años, sin ser CBDC. Lo distintivo de una CBDC es la <b>programabilidad</b>.</li>
<li><b>Inclusión:</b> limitada por conectividad y habilidades digitales; puede requerir modos fuera de línea y tarjetas.</li></ul>
<p><b>Casos:</b> Sand Dollar (Bahamas, octubre 2020, la primera; solo pagos locales y fuera de línea), DCash (Caribe Oriental, 2021; interrumpida ≈ 2 meses por un certificado vencido), e-Naira (Nigeria, 2021, tras prohibir cripto), JAM-DEX (Jamaica, 2022, híbrida), e-CNY (China, piloto 2021, dos niveles; mBridge mayorista con el BIS), euro digital (fase de preparación desde noviembre de 2023). Ecuador lanzó dinero electrónico en 2014 y lo cerró en 2017. Interés: de 35 países en 2020 a 105 en diciembre de 2022; solo 11 lanzaron.</p>`}];

/* Banco de preguntas conceptuales (propias). k: índice de la correcta. */
const TFI_BANK=[
/* M1 */
{id:"a101",mod:1,t:"Fisher y tasas",q:"Según la teoría con precios rígidos, una expansión monetaria debería hacer que la curva de tasas:",o:["Rote: bajan las tasas cortas y suben (o bajan menos) las largas","Se desplace en paralelo hacia arriba","Se desplace en paralelo hacia abajo","No cambie: el dinero es neutral"],k:0,e:"El efecto liquidez baja la tasa real corta; la mayor inflación esperada futura sostiene las largas: la curva se empina."},
{id:"a102",mod:1,t:"Fisher y tasas",q:"¿Qué encontraron Cook y Hahn (1989) al regresar tasas de mercado contra la tasa de la Fed?",o:["Que toda la curva se mueve en la misma dirección que la tasa de la Fed","Que las tasas largas se mueven en sentido contrario","Que solo responden las tasas a 30 años","Que no hay relación significativa"],k:0,e:"Desplazamiento paralelo, no rotación: contradice la predicción simple de la teoría."},
{id:"a103",mod:1,t:"Fisher y tasas",q:"La explicación del resultado de Cook y Hahn que se discute en el curso es:",o:["Información asimétrica: el mercado infiere que la Fed ve menos inflación cuando baja la tasa","Que la Fed controla directamente las tasas largas","Que las expectativas de inflación son fijas","Que la prima por plazo es siempre cero"],k:0,e:"Romer y Romer (2000): la Fed tiene mejor información; su movimiento es una señal y el mercado corrige su inflación esperada."},
{id:"a104",mod:1,t:"Fisher y tasas",q:"En M/P = L(i, Y), si sube la tasa nominal y nada más cambia:",o:["Cae la demanda real de dinero, y con M dado sube el nivel de precios","Sube la demanda de dinero","El nivel de precios baja","No pasa nada con P"],k:0,e:"L es decreciente en i (costo de oportunidad de tener dinero). Menor L con M dado ⇒ mayor P."},
{id:"a105",mod:1,t:"Regla de Taylor",q:"En la regla de Taylor original (1993), si la inflación sube 1 pp sobre la meta y el producto no cambia, la tasa nominal sube:",o:["1,5 pp","0,5 pp","1 pp","2 pp"],k:0,e:"Sube 1 por el término π y 0,5 por el desvío de la meta: 1,5. La tasa real sube 0,5 (principio de Taylor)."},
{id:"a106",mod:1,t:"Regla de Taylor",q:"¿Qué representa la curva de Taylor?",o:["El trade-off entre volatilidad de la inflación y volatilidad del producto","La relación entre tasa nominal e inflación","La curva de Phillips de largo plazo","La curva de rendimientos de los bonos del Tesoro"],k:0,e:"Cada ponderación de la regla elige un punto: más peso a la inflación, menos volatilidad nominal y más real."},
{id:"a107",mod:1,t:"Regla de Taylor",q:"El índice de condiciones monetarias (ICM = i − φ·e) supone implícitamente que:",o:["Una depreciación es expansiva, como una baja de tasa","Una depreciación es contractiva","El tipo de cambio no afecta la demanda","La tasa no afecta la demanda"],k:0,e:"Resta la depreciación como si aflojara las condiciones. En emergentes dolarizados suele ser al revés."},
{id:"a108",mod:1,t:"Regla de Taylor",q:"¿Por qué el ICM funciona mal en muchas economías emergentes?",o:["Porque con dolarización financiera la depreciación contrae (efecto balance) y el traslado a precios es alto","Porque no tienen tasa de política","Porque el tipo de cambio es siempre fijo","Porque la inflación es siempre baja"],k:0,e:"La depreciación deteriora balances endeudados en dólares y sube precios: no es un estímulo limpio."},
{id:"a109",mod:1,t:"Tipo de cambio y traslado",q:"¿Qué métrica corresponde al tipo de cambio como unidad de cuenta?",o:["El pass-through a precios","El tipo de cambio real multilateral","La correlación con el EMBI","La paridad de poder adquisitivo absoluta"],k:0,e:"Si precios y salarios se fijan en dólares, la devaluación se traslada rápido: eso mide el pass-through."},
{id:"a110",mod:1,t:"Tipo de cambio y traslado",q:"¿Qué métrica corresponde al tipo de cambio como activo financiero?",o:["Su correlación con el riesgo país y con las tasas de la Fed","El pass-through","El tipo de cambio real multilateral","El saldo comercial"],k:0,e:"Como activo, el dólar se mueve con el ciclo financiero global y el apetito por riesgo."},
{id:"a111",mod:1,t:"Tipo de cambio y traslado",q:"Valores típicos de pass-through según el curso:",o:["5–10% con inflación baja; más de 50% con inflación alta","Siempre cerca de 100%","Siempre cerca de 0%","Más alto con inflación baja"],k:0,e:"La memoria inflacionaria e indexación al dólar elevan el traslado; una meta creíble lo baja."},
{id:"a112",mod:1,t:"Tipo de cambio y traslado",q:"Un banco central emergente sube la tasa cuando salta el dólar. La motivación más consistente con el curso es:",o:["Contener el traslado a precios y la dolarización de carteras","Enfriar la demanda agregada por la depreciación expansiva","Mejorar la competitividad","Bajar el riesgo país por definición"],k:0,e:"Responde al dólar como unidad de cuenta y activo, no a un efecto de demanda."},
{id:"a113",mod:1,t:"Trilema y regímenes",q:"Una caja de conversión con libre movilidad de capitales resigna:",o:["La política monetaria autónoma","La estabilidad cambiaria","La movilidad de capitales","Nada: el trilema no aplica"],k:0,e:"Elige estabilidad + movilidad: la emisión queda atada a los dólares que entran."},
{id:"a114",mod:1,t:"Trilema y regímenes",q:"¿Qué resignaba el sistema de Bretton Woods?",o:["La libre movilidad de capitales","La estabilidad cambiaria","La autonomía monetaria","El patrón dólar"],k:0,e:"Tipos fijos ajustables y autonomía, con controles de capital."},
{id:"a115",mod:1,t:"Trilema y regímenes",q:"Diferencia clave entre un tipo de cambio fijo y una caja de conversión:",o:["En la caja, la emisión es endógena a la entrada de divisas; en el fijo puede haber emisión autónoma","En la caja el tipo de cambio flota","En el fijo no hay reservas","No hay diferencia"],k:0,e:"La caja prohíbe emitir sin respaldo; el fijo convencional puede esterilizar o financiar al Tesoro."},
{id:"a116",mod:1,t:"Trilema y regímenes",q:"Según la teoría tradicional, conviene fijar cuando predominan:",o:["Los shocks nominales (de demanda de dinero)","Los shocks de términos de intercambio","Los shocks de productividad","Los shocks reales en general"],k:0,e:"Con un fijo, la oferta de dinero se ajusta sola a la demanda; flotar sirve para los shocks reales."},
{id:"a117",mod:1,t:"Trilema y regímenes",q:"Edwards y Levy Yeyati (2003) encuentran que los regímenes rígidos:",o:["Amplifican los shocks de términos de intercambio, más los negativos, y crecen menos","Amortiguan los shocks reales","Crecen más que los flexibles","No difieren de los flexibles"],k:0,e:"Sin el colchón del tipo de cambio, el ajuste es por cantidades."},
/* M2 */
{id:"a201",mod:2,t:"Credibilidad cambiaria",q:"Una tablita funciona como ancla si:",o:["Los agentes miran el dólar para fijar precios y creen la pauta anunciada","El tipo de cambio flota libremente","No hay indexación","El banco central financia al Tesoro"],k:0,e:"Si no se cree o el déficit se financia con emisión, la pauta no ancla."},
{id:"a202",mod:2,t:"Credibilidad cambiaria",q:"¿Por qué fracasaron las tablitas y el Plan Austral según el curso?",o:["Por déficits fiscales financiados con emisión, inconsistentes con el ancla","Porque la inflación no bajó al principio","Por exceso de reservas","Por falta de controles de precios"],k:0,e:"El Austral bajó la inflación a ≈ 2,5% mensual al inicio; cayó por lo fiscal (Machinea, 2022)."},
{id:"a203",mod:2,t:"Regímenes en el tiempo",q:"La visión bipolar de los regímenes cambiarios (Fischer, 2001) sostiene que:",o:["Solo son sostenibles la flotación libre y la fijación dura","Solo es sostenible la fijación dura","Los regímenes intermedios son los mejores","Hay que dolarizar"],k:0,e:"Los intermedios eran vulnerables a ataques. Calvo, en cambio, proponía la superfijación (unipolar)."},
{id:"a204",mod:2,t:"Regímenes en el tiempo",q:"¿Qué golpeó la visión bipolar a inicios de los 2000?",o:["La caída de la convertibilidad argentina: la fijación dura también podía caer","La crisis de 2008","El éxito de las tablitas","La crisis del SME de 1992"],k:0,e:"Además, las cuasimonedas desarmaron el estabilizador automático."},
{id:"a205",mod:2,t:"Metas de inflación",q:"¿Cuál NO es una limitación de las metas de inflación en emergentes mencionada en el curso?",o:["Que con metas el tipo de cambio deja de importar","Que una meta de 2% puede ser demasiado baja","Que la ganancia es menor con inflación ya baja","Que los shocks de oferta y alimentos pesan mucho"],k:0,e:"Al revés: el tipo de cambio sigue importando, por eso surgen las metas 2.0 con intervención."},
{id:"a206",mod:2,t:"Intervención",q:"Los dos motivos del regreso de la política cambiaria activa son:",o:["Prudencial (estabilizar) y mercantilista (moneda subvaluada)","Fiscal y monetario","Recaudatorio y de reservas","Comercial y arancelario"],k:0,e:"No son excluyentes: la desdolarización bajó el miedo a depreciar y revivió el motivo mercantilista."},
{id:"a207",mod:2,t:"Intervención",q:"Un encaje no remunerado sobre los capitales que entran es, en la taxonomía del curso:",o:["Una forma de encarecer los flujos","Una intervención esterilizada","Una compra del Tesoro","Una regla de Taylor"],k:0,e:"Equivale a un impuesto tipo Tobin."},
{id:"a208",mod:2,t:"Paridad cubierta y controles",q:"¿Cómo se detecta empíricamente que un control de capitales es efectivo?",o:["Por una brecha persistente entre el diferencial de tasas y la prima forward","Porque el tipo de cambio queda fijo","Porque sube el EMBI","Porque bajan las reservas"],k:0,e:"Sin controles, el arbitraje cierra la paridad cubierta. También se ve en la brecha precio local/ADR."},
{id:"a209",mod:2,t:"Intervención",q:"La correlación simple entre ventas de reservas y depreciación suele ser positiva porque:",o:["La intervención es endógena: se vende cuando el peso ya se está depreciando","Vender reservas deprecia la moneda","Los datos están mal medidos siempre","El banco central compra cuando se deprecia"],k:0,e:"Corrigiendo esa endogeneidad, Blanchard et al. (2015) encuentran que la intervención reduce la depreciación."},
{id:"a210",mod:2,t:"Intervención",q:"El tapering de Bernanke (2013) ilustró que:",o:["Los tipos de cambio emergentes se mueven como activos financieros globales","La Fed no afecta a los emergentes","La paridad cubierta siempre se cumple","Las reservas son inútiles"],k:0,e:"El solo anuncio de reducir compras depreció monedas emergentes."},
{id:"a211",mod:2,t:"Costo de la intervención",q:"En Levy Yeyati y Gómez (2022), el resultado promedio del leaning against the wind fue:",o:["Ganancia de valuación +0,35%, carry −0,59%, total −0,24%","Ganancia neta de +1%","Pérdida neta de −5%","Valuación negativa y carry positivo"],k:0,e:"Comprar barato y vender caro no alcanza para cubrir el costo de financiar las reservas."},
{id:"a212",mod:2,t:"Costo de la intervención",q:"El costo de carry de las reservas se aproxima con:",o:["EMBI + prima por plazo de los Treasuries","La inflación local","La tasa de política local","El cupón de los bonos Brady"],k:0,e:"El país se financia a tasa soberana y coloca a tasa corta de EE. UU."},
{id:"a213",mod:2,t:"Reservas",q:"Orden de prioridad en la administración de reservas:",o:["Seguridad, liquidez, rendimiento","Rendimiento, liquidez, seguridad","Liquidez, rendimiento, seguridad","Rendimiento primero"],k:0,e:"Son un seguro: primero que estén y se puedan usar."},
{id:"a214",mod:2,t:"Reservas",q:"En las regresiones de spread soberano del curso, reservas/PIB y deuda/PIB entran:",o:["Reservas con signo negativo y deuda con signo positivo","Ambas positivas","Ambas negativas","Reservas positiva y deuda negativa"],k:0,e:"Más reservas bajan el riesgo; más deuda lo sube."},
/* M3 */
{id:"a301",mod:3,t:"Dolarización",q:"La sustitución de moneda se refiere al uso del dólar como:",o:["Medio de pago","Reserva de valor","Unidad de cuenta","Activo de reserva del banco central"],k:0,e:"La sustitución de activos (dolarización financiera) es como reserva de valor."},
{id:"a302",mod:3,t:"Dolarización financiera",q:"En el modelo de Ize y Levy Yeyati, la proporción en dólares de la cartera de mínima varianza es igual a:",o:["El pass-through: Cov(π,e)/Var(e)","La tasa en dólares sobre la tasa en pesos","El déficit fiscal sobre el PIB","Uno menos el encaje"],k:0,e:"Con s ≈ e − π, la MVP es el beta de la inflación sobre la devaluación."},
{id:"a303",mod:3,t:"Dolarización financiera",q:"Según ese modelo, ¿qué régimen minimiza el incentivo a dolarizarse?",o:["Flotación con metas de inflación","Tipo de cambio real fijo","Caja de conversión","Crawling peg al ritmo de la inflación"],k:0,e:"Baja Var(π) y sube Var(s): el peso gana como cobertura."},
{id:"a304",mod:3,t:"Dolarización financiera",q:"¿Por qué Bolivia siguió dolarizada tras estabilizar?",o:["Porque devaluaba al ritmo de la inflación, estabilizando el tipo de cambio real y volviendo al dólar más seguro","Porque la inflación siguió alta","Porque prohibió el dólar","Porque adoptó metas de inflación"],k:0,e:"Bajó Var(π), bueno para el peso, pero también Var(s), bueno para el dólar."},
{id:"a305",mod:3,t:"Dolarización financiera",q:"Para un ahorrista local, ¿qué activo domina al depósito en dólares según el curso?",o:["Un depósito indexado al IPC (UF, UI, CER)","Un depósito a tasa fija en pesos","Efectivo en pesos","Oro"],k:0,e:"Elimina (si la indexación es perfecta) la variabilidad del retorno real."},
{id:"a306",mod:3,t:"Efecto balance",q:"El efecto balance de la dolarización es el dual de:",o:["La deflación de deuda de Fisher","El efecto Balassa-Samuelson","La paradoja del ahorro","La equivalencia ricardiana"],k:0,e:"Allí la deflación encarecía deudas nominales; acá la devaluación encarece deudas en dólares."},
{id:"a307",mod:3,t:"Efecto balance",q:"Activos no transables 100, deuda en dólares 50, patrimonio 50. Si el dólar se duplica, el patrimonio pasa a:",o:["0","25","50","−50"],k:0,e:"Deuda 100, activos 100: patrimonio 0."},
{id:"a308",mod:3,t:"Efecto balance",q:"Si un banco limita su posición abierta en dólares pero presta dólares a empresas no transables:",o:["El riesgo cambiario se transforma en riesgo de crédito, y queda el de liquidez","El riesgo desaparece","Solo queda riesgo de tasa","Gana con la devaluación"],k:0,e:"El descalce migra al deudor; y en una corrida no hay prestamista en dólares."},
{id:"a309",mod:3,t:"Desdolarización",q:"¿Cuál de estos es un caso de desdolarización con una batería de instrumentos y metas de inflación híbridas?",o:["Perú","El Salvador","Ecuador","Panamá"],k:0,e:"Perú combinó encajes diferenciados, metas y desarrollo del mercado en soles."},
{id:"a310",mod:3,t:"Dolarización",q:"Los tres tipos de dolarización son:",o:["De pagos, real (unidad de cuenta) y financiera","Oficial, extraoficial y parcial","Pública, privada y externa","Comercial, financiera y fiscal"],k:0,e:"Medio de pago, unidad de cuenta y reserva de valor."},
{id:"a311",mod:3,t:"Dolarización oficial",q:"¿Qué muestra la experiencia de El Salvador según el curso?",o:["No logró menores spreads que sus vecinos y fue más sensible en 2008","Redujo el riesgo país a niveles de EE. UU.","Bajó las tasas activas muy por debajo de sus vecinos","Mejoró su capacidad de ajuste ante shocks"],k:0,e:"En la crisis global el dólar se apreció y la economía ajustó por cantidades."},
{id:"a312",mod:3,t:"Dolarización oficial",q:"¿Qué NO se pierde al dolarizar oficialmente?",o:["La posibilidad de tener déficit fiscal","La política monetaria","El prestamista de última instancia","El señoreaje"],k:0,e:"La dolarización no garantiza disciplina fiscal; sí elimina las otras tres."},
{id:"a313",mod:3,t:"Convertibilidad",q:"El \"estabilizador automático\" de la convertibilidad suponía que, ante una corrida:",o:["Se contrae la base, suben las tasas y eso frena la corrida","El banco central imprime pesos","El FMI presta automáticamente","El tipo de cambio se ajusta"],k:0,e:"Falló cuando el Tesoro y las provincias emitieron cuasimonedas."},
{id:"a314",mod:3,t:"Convertibilidad",q:"Inflación promedio anual en Argentina en los 80 vs. los 90 (según el curso):",o:["787% vs. 21,4%","100% vs. 10%","4.924% vs. 0%","50% vs. 5%"],k:0,e:"4.924% fue el pico de 1989; los promedios por década son 787% y 21,4%."},
{id:"a315",mod:3,t:"Convertibilidad",q:"¿Dónde era mayor el descalce de monedas durante la convertibilidad?",o:["En los sectores no transables","En los exportadores","En el banco central","En los hogares sin crédito"],k:0,e:"Ingresos en pesos, deudas en dólares: ninguna cobertura natural."},
/* M4 */
{id:"a401",mod:4,t:"Regulación bancaria",q:"El requisito de capital responde principalmente a:",o:["El problema de agencia: el accionista tiene una opción y le conviene tomar riesgo","El riesgo de liquidez del sistema de pagos","Las corridas de depositantes","El riesgo cambiario"],k:0,e:"Con más capital propio en juego, el incentivo al riesgo excesivo baja."},
{id:"a402",mod:4,t:"Regulación bancaria",q:"LCR y NSFR son ratios introducidos por:",o:["Basilea III","Basilea I","Basilea II","Dodd-Frank exclusivamente"],k:0,e:"Liquidez de corto plazo y fondeo estable, ambos ≥ 1, después de 2008."},
{id:"a403",mod:4,t:"Regulación bancaria",q:"Los tres pilares de Basilea II son:",o:["Capital mínimo, supervisión y disciplina de mercado","Capital, liquidez y apalancamiento","Encajes, seguro y prestamista","Riesgo de crédito, de mercado y operativo"],k:0,e:"Los riesgos de crédito, mercado y operativo entran en el primer pilar."},
{id:"a404",mod:4,t:"Regulación bancaria",q:"Según Keeley (1990), más competencia bancaria tiende a:",o:["Aumentar el riesgo, porque baja el valor de la licencia","Reducir el riesgo","No afectar el riesgo","Eliminar las corridas"],k:0,e:"Con menos franchise value que perder, conviene apostar."},
{id:"a405",mod:4,t:"Regulación bancaria",q:"La transformación de plazos expone a los bancos sobre todo a:",o:["Corridas","Riesgo de agencia","Riesgo de liquidación","Riesgo país"],k:0,e:"Pasivos líquidos, activos ilíquidos: Diamond-Dybvig."},
{id:"a406",mod:4,t:"Racionamiento de crédito",q:"En Stiglitz-Weiss, subir la tasa de interés:",o:["Expulsa a los deudores menos riesgosos y empeora la cartera","Atrae a los mejores deudores","No cambia el riesgo de la cartera","Reduce el riesgo de cada deudor"],k:0,e:"θ* sube con R: selección adversa."},
{id:"a407",mod:4,t:"Racionamiento de crédito",q:"El racionamiento de crédito significa que:",o:["Hay exceso de demanda de crédito y el banco no sube la tasa para cerrarlo","La tasa sube hasta igualar oferta y demanda","El banco central fija cupos","No hay demanda de crédito"],k:0,e:"El beneficio bancario tiene un máximo en una tasa menor a la que vaciaría el mercado."},
{id:"a408",mod:4,t:"Racionamiento de crédito",q:"En el menú de screening con colateral:",o:["El deudor riesgoso elige tasa alta sin colateral; el seguro, tasa baja con colateral","Todos eligen colateral","El riesgoso elige colateral","El banco no puede distinguir nada"],k:0,e:"El colateral se pierde si falla el proyecto: solo lo ofrece quien sabe que es poco probable."},
{id:"a409",mod:4,t:"Transmisión monetaria",q:"El acelerador financiero de Bernanke funciona a través de:",o:["La prima de financiamiento externo, que sube cuando se deterioran los balances","El tipo de cambio exclusivamente","La curva de Phillips","El multiplicador fiscal"],k:0,e:"Shock → peor balance → crédito más caro → menos inversión → peor balance."},
{id:"a410",mod:4,t:"Transmisión monetaria",q:"La q de Tobin pertenece al canal de:",o:["Precios de activos","Crédito bancario","Tipo de cambio","Expectativas de inflación"],k:0,e:"Si el valor de mercado supera el costo de reposición, conviene invertir."},
{id:"a411",mod:4,t:"Integración financiera",q:"El índice de Chinn-Ito mide la globalización financiera:",o:["De jure (apertura legal de la cuenta capital)","De facto (stocks de activos y pasivos)","Por flujos de comercio","Por el EMBI"],k:0,e:"Lane y Milesi-Ferretti proveen la medida de facto."},
{id:"a412",mod:4,t:"Integración financiera",q:"Prasad, Rogoff y Wei (2007) encuentran que la integración financiera de los emergentes:",o:["Trajo pocos beneficios: el consumo siguió moviéndose casi uno a uno con el producto","Suavizó mucho el consumo","Duplicó el crecimiento","Eliminó las crisis"],k:0,e:"El beta del consumo sobre el producto se mantuvo cerca de 1."},
{id:"a413",mod:4,t:"Exceso de correlación",q:"La paradoja de la diversificación dice que:",o:["Cuanto más se diversifica globalmente, más correlacionados quedan los mercados y menos sirve diversificar","Diversificar siempre reduce el riesgo","Los emergentes no se correlacionan","El home bias aumenta con la globalización"],k:0,e:"El primer componente principal pasa de 36% a 62% de la varianza antes de Lehman."},
{id:"a414",mod:4,t:"Exceso de correlación",q:"Según Converse, Levy Yeyati y Williams, una mayor participación de ETF en un mercado emergente:",o:["Aumenta su beta respecto de los shocks globales","Reduce su volatilidad","Aísla al mercado de los flujos globales","No tiene efecto"],k:0,e:"Efecto benchmark: los flujos al ETF mueven todas las acciones del índice juntas."},
{id:"a415",mod:4,t:"Emergentes",q:"La definición práctica de \"emergente\" que menciona el curso es:",o:["Tautológica: estar incluido en índices emergentes como EMBI o MSCI EM","Tener PIB per cápita bajo","Tener tipo de cambio fijo","Crecer más de 5%"],k:0,e:"Lo que define al emergente es su tratamiento como clase de activo."},
/* M5 */
{id:"a501",mod:5,t:"Default soberano",q:"Según Eaton y Gersovitz (1981), los países pagan por:",o:["Reputación: no pagar cierra el acceso al crédito futuro","Sanciones comerciales","El costo económico del default","Obligación legal"],k:0,e:"Requiere que los acreedores se coordinen para castigar al que no paga."},
{id:"a502",mod:5,t:"Default soberano",q:"Bulow y Rogoff (1989) enfatizan como razón para pagar:",o:["Las sanciones directas (embargos, holdouts)","La reputación","El riesgo moral","La inflación"],k:0,e:"Desde las cañoneras hasta el embargo de la Fragata Libertad."},
{id:"a503",mod:5,t:"Default soberano",q:"¿Qué cláusula es lo opuesto a una cláusula de acción colectiva?",o:["La de unanimidad","La de pari passu","La de cross-default","La de equal sharing"],k:0,e:"Exigir unanimidad dificulta cualquier canje con quita: sube el costo del default (Dooley)."},
{id:"a504",mod:5,t:"Default soberano",q:"Levy Yeyati y Panizza (2011), con datos trimestrales, encuentran que:",o:["El producto cae antes del default y crece levemente después","El producto colapsa después del default","El default no tiene relación con el ciclo","El producto crece antes y cae después"],k:0,e:"El default marca el piso: lo caro es la agonía previa."},
{id:"a505",mod:5,t:"Default soberano",q:"¿Por qué los gobiernos tienden a defaultear tarde según el curso?",o:["Porque comparan costos políticos: el default es la muerte política","Porque el FMI lo prohíbe","Porque los acreedores siempre refinancian","Porque el default no tiene costo"],k:0,e:"Riesgo moral institucional: lo pagan los contribuyentes locales."},
{id:"a506",mod:5,t:"Default soberano",q:"Japón con deuda ≈ 225% del PIB y tasas bajas ilustra que:",o:["El nivel de deuda solo no determina el riesgo de default","La deuda alta siempre termina en default","Japón está en default técnico","La deuda en moneda extranjera es segura"],k:0,e:"Importan la moneda, quién la tiene, la capacidad de pago y la liquidez."},
{id:"a507",mod:5,t:"Reestructuraciones",q:"El Plan Baker (1985) se caracterizó por:",o:["Refinanciar sin quita, lo que dejó una resaca de deuda","Una quita amplia de capital","Convertir préstamos en bonos","Cláusulas de acción colectiva"],k:0,e:"Trató un problema de stock como si fuera de flujo: década perdida."},
{id:"a508",mod:5,t:"Reestructuraciones",q:"En un canje Brady, el bono Discount:",o:["Tenía quita de capital y pagaba tasa flotante","No tenía quita y pagaba tasa fija baja","Era un bono cupón cero sin garantía","Era un préstamo bancario"],k:0,e:"El Par no tenía quita pero pagaba tasa fija baja."},
{id:"a509",mod:5,t:"Reestructuraciones",q:"La resaca de deuda (debt overhang) inhibe la inversión porque:",o:["La deuda presente es un impuesto futuro sobre los retornos","Suben las reservas","Baja la tasa de interés","Aumenta el consumo"],k:0,e:"Parte del retorno de invertir irá a pagar deuda vieja."},
{id:"a510",mod:5,t:"Reestructuraciones",q:"Un problema de stock de deuda requiere:",o:["Alivio: quita o transferencia neta","Solo financiamiento transitorio","Subir la tasa","Devaluar sin más"],k:0,e:"Un problema de flujo (liquidez), en cambio, requiere financiamiento durante el ajuste."},
{id:"a511",mod:5,t:"Reestructuraciones",q:"¿Qué propuesta del FMI de inicios de los 2000 no prosperó?",o:["El mecanismo de reestructuración de deuda soberana (SDRM)","Las cláusulas de acción colectiva","La Línea de Crédito Flexible","Los bonos Brady"],k:0,e:"En su lugar se generalizaron las cláusulas de acción colectiva."},
{id:"a512",mod:5,t:"Corridas bancarias",q:"En Diamond-Dybvig, ¿cuántos equilibrios de Nash hay?",o:["Dos: sin corrida y con corrida","Uno: sin corrida","Uno: con corrida","Ninguno en estrategias puras"],k:0,e:"Cada equilibrio se autovalida según lo que espera cada depositante."},
{id:"a513",mod:5,t:"Corridas bancarias",q:"¿Qué remedio contra las corridas es impopular según el curso?",o:["La suspensión de la convertibilidad de los depósitos","El seguro de depósitos","El prestamista de última instancia","La ventanilla de liquidez"],k:0,e:"Corralito, por ejemplo."},
{id:"a514",mod:5,t:"Corridas bancarias",q:"¿Por qué con depósitos dolarizados se pierde el prestamista de última instancia?",o:["Porque el banco central no emite dólares y acumular un colchón tiene costo de carry","Porque está prohibido por ley","Porque los bancos no pueden recibir dólares","Porque el seguro de depósitos es ilimitado"],k:0,e:"Solo puede prestar los dólares que tiene."},
{id:"a515",mod:5,t:"Corridas bancarias",q:"La versión soberana de una corrida bancaria es:",o:["El sudden stop","La trampa de liquidez","La dominancia fiscal","El efecto Balassa-Samuelson"],k:0,e:"Todos los acreedores quieren salir a la vez y la deuda no se refinancia."},
/* M6 */
{id:"a601",mod:6,t:"Gestión de deuda",q:"El objetivo de la gestión de deuda soberana es:",o:["Financiarse al menor costo de mediano plazo con un nivel prudente de riesgo","Minimizar la tasa de la próxima emisión","Maximizar el plazo sin importar el costo","Emitir solo en moneda local"],k:0,e:"Es un problema costo-riesgo."},
{id:"a602",mod:6,t:"Gestión de deuda",q:"El trade-off típico en mercados poco profundos es:",o:["Plazo largo en moneda extranjera o plazo corto en moneda local","Tasa fija o tasa variable siempre al mismo costo","Deuda externa o interna sin costo","Bonos o préstamos"],k:0,e:"El pecado original: no se consigue largo en moneda propia."},
{id:"a603",mod:6,t:"Gestión de deuda",q:"Un proxy del riesgo de refinanciamiento es:",o:["La proporción de deuda que vence en el corto plazo","El porcentaje en moneda extranjera","El porcentaje a tasa variable","El rating"],k:0,e:"También la vida promedio de la cartera."},
{id:"a604",mod:6,t:"Dinámica de la deuda",q:"Con r &gt; g, para estabilizar la deuda/PIB hace falta:",o:["Superávit primario","Déficit primario","Nada: se licúa sola","Más emisión monetaria"],k:0,e:"s* = (r − g)/(1 + g)·b &gt; 0."},
{id:"a605",mod:6,t:"Dinámica de la deuda",q:"Eichengreen y Panizza encontraron cuántos casos de superávits primarios de 5% del PIB sostenidos 10 años:",o:["Tres","Ninguno","Más de veinte","Uno por continente"],k:0,e:"Por eso confiar solo en superávits enormes es poco realista."},
{id:"a606",mod:6,t:"Pasivos contingentes",q:"Según Bova et al. (2016), ¿qué pasivos contingentes son los más costosos cuando se materializan?",o:["Los del sector financiero (≈ 9,7% del PIB en promedio)","Los juicios","Los de asociaciones público-privadas","Los de gobiernos subnacionales"],k:0,e:"Los rescates bancarios son los esqueletos más grandes."},
{id:"a607",mod:6,t:"Pasivos contingentes",q:"El descalce cambiario privado masivo debe considerarse:",o:["Un pasivo contingente del Estado","Un problema estrictamente privado","Un activo del banco central","Irrelevante para la deuda pública"],k:0,e:"En una crisis sistémica el gobierno no puede dejar caer a deudores y bancos."},
{id:"a608",mod:6,t:"Hoja de balance",q:"El enfoque de hoja de balance del sector público fue pionero en:",o:["Nueva Zelanda (1989)","Chile (1991)","Argentina (1991)","Japón (2001)"],k:0,e:"Mirar activos y pasivos, no solo la deuda bruta."},
{id:"a609",mod:6,t:"Instrumentos",q:"Un bono vinculado a la sostenibilidad (SLB) se distingue de un bono verde porque:",o:["El cupón depende del cumplimiento de metas, no del destino de los fondos","Financia solo proyectos ambientales","No tiene cupón","Lo emite solo el Banco Mundial"],k:0,e:"Los verdes/sociales atan el uso de fondos; los SLB atan condiciones (SPT)."},
{id:"a610",mod:6,t:"Instrumentos",q:"Los bonos atados al PIB son atractivos para el emisor porque:",o:["Pagan menos en los malos estados del mundo","Siempre tienen tasa menor","No se pueden reestructurar","Eliminan el riesgo cambiario"],k:0,e:"Son instrumentos contingentes: el servicio cae cuando cae la capacidad de pago."},
{id:"a611",mod:6,t:"Prestamista de última instancia",q:"Los principios de Bagehot para un prestamista de última instancia son:",o:["Prestar mucho, en forma automática, a tasa de penalidad y contra buen colateral","Prestar poco, con condicionalidad y a tasa baja","Prestar solo a bancos solventes sin colateral","Prestar solo a gobiernos"],k:0,e:"Lombard Street (1873)."},
{id:"a612",mod:6,t:"Prestamista de última instancia",q:"¿Qué principio de Bagehot NO cumple el FMI?",o:["El automatismo","El tamaño","La tasa de penalidad","Ninguno: los cumple todos"],k:0,e:"Evalúa, exige acciones previas y llega tarde; además no tiene colateral (lo sustituye la condicionalidad)."},
{id:"a613",mod:6,t:"Prestamista de última instancia",q:"La Línea de Crédito Flexible del FMI se caracteriza por:",o:["La precalificación: acceso sin condicionalidad ex post para países con buenos fundamentos","Ser automática para todos","Ser un préstamo concesional","Requerir default previo"],k:0,e:"México, Colombia, Chile y Perú la usaron."},
{id:"a614",mod:6,t:"Prestamista de última instancia",q:"¿Quiénes pueden actuar como prestamistas de última instancia internacionales según el curso?",o:["Los emisores de monedas de reserva (Fed, BCE, BoJ, China)","El FMI exclusivamente","El Banco Mundial","Cualquier banco central con reservas"],k:0,e:"Solo ellos crean la liquidez que se demanda; lo hacen vía swaps con pocos países."},
{id:"a615",mod:6,t:"Prestamista de última instancia",q:"El Instrumento de Financiamiento Rápido del FMI es:",o:["Casi automático pero de montos chicos","Grande y condicional","Una línea precalificada ilimitada","Una emisión de DEG"],k:0,e:"Rapidez a cambio de tamaño."},
/* M7 */
{id:"a701",mod:7,t:"Argentina 2001",q:"El Megacanje de 2001 implicó:",o:["Diferir vencimientos a cambio de tasas de ≈ 15%: alivio de flujo a costa de más stock","Una quita de capital","Dolarizar la economía","Un préstamo del FMI"],k:0,e:"Unos US$ 29.500 M de 46 bonos; difirió ≈ US$ 16.000 M más allá de 2005."},
{id:"a702",mod:7,t:"Argentina 2001",q:"La Ley de Déficit Cero (julio 2001) incluyó:",o:["Un recorte de 13% en salarios estatales y jubilaciones","Una devaluación","La pesificación","El corralito"],k:0,e:"Ajuste procíclico en plena recesión."},
{id:"a703",mod:7,t:"Argentina 2001",q:"¿Qué muestran los indicadores prudenciales bancarios argentinos de 1997–2000?",o:["Un sistema aparentemente líquido y capitalizado: el riesgo era sistémico, no idiosincrático","Bancos con capital negativo","Iliquidez evidente desde 1997","Que el problema era la mora de consumo"],k:0,e:"Capital/activos ponderados ≈ 18–21%. La microprudencia no capta el riesgo de moneda."},
{id:"a704",mod:7,t:"Argentina 2001",q:"Según el curso, ¿cuándo era el momento para salir ordenadamente de la convertibilidad?",o:["1996","1991","2001","1989"],k:0,e:"Tras superar el Tequila y con crecimiento."},
{id:"a705",mod:7,t:"Argentina 2001",q:"El \"principio de Ana Karenina\" aplicado a las crisis dice que:",o:["Cada crisis combina su propio conjunto de causas","Todas las crisis tienen la misma causa","Las crisis son impredecibles","Solo importan las causas fiscales"],k:0,e:"No hay que buscar una causa sino la combinación."},
{id:"a706",mod:7,t:"Crisis 2008",q:"La Gran Moderación se refiere a:",o:["La caída simultánea de la volatilidad de la inflación y del producto desde mediados de los 80","La moderación salarial de los 90","El fin del patrón oro","La baja de tasas de 2008"],k:0,e:"Se bajaron las dos a la vez: no fue un movimiento sobre la curva de Taylor."},
{id:"a707",mod:7,t:"Crisis 2008",q:"El \"empacho de ahorros\" (savings glut) se usó para argumentar que:",o:["La Fed no podía subir las tasas largas porque China y otros compraban activos de reserva estadounidenses","La Fed debía bajar tasas","Los hogares estadounidenses ahorraban demasiado","Los bancos tenían exceso de capital"],k:0,e:"Subir la corta con la larga planchada aplanaba la curva."},
{id:"a708",mod:7,t:"Crisis 2008",q:"¿Qué supuesto hacía \"funcionar\" la securitización por tramos?",o:["Baja correlación entre los defaults de las hipotecas","Alta correlación","Tasas de interés crecientes","Precios de viviendas en baja"],k:0,e:"En una crisis sistémica la correlación sube y todos los tramos caen juntos."},
{id:"a709",mod:7,t:"Crisis 2008",q:"El conflicto de interés de las agencias de calificación provenía de que:",o:["Las paga el emisor","Las paga el regulador","Son públicas","No cobran"],k:0,e:"Issuer pays: el emisor busca la mejor nota. Se propuso sortear agencias, sin éxito."},
{id:"a710",mod:7,t:"Crisis 2008",q:"La explicación política de Rajan (Fault Lines) es que:",o:["El subprime reemplazó al crédito tradicional para sostener la tasa de propietarios de una clase media golpeada","La Fed quería inflar las acciones","Los bancos europeos causaron la crisis","El problema fue solo regulatorio"],k:0,e:"La política prefirió mirar para otro lado antes que admitir el límite del sueño americano."},
{id:"a711",mod:7,t:"Crisis 2008",q:"¿Por qué 2008 se entiende mejor como un \"rey dragón\" que como un \"cisne negro\"?",o:["Porque el riesgo estaba en el sistema y se lo excluyó al simplificar los modelos: era predecible","Porque era imposible de anticipar","Porque fue un evento fuera de toda distribución","Porque fue causado por un shock externo"],k:0,e:"El cisne negro exculpa al decisor; el rey dragón no."},
{id:"a712",mod:7,t:"Respuesta a la crisis",q:"¿Por qué la Fed pasó a comprar riesgo directamente en 2008–09?",o:["Porque con tasa cero los spreads no bajaban: la prima de financiamiento externo se había disparado","Porque la inflación era alta","Porque se lo exigió el FMI","Porque los bancos tenían exceso de liquidez y prestaban mucho"],k:0,e:"Los bancos se quedaban con la liquidez: había que intervenir en los mercados de riesgo."},
{id:"a713",mod:7,t:"Lecciones",q:"Según el curso, las crisis emergentes de 1994–2001 fueron en esencia:",o:["Crisis de moneda: posición deudora neta en dólares de corto plazo sin prestamista en dólares","Crisis bancarias por mala gestión de cada banco","Crisis de inflación","Crisis de balanza comercial"],k:0,e:"La corrida se autovalida por el efecto balance aun sin problema de solvencia."},
{id:"a714",mod:7,t:"Lecciones",q:"Gluzmann y Guzmán (2011) encuentran que con moneda subvaluada:",o:["No hay más exportaciones reales, pero sí más ahorro e inversión","Suben fuerte las exportaciones reales","Caen el ahorro y la inversión","Sube el salario real"],k:0,e:"El canal es la redistribución hacia el capital, no la competitividad."},
{id:"a715",mod:7,t:"Lecciones",q:"El \"efecto Díaz Alejandro en reversa\" en 2002 se refiere a que:",o:["La devaluación con pesificación transfirió riqueza a deudores y empresas, favoreciendo ahorro e inversión","La devaluación fue contractiva por siempre","Los salarios reales subieron","Las exportaciones explicaron toda la recuperación"],k:0,e:"Díaz Alejandro mostró que la devaluación puede ser contractiva por redistribución; acá la redistribución fue expansiva."},
{id:"a716",mod:7,t:"Lecciones",q:"Según el curso, la lección de 2008 sobre el crédito es que el problema fue:",o:["El boom de securitización, no el boom de crédito en sí","El crédito al consumo en emergentes","La falta de crédito","El crédito hipotecario en América Latina"],k:0,e:"Por eso las herramientas macroprudenciales contra booms de crédito no son la lección directa."},
/* M8 */
{id:"a801",mod:8,t:"Cripto",q:"Según la clasificación de FINMA, un token que da acceso a una aplicación en blockchain es:",o:["De utilidad","De pago","De activos","Una CBDC"],k:0,e:"Los de activos representan deuda o participaciones (security tokens)."},
{id:"a802",mod:8,t:"Stablecoins",q:"Una stablecoin custodial funciona como:",o:["Una caja de conversión con reservas líquidas","Un algoritmo que compra y vende otros cripto","Un banco con encaje fraccionario","Una CBDC"],k:0,e:"Las algorítmicas (Terra/Luna) son las que defienden la paridad con otros cripto."},
{id:"a803",mod:8,t:"Stablecoins",q:"¿Cuáles son las dos condiciones para que una stablecoin custodial sea estable?",o:["Respaldo real y verificable, y que los depósitos no se presten","Alta capitalización y muchos usuarios","Regulación de la SEC y cotización en bolsa","Tasa de interés positiva y anonimato"],k:0,e:"Si se prestan, se multiplican sobre las mismas reservas: corrida posible, como con los argendólares."},
{id:"a804",mod:8,t:"Cripto",q:"El trilema de Buterin dice que una cadena de bloques no puede ser a la vez:",o:["Descentralizada, segura y escalable","Pública, privada y anónima","Rápida, barata y estable","Minorista, mayorista y transfronteriza"],k:0,e:"Un trilema mundelliano, pero criptográfico."},
{id:"a805",mod:8,t:"Stablecoins",q:"¿Qué reveló la revisión de las reservas de Tether en 2022?",o:["Que menos de la mitad estaba en activos líquidos de alta calidad","Que tenía 100% en Treasuries","Que no tenía reservas","Que estaba respaldada en bitcoin"],k:0,e:"El resto eran activos que perderían valor en una crisis."},
{id:"a806",mod:8,t:"CBDC",q:"Una CBDC se define como:",o:["Un pasivo digital del banco central denominado en la unidad de cuenta nacional","Una criptomoneda emitida por bancos comerciales","Una stablecoin respaldada por el Tesoro","Un sistema de pagos rápidos"],k:0,e:"Su valor es el de la moneda nacional, a diferencia de un cripto privado."},
{id:"a807",mod:8,t:"CBDC",q:"En el esquema híbrido de CBDC:",o:["El usuario tiene un derecho directo contra el banco central, pero los pagos los operan intermediarios","El banco central lleva todas las cuentas y pagos","Los proveedores emiten su propio dinero con 100% de encaje","No interviene el banco central"],k:0,e:"Es el preferido y el que usan China y el Caribe."},
{id:"a808",mod:8,t:"CBDC",q:"¿Por qué una CBDC \"sintética\" (indirecta) no es estrictamente una CBDC?",o:["Porque el usuario tiene un derecho contra el proveedor de pagos, no contra el banco central","Porque no es digital","Porque paga intereses","Porque es anónima"],k:0,e:"Aunque el proveedor tenga 100% de encaje en el banco central."},
{id:"a809",mod:8,t:"CBDC",q:"¿Qué combinación de diseño hace que una CBDC se parezca al efectivo?",o:["Acceso general, anónima y sin intereses","Mayorista, nominada y remunerada","Minorista con topes y remunerada","Sintética y transfronteriza"],k:0,e:"Cuanto más se aleja de eso, más se parece a un depósito digital."},
{id:"a810",mod:8,t:"CBDC",q:"¿Cuántas CBDC vigentes pagan intereses según el curso?",o:["Ninguna","Todas","Solo el e-CNY","Solo el Sand Dollar"],k:0,e:"China lo explicita: la piensa como M0."},
{id:"a811",mod:8,t:"CBDC",q:"El principal riesgo de una CBDC minorista para la estabilidad financiera es:",o:["La desintermediación y las corridas digitales desde los depósitos","La inflación","El déficit fiscal","La apreciación cambiaria"],k:0,e:"Compite con el fondeo más estable de los bancos; topes de tenencia como mitigación."},
{id:"a812",mod:8,t:"CBDC",q:"¿Qué muestra el caso PIX según el curso?",o:["Que un sistema de pagos rápidos logra inclusión sin ser CBDC","Que las CBDC son imprescindibles","Que Brasil emitió una CBDC en 2020","Que los pagos digitales no se adoptan en emergentes"],k:0,e:"Más de 150 millones de usuarios en dos años; gratis entre personas."},
{id:"a813",mod:8,t:"CBDC",q:"¿Qué característica de una CBDC no tienen los medios de pago existentes, según la literatura citada?",o:["La programabilidad","La inmediatez","El bajo costo","El acceso por celular"],k:0,e:"Que ante un evento se ejecute una acción; exige límites estrictos a su uso."},
{id:"a814",mod:8,t:"CBDC",q:"La primera CBDC lanzada oficialmente fue:",o:["El Sand Dollar de Bahamas (octubre 2020)","El e-CNY","El e-Naira","El euro digital"],k:0,e:"Solo para pagos locales, con transacciones fuera de línea."},
{id:"a815",mod:8,t:"CBDC",q:"Una CBDC remunerada permitiría en teoría:",o:["Transmitir la tasa de política a todos y aplicar tasas negativas efectivas","Eliminar la inflación","Fijar el tipo de cambio","Financiar al Tesoro sin costo"],k:0,e:"El billete no se puede gravar; la CBDC sí. Pero eso la aleja del efectivo."},
{id:"a816",mod:8,t:"CBDC",q:"¿Puede una CBDC frenar la dolarización en un país con moneda débil?",o:["Difícilmente: el problema es macroeconómico (inflación, desconfianza), no tecnológico","Sí, siempre","Sí, si es anónima","Sí, si es mayorista"],k:0,e:"Si la moneda es débil, la CBDC hereda esa debilidad."}];

/* Preguntas de desarrollo: escribís tu respuesta y después marcás qué puntos clave cubriste. */
const TFI_ESSAYS=[
{id:"d01",mod:1,t:"Fisher y tasas",q:"La teoría predice que una baja de la tasa de política empina la curva de rendimientos. ¿Qué muestra la evidencia y cómo se explica?",pts:["Predicción: efecto liquidez baja la real corta, la inflación esperada sostiene las largas (rotación)","Cook y Hahn (1989): toda la curva se mueve en la misma dirección (paralelo)","Explicación: información asimétrica; el banco central sabe más (Romer y Romer)","El mercado lee la baja como señal de menor inflación futura y baja las largas"]},
{id:"d02",mod:1,t:"Tipo de cambio y traslado",q:"Explicá las tres nociones de tipo de cambio, la métrica de cada una y un error típico de interpretación.",pts:["Precio relativo → tipo de cambio real multilateral (competitividad)","Unidad de cuenta → pass-through (bajo con inflación anclada, alto con inflación alta)","Activo financiero → correlación con EMBI, tasas de la Fed, ciclo global","Error: leer una dolarización de cartera como problema de competitividad, o asumir que la devaluación nominal es real"]},
{id:"d03",mod:1,t:"Trilema y regímenes",q:"¿Flotar o fijar? Argumentá desde la naturaleza de los shocks y la evidencia para emergentes.",pts:["Trilema de Mundell: no se pueden tener las tres cosas","Flotar amortigua shocks reales; fijar, shocks nominales y ancla expectativas","Con deudas en dólares, fijar evita el efecto balance (miedo a flotar)","Evidencia: regímenes rígidos amplifican shocks de términos de intercambio y crecen menos (Edwards y Levy Yeyati)"]},
{id:"d04",mod:2,t:"Metas de inflación",q:"¿Por qué las metas de inflación reemplazaron a las anclas cambiarias y cuáles son sus límites en emergentes?",pts:["Las anclas caían por inconsistencia fiscal o ataques (primera generación, SME 1992, convertibilidad)","Metas con flotación: ancla nominal sin defender una paridad (requisitos de Mishkin)","Límites: 2% bajo para emergentes, shocks de oferta, tipo de cambio sigue importando (traslado)","Respuestas: metas 2.0 con intervención; propuesta de metas más altas (Blanchard, 4%)"]},
{id:"d05",mod:2,t:"Costo de la intervención",q:"¿Cuánto cuesta intervenir en el mercado de cambios? Separá los componentes y concluí.",pts:["Leaning against the wind: comprar en apreciación, vender en depreciación","Valuación positiva (+0,35%) por comprar barato y vender caro","Carry negativo (−0,59%): fondeo a tasa soberana vs. rendimiento de reservas (EMBI + prima por plazo)","Neto ≈ −0,24%: cuesta poco; las reservas son un seguro con prima"]},
{id:"d06",mod:3,t:"Dolarización financiera",q:"Explicá el modelo de cartera de mínima varianza de la dolarización financiera y sus implicaciones de política.",pts:["El ahorrista minimiza la varianza del retorno real; peso con riesgo de inflación, dólar con riesgo de tipo de cambio real","MVP = [Var π + Cov]/[Var π + Var s + 2Cov] ≈ pass-through","Flotación + metas desdolarizan (baja Var π, sube Var s); Bolivia como contraejemplo","Activos indexados al IPC dominan al dólar; hacen falta inversores institucionales locales"]},
{id:"d07",mod:3,t:"Efecto balance",q:"¿Por qué una devaluación puede ser contractiva en una economía financieramente dolarizada?",pts:["Efecto balance: suben las deudas en dólares sin que suban los activos no transables","Ejemplo numérico (patrimonio que se anula o se vuelve negativo)","Dual de la deflación de deuda de Fisher","El descalce migra entre deudor y banco; queda riesgo de liquidez sin prestamista en dólares"]},
{id:"d08",mod:3,t:"Convertibilidad",q:"Evaluá la convertibilidad: qué se esperaba y qué pasó.",pts:["Expectativas: estabilización, credibilidad/inversión, disciplina fiscal y monetaria (piloto automático)","Éxito nominal: inflación de 787% (80s) a 21,4% (90s)","Más volatilidad real, financiamiento procíclico, descalce en no transables","Fallaron disciplina y estabilizador automático: cuasimonedas en 2001"]},
{id:"d09",mod:4,t:"Racionamiento de crédito",q:"Explicá por qué puede haber racionamiento de crédito en equilibrio (Stiglitz-Weiss).",pts:["Información asimétrica sobre el riesgo θ; mismo retorno esperado, distinto riesgo","Umbral θ* = (π̄ + R − y)/(R − C) creciente en R: selección adversa","El beneficio bancario tiene un máximo: el banco no sube la tasa aunque haya exceso de demanda","Solución: screening con menú tasa/colateral"]},
{id:"d10",mod:4,t:"Exceso de correlación",q:"¿Qué es la paradoja de la diversificación en mercados emergentes?",pts:["Medición de integración: de jure (Chinn-Ito) vs. de facto (Lane y Milesi-Ferretti)","Exceso de correlación: el primer componente principal sube (36% → 62%)","Más diversificación global ⇒ más co-movimiento ⇒ menos beneficio de diversificar","Efecto benchmark y ETF: más ETF, mayores betas globales"]},
{id:"d11",mod:5,t:"Default soberano",q:"¿Por qué pagan los países? Contrastá la teoría con la evidencia.",pts:["Reputación (Eaton-Gersovitz), sanciones (Bulow-Rogoff), costo económico (Dooley) y cláusulas que lo elevan","La teoría supone mercados anticíclicos y defaults oportunistas","Evidencia: mercados procíclicos; el producto cae antes del default y repunta después (Levy Yeyati y Panizza)","Defaults tardíos por costo político: riesgo moral institucional"]},
{id:"d12",mod:5,t:"Reestructuraciones",q:"Compará los planes Baker y Brady usando la distinción entre problemas de stock y de flujo.",pts:["Stock = solvencia (requiere quita); flujo = liquidez (requiere financiamiento)","Baker: refinanciación sin quita → resaca de deuda, década perdida","Brady: quita, bonos Par/Discount, step-up, colateral del Tesoro de EE. UU.","Legado: deuda emergente como clase de activo; luego cláusulas de acción colectiva"]},
{id:"d13",mod:5,t:"Corridas bancarias",q:"Explicá Diamond-Dybvig y por qué la dolarización agrava el problema.",pts:["Matriz de pagos: R/2, ½, L − ½, L/2","Dos equilibrios de Nash: la corrida es una profecía autocumplida","Remedios: suspensión, narrow banking, seguro de depósitos, prestamista de última instancia","Con dólares el banco central no emite: se pierde el prestamista (colchón con costo de carry)"]},
{id:"d14",mod:6,t:"Prestamista de última instancia",q:"¿Puede el FMI ser un prestamista de última instancia internacional?",pts:["Principios de Bagehot: mucho, automático, tasa de penalidad, buen colateral","El FMI cumple tamaño y tasa, no automatismo ni colateral (condicionalidad)","Solo los emisores de monedas de reserva pueden; swaps a pocos países","Menú: Stand-By/EFF, Línea Flexible precalificada, instrumentos rápidos y chicos"]},
{id:"d15",mod:6,t:"Dinámica de la deuda",q:"¿Cómo se estabiliza la deuda pública? Usá la ecuación de dinámica.",pts:["Δb = d + (r − g)/(1 + g)·b; stock vs. flujo","Superávit primario s* = (r − g)/(1 + g)·b, o crecer más que la tasa real","Superávits altos sostenidos son rarísimos (Eichengreen y Panizza)","Deuda en dólares: la devaluación real sube b (efecto balance fiscal)"]},
{id:"d16",mod:7,t:"Crisis 2008",q:"¿Cuáles fueron las causas de la crisis de 2008 y por qué fue un \"rey dragón\"?",pts:["Monetaria: Gran Moderación, tasas bajas, empacho de ahorros","Prudencial: regulador prescindente, Basilea y ratings","Ingeniería financiera: securitización con correlación subestimada, agencias pagadas por el emisor","Política: subprime para sostener la casa propia (Rajan); era predecible (rey dragón, no cisne negro)"]},
{id:"d17",mod:7,t:"Lecciones",q:"¿Por qué crecieron las economías emergentes después de devaluar? Discutí la visión de la competitividad.",pts:["Visión tradicional: ganar competitividad, exportar y sustituir importaciones","Evidencia (Gluzmann y Guzmán): no suben exportaciones reales; sí ahorro e inversión","Canal: caída del salario real y licuación de deudas (pesificación), Díaz Alejandro en reversa","Conclusión: transferencia regresiva de riqueza, no competitividad"]},
{id:"d18",mod:8,t:"CBDC",q:"¿Debería un banco central emergente lanzar una CBDC minorista?",pts:["Diseño: universalidad, anonimato, rol público/privado (híbrido), remuneración","Beneficios posibles: pagos, inclusión, programabilidad, soberanía monetaria","Riesgos: desintermediación, corridas digitales, ciberseguridad y costos operativos","Alternativas: pagos rápidos tipo PIX; una CBDC no arregla una moneda débil"]}];

/* Simulacro: no hay modelo oficial de examen; formato propio (ver app). Preguntas por módulo en la Parte A. */
const TFI_EXAMCFG={nA:30,per:{1:2,2:2,3:2,4:2,5:3,6:2,7:4,8:3}};  /* 20 conceptuales + 10 cálculos */
if(typeof module!=="undefined")module.exports={TFI_MODS,TFI_LESSONS,TFI_BANK,TFI_ESSAYS,TFI_EXAMCFG};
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
/* TFI · app: lecciones, práctica adaptativa (opción múltiple, cálculos y desarrollo), simulacro y progreso.
   Guarda registros inmutables en la colección "game": {cid, kind, ..., xp, at}. */
const TFI=(()=>{
const {nf,sh}=TFI_G;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const MOD=Object.fromEntries(TFI_MODS.map(m=>[m.n,m])),BANK=Object.fromEntries(TFI_BANK.map(b=>[b.id,b])),LES=Object.fromEntries(TFI_LESSONS.map(l=>[l.id,l])),ESS=Object.fromEntries(TFI_ESSAYS.map(d=>[d.id,d]));
const LS={get(k,d){try{const v=localStorage.getItem("tfi-ui:"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("tfi-ui:"+k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem("tfi-ui:"+k)}catch(e){}}};
const GOAL=150,L="ABCDE",NA=TFI_EXAMCFG.nA,PA=2,PB=20,PC=20,PASS=60;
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

/* ───────── ítems ───────── */
const LETTERREF=/(^|\s)[A-D](\s|,|$)|anteriores/;
function fromBank(b,shuffle=true){let idx=b.o.map((_,i)=>i);if(shuffle&&!b.o.some(o=>LETTERREF.test(o)))idx=sh(idx);
  return{qk:"b:"+b.id,src:"bank",id:b.id,mod:b.mod,topic:b.t,q:esc(b.q),opts:idx.map(i=>b.o[i]),key:idx.indexOf(b.k),exp:b.e,nota:b.nota||""}}
const HARDP=.3;
function fromGen(id,i,o){if(o===undefined)o={lv:TFI_G.hasHard(id)&&Math.random()<HARDP?2:1};const arr=TFI_G.make(id,o),k=i!=null?i:Math.floor(Math.random()*arr.length),x=arr[k];
  return Object.assign({qk:"g:"+id,src:"gen",id,calc:true},x)}
function fromEssay(d){return{qk:"d:"+d.id,src:"essay",id:d.id,mod:d.mod,topic:d.t,essay:true,q:esc(d.q),pts:d.pts}}
function parseNum(s,v){s=String(s).trim().replace(/[\s$%]/g,"").replace(/−/g,"-");if(!s)return NaN;
  const hasD=s.includes("."),hasC=s.includes(",");
  if(hasD&&hasC){s=s.lastIndexOf(",")>s.lastIndexOf(".")?s.replace(/\./g,"").replace(",","."):s.replace(/,/g,"")}
  else if(hasC)s=s.replace(/\./g,"").replace(",",".");
  else if(hasD&&/^-?\d{1,3}(\.\d{3})+$/.test(s)&&Math.abs(v)>=1000)s=s.replace(/\./g,"");
  return parseFloat(s)}
const numOk=(x,n)=>isFinite(x)&&[n.v,...(n.alt||[])].some(v=>Math.abs(x-v)<=n.tol);
const fmtNum=n=>n.unit==="%"?nf(n.v,2)+"%":n.unit==="$"?(n.v<0?"−$":"$")+nf(Math.abs(n.v),2):n.unit==="pp"?nf(n.v,2)+" pp":nf(n.v,Math.abs(n.v)>=1000?0:Math.abs(n.v)<1?3:2)+(n.unit?" "+n.unit:"");
const notaHtml=it=>it.nota?`<div class="nota">${it.nota}</div>`:"";

/* Pregunta con corrección inmediata (lecciones y práctica). done(ok, respuesta, confianza) */
function renderQ(el,it,o){
  const tags=`<span class="tag">M${it.mod} · ${esc(it.topic)}</span>${it.calc?`<span class="tag">números nuevos</span>`:""}${it.hard?`<span class="tag hd">versión exigente</span>`:""}`;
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
    fb.innerHTML=`<b>${ok?"Bien.":"No."}</b> ${ok?"":`Correcta: <b>${shown}</b>. `}${it.exp}`+notaHtml(it);
    el.querySelector(".fbbox").appendChild(fb);o.done(ok,ans,conf)}
  if(useNum){const inp=el.querySelector("#numin"),go=()=>{const x=parseNum(inp.value,it.num.v);if(!isFinite(x)){inp.focus();return}inp.disabled=true;el.querySelector("#numgo").disabled=true;finish(numOk(x,it.num),inp.value,fmtNum(it.num))};
    el.querySelector("#numgo").onclick=go;inp.onkeydown=e=>{if(e.key==="Enter")go()};}
  else el.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(doneF)return;const i=+b.dataset.i,ok=i===it.key;
    el.querySelectorAll(".opt").forEach(x=>{x.disabled=true;x.classList.remove("arm");if(+x.dataset.i===it.key)x.classList.add("good")});if(!ok)b.classList.add("wrong");
    finish(ok,it.opts[i],L[it.key]+") "+it.opts[it.key])});
}
/* Pregunta de desarrollo: escribís, después marcás los puntos clave que cubriste. done(frac) */
function checklist(pts,pre){return`<div class="chk">${pts.map((p,i)=>`<label class="pt"><input type="checkbox" data-p="${i}"${pre&&pre[i]?" checked":""}><span>${p}</span></label>`).join("")}</div>`}
function renderEssay(el,it,o){el.__it=it;const draft=LS.get("draft:"+it.id,"");
  el.innerHTML=`${o.head||""}<div><span class="tag">M${it.mod} · ${esc(it.topic)}</span><span class="tag ex">desarrollo</span></div><p class="q">${it.q}</p>
   <textarea id="es-tx" rows="7" aria-label="Tu respuesta" placeholder="Escribí tu respuesta como en el examen: idea central, mecanismo, evidencia o ejemplo, conclusión.">${esc(draft)}</textarea>
   <div class="row" style="margin-top:8px"><button class="btn pri" id="es-show">Ver puntos clave</button><span class="xs mu">El borrador queda solo en este dispositivo.</span></div><div id="es-chk"></div>`;
  const tx=el.querySelector("#es-tx");tx.oninput=()=>LS.set("draft:"+it.id,tx.value);
  el.querySelector("#es-show").onclick=()=>{el.querySelector("#es-show").disabled=true;const box=el.querySelector("#es-chk");
    box.innerHTML=`<p class="sm" style="margin:12px 0 6px"><b>Marcá los puntos que tu respuesta cubre</b> (con el concepto bien explicado, no solo nombrado):</p>${checklist(it.pts)}<div class="row" style="margin-top:8px"><button class="btn pri" id="es-ok">Registrar</button></div>`;
    box.querySelector("#es-ok").onclick=()=>{const n=box.querySelectorAll("input:checked").length,frac=n/it.pts.length;box.querySelectorAll("input").forEach(x=>x.disabled=true);box.querySelector("#es-ok").disabled=true;tx.readOnly=true;
      const fb=document.createElement("div");fb.className="fb "+(frac>=.75?"ok":"no");fb.innerHTML=`<b>${n} de ${it.pts.length} puntos.</b> ${frac>=.75?"Respuesta completa.":frac>=.5?"Te faltan piezas: repasá la lección y reescribila agregando lo que no marcaste.":"Floja: releé la lección antes de volver a intentarlo."}`;box.appendChild(fb);
      LS.del("draft:"+it.id);o.done(frac,tx.value)}}}
function recordQ(it,ok,ans,conf,src,extra){const xp=ok?(it.calc?15:10):2;
  return save(Object.assign({cid:"q:"+it.qk,kind:"q",qk:it.qk,src,mod:it.mod,topic:it.topic,title:String(it.q).replace(/<[^>]+>/g,"").slice(0,140),correct:ok,answer:String(ans).replace(/<[^>]+>/g,"").slice(0,120),conf:conf||null,xp},extra||{})).xp}
function recordEssay(it,frac,txt,src,extra){const xp=Math.round(5+15*frac);
  return save(Object.assign({cid:"q:"+it.qk,kind:"q",qk:it.qk,src,mod:it.mod,topic:it.topic,essay:true,title:String(it.q).replace(/<[^>]+>/g,"").slice(0,140),correct:frac>=.75,score:+frac.toFixed(2),answer:String(txt||"").slice(0,120),xp},extra||{})).xp}

/* ───────── Aprender ───────── */
let lview=null;
function renderLearn(){const v=$("v-learn");if(lview)return renderLesson(lview);
  const rd=readSet(),acc=accBy(r=>r.les||null),next=TFI_LESSONS.find(l=>!rd.has(l.id));
  v.innerHTML=`<div class="card"><h2>Cómo usar la app</h2><p class="sm mu">Seguí las lecciones en orden: cada una termina con preguntas conceptuales y, cuando el tema lo permite, cálculos con números nuevos. En «Practicar» la mezcla insiste en tus temas flojos y el modo «Desarrollo» entrena las preguntas a escribir. «Simulacro» combina opción múltiple, un ejercicio numérico y una pregunta de desarrollo.</p>
   ${next?`<button class="btn pri" data-l="${next.id}">Seguí por acá: ${esc(next.t)}</button>`:`<p><b>Leíste todas las lecciones.</b> Ahora: simulacros, desarrollo y repaso de errores.</p>`}</div>`+
   TFI_MODS.map(m=>{const ls=TFI_LESSONS.filter(l=>l.mod===m.n),dn=ls.filter(l=>rd.has(l.id)).length;
    return`<div class="card"><div class="row" style="justify-content:space-between"><h2>Módulo ${m.n} · ${esc(m.t)}</h2><span class="xs mu">${dn}/${ls.length} leídas</span></div><p class="sm mu" style="margin:0 0 4px">${esc(m.c)}</p>
     ${ls.map(l=>{const a=acc[l.id];return`<button class="les" data-l="${l.id}"><span>${esc(l.t)}</span><span class="st${rd.has(l.id)?" done":""}">${rd.has(l.id)?"✓ leída":"sin leer"}${a?` · ${a.c}/${a.n}`:""}</span></button>`}).join("")}</div>`}).join("");
  v.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{lview=b.dataset.l;renderLesson(lview);window.scrollTo(0,0)})}
function lessonItems(l){return sh([...l.qs.map(id=>fromBank(BANK[id])),...sh(l.gens).slice(0,3).map(g=>fromGen(g))])}
function renderLesson(id){const l=LES[id],v=$("v-learn"),m=MOD[l.mod],ix=TFI_LESSONS.indexOf(l),nx=TFI_LESSONS[ix+1];
  v.innerHTML=`<div class="row" style="margin-bottom:8px"><button class="btn" id="l-back">‹ Módulos</button></div>
   <article class="card lesson"><div class="eyebrow">Módulo ${m.n} · ${esc(m.t)}</div><h2>${esc(l.t)}</h2>${l.b}
   <div class="row" style="margin-top:12px"><button class="btn pri" id="l-go">Practicar esta lección (${l.qs.length+Math.min(3,l.gens.length)})</button>${nx?`<button class="btn" id="l-next">Siguiente lección ›</button>`:""}</div></article><div id="l-quiz"></div>`;
  $("l-back").onclick=()=>{lview=null;renderLearn()};if(nx)$("l-next").onclick=()=>{lview=nx.id;renderLesson(nx.id);window.scrollTo(0,0)};
  $("l-go").onclick=()=>{const items=lessonItems(l);let k=0,ok=0;const box=$("l-quiz");$("l-go").disabled=true;
    const step=()=>{if(k>=items.length){const first=!readSet().has(l.id);save({cid:"lesson:"+l.id,kind:"lesson",les:l.id,mod:l.mod,title:l.t,score:ok+"/"+items.length,xp:first?20:5});
        box.innerHTML=`<div class="card"><h3>Lección completa: ${ok}/${items.length}</h3><p class="sm mu">${ok===items.length?"Impecable.":ok>=items.length*.6?"Bien. Lo que erraste vuelve en «Repasar errores».":"Releé la lección y volvé a intentarlo: los cálculos cambian números en cada intento."}</p><div class="row">${nx?`<button class="btn pri" id="q-next">Siguiente lección ›</button>`:""}<button class="btn" id="q-again">Repetir</button></div></div>`;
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
  const bank=TFI_BANK.filter(b=>okMod(b.mod)),gens=TFI_G.list().filter(g=>okMod(g.mod)),ess=TFI_ESSAYS.filter(d=>okMod(d.mod));
  const all=()=>{const a=[];bank.forEach(b=>a.push({k:"b:"+b.id,t:b.t,mk:()=>fromBank(b)}));gens.forEach(g=>a.push({k:"g:"+g.id,t:g.topic,w:2,mk:()=>fromGen(g.id)}));return a};
  if(pk==="teo")bank.forEach(b=>out.push({k:"b:"+b.id,t:b.t,mk:()=>fromBank(b)}));
  else if(pk==="hard")gens.filter(g=>TFI_G.hasHard(g.id)).forEach(g=>out.push({k:"g:"+g.id,t:g.topic,mk:()=>fromGen(g.id,null,{lv:2})}));
  else if(pk==="calc")gens.forEach(g=>out.push({k:"g:"+g.id,t:g.topic,mk:()=>fromGen(g.id)}));
  else if(pk==="dev")ess.forEach(d=>out.push({k:"d:"+d.id,t:d.t,mk:()=>fromEssay(d)}));
  else if(pk==="err"){const a=all();ess.forEach(d=>a.push({k:"d:"+d.id,t:d.t,mk:()=>fromEssay(d)}));return a.filter(c=>last[c.k]&&!last[c.k].correct)}
  else out.push(...all());
  return out}
function pickPractice(){const cs=candidates();if(!cs.length)return null;const acc=accBy(r=>r.topic),last=lastByKey();
  let pool=cs.filter(c=>!recent.includes(c.k));if(!pool.length)pool=cs;
  const w=pool.map(c=>{const a=acc[c.t]||{n:0,c:0},p=(a.c+1)/(a.n+2);return(c.w||1)*(.5+2*(1-p)+(last[c.k]?0:.8)+(last[c.k]&&!last[c.k].correct?1.5:0))});
  let r=Math.random()*w.reduce((s,x)=>s+x,0);for(let i=0;i<pool.length;i++){r-=w[i];if(r<=0)return pool[i]}return pool[pool.length-1]}
function nextBtn(card,xp){const nb=document.createElement("div");nb.className="row";nb.style.marginTop="10px";nb.innerHTML=`<button class="btn pri" id="p-next">Siguiente ›</button><span class="sm mu">+${xp} XP</span>`;card.appendChild(nb);
  $("p-next").onclick=()=>{showPractice();card.scrollIntoView({block:"start",behavior:"smooth"})};$("p-next").focus({preventScroll:true})}
function showPractice(){const card=$("play-card"),c=pickPractice();
  if(!c){card.innerHTML=pk==="err"?`<p><b>No tenés errores pendientes</b> en este filtro. Cada pregunta que erres vuelve acá hasta que la aciertes.</p>`:`<p>No hay preguntas con este filtro.</p>`;return}
  const it=c.mk();pcur=it;recent=[c.k,...recent.filter(x=>x!==c.k)].slice(0,12);
  if(it.essay)return renderEssay(card,it,{done:(frac,txt)=>nextBtn(card,recordEssay(it,frac,txt,"practice"))});
  renderQ(card,it,{numMode:$("f-num").checked,done:(ok,ans,conf)=>nextBtn(card,recordQ(it,ok,ans,conf,"practice"))})}
function initPractice(){const s=$("f-mod");s.innerHTML=`<option value="0">Todos los módulos</option>`+TFI_MODS.map(m=>`<option value="${m.n}">${m.n}. ${esc(m.t)}</option>`).join("");
  s.value=LS.get("pm","0");s.onchange=()=>{LS.set("pm",s.value);showPractice()};
  $("f-num").checked=LS.get("pn",false);$("f-num").onchange=()=>{LS.set("pn",$("f-num").checked);showPractice()};
  document.querySelectorAll("#v-play .chip[data-k]").forEach(b=>{b.setAttribute("aria-pressed",String(b.dataset.k===pk));b.onclick=()=>{pk=b.dataset.k;LS.set("pk",pk);document.querySelectorAll("#v-play .chip[data-k]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));showPractice()}})}

/* ───────── Simulacro ───────── */
/* No hay modelo oficial: formato propio. A: 30 de opción múltiple (20 conceptuales + 10 cálculos, 2 puntos, sin restar).
   B: un ejercicio numérico (20). C: una pregunta de desarrollo autoevaluada con puntos clave (20). Aprobás con 60/100. */
let EX=LS.get("exam",null),exTimer=0;
function buildExam(mode){const hv=mode==="hard",teo=[];
  TFI_MODS.forEach(m=>teo.push(...sh(TFI_BANK.filter(b=>b.mod===m.n)).slice(0,TFI_EXAMCFG.per[m.n]).map(b=>fromBank(b))));
  const calc=sh(TFI_G.list()).slice(0,NA-teo.length).map(g=>fromGen(g.id,null,{lv:hv&&TFI_G.hasHard(g.id)?2:1}));
  const A=sh([...teo,...calc]).map((it,n)=>Object.assign(it,{n:n+1})),B=TFI_G.PB[Math.floor(Math.random()*TFI_G.PB.length)](),C=fromEssay(TFI_ESSAYS[Math.floor(Math.random()*TFI_ESSAYS.length)]);
  return{mode,t0:Date.now(),stage:"A",cur:0,A,ansA:A.map(()=>null),B,ansB:[],C,txtC:"",chkC:C.pts.map(()=>false)}}
const keep=()=>LS.set("exam",EX);
const modeName=m=>m==="hard"?"Simulacro exigente":"Simulacro";
function renderExam(){const v=$("v-exam");clearInterval(exTimer);
  if(!EX){const hist=log.filter(r=>r.kind==="exam").sort((a,b)=>b.at-a.at);
    v.innerHTML=`<div class="card"><h2>Simulacro</h2><p class="sm">No hay un modelo de examen de TFI cargado, así que el formato es propio: <b>Parte A</b>, ${NA} preguntas de opción múltiple (20 conceptuales y 10 de cálculo) de ${PA} puntos, <b>sin restar</b> por error (60). <b>Parte B</b>, un ejercicio numérico (20). <b>Parte C</b>, una pregunta de desarrollo que autoevaluás con sus puntos clave (20). Aprobás con <b>${PASS}</b>.</p>
     <p class="sm mu">Cuando haya un final o un modelo de examen, el simulacro se puede adaptar a su formato (como se hizo en IMC).</p>
     <div class="opts"><button class="btn pri" id="e-mix">Simulacro (todo el programa)</button><button class="btn" id="e-hard">Simulacro exigente: los cálculos con un detalle más</button></div></div>
     ${hist.length?`<div class="card"><h3>Simulacros anteriores</h3><table><tr><th>Fecha</th><th>Tipo</th><th>A</th><th>B</th><th>C</th><th>Total</th></tr>${hist.slice(0,10).map(h=>`<tr><td>${new Date(h.at).toLocaleDateString("es-AR")}</td><td>${modeName(h.mode)}</td><td>${nf(h.a,0)}</td><td>${nf(h.b,1)}</td><td>${nf(h.c,1)}</td><td class="${h.pass?"pass":"fail"}">${nf(h.total,1)}</td></tr>`).join("")}</table></div>`:""}`;
    $("e-mix").onclick=()=>{EX=buildExam("mix");keep();renderExam()};$("e-hard").onclick=()=>{EX=buildExam("hard");keep();renderExam()};return}
  if(EX.stage==="A")return renderA();if(EX.stage==="B")return renderB();if(EX.stage==="S")return renderSelf();return renderResult()}
function clock(el){const f=()=>{const s=Math.floor((Date.now()-EX.t0)/1000);el.textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};f();exTimer=setInterval(f,1000)}
function renderA(){const v=$("v-exam"),k=EX.cur,it=EX.A[k],a=EX.ansA[k],n=EX.ansA.filter(x=>x!=null).length;
  v.innerHTML=`<div class="card"><div class="row" style="justify-content:space-between"><b>Parte A · ${k+1} de ${NA}</b><span class="sm mu">Respondidas ${n} · en blanco ${NA-n} · <span id="clk"></span></span></div>
   <div style="margin-top:8px"><span class="tag">M${it.mod} · ${esc(it.topic)}</span>${it.hard?`<span class="tag hd">versión exigente</span>`:""}</div><p class="q">${it.q}</p>
   <div class="opts">${it.opts.map((t,i)=>`<button class="opt${a===i?" sel":""}" data-free="1" data-i="${i}" aria-pressed="${a===i}"><span class="L">${L[i]}</span><span>${t}</span></button>`).join("")}</div>
   <div class="row" style="margin-top:10px"><button class="btn" id="a-prev"${k?"":" disabled"}>‹ Anterior</button><button class="btn" id="a-blank"${a==null?" disabled":""}>Dejar en blanco</button><button class="btn pri" id="a-next">${k<NA-1?"Siguiente ›":"Ir a las Partes B y C ›"}</button></div>
   <div class="grid" aria-label="Preguntas">${EX.A.map((_,i)=>`<button class="cell${EX.ansA[i]!=null?" ans":""}${i===k?" cur":""}" data-j="${i}" aria-label="Pregunta ${i+1}${EX.ansA[i]!=null?", respondida":""}">${i+1}</button>`).join("")}</div>
   <div class="row"><button class="btn" id="a-toB">Pasar a las Partes B y C</button><button class="btn" id="a-quit">Abandonar simulacro</button></div></div>`;
  clock($("clk"));
  v.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;EX.ansA[k]=EX.ansA[k]===i?null:i;keep();renderA()});
  const go=j=>{EX.cur=j;keep();renderA()};
  $("a-prev").onclick=()=>go(k-1);$("a-blank").onclick=()=>{EX.ansA[k]=null;keep();renderA()};
  $("a-next").onclick=()=>k<NA-1?go(k+1):toB();$("a-toB").onclick=toB;
  v.querySelectorAll(".cell").forEach(b=>b.onclick=()=>go(+b.dataset.j));
  $("a-quit").onclick=()=>{if(confirm("¿Abandonar el simulacro? No se guarda el resultado.")){EX=null;LS.del("exam");renderExam()}}}
function toB(){EX.stage="B";keep();renderExam();window.scrollTo(0,0)}
function renderB(){const v=$("v-exam"),ex=EX.B;
  v.innerHTML=`<div class="row" style="margin-bottom:8px"><button class="btn" id="b-back">‹ Volver a la Parte A</button><span class="sm mu">Tiempo: <span id="clk"></span></span></div>
   <div class="card"><h3>Parte B · ${esc(ex.t)} <span class="mu sm">(${PB} puntos)</span></h3><div class="datos">${ex.intro}</div>
   ${ex.parts.map((p,j)=>{const a=EX.ansB[j];return`<div class="part"><p style="margin:0 0 8px">${p.q}</p>${p.type==="num"?`<div class="num"><input data-j="${j}" inputmode="decimal" autocomplete="off" aria-label="Respuesta ${esc(p.q.slice(0,2))}" value="${a!=null?esc(a):""}"><span class="mu">${esc(p.unit)}</span></div>`
     :`<div class="opts">${p.opts.map((t,i)=>`<button class="opt${a===i?" sel":""}" data-free="1" data-j="${j}" data-i="${i}" aria-pressed="${a===i}"><span class="L">${L[i]}</span><span>${t}</span></button>`).join("")}</div>`}</div>`}).join("")}</div>
   <div class="card"><h3>Parte C · Desarrollo <span class="mu sm">(${PC} puntos)</span></h3><p class="q">${EX.C.q}</p><textarea id="c-tx" rows="9" aria-label="Respuesta de desarrollo" placeholder="Idea central, mecanismo, evidencia o ejemplo, conclusión.">${esc(EX.txtC||"")}</textarea></div>
   <div class="card"><button class="btn pri" id="b-done">Entregar examen</button> <span class="sm mu">Después autoevaluás el desarrollo con sus puntos clave.</span></div>`;
  clock($("clk"));
  v.querySelectorAll("input[data-j]").forEach(inp=>inp.oninput=()=>{EX.ansB[+inp.dataset.j]=inp.value;keep()});
  v.querySelectorAll(".opt[data-j]").forEach(b=>b.onclick=()=>{const j=+b.dataset.j,i=+b.dataset.i;EX.ansB[j]=EX.ansB[j]===i?null:i;keep();
    v.querySelectorAll(`.opt[data-j="${j}"]`).forEach(x=>{const s=+x.dataset.i===EX.ansB[j];x.classList.toggle("sel",s);x.setAttribute("aria-pressed",String(s))})});
  $("c-tx").oninput=()=>{EX.txtC=$("c-tx").value;keep()};
  $("b-back").onclick=()=>{EX.stage="A";keep();renderExam()};
  $("b-done").onclick=()=>{const blanks=EX.ansA.filter(x=>x==null).length;if(!confirm(`¿Entregar? Parte A: ${NA-blanks} respondidas, ${blanks} en blanco.`))return;EX.stage="S";EX.min=Math.round((Date.now()-EX.t0)/60000);keep();renderExam();window.scrollTo(0,0)}}
function renderSelf(){const v=$("v-exam");
  v.innerHTML=`<div class="card"><h2>Parte C · autoevaluación</h2><p class="q">${EX.C.q}</p><div class="datos" style="white-space:pre-wrap">${EX.txtC?esc(EX.txtC):"<i>(sin respuesta)</i>"}</div>
   <p class="sm" style="margin:12px 0 6px"><b>Marcá los puntos que tu respuesta cubre</b>, siendo exigente: cuenta si está explicado, no si está nombrado. Cada punto vale ${nf(PC/EX.C.pts.length,1)}.</p>${checklist(EX.C.pts,EX.chkC)}
   <div class="row" style="margin-top:10px"><button class="btn pri" id="s-done">Ver resultado</button></div></div>`;
  v.querySelectorAll(".chk input").forEach(x=>x.onchange=()=>{EX.chkC[+x.dataset.p]=x.checked;keep()});
  $("s-done").onclick=()=>{if(!EX.txtC)EX.chkC=EX.chkC.map(()=>false);grade();EX.stage="done";keep();renderExam();window.scrollTo(0,0)}}
function grade(){let c=0,w=0;EX.A.forEach((it,i)=>{const a=EX.ansA[i];if(a==null)return;if(a===it.key)c++;else w++});
  const each=PB/EX.B.parts.length,bp=EX.B.parts.map((p,j)=>{const a=EX.ansB[j];const ok=p.type==="num"?a!=null&&a!==""&&numOk(parseNum(a,p.v),p):a===p.key;return ok?each:0});
  const nC=EX.chkC.filter(Boolean).length,A=c*PA,B=+bp.reduce((s,x)=>s+x,0).toFixed(2),C=+(PC*nC/EX.C.pts.length).toFixed(2),T=+(A+B+C).toFixed(2),pass=T>=PASS;
  EX.res={c,w,bl:NA-c-w,A,B,C,T,pass,bp,min:EX.min||Math.round((Date.now()-EX.t0)/60000)};
  EX.A.forEach((it,i)=>{const a=EX.ansA[i];if(a==null)return;recordQ(it,a===it.key,it.opts[a],null,"exam",{xp:0})});
  EX.B.parts.forEach((p,j)=>{const a=EX.ansB[j];if(a==null||a==="")return;const qk="pb:"+EX.B.mod+String.fromCharCode(97+j);save({cid:"q:"+qk,kind:"q",qk,src:"exam",mod:EX.B.mod,topic:EX.B.topic,title:p.q.slice(0,140),correct:bp[j]>0,answer:p.type==="num"?String(a):p.opts[a],xp:0})});
  if(EX.txtC)recordEssay(EX.C,nC/EX.C.pts.length,EX.txtC,"exam",{xp:0});
  const xp=Math.max(10,Math.round(T/2));
  save({cid:"exam:"+EX.mode,kind:"exam",mode:EX.mode,title:modeName(EX.mode),a:A,b:B,c:C,total:T,pass,right:c,wrong:w,blank:NA-c-w,min:EX.res.min,xp});
  toast(`Simulacro: ${nf(T,1)} puntos (+${xp} XP)`)}
function renderResult(){const v=$("v-exam"),r=EX.res,ex=EX.B;
  v.innerHTML=`<div class="card"><div class="eyebrow">${modeName(EX.mode)} · ${r.min} min</div><div class="score ${r.pass?"pass":"fail"}">${nf(r.T,1)} / 100</div><p><b>${r.pass?"Aprobado":"Desaprobado: menos de "+PASS}</b></p>
   <table><tr><td>Parte A</td><td>${r.c} bien · ${r.w} mal · ${r.bl} en blanco</td><td><b>${nf(r.A,0)}</b> / ${NA*PA}</td></tr><tr><td>Parte B · ejercicio</td><td></td><td><b>${nf(r.B,1)}</b> / ${PB}</td></tr><tr><td>Parte C · desarrollo</td><td>autoevaluada</td><td><b>${nf(r.C,1)}</b> / ${PC}</td></tr></table>
   <div class="row" style="margin-top:10px"><button class="btn pri" id="r-new">Nuevo simulacro</button></div></div>
   <div class="card"><h3>Parte A: revisión</h3><div class="grid">${EX.A.map((it,i)=>{const a=EX.ansA[i];return`<button class="cell ${a==null?"blank":a===it.key?"good":"wrong"}" data-j="${i}" aria-label="Pregunta ${i+1}: ${a==null?"en blanco":a===it.key?"bien":"mal"}">${i+1}</button>`}).join("")}</div><div id="r-one"></div></div>
   <div class="card"><h3>Parte B: ${esc(ex.t)}</h3><div class="datos">${ex.intro}</div>${ex.parts.map((p,j)=>{const a=EX.ansB[j],ok=r.bp[j]>0;
     return`<div class="part"><p style="margin:0">${p.q}</p><p class="sm" style="margin:4px 0"><span class="${ok?"pass":"fail"}">${ok?"✓":"✗"}</span> Tu respuesta: ${a==null||a===""?"—":p.type==="num"?esc(a):esc(p.opts[a])} · Correcta: <b>${p.type==="num"?fmtNum(p):esc(p.opts[p.key])}</b></p><div class="fb ${ok?"ok":"no"}">${p.exp}</div></div>`}).join("")}</div>
   <div class="card"><h3>Parte C: puntos clave</h3><p class="q">${EX.C.q}</p><ul class="sm">${EX.C.pts.map((p,i)=>`<li>${EX.chkC[i]?"✓":"✗"} ${p}</li>`).join("")}</ul></div>`;
  const one=j=>{const it=EX.A[j],a=EX.ansA[j];$("r-one").innerHTML=`<div class="part"><div class="xs mu">Pregunta ${j+1}</div><p class="q">${it.q}</p><div class="opts">${it.opts.map((t,i)=>`<div class="opt ${i===it.key?"good":i===a?"wrong":""}"><span class="L">${L[i]}</span><span>${t}</span></div>`).join("")}</div><div class="fb ${a===it.key?"ok":"no"}">${a==null?"En blanco. ":""}${it.exp}${notaHtml(it)}</div></div>`};
  v.querySelectorAll("#v-exam .grid .cell").forEach(b=>b.onclick=()=>{one(+b.dataset.j);$("r-one").scrollIntoView({block:"nearest",behavior:"smooth"})});
  const first=EX.A.findIndex((it,i)=>EX.ansA[i]!==it.key);one(first<0?0:first);
  $("r-new").onclick=()=>{EX=null;LS.del("exam");renderExam()}}

/* ───────── Progreso ───────── */
function renderProg(){const v=$("v-prog"),as=answers(),ok=as.filter(r=>r.correct).length,rd=readSet(),byM=accBy(r=>r.mod),byT=accBy(r=>r.topic),byC=accBy(r=>r.conf),ex=log.filter(r=>r.kind==="exam").sort((a,b)=>a.at-b.at),es=as.filter(r=>r.essay);
  const bar=(lab,a)=>`<div class="bar"><span>${lab}</span><span class="meter"><i style="width:${a&&a.n?a.c/a.n*100:0}%"></i></span><span>${a&&a.n?Math.round(a.c/a.n*100)+"%":"—"}</span></div>`;
  const weak=Object.entries(byT).filter(([,a])=>a.n>=3).sort((x,y)=>x[1].c/x[1].n-y[1].c/y[1].n).slice(0,6);
  v.innerHTML=`<div class="card"><h2>Resumen</h2><table><tr><td>Preguntas respondidas</td><td><b>${as.length}</b></td></tr><tr><td>Acierto general</td><td><b>${as.length?Math.round(ok/as.length*100)+"%":"—"}</b></td></tr><tr><td>Lecciones leídas</td><td><b>${rd.size}/${TFI_LESSONS.length}</b></td></tr><tr><td>Desarrollos</td><td><b>${es.length}</b>${es.length?` · cobertura media ${Math.round(es.reduce((s,r)=>s+(r.score||0),0)/es.length*100)}%`:""}</td></tr><tr><td>Simulacros</td><td><b>${ex.length}</b>${ex.length?` · último ${nf(ex[ex.length-1].total,1)} · mejor ${nf(Math.max(...ex.map(e=>e.total)),1)}`:""}</td></tr></table></div>
   <div class="card"><h2>Acierto por módulo</h2>${TFI_MODS.map(m=>bar(`${m.n}. ${esc(m.t)} <span class="xs mu">(${(byM[m.n]||{n:0}).n})</span>`,byM[m.n])).join("")}</div>
   <div class="card"><h2>Temas más flojos</h2>${weak.length?weak.map(([t,a])=>bar(`${esc(t)} <span class="xs mu">(${a.n})</span>`,a)).join(""):`<p class="sm mu">Aparecen cuando respondas al menos 3 preguntas de un tema.</p>`}</div>
   <div class="card"><h2>Calibración</h2><p class="sm mu">Cuánto acertás según la confianza que marcaste antes de responder. Si «Seguro» acierta poco, estás confundiendo familiaridad con dominio.</p>
    ${bar("Seguro",byC.seguro)}${bar("Dudo",byC.dudo)}${bar("Adivino",byC.adivino)}</div>
   ${ex.length?`<div class="card"><h2>Simulacros</h2><table><tr><th>Fecha</th><th>Tipo</th><th>A</th><th>B</th><th>C</th><th>Total</th></tr>${ex.slice().reverse().map(h=>`<tr><td>${new Date(h.at).toLocaleDateString("es-AR")}</td><td>${modeName(h.mode)}</td><td>${nf(h.a,0)}</td><td>${nf(h.b,1)}</td><td>${nf(h.c,1)}</td><td class="${h.pass?"pass":"fail"}">${nf(h.total,1)}</td></tr>`).join("")}</table></div>`:""}`}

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
return{get log(){return log},save,setTab,buildExam,parseNum,numOk,get EX(){return EX},set EX(x){EX=x}};
})();
