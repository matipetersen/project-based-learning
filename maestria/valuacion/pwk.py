# Banco de clases, Mini-test 4 y Final «≈» (Valuación), en 390 y 1000 px
from playwright.sync_api import sync_playwright
import os
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,1000):
        pg=b.new_page(viewport={'width':w,'height':900});pg.on("pageerror",lambda e:errs.append(str(e)));pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
        pg.goto("file://"+os.path.abspath("out.html"));pg.wait_for_timeout(500)
        pg.click('#tabs button[data-t="bank"]');pg.wait_for_timeout(80)
        if pg.evaluate("cur.bq.id")!="v1t1":errs.append(f"{w} no arranca por la primera: "+pg.evaluate("cur.bq.id"))
        if "Hechas 0 de 86" not in pg.inner_text("#main"):errs.append(f"{w} contador inicial")
        # acierto
        k=pg.evaluate("cur.ord.findIndex(j=>cur.bq.opts[j].err===null)");pg.locator(".opt").nth(k).click();pg.wait_for_timeout(60)
        r=pg.evaluate("logs.filter(x=>x.kind==='bank').slice(-1)[0]")
        if r["kind"]!="bank" or r["qid"]!="v1t1" or not r["correct"]:errs.append(f"{w} registro {r}")
        pg.click("text=Siguiente");pg.wait_for_timeout(60)
        q2=pg.evaluate("cur.bq.id")
        if q2=="v1t1":errs.append(f"{w} repite")
        # error
        k=pg.evaluate("cur.ord.findIndex(j=>cur.bq.opts[j].err!==null)");pg.locator(".opt").nth(k).click();pg.wait_for_timeout(60)
        if "Incorrecto" not in pg.inner_text("#main"):errs.append(f"{w} sin incorrecto")
        pg.click("text=Siguiente");pg.wait_for_timeout(60)
        if "Hechas 2 de 86 · bien la primera vez 1 · falladas en el último intento 1" not in pg.inner_text("#main"):errs.append(f"{w} contador: "+pg.inner_text("#main")[:300])
        # filtro falladas
        pg.locator("#main select").nth(2).select_option("bad");pg.wait_for_timeout(60)
        if pg.evaluate("cur.bq.id")!=q2:errs.append(f"{w} filtro falladas")
        # ver respuesta salta
        pg.click("text=Ver respuesta");pg.wait_for_timeout(60);pg.click("text=Siguiente");pg.wait_for_timeout(60)
        if "No te queda ninguna fallada" not in pg.inner_text("#main"):errs.append(f"{w} ver respuesta no saltea")
        pg.locator("#main select").nth(2).select_option("");pg.locator("#main select").nth(0).select_option("4");pg.locator("#main select").nth(1).select_option("practica");pg.wait_for_timeout(60)
        if pg.evaluate("cur.bq.clase")!=4 or pg.evaluate("cur.bq.tipo")!="practica":errs.append(f"{w} filtros clase/tipo")
        if pg.evaluate("document.documentElement.scrollWidth")>w:errs.append(f"{w} scroll horizontal banco")
        if w==390:pg.screenshot(path="k390.png")
        # Mini-test 4
        pg.click('#tabs button[data-t="quick"]');pg.click("text=Mini-test 4 · Original (7)")
        for i in range(7):
            idx=pg.evaluate("cur.qs[cur.i].opts.findIndex(o=>o.err===null)");pg.locator(".opt").nth(idx).click();pg.wait_for_timeout(50);pg.click("text=Seguir")
        if "7/7 (100%)" not in pg.inner_text("#main"):errs.append(f"{w} MT4")
        if pg.evaluate("logs.filter(r=>r.kind==='quick').slice(-1)[0].title")!="Mini-test 4":errs.append(f"{w} MT4 registro")
        # Final ≈
        pg.click('#tabs button[data-t="final"]');pg.click("text=Empezar con opciones")
        for i in range(30):
            if pg.evaluate("cur.qs[cur.i].kind")!="mc":errs.append(f"{w} ≈ num");break
            idx=pg.evaluate("cur.qs[cur.i].opts.findIndex(o=>o.err===null)");pg.locator(".opt").nth(idx).click();pg.wait_for_timeout(30);pg.click("text=Seguir")
        if "100/100" not in pg.inner_text("#main"):errs.append(f"{w} final ≈: "+pg.inner_text("#main")[:200])
        if pg.evaluate("document.documentElement.scrollWidth")>w:errs.append(f"{w} scroll horizontal")
        pg.close()
    print("ERRS",errs)
