/* PyE · contenido propio: módulos, lecciones y banco de preguntas conceptuales.
   Redactado a partir del programa 2024 y de las filminas y prácticas de la cátedra (sin copiar texto).
   nota: aclaración que se muestra después de responder (p. ej. un error en el material de clase). */
const PYE_MODS=[
 {n:1,t:"Retornos y estadística descriptiva",c:"Medias aritmética y geométrica, tasas, dispersión, asimetría, curtosis, correlación y retornos ponderados."},
 {n:2,t:"Medidas de riesgo y análisis técnico",c:"Sharpe, Treynor y compañía, VaR empírico, CVaR, VaR incremental y marginal, e indicadores técnicos."},
 {n:3,t:"Probabilidad y decisiones",c:"Axiomas, probabilidad condicional, Bayes, valor esperado, árboles de decisión y valor de la información."},
 {n:4,t:"Utilidad y portafolios",c:"Utilidad esperada, equivalente cierto, prima de riesgo, portafolios de dos activos, Markowitz y beta."},
 {n:5,t:"Distribuciones y VaR",c:"Bernoulli, binomial, Poisson, normal, VaR normal, escalado temporal e inventarios con demanda incierta."},
 {n:6,t:"Simulación de Montecarlo",c:"Números aleatorios, método de la inversa, diseño de simulaciones y precisión."},
 {n:7,t:"Estimación, tests y A/B testing",c:"Estimadores, error estándar, TCL, intervalos de confianza, tamaño muestral, tests y A/B testing."},
 {n:8,t:"Regresión",c:"Correlación, MCO, tests t y F, R² ajustado, dummies, supuestos y sus violaciones, CAPM y event study."}];

const PYE_LESSONS=[
/* ── Módulo 1 ── */
{id:"m1a",mod:1,t:"Medias: aritmética, geométrica y tasas",gens:["geo","tasas"],qs:["p101","p102","p103","p104"],b:`
<p>Hay dos promedios que en finanzas no son intercambiables:</p>
<ul><li><b>Media aritmética</b> x̄ = Σx/n: es la que estima el <i>retorno esperado de un período</i>. El retorno esperado de un portafolio es el promedio <b>ponderado aritmético</b> de los retornos esperados de los activos.</li>
<li><b>Media geométrica</b> [Π(1 + r<sub>t</sub>)]<sup>1/n</sup> − 1: es la tasa constante que, compuesta n períodos, da el mismo capital final. Es el <b>retorno efectivo</b> de una inversión que capitaliza.</li></ul>
<div class="f">Geométrica ≤ Aritmética &nbsp;&nbsp; (igualdad solo si todos los r son iguales) &nbsp;&nbsp; G ≈ A − σ²/2</div>
<p>Ejemplo clásico: +50% y luego −33,3%. La aritmética da +8,3%, pero el capital terminó igual: el efectivo es 0%. Cuanto más volátil la serie, más grande la brecha.</p>
<p><b>Tasas.</b> Un plazo fijo renovado con tasas mensuales distintas: el capital final es C<sub>0</sub>·Π(1 + r<sub>m</sub>), la TEA es Π(1 + r<sub>m</sub>) − 1 y la <b>tasa mensual equivalente</b> es la media geométrica. La media aritmética corresponde a interés <i>simple</i>; la geométrica, a interés <i>compuesto</i>.</p>
<p><b>Mediana y moda.</b> La mediana es el valor del medio de los datos ordenados (con n par, el promedio de los dos centrales); es robusta a extremos. Con datos asimétricos media y mediana se separan: en una distribución con asimetría positiva, media &gt; mediana.</p>
<p class="key">Idea clave: aritmética para «qué espero el próximo período», geométrica para «cuánto crecí por período».</p>`},
{id:"m1b",mod:1,t:"Dispersión y forma: CV, asimetría y curtosis",gens:["cv"],qs:["p105","p106","p107","p108","p109","p110"],b:`
<p><b>Rango</b> (máx − mín) depende de dos datos extremos; el <b>rango intercuartil</b> (P75 − P25) los saca, pero en finanzas se usa poco. La <b>varianza</b> s² = Σ(x − x̄)²/(n − 1) está en unidades al cuadrado; por eso se reporta el <b>desvío</b> s, en la unidad de la variable: es el riesgo <i>absoluto</i> de errarle a la media.</p>
<p><b>Coeficiente de variación</b> CV = s/x̄: riesgo <i>relativo</i>. Sirve para comparar grupos con medias muy distintas (ventas de PyMEs contra corporaciones). Problema: no sirve si la media es cercana a cero o negativa (típico en retornos).</p>
<div class="f">Var(a·X + b) = a²·Var(X) &nbsp;&nbsp;&nbsp; Desvío(a·X + b) = |a|·Desvío(X)</div>
<p><b>Asimetría (skewness).</b> En Excel, SKEW. Mayor a +1: asimetría positiva marcada; menor a −1: negativa; entre −1 y 1, relativamente simétrica. Asimetría <b>negativa</b> = cola izquierda larga: más chance de pérdidas extremas. Un modelo que supone simetría <i>subestima</i> el riesgo de esos activos.</p>
<p><b>Curtosis.</b> Mide concentración en el centro y peso de las colas. Excel (KURT) da el <b>exceso</b> de curtosis: 0 para la normal (mesocúrtica), &gt; 0 leptocúrtica (más pico y colas más pesadas), &lt; 0 platicúrtica. Dos activos pueden tener igual media y desvío y muy distinto riesgo de cola (<i>fat tails</i>).</p>
<p>El «cisne negro» de Taleb combina las dos cosas: retornos estables casi siempre y, de vez en cuando, un desastre (curtosis alta + asimetría negativa). Es el perfil que el desvío estándar no captura.</p>
<div class="nota">Las filminas de riesgo dicen que «en distribuciones normales no hay simetría». Es al revés: la normal <b>es</b> simétrica (asimetría 0, exceso de curtosis 0). La idea correcta es que con la normal la forma no agrega información y por eso alcanzan media y desvío.</div>
<p class="key">Idea clave: el desvío mide dispersión, no forma. Asimetría negativa y exceso de curtosis positivo son riesgo que el desvío esconde.</p>`},
{id:"m1c",mod:1,t:"Covarianza, correlación y retornos ponderados",gens:["twr"],qs:["p111","p112","p113","p114","p115","p116"],b:`
<p><b>Covarianza</b>: signo de la relación lineal entre X e Y, en unidades de X·Y (difícil de leer). <b>Correlación</b> r = s<sub>XY</sub>/(s<sub>X</sub>s<sub>Y</sub>), entre −1 y 1: mide la <i>intensidad</i> de la relación <b>lineal</b>. Lo que importa para la intensidad es el valor absoluto: −0,77 es más fuerte que 0,69.</p>
<ul><li>Independencia ⇒ correlación 0, pero <b>correlación 0 no implica independencia</b>: y = x² con x simétrica tiene r = 0 y dependencia perfecta.</li>
<li>La correlación no dice nada de la pendiente: r = 1 con pendiente 0,01 o 100.</li>
<li>Correlación móvil (ventana de n): muestra que la relación entre activos cambia en el tiempo, y suele subir en crisis.</li></ul>
<p><b>Medir la performance de un administrador.</b></p>
<ul><li><b>Money-weighted (TIR)</b>: la tasa que hace VAN = 0 con todos los aportes y retiros. Depende del monto y del momento de los flujos del cliente, que el administrador no controla.</li>
<li><b>Time-weighted</b>: se valúa la cartera justo antes de cada flujo, se calcula el retorno de cada subperíodo y se encadenan: (1 + r<sub>1</sub>)(1 + r<sub>2</sub>)… − 1. Varios años: media geométrica. Es el estándar de la industria.</li></ul>
<p class="key">Idea clave: correlación mide asociación lineal, no causalidad ni dependencia general. Para juzgar al gestor, time-weighted.</p>`},
/* ── Módulo 2 ── */
{id:"m2a",mod:2,t:"Medidas de riesgo y ratios de performance",gens:["sharpe"],qs:["p201","p202","p203","p204","p205"],b:`
<p>No hay una única medida de riesgo: cada una responde otra pregunta.</p>
<ul><li><b>Desvío / CV</b>: cuánto me alejo de la media (en absoluto / en relativo).</li>
<li><b>Sharpe</b> = (E[R] − r<sub>f</sub>)/σ: exceso de retorno por unidad de riesgo <b>total</b>. Sharpe notó que lo estable es la prima de riesgo, no el retorno. Es como un CV invertido sobre la prima.</li>
<li><b>Treynor</b> = (E[R] − r<sub>f</sub>)/β: idem por unidad de riesgo <b>sistemático</b>. Tiene sentido para un activo que es parte chica de una cartera diversificada.</li>
<li><b>Sortino</b>: como Sharpe pero divide por el desvío <i>a la baja</i> (solo lo malo).</li>
<li><b>Roy (safety first)</b> = (E[R] − retorno mínimo objetivo)/σ.</li>
<li><b>Information ratio</b> = (E[R] − benchmark)/tracking error: cuánto le gana al índice por unidad de desvío respecto del índice.</li>
<li><b>Alfa de Jensen</b>: retorno por encima del que predice el CAPM.</li></ul>
<p>Sharpe y Treynor ordenan distinto cuando un fondo tiene mucho riesgo diversificable (σ alto con β bajo).</p>
<p class="key">Idea clave: todos son «premio / riesgo»; cambian el premio (vs. r<sub>f</sub>, vs. objetivo, vs. benchmark) o el riesgo (σ, β, σ a la baja, tracking error).</p>`},
{id:"m2b",mod:2,t:"VaR empírico, CVaR, VaR incremental y marginal",gens:["varEmp"],qs:["p206","p207","p208","p209","p210","p211","p212"],b:`
<p><b>Value at Risk</b> (Jorion): la peor pérdida esperada en un período dado, con cierto nivel de confianza, en condiciones normales de mercado. «VaR al 95% mensual de −8%» = con 95% de confianza no se pierde más de 8% en un mes; el 5% de los meses es peor.</p>
<ul><li>El <b>período</b> lo define la frecuencia de los retornos que uso.</li>
<li>«<b>Condiciones normales</b>» = se ignora la cola extrema (los cisnes negros).</li>
<li>Tres formas: <b>empírico/histórico</b> (percentil de los datos), <b>paramétrico</b> o «covariance» (con una distribución; el más común es el normal) y <b>Montecarlo</b>.</li></ul>
<div class="f">VaR empírico al 95% = PERCENTILE.INC(datos; 5%) &nbsp;&nbsp; VaR en $ = M<sub>0</sub> × R<sub>VaR</sub></div>
<p><b>Ventajas:</b> un solo número fácil de explicar; no depende de la aversión al riesgo del inversor; el empírico admite cualquier forma de distribución y se aplica a cualquier activo. <b>Desventajas:</b> pide muchos datos (la cola es rara), y con muchos datos se mezclan regímenes distintos; el paramétrico no es robusto a errores de supuesto; y sobre todo <b>no dice nada de lo que pasa cuando se quiebra el VaR</b>.</p>
<p><b>VaR condicional</b> (expected shortfall, CVaR): promedio de los retornos peores que el VaR. Empírico: AVERAGEIF(datos; "&lt;VaR"). Dos activos con igual VaR pueden tener CVaR muy distinto; se prefiere el CVaR más cercano al VaR. Ventaja: mira toda la cola y la diversificación lo reduce. Desventaja: es una media, sensible a outliers.</p>
<p><b>VaR incremental</b>: cuánto cambia el VaR del portafolio si saco (ex ante: VaR(P) − VaR(P − a)) o agrego (ex post: VaR(P + a) − VaR(P)) una posición entera. <b>VaR marginal</b>: la derivada del VaR respecto del peso de un activo; aproxima el efecto de un cambio <i>chico</i>. El <b>VaR contribución</b> reparte el VaR entre activos; se usa poco porque no dice bien qué vender.</p>
<p class="key">Idea clave: el VaR responde «¿cuánto puedo perder en un mal día normal?»; el CVaR, «¿y si el día es peor que eso?».</p>`},
{id:"m2c",mod:2,t:"Análisis técnico",gens:["rsi","ema","boll","msi"],qs:["p213","p214","p215","p216","p217","p218","p219"],b:`
<p>El análisis técnico intenta pronosticar precios con datos de mercado (precio, volumen, sentimiento). Supone que hay tendencias, que la información no se incorpora al instante y que la historia se repite. La hipótesis de mercados eficientes (forma débil) dice que no debería funcionar.</p>
<ul><li><b>Velas (OHLC)</b>: apertura, máximo, mínimo, cierre. Descriptivo.</li>
<li><b>Media móvil</b> simple de n datos (no centrada: los n últimos; centrada: datos anteriores y posteriores, solo sirve para describir el pasado). <b>Exponencial</b>: EMA<sub>t</sub> = α·P<sub>t</sub> + (1 − α)·EMA<sub>t−1</sub>, con α = 2/(n + 1); pesa más lo reciente.</li>
<li><b>Bandas de Bollinger</b>: media móvil ± 2 desvíos (mismo n, típico 20 o 21). Cierre debajo de la inferior: sobreventa, compra; arriba de la superior: sobrecompra, venta. Bandas anchas = volatilidad alta; <i>squeeze</i> = se viene un movimiento grande, sin dirección.</li>
<li><b>MACD</b> (Appel) = EMA de 12 − EMA de 26. Cruces con su línea de señal se leen como compra/venta.</li>
<li><b>RSI</b> (Wilder) = 100 − 100/(1 + suba promedio/baja promedio), 14 días. &gt; 70 sobrecompra (vender), &lt; 30 sobreventa (comprar).</li>
<li><b>On-balance volume</b> (Granville): suma el volumen de días de suba y resta el de baja; «el volumen anticipa al precio».</li>
<li><b>Arms / TRIN</b> = (volumen promedio de acciones que bajan)/(volumen promedio de las que suben). &gt; 1 bajista, &lt; 1 alcista.</li>
<li><b>Market Sentiment Index</b> = bajistas/(alcistas + bajistas), entre 0 y 1. Contrarian: MSI alto ⇒ comprar.</li>
<li><b>Soporte y resistencia</b>: niveles psicológicos debajo/arriba de los cuales cuesta que pase el precio; cruzarlos es un <i>breakout</i>.</li></ul>
<div class="nota">Las filminas definen MACD = EMA 26 − EMA 12. La definición estándar (Appel) es al revés: <b>EMA 12 − EMA 26</b>, positiva cuando la media rápida está arriba de la lenta. Si en el examen aparece la versión de la filmina, respondé lo que se pide, pero sabé que el signo queda invertido.</div>
<p><b>¿Por qué sobrevive?</b> Con miles de reglas posibles, siempre hay alguna que ajusta bien al pasado (<i>backtesting</i> / data mining) y muchas parecen funcionar en el corto plazo.</p>
<p class="key">Idea clave: las señales de Bollinger, RSI y MSI son de reversión (contrarian); MACD y medias móviles, de tendencia.</p>`},
/* ── Módulo 3 ── */
{id:"m3a",mod:3,t:"Probabilidad, condicional y Bayes",gens:["bayes"],qs:["p301","p302","p303","p304","p305","p306"],b:`
<p><b>Axiomas</b>: P(A) ≥ 0, P(S) = 1, y para eventos <b>mutuamente excluyentes</b> P(A ∪ B) = P(A) + P(B). En general:</p>
<div class="f">P(A ∪ B) = P(A) + P(B) − P(A ∩ B) &nbsp;&nbsp; P(A | B) = P(A ∩ B)/P(B)</div>
<p><b>Independencia</b>: P(A ∩ B) = P(A)·P(B), o sea P(A | B) = P(A). No confundir con excluyentes: dos eventos excluyentes con probabilidad positiva son <i>dependientes</i> (si pasa uno, el otro no puede pasar).</p>
<div class="nota">La práctica 2 dice «si A y B son independientes, P(A ∪ B) = P(A) + P(B)». Eso vale para eventos <b>mutuamente excluyentes</b>. Con independientes: P(A ∪ B) = P(A) + P(B) − P(A)P(B).</div>
<p><b>Probabilidad total</b>: P(A) = Σ P(A | B<sub>i</sub>)·P(B<sub>i</sub>), con B<sub>i</sub> una partición. <b>Bayes</b>:</p>
<div class="f">P(B | A) = P(A | B)·P(B) / P(A)</div>
<p>Aplicación típica: scoring. Si el default es raro, aun un buen modelo genera mayoría de falsos positivos entre los marcados. P(marca | default) ≠ P(default | marca).</p>
<p class="key">Idea clave: excluyentes suman; independientes multiplican. Bayes da vuelta el condicional con la probabilidad base.</p>`},
{id:"m3b",mod:3,t:"Valor esperado y escenarios",gens:["ev"],qs:["p307","p308","p309","p310"],b:`
<p>Con escenarios discretos: E[X] = Σ p<sub>i</sub>x<sub>i</sub>, Var(X) = Σ p<sub>i</sub>(x<sub>i</sub> − E[X])², σ = √Var. Se usan las <b>probabilidades</b>, no el desvío muestral de los valores.</p>
<div class="f">E[a] = a &nbsp; E[X + a] = E[X] + a &nbsp; E[aX + bY] = aE[X] + bE[Y] &nbsp; Var(aX + bY) = a²Var X + b²Var Y + 2ab·Cov</div>
<p>La esperanza es lineal siempre (aunque X e Y sean dependientes); la varianza de una suma necesita la covarianza.</p>
<p>Un <b>neutral al riesgo</b> decide solo por valor esperado: en la práctica 2, el plazo fijo conviene si paga al menos el VE de la mejor alternativa riesgosa. Un <b>averso</b> exige menos para el seguro: compara utilidades esperadas (módulo 4).</p>
<p class="key">Idea clave: VE para el neutral; utilidad esperada para el averso.</p>`},
{id:"m3c",mod:3,t:"Árboles de decisión y valor de la información",gens:["tree"],qs:["p311","p312","p313","p314","p315","p316"],b:`
<p>Un árbol tiene <b>nodos de decisión</b> (cuadrados: elijo yo), <b>nodos de azar</b> (círculos: elige la naturaleza, con probabilidades) y <b>pagos</b> en las hojas. Se resuelve por <b>inducción hacia atrás</b> (<i>backward induction</i>): en cada nodo de azar, valor esperado; en cada nodo de decisión, el máximo; se sube hasta la raíz.</p>
<p><b>Costos hundidos</b> (como preparar una licitación) se restan en todas las ramas donde se incurrieron, ganes o pierdas.</p>
<p><b>Valor de la información.</b></p>
<ul><li><b>Perfecta</b> (VEIP): VE si supiera el estado antes de decidir − VE sin información. Es la cota máxima de lo que vale cualquier estudio.</li>
<li><b>Muestral</b> (VEIM): VE con la prueba gratis − VE sin prueba. Conviene hacer la prueba si cuesta menos que eso.</li></ul>
<p>La información solo vale si puede <b>cambiar la decisión</b>: si con cualquier resultado de la prueba harías lo mismo, vale 0. Las probabilidades posteriores (P(éxito | favorable)) se obtienen con Bayes y deben ser coherentes: P(éxito) = P(fav)·P(éx | fav) + P(desf)·P(éx | desf).</p>
<p><b>Opciones reales</b>: la flexibilidad (esperar, abandonar, expandir) agrega valor por la misma razón: permite cortar las ramas malas.</p>
<p class="key">Idea clave: de atrás para adelante, VE en azar, máximo en decisión. Información = opción de no hacer lo malo.</p>`},
/* ── Módulo 4 ── */
{id:"m4a",mod:4,t:"Utilidad esperada, equivalente cierto y prima de riesgo",gens:["ce"],qs:["p401","p402","p403","p404","p405","p406"],b:`
<p>Con utilidad u(x), el inversor maximiza la <b>utilidad esperada</b> UE = Σ p<sub>i</sub>·u(x<sub>i</sub>), no el valor esperado.</p>
<ul><li><b>u cóncava</b> (√x, ln x, 1 − e<sup>−ax</sup>): averso al riesgo. u(E[X]) &gt; E[u(X)] (Jensen).</li>
<li><b>u lineal</b>: neutral. <b>u convexa</b> (x²): amante del riesgo.</li></ul>
<div class="f">Equivalente cierto: u(EC) = UE ⇒ EC = u<sup>−1</sup>(UE) &nbsp;&nbsp; Prima de riesgo = E[X] − EC</div>
<p>El EC es el monto seguro que deja indiferente frente a la lotería. Para un averso EC &lt; E[X] y la prima es positiva: es lo máximo que pagaría por sacarse el riesgo de encima (seguro). Para elegir entre una lotería y un monto seguro, se compara UE con u(monto) (o EC con el monto).</p>
<p>Ojo con la <b>riqueza total</b>: si la utilidad es sobre la riqueza (el auto chocado de Juan), el EC es riqueza total; lo que acepta por el juicio puede ser EC menos lo que ya tiene seguro.</p>
<p class="key">Idea clave: averso ⇒ EC &lt; VE. La diferencia es la prima de riesgo, y crece con la concavidad y con el riesgo de la lotería.</p>`},
{id:"m4b",mod:4,t:"Portafolios de dos activos y diversificación",gens:["port2","minvar"],qs:["p407","p408","p409","p410","p411"],b:`
<div class="f">E[R<sub>p</sub>] = w<sub>1</sub>E[R<sub>1</sub>] + w<sub>2</sub>E[R<sub>2</sub>] &nbsp;&nbsp; σ<sub>p</sub>² = w<sub>1</sub>²σ<sub>1</sub>² + w<sub>2</sub>²σ<sub>2</sub>² + 2w<sub>1</sub>w<sub>2</sub>ρσ<sub>1</sub>σ<sub>2</sub></div>
<p>El retorno es promedio ponderado; el riesgo <b>no</b>: con ρ &lt; 1, σ<sub>p</sub> es menor que el promedio ponderado de desvíos. Con ρ = 1 no hay diversificación; con ρ = −1 se puede armar un portafolio sin riesgo.</p>
<p><b>Caso Freddo</b>: una heladería con ventas muy estacionales reduce su riesgo agregando un negocio con covarianza negativa (por ejemplo, chocolates en invierno), aunque ese negocio sea volátil por sí solo. Lo que importa es la covarianza.</p>
<div class="f">Mínima varianza: w<sub>1</sub> = (σ<sub>2</sub>² − ρσ<sub>1</sub>σ<sub>2</sub>)/(σ<sub>1</sub>² + σ<sub>2</sub>² − 2ρσ<sub>1</sub>σ<sub>2</sub>)</div>
<p>Con N activos, la varianza del portafolio tiene N varianzas y N(N − 1) covarianzas: cuando N crece, lo que queda es la covarianza promedio. Ese es el riesgo <b>no diversificable</b> (sistemático).</p>
<p><b>Cobertura (hedge)</b>: tomar una posición en un activo correlacionado para reducir la varianza; si no existe el activo exacto, se usa uno parecido (<i>cross hedging</i>) y queda riesgo base.</p>
<p class="key">Idea clave: el retorno se promedia; el riesgo se diversifica según la correlación.</p>`},
{id:"m4c",mod:4,t:"Markowitz, Sharpe máximo y beta",gens:["beta"],qs:["p412","p413","p414","p415","p416"],b:`
<p><b>Markowitz (1952)</b>: min Var(R<sub>p</sub>) sujeto a E[R<sub>p</sub>] = objetivo. Variando el objetivo se traza la <b>frontera de mínima varianza</b>; su tramo superior (arriba del portafolio de mínima varianza global) es la <b>frontera eficiente</b>. Debajo de ese vértice, hay otro portafolio con igual riesgo y más retorno.</p>
<p>Con un activo libre de riesgo, el mejor portafolio riesgoso es el <b>tangente</b>: el que maximiza el Sharpe. Toda combinación de r<sub>f</sub> y el tangente está sobre una recta (CML) que domina la frontera. En Excel se busca probando pesos o con Solver.</p>
<p><b>Beta.</b> En una cartera diversificada, lo que pesa de cada activo es su covarianza con el resto. El CAPM lleva eso a:</p>
<div class="f">β<sub>i</sub> = Cov(R<sub>i</sub>, R<sub>m</sub>)/Var(R<sub>m</sub>) = ρ<sub>im</sub>·σ<sub>i</sub>/σ<sub>m</sub> &nbsp;&nbsp; E[R<sub>i</sub>] = r<sub>f</sub> + β<sub>i</sub>(E[R<sub>m</sub>] − r<sub>f</sub>)</div>
<p>β &gt; 1: amplifica al mercado; β &lt; 1: defensivo. El desvío mide riesgo total (sistemático + idiosincrático); el beta, solo el sistemático, que es el único que el mercado paga.</p>
<p class="key">Idea clave: frontera eficiente = mejor retorno por riesgo; con r<sub>f</sub>, todos eligen el tangente y solo cambian cuánto ponen en r<sub>f</sub>.</p>`},
/* ── Módulo 5 ── */
{id:"m5a",mod:5,t:"Bernoulli, binomial y Poisson",gens:["binom","poisson"],qs:["p501","p502","p503","p504","p505","p506"],b:`
<ul><li><b>Bernoulli(p)</b>: un ensayo, éxito 1 con prob. p. E = p, Var = p(1 − p).</li>
<li><b>Binomial(n, p)</b>: cantidad de éxitos en n ensayos <b>independientes</b> con igual p. E = np, Var = np(1 − p). Excel: BINOM.DIST(k; n; p; TRUE) acumula P(X ≤ k).</li>
<li><b>Poisson(λ)</b>: cantidad de eventos en un intervalo, con tasa promedio λ. E = Var = λ. Excel: POISSON.DIST(k; λ; TRUE). Aproxima a la binomial con n grande y p chico (λ = np).</li>
<li><b>Uniforme</b>: todos los valores del intervalo igual de probables (el dado, discreta; un tiempo de espera entre 2 y 5 minutos, continua).</li></ul>
<div class="f">P(X &gt; k) = 1 − P(X ≤ k) &nbsp;&nbsp; P(X ≥ k) = 1 − P(X ≤ k − 1)</div>
<p>«Más de 1» es X ≥ 2; «al menos 1» es X ≥ 1. Es el error más común.</p>
<p><b>Composición</b>: en la práctica, la probabilidad de que una caja active la garantía (binomial) se usa como p de otra binomial (cuántas de 15 cajas la activan).</p>
<p><b>Aproximación normal</b>: con n grande (o λ grande) ambas se parecen a una normal. Binomial ≈ N(np; √(np(1 − p))). No conviene con p extremo, n chico, ni para colas.</p>
<div class="nota">La práctica 3 dice que la binomial se aproxima con una normal «con desvío igual a n·p·(1 − p)». Eso es la <b>varianza</b>; el desvío es √(n·p·(1 − p)). Si usás NORM.DIST, poné la raíz.</div>
<p class="key">Idea clave: contar éxitos en n intentos ⇒ binomial; contar eventos en un intervalo ⇒ Poisson.</p>`},
{id:"m5b",mod:5,t:"La normal: probabilidades y percentiles",gens:["normProb","normInv"],qs:["p507","p508","p509","p510","p511"],b:`
<p>Simétrica, de campana, determinada por μ y σ. <b>Regla de los desvíos</b>: ≈ 68% en μ ± σ, 95% en μ ± 2σ, 99,7% en μ ± 3σ.</p>
<div class="f">Z = (X − μ)/σ ~ N(0, 1) &nbsp;&nbsp; P(X ≤ x) = NORM.DIST(x; μ; σ; TRUE) &nbsp;&nbsp; x tal que P(X ≤ x) = p: NORM.INV(p; μ; σ)</div>
<ul><li>DIST va de un valor a una probabilidad (acumulada F(x)); INV, de una probabilidad a un valor (percentil).</li>
<li>Con TRUE, Excel da la acumulada; con FALSE, la <i>densidad</i> f(x), que no es una probabilidad.</li>
<li>Valores z útiles: 1,282 (10%), 1,645 (5%), 1,96 (2,5%), 2,326 (1%), 2,576 (0,5%).</li></ul>
<p>Los retornos financieros tienen colas más pesadas que la normal (hechos estilizados: no normalidad y <i>volatility clustering</i>). La normal tiende a subestimar eventos extremos.</p>
<p class="key">Idea clave: probabilidad ⇒ DIST; valor ⇒ INV. «Un mes malo que solo se da en el 25% de los casos» es el percentil 25.</p>`},
{id:"m5c",mod:5,t:"VaR normal y escalado temporal",gens:["varNorm"],qs:["p512","p513","p514","p515"],b:`
<p>Si los retornos son normales, el VaR sale de la inversa de la normal:</p>
<div class="f">R<sub>VaR</sub> = NORM.INV(k; μ; σ) = μ + z<sub>k</sub>·σ &nbsp;&nbsp; VaR = M<sub>0</sub> × R<sub>VaR</sub></div>
<p>Con k = 1%, z = −2,326; 5%, −1,645; 10%, −1,282. Error típico: olvidar μ. Ejemplo (práctica 3): activos de 100 M, μ = 1% semanal, σ = 3,5% ⇒ R<sub>VaR</sub> = 1% − 2,326 × 3,5% = −7,14% ⇒ VaR = −7,14 M.</p>
<p>Si la variable son <b>ganancias</b> en $ (el quiosco con media 1.500 y σ 325), el VaR al 10% es directamente el percentil: 1.500 − 1,2816 × 325 = 1.083,5.</p>
<p><b>Escalado</b>: con retornos iid, la varianza crece con T y el desvío con √T. Con μ = 0, VaR<sub>T</sub> = VaR<sub>1</sub>·√T. No se multiplica por T.</p>
<p><b>Portafolio</b>: σ<sub>p</sub> sale de la fórmula con correlación; por diversificación, VaR<sub>p</sub> ≤ suma de VaR individuales (en el normal con μ = 0, igualdad solo con ρ = 1).</p>
<p>Ventaja frente al empírico: pide pocos parámetros. Desventaja: si la distribución no es normal (colas pesadas), subestima el VaR en confianzas altas.</p>
<p class="key">Idea clave: VaR normal = μ + zσ, escalado con √T.</p>`},
{id:"m5d",mod:5,t:"Inventarios con demanda incierta",gens:["newsv"],qs:["p516","p517","p518"],b:`
<p>Producto perecedero, demanda D aleatoria. Cada unidad vendida deja c<sub>u</sub> (margen; es el costo de quedarse corto) y cada unidad sobrante cuesta c<sub>o</sub> (costo de sobrar). La regla óptima (<i>newsvendor</i>): producir hasta que la probabilidad de vender la última unidad iguale el cociente crítico.</p>
<div class="f">P(D ≤ Q*) = c<sub>u</sub>/(c<sub>u</sub> + c<sub>o</sub>) &nbsp;&nbsp; Q* = NORM.INV(c<sub>u</sub>/(c<sub>u</sub> + c<sub>o</sub>); μ; σ)</div>
<p>Ejemplo de la práctica: μ = 700, σ = 150, gana 10 y pierde 7 ⇒ 10/17 = 0,588 ⇒ Q* ≈ 733. Si sobrar es caro (c<sub>o</sub> &gt; c<sub>u</sub>), Q* &lt; μ.</p>
<p>Si lo que sobra se remata (las remeras al outlet a 50%), c<sub>o</sub> = costo − valor de rescate. «Cubrir el 75% de la demanda» es otra cosa: el percentil 75, que solo coincide con el óptimo si c<sub>u</sub>/(c<sub>u</sub> + c<sub>o</sub>) = 0,75.</p>
<p>Por simulación: se generan miles de demandas, para cada Q candidato se calcula la ganancia promedio y se elige el máximo. Debe dar cerca de la fórmula.</p>
<p class="key">Idea clave: el stock óptimo es un percentil de la demanda, el que fija el cociente crítico.</p>`},
/* ── Módulo 6 ── */
{id:"m6a",mod:6,t:"Números aleatorios y método de la inversa",gens:["invT"],qs:["p601","p602","p603","p604"],b:`
<p>Todo empieza en un generador de uniformes U(0, 1) (RAND() en Excel; son pseudoaleatorios: una secuencia determinística que se ve aleatoria). Para obtener cualquier otra distribución se usa el <b>método de la transformada inversa</b>:</p>
<div class="f">Si U ~ U(0, 1), entonces X = F<sup>−1</sup>(U) tiene distribución F</div>
<ul><li>Normal: NORM.INV(RAND(); μ; σ).</li>
<li>Uniforme continua en [a, b]: a + (b − a)·U.</li>
<li>Exponencial con tasa λ: −ln(1 − U)/λ.</li>
<li>Discreta (dado, escenarios): se parte [0, 1] en tramos de largo igual a cada probabilidad y se ve en qué tramo cae U (BUSCARV/LOOKUP sobre la acumulada). Dado: INT(6·U) + 1.</li>
<li>Binomial: BINOM.INV(n; p; U). Poisson: no hay inversa directa en Excel; se arma la tabla acumulada y se busca.</li></ul>
<p class="key">Idea clave: uniforme + inversa de la acumulada = cualquier distribución.</p>`},
{id:"m6b",mod:6,t:"Diseño de simulaciones y precisión",gens:["mcErr","mcVan"],qs:["p605","p606","p607","p608","p609"],b:`
<p>Pasos: (1) modelo (fórmula del resultado: VAN, ganancia, valor de una opción); (2) identificar las variables inciertas y su distribución; (3) generar N escenarios; (4) calcular el resultado en cada uno; (5) analizar la distribución: media, desvío, histograma, percentiles (VaR por Montecarlo), probabilidad de pérdida.</p>
<p><b>Precisión</b>: la media simulada tiene error estándar σ/√N. Para achicar el error a la mitad hay que <b>cuadruplicar</b> N. El intervalo de 95% para el resultado esperado es x̄ ± 1,96·s/√N.</p>
<p>Ventajas: maneja no linealidades, opciones, dependencias y cualquier distribución; da la distribución completa, no un número. Desventajas: basura entra, basura sale (la distribución supuesta manda); las correlaciones entre variables hay que modelarlas explícitamente; cuesta cómputo.</p>
<p><b>Simulación vs. escenarios vs. árboles</b>: escenarios (pocos casos discretos), árboles (decisiones secuenciales con azar discreto), simulación (azar continuo, sin decisiones intermedias simples).</p>
<p>Aplicaciones del curso: VAN con precio incierto (probabilidad de VAN ≤ 0, VaR del proyecto), stock óptimo, mozos de un restaurante, productos estructurados y derivados.</p>
<p class="key">Idea clave: más simulaciones reducen el error de muestreo (1/√N), no el error de modelo.</p>`},
/* ── Módulo 7 ── */
{id:"m7a",mod:7,t:"Estimadores, error estándar y TCL",gens:[],qs:["p701","p702","p703","p704","p705","p706"],b:`
<p>Un <b>estimador</b> es una regla que, con datos de la muestra, da un valor (la estimación) para un parámetro poblacional desconocido. Como depende de la muestra, es una variable aleatoria con su propia distribución.</p>
<ul><li><b>Insesgado</b>: E[θ̂] = θ (en promedio, le acierta). La media muestral es insesgada; la varianza con n − 1, también.</li>
<li><b>Eficiente</b>: entre los insesgados, el de menor varianza.</li>
<li><b>Consistente</b>: converge al parámetro cuando n → ∞.</li>
<li><b>Suficiente</b>: usa toda la información de la muestra sobre el parámetro.</li></ul>
<p><b>Desvío vs. error estándar.</b> El desvío mide la dispersión de los <i>datos</i>; el error estándar, la del <i>estimador</i> alrededor del parámetro. Para la media: EE = σ/√n.</p>
<p><b>Teorema central del límite</b>: con n grande, la media muestral es aproximadamente normal, <i>cualquiera sea</i> la distribución de la población (con varianza finita). Por eso se usan z y t aunque los datos no sean normales.</p>
<p class="key">Idea clave: más datos achican el error estándar (√n), no el desvío de la población.</p>`},
{id:"m7b",mod:7,t:"Intervalos de confianza y tamaño de muestra",gens:["ciMean","ciProp","nSize"],qs:["p707","p708","p709","p710","p711","p712"],b:`
<div class="f">IC = estimación ± valor crítico × error estándar</div>
<ul><li>Media, σ conocido (o n grande): x̄ ± z<sub>α/2</sub>·σ/√n.</li>
<li>Media, σ desconocido y población normal: x̄ ± t<sub>α/2; n−1</sub>·s/√n. La t tiene colas más pesadas y converge a z cuando n crece.</li>
<li>Proporción (n grande): p̂ ± z<sub>α/2</sub>·√(p̂(1 − p̂)/n).</li></ul>
<p><b>Interpretación</b>: el 95% de los intervalos construidos así contienen el parámetro. Un intervalo ya calculado lo contiene o no; el 95% es del método.</p>
<p>Más confianza ⇒ intervalo más <b>ancho</b>; más n ⇒ más angosto. Un IC al 99% con los mismos datos tiene el <b>mismo centro</b> y es más ancho que el de 95%.</p>
<div class="f">Tamaño de muestra: n = (z·σ/e)² &nbsp;&nbsp; proporción: n = z²·p(1 − p)/e² &nbsp;&nbsp; (siempre redondear para arriba)</div>
<p>Si no se sabe p, el caso más conservador es p = 0,5. Si el error se da en % de la media, e = % × media.</p>
<p class="key">Idea clave: precisión cuesta √n: para la mitad de error, cuatro veces más muestra.</p>`},
{id:"m7c",mod:7,t:"Test de hipótesis",gens:["tTest","propTest","paired"],qs:["p713","p714","p715","p716","p717","p718","p719"],b:`
<p>Se plantean H<sub>0</sub> y H<sub>1</sub> excluyentes. Lo que se quiere <b>probar</b> va en H<sub>1</sub> (la carga de la prueba está del lado de quien afirma). H<sub>0</sub> se rechaza o no se rechaza; <b>nunca se acepta</b>: no rechazar = no hay evidencia suficiente en contra.</p>
<ul><li><b>Error tipo I</b>: rechazar H<sub>0</sub> siendo cierta. Su probabilidad es α (nivel de significatividad), que elijo yo.</li>
<li><b>Error tipo II</b>: no rechazar H<sub>0</sub> siendo falsa (β). <b>Potencia</b> = 1 − β. Para α fijo, sube con n.</li></ul>
<div class="f">t = (x̄ − μ<sub>0</sub>)/(s/√n) ~ t<sub>n−1</sub> &nbsp;&nbsp; z = (p̂ − p<sub>0</sub>)/√(p<sub>0</sub>(1 − p<sub>0</sub>)/n)</div>
<p><b>Una o dos colas</b>: H<sub>1</sub>: μ &gt; μ<sub>0</sub> (cola derecha, crítico T.INV(1 − α; gl)); H<sub>1</sub>: μ ≠ μ<sub>0</sub> (dos colas, α/2 en cada una).</p>
<p><b>p-valor</b>: probabilidad, si H<sub>0</sub> fuera cierta, de un resultado tan o más extremo que el observado. <b>Rechazo si p-valor ≤ α.</b> Cola derecha: 1 − T.DIST(t; gl; TRUE).</p>
<p><b>Dos muestras</b> (Analysis ToolPak): apareadas (mismo individuo o pares emparejados: se testea la media de las diferencias), independientes con igual varianza (varianza combinada), independientes con varianzas distintas (Welch). Para testear una sola media en el ToolPak se usa el truco de un vector constante con varianzas desiguales. Test F: igualdad de varianzas.</p>
<p><b>Aplicaciones</b>: test de performance (¿el alfa del fondo es distinto de 0?), event study.</p>
<p class="key">Idea clave: p-valor chico ⇒ el dato es raro bajo H<sub>0</sub> ⇒ rechazo.</p>`},
{id:"m7d",mod:7,t:"A/B testing y event study",gens:["abTest"],qs:["p720","p721","p722","p723","p724"],b:`
<p><b>A/B testing</b>: se asignan visitantes <b>al azar</b> a dos versiones (azul/rojo) y se compara una métrica (tasa de conversión). La aleatorización hace que la única diferencia sistemática entre grupos sea el tratamiento: por eso se puede hablar de efecto causal.</p>
<div class="f">p̄ = (x<sub>A</sub> + x<sub>B</sub>)/(n<sub>A</sub> + n<sub>B</sub>) &nbsp;&nbsp; z = (p̂<sub>B</sub> − p̂<sub>A</sub>)/√(p̄(1 − p̄)(1/n<sub>A</sub> + 1/n<sub>B</sub>))</div>
<p>Con muestras chicas, diferencias de conversión que parecen grandes (5% vs. 8,3%) no son significativas. Errores clásicos: mirar el resultado todos los días y cortar cuando da significativo (<i>peeking</i>, infla el error tipo I), probar muchas variantes a la vez sin ajustar α, y confundir significatividad estadística con importancia económica.</p>
<p><b>Event study</b> (MacKinlay 1997): ¿un evento (anuncio de ganancias, fusión, cambio regulatorio) movió el precio? (1) ventana de estimación antes del evento: se estima el retorno normal con el modelo de mercado R<sub>it</sub> = α + βR<sub>mt</sub>; (2) ventana del evento: <b>retorno anormal</b> AR = R − (α̂ + β̂R<sub>m</sub>); (3) se acumulan (CAR) y se testea si son distintos de cero, con un t.</p>
<p class="key">Idea clave: A/B es un experimento (causalidad por aleatorización); event study es una comparación contra un contrafáctico estimado.</p>`},
/* ── Módulo 8 ── */
{id:"m8a",mod:8,t:"Correlación y mínimos cuadrados",gens:["ols","corrT"],qs:["p801","p802","p803","p804","p805"],b:`
<p>Test de correlación: H<sub>0</sub>: ρ = 0. Con población normal:</p>
<div class="f">t = r·√(n − 2)/√(1 − r²) ~ t<sub>n−2</sub></div>
<p><b>Regresión lineal simple</b>: y<sub>i</sub> = β<sub>0</sub> + β<sub>1</sub>x<sub>i</sub> + e<sub>i</sub>. El error junta todo lo que no está en el modelo (variables omitidas, error de medición).</p>
<p><b>Mínimos cuadrados (MCO/OLS/MCC)</b>: elegir β<sub>0</sub>, β<sub>1</sub> que minimizan Σe<sub>i</sub>². Minimizar la suma simple no sirve (los errores positivos y negativos se cancelan).</p>
<div class="f">β̂<sub>1</sub> = Cov(x, y)/Var(x) = r·s<sub>y</sub>/s<sub>x</sub> &nbsp;&nbsp; β̂<sub>0</sub> = ȳ − β̂<sub>1</sub>x̄</div>
<p>La recta pasa por (x̄, ȳ) y los residuos suman cero. En la simple, R² = r². <b>β̂<sub>1</sub></b>: cambio esperado en y por una unidad más de x. «Lineal» quiere decir lineal en los <b>parámetros</b>: y = β<sub>0</sub> + β<sub>1</sub>ln x + β<sub>2</sub>x² es lineal.</p>
<p><b>Para qué</b>: predecir (precio de un barco, caso Compass), entender qué x mueven a y (Starbucks), estimar parámetros (beta del CAPM).</p>
<p>Si y es binaria, no se usa MCO sino logit/probit; si es un conteo chico, Poisson; si es categórica, multinomial.</p>
<p class="key">Idea clave: la pendiente de MCO es covarianza sobre varianza de x; el beta CAPM es exactamente eso.</p>`},
{id:"m8b",mod:8,t:"Inferencia: t, F, R² y R² ajustado",gens:["tCoef","fStat"],qs:["p806","p807","p808","p809","p810","p811","p812"],b:`
<p><b>Significación individual</b>: H<sub>0</sub>: β<sub>j</sub> = 0. t = β̂<sub>j</sub>/EE(β̂<sub>j</sub>) ~ t<sub>N−(k+1)</sub>, con k regresores. Regla práctica: |t| ≳ 2 ⇒ significativo al 5%; mejor mirar el p-valor. También se testea contra otro valor: t = (β̂ − β<sub>0</sub>)/EE (por ejemplo, β = 1 en el CAPM).</p>
<p><b>Significación global (F)</b>: H<sub>0</sub>: β<sub>1</sub> = … = β<sub>k</sub> = 0.</p>
<div class="f">F = (SCR/k)/(SCE/(N − k − 1)) = (R²/k)/((1 − R²)/(N − k − 1)) ~ F<sub>k; N−k−1</sub></div>
<p>Excel lo reporta como «Significance F» (su p-valor). En la regresión simple, F = t² del único regresor.</p>
<p><b>R²</b> = SCR/SCT = 1 − SCE/SCT: % de la variación de y que explica el modelo. Nunca baja al agregar regresores. <b>R² ajustado</b> = 1 − (1 − R²)(N − 1)/(N − k − 1): castiga por k; puede bajar (y ser negativo). No tiene interpretación como %, sirve para comparar modelos <b>anidados</b>. Para modelos no anidados: <b>AIC</b> (menor es mejor).</p>
<p><b>t significativos pero F no</b> (o al revés): multicolinealidad (las x se pisan), muestra chica, mala especificación. Si el F no es significativo, no se confía en el modelo en conjunto.</p>
<p>Excel también da errores estándar, intervalos de confianza de cada β y los p-valores; los papers usan estrellitas (*** 1%, ** 5%, * 10%).</p>
<p class="key">Idea clave: t para cada coeficiente, F para todo el modelo, R² ajustado para comparar.</p>`},
{id:"m8c",mod:8,t:"Variables dummy",gens:["dummy"],qs:["p813","p814","p815","p816","p817"],b:`
<p>Una variable cualitativa se codifica con <b>dummies</b> (1/0). Con m categorías se ponen <b>m − 1</b> dummies: la omitida es la base, y cada coeficiente es la diferencia respecto de ella. Poner las m junto con la constante da colinealidad perfecta (<i>trampa de las dummies</i>).</p>
<ul><li><b>Dummy de ordenada</b>: ŷ = a + b<sub>1</sub>x + b<sub>2</sub>D. Dos rectas paralelas; b<sub>2</sub> es la diferencia de nivel entre grupos, para cualquier x.</li>
<li><b>Dummy de pendiente</b> (interacción): ŷ = a + b<sub>1</sub>x + b<sub>3</sub>(D·x). Para D = 1 la pendiente es b<sub>1</sub> + b<sub>3</sub>.</li>
<li>Las dos juntas: ordenada a + b<sub>2</sub> y pendiente b<sub>1</sub> + b<sub>3</sub> para el grupo D = 1.</li></ul>
<p>Ejemplo (práctica 5): ŷ = 0,12 + 0,85X − 1,01D + 0,15D·X, con D = 1 hombre y X en miles. Por cada mil pesos, un hombre va 0,85 + 0,15 = <b>1,0</b> veces más al cajero. Un hombre con $8.000: 0,12 + 6,8 − 1,01 + 1,2 = 7,11 ≈ 7.</p>
<p><b>Efecto mes</b>: retornos sobre 11 dummies de mes (enero a noviembre), diciembre es la base. El retorno estimado de marzo es b<sub>0</sub> + b<sub>marzo</sub>; el t de cada dummy testea si ese mes difiere de diciembre.</p>
<p class="key">Idea clave: m categorías, m − 1 dummies; cada coeficiente se lee contra la base.</p>`},
{id:"m8d",mod:8,t:"Supuestos, problemas y aplicaciones",gens:[],qs:["p818","p819","p820","p821","p822","p823","p824","p825"],b:`
<p><b>Gauss-Markov</b>: linealidad en parámetros, muestra aleatoria, sin colinealidad perfecta, <b>exogeneidad</b> (E[e | x] = 0), homocedasticidad y errores no correlacionados. Con eso, MCO es el mejor estimador lineal insesgado (MELI/BLUE). La normalidad del error se pide para la inferencia con muestras chicas.</p>
<ul><li><b>Multicolinealidad</b> (alta, no perfecta): β̂ siguen insesgados pero con errores estándar grandes; t bajos con F y R² altos; coeficientes inestables. Se detecta con correlaciones entre x y <b>VIF</b> (&gt; 10 preocupa). Remedios: sacar o combinar variables, más datos, ortogonalizar.</li>
<li><b>Heterocedasticidad</b>: la varianza del error cambia con x (típico en corte transversal, o en finanzas con volatilidad variable). β̂ insesgados pero los EE de MCO están mal ⇒ t y F no confiables. Se detecta graficando residuos vs. ŷ o x, test de Breusch-Pagan/White. Remedio: errores estándar robustos (White), MCP, transformar (logs).</li>
<li><b>Autocorrelación</b>: errores correlacionados en el tiempo (series de tiempo, inflación con su rezago). β̂ insesgados (si no hay rezagos de y con error autocorrelacionado) pero EE mal, suelen subestimarse. Test de Durbin-Watson (≈ 2 sin autocorrelación) o Breusch-Godfrey. Remedio: Newey-West, modelar la dinámica.</li>
<li><b>Endogeneidad</b> (variable omitida correlacionada con x, simultaneidad, error de medición en x): β̂ <b>sesgados e inconsistentes</b>. No hay test simple; se piensa con la teoría. Es el problema más grave.</li></ul>
<p><b>CAPM por regresión</b>: R<sub>i</sub> − r<sub>f</sub> = α + β(R<sub>m</sub> − r<sub>f</sub>) + e. β es la pendiente; α (Jensen) mide performance anormal; R² es la parte sistemática del riesgo. Se usan retornos mensuales (diarios: ruido, <b>non-synchronous trading</b>, autocorrelación, heterocedasticidad). Con acciones poco líquidas el beta se subestima; se corrige con rezagos del mercado (Dimson). En Argentina el CAPM local funciona mal (controles de capital, inflación): se usa un CAPM global o un modelo con factor local y global, cuidando la colinealidad entre factores.</p>
<p><b>Modelos multifactor</b> (APT, Fama-French): varios factores (mercado, tamaño, valor). <b>Evaluación de desempeño</b>: el α de esas regresiones.</p>
<p class="key">Idea clave: multicolinealidad, heterocedasticidad y autocorrelación arruinan los errores estándar; endogeneidad arruina los coeficientes.</p>`}];

const PYE_BANK=[
/* ── Módulo 1 ── */
{id:"p101",mod:1,t:"Media aritmética y geométrica",q:"¿Cuál de estas medidas NO es de tendencia central o localización?",o:["Media geométrica","Mediana","Curtosis","Cuartil"],k:2,e:"La curtosis describe la <b>forma</b> (concentración y colas). Media, mediana y cuartiles ubican la distribución."},
{id:"p102",mod:1,t:"Media aritmética y geométrica",q:"Índices de cobertura de cuatro empresas: 96, 100, 106 y 114. ¿Qué es cierto?",o:["La media es 104 y la mediana 103","La media es 103 y la mediana 100","La media es 104 y la mediana 106","La media es 103 y la mediana 104"],k:0,e:"Media = 416/4 = <b>104</b>. Con n par la mediana es el promedio de los dos centrales: (100 + 106)/2 = <b>103</b>."},
{id:"p103",mod:1,t:"Media aritmética y geométrica",q:"Para calcular la tasa mensual equivalente de un plazo fijo renovado 12 meses con tasas distintas, se usa:",o:["La media aritmética de las tasas mensuales","La media geométrica de los factores (1 + r)","La TEA dividida por 12","La mediana de las tasas mensuales"],k:1,e:"La capitalización es multiplicativa: (1 + r<sub>eq</sub>)<sup>12</sup> = Π(1 + r<sub>m</sub>). La aritmética corresponde a interés simple y TEA/12 ignora la capitalización."},
{id:"p104",mod:1,t:"Media aritmética y geométrica",q:"Dos activos tienen la misma media aritmética de retornos anuales (10%), pero A es mucho más volátil que B. ¿Qué se puede decir del crecimiento compuesto?",o:["Iguales, porque la media es la misma","Creció más el volátil (A): la volatilidad suma retorno","Creció más el estable (B): la media geométrica baja con la volatilidad","No se puede decir nada sin conocer la mediana"],k:2,e:"G ≈ A − σ²/2: a igual media aritmética, más volatilidad implica menor media geométrica (menor capital final). Además, el inversor averso no está indiferente aunque las medias coincidan."},
{id:"p105",mod:1,t:"Dispersión",q:"Si se multiplican todas las observaciones por α, la varianza:",o:["Se multiplica por α","Se multiplica por α²","Se multiplica por √α","No cambia"],k:1,e:"Var(αX) = α²·Var(X): la varianza está en unidades al cuadrado. El desvío se multiplica por |α|."},
{id:"p106",mod:1,t:"Dispersión",q:"PyMEs venden 50, 75, 65 y 90; corporaciones 800, 825, 815 y 840. Mirando el coeficiente de variación:",o:["Las corporaciones son relativamente más dispersas","Las PyMEs son relativamente más dispersas","Son igual de dispersas porque los rangos son parecidos","No se puede comparar porque tienen distinta escala"],k:1,e:"Rangos iguales (40) y desvíos iguales (≈ 16,8: los desvíos respecto de la media son idénticos), pero CV = 16,8/70 = 24% contra 16,8/820 = 2%. Con medias tan distintas, el desvío y el rango engañan: hay que mirar el riesgo <b>relativo</b>."},
{id:"p107",mod:1,t:"Asimetría y curtosis",q:"Una distribución de retornos con asimetría negativa indica:",o:["Mayor probabilidad de ganancias extremas","Mayor probabilidad de pérdidas extremas (cola izquierda larga)","Que la media es mayor que la mediana","Que el desvío subestima las ganancias"],k:1,e:"Cola izquierda larga = pérdidas extremas más probables de lo que sugiere una distribución simétrica. Con asimetría negativa, típicamente media &lt; mediana."},
{id:"p108",mod:1,t:"Asimetría y curtosis",q:"Una distribución simétrica tiene curtosis mayor que la normal. La probabilidad de valores muy cercanos a la media, comparada con la normal, es:",o:["Menor","Mayor","Igual","No se puede saber"],k:1,e:"Leptocúrtica: más masa en el centro <b>y</b> en las colas, menos en los «hombros». Por eso puede tener la misma varianza que una normal y más riesgo de cola."},
{id:"p109",mod:1,t:"Asimetría y curtosis",q:"Portafolios A y B: igual retorno medio (1,2% mensual), igual asimetría (−2,26), VaR 95% casi igual; B tiene más desvío (6,4% vs. 5,5%) y más exceso de curtosis (8,0 vs. 6,3). ¿Cuál es más atractivo?",o:["Elegir B: el VaR es prácticamente igual","Elegir A: mismo retorno con menos desvío y colas menos pesadas","Elegir B: la curtosis alta concentra los retornos cerca de la media","Son equivalentes porque comparten media y asimetría"],k:1,e:"A domina: igual media, menos dispersión y menos peso en las colas. Los dos tienen asimetría negativa fuerte (riesgo de pérdidas extremas), que el VaR al 95% no captura."},
{id:"p110",mod:1,t:"Asimetría y curtosis",q:"Excel KURT devuelve 0 para una muestra. Eso significa que la distribución es:",o:["Platicúrtica","Mesocúrtica (como la normal)","Leptocúrtica","Uniforme"],k:1,e:"KURT da el <b>exceso</b> de curtosis respecto de la normal (curtosis de la normal = 3, exceso = 0). Positivo: leptocúrtica; negativo: platicúrtica."},
{id:"p111",mod:1,t:"Correlación",q:"¿Cuál de estos coeficientes de correlación indica mayor asociación lineal?",o:["0,18","−0,77","0,69","−0,18"],k:1,e:"La intensidad la da el valor absoluto: |−0,77| es el mayor. El signo solo indica la dirección."},
{id:"p112",mod:1,t:"Correlación",q:"¿Cuál es correcta?",o:["Si dos variables son independientes, la correlación es 0, y si es 0 son independientes","Si son independientes la correlación puede no ser 0","Si son independientes la correlación es 0, pero correlación 0 no implica independencia","La correlación 0 implica independencia solo si las medias son iguales"],k:2,e:"Independencia ⇒ covarianza 0. La recíproca falla: y = x² con x simétrica alrededor de 0 tiene correlación 0 y dependencia total. La correlación solo mide relación <b>lineal</b>."},
{id:"p113",mod:1,t:"Correlación",q:"Peso del auto vs. fiabilidad: r = −0,30. Peso vs. costo de mantenimiento: r = 0,20. ¿Qué es verdadero?",o:["Solo que los autos pesados tienden a ser menos fiables","Solo que los pesados cuestan más mantener","Las dos anteriores y que el peso se relaciona más con la fiabilidad que con el costo","Ninguna: correlaciones tan bajas no permiten decir nada"],k:2,e:"Las tres son ciertas: signo negativo con fiabilidad, positivo con costo, y |−0,30| &gt; |0,20|. Son asociaciones débiles y no causales, pero las afirmaciones son sobre tendencias."},
{id:"p114",mod:1,t:"Correlación",q:"Si la correlación entre X e Y es 1, ¿qué se sabe de la pendiente de la recta que los une?",o:["Que es 1","Que es positiva, pero puede ser cualquier valor positivo","Que es igual a la covarianza","Que es igual a s_Y"],k:1,e:"r = 1 dice que todos los puntos están sobre una recta creciente; la pendiente es r·s<sub>Y</sub>/s<sub>X</sub>, que depende de las escalas."},
{id:"p115",mod:1,t:"Retorno ponderado por tiempo",q:"¿Por qué la industria usa el retorno ponderado por tiempo (time-weighted) para evaluar administradores?",o:["Porque es igual a la TIR de la cartera","Porque no depende del monto ni del momento de los aportes y retiros del cliente","Porque pondera más los períodos con más dinero invertido","Porque usa la media aritmética de los subperíodos"],k:1,e:"El money-weighted (TIR) premia o castiga al gestor por flujos que decide el cliente. El time-weighted encadena retornos de subperíodos cortados en cada flujo, así que solo refleja la gestión."},
{id:"p116",mod:1,t:"Retorno ponderado por tiempo",q:"Una cartera rinde 15% el primer año y 6,67% el segundo. ¿Cuál es su retorno time-weighted anual del período?",o:["10,84%","10,76%","21,67%","22,67%"],k:1,e:"[(1,15)(1,0667)]<sup>1/2</sup> − 1 = 1,2267<sup>1/2</sup> − 1 = <b>10,76%</b>: media geométrica. 10,84% es la aritmética y 22,67% es el acumulado de dos años."},
/* ── Módulo 2 ── */
{id:"p201",mod:2,t:"Ratios de performance",q:"La diferencia entre el ratio de Sharpe y el de Treynor es que:",o:["Sharpe usa el retorno total y Treynor el exceso sobre r_f","Sharpe divide por el desvío (riesgo total) y Treynor por beta (riesgo sistemático)","Sharpe solo sirve para acciones y Treynor para bonos","Treynor divide por el desvío a la baja"],k:1,e:"Ambos usan la prima E[R] − r<sub>f</sub>. Sharpe castiga todo el riesgo; Treynor solo el que no se diversifica. El que divide por el desvío a la baja es Sortino."},
{id:"p202",mod:2,t:"Ratios de performance",q:"¿Qué ratio divide el exceso de retorno sobre un benchmark por el tracking error?",o:["Sortino","Roy (safety first)","Information ratio","Treynor"],k:2,e:"IR = (E[R] − benchmark)/tracking error. Mide cuánto le gana al índice por unidad de desvío respecto del índice."},
{id:"p203",mod:2,t:"Ratios de performance",q:"Un fondo tiene Sharpe alto pero Treynor bajo frente a sus pares. Lo más probable es que:",o:["Tenga beta bajo y mucho riesgo idiosincrático","Tenga beta alto y poco riesgo idiosincrático","Su r_f sea distinto al de los pares","Tenga asimetría negativa"],k:1,e:"Sharpe alto ⇒ poca volatilidad total por unidad de prima. Treynor bajo ⇒ mucho beta por unidad de prima. Eso pasa con un fondo muy diversificado (poco riesgo propio) y beta alto."},
{id:"p204",mod:2,t:"Ratios de performance",q:"¿Por qué Sharpe propuso medir sobre la prima de riesgo (E[R] − r_f) y no sobre el retorno?",o:["Porque el retorno no se puede estimar","Porque la prima es más estable: cambios en r_f mueven el retorno esperado de los activos","Porque así el ratio siempre es positivo","Porque el desvío de la prima es cero"],k:1,e:"Si sube la tasa libre de riesgo, suben los retornos esperados de todo; la prima es lo que remunera el riesgo y es más estable."},
{id:"p205",mod:2,t:"Ratios de performance",q:"¿Por qué el desvío estándar puede no ser buena medida de riesgo para un inversor?",o:["Porque no está en la unidad de la variable","Porque castiga igual los desvíos hacia arriba (ganancias) que hacia abajo y no captura asimetría ni colas","Porque siempre es mayor que el VaR","Porque solo sirve con datos mensuales"],k:1,e:"El inversor sufre por los desvíos a la baja. Por eso existen Sortino, VaR y CVaR, que miran solo el lado malo."},
{id:"p206",mod:2,t:"VaR y CVaR",q:"Un VaR mensual al 99% de −18% significa que:",o:["Se pierde 18% en el 99% de los meses","En el 1% de los meses se pierde exactamente 18%","Con 99% de confianza, la pérdida mensual no supera 18% en condiciones normales","La pérdida promedio en los peores meses es 18%"],k:2,e:"Es el percentil 1%: el 99% de los meses es mejor que −18%. La pérdida promedio en la cola es el VaR <b>condicional</b>."},
{id:"p207",mod:2,t:"VaR y CVaR",q:"Para el VaR empírico al 95% con PERCENTILE.INC, el argumento k es:",o:["95%","5%","2,5%","1,645"],k:1,e:"El VaR es el percentil de la cola izquierda: PERCENTILE.INC(datos; 5%)."},
{id:"p208",mod:2,t:"VaR y CVaR",q:"¿Cuál NO es una ventaja del VaR?",o:["No depende de la aversión al riesgo del inversor","El empírico admite cualquier forma de distribución","Informa la magnitud de las pérdidas cuando se lo supera","Resume el riesgo en un número fácil de explicar"],k:2,e:"Esa es justamente su gran falla: no dice qué pasa en la cola. Para eso está el CVaR."},
{id:"p209",mod:2,t:"VaR y CVaR",q:"Dos activos tienen el mismo VaR al 99%. A tiene CVaR de −20% y B de −35%. Ceteris paribus:",o:["Son equivalentes porque comparten VaR","Se prefiere A: cuando se quiebra el VaR, pierde menos en promedio","Se prefiere B: su cola está más lejos","No se pueden comparar con CVaR"],k:1,e:"Un CVaR cercano al VaR indica una cola «mala» pero no «pésima». B concentra eventos extremos."},
{id:"p210",mod:2,t:"VaR y CVaR",q:"En Excel, el VaR condicional empírico se calcula con:",o:["PERCENTILE.INC(datos; k)","AVERAGEIF(datos; \"<VaR\")","NORM.INV(k; media; desvío)","AVERAGE(datos) − 2·STDEV(datos)"],k:1,e:"Promedio de los retornos peores que el VaR."},
{id:"p211",mod:2,t:"VaR y CVaR",q:"¿Qué mide el VaR incremental ex ante de la posición a?",o:["La derivada del VaR respecto del peso de a","VaR(P) − VaR(P sin a): cuánto baja el VaR si saco la posición entera","El VaR de a por separado","La parte del VaR del portafolio atribuible a a según su correlación"],k:1,e:"Ex ante: VaR(P) − VaR(P − a). Ex post: VaR(P + a) − VaR(P). La derivada es el VaR <b>marginal</b> (cambios chicos); el reparto por correlación es el VaR contribución."},
{id:"p212",mod:2,t:"VaR y CVaR",q:"¿Cuál es una desventaja del VaR empírico?",o:["Supone normalidad","Necesita muchos datos, y con series largas se mezclan regímenes distintos","Depende de la función de utilidad","Solo se puede calcular para portafolios"],k:1,e:"La cola tiene pocos datos; para tener más hay que ir más atrás, donde el pasado puede no parecerse al presente. El empírico no supone ninguna distribución."},
{id:"p213",mod:2,t:"Análisis técnico",q:"Según las bandas de Bollinger, una señal de compra aparece cuando:",o:["El precio cierra por encima de la banda superior","El precio cierra por debajo de la banda inferior","Las bandas se ensanchan","La media móvil cruza la banda superior"],k:1,e:"Debajo de la inferior = sobreventa ⇒ compra (lógica de reversión a la media). Arriba de la superior ⇒ venta."},
{id:"p214",mod:2,t:"Análisis técnico",q:"Un «Bollinger squeeze» (bandas muy angostas) se interpreta como:",o:["Señal de compra","Señal de venta","Baja volatilidad que puede anteceder un movimiento grande, sin indicar dirección","Que el precio va a quedar estable"],k:2,e:"Bandas = media ± 2σ: si se angostan, la volatilidad es baja. La lectura técnica es que se viene un movimiento fuerte, pero no dice hacia dónde."},
{id:"p215",mod:2,t:"Análisis técnico",q:"Un RSI de 78 se lee como:",o:["Sobreventa: señal de compra","Sobrecompra: señal de venta","Tendencia bajista confirmada","Zona neutral"],k:1,e:"RSI &gt; 70: sobrecompra (vender); &lt; 30: sobreventa (comprar)."},
{id:"p216",mod:2,t:"Análisis técnico",q:"El Market Sentiment Index da 0,85. Con la lógica contrarian:",o:["Es momento de vender: el consenso es alcista","Es momento de comprar: casi todos son bajistas","No hay señal","Hay que esperar a que llegue a 1"],k:1,e:"MSI = bajistas/total. 0,85 = consenso bajista: quienes iban a vender ya vendieron. «MSI alto ⇒ comprar»."},
{id:"p217",mod:2,t:"Análisis técnico",q:"La media móvil exponencial, comparada con la simple de igual n:",o:["Pondera igual todos los datos de la ventana","Pesa más el dato más reciente","Usa datos previos y posteriores (centrada)","Siempre es mayor"],k:1,e:"EMA<sub>t</sub> = αP<sub>t</sub> + (1 − α)EMA<sub>t−1</sub>, con α = 2/(n + 1): los pesos decaen geométricamente hacia atrás."},
{id:"p218",mod:2,t:"Análisis técnico",q:"Según la definición estándar (Appel), el MACD es:",o:["EMA de 26 días − EMA de 12 días","EMA de 12 días − EMA de 26 días","Media simple de 12 − media simple de 26","EMA de 9 días del precio"],k:1,e:"MACD = EMA rápida (12) − EMA lenta (26); positivo cuando la tendencia de corto plazo está arriba de la de largo. La EMA de 9 del MACD es la línea de señal.",nota:"Las filminas de la cátedra escriben MACD = EMA 26 − EMA 12 (signo invertido respecto de la definición estándar). Si en el examen preguntan «según la filmina», puede que esperen esa versión."},
{id:"p219",mod:2,t:"Análisis técnico",q:"¿Por qué el análisis técnico sigue siendo popular aunque la hipótesis de eficiencia diga que no debería funcionar?",o:["Porque está demostrado que le gana al mercado","Porque con miles de reglas posibles siempre hay alguna que ajusta al pasado (backtesting) y muchas parecen funcionar a corto plazo","Porque los reguladores lo exigen","Porque usa información privada"],k:1,e:"Es un problema de data mining: probar muchas reglas sobre los mismos datos garantiza encontrar alguna «ganadora» por azar."},
/* ── Módulo 3 ── */
{id:"p301",mod:3,t:"Probabilidad condicional y Bayes",q:"A y B son independientes, P(A) = 0,4 y P(B) = 0,5. ¿Cuánto vale P(A ∪ B)?",o:["0,9","0,7","0,2","0,8"],k:1,e:"P(A ∪ B) = 0,4 + 0,5 − 0,4 × 0,5 = <b>0,7</b>. Sumar directamente (0,9) solo vale para eventos excluyentes.",nota:"La práctica 2 escribe P(A ∪ B) = P(A) + P(B) para independientes: es un error, esa fórmula es para mutuamente excluyentes."},
{id:"p302",mod:3,t:"Probabilidad condicional y Bayes",q:"Si A y B son mutuamente excluyentes y ambos tienen probabilidad positiva, entonces:",o:["Son independientes","Son dependientes","P(A ∩ B) = P(A)·P(B)","P(A | B) = P(A)"],k:1,e:"P(A ∩ B) = 0 ≠ P(A)P(B) &gt; 0. Saber que pasó B dice que A no pasó: hay dependencia total."},
{id:"p303",mod:3,t:"Probabilidad condicional y Bayes",q:"P(A | B) se define como:",o:["P(A)·P(B)","P(A ∩ B)/P(B)","P(B | A)","P(A ∩ B)/P(A)"],k:1,e:"Se restringe el universo a B. Bayes permite pasar de P(B | A) a P(A | B)."},
{id:"p304",mod:3,t:"Probabilidad condicional y Bayes",q:"Un test detecta el 90% de los fraudes y da falsa alarma en el 5% de las operaciones legítimas. El 1% de las operaciones es fraude. Si suena la alarma, la probabilidad de fraude es aproximadamente:",o:["90%","15%","50%","5%"],k:1,e:"P(alarma) = 0,9 × 0,01 + 0,05 × 0,99 = 0,0585. P(fraude | alarma) = 0,009/0,0585 ≈ <b>15%</b>. Con un evento raro, la mayoría de las alarmas son falsas."},
{id:"p305",mod:3,t:"Probabilidad condicional y Bayes",q:"La regla de probabilidad total dice que, si B₁…Bₙ es una partición:",o:["P(A) = Σ P(Bᵢ | A)","P(A) = Σ P(A | Bᵢ)·P(Bᵢ)","P(A) = Π P(A | Bᵢ)","P(A) = máx P(A | Bᵢ)"],k:1,e:"Se promedian las condicionales ponderadas por la probabilidad de cada escenario. Es el denominador de Bayes."},
{id:"p306",mod:3,t:"Probabilidad condicional y Bayes",q:"La probabilidad de default de un cliente es 3%. ¿Qué significa que «haber pagado tarde el mes pasado» y «default» sean independientes?",o:["Que no pueden ocurrir a la vez","Que P(default | pagó tarde) = 3%","Que P(default ∩ pagó tarde) = 0","Que P(pagó tarde) = 97%"],k:1,e:"Independencia: conocer uno no cambia la probabilidad del otro. En la práctica, si fueran independientes, esa variable no serviría para el scoring."},
{id:"p307",mod:3,t:"Valor esperado",q:"¿Cuál de estas propiedades del valor esperado es FALSA?",o:["E[aX + b] = aE[X] + b","E[X + Y] = E[X] + E[Y] aunque X e Y sean dependientes","E[XY] = E[X]·E[Y] siempre","E[a] = a"],k:2,e:"E[XY] = E[X]E[Y] + Cov(X, Y): la igualdad solo vale con covarianza cero. La linealidad (las otras) vale siempre."},
{id:"p308",mod:3,t:"Valor esperado",q:"Acciones pagan 1.500 / 300 / −800 y bonos 900 / 600 / −200 con prob. 50% / 30% / 20%. Un plazo fijo paga X seguro. Para un inversor neutral al riesgo, el plazo fijo conviene si X es al menos:",o:["590","680","1.000","750"],k:1,e:"VE acciones = 0,5 × 1.500 + 0,3 × 300 − 0,2 × 800 = <b>680</b>; VE bonos = 450 + 180 − 40 = 590. El neutral compara con la mejor alternativa: acciones."},
{id:"p309",mod:3,t:"Valor esperado",q:"Para calcular el desvío de un pago con escenarios y probabilidades, se usa:",o:["STDEV de los valores posibles","√Σ pᵢ(xᵢ − E[X])²","Σ pᵢ·|xᵢ|","El rango dividido 4"],k:1,e:"Se ponderan los desvíos cuadrados por la probabilidad. STDEV sobre los valores trata a todos los escenarios como igual de probables (y además divide por n − 1)."},
{id:"p310",mod:3,t:"Valor esperado",q:"Un inversor averso al riesgo elige entre las mismas alternativas que uno neutral. Comparado con el neutral, el pago seguro mínimo que acepta en lugar de la alternativa riesgosa es:",o:["Mayor","Menor","Igual","Depende del valor esperado"],k:1,e:"El averso valora la lotería por su equivalente cierto, que es menor que su valor esperado: se conforma con un monto seguro menor."},
{id:"p311",mod:3,t:"Árboles de decisión",q:"En un árbol de decisión, los nodos de azar (círculos) se resuelven con:",o:["El máximo de las ramas","El valor esperado de las ramas","El mínimo de las ramas","La mediana"],k:1,e:"En los nodos de azar, valor esperado (o utilidad esperada); en los de decisión (cuadrados), el máximo. Se resuelve de atrás hacia adelante."},
{id:"p312",mod:3,t:"Árboles de decisión",q:"Lanzar un producto: éxito +500.000 (prob. 45%), fracaso −100.000. Sin prueba de mercado, ¿cuál es el VE de lanzar?",o:["225.000","170.000","200.000","400.000"],k:1,e:"0,45 × 500.000 − 0,55 × 100.000 = 225.000 − 55.000 = <b>170.000</b> &gt; 0 ⇒ conviene lanzar."},
{id:"p313",mod:3,t:"Árboles de decisión",q:"Mismo producto: la prueba sale favorable con 50%; P(éxito | fav) = 80%, P(éxito | desf) = 10%. Con la prueba gratis, ¿cuál es el VE de la estrategia «probar y decidir»?",o:["170.000","195.000","220.000","210.000"],k:1,e:"Favorable: 0,8 × 500 − 0,2 × 100 = 380 mil ⇒ lanzar. Desfavorable: 0,1 × 500 − 0,9 × 100 = −40 mil ⇒ no lanzar (0). VE = 0,5 × 380 + 0,5 × 0 = <b>195.000</b>. Con costo 10.000: 185.000 &gt; 170.000 ⇒ conviene probar."},
{id:"p314",mod:3,t:"Árboles de decisión",q:"La prueba de mercado de un producto vale más cuando:",o:["El resultado de la prueba no cambia la decisión","Puede llevar a no lanzar en el escenario malo","El producto tiene éxito seguro","La prueba tiene sesgo positivo"],k:1,e:"La información vale porque permite cortar la rama mala. Si en cualquier caso harías lo mismo, la información vale 0."},
{id:"p315",mod:3,t:"Árboles de decisión",q:"El valor esperado de la información perfecta (VEIP) es:",o:["El VE de la mejor alternativa sin información","VE con información perfecta antes de decidir − VE sin información","Siempre igual al valor de la información muestral","El costo de la mejor prueba disponible"],k:1,e:"Es la cota superior de lo que se pagaría por cualquier estudio: ninguna información imperfecta puede valer más que la perfecta."},
{id:"p316",mod:3,t:"Árboles de decisión",q:"En una licitación, preparar la oferta cuesta $1.000.000 que se pierden ganes o no. En el árbol, ese costo:",o:["Se resta solo en las ramas en que se gana","Se resta en todas las ramas donde se presentó la oferta","Se ignora porque es hundido antes de decidir","Se suma al precio de la oferta"],k:1,e:"Al momento de decidir si licitar no está hundido: es un costo de la decisión «licitar», y se paga en cualquier resultado posterior."},
/* ── Módulo 4 ── */
{id:"p401",mod:4,t:"Utilidad esperada",q:"Una función de utilidad cóncava (√x, ln x) representa a un inversor:",o:["Amante del riesgo","Neutral al riesgo","Averso al riesgo","Indiferente al riesgo solo para montos chicos"],k:2,e:"Concavidad ⇒ u(E[X]) &gt; E[u(X)]: prefiere el valor esperado seguro a la lotería."},
{id:"p402",mod:4,t:"Utilidad esperada",q:"El equivalente cierto de una lotería es:",o:["Su valor esperado","El monto seguro que da la misma utilidad que la utilidad esperada de la lotería","La utilidad esperada","El peor resultado posible"],k:1,e:"u(EC) = UE ⇒ EC = u<sup>−1</sup>(UE). Para un averso, EC &lt; VE."},
{id:"p403",mod:4,t:"Utilidad esperada",q:"La prima de riesgo de una lotería es:",o:["EC − VE","VE − EC","UE − u(VE)","La varianza de la lotería"],k:1,e:"Lo que el averso resigna de valor esperado para sacarse el riesgo: VE − EC (positiva para un averso)."},
{id:"p404",mod:4,t:"Utilidad esperada",q:"Con u(x) = √x, una lotería paga 2 M (60%) o 4 M (40%). Frente a 3 M seguros, el inversor:",o:["Prefiere la lotería","Prefiere los 3 M seguros","Está indiferente","Depende de su riqueza inicial, que no se da"],k:1,e:"UE = 0,6√2.000.000 + 0,4√4.000.000 ≈ 0,6 × 1.414 + 0,4 × 2.000 = 1.648,5 ⇒ EC ≈ 2,72 M. VE = 2,8 M. 3 M seguros &gt; EC (y hasta &gt; VE): prefiere lo seguro."},
{id:"p405",mod:4,t:"Utilidad esperada",q:"Si un inversor elige siempre la alternativa con mayor valor esperado sin importar el riesgo, su función de utilidad es:",o:["Cóncava","Lineal","Convexa","Logarítmica"],k:1,e:"Con u lineal, maximizar UE es maximizar VE: neutral al riesgo."},
{id:"p406",mod:4,t:"Utilidad esperada",q:"¿Por qué existe el mercado de seguros?",o:["Porque la aseguradora es amante del riesgo","Porque los asegurados aversos pagan una prima mayor que la pérdida esperada y la aseguradora diversifica muchos riesgos independientes","Porque el valor esperado del seguro es positivo para el asegurado","Porque los seguros eliminan el riesgo sistemático"],k:1,e:"El asegurado paga hasta VE de la pérdida + prima de riesgo. La aseguradora, con muchos riesgos independientes, se comporta casi como neutral (ley de los grandes números)."},
{id:"p407",mod:4,t:"Varianza de un portafolio",q:"Con dos activos, el desvío del portafolio es igual al promedio ponderado de los desvíos solo si:",o:["ρ = 0","ρ = 1","ρ = −1","Los pesos son iguales"],k:1,e:"Con ρ = 1 el término cruzado es 2w₁w₂σ₁σ₂ y σ<sub>p</sub> = w₁σ₁ + w₂σ₂. Con cualquier ρ &lt; 1 diversificar baja el riesgo."},
{id:"p408",mod:4,t:"Varianza de un portafolio",q:"Con ρ = −1 entre dos activos riesgosos:",o:["No se puede diversificar","Existe una combinación con varianza cero","El portafolio óptimo es 50/50 siempre","La varianza del portafolio es la suma de varianzas"],k:1,e:"σ<sub>p</sub> = |w₁σ₁ − w₂σ₂|: eligiendo w₁ = σ₂/(σ₁ + σ₂) se anula."},
{id:"p409",mod:4,t:"Varianza de un portafolio",q:"Una heladería con ventas muy estacionales quiere bajar el riesgo de su flujo. Le conviene sumar un negocio que:",o:["Tenga el menor desvío posible","Tenga covarianza negativa con las ventas de helado, aunque sea volátil","Tenga el mismo patrón estacional","Tenga mayor retorno esperado"],k:1,e:"La varianza del total depende de la covarianza: un negocio que va bien cuando el helado va mal estabiliza el flujo. Es la idea del caso Freddo."},
{id:"p410",mod:4,t:"Varianza de un portafolio",q:"Cuando la cantidad de activos de un portafolio con pesos iguales crece mucho, su varianza tiende a:",o:["Cero","La varianza promedio de los activos","La covarianza promedio entre activos","La varianza del activo más riesgoso"],k:2,e:"Hay N varianzas con peso 1/N² y N(N − 1) covarianzas: las varianzas desaparecen, queda la covarianza promedio = riesgo sistemático."},
{id:"p411",mod:4,t:"Varianza de un portafolio",q:"El «cross hedging» es:",o:["Cubrir una posición con un derivado sobre el mismo activo","Cubrir con un activo distinto pero correlacionado, aceptando riesgo base","Diversificar entre países","Vender en corto el activo libre de riesgo"],k:1,e:"Cuando no hay instrumento sobre el activo exacto se usa uno correlacionado; la cobertura es imperfecta y queda el riesgo base."},
{id:"p412",mod:4,t:"Frontera eficiente",q:"La frontera eficiente de Markowitz es:",o:["Toda la frontera de mínima varianza","El tramo de la frontera de mínima varianza por encima del portafolio de mínima varianza global","El conjunto de portafolios con Sharpe positivo","La recta entre r_f y el mercado"],k:1,e:"Debajo del vértice, para cada σ hay otro portafolio con más retorno: no son eficientes. La recta desde r<sub>f</sub> es la CML."},
{id:"p413",mod:4,t:"Frontera eficiente",q:"El problema de Markowitz consiste en:",o:["Maximizar el retorno sin restricciones","Minimizar la varianza del portafolio sujeto a un retorno esperado objetivo","Maximizar la utilidad de cada inversor","Minimizar el beta"],k:1,e:"min Var(R<sub>p</sub>) s.a. E[R<sub>p</sub>] = objetivo (y pesos que suman 1). Variando el objetivo se traza la frontera."},
{id:"p414",mod:4,t:"Frontera eficiente",q:"Con un activo libre de riesgo disponible, el portafolio riesgoso óptimo es el que:",o:["Tiene mínima varianza","Maximiza el ratio de Sharpe (tangente)","Tiene mayor retorno","Tiene beta igual a 1"],k:1,e:"La recta desde r<sub>f</sub> tangente a la frontera da el mejor retorno por unidad de riesgo; cada inversor elige cuánto poner en r<sub>f</sub> según su aversión."},
{id:"p415",mod:4,t:"Beta CAPM",q:"El beta CAPM de un activo es:",o:["σᵢ/σₘ","Cov(Rᵢ, Rₘ)/Var(Rₘ)","Cov(Rᵢ, Rₘ)/(σᵢσₘ)","ρᵢₘ"],k:1,e:"β = Cov/Var(R<sub>m</sub>) = ρσ<sub>i</sub>/σ<sub>m</sub>. Cov/(σ<sub>i</sub>σ<sub>m</sub>) es la correlación."},
{id:"p416",mod:4,t:"Beta CAPM",q:"Según el CAPM, el riesgo que el mercado remunera es:",o:["El desvío total","El riesgo idiosincrático","El riesgo sistemático (beta)","La curtosis"],k:2,e:"El idiosincrático se elimina diversificando sin costo, así que no tiene premio."},
/* ── Módulo 5 ── */
{id:"p501",mod:5,t:"Binomial y Poisson",q:"La distribución binomial modela:",o:["El tiempo entre eventos","La cantidad de éxitos en n ensayos independientes con igual probabilidad p","La cantidad de eventos en un intervalo con tasa λ","Una variable continua acotada"],k:1,e:"Bin(n, p): E = np, Var = np(1 − p). Los eventos en un intervalo son Poisson."},
{id:"p502",mod:5,t:"Binomial y Poisson",q:"En la Poisson con parámetro λ:",o:["E = λ y Var = λ²","E = Var = λ","E = λ y Var = √λ","E = 1/λ"],k:1,e:"Media y varianza coinciden. Si en los datos la varianza es mucho mayor que la media (sobredispersión), Poisson no ajusta bien."},
{id:"p503",mod:5,t:"Binomial y Poisson",q:"«La garantía se activa si hay más de un defectuoso en la caja.» En Excel:",o:["1 − BINOM.DIST(1; n; p; TRUE)","1 − BINOM.DIST(0; n; p; TRUE)","BINOM.DIST(1; n; p; FALSE)","BINOM.DIST(2; n; p; TRUE)"],k:0,e:"«Más de 1» = X ≥ 2 = 1 − P(X ≤ 1). «Al menos 1» sería 1 − P(X ≤ 0)."},
{id:"p504",mod:5,t:"Binomial y Poisson",q:"Si en promedio ocurren 4 accidentes por día, la probabilidad de al menos 3 es:",o:["POISSON.DIST(3; 4; TRUE)","1 − POISSON.DIST(2; 4; TRUE)","1 − POISSON.DIST(3; 4; TRUE)","POISSON.DIST(3; 4; FALSE)"],k:1,e:"P(X ≥ 3) = 1 − P(X ≤ 2) ≈ 1 − 0,238 = 0,762."},
{id:"p505",mod:5,t:"Binomial y Poisson",q:"La aproximación normal a la binomial Bin(n, p) usa:",o:["Media np y desvío np(1 − p)","Media np y desvío √(np(1 − p))","Media p y desvío √(p(1 − p))","Media n y desvío √n"],k:1,e:"np(1 − p) es la <b>varianza</b>. El desvío es su raíz.",nota:"La práctica 3 dice «desvío igual a n·p·(1 − p)»: es un error, eso es la varianza."},
{id:"p506",mod:5,t:"Binomial y Poisson",q:"¿Cuándo NO conviene aproximar una binomial con la normal?",o:["Con n grande y p cercano a 0,5","Con n chico, p extremo (&lt; 0,1 o &gt; 0,9) o cuando interesan las colas","Cuando np &gt; 10","Nunca: la aproximación siempre es buena"],k:1,e:"Con p extremo la binomial es muy asimétrica y la normal le asigna probabilidad a valores negativos; en las colas el error relativo es grande."},
{id:"p507",mod:5,t:"Distribución normal",q:"En una normal, aproximadamente qué porcentaje de los datos cae en μ ± 2σ:",o:["68%","95%","99,7%","90%"],k:1,e:"Regla de los desvíos: 68% en ±1σ, 95% en ±2σ (exacto: ±1,96σ), 99,7% en ±3σ."},
{id:"p508",mod:5,t:"Distribución normal",q:"Para obtener el valor x tal que P(X ≤ x) = 0,25 con X normal, se usa:",o:["NORM.DIST(0,25; μ; σ; TRUE)","NORM.INV(0,25; μ; σ)","NORM.DIST(0,25; μ; σ; FALSE)","NORM.INV(0,75; μ; σ)"],k:1,e:"De probabilidad a valor ⇒ INV. De valor a probabilidad ⇒ DIST con TRUE."},
{id:"p509",mod:5,t:"Distribución normal",q:"NORM.DIST(x; μ; σ; FALSE) devuelve:",o:["P(X ≤ x)","P(X = x)","La densidad f(x), que no es una probabilidad","P(X &gt; x)"],k:2,e:"Con FALSE da la altura de la campana. En una continua, P(X = x) = 0."},
{id:"p510",mod:5,t:"Distribución normal",q:"Demanda normal con media 3.000 y desvío 450. ¿Probabilidad de que supere 3.900?",o:["2,28%","4,55%","97,72%","5%"],k:0,e:"z = (3.900 − 3.000)/450 = 2 ⇒ P(Z &gt; 2) = 1 − 0,9772 = <b>2,28%</b>. 4,55% es la de las dos colas."},
{id:"p511",mod:5,t:"Distribución normal",q:"Los retornos diarios de acciones, comparados con una normal, suelen mostrar:",o:["Colas más livianas","Colas más pesadas y períodos de volatilidad agrupada","Asimetría positiva fuerte siempre","Exactamente la misma forma"],k:1,e:"Hechos estilizados: no normalidad (exceso de curtosis) y <i>volatility clustering</i>. La normal subestima los extremos."},
{id:"p512",mod:5,t:"VaR normal",q:"Ganancias semanales de un quiosco ~ N(1.500; 325). El VaR de las ganancias al 10% es:",o:["1.083,5","1.476,9","965,4","416,5"],k:0,e:"NORM.INV(0,10; 1.500; 325) = 1.500 − 1,2816 × 325 = <b>1.083,5</b>: en el 10% de las semanas peores se gana eso o menos."},
{id:"p513",mod:5,t:"VaR normal",q:"Activos de USD 100 M, variación semanal esperada 1%, desvío 3,5%. VaR normal al 1%:",o:["−8,14 M","−7,14 M","−6,14 M","−3,50 M"],k:1,e:"R<sub>VaR</sub> = 1% − 2,3263 × 3,5% = −7,14% ⇒ <b>−7,14 M</b>. −8,14 M olvida sumar la media; −6,14 M la suma con el signo cambiado."},
{id:"p514",mod:5,t:"VaR normal",q:"Con retornos diarios iid de media 0, el VaR a 10 días es:",o:["10 × VaR diario","√10 × VaR diario","VaR diario / √10","Igual al diario"],k:1,e:"La varianza escala con T, el desvío con √T. Multiplicar por T supone que todos los días malos ocurren juntos y perfectamente correlacionados."},
{id:"p515",mod:5,t:"VaR normal",q:"Si los retornos reales tienen colas más pesadas que la normal, el VaR normal al 99%:",o:["Sobreestima la pérdida","Subestima la pérdida","Coincide con el empírico","No se puede calcular"],k:1,e:"La normal pone muy poca probabilidad en los extremos: el percentil 1% real está más lejos. Por eso existen VaR con distribuciones de colas anchas, el empírico y Montecarlo."},
{id:"p516",mod:5,t:"Inventarios con demanda incierta",q:"Demanda ~ N(700; 150), cada unidad vendida gana 10 y cada sobrante pierde 7. El stock óptimo es aproximadamente:",o:["700","733","667","850"],k:1,e:"Cociente crítico = 10/(10 + 7) = 0,588 ⇒ Q* = NORM.INV(0,588; 700; 150) ≈ 700 + 0,223 × 150 ≈ <b>733</b>."},
{id:"p517",mod:5,t:"Inventarios con demanda incierta",q:"En el problema del stock óptimo, si sobrar cuesta más que faltar (c_o &gt; c_u), el stock óptimo es:",o:["Mayor que la media","Menor que la media","Igual a la media","Cero"],k:1,e:"c<sub>u</sub>/(c<sub>u</sub> + c<sub>o</sub>) &lt; 0,5 ⇒ percentil por debajo de la mediana (= media en la normal)."},
{id:"p518",mod:5,t:"Inventarios con demanda incierta",q:"Remeras: cuestan 15, se venden a 25 y las que sobran se rematan a 7,5 (50% del costo). ¿Cuál es el cociente crítico?",o:["10/17,5","10/(10 + 7,5) ≈ 0,571","25/40","0,75"],k:1,e:"Faltar cuesta el margen perdido: 25 − 15 = 10. Sobrar cuesta 15 − 7,5 = 7,5. Cociente = 10/17,5 = 0,571. «Cubrir el 75% de la demanda» es otro objetivo, no el óptimo de ganancia."},
/* ── Módulo 6 ── */
{id:"p601",mod:6,t:"Generar observaciones aleatorias",q:"Para generar una observación normal N(μ; σ) en Excel se usa:",o:["RAND()·σ + μ","NORM.INV(RAND(); μ; σ)","NORM.DIST(RAND(); μ; σ; TRUE)","μ + σ·RANDBETWEEN(−3; 3)"],k:1,e:"Método de la inversa: la acumulada inversa aplicada a una uniforme. RAND()·σ + μ da una uniforme, no una normal."},
{id:"p602",mod:6,t:"Generar observaciones aleatorias",q:"El método de la transformada inversa dice que si U ~ U(0,1):",o:["F(U) tiene distribución F","F⁻¹(U) tiene distribución F","U² tiene distribución normal","1/U tiene distribución F"],k:1,e:"P(F<sup>−1</sup>(U) ≤ x) = P(U ≤ F(x)) = F(x)."},
{id:"p603",mod:6,t:"Generar observaciones aleatorias",q:"Para simular un dado de 6 caras con U = RAND():",o:["INT(6·U)","INT(6·U) + 1","ROUND(6·U; 0)","6·U + 1"],k:1,e:"INT(6U) da 0…5 con igual probabilidad; +1 lleva a 1…6. ROUND le da la mitad de probabilidad a 0 y a 6."},
{id:"p604",mod:6,t:"Generar observaciones aleatorias",q:"Los números que genera RAND() son:",o:["Verdaderamente aleatorios","Pseudoaleatorios: una secuencia determinística que pasa tests de aleatoriedad","Normales estándar","Enteros entre 0 y 100"],k:1,e:"Salen de un algoritmo; con la misma semilla se repiten. Para simular, alcanza con que se comporten como uniformes independientes."},
{id:"p605",mod:6,t:"Precisión de la simulación",q:"Para reducir a la mitad el error estándar de la media estimada por Montecarlo hay que:",o:["Duplicar las simulaciones","Cuadruplicar las simulaciones","Multiplicarlas por √2","Reducir la varianza a la mitad"],k:1,e:"EE = σ/√N: para dividir por 2 el EE, N se multiplica por 4."},
{id:"p606",mod:6,t:"Precisión de la simulación",q:"¿Qué error NO se reduce aumentando el número de simulaciones?",o:["El error de muestreo de la media","El error por haber supuesto una distribución equivocada","El ancho del intervalo de confianza de la media simulada","La variabilidad del percentil estimado"],k:1,e:"Más corridas achican el error de Montecarlo, no el error de modelo: si el supuesto es malo, se obtiene con mucha precisión una respuesta equivocada."},
{id:"p607",mod:6,t:"VAN simulado",q:"Al simular el VAN de un proyecto con precio incierto, ¿qué información da que no da el VAN con el precio esperado?",o:["El VAN esperado exacto","La distribución del VAN: probabilidad de VAN ≤ 0, VaR del proyecto, percentiles","La tasa de descuento correcta","El valor de la información perfecta"],k:1,e:"Si el VAN es lineal en el precio, su media coincide con el VAN al precio medio; lo que se gana es la <b>distribución</b>. Con no linealidades (opciones, límites), además cambia la media."},
{id:"p608",mod:6,t:"VAN simulado",q:"Dos variables de un modelo están correlacionadas (precio y cantidad). Si se simulan como independientes:",o:["No pasa nada, Montecarlo lo corrige solo","Se distorsiona la distribución del resultado (y su riesgo)","Solo cambia la media","Solo cambia el tiempo de cálculo"],k:1,e:"La dependencia hay que modelarla explícitamente (por ejemplo, generando normales correlacionadas). Ignorarla suele subestimar o sobreestimar el riesgo."},
{id:"p609",mod:6,t:"VAN simulado",q:"¿Cuándo conviene una simulación de Montecarlo antes que un árbol de decisión?",o:["Cuando hay pocas decisiones secuenciales y estados discretos","Cuando las variables inciertas son continuas y numerosas","Cuando se conoce el resultado con certeza","Cuando la función de utilidad es lineal"],k:1,e:"Árboles: decisiones secuenciales con pocos estados discretos. Simulación: muchas fuentes de incertidumbre continua y distribuciones arbitrarias."},
/* ── Módulo 7 ── */
{id:"p701",mod:7,t:"Estimadores",q:"Un estimador es insesgado si:",o:["Su varianza es la menor posible","Su valor esperado es igual al parámetro","Converge al parámetro cuando n crece","Usa toda la información de la muestra"],k:1,e:"Insesgado: E[θ̂] = θ. Menor varianza = eficiente; converger = consistente; usar toda la información = suficiente."},
{id:"p702",mod:7,t:"Estimadores",q:"La diferencia entre desvío estándar y error estándar es que:",o:["Son lo mismo","El desvío mide la dispersión de los datos; el error estándar, la del estimador alrededor del parámetro","El error estándar siempre es mayor","El desvío solo se usa en poblaciones normales"],k:1,e:"Para la media, EE = σ/√n: baja con más datos; el desvío de la población no."},
{id:"p703",mod:7,t:"Estimadores",q:"El teorema central del límite dice que, con n grande:",o:["Los datos se vuelven normales","La media muestral es aproximadamente normal, cualquiera sea la distribución de la población","La varianza muestral es igual a la poblacional","Todas las distribuciones tienen media cero"],k:1,e:"Lo que se normaliza es la distribución de la <b>media muestral</b>, no la de los datos."},
{id:"p704",mod:7,t:"Estimadores",q:"Un estimador consistente es aquel que:",o:["Siempre le acierta al parámetro","Se acerca al parámetro a medida que aumenta n","Tiene sesgo cero en muestras chicas","Tiene la misma varianza que los datos"],k:1,e:"Consistencia es una propiedad asintótica: puede tener sesgo en muestras chicas y aun así ser consistente."},
{id:"p705",mod:7,t:"Estimadores",q:"¿Por qué la varianza muestral divide por n − 1?",o:["Por convención de Excel","Para que sea un estimador insesgado de la varianza poblacional","Para que sea más chica","Porque el último dato no cuenta"],k:1,e:"Al usar x̄ en lugar de μ se pierde un grado de libertad; dividir por n subestimaría la varianza en promedio."},
{id:"p706",mod:7,t:"Estimadores",q:"Si se cuadruplica el tamaño de la muestra, el error estándar de la media:",o:["Se divide por 4","Se divide por 2","No cambia","Se multiplica por 2"],k:1,e:"EE = σ/√n ⇒ √4 = 2."},
{id:"p707",mod:7,t:"Intervalos de confianza",q:"1.600 clientes encuestados, 40% quiere más noticias locales. IC al 99% para la proporción:",o:["0,30 – 0,50","0,37 – 0,43","0,35 – 0,45","0,39 – 0,41"],k:1,e:"EE = √(0,4 × 0,6/1.600) = 0,01225; z = 2,576 ⇒ 0,4 ± 0,0316 = <b>[0,368; 0,432]</b>."},
{id:"p708",mod:7,t:"Intervalos de confianza",q:"n = 100, media 75, σ poblacional 20. IC al 95% para la media:",o:["71,08 a 78,92","73,89 a 80,11","74,56 a 79,44","50 a 95"],k:0,e:"75 ± 1,96 × 20/√100 = 75 ± 3,92."},
{id:"p709",mod:7,t:"Intervalos de confianza",q:"Un IC al 95% es (86,70; 88,52). Con los mismos datos, ¿cuál puede ser el IC al 99%?",o:["(86,98; 89,02)","(86,41; 88,81)","(87,15; 89,95)","(86,90; 88,32)"],k:1,e:"El IC al 99% tiene el <b>mismo centro</b> (87,61) y es más ancho: semiancho 0,91 × 2,576/1,96 = 1,20 ⇒ (86,41; 88,81). Las demás cambian el centro o son más angostas."},
{id:"p710",mod:7,t:"Intervalos de confianza",q:"Con σ desconocido, población normal y n = 15, el IC para la media usa:",o:["z con σ = s","t con 14 grados de libertad","t con 15 grados de libertad","Chi-cuadrado"],k:1,e:"x̄ ± t<sub>α/2; n−1</sub>·s/√n. La t corrige por estimar σ; con n grande se parece a z."},
{id:"p711",mod:7,t:"Tamaño muestral",q:"Se quiere estimar una proporción con error máximo de 5% al 90% de confianza; se espera p = 70%. El tamaño de muestra es:",o:["228","323","92","271"],k:0,e:"n = 1,645² × 0,7 × 0,3/0,05² = 2,706 × 0,21/0,0025 = 227,3 ⇒ <b>228</b> (siempre se redondea para arriba)."},
{id:"p712",mod:7,t:"Intervalos de confianza",q:"¿Cuál es la interpretación correcta de un IC al 95% ya calculado?",o:["Hay 95% de probabilidad de que μ esté en este intervalo","El 95% de los datos está en el intervalo","Si se repitiera el muestreo, el 95% de los intervalos construidos así contendría a μ","μ está en el centro del intervalo con 95% de probabilidad"],k:2,e:"El 95% es una propiedad del procedimiento. Una vez calculado, el intervalo contiene a μ o no (en el enfoque clásico μ no es aleatorio)."},
{id:"p713",mod:7,t:"Test de hipótesis",q:"El error tipo I es:",o:["No rechazar H₀ siendo falsa","Rechazar H₀ siendo verdadera","Elegir mal el nivel de confianza","Usar z en lugar de t"],k:1,e:"Su probabilidad es α. El tipo II (β) es no rechazar una H₀ falsa; potencia = 1 − β."},
{id:"p714",mod:7,t:"Test de hipótesis",q:"Se toma una muestra de 100 estudiantes y todos son mayores de 17 años. Respecto de H₀: «todos los estudiantes de la universidad son mayores de 17», se concluye que:",o:["H₀ es verdadera","No hay evidencia para rechazar H₀","Se rechaza H₀","H₁ es verdadera"],k:1,e:"H₀ nunca se acepta: puede haber un menor fuera de la muestra. Solo se rechaza o no."},
{id:"p715",mod:7,t:"Test de hipótesis",q:"El p-valor es:",o:["La probabilidad de que H₀ sea cierta","La probabilidad, si H₀ fuera cierta, de observar un resultado tan o más extremo que el obtenido","El nivel de significatividad","1 − α"],k:1,e:"Mide qué tan raro es el dato bajo H₀. Se rechaza si p ≤ α. No es P(H₀ | datos)."},
{id:"p716",mod:7,t:"Test de hipótesis",q:"Entrega promedio en 20 casos: 3,5 días, s = 1,2. Se quiere probar que el promedio es menor a 4 días, α = 5%. La decisión es:",o:["Rechazar H₀ porque α es mayor que el p-valor","Rechazar H₀ porque α es menor que el p-valor","No rechazar H₀ porque α es mayor que el p-valor","No rechazar H₀ porque α es menor que el p-valor"],k:0,e:"t = (3,5 − 4)/(1,2/√20) = −1,863; gl 19; p-valor (cola izquierda) ≈ 0,039 &lt; 0,05 ⇒ se rechaza H₀: μ ≥ 4."},
{id:"p717",mod:7,t:"Test de hipótesis",q:"Una empresa afirma que su producto dura MÁS de 8 años. Para testearlo, la hipótesis alternativa es:",o:["H₁: μ = 8","H₁: μ ≠ 8","H₁: μ &gt; 8","H₁: μ &lt; 8"],k:2,e:"Lo que se quiere probar va en H₁. H₀: μ ≤ 8; test de cola derecha."},
{id:"p718",mod:7,t:"Test de hipótesis",q:"Se comparan 145 pares de bancos (uno argentino y uno brasileño con atributos parecidos). El test adecuado es:",o:["Test t de dos muestras independientes con igual varianza","Test t de medias apareadas","Test de proporciones","Test F de varianzas"],k:1,e:"Las observaciones vienen en pares emparejados: se testea si la media de las diferencias es 0. t = d̄/(s<sub>d</sub>/√n)."},
{id:"p719",mod:7,t:"Test de hipótesis",q:"A igual α, la potencia de un test aumenta cuando:",o:["Disminuye el tamaño de la muestra","Aumenta el tamaño de la muestra","Aumenta la varianza de los datos","Se pasa de una cola a dos colas"],k:1,e:"Más n ⇒ menor error estándar ⇒ más fácil detectar una diferencia real."},
{id:"p720",mod:7,t:"A/B testing",q:"¿Qué hace que un A/B test permita hablar de efecto causal?",o:["Que la muestra sea grande","La asignación aleatoria de los usuarios a cada versión","Que se use un test de proporciones","Que la diferencia sea grande"],k:1,e:"La aleatorización equilibra en promedio todas las demás características entre grupos; la única diferencia sistemática es el tratamiento."},
{id:"p721",mod:7,t:"A/B testing",q:"Azul: 100 clics, 5 compras. Rojo: 120 clics, 10 compras. Al 5% de significatividad:",o:["El rojo convierte significativamente más","No hay evidencia de diferencia significativa","El azul convierte más","No se puede testear con estos datos"],k:1,e:"p̂ = 5% y 8,3%; p̄ = 15/220 = 6,8%; EE = √(0,068 × 0,932 × (1/100 + 1/120)) ≈ 0,034; z ≈ 0,98 &lt; 1,96. Con muestras tan chicas, 3 puntos de diferencia no son significativos."},
{id:"p722",mod:7,t:"A/B testing",q:"Mirar el A/B test todos los días y frenarlo apenas da significativo:",o:["Es la práctica correcta para ahorrar tiempo","Infla la probabilidad de error tipo I","Reduce el error tipo I","No afecta nada"],k:1,e:"Es el problema de <i>peeking</i>: cada mirada es otra oportunidad de un falso positivo. Hay que fijar n antes o usar métodos secuenciales."},
{id:"p723",mod:7,t:"Event study",q:"En un event study, el retorno anormal es:",o:["El retorno del día del evento","El retorno observado menos el retorno normal estimado (por ejemplo, α̂ + β̂Rₘ)","El retorno del mercado","El retorno acumulado desde el evento"],k:1,e:"Se estima el modelo de mercado en una ventana previa y se compara con lo observado en la ventana del evento. La suma es el CAR, que se testea contra 0."},
{id:"p724",mod:7,t:"Test de hipótesis",q:"Un resultado estadísticamente significativo con una muestra enorme:",o:["Siempre es importante económicamente","Puede ser económicamente irrelevante","Implica causalidad","Implica que H₀ era falsa con probabilidad 1"],k:1,e:"Con n enorme hasta diferencias minúsculas son significativas. Significatividad ≠ magnitud ≠ causalidad."},
/* ── Módulo 8 ── */
{id:"p801",mod:8,t:"Mínimos cuadrados",q:"Mínimos cuadrados ordinarios elige los coeficientes que minimizan:",o:["La suma de los errores","La suma de los errores al cuadrado","La suma de los valores absolutos","El error máximo"],k:1,e:"La suma simple no sirve: positivos y negativos se cancelan. Al cuadrado se penalizan todos y se puede resolver analíticamente."},
{id:"p802",mod:8,t:"Mínimos cuadrados",q:"En la regresión simple, la pendiente estimada por MCO es:",o:["Cov(x, y)/Var(y)","Cov(x, y)/Var(x)","r","s_y/s_x"],k:1,e:"β̂<sub>1</sub> = Cov(x, y)/Var(x) = r·s<sub>y</sub>/s<sub>x</sub>. Por eso el beta CAPM (Cov/Var del mercado) es la pendiente de regresar R<sub>i</sub> sobre R<sub>m</sub>."},
{id:"p803",mod:8,t:"Mínimos cuadrados",q:"«El modelo de regresión lineal» exige linealidad en:",o:["Las variables x","Los parámetros β","La relación entre x e y siempre","Los residuos"],k:1,e:"y = β₀ + β₁ln(x) + β₂x² es lineal en los β y se estima por MCO, aunque la relación entre x e y sea curva."},
{id:"p804",mod:8,t:"Mínimos cuadrados",q:"La variable dependiente es binaria (compra / no compra). Lo adecuado es:",o:["MCO como siempre","Un modelo logit o probit","Un modelo Poisson","Un test de proporciones"],k:1,e:"MCO puede predecir «probabilidades» fuera de [0, 1] y el error es heterocedástico. Para conteos chicos: Poisson; para categorías: multinomial."},
{id:"p805",mod:8,t:"Correlación",q:"En la regresión lineal simple, el R² es igual a:",o:["El coeficiente de correlación r","r²","La pendiente al cuadrado","1 − r"],k:1,e:"Con un solo regresor, R² = r². Con varios, R² es la correlación al cuadrado entre y e ŷ."},
{id:"p806",mod:8,t:"Significación individual",q:"El estadístico t de un coeficiente de regresión se calcula como:",o:["β̂ × EE(β̂)","β̂/EE(β̂) (bajo H₀: β = 0)","β̂/R²","β̂/√n"],k:1,e:"t = (β̂ − β<sub>H0</sub>)/EE, con N − (k + 1) grados de libertad. Regla práctica: |t| &gt; 2 ≈ significativo al 5%."},
{id:"p807",mod:8,t:"Significación global",q:"El test F de la regresión testea:",o:["Que cada β sea cero por separado","Que todos los β de las pendientes sean cero a la vez","Que el R² sea 1","Que los errores sean normales"],k:1,e:"H₀: β₁ = … = β<sub>k</sub> = 0. Si se rechaza, el modelo explica algo en conjunto. En la regresión simple, F = t²."},
{id:"p808",mod:8,t:"Significación global",q:"El R² ajustado:",o:["Siempre aumenta al agregar regresores","Puede bajar si el regresor agregado aporta poco, y hasta ser negativo","Se interpreta como porcentaje de variación explicada","Sirve para comparar modelos con distinta variable dependiente"],k:1,e:"Castiga por k. Sirve para comparar modelos anidados con la misma y. El R² común nunca baja al agregar variables."},
{id:"p809",mod:8,t:"Significación global",q:"Los t de los coeficientes son significativos pero el F del modelo no. Una explicación posible es:",o:["El modelo es excelente","Multicolinealidad, muestra chica o mala especificación","Heterocedasticidad nula","Que el R² es 1"],k:1,e:"Las conclusiones de la práctica 5: si el F no es significativo, no se confía en el modelo como conjunto aunque alguna variable parezca relevante."},
{id:"p810",mod:8,t:"Significación global",q:"Para comparar dos modelos NO anidados se puede usar:",o:["El R² ajustado","El criterio de Akaike (AIC): el menor es mejor","El test F de cada uno","El R² común"],k:1,e:"El AIC mide la «sorpresa» entre el modelo y los datos penalizando parámetros; permite comparar modelos no anidados. No está en Excel."},
{id:"p811",mod:8,t:"Significación individual",q:"En una regresión con 5 regresores y 50 observaciones, el t de cada coeficiente tiene:",o:["49 grados de libertad","44 grados de libertad","45 grados de libertad","5 grados de libertad"],k:1,e:"N − (k + 1) = 50 − 6 = 44."},
{id:"p812",mod:8,t:"Significación individual",q:"Si el p-valor de un coeficiente es 0,03:",o:["Es significativo al 1%","Es significativo al 5% y al 10%, no al 1%","No es significativo al 10%","Hay 3% de probabilidad de que el coeficiente sea cero"],k:1,e:"Se rechaza H₀: β = 0 si p ≤ α: 0,03 ≤ 0,05 y ≤ 0,10, pero &gt; 0,01. El p-valor no es la probabilidad de H₀."},
{id:"p813",mod:8,t:"Variables dummy",q:"Ŷ = 0,12 + 0,85X − 1,01D + 0,15(D·X), D = 1 hombre, X ingreso en miles. Por cada mil pesos más de ingreso, un hombre va al cajero:",o:["1,0 vez más","0,85 veces más","0,15 veces más","−0,16 veces más"],k:0,e:"Para D = 1 la pendiente es 0,85 + 0,15 = <b>1,0</b>. 0,15 es la <i>diferencia</i> de pendiente con las mujeres."},
{id:"p814",mod:8,t:"Variables dummy",q:"Mismo modelo: un hombre con $8.000 de ingreso va al cajero aproximadamente:",o:["5 veces","6 veces","7 veces","8 veces"],k:2,e:"0,12 + 0,85 × 8 − 1,01 + 0,15 × 8 = 0,12 + 6,8 − 1,01 + 1,2 = <b>7,11</b>."},
{id:"p815",mod:8,t:"Variables dummy",q:"Una variable categórica tiene 3 niveles (primaria, secundaria, terciaria) y el modelo tiene constante. ¿Cuántas dummies se incluyen?",o:["3","2","1","4"],k:1,e:"m − 1 = 2. Incluir las 3 con constante da colinealidad perfecta (trampa de las dummies). La omitida es la base."},
{id:"p816",mod:8,t:"Variables dummy",q:"Retornos mensuales = b₀ + b₁·Ene + … + b₁₁·Nov + e (diciembre es la base). El retorno esperado de marzo es:",o:["b₃","b₀ + b₃","b₀","b₀ − b₃"],k:1,e:"Cada dummy se suma a la constante (que es el retorno de la base, diciembre). El t de b₃ testea si marzo difiere de diciembre."},
{id:"p817",mod:8,t:"Variables dummy",q:"Un modelo con una dummy en la ordenada y sin interacción representa:",o:["Dos rectas con distinta pendiente","Dos rectas paralelas con distinta ordenada","Una sola recta","Dos rectas que se cruzan siempre en x = 0"],k:1,e:"ŷ = a + b₁x + b₂D: la pendiente es igual para los dos grupos; b₂ desplaza la recta."},
{id:"p818",mod:8,t:"Problemas de la regresión",q:"La multicolinealidad alta (no perfecta) provoca:",o:["Coeficientes sesgados","Errores estándar grandes, t bajos con R² y F altos, coeficientes inestables","Que MCO no se pueda calcular","Autocorrelación de los errores"],k:1,e:"Los β̂ siguen insesgados pero imprecisos. Se detecta con el VIF. Con colinealidad <b>perfecta</b> MCO no se puede calcular."},
{id:"p819",mod:8,t:"Problemas de la regresión",q:"Con heterocedasticidad, los estimadores MCO:",o:["Son sesgados","Son insesgados, pero los errores estándar habituales son incorrectos y la inferencia no es confiable","Son insesgados y la inferencia es correcta","No se pueden calcular"],k:1,e:"Remedio estándar: errores estándar robustos de White. Se detecta mirando residuos vs. ŷ o con Breusch-Pagan."},
{id:"p820",mod:8,t:"Problemas de la regresión",q:"Un estadístico de Durbin-Watson cercano a 2 indica:",o:["Autocorrelación positiva fuerte","Ausencia de autocorrelación de primer orden","Heterocedasticidad","Multicolinealidad"],k:1,e:"DW ≈ 2(1 − ρ̂): cerca de 0 autocorrelación positiva, cerca de 4 negativa."},
{id:"p821",mod:8,t:"Problemas de la regresión",q:"¿Cuál de estos problemas hace que los coeficientes MCO sean sesgados e inconsistentes?",o:["Heterocedasticidad","Autocorrelación (sin rezagos de y)","Una variable omitida correlacionada con un regresor (endogeneidad)","Multicolinealidad alta"],k:2,e:"Si el error está correlacionado con x, β̂ captura parte del efecto omitido. Los otros tres afectan la precisión o los errores estándar, no el sesgo."},
{id:"p822",mod:8,t:"Problemas de la regresión",q:"¿Por qué se prefieren retornos mensuales a diarios para estimar el beta CAPM?",o:["Porque hay más datos","Porque los diarios tienen más ruido, problemas de sincronización (non-synchronous trading), autocorrelación y heterocedasticidad","Porque el CAPM solo vale para datos mensuales","Porque el R² siempre es 1"],k:1,e:"Con acciones poco líquidas, el precio diario no refleja el mismo momento que el índice y el beta se subestima. Correcciones: retornos de menor frecuencia o rezagos del mercado (Dimson)."},
{id:"p823",mod:8,t:"CAPM por regresión",q:"En la regresión Rᵢ − r_f = α + β(Rₘ − r_f) + e, el α significativamente positivo indica:",o:["Que el activo tiene más riesgo sistemático","Retorno por encima del que predice el CAPM (performance anormal)","Que el beta está mal estimado","Que el activo es defensivo"],k:1,e:"Es el alfa de Jensen. Para evaluar un fondo se testea H₀: α = 0 con su t."},
{id:"p824",mod:8,t:"CAPM por regresión",q:"Para testear si el beta de una acción es igual a 1, el estadístico es:",o:["β̂/EE(β̂)","(β̂ − 1)/EE(β̂)","β̂ − 1","El F de la regresión"],k:1,e:"El t que reporta Excel testea β = 0. Para otro valor se recalcula: (β̂ − valor)/EE."},
{id:"p825",mod:8,t:"Problemas de la regresión",q:"Al aplicar el CAPM tradicional con el índice local a una acción argentina, el principal problema es que:",o:["El beta siempre da 1","El supuesto de un único mercado eficiente e integrado no se cumple (controles de capital, inflación); conviene un modelo con factor global y local","No hay datos de precios","La regresión no se puede correr con retornos en pesos"],k:1,e:"Se usan variantes como un CAPM global o con dos factores; si los factores están correlacionados, hay que cuidar la colinealidad (por ejemplo, ortogonalizando)."}];

if(typeof module!=="undefined")module.exports={PYE_MODS,PYE_LESSONS,PYE_BANK};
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
/* PyE · app: lecciones, práctica adaptativa con repaso espaciado, simulacro y progreso.
   Guarda registros inmutables en la colección "game": {cid, kind, ..., xp, at}. */
const PYE=(()=>{
const {G,PB,nf,pc,sh}=PYE_G;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const MOD=Object.fromEntries(PYE_MODS.map(m=>[m.n,m])),BANK=Object.fromEntries(PYE_BANK.map(b=>[b.id,b])),LES=Object.fromEntries(PYE_LESSONS.map(l=>[l.id,l]));
const LS={get(k,d){try{const v=localStorage.getItem("pye-ui:"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("pye-ui:"+k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem("pye-ui:"+k)}catch(e){}}};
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
const ITEMS=[...PYE_BANK.map(b=>({qk:"b:"+b.id,mod:b.mod,t:b.t})),...PYE_G.list().map(g=>({qk:"g:"+g.id,mod:g.mod,t:g.topic}))];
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
const modLevels=(st,now)=>Object.fromEntries(PYE_MODS.map(m=>[m.n,mastery(modItems(m.n),st,now).lv]));
const dueCount=(st,now,mod)=>ITEMS.filter(q=>(!mod||q.mod===mod)&&st[q.qk]&&now>=st[q.qk].due).length;
const lvBadge=lv=>`<span class="lv lv${lv}" title="Nivel de dominio"><span class="dots" aria-hidden="true">${[1,2,3,4].map(i=>`<i class="${i<=lv?"on":""}"></i>`).join("")}</span>${LVL[lv]}</span>`;

/* ───────── ítems ───────── */
const LETTERREF=/(^|\s)[A-D](\s|,|$)|anteriores/;
function fromBank(b,shuffle=true){let idx=b.o.map((_,i)=>i);if(shuffle&&!b.o.some(o=>LETTERREF.test(o)))idx=sh(idx);
  return{qk:"b:"+b.id,src:"bank",id:b.id,mod:b.mod,topic:b.t,q:esc(b.q),opts:idx.map(i=>b.o[i]),key:idx.indexOf(b.k),cat:b.cat!=null?b.o[b.cat]:null,exp:b.e,nota:b.nota||"",ex:b.ex||0}}
const HARDP=.3;
function fromGen(id,i,o){if(o===undefined)o={lv:PYE_G.hasHard(id)&&Math.random()<HARDP?2:1};const arr=PYE_G.make(id,o),k=i!=null?i:Math.floor(Math.random()*arr.length),x=arr[k];
  return Object.assign({qk:"g:"+id,src:"gen",id,calc:true,ex:0},x)}
function genGroup(id,o){return PYE_G.make(id,o).map(x=>Object.assign({qk:"g:"+id,src:"gen",id,calc:true,ex:0},x))}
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
  const rd=readSet(),acc=accBy(r=>r.les||null),next=PYE_LESSONS.find(l=>!rd.has(l.id)),st=srsState(),now=Date.now(),nd=dueCount(st,now);
  v.innerHTML=`<div class="card"><h2>Cómo usar la app</h2><p class="sm mu">Seguí las lecciones en orden: cada una termina con preguntas y cálculos con números nuevos en cada intento. Lo que respondés vuelve en «Repaso de hoy» cada vez más espaciado: al día siguiente, a los 3 días, a la semana… Si lo errás, vuelve enseguida. «Simulacro» arma un examen de 30 preguntas + 2 ejercicios de desarrollo.</p>
   ${nd?`<button class="btn pri" id="go-rev">Repaso de hoy: ${nd} ${nd===1?"pregunta":"preguntas"}</button> `:""}${next?`<button class="btn${nd?"":" pri"}" data-l="${next.id}">Seguí por acá: ${esc(next.t)}</button>`:`<p><b>Leíste todas las lecciones.</b> Ahora: repaso diario y simulacros.</p>`}</div>`+
   PYE_MODS.map(m=>{const ls=PYE_LESSONS.filter(l=>l.mod===m.n),dn=ls.filter(l=>rd.has(l.id)).length,ms=mastery(modItems(m.n),st,now);
    return`<div class="card"><div class="row" style="justify-content:space-between"><h2>Módulo ${m.n} · ${esc(m.t)}</h2><span class="xs mu">${dn}/${ls.length} leídas</span></div>
     <div class="row" style="margin:2px 0 6px">${lvBadge(ms.lv)}<span class="meter" style="flex:1;max-width:160px;margin:0"><i style="width:${Math.round(ms.ret*100)}%"></i></span>${ms.due?`<span class="xs mu">${ms.due} para repasar</span>`:""}</div>
     <p class="sm mu" style="margin:0 0 4px">${esc(m.c)}</p>
     ${ls.map(l=>{const a=acc[l.id];return`<button class="les" data-l="${l.id}"><span>${esc(l.t)}</span><span class="st${rd.has(l.id)?" done":""}">${rd.has(l.id)?"✓ leída":"sin leer"}${a?` · ${a.c}/${a.n}`:""}</span></button>`}).join("")}</div>`}).join("");
  v.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{lview=b.dataset.l;renderLesson(lview);window.scrollTo(0,0)});
  if($("go-rev"))$("go-rev").onclick=()=>{setPk("rev");$("f-mod").value="0";LS.set("pm","0");setTab("play");window.scrollTo(0,0)}}
function lessonItems(l){return sh([...l.qs.map(id=>fromBank(BANK[id])),...sh(l.gens).slice(0,3).map(g=>fromGen(g))])}
function renderLesson(id){const l=LES[id],v=$("v-learn"),m=MOD[l.mod],ix=PYE_LESSONS.indexOf(l),nx=PYE_LESSONS[ix+1];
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
  const bank=PYE_BANK.filter(b=>okMod(b.mod)),gens=PYE_G.list().filter(g=>okMod(g.mod));
  if(pk==="teo")bank.forEach(b=>out.push({k:"b:"+b.id,t:b.t,mk:()=>fromBank(b)}));
  else if(pk==="hard")gens.filter(g=>PYE_G.hasHard(g.id)).forEach(g=>out.push({k:"g:"+g.id,t:g.topic,mk:()=>fromGen(g.id,null,{lv:2})}));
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
function initPractice(){const s=$("f-mod");s.innerHTML=`<option value="0">Todos los módulos</option>`+PYE_MODS.map(m=>`<option value="${m.n}">${m.n}. ${esc(m.t)}</option>`).join("");
  s.value=LS.get("pm","0");s.onchange=()=>{LS.set("pm",s.value);showPractice()};
  $("f-num").checked=LS.get("pn",false);$("f-num").onchange=()=>{LS.set("pn",$("f-num").checked);showPractice()};
  document.querySelectorAll("#v-play .chip[data-k]").forEach(b=>{b.setAttribute("aria-pressed",String(b.dataset.k===pk));b.onclick=()=>{setPk(b.dataset.k);showPractice()}})}
function setPk(k){pk=k;LS.set("pk",pk);recent=[];document.querySelectorAll("#v-play .chip[data-k]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.k===k)))}

/* ───────── Simulacro ───────── */
let EX=LS.get("exam",null),exTimer=0;
/* Formato supuesto: la cátedra no publicó un modelo del final (virtual, 60% de la nota). Parte A: 20 de teoría repartidas por módulo + 10 cálculos; Parte B: 2 de los 3 ejercicios integradores. */
function buildExam(mode){const hv=mode==="hard",per={1:2,2:3,3:3,4:2,5:3,6:1,7:3,8:3},teo=[];
  PYE_MODS.forEach(m=>teo.push(...sh(PYE_BANK.filter(b=>b.mod===m.n)).slice(0,per[m.n]).map(b=>fromBank(b))));
  const calc=sh(PYE_G.list()).slice(0,NA-teo.length).map(g=>fromGen(g.id,null,{lv:hv&&PYE_G.hasHard(g.id)?2:1}));
  const A=sh([...teo,...calc]).map((it,n)=>Object.assign(it,{n:n+1}));
  return{mode,t0:Date.now(),stage:"A",cur:0,A,ansA:A.map(()=>null),B:sh(PB).slice(0,2).map(f=>f({})),ansB:[[],[]]}}
const exLab=m=>m==="hard"?"Exigente":"Normal";
const keep=()=>LS.set("exam",EX);
function renderExam(){const v=$("v-exam");clearInterval(exTimer);
  if(!EX){const hist=log.filter(r=>r.kind==="exam").sort((a,b)=>b.at-a.at);
    v.innerHTML=`<div class="card"><h2>Simulacro de final</h2><p class="sm"><b>Formato supuesto.</b> La cátedra no publicó un modelo del final; solo se sabe que es <b>virtual</b> y pesa 60% de la nota (20% parcial, 20% participación y TPs), con nota final por curva. Este simulacro: <b>Parte A</b>, ${NA} preguntas de opción múltiple de ${PTA} puntos, <b>sin descuento por error</b> (${NA*PTA}); <b>Parte B</b>, 2 ejercicios integradores de ${PTB} puntos (${2*PTB}). Tomá ${PASS} como referencia de aprobado.</p>
     <p class="sm mu">Si conseguís un final anterior, pasámelo y armo el simulacro con ese formato y esas preguntas. Como el examen es virtual, practicá con Excel abierto: NORM.INV, NORM.DIST, T.INV, BINOM.DIST, PERCENTILE.INC.</p>
     <p class="sm mu">La <b>versión exigente</b> usa en los cálculos la variante con un detalle más (escalado √T del VaR, CVaR, Treynor vs. Sharpe, valor de la información, etc.).</p>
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
  const dom=PYE_MODS.map(m=>{const its=modItems(m.n),ms=mastery(its,st,now),tops=[...new Set(its.map(q=>q.t))];
    return`<details class="dom"><summary><span>${m.n}. ${esc(m.t)}</span>${lvBadge(ms.lv)}<span class="meter"><i style="width:${Math.round(ms.ret*100)}%"></i></span></summary>
     <p class="xs mu" style="margin:4px 0">Vistas ${ms.seen}/${ms.n} · retención ${Math.round(ms.ret*100)}% · ${ms.due} para repasar hoy</p>
     ${tops.map(t=>{const mt=mastery(its.filter(q=>q.t===t),st,now);return`<div class="bar tl"><span>${esc(t)} <span class="xs mu">(${mt.seen}/${mt.n})</span></span><span class="meter"><i style="width:${Math.round(mt.ret*100)}%"></i></span><span class="xs">${LVL[mt.lv]}</span></div>`}).join("")}</details>`}).join("");
  v.innerHTML=`<div class="card"><h2>Dominio</h2><p class="sm mu">El nivel sube cuando respondés bien <b>después de dejar pasar tiempo</b>, no por repetir el mismo día. «Sólido»: viste casi todo y lo recordás a los 3 días o más. «Dominado»: lo recordás a una o dos semanas. Si dejás de repasar, baja solo.</p>
   <p class="sm">Para repasar hoy: <b>${nd}</b> · próximos 7 días: <b>${wk}</b></p>${dom}</div>
   <div class="card"><h2>Resumen</h2><table><tr><td>Preguntas respondidas</td><td><b>${as.length}</b></td></tr><tr><td>Acierto general</td><td><b>${as.length?Math.round(ok/as.length*100)+"%":"—"}</b></td></tr><tr><td>Lecciones leídas</td><td><b>${rd.size}/${PYE_LESSONS.length}</b></td></tr><tr><td>Simulacros</td><td><b>${ex.length}</b>${ex.length?` · último ${nf(ex[ex.length-1].total,1)} · mejor ${nf(Math.max(...ex.map(e=>e.total)),1)}`:""}</td></tr></table></div>
   <div class="card"><h2>Acierto por módulo</h2>${PYE_MODS.map(m=>bar(`${m.n}. ${esc(m.t)} <span class="xs mu">(${(byM[m.n]||{n:0}).n})</span>`,byM[m.n])).join("")}</div>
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
