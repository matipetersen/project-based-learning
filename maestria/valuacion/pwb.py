# Puente Aprender → Desafíos en Valuación: filtro por lección aprobada, hoja de fórmulas, puente de 5.
import os
from playwright.sync_api import sync_playwright
MOCK=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"pwp.py")).read().split('MOCK="""')[1].split('"""')[0]
URL="file://"+os.path.abspath("out.html");errs=[];ok=0
def chk(n,c,x=""):
    global ok
    if c:ok+=1
    else:errs.append(n+" → "+str(x))
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,1000):
        ctx=b.new_context(viewport={'width':w,'height':850});pg=ctx.new_page();pg.add_init_script(MOCK)
        pg.on("pageerror",lambda x:errs.append(f"JS {w} {x}"))
        pg.goto(URL);pg.wait_for_timeout(700)
        # sin lecciones: las pestañas de desafío piden una lección primero
        for t in ("calc","build","words","err"):
            pg.click(f'#tabs button[data-t="{t}"]');pg.wait_for_timeout(80)
            chk(f"{w} {t} vacío sin lección","Primero, una lección" in pg.inner_text("#main"),pg.inner_text("#main")[:80])
        pg.uncheck("#f-learned");pg.wait_for_timeout(80);chk(f"{w} destildar muestra ejercicios",pg.evaluate("!!cur"))
        pg.check("#f-learned");pg.wait_for_timeout(80)
        # aprobar CAPM (Costo de capital) y pasar por el cierre de la lección
        pg.evaluate("save({cid:'l:capm:2',kind:'lesson',topic:'Costo de capital',title:'Lección: CAPM',correct:true,firstTry:false,answer:'capm',xp:80,at:Date.now(),score:2})")
        pg.click('#tabs button[data-t="calc"]');pg.wait_for_timeout(80)
        chk(f"{w} cálculo filtrado",pg.evaluate("G[cur.k].t")=="Costo de capital",pg.evaluate("G[cur.k].t"))
        for t in ("build","words","err"):
            pg.click(f'#tabs button[data-t="{t}"]');pg.wait_for_timeout(80)
            chk(f"{w} {t} filtrado",pg.evaluate("!cur||cur.t==='Costo de capital'"),pg.evaluate("cur&&cur.t"))
        # hoja de fórmulas
        pg.click('#tabs button[data-t="build"]');pg.wait_for_timeout(80)
        chk(f"{w} hoja oculta al principio",pg.locator(".fsheet").is_hidden())
        pg.click(".fbtn");chk(f"{w} hoja visible",pg.locator(".fsheet").is_visible() and pg.locator(".fsheet").inner_text().count("Trampa")>=1)
        pg.evaluate("award({kind:'build',topic:cur.t,title:cur.title,correct:true,firstTry:true,answer:'x',base:10})")
        chk(f"{w} la hoja quita el primer intento",pg.evaluate("logs.filter(r=>r.kind==='build').slice(-1)[0].firstTry")==False)
        pg.evaluate("cur=null;render()");chk(f"{w} ejercicio nuevo: hoja cerrada",pg.locator(".fsheet").is_hidden())
        # cierre de lección con botón Puente
        pg.click('#tabs button[data-t="learn"]');pg.evaluate("cur={mode:'lesson',i:1,ph:8,pr:3,ck:3,cq:[]};render()")
        chk(f"{w} botón Puente al aprobar",pg.locator("text=Puente: 5 desafíos de Costo de capital").count()==1)
        pg.click("text=Puente: 5 desafíos de Costo de capital");pg.wait_for_timeout(100)
        chk(f"{w} puente abre Cálculo",pg.evaluate("tab")=="calc")
        chk(f"{w} barra del puente",pg.inner_text(".lbarw").startswith("Puente de Costo de capital: 0 de 5"),pg.inner_text(".lbarw"))
        for i in range(5):pg.evaluate("award({kind:'calc',topic:'Costo de capital',title:'t',correct:true,firstTry:true,answer:'x',base:10})")
        pg.wait_for_timeout(100)
        chk(f"{w} cierre del puente","Puente de Costo de capital completo: 5 de 5" in pg.inner_text("#toasts") and pg.evaluate("bridge")==None,pg.inner_text("#toasts"))
        # Teoría sin corrector: autoevaluación
        pg.uncheck_all=None;pg.click('#tabs button[data-t="teo"]');pg.wait_for_timeout(80)
        if pg.locator("#f-learned").is_checked():pg.uncheck("#f-learned");pg.wait_for_timeout(80)
        pg.fill("#main textarea","El costo del equity sale del CAPM con beta reapalancada a la estructura objetivo, más riesgo país.")
        pg.click("text=Corregir");pg.wait_for_timeout(80)
        chk(f"{w} teoría muestra referencia","Referencia" in pg.inner_text("#main"))
        pg.click("#main button:text-is('Parcial')");pg.wait_for_timeout(80)
        chk(f"{w} teoría autoevaluada guarda",pg.evaluate("(()=>{const r=logs.filter(x=>x.kind==='teo').slice(-1)[0];return !!r&&r.score===1&&r.answer.startsWith('[autoevaluada]')})()"))
        pg.check("#f-learned")
        sw=pg.evaluate("document.documentElement.scrollWidth");chk(f"{w} sin scroll horizontal",sw<=w,sw)
        if w==390:
            pg.evaluate("startBridge(LES[3])");pg.evaluate("cur=null;render()");pg.screenshot(path="b390.png")
        ctx.close()
    b.close()
print(ok,"ok");print("ERRS",errs)
