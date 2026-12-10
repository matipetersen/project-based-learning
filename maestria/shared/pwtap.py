# Pantalla táctil: primer toque marca la opción, segundo la confirma (Valuación .opt y FOS .exo). Con mouse sigue siendo un toque.
from playwright.sync_api import sync_playwright
import os
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));errs=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for touch in (True,False):
        c=b.new_context(viewport={'width':390,'height':844},has_touch=touch,is_mobile=touch);pg=c.new_page()
        pg.on("pageerror",lambda e:errs.append(str(e)))
        pg.goto("file://"+os.path.join(H,"valuacion","out.html"));pg.wait_for_timeout(400)
        pg.click('#tabs button[data-t="final"]');pg.click("text=Final real del 09/12/2026")
        o=pg.locator(".opt").nth(0);o.click();pg.wait_for_timeout(60)
        n1=pg.evaluate("logs.filter(r=>r.kind==='mc').length")
        if touch:
            if n1!=0 or "arm" not in (o.get_attribute("class") or ""):errs.append("val: el primer toque respondió")
            pg.locator(".opt").nth(1).click();pg.wait_for_timeout(60)
            if pg.evaluate("document.querySelectorAll('.opt.arm').length")!=1 or "arm" not in pg.locator(".opt").nth(1).get_attribute("class"):errs.append("val: cambiar de opción")
            pg.locator(".opt").nth(1).click();pg.wait_for_timeout(60)
            if pg.evaluate("logs.filter(r=>r.kind==='mc').length")!=1:errs.append("val: el segundo toque no confirmó")
            if pg.evaluate("logs.filter(r=>r.kind==='mc')[0].answer")[:2]!="b)":errs.append("val: confirmó otra opción")
        elif n1!=1:errs.append("val: con mouse no responde de un clic")
        pg.goto("file://"+os.path.join(H,"fos","desafios-fos.html"));pg.wait_for_timeout(500)
        pg.click("#tab-play");pg.click('.mode[data-m="bank"]');pg.wait_for_timeout(120)
        pg.locator("#card .conf button").first.click()
        e=pg.locator("#card .exo").first;e.click();pg.wait_for_timeout(60)
        dis=pg.evaluate("document.querySelector('#card .exo').disabled")
        if touch:
            if dis:errs.append("fos: el primer toque respondió")
            e.click();pg.wait_for_timeout(60)
            if not pg.evaluate("document.querySelector('#card .exo').disabled"):errs.append("fos: el segundo toque no confirmó")
        elif not dis:errs.append("fos: con mouse no responde de un clic")
        if touch:pg.screenshot(path="/tmp/claude-0/-home-user-project-based-learning/6d50c62c-8a47-5fa2-8187-9dc4873479dc/scratchpad/tap.png")
        c.close()
print("ERRS",errs)
