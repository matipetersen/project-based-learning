import sys,os
from playwright.sync_api import sync_playwright
M="/home/user/project-based-learning/maestria";ok=0
def ck(c,m):
  global ok
  if not c: print("FAIL",m);sys.exit(1)
  ok+=1
with sync_playwright() as p:
  b=p.chromium.launch()
  for url,btn in [("file://"+M+"/out/finales-mfin.html","#bibb"),("file://"+M+"/../docs/index.html","#bibl")]:
    for w in (390,1200):
      pg=b.new_page(viewport={"width":w,"height":800});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
      pg.goto(url);pg.wait_for_timeout(400)
      pg.click(btn);pg.wait_for_selector("#bib[open]")
      ck(pg.locator("#bib [data-b]").count()==7,"7 tabs")
      for k in ["pye","imc","tfi","val","fos","fc","cf"]:
        pg.click(f'#bib [data-b="{k}"]');ck(pg.locator(f'#bib [data-b="{k}"]').get_attribute("aria-pressed")=="true","pressed "+k)
        ck(pg.locator("#bib .bb li").count()>0,"items "+k)
      pg.click('#bib [data-b="pye"]');t=pg.inner_text("#bib");ck("DeFusco" in t,"pye text "+t[:300])
      pg.click('#bib [data-b="fc"]');ck(pg.locator("#bib .sg").count()==1,"sugerido fc")
      sw=pg.evaluate("document.documentElement.scrollWidth");ck(sw<=w,"no hscroll %d"%sw)
      bx=pg.locator("#bib").bounding_box();ck(bx["width"]<=w and bx["height"]<=800,"fits")
      pg.screenshot(path=os.environ.get("SP",".")+f"/bib-{w}-{'hub' if 'out' in url else 'pwa'}.png")
      pg.click("#bib-x");ck(not pg.locator("#bib[open]").count(),"closed")
      ck(not errs,"errs %s"%errs)
  b.close()
print(ok,"ok")
