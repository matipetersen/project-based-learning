from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,1000):
        pg=b.new_page(viewport={'width':w,'height':900});pg.on("pageerror",lambda e:errs.append(str(e)));pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
        pg.goto("file://"+__import__("os").path.abspath("out.html"));pg.wait_for_timeout(500)
        pg.click('#tabs button[data-t="final"]');pg.click("text=Empezar")
        for i in range(30):
            if pg.locator(".ans").count():
                v=pg.evaluate("cur.qs[cur.i].I.steps[cur.qs[cur.i].fin].a")
                pg.fill(".ans",str(round(v,4)).replace(".",","));pg.click(".chk")
            else:
                idx=pg.evaluate("cur.qs[cur.i].opts.findIndex(o=>o.err===null)")
                pg.locator(".opt").nth(idx).click()
            pg.wait_for_timeout(120);pg.click("text=Seguir")
        pg.wait_for_timeout(300)
        txt=pg.inner_text("#main");print(w,txt[:160].replace("\n"," | "))
        pg.screenshot(path=f"f{w}.png")
        assert "100/100" in txt or "/100" in txt
        # progreso y logros
        pg.click('#tabs button[data-t="prog"]');print("prog ok", "Final con 80" in pg.inner_text("#main"))
    print("ERRS",errs)
