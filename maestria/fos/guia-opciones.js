/* <gop> ===== Guía de examen de Opciones (Parte 2, Rodríguez) ===== Fuente: maestria/fos/guia-opciones.js
 Formato del examen según la guía: multiple choice con 4 opciones más «e. No sabe/no contesta».
 OPG: los 13 ejercicios de la guía (los 8 de desarrollo pasados a multiple choice; los 5 de opción múltiple tal cual).
 OPT: teoría que pide la guía y faltaba (volatilidad implícita y mueca, griegas, dependencia de S, K, T, r, σ, etc.).
 MCB nuevos (números nuevos cada vez) y G.binDiv (binomial con dividendos). Todo verificado en pwt.py. */
const gq=(t,title,q,ok,bad,exp)=>({t,title,q,opts:[{s:ok,err:null},...bad.map(([s,e])=>({s,err:e}))],exp,fixed:true});
const OPG=[
gq("Estrategias","Guía Opciones 1: precio y volatilidad a la baja","¿Qué posición en opciones sin cobertura tomarías si esperás que baje el precio de la acción y que también disminuya su volatilidad?",
 "Vender un call",[["Comprar un put","concepto"],["Vender un put","signo"],["Comprar un straddle","concepto"]],
 "Vender un call gana con la baja del precio (delta negativa) y con la baja de la volatilidad (vega negativa). El put comprado gana con la baja del precio pero pierde con la baja de la volatilidad (vega positiva)."),
gq("Opciones","Guía Opciones 2: por qué la volatilidad sube el precio","¿Por qué el valor de una opción suele aumentar cuando sube la volatilidad?",
 "Por la asimetría del payoff: el quiebre en K hace que los escenarios buenos sumen y los malos queden acotados en cero",[["Porque aumenta la probabilidad de que la acción suba","concepto"],["Porque aumenta el valor intrínseco de la opción","concepto"],["Porque baja la tasa de descuento del payoff","concepto"]],
 "Más volatilidad amplía los movimientos en las dos direcciones. Si la opción termina más adentro del dinero, el payoff crece; si termina más afuera, sigue en cero. Esa convexidad (el quiebre en K) hace que la volatilidad sume valor."),
gq("Estrategias","Guía Opciones 3: Microsoft entre 26 y 28","La acción de Microsoft cotiza a $26. Esperás que suba, pero que no supere los $28. Hay opciones con strikes de $22,50, $25, $27,50 y $30. ¿Qué cartera armarías?",
 "Comprar el call de $25 y vender el call de $27,50 (bull spread con calls)",[["Comprar el call de $27,50 y vender el call de $30","concepto"],["Comprar el put de $27,50 y vender el put de $25","signo"],["Comprar el call de $22,50 y vender el call de $25","concepto"]],
 "El bull spread 25/27,50 captura la suba de 26 a 27,50; desde 27,50 el payoff queda fijo en 2,50. El 27,50/30 solo paga por encima de 27,50, que no esperás. El 22,50/25 ya está en su máximo con la acción en 26. Put 27,50 comprado y 25 vendido es un bear spread."),
gq("Paridad","Guía Opciones 4: cota inferior del put","Una acción vale $108. Un put europeo con K = $110 y vencimiento en tres meses vale $1,10. La tasa es 3% (continua). ¿Hay arbitraje?",
 "Sí: comprar el put, comprar la acción y endeudarse en el valor presente del strike",[["No: el put vale más que cero","concepto"],["Sí: vender el put, vender la acción en corto y prestar el valor presente del strike","punta"],["Sí: comprar el put y vender la acción en corto","concepto"]],
 "Cota inferior del put europeo: K·e^(−rT) − S = 110·e^(−0,0075) − 108 = 1,18 > 1,10. El put está barato: lo comprás, comprás la acción y te endeudás en 109,18. Hoy cobrás 109,18 − 108 − 1,10 = 0,08 y en T la acción más el put valen al menos 110, que cubren la deuda."),
gq("Paridad","Guía Opciones 5: call cubierto","Call y put europeos, mismo subyacente, madurez y strike. ¿A qué es equivalente un call cubierto?",
 "A un put vendido más un depósito (cash) igual al valor presente del strike",[["A un put comprado más una deuda igual al valor presente del strike","signo"],["A un call comprado más un depósito del valor presente del strike","concepto"],["A un forward vendido con precio igual al strike","concepto"]],
 "Por paridad, S − C = PV(K) − P: call cubierto = put vendido + préstamo dado de K·e^(−rT)."),
gq("Paridad","Guía Opciones 6: bono sintético","Put y call europeos sobre la misma acción, mismo strike y vencimiento. ¿Con qué cartera fabricás un bono cupón cero con valor nominal igual al strike?",
 "Acción comprada, put comprado y call vendido",[["Acción vendida, put comprado y call vendido","signo"],["Acción comprada, put vendido y call comprado","signo"],["Call comprado y put vendido","concepto"]],
 "S + P − C = K·e^(−rT): al vencimiento paga K en cualquier escenario (si S > K te ejercen el call y entregás la acción a K; si S < K ejercés el put y vendés a K)."),
gq("Black-Scholes","Guía Opciones 7: theta","Verdadero o falso: la theta de un call es siempre negativa, pero la de un put deep in the money puede ser positiva.",
 "Verdadero",[["Falso: la theta de un put siempre es negativa","concepto"],["Falso: la theta de un call deep in the money puede ser positiva","concepto"],["Falso: las dos pueden ser positivas","concepto"]],
 "Sin dividendos, el call europeo pierde valor con el paso del tiempo. Un put europeo deep in the money vale casi K·e^(−rT) − S: al acercarse el vencimiento ese valor presente de K sube, y el put puede ganar valor con el tiempo (theta positiva)."),
gq("Binomial","Guía Opciones 8: arbitraje en el árbol","Binomial de un período: la acción sube ×1,02 o baja ×0,98, y un bono cupón cero paga 3% por período. ¿Hay arbitraje?",
 "Sí: shortear la acción y comprar el bono",[["No: el árbol no admite arbitraje","concepto"],["Sí: comprar la acción y endeudarse con el bono","signo"],["No se puede saber sin las probabilidades reales","concepto"]],
 "No arbitraje exige d < R < u. Acá R = 1,03 > u = 1,02: el bono le gana a la acción en los dos estados. Vendés la acción en corto e invertís en el bono."),
gq("Paridad","Guía Opciones MC 1: call a $2","Acción sin dividendos a $40. Call europeo a tres meses con strike $39 vale $2. La tasa libre de riesgo es 2%. ¿Cuál es verdadera?",
 "No hay oportunidad de arbitraje",[["Hay arbitraje porque se viola la paridad put-call","concepto"],["Hay arbitraje: comprar el call, shortear la acción y depositar el valor presente del strike","punta"],["Hay arbitraje: shortear el call, comprar la acción y financiar la compra a la tasa libre de riesgo","punta"]],
 "Cota inferior: S − K·e^(−rT) = 40 − 39·e^(−0,005) = 1,19 < 2. El call cumple la cota y no hay put para chequear paridad: no hay arbitraje."),
gq("Opciones","Guía Opciones MC 2: valor insurance","Acción sin dividendos a $30. Put europeo a tres meses con strike $32 vale $5. La tasa es 2%. El valor insurance de la opción es:",
 "3,16",[["1,84","signo"],["2","concepto"],["4,96","concepto"]],
 "Del put: P = (K − S) + C − K(1 − e^(−rT)). El valor insurance es A = C = P − (K − S) + K(1 − e^(−rT)) = 5 − 2 + 32 × (1 − e^(−0,005)) = 3,16. 2 es el intrínseco."),
gq("Paridad","Guía Opciones MC 3: at the money","Call y put europeos, mismo subyacente, strike y vencimiento; tasa positiva, opciones at the money y sin dividendos. ¿Cuál es verdadera?",
 "El call vale más que el put",[["El call vale lo mismo que el put","concepto"],["El put vale más que el call","signo"],["No se puede responder con la información suministrada","concepto"]],
 "C − P = S − K·e^(−rT). At the money S = K, y con r > 0, K·e^(−rT) < K: C − P > 0."),
gq("Binomial","Guía Opciones MC 4: cartera replicante","Binomial de un período: la acción vale $100 y puede subir a $110 o bajar a $90. Tasa efectiva mensual 0,1668%. ¿Qué cartera replica un call europeo con strike $99 a un mes?",
 "Comprar 0,55 unidades de la acción y endeudarse $49,42",[["Comprar 0,50 unidades de la acción y prestar $50","concepto"],["Comprar 0,55 unidades de la acción y prestar $49,42","signo"],["Comprar 0,50 unidades de la acción y endeudarse $50","concepto"]],
 "C_u = 11, C_d = 0. Δ = 11/20 = 0,55. B = (0 − 0,55 × 90)/1,001668 = −49,42: deuda."),
gq("Binomial","Guía Opciones MC 5: put a dos períodos","Binomial de dos períodos: la acción vale $100 y sube 15% o baja 12% por período; sin dividendos; tasa efectiva 5% por período. ¿Precio de un put europeo con strike $100 a dos períodos?",
 "2,81",[["No se puede calcular porque hay arbitraje","concepto"],["1,81","aprox"],["3,81","aprox"]],
 "p = (1,05 − 0,88)/(1,15 − 0,88) = 0,6296. Al vencimiento: 132,25 / 101,20 / 77,44; el put paga 0 / 0 / 22,56. P = (1 − p)² × 22,56/1,05² = 2,81. No hay arbitraje: 0,88 < 1,05 < 1,15."),
];
/* Teoría que pide la guía (multiple choice de 4) */
const OPT=[
gq("Black-Scholes","Volatilidad implícita","¿Qué es la volatilidad implícita de una opción?",
 "La σ que, puesta en Black-Scholes, reproduce el precio de mercado de la opción",[["El desvío estándar histórico de los retornos de la acción","concepto"],["La volatilidad promedio de todas las acciones del índice","concepto"],["La volatilidad que el modelo de Black-Scholes supone igual a cero","concepto"]],
 "Se despeja σ de Black-Scholes a partir del precio observado. Es la volatilidad que el mercado está «pagando», no la histórica."),
gq("Black-Scholes","Mueca de volatilidad","¿Qué es la «mueca de volatilidad» (volatility smile o smirk)?",
 "Que la volatilidad implícita cambia con el strike: en acciones suele ser mayor para strikes bajos",[["Que la volatilidad histórica cambia con el tiempo","concepto"],["Que el precio de la opción cae cuando sube la volatilidad","concepto"],["Que todas las opciones del mismo vencimiento tienen la misma volatilidad implícita","concepto"]],
 "Si graficás la volatilidad implícita contra el strike para un mismo vencimiento, no da una recta horizontal: en acciones baja a medida que sube el strike (smirk)."),
gq("Black-Scholes","La mueca y Black-Scholes","¿En qué sentido la mueca de volatilidad sugiere que Black-Scholes falla empíricamente?",
 "Black-Scholes supone σ constante: si fuera correcto, todas las opciones del mismo subyacente y vencimiento tendrían la misma volatilidad implícita",[["Black-Scholes supone que la tasa libre de riesgo es cero","concepto"],["Black-Scholes no puede valuar puts","concepto"],["La mueca muestra que la paridad put-call no se cumple","concepto"]],
 "Con un único σ el modelo daría una volatilidad implícita plana en el strike. La mueca dice que el mercado usa σ distintas según el strike."),
gq("Black-Scholes","Explicación de la mueca","¿Cómo se explica la mueca de volatilidad en acciones?",
 "Los retornos tienen colas más pesadas que la lognormal (caídas bruscas más probables) y hay mucha demanda de puts de protección",[["Las opciones out of the money tienen menos liquidez y por eso valen menos","concepto"],["Los dividendos hacen que los calls valgan más que los puts","concepto"],["La tasa de interés sube con el strike","concepto"]],
 "El mercado asigna más probabilidad a caídas grandes que la distribución lognormal de Black-Scholes; los puts con strike bajo se pagan caro y su volatilidad implícita sube."),
gq("Black-Scholes","Signo de delta","¿Por qué delta es positiva para un call y negativa para un put?",
 "El call gana valor cuando sube la acción (derecho a comprar) y el put lo pierde (derecho a vender)",[["Porque el call se compra y el put se vende","punta"],["Porque el put tiene strike más alto que el call","concepto"],["Porque la delta del put incluye la tasa de interés","concepto"]],
 "Delta del call = N(d₁), entre 0 y 1. Delta del put = N(d₁) − 1, entre −1 y 0."),
gq("Black-Scholes","Qué mide gamma","¿Qué significa gamma?",
 "Cuánto cambia la delta cuando el precio de la acción se mueve un peso",[["Cuánto cambia el precio de la opción cuando sube la volatilidad","concepto"],["Cuánto pierde la opción por el paso del tiempo","concepto"],["Cuánto cambia la opción cuando sube la tasa de interés","concepto"]],
 "Gamma es la curvatura: positiva para opciones compradas (call y put), máxima cerca del dinero. Mucha gamma obliga a rebalancear seguido la cobertura."),
gq("Black-Scholes","Signo de rho","¿Por qué rho es positiva para un call y negativa para un put?",
 "Con tasa más alta, el valor presente de K baja: el call (que paga K en T) vale más y el put (que cobra K en T) vale menos",[["Porque con tasa más alta la acción siempre sube","concepto"],["Porque el put se descuenta a una tasa distinta que el call","concepto"],["Porque rho mide la sensibilidad al dividendo","concepto"]],
 "En c = S·N(d₁) − K·e^(−rT)·N(d₂), subir r achica lo que restás. En el put, K·e^(−rT) es lo que cobrás: baja."),
gq("Black-Scholes","Theta positiva","¿Cuándo puede ser positiva la theta de un put europeo?",
 "Cuando está deep in the money: vale casi K·e^(−rT) − S y ese valor presente de K sube a medida que se acerca el vencimiento",[["Nunca: la theta es negativa para toda opción","concepto"],["Cuando está deep out of the money","concepto"],["Cuando la volatilidad es muy alta","concepto"]],
 "Muy adentro del dinero, el put europeo es casi un bono menos la acción; con el paso del tiempo ese bono vale más. Un call sin dividendos tiene theta negativa."),
gq("Black-Scholes","Vega siempre positiva","¿Por qué vega es siempre positiva (para opciones compradas)?",
 "Porque el payoff es convexo: más volatilidad agranda los escenarios buenos y los malos quedan acotados en cero",[["Porque la volatilidad sube el precio de la acción","concepto"],["Porque vega es la derivada respecto del tiempo","concepto"],["Solo es positiva para calls; para puts es negativa","signo"]],
 "Call y put comprados ganan con la volatilidad, por la misma asimetría del payoff."),
gq("Black-Scholes","Los dos términos de Black-Scholes","En c = S·N(d₁) − K·e^(−rT)·N(d₂), ¿qué representa K·e^(−rT)·N(d₂)?",
 "El valor presente de pagar K, ponderado por la probabilidad neutral al riesgo de ejercer",[["El valor esperado de la acción si se ejerce","concepto"],["La prima del put","concepto"],["La delta del call por el precio de la acción","concepto"]],
 "N(d₂) es la probabilidad neutral al riesgo de terminar adentro del dinero. El primer término, S·N(d₁), es el valor de lo que recibís (la acción) en los escenarios de ejercicio; N(d₁) es además la delta."),
gq("Opciones","Dependencia del precio","Si sube la tasa de interés y todo lo demás queda igual, ¿qué pasa con un call y un put europeos?",
 "El call sube y el put baja",[["Los dos suben","signo"],["El call baja y el put sube","signo"],["Los dos bajan","signo"]],
 "S ↑: call ↑, put ↓. K ↑: call ↓, put ↑. σ ↑: los dos ↑. r ↑: call ↑, put ↓. T ↑: los dos ↑ en americanas (y en general en europeas)."),
gq("Opciones","Volatilidad y precio","Si sube la volatilidad de la acción y todo lo demás queda igual, ¿qué pasa con un call y un put?",
 "Los dos suben",[["El call sube y el put baja","signo"],["El call baja y el put sube","signo"],["No cambian: la volatilidad afecta solo al subyacente","concepto"]],
 "Vega positiva para los dos: la asimetría del payoff hace que más dispersión valga más."),
gq("Opciones","Prima y payoff","¿Cuál es la diferencia entre la prima de una opción y su payoff al vencimiento?",
 "La prima se paga hoy por el derecho; el payoff es lo que paga la opción en T (máx(S − K; 0) en un call). El resultado neto es payoff menos prima",[["Son lo mismo: la prima es el payoff descontado","concepto"],["El payoff incluye la prima","concepto"],["La prima solo existe en opciones americanas","concepto"]],
 "El gráfico de payoff no incluye la prima; el de resultado (profit) la resta."),
gq("Opciones","Americana y europea","¿Cuál es la diferencia entre una opción americana y una europea?",
 "La americana se puede ejercer en cualquier momento hasta el vencimiento; la europea solo al vencimiento",[["La americana cotiza en EE.UU. y la europea en Europa","concepto"],["La europea siempre vale más","concepto"],["La americana no tiene prima","concepto"]],
 "Por eso la americana vale al menos lo mismo que la europea. Sin dividendos, un call americano no se ejerce antes y vale igual que el europeo."),
gq("Opciones","Forward y opción","¿En qué se diferencia una opción de un forward?",
 "El forward obliga a las dos partes y no cuesta nada al pactarse; la opción da un derecho a una sola parte, que paga una prima",[["Los dos obligan a las dos partes","concepto"],["La opción no cuesta nada al pactarse","concepto"],["El forward solo se usa para monedas","concepto"]],
 "Similitud: los dos fijan hoy un precio para una compraventa futura. Diferencia: el payoff del forward es lineal (S − K); el de la opción tiene un quiebre en K."),
gq("Opciones","Opciones como seguro","¿En qué sentido una opción es como un contrato de seguro?",
 "Pagás una prima y cobrás solo si ocurre el evento (que el precio supere o caiga debajo de K)",[["Porque siempre paga algo al vencimiento","concepto"],["Porque el vendedor no asume ningún riesgo","concepto"],["Porque el precio no depende de la volatilidad","concepto"]],
 "El put protege al que tiene el activo de una caída; el call protege al que tiene que comprar de una suba. El vendedor cobra la prima y asume el siniestro."),
gq("Binomial","Probabilidad neutral al riesgo","Dos inversores no coinciden en el retorno esperado de la acción y tienen distinta aversión al riesgo. ¿Acuerdan el precio de la opción?",
 "Sí: el precio es el costo de la cartera replicante, que no depende de las probabilidades reales ni de las preferencias",[["No: el que espera más suba paga más","concepto"],["Solo si los dos son neutrales al riesgo","concepto"],["Solo si usan la misma probabilidad real","concepto"]],
 "Δ y B salen de los payoffs en cada estado, no de qué tan probable es cada uno. La p neutral al riesgo es una construcción para valuar rápido, no la probabilidad real."),
gq("Binomial","Precio distinto del binomial","El call cotiza por encima del costo de su cartera replicante en el árbol. ¿Cómo lo arbitrás?",
 "Vendés el call y armás la cartera replicante (comprás Δ acciones financiadas con deuda)",[["Comprás el call y vendés la cartera replicante","punta"],["Comprás el call y el put","concepto"],["No hay arbitraje: el binomial es solo una aproximación","concepto"]],
 "Cobrás el call caro y pagás la réplica barata: la diferencia es ganancia hoy, y en T la réplica paga exactamente lo que debés por el call."),
gq("Binomial","Dividendos y opciones","Si la acción paga un dividendo durante la vida de la opción, ¿qué pasa con un call y un put?",
 "El call vale menos y el put vale más; un call americano puede convenir ejercerlo justo antes del dividendo",[["Los dos valen más","signo"],["El call vale más y el put menos","signo"],["No cambian: el dividendo no afecta a las opciones","concepto"]],
 "El dividendo baja el precio de la acción ex-dividendo. Quien tiene el call no lo cobra; ejercerlo antes del ex-dividendo puede valer más que esperar."),
gq("Estrategias","Griegas del straddle comprado","¿Cómo es la exposición de un straddle comprado at the money?",
 "Delta cerca de cero, vega positiva y theta negativa",[["Delta positiva, vega negativa y theta positiva","signo"],["Delta cerca de cero, vega negativa y theta positiva","signo"],["Delta negativa, vega positiva y theta positiva","signo"]],
 "Gana con un movimiento fuerte o con más volatilidad, hacia cualquier lado; pierde con el paso del tiempo."),
gq("Estrategias","Para qué sirve cada estrategia","Tenés la acción y querés protegerte de una caída sin vender. ¿Qué estrategia usás?",
 "Put protectivo: acción comprada más put comprado",[["Call cubierto: acción comprada más call vendido","concepto"],["Cash secured put","concepto"],["Bear spread con calls","concepto"]],
 "El put protectivo pone un piso a la pérdida (como un seguro). El call cubierto cobra una prima pero no protege de caídas grandes; el cash secured put sirve para comprar más barato."),
];
const _sh=a=>shuffle(a);
Object.assign(MCB,{
/* Cota inferior del put (guía 4) */
opPutBound(){const S=RI(40,150),r=RI(2,8),T=P([0.25,0.5,1]);let K,lb;do{K=Math.round(S*R(1.02,1.12));lb=K*ex(-r/100*T)-S}while(lb<0.5);
  const arb=Math.random()<0.6,Pp=arb?r2(lb*R(0.55,0.95),2):r2(lb+R(0.4,3),2);
  const o=[{s:"Sí: comprar el put, comprar la acción y endeudarse en el valor presente del strike",err:arb?null:"concepto"},{s:"No hay oportunidad de arbitraje",err:arb?"concepto":null},
   {s:"Sí: vender el put, vender la acción en corto y prestar el valor presente del strike",err:"punta"},{s:"Sí: comprar el put y vender la acción en corto",err:"concepto"}];
  return{t:"Paridad",title:"Cota inferior del put",q:`Una acción vale $${S}. Un put europeo con K = $${K} y vencimiento ${tl(T)} vale $${f(Pp)}. La tasa es ${r}% continua. ¿Hay arbitraje?`,opts:_sh(o),
   exp:`Cota inferior del put europeo: K·e^(−rT) − S = ${K}·e^(−${f(r/100*T,4)}) − ${S} = ${f(lb)}. ${arb?`El put (${f(Pp)}) vale menos: está barato. Lo comprás, comprás la acción y te endeudás en K·e^(−rT); hoy cobrás ${f(lb-Pp)} y en T el put y la acción cubren la deuda.`:`El put (${f(Pp)}) cumple la cota: no hay arbitraje.`}`,x:{S,K,r,T,Pp,lb,arb}}},
/* Cota inferior del call (guía MC 1) */
opCallBound(){const S=RI(30,150),r=RI(2,8),T=P([0.25,0.5,1]);let K,lb;do{K=Math.round(S*R(0.85,0.99));lb=S-K*ex(-r/100*T)}while(lb<0.5);
  const arb=Math.random()<0.5,C=arb?r2(lb*R(0.5,0.95),2):r2(lb+R(0.3,3),2);
  const o=[{s:"No hay oportunidad de arbitraje",err:arb?"concepto":null},{s:"Hay arbitraje: comprar el call, vender la acción en corto y depositar el valor presente del strike",err:arb?null:"concepto"},
   {s:"Hay arbitraje porque se viola la paridad put-call",err:"concepto"},{s:"Hay arbitraje: vender el call, comprar la acción y financiar la compra a la tasa libre de riesgo",err:"punta"}];
  return{t:"Paridad",title:"Cota inferior del call",q:`Acción sin dividendos a $${S}. Un call europeo con strike $${K} y vencimiento ${tl(T)} vale $${f(C)}. La tasa libre de riesgo es ${r}% continua. ¿Cuál es verdadera?`,opts:_sh(o),
   exp:`Cota inferior: S − K·e^(−rT) = ${S} − ${K}·e^(−${f(r/100*T,4)}) = ${f(lb)}. ${arb?`El call (${f(C)}) está por debajo: lo comprás, vendés la acción en corto y depositás K·e^(−rT); hoy cobrás ${f(lb-C)}.`:`El call (${f(C)}) la cumple. Sin el precio del put no se puede chequear la paridad: no hay arbitraje.`}`,x:{S,K,r,T,C,lb,arb}}},
/* Valor insurance (guía MC 2): la opción contraria en la descomposición */
opIns(){const typ=P(["put","call"]),r=RI(2,8)/100,T=P([0.25,0.5,1]),sg=R(0.2,0.45);let S,K;
  if(typ==="put"){S=RI(20,120);K=S+RI(1,Math.max(2,Math.round(S*0.12)))}else{K=RI(20,120);S=K+RI(1,Math.max(2,Math.round(K*0.12)))}
  const d1=(ln(S/K)+(r+sg*sg/2)*T)/(sg*Math.sqrt(T)),d2=d1-sg*Math.sqrt(T),c=S*N(d1)-K*ex(-r*T)*N(d2),p=K*ex(-r*T)*N(-d2)-S*N(-d1);
  const pr=r2(typ==="put"?p:c,2),Bv=K*(1-ex(-r*T)),intr=typ==="put"?K-S:S-K,A=typ==="put"?pr-intr+Bv:pr-intr-Bv;
  return{...mcNum("Opciones","Valor insurance",`Acción sin dividendos a $${S}. Un ${typ} europeo con strike $${K} y vencimiento ${tl(T)} vale $${f(pr)}. La tasa es ${f(r*100,0)}% continua. El valor insurance de la opción es:`,A,
   [[intr,"concepto"],[pr-intr,"descuento"],[typ==="put"?pr-intr-Bv:pr-intr+Bv,"signo"],[pr,"concepto"]],2,
   `El valor insurance es A, el valor de la opción contraria en la descomposición. ${typ==="put"?`P = (K − S) + A − B ⇒ A = ${f(pr)} − ${intr} + ${f(Bv,3)} = ${f(A)}`:`C = (S − K) + A + B ⇒ A = ${f(pr)} − ${intr} − ${f(Bv,3)} = ${f(A)}`}, con B = K(1 − e^(−rT)) = ${f(Bv,3)}. ${intr} es el intrínseco y ${f(pr-intr)} el extrínseco (A ${typ==="put"?"−":"+"} B).`),x:{typ,S,K,r,T,pr,A,Bv,intr}}},
/* Cartera replicante a un período (guía MC 4) */
opRepl(){const S=100,up=RI(5,20),dn=RI(5,20),Su=S+up,Sd=S-dn,rr=P([0.1668,0.25,0.4,0.5,0.75,1]),Rr=1+rr/100,typ=P(["call","put"]);
  const K=RI(Sd+1,Su-1),pay=x=>typ==="call"?Math.max(x-K,0):Math.max(K-x,0),Vu=pay(Su),Vd=pay(Sd),D=(Vu-Vd)/(Su-Sd),B=(Vd-D*Sd)/Rr;
  const Dw=r2(Math.abs(D)+(Math.abs(D)<0.9?0.05:-0.05),2)*(D<0?-1:1),Bw=(Vd-Dw*Sd)/Rr;
  const lab=(d,b)=>`${d>=0?"Comprar":"Vender en corto"} ${f(Math.abs(d))} unidades de la acción y ${b<0?"endeudarse":"prestar"} $${f(Math.abs(b))}`;
  const labF=(d,b)=>`${d>=0?"Comprar":"Vender en corto"} ${f(Math.abs(d))} unidades de la acción y ${b<0?"prestar":"endeudarse"} $${f(Math.abs(b))}`;
  const o=[{s:lab(D,B),err:null},{s:labF(D,B),err:"signo"},{s:lab(Dw,Bw),err:"concepto"},{s:labF(Dw,Bw),err:"signo"}];
  return{t:"Binomial",title:"Cartera replicante (prestar o endeudarse)",q:`Binomial de un período: la acción vale $${S} y puede subir a $${Su} o bajar a $${Sd}. Sin dividendos. Tasa efectiva del período ${f(rr,rr===0.1668?4:2)}%. ¿Qué cartera replica un ${typ} europeo con strike $${K}?`,opts:_sh(o),
   exp:`V_u = ${f(Vu)}, V_d = ${f(Vd)}. Δ = (${f(Vu)} − ${f(Vd)})/(${Su} − ${Sd}) = ${f(D,4)}. B = (V_d − Δ·S_d)/R = (${f(Vd)} − ${f(D,4)} × ${Sd})/${f(Rr,6)} = ${f(B)}: ${B<0?"negativo, es deuda":"positivo, es un préstamo dado"}. ${typ==="call"?"El call se replica comprando acciones con deuda.":"El put se replica vendiendo acciones en corto y prestando."}`,x:{S,Su,Sd,Rr,K,typ,D,B,Vu,Vd}}},
/* Opción europea a dos períodos (guía MC 5), con la alternativa de arbitraje */
opTwo(){const typ=P(["put","call"]),K=100,S=100;let u,d,Rr;const viol=Math.random()<0.15;
  if(viol){u=1+RI(1,5)/100;d=1-RI(4,12)/100;Rr=u+RI(0,3)/100}else{u=1+RI(8,20)/100;d=1-RI(6,15)/100;Rr=1+RI(1,7)/100}  // construcción directa: sin búsqueda al azar
  const p=(Rr-d)/(u-d),pay=x=>typ==="call"?Math.max(x-K,0):Math.max(K-x,0),uu=pay(S*u*u),ud=pay(S*u*d),dd=pay(S*d*d),V=(p*p*uu+2*p*(1-p)*ud+(1-p)**2*dd)/(Rr*Rr),V5=(0.25*uu+0.5*ud+0.25*dd)/(Rr*Rr),V1=(p*p*uu+2*p*(1-p)*ud+(1-p)**2*dd)/Rr;
  const arbTxt="No se puede calcular porque en esta economía hay una oportunidad de arbitraje",fm=x=>f(x,2);
  if(viol){const ds=[V,V5,V1].filter(isFinite).map(fm).filter((s,i,a)=>a.indexOf(s)===i).slice(0,3);while(ds.length<3)ds.push(fm(Math.abs(V5)+ds.length+1));
    return{t:"Binomial",title:"Opción a dos períodos",q:`Binomial de dos períodos: la acción vale $${S} y sube ${f((u-1)*100,0)}% o baja ${f((1-d)*100,0)}% por período. Sin dividendos. Tasa efectiva ${f((Rr-1)*100,0)}% por período. ¿Precio (costo de replicación) de un ${typ} europeo con strike $${K} a dos períodos?`,
     opts:_sh([{s:arbTxt,err:null},...ds.map(s=>({s,err:"concepto"}))]),exp:`No arbitraje exige d < R < u. Acá ${f(d,2)}, ${f(Rr,2)} y ${f(u,2)}: ${Rr>=u?"el bono le gana a la acción en los dos estados":"la acción le gana al bono en los dos estados"}. Con arbitraje no hay precio único.`,x:{typ,u,d,Rr,viol}}}
  const base=mcNum("Binomial","Opción a dos períodos",`Binomial de dos períodos: la acción vale $${S} y sube ${f((u-1)*100,0)}% o baja ${f((1-d)*100,0)}% por período. Sin dividendos. Tasa efectiva ${f((Rr-1)*100,0)}% por período. ¿Precio (costo de replicación) de un ${typ} europeo con strike $${K} a dos períodos?`,V,
   [[V5,"concepto"],[V1,"descuento"],[V+1,"aprox"],[Math.max(V-1,0.01),"aprox"]],2,
   `p = (${f(Rr,2)} − ${f(d,2)})/(${f(u,2)} − ${f(d,2)}) = ${f(p,4)}. Al vencimiento: ${f(S*u*u)} / ${f(S*u*d)} / ${f(S*d*d)}; el ${typ} paga ${f(uu)} / ${f(ud)} / ${f(dd)}. Precio = [p²·${f(uu)} + 2p(1 − p)·${f(ud)} + (1 − p)²·${f(dd)}]/R² = ${f(V)}.`);
  const okO=base.opts.find(o=>o.err===null),rest=base.opts.filter(o=>o.err!==null).slice(0,2);base.opts=_sh([okO,...rest,{s:arbTxt,err:"concepto"}]);return{...base,x:{typ,u,d,Rr,V,viol}}},
/* ¿Hay arbitraje en el árbol? (guía 8) */
opNoArb(){const c=P(["alto","bajo","ok","ok"]);let u,d,Rr;
  if(c==="alto"){u=1+RI(1,5)/100;d=1-RI(1,8)/100;Rr=u+RI(0,4)/100}else if(c==="bajo"){d=1+RI(1,4)/100;u=d+RI(3,10)/100;Rr=1+RI(0,Math.round((d-1)*100)-1)/100}else{u=1+RI(5,15)/100;d=1-RI(3,12)/100;Rr=1+RI(0,Math.round((u-1)*100)-1)/100}
  const o=[{s:"Sí: vender la acción en corto y comprar el bono",err:c==="alto"?null:"signo"},{s:"Sí: comprar la acción y endeudarse con el bono",err:c==="bajo"?null:"signo"},{s:"No hay oportunidad de arbitraje",err:c==="ok"?null:"concepto"},{s:"No se puede saber sin las probabilidades reales",err:"concepto"}];
  return{t:"Binomial",title:"No arbitraje en el árbol",q:`Binomial de un período: al final del período el precio de la acción se multiplica por ${f(u,2)} o por ${f(d,2)}, y un bono cupón cero paga ${f((Rr-1)*100,0)}% por período. ¿Hay arbitraje?`,opts:_sh(o),
   exp:`No arbitraje exige d < R < u: ${f(d,2)} < ${f(Rr,2)} < ${f(u,2)}${c==="ok"?" se cumple.":c==="alto"?" falla porque R ≥ u: el bono le gana a la acción en los dos estados.":" falla porque R ≤ d: la acción le gana al bono en los dos estados."}`,x:{u,d,Rr,c}}},
/* Call contra put at the money (guía MC 3) */
opATM(){const c=P(["r","r","cero","div"]),r=c==="cero"?0:RI(2,8),q=c==="div"?r+RI(1,4):0;
  const o=[{s:"El call vale más que el put",err:c==="r"?null:"signo"},{s:"El call vale lo mismo que el put",err:c==="cero"?null:"concepto"},{s:"El put vale más que el call",err:c==="div"?null:"signo"},{s:"No se puede responder con la información suministrada",err:"concepto"}];
  return{t:"Paridad",title:"Call y put at the money",q:`Call y put europeos at the money sobre la misma acción, con el mismo strike y vencimiento. ${c==="cero"?"La tasa de interés es 0%":`La tasa de interés es ${r}%`}${c==="div"?` y la acción paga un dividendo continuo de ${q}%`:" y la acción no paga dividendos"}. ¿Cuál es verdadera?`,opts:_sh(o),
   exp:c==="div"?`Con dividendo continuo, C − P = S·e^(−qT) − K·e^(−rT). At the money (S = K) y q > r: es negativo, el put vale más.`:`C − P = S − K·e^(−rT). At the money S = K: ${c==="cero"?"con r = 0 da 0, valen lo mismo":"con r > 0, K·e^(−rT) < K y el call vale más"}.`,x:{c,r,q}}},
/* Qué posición tomar según la visión de precio y volatilidad (guía 1) */
opView(){const V=[["baje el precio de la acción y también baje su volatilidad","Vender un call"],["suba el precio de la acción y baje su volatilidad","Vender un put"],["baje el precio de la acción y suba su volatilidad","Comprar un put"],["suba el precio de la acción y suba su volatilidad","Comprar un call"],["la acción se mueva mucho, sin saber hacia dónde","Comprar un straddle"],["la acción se quede quieta y baje la volatilidad","Vender un straddle"]],k=RI(0,V.length-1),ok=V[k][1];
  const pool=V.map(v=>v[1]).filter(x=>x!==ok);return{t:"Estrategias",title:"Posición según la visión",q:`¿Qué posición en opciones sin cobertura tomarías si esperás que ${V[k][0]}?`,
   opts:_sh([{s:ok,err:null},...shuffle(pool).slice(0,3).map(s=>({s,err:/Vender|Comprar/.test(s)&&s.split(" ")[0]!==ok.split(" ")[0]?"punta":"concepto"}))]),
   exp:"Comprado en opciones: delta según el tipo (call +, put −), vega positiva y theta negativa. Vendido: al revés. Un straddle comprado no tiene dirección (delta ≈ 0) y gana con volatilidad.",x:{k}}}
});
/* Binomial de dos períodos con dividendo proporcional en t = 1: call americano */
G.binDiv={t:"Binomial",title:"Call americano con dividendo en el árbol",gen(){
  let u,d,Rr,K,dv,o;for(let tries=0;;tries++){u=r2(R(1.08,1.25),2);d=r2(R(0.8,0.95),2);Rr=r2(R(1.01,1.05),2);if(!(d<Rr&&Rr<u))continue;
   dv=P([0.04,0.05,0.06,0.08,0.1]);K=RI(92,108);const S=100,p=(Rr-d)/(u-d),c=x=>Math.max(x-K,0),Su=S*u,Sd=S*d,Sux=Su*(1-dv),Sdx=Sd*(1-dv);
   const contU=(p*c(Sux*u)+(1-p)*c(Sux*d))/Rr,exU=c(Su),Vu=Math.max(contU,exU),contD=(p*c(Sdx*u)+(1-p)*c(Sdx*d))/Rr,exD=c(Sd),Vd=Math.max(contD,exD);
   const C0=Math.max((p*Vu+(1-p)*Vd)/Rr,c(S)),C0e=(p*contU+(1-p)*contD)/Rr;
   if(c(Sux*u)<=0||Math.abs(exU-contU)<0.05)continue;if(tries<30&&(exU>contU)!==(Math.random()<0.5))continue;
   o={S,u,d,Rr,K,dv,p,Su,Sd,Sux,contU,exU,Vu,contD,exD,Vd,C0,C0e};break}
  const x=o;return{ctx:`S = 100; cada período la acción sube ×${f(x.u)} o baja ×${f(x.d)}; R = ${f(x.Rr)} por período. Al final del período 1 la acción paga un dividendo de ${f(x.dv*100,0)}% de su precio: S·u y S·d son precios con dividendo y justo después caen a S·u·(1 − δ) y S·d·(1 − δ). Call americano con K = ${x.K} a dos períodos. Supuesto: ejercer justo antes del dividendo vale S con dividendo − K.`,
   steps:[{l:"Probabilidad neutral al riesgo",a:x.p,h:"(R − d)/(u − d): el dividendo lo cobra el dueño de la acción, así que su retorno total sigue siendo u o d."},
    {l:"Precio ex-dividendo en el nodo de suba",a:x.Sux,h:`S·u·(1 − δ) = ${f(x.Su)} × ${f(1-x.dv)}.`},
    {l:"Valor de continuar en el nodo de suba",a:x.contU,h:`[p·máx(${f(x.Sux*x.u)} − ${x.K}; 0) + (1 − p)·máx(${f(x.Sux*x.d)} − ${x.K}; 0)]/R, sobre los precios ex-dividendo.`},
    {l:`¿Conviene ejercer en el nodo de suba, justo antes del dividendo? (ejercer vale ${f(x.exU)})`,c:x.exU>x.contU?0:1,opts:["Sí, ejercer vale más que continuar","No, continuar vale más"],h:"Compará los dos números; el dividendo baja el precio después del ejercicio."},
    {l:"Valor del call americano hoy",a:x.C0,h:"[p·V_u + (1 − p)·V_d]/R, con V = máx(ejercer; continuar) en cada nodo."}],
   exp:`Nodo de suba: ejercer ${f(x.exU)} contra continuar ${f(x.contU)} → ${x.exU>x.contU?"se ejerce antes del dividendo":"se continúa"}. Nodo de baja: ejercer ${f(x.exD)}, continuar ${f(x.contD)}. Call americano = ${f(x.C0)}; el europeo (sin ejercicio anticipado) vale ${f(x.C0e)}. Sin dividendos, un call americano nunca se ejerce antes; con dividendos, puede convenir hacerlo justo antes del ex-dividendo.`,x}}};
/* Simulacro de la Parte 2 con el formato de la guía: prácticas de los generadores de opciones y teoría de la guía */
const OPK=["opPutBound","opCallBound","opIns","opRepl","opTwo","opNoArb","opATM","opView"].concat(Object.keys(MCB).filter(k=>{try{const q=MCB[k]();return["Paridad","Opciones","Estrategias","Binomial","Black-Scholes"].includes(q.t)}catch(e){return false}}).filter(k=>!/^op/.test(k)));
function buildOpc(n){n=n||15;const np=Math.round(n*0.55),acc=topicAcc(),pr=[],used={};
  const cand=[];OPK.forEach(k=>{for(let j=0;j<2;j++)cand.push(MCB[k]())});
  for(let i=0;i<np;i++){const ws=cand.map(q=>q&&(used[q.title]||0)<1?weakW(acc,q.t):0);let x=ws.reduce((a,b)=>a+b,0)*Math.random(),j=0;for(;j<ws.length-1;j++){x-=ws[j];if(x<=0)break}const q=cand[j];cand[j]=null;used[q.title]=1;pr.push({...q,lim:180,kind:"p"})}
  const OT=["Paridad","Opciones","Estrategias","Binomial","Black-Scholes"],ob=q=>OT.includes(q.t);
  pr.splice(0,2,...bkPick("practica",2,ob).map(q=>({...q,lim:180,kind:"p"})));
  const th=shuffle(OPT.concat(OPG.filter((q,i)=>[0,1,2,4,5,6,7].includes(i)))).slice(0,n-np-3).map(q=>({...q,opts:shuffle(q.opts),lim:120,kind:"t"})).concat(bkPick("teorica",3,ob).map(q=>({...q,lim:120,kind:"t"})));
  return shuffle([...pr,...th])}
/* </gop> */
