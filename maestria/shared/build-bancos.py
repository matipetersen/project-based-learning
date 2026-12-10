#!/usr/bin/env python3
"""Bancos de preguntas de las clases 1 a 5 (examen_fos.html y examen_valuacion.html) → fos/banco-clases.js y valuacion/banco-clases.js.
Cada pregunta conserva su id, clase, tipo, tema, enunciado, opciones y explicación; la correcta es la que el banco original marca con «a».
Se asigna un tema de la app (para estadísticas, filtros y repaso). Las opciones se mezclan al mostrarlas."""
import os,json,sys
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def tfos(q):
    tm=q["tema"].lower();tx=(tm+" "+q["q"]).lower();c=q["clase"]
    if "técnico" in tm or "velas" in tm:return "Análisis técnico"
    if "cds" in tm:return "CDS"
    if "swap" in tm:return "Swaps"
    if "tasa implícita" in tm:return "ROFEX" if ("dólar" in tx or "rofex" in tx) else "Futuros"
    if any(k in tm for k in ("eurodólar","fra","tasas forward","duración","curva","bono")):return "Tasas"
    if "paridad" in tm or "cota" in tm:return "Paridad"
    if "estrategia" in tm:return "Estrategias"
    if any(k in tm for k in ("black","griega","theta","delta","volatilidad implícita")):return "Black-Scholes"
    if any(k in tm for k in ("binomial","replicación","neutral","put americano")) or (c==5 and tm=="valuación"):return "Binomial"
    if any(k in tm for k in ("opciones","trabalenguas","intrínseco","volatilidad","ejercicio anticipado")):return "Opciones"
    if any(k in tm for k in ("márgenes","settlement","volumen","futuro","contango","convenience","presión","trituradora","apalancamiento","cobertura","convexidad")):return "Futuros"
    if "forward" in tm or "arbitraje" in tm:return "Forwards"
    return {1:"Futuros",2:"Tasas",3:"CDS",4:"Opciones",5:"Binomial"}[c]
def tval(q):
    tm=q["tema"].lower()
    if "lease" in tm:return "Leases"
    if any(k in tm for k in ("capital de trabajo",)):return "Capital de trabajo"
    if any(k in tm for k in ("moneda","nominal vs","inflación","ppp","tasa real")):return "Moneda y país"
    if any(k in tm for k in ("valor terminal","perpetuidad","crecimiento implícito","firm value","mercados maduros")):return "Valor terminal"
    if any(k in tm for k in ("apv","modigliani","mm con","tax shield","límites a la deuda","capacidad de","estructura de capital","deuda neta","recompra")):return "APV y deuda"
    if any(k in tm for k in ("múltiplo","pentágono","tipos de valor","dcf vs","mercado vs. libros","transacciones")):return "Múltiplos y equity"
    if any(k in tm for k in ("capm","beta","diversificación","correlación","cal","markowitz","utilidad","riesgo y retorno","libre de riesgo","prima de mercado","wacc","costo de la deuda","rating","regresiones")):return "Costo de capital"
    return "Flujo de fondos"
def build(app,fn,const):
    Q=json.load(open(os.path.join(H,app,"banco","clases.json"),encoding="utf-8"));out=[]
    # modelos y finales reales del profe: van primero, con su tema ya asignado (src identifica el examen)
    for nm in ("final2025.json","ejecutiva.json","modelo.json"):
        mp=os.path.join(H,app,"banco",nm)
        if os.path.exists(mp):Q=json.load(open(mp,encoding="utf-8"))+Q
    for q in Q:
        assert len(q["opts"]) in (2,4,5) and 0<=q["a"]<len(q["opts"]),q["id"]
        # En el banco original «≈» marca los valores no redondos y a veces aparece solo en la correcta: si no está en las 4, se saca de todas para que no la delate.
        if any("≈" in o for o in q["opts"]) and not all("≈" in o for o in q["opts"]):q=dict(q,opts=[o.replace("≈ ","").replace("≈","") for o in q["opts"]])
        out.append({"id":q["id"],"clase":q["clase"],"tipo":q["tipo"],"tema":q["tema"],"t":q.get("t") or fn(q),**({"src":q["src"]} if q.get("src") else {}),"q":q["q"],"opts":[{"s":s,"err":None if i==q["a"] else "concepto"} for i,s in enumerate(q["opts"])],"exp":q["exp"]})
    js=f"/* Generado por shared/build-bancos.py a partir de {app}/banco/clases.json: no editar a mano. */\nconst {const}="+json.dumps(out,ensure_ascii=False).replace("<","\\u003c")+";\n"
    open(os.path.join(H,app,"banco-clases.js"),"w",encoding="utf-8").write(js);return out
f=build("fos",tfos,"BANK");v=build("valuacion",tval,"BANKV")
if "-v" in sys.argv:
    for nm,arr in (("FOS",f),("VAL",v)):
        m={}
        for q in arr:m.setdefault(q["t"],[]).append(q["tema"])
        print("=====",nm);[print(f"  {k} ({len(x)}): "+", ".join(sorted(set(x)))) for k,x in sorted(m.items())]
