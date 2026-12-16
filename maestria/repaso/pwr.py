"""Pruebas de Repaso MFIN: pool, sesión, repaso espaciado, hilos, filtros y vista en teléfono."""
import os,sys,json
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));URL="file://"+H+"/out.html";SP=os.environ.get("SP",H);ok=0
def ck(c,m):
  global ok
  if not c:print("FAIL",m);sys.exit(1)
  ok+=1
MOCK="""(()=>{const K='__repdb';const rd=()=>{try{return JSON.parse(localStorage.getItem(K)||'[]')}catch(e){return[]}};let subs=[];
const snap=()=>({docs:rd().map(r=>({data:()=>r}))});
const col={add:r=>{const a=rd();a.push(r);localStorage.setItem(K,JSON.stringify(a));setTimeout(()=>subs.forEach(f=>f(snap())),0);return Promise.resolve({})},
 onSnapshot:(f)=>{subs.push(f);setTimeout(()=>f(snap()),0);return()=>{}}};
window.claude={use:async n=>n==='db'?{collection:()=>col}:null}})()"""
with sync_playwright() as p:
  b=p.chromium.launch();ctx=b.new_context(viewport={"width":1100,"height":900});ctx.add_init_script(MOCK)
  pg=ctx.new_page();errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
  pg.goto(URL);pg.wait_for_timeout(300)
  info=pg.evaluate("""()=>{const by={};REP.ITEMS.forEach(i=>by[i.s]=(by[i.s]||0)+1);let bad=[];
    REP.ITEMS.forEach(i=>{for(let t=0;t<3;t++){let x;try{x=i.mk()}catch(e){bad.push(i.qk+' throw');break}
      if(!x||!Array.isArray(x.opts)||x.opts.length<2||!(x.key>=0&&x.key<x.opts.length)||!x.q)bad.push(i.qk)}});
    return{n:REP.ITEMS.length,by,bad:bad.slice(0,10),th:REP.TH.map(t=>{const s={};t.items.forEach(i=>s[i.s]=(s[i.s]||0)+1);return t.id+':'+t.items.length+' '+JSON.stringify(s)})}}""")
  print(info["n"],info["by"]);print("\n".join(info["th"]))
  ck(info["n"]>1000,"pool");ck(not info["bad"],"items %s"%info["bad"]);ck(len(info["by"])==7,"7 materias")
  ck(all(int(t.split(":")[1].split()[0])>=20 and len(json.loads(t.split(" ",1)[1]))>=2 for t in info["th"]),"hilos con 2+ materias")
  ck(pg.locator('#subs .chip[data-s="imc"]').get_attribute("aria-pressed")=="false","IMC apagada por defecto")
  ck("Conectando" not in pg.inner_text("#sync"),"sync")
  # sesión del día: 12 preguntas, responde siempre la opción A
  pg.click("#go");ck(not pg.locator("#play").is_hidden(),"play")
  ck(pg.inner_text("#pn")=="1 de 12","12 preguntas")
  wrong=[];subs=set()
  for k in range(12):
    s=pg.evaluate("REP.SES.cur.it.s");subs.add(s);ck(s!="imc","sin IMC")
    pg.click("#qcard .opt >> nth=0")
    if pg.locator("#qcard .fb.no").count():wrong.append(pg.evaluate("REP.SES.cur.it.qk"));pg.click("#nx")
    elif k%2:pg.click("#dudo")
    else:pg.click("#nx")
  ck(not pg.locator("#done").is_hidden(),"resumen");ck("de 12 bien" in pg.inner_text("#dcard"),"x de 12")
  ck(len(subs)>=5,"mezcla de materias %d"%len(subs))
  recs=pg.evaluate("JSON.parse(localStorage.getItem('__repdb'))");ck(len([r for r in recs if r["kind"]=="q"])==12,"12 registros");ck(len([r for r in recs if r["kind"]=="ses"])==1,"sesión")
  ck(any(r.get("conf")=="dudo" for r in recs) or len(wrong)>=6,"dudo guardado")
  pg.click("#home2");pg.wait_for_timeout(100)
  st=pg.inner_text("#stats");ck("✓" in st and st.strip().startswith("1"),"racha 1 y ✓: "+st.replace("\n"," "))
  # recarga: sigue el progreso
  pg.reload();pg.wait_for_timeout(400);ck("✓" in pg.inner_text("#stats"),"persiste")
  # lo errado vuelve primero
  if wrong:
    pg.click("#go");ql=pg.evaluate("REP.SES.list.map(i=>i.qk)");ck(set(wrong)<=set(ql),"vuelven las erradas");pg.click("#quit")
  # filtros: solo CF
  pg.evaluate("document.querySelectorAll('#subs .chip').forEach(b=>{if(b.getAttribute('aria-pressed')==='true'&&b.dataset.s!=='cf')b.click()})")
  ck(pg.locator('#subs .chip[aria-pressed="true"]').count()==1,"solo cf");pg.click('[data-len="8"]')
  pg.click("#go");ck(pg.evaluate("REP.SES.list.every(i=>i.s==='cf')&&REP.SES.list.length===8"),"sesión cf de 8");pg.click("#quit")
  # IMC como adelanto
  pg.click('#subs .chip[data-s="imc"]');pg.click('#subs .chip[data-s="imc"]') if False else None
  pg.evaluate("document.querySelectorAll('#subs .chip').forEach(b=>{if(b.getAttribute('aria-pressed')==='false')b.click()})")
  ck(pg.locator('#subs .chip[aria-pressed="true"]').count()==7,"todas")
  # hilo
  pg.click('#threads .th[data-th="kc"]');ck(pg.inner_text("#pn")=="1 de 10","hilo 10")
  ck(pg.evaluate("REP.SES.list.every(i=>REP.TH.find(t=>t.id==='kc').items.includes(i))"),"items del hilo")
  ck(len(set(pg.evaluate("REP.SES.list.map(i=>i.s)")))>=2,"hilo cruza materias")
  pg.click("#qcard .opt >> nth=1");pg.click("#quit");ck(not pg.locator("#home").is_hidden(),"salir")
  recs=pg.evaluate("JSON.parse(localStorage.getItem('__repdb'))");ck(any(r["kind"]=="ses" and r.get("part") for r in recs),"sesión parcial")
  ck(not errs,"errs %s"%errs)
  pg.close()
  # teléfono: con el esqueleto que agregan el hub y claude.ai (meta viewport)
  wp=os.path.join(SP,"rep-wrapped.html");open(wp,"w",encoding="utf-8").write('<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"></head><body>'+open(H+"/out.html",encoding="utf-8").read()+"</body></html>")
  for dark in (False,True):
    c2=b.new_context(viewport={"width":390,"height":844},has_touch=True,is_mobile=True,color_scheme="dark" if dark else "light");c2.add_init_script(MOCK)
    m=c2.new_page();e2=[];m.on("pageerror",lambda e:e2.append(str(e)));m.goto("file://"+wp);m.wait_for_timeout(300)
    ck(m.evaluate("document.documentElement.scrollWidth")<=390,"sin scroll horizontal")
    m.screenshot(path=SP+f"/rep-home-{'d' if dark else 'l'}.png",full_page=True)
    m.tap("#go");m.tap("#qcard .opt >> nth=0");ck(m.locator("#qcard .fb").count()==0,"primer toque marca");m.tap("#qcard .opt >> nth=0");ck(m.locator("#qcard .fb").count()==1,"segundo confirma")
    ck(m.evaluate("document.documentElement.scrollWidth")<=390,"sin scroll horizontal en pregunta")
    m.screenshot(path=SP+f"/rep-q-{'d' if dark else 'l'}.png")
    ck(not e2,"errs movil %s"%e2);c2.close()
  b.close()
print(ok,"ok")
