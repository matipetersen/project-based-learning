from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,1000):
        pg=b.new_page(viewport={'width':w,'height':900});pg.on("pageerror",lambda e:errs.append(str(e)));pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
        pg.goto("file://"+__import__("os").path.abspath("out.html"));pg.wait_for_timeout(500)
        pg.click('#tabs button[data-t="quick"]')
        for ti in range(4):
          for v in (0,1):
            pg.click('#tabs button[data-t="quick"]')
            pg.locator(".btn.pri").nth(ti*2+v).click()
            n=pg.evaluate("cur.qs.length")
            for i in range(n):
                idx=pg.evaluate("cur.qs[cur.i].opts.findIndex(o=>o.err===null)")
                pg.locator(".opt").nth(idx).click();pg.wait_for_timeout(80);pg.click("text=Seguir")
            t=pg.inner_text("#main");assert f"{n}/{n} (100%)" in t,(ti,v,t[:200])
        if w==390: pg.screenshot(path="q390.png")
        pg.click('#tabs button[data-t="prog"]');print(w,"ach4Q", "4 Quick Tests" in pg.inner_text("#main"))
    print("ERRS",errs)
