from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,1000):
        pg=b.new_page(viewport={'width':w,'height':900});pg.on("pageerror",lambda e:errs.append(str(e)));pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
        pg.goto("file://"+__import__("os").path.abspath("out.html"));pg.wait_for_timeout(500)
        pg.click('#tabs button[data-t="pc2"]')
        pg.locator(".btn.pri").first.click()
        for i in range(7):
            idx=pg.evaluate("cur.qs[cur.i].opts.findIndex(o=>o.err===null)");pg.locator(".opt").nth(idx).click();pg.wait_for_timeout(60);pg.click("text=Seguir")
        assert "7/7 (100%)" in pg.inner_text("#main")
        n=pg.evaluate("1") 
        for j in range(19):
            pg.click('#tabs button[data-t="pc2"]')
            pg.locator("button:text-is('Original')").nth(j).click()
            while True:
                if pg.locator(".step .ans:visible").count()==0:
                    if pg.locator("text=Resuelto").count() or pg.locator("text=Con errores").count():break
                    pg.wait_for_timeout(100);continue
                v=pg.evaluate("cur.I.steps[cur.i].a");pg.fill(".step .ans",str(round(v,6)).replace(".",","));pg.click(".step .chk");pg.wait_for_timeout(500)
            assert pg.locator("text=Con errores").count()==0,j
        if w==390: pg.click('#tabs button[data-t="pc2"]');pg.screenshot(path="pc390.png")
        print(w,"ok")
    print("ERRS",errs)
