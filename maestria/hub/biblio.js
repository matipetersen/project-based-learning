/* Bibliografía por materia. Solo lo que figura en el material de cada cátedra (programa, diapositivas, handouts);
   lo que no sale del material va en un grupo aparte marcado «sugerido, no es del programa». */
var MFIN_BIB=(function(){
var D={
pye:{fuente:"Programa oficial de la materia (ciclo lectivo 2024; profesores Auguste, Fermo y Villani). Si tu cursada tuvo otro programa, puede haber cambios.",g:[
 {h:"Textos base del programa",it:[
  {a:"DeFusco, McLeavey, Pinto, Runkle y Anson",t:"Quantitative Investment Analysis",d:"CFA Institute Investment Series, Wiley, 3.ª ed., 2007. En el programa: «Defusco»."},
  {a:"Newbold, Carlson y Thorne",t:"Statistics for Business and Economics",d:"Prentice Hall, 8.ª ed., 2012. El programa lo describe como básico pero claro (se usó en la nivelación)."},
  {a:"Brooks",t:"Introductory Econometrics for Finance",d:"Cambridge University Press, 2.ª ed., 2008."},
  {a:"Alexander, Carol",t:"Market Risk Analysis I. Quantitative Methods in Finance",d:"Cap. I.1, recomendado como repaso de matemática."}]},
 {h:"Lecturas por capítulo del programa",it:[
  {a:"1 · Retornos y estadística descriptiva",d:"Newbold caps. 1–2; DeFusco caps. 1–3."},
  {a:"2 · Medidas de riesgo, análisis técnico, behavioral",d:"Scott, «Technical Analysis: Modern Perspectives» (CFA Institute Research Foundation, 2016); DeCarlo, «On the meaning and use of kurtosis» (Psychological Methods, 1997)."},
  {a:"3 · Decisiones bajo incertidumbre",d:"Newbold 4.1–4.4, 4.7 y 5.1–5.3; DeFusco cap. 4 (sobre todo 4.3) y cap. 11; Kirkwood, «Decision Tree Primer», cap. 1; Damodaran, «Probabilistic Approaches: Scenario Analysis, Decision Trees and Simulations», parte 1."},
  {a:"4 · Aversión al riesgo y portafolios",d:"Luban, «Utility Analysis in Decision Trees»; Mangram, «A Simplified Perspective of the Markowitz Portfolio Theory» (Global Journal of Business Research, 2013)."},
  {a:"5 · Distribuciones y VaR",d:"DeFusco cap. 5 (3.1–3.4); notas de Damodaran sobre VaR; Jorion caps. 5, 7 y 9 (9.2–9.4); Abad, Benito y López, «A comprehensive review of Value at Risk methodologies» (Spanish Review of Financial Economics, 2014)."},
  {a:"6 · Simulación de Montecarlo",d:"DeFusco cap. 5, sección 4; Damodaran, «Probabilistic Approaches…», parte 2; Rutter Associates, «Evaluating Structured Products» (2016)."},
  {a:"7 · Estimación, tests de hipótesis, A/B testing",d:"DeFusco cap. 6 y cap. 7 (secciones 1–3); MacKinlay, «Event Studies in Economics and Finance» (Journal of Economic Literature, 1997)."},
  {a:"8 · Regresión simple y múltiple",d:"DeFusco caps. 8–9; Brooks caps. 1–4."},
  {a:"9 · Tópicos de regresión",d:"Fabozzi Series, «Financial Econometrics», cap. 5; Alexander, «Market Risk Analysis II», cap. II; Campbell, Lo y MacKinlay, «The Econometrics of Financial Markets», caps. 4–6."}]}]},
imc:{fuente:"El material que me pasaste (teóricas de los módulos 1–4, guías y ejemplos de análisis fundamental) no trae bibliografía. Si tenés el programa, pasámelo y la cargo.",g:[
 {h:"Material de la cátedra",it:[{a:"Teóricas",d:"Módulo 1 Mercados y macrofinance; Módulo 2 Operatoria y mercados; Módulo 3 Renta fija, bonos y tasas (partes 1 y 2); Módulo 4 Renta variable."},
  {a:"Prácticas",d:"Guía práctica de la clase 1, clase práctica con operatoria, trabajo práctico y ejemplos de análisis fundamental (TXAR, VIST, BIOX)."}]},
 {h:"Sugerido por mí (no es del programa)",s:1,it:[
  {a:"Tuckman y Serrat",t:"Fixed Income Securities",d:"Para renta fija: duration, convexidad y curvas."},
  {a:"Fabozzi",t:"Bond Markets, Analysis, and Strategies",d:"Panorama general de bonos y estrategias."}]}]},
tfi:{fuente:"Los handouts del curso, de Eduardo Levy Yeyati, son el texto principal. Abajo, las referencias de esos handouts que corresponden a los temas de la app.",g:[
 {h:"Texto principal",it:[{a:"Levy Yeyati, Eduardo",t:"Tópicos de Finanzas Internacionales",d:"Handouts del curso, Maestría en Finanzas, UTDT. Además: diapositivas de clases 1–3, deuda soberana y gestión de deuda."}]},
 {h:"Política monetaria y cambiaria",it:[
  {a:"Cook y Hahn (1989)",t:"The effect of changes in the federal funds rate target on market interest rates in the 1970s",d:"Journal of Monetary Economics 24(3)."},
  {a:"Taylor (1993)",t:"Discretion versus policy rules in practice",d:"Carnegie-Rochester Conference Series on Public Policy 39."},
  {a:"Mundell (1963)",t:"Capital Mobility and Stabilization Policy under Fixed and Flexible Exchange Rates",d:"Canadian Journal of Economics and Political Science 29(4)."},
  {a:"Obstfeld, Shambaugh y Taylor (2005)",t:"The Trilemma in History",d:"Review of Economics and Statistics 87(3)."},
  {a:"Fischer (2001)",t:"Exchange Rate Regimes: Is the Bipolar View Correct?",d:"Journal of Economic Perspectives 15(2)."},
  {a:"Levy Yeyati y Sturzenegger (2007)",t:"Fear of Appreciation",d:"World Bank Policy Research Working Paper 4387."},
  {a:"Levy Yeyati y Sturzenegger (2010)",t:"Monetary and Exchange Rate Policies",d:"Handbook of Development Economics, vol. 5."}]},
 {h:"Dolarización",it:[
  {a:"Ize y Levy Yeyati (2003)",t:"Financial Dollarization",d:"Journal of International Economics 59(2)."},
  {a:"Levy Yeyati (2021)",t:"Dolarización y desdolarización en el nuevo milenio",d:"Documento de trabajo, FLAR."},
  {a:"Calvo, Izquierdo y Mejía (2008)",t:"Systemic Sudden Stops: The Relevance of Balance-Sheet Effects and Financial Integration",d:"NBER WP 14026."}]},
 {h:"Bancos, corridas y deuda soberana",it:[
  {a:"Diamond y Dybvig (1983)",t:"Bank Runs, Deposit Insurance, and Liquidity",d:"Journal of Political Economy 91(3)."},
  {a:"Stiglitz y Weiss (1981)",t:"Credit Rationing in Markets with Imperfect Information",d:"American Economic Review 71(3)."},
  {a:"Bagehot (1873)",t:"Lombard Street",d:"Henry S. King, Londres."},
  {a:"Eaton y Gersovitz (1981)",t:"Debt with Potential Repudiation",d:"Review of Economic Studies 48(2)."},
  {a:"Bulow y Rogoff (1989)",t:"A Constant Recontracting Model of Sovereign Debt",d:"Journal of Political Economy 97(1)."},
  {a:"Levy Yeyati y Panizza (2011)",t:"The elusive costs of sovereign defaults",d:"Journal of Development Economics 94(1)."},
  {a:"Levy Yeyati (2023)",t:"Sovereign Debt Management",d:"Documento de trabajo 265, Red NIE."}]}]},
val:{fuente:"No tengo el programa de Valuación. Estas son las fuentes que la cátedra usa en los temas de la app.",g:[
 {h:"Citado en clase",it:[
  {a:"Damodaran",d:"Riesgo país con ajuste por volatilidad relativa (σ acciones/σ bonos) y su página de datos de primas de riesgo."},
  {a:"Godfrey y Espinosa (1996)",d:"Ajuste de la beta con la constante 0,60 sumando el riesgo país. Journal of Applied Corporate Finance."},
  {a:"Koller, Goedhart y Wessels (McKinsey)",t:"Valuation: Measuring and Managing the Value of Companies",d:"De acá sale el «pentágono de McKinsey» de reestructuración."}]}]},
fos:{fuente:"Bibliografía del curso tal como figura en el material de FOS.",g:[
 {h:"Texto del curso",it:[{a:"Hull, John C.",t:"Options, Futures, and Other Derivatives",d:"9.ª edición global (Pearson). Los ejercicios de la guía se citan por capítulo y número (ej. Hull 1.32, 5.20)."}]},
 {h:"Material de la cátedra",it:[{a:"Diapositivas",d:"Clases 1 a 3 (partes 1 y 2)."},{a:"Guía de repaso",d:"30 preguntas de exámenes anteriores; prácticas 4 y 5."}]}]},
fc:{fuente:"El material de la cátedra (Vacarezza; prácticas de Emiliozzi y Calivari) no trae una lista de bibliografía: se basa en diapositivas y casos.",g:[
 {h:"Material de la cátedra",it:[{a:"Teóricas",d:"Seis clases: valuación y estructura de capital, M&A, VC/PE, IPO, deuda y liability management, capital de trabajo y dividendos."},
  {a:"Prácticas y casos",d:"Financial modeling, estructura de capital, VC, IPO bookbuilding, liability management, working capital y clase de repaso del final. Casos: Berkshire Hathaway/Precision Castparts, Facebook (valuación DCF basada en Damodaran), Dell, Apple, entre otros."}]},
 {h:"Sugerido por mí (no es del programa)",s:1,it:[
  {a:"Berk y DeMarzo",t:"Corporate Finance",d:"Manual de referencia para estructura de capital, payout, IPO y M&A."},
  {a:"Damodaran",t:"Investment Valuation",d:"DCF, múltiplos y riesgo país."},
  {a:"Metrick y Yasuda",t:"Venture Capital and the Finance of Innovation",d:"Rondas, preferidas, cláusulas y método VC."},
  {a:"Rosenbaum y Pearl",t:"Investment Banking: Valuation, LBOs, M&A, and IPOs",d:"Comparables, transacciones, LBO y procesos de venta, con el enfoque de banca de inversión."}]}]},
cf:{fuente:"El material de la cátedra (Fermo) son los capítulos I–V y un glosario. Gran parte del contenido es normativo.",g:[
 {h:"Material de la cátedra",it:[{a:"Fermo, Julio César",t:"Contabilidad Financiera",d:"Cap. I Teoría contable; II Proceso contable y documentos; III Financiación del activo; IV Capital social; V Dividendos y consolidación; glosario de términos."}]},
 {h:"Normativa citada",it:[
  {a:"Ley General de Sociedades 19.550",d:"Ex Ley de Sociedades Comerciales (rebautizada por la ley 26.994, 2015). Artículos que usa el material: 13, 33, 37–39, 53, 54, 62, 64, 66, 70, 71, 82, 83, 88, 94, 166, 187, 189, 192–194, 197, 202–208, 220, 221, 224, 228, 243–245 y 299."},
  {a:"Ley de Concursos y Quiebras 24.522",d:"Art. 11 (requisitos del concurso) y art. 161 (extensión de la quiebra)."},
  {a:"Código Civil y Comercial de la Nación (2015)",d:"Reemplazó a los códigos Civil y de Comercio que cita el material (mora y prescripción de dividendos)."}]},
 {h:"Sugerido por mí (no es del programa)",s:1,it:[
  {a:"FACPCE",t:"Resoluciones Técnicas",d:"Normas contables profesionales argentinas: exposición de estados contables y estado de flujo de efectivo."}]}]}};
var MM=MFIN_MAT,dlg=null,ORD=MM.ORD;
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
var CSS='.mm .bt{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none}.mm .bt::-webkit-scrollbar{display:none}'+
 '.mm .bt button{flex:none;min-height:40px;padding:6px 12px;font-size:14px}.mm .bt button[aria-pressed=true]{background:var(--c);border-color:var(--c);color:var(--card,var(--bar,#fff))}'+
 '.mm .bb{overflow-y:auto;max-height:calc(100dvh - 250px);display:flex;flex-direction:column;gap:14px;padding-right:2px}'+
 '.mm .bb h3{margin:0 0 4px;font-size:14px;color:var(--c)}.mm .bb .sg h3{color:var(--mu)}.mm .bb .sg{border:1px dashed var(--ln);border-radius:10px;padding:8px 10px}'+
 '.mm .bb ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px}.mm .bb li{font-size:14px;line-height:1.4}'+
 '.mm .bb li i{font-style:italic}.mm .bb li span{display:block;color:var(--mu);font-size:13px}';
/* html(k): la bibliografía de una materia como HTML (todo escapado). */
function html(k){var b=D[k];if(!b)return"";
 return'<p class="mu">'+esc(b.fuente)+'</p>'+b.g.map(function(g){return'<div'+(g.s?' class="sg"':'')+'><h3>'+esc(g.h)+'</h3><ul>'+g.it.map(function(x){
  return'<li><b>'+esc(x.a)+'</b>'+(x.t?', <i>'+esc(x.t)+'</i>':'')+(x.d?'<span>'+esc(x.d)+'</span>':'')+'</li>'}).join("")+'</ul></div>'}).join("")}
/* open(k?): diálogo con una pestaña por materia. */
function open(k0){
 if(!document.getElementById("mm-css")){var s=document.createElement("style");s.id="mm-css";s.textContent=MM.CSS;document.head.appendChild(s)}
 if(!document.getElementById("bib-css")){var s2=document.createElement("style");s2.id="bib-css";s2.textContent=CSS;document.head.appendChild(s2)}
 if(!dlg){dlg=document.createElement("dialog");dlg.className="mm";dlg.id="bib";dlg.setAttribute("aria-labelledby","bib-h");document.body.appendChild(dlg);
  dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()})}
 var k=D[k0]?k0:ORD[0];
 function draw(){dlg.style.setProperty("--c","var(--"+k+")");
  dlg.innerHTML='<div class="in"><h2 id="bib-h">Bibliografía</h2><div class="bt" role="group" aria-label="Materia">'+ORD.map(function(x){
   return'<button type="button" data-b="'+x+'" style="--c:var(--'+x+')" aria-pressed="'+(x===k)+'">'+esc(MM.N[x].c)+'</button>'}).join("")+
   '</div><div class="bb" tabindex="0" aria-label="'+esc(MM.N[k].l)+'"><h3 style="font-size:16px;color:var(--fg)">'+esc(MM.N[k].l)+'</h3>'+html(k)+'</div><div class="row"><button type="button" class="pri" id="bib-x">Cerrar</button></div></div>';
  [].forEach.call(dlg.querySelectorAll("[data-b]"),function(b){b.onclick=function(){k=b.dataset.b;draw();var n=dlg.querySelector('[data-b="'+k+'"]');n.focus();try{n.scrollIntoView({block:"nearest",inline:"center"})}catch(e){}}});
  dlg.querySelector("#bib-x").onclick=function(){dlg.close()}}
 draw();if(!dlg.open){try{dlg.showModal()}catch(e){dlg.setAttribute("open","")}}
 try{dlg.querySelector('[aria-pressed=true]').scrollIntoView({block:"nearest",inline:"center"})}catch(e){}}
return{D:D,html:html,open:open};
})();
