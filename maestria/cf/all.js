/* Contabilidad Financiera · contenido propio: módulos, lecciones y banco de preguntas conceptuales.
   Redactado a partir de los capítulos I–V de la cátedra (sin copiar texto). Los artículos son de la Ley General de Sociedades (LGS, ex Ley 19.550).
   nota: aclaración que se muestra después de responder. */
const CF_MODS=[
 {n:1,t:"Estados contables y EBITDA",c:"Los cuatro estados básicos, rubros y su orden, estado de resultados, devengado y percibido, EBITDA top-down y bottom-up."},
 {n:2,t:"Flujo de efectivo, balance y auditoría",c:"Método directo e indirecto, capital de trabajo, capex, lectura por etapas, notas, anexos e informe del auditor."},
 {n:3,t:"Registración y documentos",c:"Documentos comerciales, libros obligatorios, partida doble, variaciones patrimoniales, refundición, plan y manual de cuentas."},
 {n:4,t:"Financiación del activo",c:"Instrumentos y su prelación, preferidas, deuda subordinada, kickers, infracapitalización, prima, aportes irrevocables y reservas."},
 {n:5,t:"Capital social (LGS)",c:"Suscripción e integración, derechos de la acción, asambleas, receso, preferencia y acrecer, reducción, acciones propias, fusión y escisión."},
 {n:6,t:"Dividendos y consolidación",c:"Requisitos para distribuir, anticipados, formas de pago, mora, estados consolidados, LBOs y mecanismos alternativos al dividendo."}];

const CF_LESSONS=[
/* ── Módulo 1 ── */
{id:"c1a",mod:1,t:"Los estados básicos y la ecuación patrimonial",gens:["patrimonio","rubro"],qs:["c101","c102","c103","c104"],b:`
<p>Los <b>estados contables básicos</b> son cuatro: situación patrimonial (balance), resultados, evolución del patrimonio neto y flujo de efectivo.</p>
<div class="f">Activo = Pasivo + Patrimonio neto</div>
<p><b>Activo</b>, en orden <b>decreciente de liquidez</b>: caja y bancos, inversiones transitorias, cuentas a cobrar, bienes de cambio, bienes de uso, intangibles, inversiones permanentes en controladas, otros. <b>Pasivo</b>, en orden <b>decreciente de exigibilidad</b>: deudas comerciales, sociales, fiscales, financieras, previsiones, otros. Ambos se separan en <b>corrientes</b> (dentro de los doce meses) y <b>no corrientes</b>.</p>
<p><b>Patrimonio neto</b>, en orden <b>creciente de posibilidad de distribución</b>: capital, ajuste al capital, prima de emisión, aportes irrevocables, reservas por revalúo, reserva legal, estatutarias, facultativas y, al final, resultados no asignados (lo más fácil de distribuir).</p>
<p class="key">Las previsiones son pasivo (estiman una obligación probable). La previsión por incobrables, en cambio, es <b>regularizadora del activo</b>: resta de las cuentas a cobrar.</p>`},
{id:"c1b",mod:1,t:"Estado de resultados: devengado y percibido",gens:["resultado"],qs:["c105","c106","c107","c108"],b:`
<div class="f">Ventas − costos − administración − comercialización ± financiación ± resultados de controladas ± extraordinarios − impuesto = resultado final</div>
<p>Los resultados se clasifican en <b>ordinarios</b> y <b>extraordinarios</b> (atípicos y excepcionales). Separarlos importa para proyectar: lo extraordinario no se repite.</p>
<p>Hay dos criterios para reconocer ingresos y gastos: <b>devengado</b> (cuando ocurre el hecho que los genera, se cobre o no) y <b>percibido</b> (cuando entra o sale la plata). Los estados contables se preparan por lo devengado; el estado de flujo de efectivo reconstruye lo percibido.</p>
<p>Al cierre, las cuentas de resultado (temporarias) se cancelan con el <b>asiento de refundición</b> y su saldo neto pasa al patrimonio neto como resultados no asignados.</p>`},
{id:"c1c",mod:1,t:"EBITDA",gens:["ebitdaTD","ebitdaBU"],qs:["c109","c110","c111","c112"],b:`
<div class="f">Top-down: ventas − costos − administración − comercialización + amortizaciones incluidas en esos rubros</div>
<div class="f">Bottom-up: resultado final + impuesto ∓ extraordinarios ∓ resultados de controladas + gastos financieros + amortizaciones</div>
<p>En el bottom-up, lo que estaba <b>sumado</b> en el resultado (una ganancia extraordinaria, una ganancia de controladas) se <b>resta</b> para sacarlo; lo que estaba restado (una pérdida, los intereses, las amortizaciones) se suma.</p>
<p>Características: sale del estado de resultados, prescinde de la estructura de capital y del impuesto a las ganancias, y excluye lo que no es caja (amortizaciones) para aproximar la <b>caja operativa</b>.</p>
<p class="key">Cuidado: el EBITDA no capta la variación del capital de trabajo. Y no hay una única definición: ¿incluye extraordinarios? ¿intereses ganados? ¿dividendos de no controladas? ¿resultados de subsidiarias? ¿excluye todos los impuestos o solo ganancias? En un contrato, esas preguntas se negocian.</p>`},
/* ── Módulo 2 ── */
{id:"c2a",mod:2,t:"Flujo de efectivo: directo e indirecto",gens:["cobranzas","compras","flujoInd"],qs:["c201","c202","c203","c204"],b:`
<div class="f">Caja inicial + flujo neto = caja final</div>
<p><b>Método directo</b>: ventas cobradas − compras pagadas − gastos pagados − capex pagado ± financiamiento de terceros − impuestos pagados.</p>
<p><b>Método indirecto</b>: parte del resultado operativo, le suma las amortizaciones (EBITDA), ajusta por la variación del capital de trabajo (cash flow operativo) y después agrega los flujos de capex, financiero e impositivo.</p>
<div class="f">Cobranzas = EI(CxC) + ventas − EF(CxC) &nbsp;·&nbsp; Compras = CMV + EF(BC) − EI(BC) &nbsp;·&nbsp; Pagos = EI(CxP) + compras + gastos − EF(CxP)</div>
<p>Regla de signos del capital de trabajo: si sube un <b>activo</b> operativo (cuentas a cobrar, bienes de cambio), consume caja; si sube un <b>pasivo</b> operativo (cuentas a pagar), la libera.</p>
<p>El <b>flujo financiero</b> incluye aumentos o reducciones de capital, aportes irrevocables y prima, dividendos en efectivo, altas y cancelaciones de pasivos e intereses.</p>`},
{id:"c2b",mod:2,t:"Capex y lectura del flujo por etapas",gens:["capex","cfEtapa"],qs:["c205","c206","c207"],b:`
<div class="f">EF(BU) = EI(BU) + altas − bajas − amortización ⇒ capex = EF − EI + amortización (+ bajas)</div>
<p>El flujo de capex es negativo por las altas y positivo por las bajas (lo que se cobra al vender un bien de uso, no el resultado de la venta).</p>
<p>Tres fotos típicas de un proyecto, con flujo total cero:</p>
<ul><li><b>Desarrollo</b>: operativo 0, capex −10, financiero +10 (terceros financian la inversión).</li>
<li><b>Autofinanciado</b>: operativo +10, capex −10, financiero 0.</li>
<li><b>Maduro</b>: operativo +10, capex 0, financiero −10 (se desendeuda).</li></ul>
<div class="nota">En la derivación del método indirecto del anexo del capítulo I, la variación de bienes de uso aparece como «EI − EF − amortizaciones». El capex es EF − EI + amortizaciones: el material lo escribe con el signo cambiado y arrastra el error al reordenar. El resultado final que muestra (EBITDA ± capital de trabajo ± inversiones ± deuda) sí es el correcto.</div>`},
{id:"c2c",mod:2,t:"Qué trae un balance: memoria, notas y anexos",gens:["ccNota"],qs:["c208","c209","c210","c211"],b:`
<p>Un balance publicado incluye: tapa, <b>memoria</b> (informe del directorio), los estados, <b>notas</b>, <b>anexos</b>, el informe de la comisión fiscalizadora (sindicatura) y el <b>informe de auditoría</b>.</p>
<p>Las <b>notas</b> abren los rubros. Ejemplo, cuentas por cobrar: documentadas + no documentadas + morosas + en gestión judicial − previsión para créditos de cobro dudoso = saldo del rubro.</p>
<p><b>Anexos</b> típicos: costo de las mercaderías vendidas, bienes de uso e intangibles, gastos (art. 64 inc. b LGS), activos y pasivos en moneda extranjera, anticuación de créditos y deudas, inversiones financieras e inversiones en otras sociedades.</p>
<p class="key">Para un analista, la anticuación de créditos y la apertura en moneda extranjera suelen decir más que el balance resumido.</p>`},
{id:"c2d",mod:2,t:"El informe de auditoría",gens:["auditOp"],qs:["c212","c213","c214","c215"],b:`
<p>El <b>informe corto</b> tiene: título, destinatario, identificación de los estados auditados, alcance del trabajo, aclaraciones previas, <b>dictamen</b>, información requerida por leyes especiales, lugar y fecha, firma.</p>
<p>Tipos de opinión:</p>
<ul><li><b>Favorable sin salvedades</b>.</li>
<li><b>Favorable con salvedades determinadas</b>: discrepancias de valuación o exposición, o falta de uniformidad, cuyo efecto se puede identificar.</li>
<li><b>Favorable con salvedades indeterminadas</b>: falta de elementos de juicio o incertidumbre futura.</li>
<li><b>Opinión adversa</b>: caso límite de la salvedad determinada (las discrepancias son tan graves que los estados no presentan razonablemente la situación).</li>
<li><b>Abstención de opinión</b>: caso límite de la salvedad indeterminada.</li></ul>
<p>Además hay opiniones parciales, informes especiales y certificaciones.</p>`},
/* ── Módulo 3 ── */
{id:"c3a",mod:3,t:"Documentos comerciales",gens:[],qs:["c301","c302","c303","c304","c305","c306"],b:`
<p>Son los comprobantes escritos de las operaciones. Sirven para precisar derechos y obligaciones de las partes, como prueba, como base para registrar y controlar, y para liquidar impuestos.</p>
<p>Por quién los emite: <b>internos</b> (los emite la empresa: factura de venta, recibo que otorga, orden de pago, presupuesto) y <b>externos</b> (los recibe: factura de compra, remito del proveedor, orden de compra del cliente).</p>
<ul><li><b>Orden de compra</b>: pedido al vendedor; expresa intención, no obligación. <b>No genera asiento.</b></li>
<li><b>Remito</b>: acompaña la entrega; con la conformidad del receptor nace el derecho a cobrar. Se emite por triplicado y dispara la provisión de factura a emitir o a recibir.</li>
<li><b>Factura / ticket</b>: documento principal de la compraventa; prueba legal y fiscal.</li>
<li><b>Nota de débito</b>: aumenta la deuda del cliente (error de facturación, intereses por mora). <b>Nota de crédito</b>: la disminuye (devoluciones, bonificaciones, averías).</li>
<li><b>Recibo</b>: lo otorga siempre quien recibe el dinero; prueba la extinción de la deuda.</li>
<li><b>Pagaré</b>: promesa de pago del emisor a un beneficiario. <b>Cheque</b>: orden de pago contra un banco (común o diferido). <b>Resumen de cuenta</b>: movimientos del período.</li></ul>
<p>Los <b>papeles de trabajo</b> documentan el análisis y la conciliación de cuentas: evidencia, uniformidad, supervisión y base para revisiones futuras.</p>`},
{id:"c3b",mod:3,t:"Libros y partida doble",gens:["asiento"],qs:["c307","c308","c309","c310"],b:`
<p>Libros contables obligatorios: <b>Diario</b> e <b>Inventario y Balances</b>, más los que exija la actividad. En una S.A. además: asistencia a asambleas y depósito de acciones, actas de asamblea, de directorio y de sindicatura, registro de accionistas, registro del personal, IVA.</p>
<p>No llevarlos tiene consecuencias: sanciones, no poder usarlos como prueba en juicio y dificultades para pedir el concurso preventivo.</p>
<p><b>Partida doble</b>: el activo aumenta por el debe y disminuye por el haber; pasivo y PN, al revés. Los <b>gastos</b> van al debe (reducen PN) y los <b>ingresos</b> al haber (lo aumentan). El libro <b>mayor</b> agrupa los asientos por cuenta y da su saldo.</p>
<p>Diez combinaciones posibles: activo contra activo, contra pasivo, contra PN o contra ingreso; pasivo contra activo o pasivo; gasto contra activo o pasivo; PN contra pasivo o PN.</p>`},
{id:"c3c",mod:3,t:"Variaciones patrimoniales y refundición",gens:["opTipo","refund"],qs:["c311","c312","c313","c314"],b:`
<ul><li><b>Permutativas</b> (cualitativas): no alteran el PN total; cambian activos, pasivos o la composición del PN. Ej.: cobrar un crédito, comprar a crédito, capitalizar resultados.</li>
<li><b>Modificativas</b>: alteran el PN; vienen de aportes de los dueños, dividendos (salvo en acciones) o ingresos y gastos. Ej.: pagar el alquiler, devengar sueldos, declarar un dividendo en efectivo.</li>
<li><b>Mixtas</b>: combinan ambas; un activo o pasivo cambia más o menos que otro y la diferencia va a resultados. Ej.: vender mercadería con ganancia, cancelar una deuda con quita.</li></ul>
<p><b>Refundición</b>: al cierre se debitan las cuentas de resultado positivo y se acreditan las de resultado negativo para dejarlas en cero, y el neto se transfiere a «Resultado del ejercicio» dentro de resultados no asignados. Así cada ejercicio arranca con las cuentas de resultado en cero.</p>`},
{id:"c3d",mod:3,t:"Plan y manual de cuentas",gens:[],qs:["c315","c316","c317"],b:`
<p>El <b>plan de cuentas</b> es la lista codificada y jerárquica de cuentas (1 Activo › 1.1 Corriente › 1.2 No corriente › 1.2.1 Bienes de uso › 1.2.1.1 Inmuebles…). No hay uno único: cada empresa lo diseña según su actividad y lo que su management necesita ver; es una herramienta de gestión, no solo de registración.</p>
<p>El <b>manual de cuentas</b> explica qué es cada cuenta, cuándo se debita y cuándo se acredita. Ejemplo: el <b>valor llave</b> es una cuenta de activo que se debita al comprar acciones de otra sociedad por la diferencia positiva entre el precio y el valor patrimonial proporcional, y se acredita al venderlas en proporción a lo vendido.</p>`},
/* ── Módulo 4 ── */
{id:"c4a",mod:4,t:"Instrumentos de financiamiento y prelación",gens:["ranking"],qs:["c401","c402","c403","c404"],b:`
<p>El activo se financia con recursos propios (generación interna y aportes de accionistas, en dinero o en especie) y de terceros (deuda).</p>
<div class="f">Garantía real › quirografaria («clean») › subordinada › preferidas › ordinarias</div>
<ul><li><b>Garantía real</b> (prenda, hipoteca): el privilegio recae sobre un bien determinado; es lo más senior y por eso paga menos tasa.</li>
<li><b>Quirografaria</b>: garantía común sobre el patrimonio; más senior que la subordinada y el capital.</li>
<li><b>Subordinada</b>: cobra «después de» todos o algunos pasivos (presentes o futuros); es la contracara del privilegio y paga más tasa. Se usa para que los intereses sean deducibles (los dividendos no lo son), para sortear controles de cambio o como forma de aporte del accionista más fácil de devolver que el capital.</li>
<li><b>Con equity kicker</b> (convertibles, warrants, stock appreciation rights): el tenedor participa del upside y a cambio acepta menos tasa. Su prelación depende de si está garantizada o no.</li></ul>`},
{id:"c4b",mod:4,t:"Acciones ordinarias, preferidas y voto plural",gens:[],qs:["c405","c406","c407","c408"],b:`
<p>Las <b>ordinarias</b> representan el capital: son la garantía (prenda común) de los acreedores, su reembolso exige que los acreedores lo consientan, y dan derechos políticos (voto) y económicos (dividendo y cuota de liquidación). Son lo más junior.</p>
<p>Las de <b>voto plural</b> (privilegiadas) dan hasta cinco votos por acción.</p>
<p>Las <b>preferidas</b> dan prioridad en el reembolso de liquidación y pueden tener dividendo fijo, <b>acumulativo</b> (lo impago se arrastra) o no acumulativo; pueden carecer de voto, ser rescatables y convertibles (a opción del emisor o del accionista). Temas a definir al emitirlas: moneda, voto, tratamiento fiscal y concursal, si pueden pedir la quiebra, régimen cambiario.</p>
<p>El <b>capital</b> tiene una función económica (fondo para producir beneficios) y una jurídica: es la cifra que marca la responsabilidad de los accionistas frente a terceros y no cambia sino por decisión de asamblea o por ley.</p>`},
{id:"c4c",mod:4,t:"Infracapitalización",gens:[],qs:["c409","c410","c411","c412","c413"],b:`
<p>Hay infracapitalización cuando el capital es insuficiente para cumplir el objeto social. Es un límite legal a la estructura de capital que la teoría financiera no suele mirar.</p>
<ul><li><b>Nominal</b>: el capital es chico pero el déficit se cubre con préstamos de los socios (intercompany). Motivos: liquidez, mejor posición concursal, deducir intereses. Remedios: en lo concursal, tratar esos préstamos como subordinados o como capital; en lo fiscal, limitar la deducción de intereses o gravar más el arbitraje (ej. retención sobre intereses pagados a prestamistas de baja tributación).</li>
<li><b>Material</b>: los socios no aportan ni prestan lo necesario y descargan el riesgo en los acreedores. Remedios: correr el velo (inoponibilidad de la personalidad jurídica, art. 54 LGS, tercer párrafo), causal de disolución por imposibilidad de cumplir el objeto (art. 94 inc. 4) y extensión de la quiebra (art. 161 de la Ley de Concursos).</li></ul>
<p>También se distingue por el momento: <b>originaria</b> o <b>sobreviniente</b>. La ley argentina no exige un capital adecuado al objeto (alcanza con un mínimo), y la Corte aplica el art. 54 de forma restrictiva: los tribunales extendieron la responsabilidad por <b>fraude</b> (vaciamiento) más que por la mera insuficiencia de capital. El tema enfrenta a la protección del trabajador con la limitación de responsabilidad, y afecta distinto a acreedores sofisticados (que se protegen con contratos) y a acreedores débiles o extracontractuales.</p>
<div class="nota">El material cita normas de emergencia que suspendían la disolución por pérdida del capital «hasta el 10 de diciembre de 2005» como si fueran recientes. Esa referencia está vieja; no la uses para describir el régimen actual sin verificarlo.</div>`},
{id:"c4d",mod:4,t:"Prima, aportes irrevocables y reservas",gens:["prima","reservaLegal"],qs:["c414","c415","c416","c417","c418"],b:`
<div class="f">Prima de emisión = precio de suscripción − valor nominal</div>
<p>La paga el nuevo accionista para participar en los resultados acumulados presentes y futuros: pone en pie de igualdad a nuevos y viejos. Neta de gastos de emisión, integra una reserva especial (art. 202).</p>
<p><b>Aportes irrevocables</b>: dinero o bienes que se entregan a cuenta de una futura suscripción. Son irrevocables para el aportante, no para la sociedad: si la asamblea rechaza capitalizarlos, hay que devolverlos de inmediato. Quedan dudas abiertas: ¿qué pasa si el directorio no convoca? ¿se deben intereses? ¿puede suprimirse la preferencia de los demás? ¿puede el aportante revocar o votar?</p>
<p><b>Reservas</b>: ganancias retenidas por ley, estatuto o asamblea.</p>
<ul><li><b>Legal</b> (art. 70): 5% de la ganancia del ejercicio hasta llegar al 20% del capital; no es distribuible y, si se usó para absorber pérdidas, no se pagan dividendos hasta reponerla.</li>
<li><b>Estatutaria</b>: la impone el estatuto; es obligatoria y para desafectarla hay que reformarlo.</li>
<li><b>Facultativa</b>: la decide la asamblea; para desafectarla basta otra asamblea.</li>
<li><b>Revalúo técnico</b>: no viene de ganancias sino de corregir el valor de los bienes; aumenta el PN en forma nominal.</li></ul>
<p><b>Resultados no asignados</b>: ganancias o pérdidas acumuladas sin destino específico.</p>`},
/* ── Módulo 5 ── */
{id:"c5a",mod:5,t:"La acción: suscripción e integración",gens:["integracion"],qs:["c501","c502","c503","c504","c505"],b:`
<p>La acción es un título privado, emitido en serie, necesario para acreditar y ejercer los derechos que surgen de su texto, el estatuto y las condiciones de emisión. Es <b>indivisible</b> frente a la sociedad (puede tener copropietarios, pero vota uno) y todas tienen igual valor, en moneda argentina; dentro de cada clase, iguales derechos (art. 207).</p>
<p><b>Suscribir</b> es comprometerse a aportar; <b>integrar</b> es cumplir ese compromiso.</p>
<ul><li>Aportes en S.A.: solo obligaciones de dar, bienes determinados susceptibles de ejecución forzada (arts. 38–39). Los bienes en especie se valúan a valor de plaza o por pericia, con aprobación de la autoridad de contralor (art. 53).</li>
<li>Efectivo: al menos 25% al suscribir; el saldo, en el plazo del estatuto, que no puede superar dos años (arts. 166 y 187). En especie: 100%. En la S.A. unipersonal, todo integrado.</li>
<li>Mora: automática al vencer el plazo (art. 37); suspende los derechos de esas acciones (art. 192). El estatuto puede prever vender los derechos o su caducidad con intimación previa de hasta 30 días y pérdida de lo pagado (art. 193).</li>
<li>Mientras no estén integradas, solo se emiten <b>certificados provisionales</b> nominativos (art. 208).</li></ul>`},
{id:"c5b",mod:5,t:"Derechos, asambleas y receso",gens:["quorum","receso"],qs:["c506","c507","c508","c509","c510"],b:`
<p>Derechos <b>políticos</b>: votar, deliberar, informarse, separarse (receso) y oponerse. <b>Patrimoniales</b>: participar de las ganancias y del saldo de liquidación, responsabilidad limitada y preferencia en nuevas emisiones.</p>
<table><tr><th></th><th>1ª convocatoria</th><th>2ª convocatoria</th></tr>
<tr><td>Ordinaria (art. 243)</td><td>mayoría de las acciones con voto</td><td>cualquier número</td></tr>
<tr><td>Extraordinaria (art. 244)</td><td>60%</td><td>30%</td></tr></table>
<p>Las decisiones se toman por <b>mayoría absoluta de los votos presentes</b>, salvo que el estatuto pida más. Para los <b>supuestos especiales</b> del último párrafo del art. 244 (transformación, prórroga y reconducción —salvo en sociedades que cotizan—, disolución anticipada, traslado del domicilio al exterior, cambio fundamental del objeto, reintegración del capital) hace falta la <b>mayoría de las acciones con voto</b>, sin voto plural, en cualquier convocatoria.</p>
<p><b>Receso</b> (art. 245): los disconformes con esos cambios (salvo disolución anticipada y los accionistas de la incorporante en fusión o escisión) y con aumentos de capital de la extraordinaria que impliquen desembolso pueden irse. Lo ejercen los presentes que votaron en contra, dentro del quinto día, y los ausentes, dentro de los quince días del cierre de la asamblea. Se reembolsa al <b>valor del último balance</b>, y es nula toda cláusula que lo excluya o lo agrave.</p>`},
{id:"c5c",mod:5,t:"Preferencia, acrecer y emisión bajo la par",gens:["acrecer"],qs:["c511","c512","c513","c514"],b:`
<p><b>Preferencia</b> (art. 194): el accionista ordinario tiene derecho a suscribir las nuevas acciones de su clase en proporción a lo que tiene. <b>Acrecer</b>: si otros no suscriben, se reparte el sobrante en proporción a lo que cada uno suscribió en esa emisión. No pueden suprimirse ni condicionarse, salvo el art. 197.</p>
<p><b>Art. 197</b>: la extraordinaria, con la mayoría especial del art. 244 y en casos excepcionales en que el interés social lo exija, puede limitar o suspender la preferencia si se trata de acciones a integrarse con aportes en especie o que se dan en pago de obligaciones preexistentes (y el tema figura en el orden del día).</p>
<p><b>Bajo la par</b>: prohibido emitir por debajo del valor nominal (art. 202), para proteger la integridad del capital. <b>Sobre la par</b> sí se puede: la diferencia es la prima de emisión, que fija la asamblea extraordinaria y debe ser igual dentro de cada emisión.</p>`},
{id:"c5d",mod:5,t:"Reducción, acciones propias, rescate y amortización",gens:["reduccion"],qs:["c515","c516","c517","c518","c519"],b:`
<ul><li><b>Voluntaria</b> (art. 203): la resuelve la extraordinaria, con informe del síndico. Los acreedores pueden oponerse (art. 204, remite al art. 83: quince días desde la última publicación), salvo que se amorticen acciones integradas con ganancias o reservas libres.</li>
<li><b>Por pérdidas</b> (art. 205): la extraordinaria puede reducir para reequilibrar capital y patrimonio.</li>
<li><b>Obligatoria</b> (art. 206): cuando las pérdidas consumen las reservas y el 50% del capital.</li></ul>
<p><b>Acciones propias</b> (art. 220): solo para cancelarlas previo acuerdo de reducción; excepcionalmente, con ganancias realizadas y líquidas o reservas libres, si están integradas y para evitar un daño grave; o al adquirir un establecimiento o incorporar una sociedad. En los dos últimos casos, se venden dentro de un año (con preferencia para los accionistas) y mientras tanto sus derechos están suspendidos y <b>no computan para quórum ni mayoría</b> (art. 221).</p>
<table><tr><th>Rescate</th><th>Amortización</th></tr><tr><td>Un solo acto</td><td>Puede ser parcial</td></tr><tr><td>El accionista deja de serlo</td><td>Sigue vinculado con bonos de goce</td></tr><tr><td>A valor de mercado</td><td>A valor nominal</td></tr><tr><td>Sin derecho a la liquidación futura</td><td>Participa de la liquidación vía bonos de goce</td></tr></table>
<p>La amortización es un anticipo de la cuota de liquidación; tiene sentido en negocios que se agotan (yacimientos, concesiones que revierten al Estado). La autoriza el estatuto y requiere ganancias realizadas y líquidas, justo precio e igualdad. Los <b>bonos de goce</b> (art. 228) dan derecho a ganancias y al remanente de liquidación, después de reembolsar el VN de las acciones no amortizadas.</p>`},
{id:"c5e",mod:5,t:"Fusión y escisión",gens:[],qs:["c520","c521","c522"],b:`
<p><b>Fusión</b> (art. 82): dos o más sociedades se disuelven sin liquidarse para formar una nueva (fusión propiamente dicha) o una existente absorbe a otras (incorporación). La resultante adquiere todos los derechos y obligaciones al inscribirse el acuerdo definitivo.</p>
<p>Pasos (art. 83): compromiso previo, aprobación del compromiso y de los balances especiales por cada sociedad, publicación y período de <b>oposición de los acreedores</b> (quince días), acuerdo definitivo e inscripción.</p>
<p><b>Escisión</b> (art. 88): una sociedad, sin disolverse, destina parte de su patrimonio a fusionarse con otras o a crear nuevas; o se disuelve sin liquidarse para crear nuevas con todo su patrimonio. Los acreedores tienen derecho de oposición como en la fusión.</p>`},
/* ── Módulo 6 ── */
{id:"c6a",mod:6,t:"Dividendos: qué son y cuándo se pueden pagar",gens:["divMax"],qs:["c601","c602","c603","c604","c605"],b:`
<p>El dividendo es la realización concreta del derecho a las ganancias, y nace recién cuando la <b>asamblea</b> lo decide. Mientras tanto, las ganancias son de la sociedad: el accionista no tiene derecho a repartos periódicos. El directorio propone; la asamblea ordinaria resuelve.</p>
<p>Son nulas las cláusulas que dan todas las ganancias a algunos socios o los liberan de las pérdidas, o que les aseguran el capital o las ganancias (art. 13).</p>
<p>Requisitos:</p>
<ul><li>Cubrir antes las <b>pérdidas</b> de ejercicios anteriores (art. 71).</li>
<li>Que resulten de <b>ganancias realizadas y líquidas</b> de un <b>balance de ejercicio</b> regularmente confeccionado y aprobado (art. 224). Realizada = irrevocable, con los costos que la generaron apareados. Líquida = ya cobrada o de cobro cercano y seguro. Regular = conforme a normas contables y legales.</li>
<li>Haber constituido la reserva legal.</li></ul>
<p>Los <b>dividendos ficticios</b> surgen de inflar el resultado: amortizaciones insuficientes, bienes de cambio sobrevaluados, previsiones por incobrables en defecto, reserva legal no constituida, apartarse de las normas de valuación.</p>`},
{id:"c6b",mod:6,t:"Anticipados, formas de pago y mora",gens:["divAcc"],qs:["c606","c607","c608","c609","c610"],b:`
<p><b>Anticipados</b>: prohibidos los dividendos anticipados, provisionales o de balances especiales, salvo en las sociedades del <b>art. 299</b> (sometidas a fiscalización estatal permanente). Si se pagan igual, directores, consejo de vigilancia y síndicos responden ilimitada y solidariamente (art. 224). El fundamento es la intangibilidad del capital.</p>
<p><b>Etapas</b>: declaración (asamblea) y pago (directorio). Asientos: Resultados no asignados a Dividendos a pagar; luego Dividendos a pagar a Caja.</p>
<p><b>Formas de pago</b>: en efectivo (lo habitual), en especie (bienes de rápida realización, valuados con criterio contable y aprobados por la asamblea) o en <b>acciones</b>, respetando la proporción de cada accionista (art. 189). Si no es en efectivo, la memoria debe explicar por qué (art. 66). La capitalización se registra Resultados no asignados a Capital.</p>
<p><b>Época de pago</b>: la del estatuto; si no dice nada, la que fije la asamblea (que puede delegarla en el directorio); si tampoco, es exigible desde la declaración.</p>
<div class="nota">El material dice que la mora da derecho a intereses «por el art. 509 del Código Civil» y que la acción prescribe a los tres años desde la asamblea. Ambas referencias vienen de los códigos Civil y de Comercio derogados en 2015. Con el Código Civil y Comercial la mora automática está en el art. 886, y el plazo de prescripción aplicable al reclamo de dividendos es discutible (el genérico es de cinco años, art. 2560). Para el examen, respondé con lo de clase; confianza moderada en esta aclaración.</div>`},
{id:"c6c",mod:6,t:"Estados consolidados",gens:["consol"],qs:["c611","c612","c613","c614"],b:`
<p><b>Controlada</b> (art. 33): otra sociedad, directamente o a través de otra controlada, tiene los votos para formar la voluntad social, o ejerce influencia dominante. La controlante debe presentar estados <b>consolidados</b> como información complementaria (art. 62), y la memoria debe informar las relaciones con controlantes, controladas y vinculadas (art. 66).</p>
<p>Cómo se consolida: se suman rubro por rubro los estados de las dos sociedades, se elimina la inversión de la controlante contra el patrimonio de la controlada, y la parte del PN que no es de la controlante se expone como <b>participación de terceros</b>.</p>
<p>Ejemplo de clase: A tiene el 80% de B, cuyo PN es 1.000 (capital 500, reserva 50, RNA 450). Se elimina la inversión (800) y aparece participación de terceros por 200. El PN consolidado es el de A. Si A hubiera pagado más que el VPP, la diferencia sería <b>llave de negocio</b>.</p>
<p class="key">El consolidado no sirve para proyectar la capacidad de pago de la controlante: mezcla flujos de la holding con los de la operativa y esconde la <b>subordinación estructural</b> (la holding cobra dividendos después de los acreedores de la controlada). Mal leído, se presta a abusos contra acreedores y minoritarios. Los estados individuales siguen siendo necesarios.</p>`},
{id:"c6d",mod:6,t:"LBOs y alternativas al dividendo",gens:[],qs:["c615","c616","c617","c618","c619"],b:`
<p><b>LBO</b>: un fondo (limited y general partners, a menudo offshore) crea una holding que se endeuda para comprar el target; la deuda se paga con los flujos del target. Preguntas que deja la clase: ¿hace falta una regulación societaria específica? ¿por qué los tribunales concursales cuestionaron esos créditos? ¿son deducibles los intereses de la deuda de adquisición?</p>
<p>Formas de sacar caja de una controlada <b>sin pagar dividendos</b>:</p>
<ul><li><b>Honorarios de gerenciamiento</b>: se cargan como gasto, no requieren resultados no asignados y no se pagan a todos los accionistas. Su abuso le da a la controlante un acceso directo y prioritario a los flujos.</li>
<li><b>Préstamos intercompany</b>: la controlada presta a la controlante; el minoritario solo cobra su parte de los intereses y corre el riesgo de crédito. Se impugnan argumentando que financiar a terceros excede el objeto social.</li>
<li><b>Reducción de capital</b>: no requiere resultados no asignados (salvo la amortización con ganancias), pero está sujeta a la oposición de los acreedores y afecta el rating.</li></ul>
<p>Además de los límites legales, los bancos suelen poner <b>covenants</b> que restringen dividendos (ej. solo si se cumplen ciertos ratios, o después de repagar un porcentaje del préstamo). Y un minoritario sin mayoría propia solo se asegura una política de dividendos firmando un <b>acuerdo de accionistas</b>.</p>`}];

const CF_BANK=[
/* ── Módulo 1 ── */
{id:"c101",mod:1,t:"Estados básicos",q:"¿Cuál de estos NO es uno de los cuatro estados contables básicos?",o:["La memoria del directorio","El estado de evolución del patrimonio neto","El estado de flujo de efectivo","El estado de resultados"],k:0,e:"Los básicos son situación patrimonial, resultados, evolución del PN y flujo de efectivo. La memoria acompaña al balance pero no es un estado contable."},
{id:"c102",mod:1,t:"Orden de exposición",q:"Los rubros del activo se exponen en orden:",o:["Decreciente de liquidez","Creciente de liquidez","Decreciente de exigibilidad","Alfabético"],k:0,e:"Primero caja y bancos, último lo menos líquido. El pasivo va por exigibilidad decreciente y el PN por posibilidad de distribución creciente."},
{id:"c103",mod:1,t:"Orden de exposición",q:"Dentro del patrimonio neto, ¿qué rubro se expone último por ser el más fácil de distribuir?",o:["Resultados no asignados","Capital","Reserva legal","Prima de emisión"],k:0,e:"El PN va de lo menos distribuible (capital) a lo más distribuible (resultados no asignados)."},
{id:"c104",mod:1,t:"Rubros",q:"La previsión para deudores incobrables:",o:["Resta de las cuentas a cobrar: es regularizadora del activo","Es un pasivo corriente","Es una reserva del patrimonio neto","Es un gasto que no se registra hasta que el cliente no paga"],k:0,e:"Corrige el valor de un activo. Las previsiones para contingencias (juicios, despidos) sí son pasivo."},
{id:"c105",mod:1,t:"Devengado",q:"Una venta de diciembre que se cobra en febrero, con cierre de ejercicio el 31/12, se reconoce:",o:["En el ejercicio que cierra, por el criterio de lo devengado","En el ejercicio siguiente, cuando se cobra","Solo en el estado de flujo de efectivo","Por mitades en cada ejercicio"],k:0,e:"Los estados se preparan por lo devengado. El cobro de febrero aparece en el flujo de efectivo del ejercicio siguiente."},
{id:"c106",mod:1,t:"Estado de resultados",q:"Los resultados extraordinarios se separan de los ordinarios porque:",o:["Son atípicos y no se espera que se repitan, lo que importa para proyectar","Están exentos del impuesto a las ganancias","No forman parte del resultado final","Los exige el art. 299"],k:0,e:"Forman parte del resultado final, pero proyectar el negocio sobre ellos sería un error."},
{id:"c107",mod:1,t:"Estado de resultados",q:"¿Dónde aparece el resultado por la inversión en una sociedad controlada en el estado de resultados individual?",o:["En una línea propia, después de los gastos de financiación y antes de extraordinarios","Dentro de las ventas","Dentro del costo de ventas","No aparece: solo está en el balance"],k:0,e:"Es la participación de la controlante en el resultado de la controlada. Al calcular el EBITDA bottom-up se saca."},
{id:"c108",mod:1,t:"Refundición",q:"Después del asiento de refundición, las cuentas de resultado:",o:["Quedan con saldo cero y el neto pasa a resultados no asignados","Mantienen su saldo para el ejercicio siguiente","Se transfieren a reservas facultativas","Se transfieren a capital"],k:0,e:"Son cuentas temporarias: cada ejercicio arranca de cero."},
{id:"c109",mod:1,t:"EBITDA",q:"¿Qué afirmación sobre el EBITDA es correcta?",o:["No considera las variaciones del capital de trabajo","Es igual al flujo de caja operativo","Incluye el impuesto a las ganancias","Depende de la estructura de capital de la empresa"],k:0,e:"Pretende medir caja operativa, pero ignora capital de trabajo, capex e impuestos."},
{id:"c110",mod:1,t:"EBITDA",q:"Al calcular el EBITDA bottom-up, una ganancia extraordinaria incluida en el resultado final:",o:["Se resta","Se suma","Se deja como está","Se multiplica por (1 − t)"],k:0,e:"Estaba sumada en el resultado; para excluirla hay que restarla. Una pérdida extraordinaria se suma."},
{id:"c111",mod:1,t:"EBITDA",q:"En el EBITDA top-down, las amortizaciones se suman porque:",o:["Estaban incluidas dentro de costos y gastos y no son salida de caja","Son un ingreso","Las exige el art. 64","Son gastos financieros"],k:0,e:"Al resultado operativo se le suman las amortizaciones contenidas en costo, administración y comercialización."},
{id:"c112",mod:1,t:"EBITDA",q:"¿Cuál de estas NO es una pregunta relevante al definir el EBITDA en un contrato?",o:["Si incluye la variación de la reserva legal","Si incluye resultados extraordinarios","Si incluye intereses ganados","Si excluye todos los impuestos o solo ganancias"],k:0,e:"La reserva legal es una asignación de resultados dentro del PN: no pasa por el estado de resultados."},
/* ── Módulo 2 ── */
{id:"c201",mod:2,t:"Flujo de efectivo",q:"Si las cuentas a cobrar aumentan durante el ejercicio, en el método indirecto:",o:["Se resta: se cobró menos de lo vendido","Se suma: hay más créditos","No afecta el flujo","Se suma al flujo de inversiones"],k:0,e:"Un aumento de activos operativos consume caja."},
{id:"c202",mod:2,t:"Flujo de efectivo",q:"Si las cuentas a pagar a proveedores aumentan:",o:["Se suma al flujo operativo: se pagó menos de lo comprado","Se resta del flujo operativo","Va al flujo financiero","No afecta el flujo"],k:0,e:"Un aumento de pasivos operativos libera caja."},
{id:"c203",mod:2,t:"Flujo de efectivo",q:"¿En qué bloque del flujo va el pago de dividendos en efectivo?",o:["Financiero","Operativo","De inversiones","Impositivo"],k:0,e:"El flujo financiero incluye aportes, primas, dividendos, préstamos, cancelaciones e intereses."},
{id:"c204",mod:2,t:"Flujo de efectivo",q:"La diferencia esencial entre el método directo y el indirecto es que:",o:["El directo expone cobros y pagos; el indirecto parte del resultado y lo ajusta","El directo no incluye el capex","El indirecto solo sirve para empresas industriales","Llegan a distinta variación de caja"],k:0,e:"Los dos llegan a la misma variación de caja."},
{id:"c205",mod:2,t:"Capex",q:"Bienes de uso: inicial 1.000, final 1.200, amortización del año 150, sin bajas. ¿Capex?",o:["350","200","50","−350"],k:0,e:"Capex = EF − EI + amortización = 1.200 − 1.000 + 150 = 350."},
{id:"c206",mod:2,t:"Capex",q:"Se vende en $ 300 una máquina con valor residual de $ 200. En el flujo de inversiones se registra:",o:["Un ingreso de $ 300","Un ingreso de $ 100","Un egreso de $ 200","Un ingreso de $ 200"],k:0,e:"La caja es el precio cobrado. Los $ 100 de ganancia son resultado contable, no un flujo separado."},
{id:"c207",mod:2,t:"Flujo por etapas",q:"Operativo +10, capex 0, financiero −10. ¿Qué etapa describe?",o:["Proyecto maduro que se desendeuda","Proyecto en desarrollo financiado por terceros","Inversión autofinanciada","Empresa en distress"],k:0,e:"Genera caja con la operación, no invierte y devuelve financiamiento."},
{id:"c208",mod:2,t:"Notas",q:"En la nota de cuentas por cobrar, la previsión para créditos de cobro dudoso:",o:["Se resta de la suma de las distintas categorías de créditos","Se suma a los créditos morosos","Se expone en el pasivo","No aparece en la nota"],k:0,e:"Documentadas + no documentadas + morosas + en gestión judicial − previsión = saldo del rubro."},
{id:"c209",mod:2,t:"Anexos",q:"¿Cuál de estos es un anexo típico de los estados contables?",o:["Activos y pasivos en moneda extranjera","Acta de directorio","Registro de accionistas","Libro de IVA"],k:0,e:"Otros: CMV, bienes de uso e intangibles, gastos (art. 64), anticuación de créditos y deudas, inversiones."},
{id:"c210",mod:2,t:"Estructura del balance",q:"¿Quién emite la memoria que acompaña los estados contables?",o:["El directorio","El auditor externo","La comisión fiscalizadora","La autoridad de contralor"],k:0,e:"La memoria es el informe del directorio sobre el estado de la sociedad; la sindicatura y el auditor emiten sus propios informes."},
{id:"c211",mod:2,t:"Anexos",q:"El anexo de anticuación de créditos y deudas sirve para:",o:["Ver los plazos de vencimiento y la morosidad","Calcular el impuesto diferido","Determinar el capital social","Valuar bienes de uso"],k:0,e:"Muestra qué parte está vencida y qué vence en cada plazo: clave para analizar liquidez."},
{id:"c212",mod:2,t:"Auditoría",q:"La opinión adversa es el caso límite de:",o:["La opinión con salvedades determinadas","La opinión con salvedades indeterminadas","La abstención de opinión","La opinión sin salvedades"],k:0,e:"Cuando las discrepancias determinadas son tan graves que los estados no presentan razonablemente la situación."},
{id:"c213",mod:2,t:"Auditoría",q:"La abstención de opinión es el caso límite de:",o:["La opinión con salvedades indeterminadas","La opinión con salvedades determinadas","La opinión adversa","El informe especial"],k:0,e:"Cuando la falta de elementos de juicio o la incertidumbre impiden opinar."},
{id:"c214",mod:2,t:"Auditoría",q:"Una falta de uniformidad en la aplicación de normas contables genera:",o:["Una salvedad determinada","Una salvedad indeterminada","Una abstención","Ninguna observación"],k:0,e:"Discrepancias de valuación, de exposición y falta de uniformidad son salvedades determinadas."},
{id:"c215",mod:2,t:"Auditoría",q:"¿Qué sección del informe corto contiene la opinión del auditor?",o:["El dictamen","El alcance del trabajo","La identificación de los estados","El destinatario"],k:0,e:"El alcance dice qué se hizo; el dictamen, qué opina."},
/* ── Módulo 3 ── */
{id:"c301",mod:3,t:"Documentos",q:"La orden de compra:",o:["Expresa intención de compra pero no obligación, y no genera asiento","Genera la provisión de factura a recibir","Es el documento principal de la compraventa","Prueba la extinción de la deuda"],k:0,e:"El remito dispara la provisión; la factura documenta la operación; el recibo prueba el pago."},
{id:"c302",mod:3,t:"Documentos",q:"El remito:",o:["Acompaña la entrega y, con la conformidad del receptor, concreta el derecho a cobrar","Es emitido por el comprador para pedir mercadería","Lo otorga quien recibe un pago","Es una orden de pago contra un banco"],k:0,e:"Se emite por triplicado (comprador, vendedor, transporte o depósito) y sirve de base para la factura."},
{id:"c303",mod:3,t:"Documentos",q:"Un cliente recibe una nota de crédito de su proveedor por una devolución. Su deuda:",o:["Disminuye","Aumenta","No cambia","Se convierte en pagaré"],k:0,e:"La nota de crédito acredita la cuenta del cliente; la nota de débito la incrementa (por ejemplo, por intereses por mora)."},
{id:"c304",mod:3,t:"Documentos",q:"¿Quién otorga el recibo?",o:["Quien recibe el dinero","Quien paga","El banco","El transportista"],k:0,e:"Su firma prueba la extinción total o parcial de la deuda."},
{id:"c305",mod:3,t:"Documentos",q:"¿Cuál es un documento externo para la empresa?",o:["La factura de compra recibida de un proveedor","La factura de venta que emite","El recibo que entrega a un cliente","La orden de pago interna"],k:0,e:"Externos: emitidos fuera y recibidos por la empresa."},
{id:"c306",mod:3,t:"Documentos",q:"El pagaré es:",o:["Una promesa del emisor de pagar una suma a un beneficiario en una fecha","Una orden de pago contra un banco","Un comprobante de entrega","Un resumen mensual de movimientos"],k:0,e:"El cheque es la orden de pago contra un banco (común o diferido)."},
{id:"c307",mod:3,t:"Libros",q:"¿Cuáles son los libros contables obligatorios básicos?",o:["Diario e Inventario y Balances","Mayor y Caja","Actas de directorio y de asamblea","Registro de accionistas e IVA"],k:0,e:"Los demás son obligatorios para la S.A. o según la actividad, pero no son los libros contables básicos."},
{id:"c308",mod:3,t:"Libros",q:"¿Qué consecuencia tiene no llevar los libros contables en forma?",o:["No poder usarlos como prueba en juicio y dificultades para concursarse","La nulidad de la sociedad","La pérdida automática de la personería","Ninguna"],k:0,e:"También hay sanciones económicas y penales."},
{id:"c309",mod:3,t:"Partida doble",q:"Un gasto se registra:",o:["En el debe, porque disminuye el patrimonio neto","En el haber, porque es una salida","En el debe del pasivo","Solo en el libro mayor"],k:0,e:"Gastos al debe, ingresos al haber; el activo aumenta por el debe."},
{id:"c310",mod:3,t:"Libro mayor",q:"El libro mayor:",o:["Agrupa los movimientos por cuenta y permite obtener su saldo","Registra los asientos en orden cronológico","Contiene los balances aprobados","Registra las asambleas"],k:0,e:"El orden cronológico es el del diario."},
{id:"c311",mod:3,t:"Variaciones patrimoniales",q:"Pagar una deuda comercial con dinero de la caja es una operación:",o:["Permutativa","Modificativa","Mixta","Que no se registra"],k:0,e:"Baja un activo y baja un pasivo por el mismo importe: el PN no cambia."},
{id:"c312",mod:3,t:"Variaciones patrimoniales",q:"Según la clase, un dividendo en acciones:",o:["No es modificativo: cambia la composición del PN pero no su total","Es modificativo porque reduce el PN","Es mixto","Reduce el activo"],k:0,e:"La definición de modificativas excluye expresamente los dividendos en acciones: es una permutación dentro del PN."},
{id:"c313",mod:3,t:"Variaciones patrimoniales",q:"Vender mercadería que costó 70 a 100 al contado es una operación:",o:["Mixta","Permutativa","Modificativa pura","Que no afecta el patrimonio"],k:0,e:"Sale un activo de 70, entra uno de 100 y la diferencia (30) es resultado."},
{id:"c314",mod:3,t:"Refundición",q:"¿Por qué es necesario el asiento de refundición?",o:["Porque las cuentas de resultado son temporarias y deben empezar cada ejercicio en cero","Porque lo exige el auditor para firmar","Para constituir la reserva legal","Para distribuir dividendos"],k:0,e:"El estado de resultados se arma con los saldos del período; el neto se traslada al PN."},
{id:"c315",mod:3,t:"Plan de cuentas",q:"El plan de cuentas:",o:["Es una lista codificada de cuentas que cada empresa adapta a su actividad y que sirve también para la gestión","Es único y lo fija la autoridad de contralor","Describe cuándo se debita y acredita cada cuenta","Es un libro obligatorio"],k:0,e:"La descripción de débitos y créditos está en el manual de cuentas."},
{id:"c316",mod:3,t:"Manual de cuentas",q:"Según el manual de cuentas de clase, el valor llave se debita:",o:["Al comprar acciones de otra sociedad por más que su valor patrimonial proporcional","Al vender las acciones","Al amortizar bienes de uso","Al constituir la reserva legal"],k:0,e:"Se acredita al vender el paquete, en proporción a lo vendido."},
{id:"c317",mod:3,t:"Papeles de trabajo",q:"¿Cuál NO es un objetivo de los papeles de trabajo?",o:["Reemplazar al libro Diario","Dejar evidencia del trabajo y sus conclusiones","Facilitar la supervisión","Servir de base para revisiones futuras e informes impositivos"],k:0,e:"Son soporte del análisis y la conciliación de cuentas, no registros legales."},
/* ── Módulo 4 ── */
{id:"c401",mod:4,t:"Prelación",q:"¿Cuál es el instrumento más senior en la estructura de capital?",o:["Deuda con garantía real","Deuda quirografaria","Acciones preferidas","Deuda subordinada"],k:0,e:"El privilegio recae sobre un bien determinado; por menor riesgo paga menos tasa."},
{id:"c402",mod:4,t:"Deuda subordinada",q:"¿Por qué un accionista podría financiar a su sociedad con deuda subordinada en vez de capital?",o:["Los intereses son deducibles del impuesto y es más fácil de devolver que el capital","Porque cobra antes que la deuda garantizada","Porque no paga intereses","Porque da más votos"],k:0,e:"También para sortear controles de cambio. Su prelación: después de los demás pasivos, antes del capital."},
{id:"c403",mod:4,t:"Deuda subordinada",q:"La deuda subordinada típicamente paga:",o:["Una tasa más alta que los pasivos a los que está subordinada","Una tasa más baja que la deuda garantizada","Dividendos en vez de intereses","Cero interés"],k:0,e:"Mayor riesgo, mayor tasa. La subordinación es la contracara del privilegio."},
{id:"c404",mod:4,t:"Equity kickers",q:"Una deuda con equity kicker (por ejemplo, con warrants):",o:["Paga una tasa menor a cambio de participar del upside","Es siempre la más senior","No puede convertirse","Es capital y no deuda"],k:0,e:"El valor del kicker compensa la menor tasa. Su prelación depende de si está garantizada."},
{id:"c405",mod:4,t:"Acciones",q:"¿Cuántos votos puede tener como máximo una acción de voto plural?",o:["5","2","10","Ilimitados"],k:0,e:"Las acciones privilegiadas confieren hasta cinco votos."},
{id:"c406",mod:4,t:"Acciones preferidas",q:"Un dividendo preferido acumulativo:",o:["Si no se paga en un ejercicio, se arrastra a los siguientes","Se suma al capital","Se paga aunque no haya ganancias","Solo se paga en liquidación"],k:0,e:"El no acumulativo se pierde si no se paga en el ejercicio."},
{id:"c407",mod:4,t:"Acciones ordinarias",q:"¿Por qué el reembolso del capital ordinario exige el consentimiento de los acreedores?",o:["Porque el capital es la garantía común de los acreedores","Porque lo exige el art. 299","Porque las acciones no tienen voto","Porque así lo decide el directorio"],k:0,e:"Devolver capital reduce la prenda común: de ahí la oposición de acreedores en las reducciones."},
{id:"c408",mod:4,t:"Capital",q:"Desde el punto de vista jurídico, el capital social es:",o:["La cifra que marca la responsabilidad de los accionistas y no cambia sin decisión de asamblea o ley","El valor de mercado de la empresa","La caja disponible","El patrimonio neto total"],k:0,e:"Desde lo económico, es el fondo para producir beneficios."},
{id:"c409",mod:4,t:"Infracapitalización",q:"¿Qué caracteriza a la infracapitalización nominal?",o:["Capital insuficiente cuyo déficit se cubre con préstamos de los socios","Los socios no aportan ni prestan lo necesario","Capital superior al necesario","Capital integrado en especie"],k:0,e:"En la material, los socios no aportan ni prestan y descargan el riesgo en los acreedores."},
{id:"c410",mod:4,t:"Infracapitalización",q:"Un remedio concursal frente a la infracapitalización nominal es:",o:["Tratar los préstamos de los socios como subordinados o como capital","Extender la quiebra a todos los acreedores","Prohibir el pago de intereses a bancos","Convertir la sociedad en SRL"],k:0,e:"En lo fiscal, se limita la deducibilidad de esos intereses."},
{id:"c411",mod:4,t:"Infracapitalización",q:"¿Qué norma permite imputar a los socios la actuación de la sociedad usada para frustrar derechos de terceros?",o:["El art. 54, tercer párrafo, LGS (inoponibilidad de la personalidad jurídica)","El art. 206 LGS","El art. 299 LGS","El art. 194 LGS"],k:0,e:"Es la versión argentina del «disregard». También están la disolución (art. 94 inc. 4) y la extensión de la quiebra (art. 161 LCQ)."},
{id:"c412",mod:4,t:"Infracapitalización",q:"Según la jurisprudencia que cita la clase, ¿qué suele hacer falta para extender la responsabilidad a los socios?",o:["Fraude o vaciamiento, no la mera insuficiencia de capital","Que el capital sea menor al mínimo legal","Que la sociedad tenga deudas laborales","Que el capital esté integrado en especie"],k:0,e:"La Corte interpreta el art. 54 en forma restrictiva."},
{id:"c413",mod:4,t:"Infracapitalización",q:"¿Qué acreedores están más expuestos a la infracapitalización?",o:["Los pequeños y los extracontractuales, que no pueden protegerse con contratos","Los bancos","Los bonistas con covenants","Los acreedores hipotecarios"],k:0,e:"Los acreedores sofisticados se autotutelan con garantías y covenants."},
{id:"c414",mod:4,t:"Prima de emisión",q:"La prima de emisión pone en pie de igualdad a los nuevos accionistas porque:",o:["Pagan por participar en los resultados acumulados que generaron los accionistas previos","Reciben más votos","No pagan valor nominal","Cobran dividendo preferido"],k:0,e:"Sin prima, los nuevos se llevarían parte de las reservas y resultados acumulados gratis."},
{id:"c415",mod:4,t:"Aportes irrevocables",q:"La irrevocabilidad de un aporte irrevocable es:",o:["Respecto del aportante, no de la sociedad que lo recibe","Respecto de la sociedad","De ambas partes","De ninguna"],k:0,e:"Si la asamblea rechaza capitalizarlo, la sociedad debe devolverlo de inmediato."},
{id:"c416",mod:4,t:"Reservas",q:"La reserva legal se constituye con:",o:["5% de las ganancias del ejercicio hasta alcanzar el 20% del capital","20% de las ganancias hasta el 5% del capital","10% de las ganancias sin tope","Lo que decida la asamblea"],k:0,e:"Art. 70 LGS. No es distribuible."},
{id:"c417",mod:4,t:"Reservas",q:"Para desafectar una reserva estatutaria se necesita:",o:["Reformar el estatuto","Una asamblea ordinaria","Una decisión del directorio","Nada: es libre"],k:0,e:"La facultativa se desafecta con otra asamblea."},
{id:"c418",mod:4,t:"Reservas",q:"La reserva por revalúo técnico se diferencia de las demás porque:",o:["No surge de ganancias sino de corregir el valor de los bienes","Es obligatoria por ley","Se distribuye en efectivo","Se calcula sobre el capital"],k:0,e:"Aumenta el PN en forma nominal, sin que haya ganancias del negocio."},
/* ── Módulo 5 ── */
{id:"c501",mod:5,t:"Integración",q:"Al constituir una S.A. (no unipersonal), el aporte en efectivo debe integrarse al menos en:",o:["25%","50%","100%","10%"],k:0,e:"Art. 187. Los aportes en especie se integran 100%, y en la S.A. unipersonal todo debe estar integrado."},
{id:"c502",mod:5,t:"Integración",q:"¿Cuál es el plazo máximo para integrar el saldo suscripto?",o:["Dos años","Un año","Cinco años","No hay plazo"],k:0,e:"Art. 166."},
{id:"c503",mod:5,t:"Integración",q:"La mora en la integración:",o:["Se produce por el vencimiento del plazo y suspende los derechos de esas acciones","Requiere intimación judicial","No tiene efectos sobre los derechos","Extingue automáticamente las acciones"],k:0,e:"Arts. 37 y 192. La caducidad requiere previsión estatutaria e intimación previa (art. 193)."},
{id:"c504",mod:5,t:"Aportes",q:"En una S.A., los aportes pueden consistir en:",o:["Solo obligaciones de dar, bienes determinados susceptibles de ejecución forzada","Obligaciones de hacer, como trabajo","Cualquier cosa que acuerden los socios","Solo dinero"],k:0,e:"Arts. 38 y 39."},
{id:"c505",mod:5,t:"Acción",q:"La indivisibilidad de la acción significa que:",o:["Frente a la sociedad no puede fraccionarse entre titulares ni en alícuotas menores al VN","No puede tener copropietarios","No puede venderse","No puede tener prima"],k:0,e:"Puede haber copropiedad (relación entre terceros), pero frente a la sociedad la acción es una unidad: así se calculan quórums y mayorías."},
{id:"c506",mod:5,t:"Asambleas",q:"¿Qué quórum necesita una asamblea extraordinaria en segunda convocatoria (sin previsión del estatuto)?",o:["30%","60%","Cualquier número","Mayoría absoluta"],k:0,e:"Art. 244: 60% en primera, 30% en segunda."},
{id:"c507",mod:5,t:"Asambleas",q:"Una asamblea ordinaria en segunda convocatoria se constituye con:",o:["Cualquier número de acciones presentes","El 30% de las acciones","La mayoría de las acciones con voto","El 60%"],k:0,e:"Art. 243."},
{id:"c508",mod:5,t:"Asambleas",q:"Para un cambio fundamental del objeto se requiere:",o:["El voto de la mayoría de las acciones con voto, sin aplicar el voto plural","La mayoría de los votos presentes","Unanimidad","Dos tercios de los presentes"],k:0,e:"Supuestos especiales del último párrafo del art. 244, en primera o segunda convocatoria."},
{id:"c509",mod:5,t:"Receso",q:"Las acciones de quien ejerce el receso se reembolsan:",o:["Al valor del último balance","Al valor de cotización","Al valor nominal","Al valor que fije el directorio"],k:0,e:"Art. 245. Es nula toda cláusula que excluya el receso o agrave su ejercicio."},
{id:"c510",mod:5,t:"Receso",q:"¿En qué caso NO procede el receso?",o:["Disolución anticipada","Transformación","Cambio fundamental del objeto","Traslado del domicilio al exterior"],k:0,e:"Tampoco procede para los accionistas de la sociedad incorporante en la fusión y en la escisión."},
{id:"c511",mod:5,t:"Preferencia",q:"El derecho de acrecer se ejerce en proporción a:",o:["Las acciones que cada uno suscribió en esa emisión","Las acciones que cada uno ya tenía","Partes iguales entre los que acrecen","El orden de llegada"],k:0,e:"Art. 194: la preferencia es por tenencia; el acrecer, por lo suscripto en cada oportunidad."},
{id:"c512",mod:5,t:"Preferencia",q:"La asamblea puede limitar o suspender el derecho de preferencia:",o:["En casos excepcionales, para acciones a integrar con aportes en especie o en pago de obligaciones preexistentes","Siempre que lo decida el directorio","En cualquier aumento de capital","Nunca"],k:0,e:"Art. 197, con la mayoría especial del art. 244 y si el tema figura en el orden del día."},
{id:"c513",mod:5,t:"Emisión",q:"Emitir acciones bajo la par está:",o:["Prohibido, para proteger la integridad del capital","Permitido con asamblea extraordinaria","Permitido si cotizan","Permitido si hay pérdidas"],k:0,e:"Art. 202 (con la excepción de la ley 19.060)."},
{id:"c514",mod:5,t:"Prima de emisión",q:"¿Quién fija la prima de emisión?",o:["La asamblea extraordinaria, igual para toda la emisión","El directorio, libremente","El suscriptor","La autoridad de contralor"],k:0,e:"Art. 202. Neta de gastos, integra una reserva especial."},
{id:"c515",mod:5,t:"Reducción",q:"La reducción de capital es obligatoria cuando las pérdidas:",o:["Consumen las reservas y el 50% del capital","Superan el 20% del capital","Superan las ganancias del ejercicio","Consumen la reserva legal"],k:0,e:"Art. 206."},
{id:"c516",mod:5,t:"Reducción",q:"Los acreedores pueden oponerse a una reducción voluntaria, salvo cuando:",o:["Se amortizan acciones integradas con ganancias o reservas libres","El capital es mayor que el pasivo","La sociedad cotiza","Lo aprueba el síndico"],k:0,e:"Art. 204, que remite al régimen de oposición de la fusión (art. 83)."},
{id:"c517",mod:5,t:"Acciones propias",q:"Las acciones propias que una sociedad mantiene en cartera:",o:["Tienen los derechos suspendidos y no computan para quórum ni mayorías","Votan a favor del directorio","Cobran dividendos","Deben cancelarse en 30 días"],k:0,e:"Art. 221: deben venderse dentro de un año, con preferencia para los accionistas."},
{id:"c518",mod:5,t:"Rescate y amortización",q:"A diferencia del rescate, en la amortización de acciones:",o:["El accionista sigue vinculado a través de bonos de goce","El accionista deja de ser socio","Se paga a valor de mercado","No se puede hacer en partes"],k:0,e:"Rescate: un acto, a valor de mercado, el accionista se va. Amortización: puede ser parcial, a valor nominal, con bonos de goce."},
{id:"c519",mod:5,t:"Amortización",q:"La amortización de acciones tiene sentido típicamente en:",o:["Negocios que se agotan, como yacimientos o concesiones que revierten al Estado","Empresas en crecimiento","Sociedades con pérdidas","Bancos"],k:0,e:"Es un anticipo de la cuota de liquidación."},
{id:"c520",mod:5,t:"Fusión",q:"En una fusión por incorporación:",o:["Una sociedad existente absorbe a otras, que se disuelven sin liquidarse","Todas se liquidan y crean una nueva","Una sociedad destina parte de su patrimonio a otra sin disolverse","Las sociedades conservan su personalidad"],k:0,e:"Art. 82. Destinar parte del patrimonio sin disolverse es escisión."},
{id:"c521",mod:5,t:"Fusión",q:"¿Cuándo adquiere la sociedad resultante los derechos y obligaciones de las disueltas?",o:["Al inscribirse el acuerdo definitivo de fusión","Al firmar el compromiso previo","Al aprobarse los balances especiales","Al publicar el aviso"],k:0,e:"Art. 82."},
{id:"c522",mod:5,t:"Fusión",q:"¿De cuánto tiempo disponen los acreedores para oponerse a una fusión desde la última publicación?",o:["15 días","5 días","30 días","1 año"],k:0,e:"Art. 83. El mismo régimen se aplica a la escisión y a las reducciones voluntarias."},
/* ── Módulo 6 ── */
{id:"c601",mod:6,t:"Dividendos",q:"Antes de que la asamblea decida distribuirlas, las ganancias del ejercicio:",o:["Pertenecen a la sociedad, no a los accionistas","Pertenecen a los accionistas en proporción a su tenencia","Pertenecen al directorio","Deben distribuirse obligatoriamente"],k:0,e:"El derecho a las ganancias no es un derecho a repartos periódicos."},
{id:"c602",mod:6,t:"Dividendos",q:"¿Qué condición exige el art. 224 para que un dividendo sea lícito?",o:["Que surja de ganancias realizadas y líquidas de un balance de ejercicio regular y aprobado","Que haya caja suficiente","Que lo apruebe el auditor","Que la sociedad cotice"],k:0,e:"Además, deben cubrirse antes las pérdidas anteriores (art. 71) y constituirse la reserva legal."},
{id:"c603",mod:6,t:"Dividendos",q:"«Ganancia líquida» significa:",o:["Cobrada o de cobro cercano y suficientemente seguro","Depositada en el banco","Después de impuestos","En moneda extranjera"],k:0,e:"Realizada se refiere a que sea irrevocable."},
{id:"c604",mod:6,t:"Dividendos",q:"Es nula una cláusula que:",o:["Asegure a un socio sus ganancias o su capital","Fije un dividendo preferido","Prevea reservas estatutarias","Establezca la época de pago"],k:0,e:"Art. 13: también son nulas las que excluyan a un socio de las ganancias o lo liberen de las pérdidas."},
{id:"c605",mod:6,t:"Dividendos ficticios",q:"¿Cuál es un mecanismo que genera dividendos ficticios?",o:["Amortizar de menos los bienes de uso","Constituir la reserva legal","Previsionar correctamente los incobrables","Valuar los inventarios al costo"],k:0,e:"Otros: sobrevaluar bienes de cambio, previsiones en defecto, apartarse de las normas de valuación."},
{id:"c606",mod:6,t:"Anticipados",q:"¿Quiénes pueden distribuir dividendos anticipados?",o:["Solo las sociedades del art. 299","Cualquier S.A. con caja","Las SRL","Ninguna sociedad"],k:0,e:"Si otra sociedad lo hace, directores y síndicos responden ilimitada y solidariamente."},
{id:"c607",mod:6,t:"Pago",q:"¿Quién declara y quién paga el dividendo?",o:["Declara la asamblea, paga el directorio","Declara el directorio, paga la asamblea","Ambas cosas el directorio","Ambas cosas la asamblea"],k:0,e:"La declaración convierte el derecho en expectativa en un crédito líquido y exigible."},
{id:"c608",mod:6,t:"Pago",q:"El asiento de declaración de un dividendo en efectivo es:",o:["Resultados no asignados a Dividendos a pagar","Dividendos a pagar a Caja","Caja a Resultados no asignados","Capital a Dividendos a pagar"],k:0,e:"Al pagarlo: Dividendos a pagar a Caja."},
{id:"c609",mod:6,t:"Formas de pago",q:"Al pagar un dividendo en acciones debe respetarse:",o:["La proporción de cada accionista","El orden de antigüedad","Un mínimo en efectivo","El valor de mercado"],k:0,e:"Art. 189. Si el dividendo no se paga en efectivo, la memoria debe explicar por qué (art. 66)."},
{id:"c610",mod:6,t:"Época de pago",q:"Si el estatuto y la asamblea no fijan la época de pago, el dividendo:",o:["Es exigible desde la declaración","Se paga al cierre del ejercicio siguiente","Lo fija el auditor","No es exigible"],k:0,e:"La asamblea también puede delegar la fecha en el directorio."},
{id:"c611",mod:6,t:"Consolidación",q:"Según el art. 33, una sociedad es controlada cuando otra:",o:["Tiene los votos para formar la voluntad social o ejerce influencia dominante","Tiene más del 5% de sus acciones","Es su principal cliente","Tiene un director en común"],k:0,e:"Directamente o a través de otra controlada."},
{id:"c612",mod:6,t:"Consolidación",q:"A tiene el 80% de B, cuyo PN es 1.000. En el consolidado, la participación de terceros es:",o:["200","800","1.000","0"],k:0,e:"20% × 1.000. La inversión de A (800) se elimina contra el PN de B."},
{id:"c613",mod:6,t:"Consolidación",q:"El PN consolidado de un grupo, con participación de terceros expuesta por separado, es igual a:",o:["El PN de la controlante","La suma de los PN","El PN de la controlada","El PN de la controlada más la llave"],k:0,e:"Al eliminar la inversión contra el PN de la controlada, queda el PN de la controlante."},
{id:"c614",mod:6,t:"Consolidación",q:"¿Por qué el modelo consolidado no es adecuado para medir la capacidad de pago de una holding?",o:["Porque no separa los flujos de la controlante de los de la operativa y esconde la subordinación estructural","Porque no incluye la deuda","Porque no lo exige la ley","Porque excluye a la controlada"],k:0,e:"Los acreedores de la holding cobran de los dividendos de la operativa, después de los acreedores de esta."},
{id:"c615",mod:6,t:"Alternativas al dividendo",q:"Una diferencia entre los honorarios de gerenciamiento y los dividendos es que los honorarios:",o:["No requieren resultados no asignados y no se pagan a todos los accionistas","Requieren aprobación de la asamblea ordinaria","Son distribución de utilidades","Se pagan después de los acreedores"],k:0,e:"Son gasto. Su abuso le da a la controlante acceso directo a los flujos, por delante del minoritario."},
{id:"c616",mod:6,t:"Alternativas al dividendo",q:"La forma más común de impugnar un préstamo intercompany de la controlada a la controlante es argumentar que:",o:["Financiar a terceros excede el objeto social de la controlada","La tasa es muy alta","No fue auditado","Viola el art. 299"],k:0,e:"El minoritario solo recibe su parte de los intereses y corre el riesgo de crédito de la controlante."},
{id:"c617",mod:6,t:"Alternativas al dividendo",q:"Una reducción de capital como forma de devolver fondos:",o:["Está sujeta a la oposición de los acreedores","Requiere resultados no asignados","No requiere asamblea","No afecta el rating"],k:0,e:"Salvo amortización con ganancias libres, no requiere RNA, pero sí pasar por la oposición del art. 83."},
{id:"c618",mod:6,t:"Restricciones",q:"Un minoritario que quiere asegurarse una política de dividendos debería:",o:["Firmar un acuerdo de accionistas con el grupo de control","Votar en contra en cada asamblea","Pedir la intervención judicial","Ejercer el receso"],k:0,e:"Sin acuerdo, queda a merced del controlante dentro de los límites de la ley y la buena fe."},
{id:"c619",mod:6,t:"LBO",q:"En el esquema de LBO de clase, ¿quién toma la deuda de adquisición?",o:["Una holding creada para la compra, que se repaga con los flujos del target","El target antes de la compra","Los limited partners personalmente","El vendedor"],k:0,e:"Por eso los tribunales concursales cuestionaron esos créditos: la deuda de la compra termina pesando sobre la sociedad adquirida."}];
if(typeof module!=="undefined")module.exports={CF_MODS,CF_LESSONS,CF_BANK};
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
/* CF · app: lecciones, práctica adaptativa con repaso espaciado, simulacro y progreso.
   Guarda registros inmutables en la colección "game": {cid, kind, ..., xp, at}. */
const CF=(()=>{
const {G,PB,nf,pc,sh}=CF_G;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const MOD=Object.fromEntries(CF_MODS.map(m=>[m.n,m])),BANK=Object.fromEntries(CF_BANK.map(b=>[b.id,b])),LES=Object.fromEntries(CF_LESSONS.map(l=>[l.id,l]));
const LS={get(k,d){try{const v=localStorage.getItem("cf-ui:"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("cf-ui:"+k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem("cf-ui:"+k)}catch(e){}}};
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
const ITEMS=[...CF_BANK.map(b=>({qk:"b:"+b.id,mod:b.mod,t:b.t})),...CF_G.list().map(g=>({qk:"g:"+g.id,mod:g.mod,t:g.topic}))];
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
const modLevels=(st,now)=>Object.fromEntries(CF_MODS.map(m=>[m.n,mastery(modItems(m.n),st,now).lv]));
const dueCount=(st,now,mod)=>ITEMS.filter(q=>(!mod||q.mod===mod)&&st[q.qk]&&now>=st[q.qk].due).length;
const lvBadge=lv=>`<span class="lv lv${lv}" title="Nivel de dominio"><span class="dots" aria-hidden="true">${[1,2,3,4].map(i=>`<i class="${i<=lv?"on":""}"></i>`).join("")}</span>${LVL[lv]}</span>`;

/* ───────── ítems ───────── */
const LETTERREF=/(^|\s)[A-D](\s|,|$)|anteriores/;
function fromBank(b,shuffle=true){let idx=b.o.map((_,i)=>i);if(shuffle&&!b.o.some(o=>LETTERREF.test(o)))idx=sh(idx);
  return{qk:"b:"+b.id,src:"bank",id:b.id,mod:b.mod,topic:b.t,q:esc(b.q),opts:idx.map(i=>b.o[i]),key:idx.indexOf(b.k),cat:b.cat!=null?b.o[b.cat]:null,exp:b.e,nota:b.nota||"",ex:b.ex||0}}
const HARDP=.3;
function fromGen(id,i,o){if(o===undefined)o={lv:CF_G.hasHard(id)&&Math.random()<HARDP?2:1};const arr=CF_G.make(id,o),k=i!=null?i:Math.floor(Math.random()*arr.length),x=arr[k];
  return Object.assign({qk:"g:"+id,src:"gen",id,calc:true,ex:0},x)}
function genGroup(id,o){return CF_G.make(id,o).map(x=>Object.assign({qk:"g:"+id,src:"gen",id,calc:true,ex:0},x))}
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
  const rd=readSet(),acc=accBy(r=>r.les||null),next=CF_LESSONS.find(l=>!rd.has(l.id)),st=srsState(),now=Date.now(),nd=dueCount(st,now);
  v.innerHTML=`<div class="card"><h2>Cómo usar la app</h2><p class="sm mu">Seguí las lecciones en orden: cada una termina con preguntas y cálculos con números nuevos en cada intento. Lo que respondés vuelve en «Repaso de hoy» cada vez más espaciado: al día siguiente, a los 3 días, a la semana… Si lo errás, vuelve enseguida. «Simulacro» arma un examen de 30 preguntas + 2 ejercicios de desarrollo.</p>
   ${nd?`<button class="btn pri" id="go-rev">Repaso de hoy: ${nd} ${nd===1?"pregunta":"preguntas"}</button> `:""}${next?`<button class="btn${nd?"":" pri"}" data-l="${next.id}">Seguí por acá: ${esc(next.t)}</button>`:`<p><b>Leíste todas las lecciones.</b> Ahora: repaso diario y simulacros.</p>`}</div>`+
   CF_MODS.map(m=>{const ls=CF_LESSONS.filter(l=>l.mod===m.n),dn=ls.filter(l=>rd.has(l.id)).length,ms=mastery(modItems(m.n),st,now);
    return`<div class="card"><div class="row" style="justify-content:space-between"><h2>Módulo ${m.n} · ${esc(m.t)}</h2><span class="xs mu">${dn}/${ls.length} leídas</span></div>
     <div class="row" style="margin:2px 0 6px">${lvBadge(ms.lv)}<span class="meter" style="flex:1;max-width:160px;margin:0"><i style="width:${Math.round(ms.ret*100)}%"></i></span>${ms.due?`<span class="xs mu">${ms.due} para repasar</span>`:""}</div>
     <p class="sm mu" style="margin:0 0 4px">${esc(m.c)}</p>
     ${ls.map(l=>{const a=acc[l.id];return`<button class="les" data-l="${l.id}"><span>${esc(l.t)}</span><span class="st${rd.has(l.id)?" done":""}">${rd.has(l.id)?"✓ leída":"sin leer"}${a?` · ${a.c}/${a.n}`:""}</span></button>`}).join("")}</div>`}).join("");
  v.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{lview=b.dataset.l;renderLesson(lview);window.scrollTo(0,0)});
  if($("go-rev"))$("go-rev").onclick=()=>{setPk("rev");$("f-mod").value="0";LS.set("pm","0");setTab("play");window.scrollTo(0,0)}}
function lessonItems(l){return sh([...l.qs.map(id=>fromBank(BANK[id])),...sh(l.gens).slice(0,3).map(g=>fromGen(g))])}
function renderLesson(id){const l=LES[id],v=$("v-learn"),m=MOD[l.mod],ix=CF_LESSONS.indexOf(l),nx=CF_LESSONS[ix+1];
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
  const bank=CF_BANK.filter(b=>okMod(b.mod)),gens=CF_G.list().filter(g=>okMod(g.mod));
  if(pk==="teo")bank.forEach(b=>out.push({k:"b:"+b.id,t:b.t,mk:()=>fromBank(b)}));
  else if(pk==="hard")gens.filter(g=>CF_G.hasHard(g.id)).forEach(g=>out.push({k:"g:"+g.id,t:g.topic,mk:()=>fromGen(g.id,null,{lv:2})}));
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
function initPractice(){const s=$("f-mod");s.innerHTML=`<option value="0">Todos los módulos</option>`+CF_MODS.map(m=>`<option value="${m.n}">${m.n}. ${esc(m.t)}</option>`).join("");
  s.value=LS.get("pm","0");s.onchange=()=>{LS.set("pm",s.value);showPractice()};
  $("f-num").checked=LS.get("pn",false);$("f-num").onchange=()=>{LS.set("pn",$("f-num").checked);showPractice()};
  document.querySelectorAll("#v-play .chip[data-k]").forEach(b=>{b.setAttribute("aria-pressed",String(b.dataset.k===pk));b.onclick=()=>{setPk(b.dataset.k);showPractice()}})}
function setPk(k){pk=k;LS.set("pk",pk);recent=[];document.querySelectorAll("#v-play .chip[data-k]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.k===k)))}

/* ───────── Simulacro ───────── */
let EX=LS.get("exam",null),exTimer=0;
/* Formato supuesto: la cátedra no publicó un modelo del final (virtual, 60% de la nota). Parte A: 20 de teoría repartidas por módulo + 10 cálculos; Parte B: 2 de los 3 ejercicios integradores. */
function buildExam(mode){const hv=mode==="hard",per={1:3,2:3,3:3,4:3,5:4,6:4},teo=[];
  CF_MODS.forEach(m=>teo.push(...sh(CF_BANK.filter(b=>b.mod===m.n)).slice(0,per[m.n]).map(b=>fromBank(b))));
  const calc=sh(CF_G.list()).slice(0,NA-teo.length).map(g=>fromGen(g.id,null,{lv:hv&&CF_G.hasHard(g.id)?2:1}));
  const A=sh([...teo,...calc]).map((it,n)=>Object.assign(it,{n:n+1}));
  return{mode,t0:Date.now(),stage:"A",cur:0,A,ansA:A.map(()=>null),B:sh(PB).slice(0,2).map(f=>f({})),ansB:[[],[]]}}
const exLab=m=>m==="hard"?"Exigente":"Normal";
const keep=()=>LS.set("exam",EX);
function renderExam(){const v=$("v-exam");clearInterval(exTimer);
  if(!EX){const hist=log.filter(r=>r.kind==="exam").sort((a,b)=>b.at-a.at);
    v.innerHTML=`<div class="card"><h2>Simulacro de final</h2><p class="sm"><b>Formato supuesto.</b> No hay un final anterior ni un modelo de la cátedra. Este simulacro: <b>Parte A</b>, ${NA} preguntas de opción múltiple de ${PTA} puntos, <b>sin descuento por error</b> (${NA*PTA}); <b>Parte B</b>, 2 ejercicios integradores de ${PTB} puntos (${2*PTB}). Tomá ${PASS} como referencia de aprobado.</p>
     <p class="sm mu">Si conseguís un final anterior, pasámelo y armo el simulacro con ese formato y esas preguntas. Buena parte del programa es la Ley General de Sociedades: aprendete los porcentajes y plazos (25%, 2 años, 60/30%, 5%/20%, 50% del art. 206, 15 días).</p>
     <p class="sm mu">La <b>versión exigente</b> usa en los cálculos la variante con un paso más (pagos con cuentas a pagar, capex con venta de bienes, mayorías con acciones propias en cartera, consolidación con llave de negocio).</p>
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
  const dom=CF_MODS.map(m=>{const its=modItems(m.n),ms=mastery(its,st,now),tops=[...new Set(its.map(q=>q.t))];
    return`<details class="dom"><summary><span>${m.n}. ${esc(m.t)}</span>${lvBadge(ms.lv)}<span class="meter"><i style="width:${Math.round(ms.ret*100)}%"></i></span></summary>
     <p class="xs mu" style="margin:4px 0">Vistas ${ms.seen}/${ms.n} · retención ${Math.round(ms.ret*100)}% · ${ms.due} para repasar hoy</p>
     ${tops.map(t=>{const mt=mastery(its.filter(q=>q.t===t),st,now);return`<div class="bar tl"><span>${esc(t)} <span class="xs mu">(${mt.seen}/${mt.n})</span></span><span class="meter"><i style="width:${Math.round(mt.ret*100)}%"></i></span><span class="xs">${LVL[mt.lv]}</span></div>`}).join("")}</details>`}).join("");
  v.innerHTML=`<div class="card"><h2>Dominio</h2><p class="sm mu">El nivel sube cuando respondés bien <b>después de dejar pasar tiempo</b>, no por repetir el mismo día. «Sólido»: viste casi todo y lo recordás a los 3 días o más. «Dominado»: lo recordás a una o dos semanas. Si dejás de repasar, baja solo.</p>
   <p class="sm">Para repasar hoy: <b>${nd}</b> · próximos 7 días: <b>${wk}</b></p>${dom}</div>
   <div class="card"><h2>Resumen</h2><table><tr><td>Preguntas respondidas</td><td><b>${as.length}</b></td></tr><tr><td>Acierto general</td><td><b>${as.length?Math.round(ok/as.length*100)+"%":"—"}</b></td></tr><tr><td>Lecciones leídas</td><td><b>${rd.size}/${CF_LESSONS.length}</b></td></tr><tr><td>Simulacros</td><td><b>${ex.length}</b>${ex.length?` · último ${nf(ex[ex.length-1].total,1)} · mejor ${nf(Math.max(...ex.map(e=>e.total)),1)}`:""}</td></tr></table></div>
   <div class="card"><h2>Acierto por módulo</h2>${CF_MODS.map(m=>bar(`${m.n}. ${esc(m.t)} <span class="xs mu">(${(byM[m.n]||{n:0}).n})</span>`,byM[m.n])).join("")}</div>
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
