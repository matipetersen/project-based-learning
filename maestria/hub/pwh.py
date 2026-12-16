# Recorrido de la app unificada: marcos, colecciones separadas, cambio de materia, persistencia, 390/1000 px.
import os,json
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SK='<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light}body{margin:0}[hidden]{display:none!important}</style></head><body>'
src=open(os.path.join(H,"out","finales-mfin.html"),encoding="utf-8").read()
tmp=os.path.join(H,"out","_test.html");open(tmp,"w",encoding="utf-8").write(SK+src+"</body></html>")
hp=os.path.join(H,"fos","historial-game.json");HIST=json.load(open(hp)) if os.path.exists(hp) else [{"cid":"b1","kind":"build","topic":"CDS","title":"t","correct":False,"firstTry":False,"answer":"","xp":0,"at":1795628338458}]
# Base simulada con la forma del runtime actual (docs, size, empty, docChanges, metadata). Solo en la página principal.
MOCK="""if(window===window.top){window.__seed=%s;const K=c=>'mk_'+c,rd=c=>{try{return JSON.parse(localStorage.getItem(K(c))||'null')}catch(e){return null}},wr=(c,a)=>localStorage.setItem(K(c),JSON.stringify(a));
 if(!rd('fos'))wr('fos',window.__seed);const subs={};const snap=c=>{const a=rd(c)||[];const docs=a.map((r,i)=>({id:r.__id||('d'+i),exists:true,data:()=>r}));return{docs,size:docs.length,empty:!docs.length,docChanges:()=>[],metadata:{fromCache:false,hasPendingWrites:false}}};
 const fire=c=>(subs[c]||[]).forEach(cb=>cb(snap(c)));
 const col=c=>({add:async r=>{const a=rd(c)||[];a.push(r);wr(c,a);fire(c)},doc:id=>({set:async r=>{const a=(rd(c)||[]).filter(x=>x.__id!==id);a.push(Object.assign({},r,{__id:id}));wr(c,a);fire(c)}}),onSnapshot:(cb,er)=>{(subs[c]=subs[c]||[]).push(cb);setTimeout(()=>cb(snap(c)),150);return()=>{}}});
 const db={collection:col,doc:p=>null};window.claude={use:async n=>n==='db'?db:null}}"""%json.dumps(HIST)
URL="file://"+tmp;errs=[];ok=0
def chk(n,c,x=""):
    global ok
    if c:ok+=1
    else:errs.append(n+" → "+str(x))
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,1000):
        ctx=b.new_context(viewport={'width':w,'height':820},timezone_id="America/Argentina/Buenos_Aires");pg=ctx.new_page();pg.add_init_script(MOCK)
        pg.on("pageerror",lambda x:errs.append(f"JS {w} {x}"));pg.on("console",lambda m:errs.append(f"console {w} {m.text}") if m.type=="error" else None)
        pg.goto(URL);pg.wait_for_timeout(1200)
        chk(f"{w} arranca en PyE",pg.get_attribute('[data-s="pye"]',"aria-pressed")=="true")
        pg.click('[data-s="fc"]');pg.wait_for_timeout(1200)
        F=[f for f in pg.frames if f!=pg.main_frame and f.evaluate("typeof FC==='object'")][0]
        chk(f"{w} FC renderiza",F.locator("#v-learn .les").count()==26)
        chk(f"{w} FC conectada",F.evaluate("document.getElementById('sync').textContent").startswith("El progreso se guarda"))
        F.evaluate("FC.save({cid:'fctest',kind:'q',qk:'b:f101',mod:1,topic:'x',correct:true,xp:10})");pg.wait_for_timeout(100)
        chk(f"{w} FC escribe en 'fc'","fctest" in pg.evaluate("JSON.parse(localStorage.getItem('mk_fc')||'[]').map(r=>r.cid)"))
        if w==390:pg.screenshot(path=os.path.join(H,"out","h390f.png"))
        pg.click('[data-s="cf"]');pg.wait_for_timeout(1200)
        C=[f for f in pg.frames if f!=pg.main_frame and f.evaluate("typeof CF==='object'")][0]
        chk(f"{w} CF renderiza",C.locator("#v-learn .les").count()==24)
        C.evaluate("CF.save({cid:'cftest',kind:'q',qk:'b:c101',mod:1,topic:'x',correct:true,xp:10})");pg.wait_for_timeout(100)
        chk(f"{w} CF escribe en 'cf'","cftest" in pg.evaluate("JSON.parse(localStorage.getItem('mk_cf')||'[]').map(r=>r.cid)"))
        chk(f"{w} CF no ve registros de FC",C.evaluate("CF.log.some(r=>r.cid==='fctest')")==False)
        chk(f"{w} FC no ve registros de CF",F.evaluate("FC.log.some(r=>r.cid==='cftest')")==False)
        pg.click('[data-s="pye"]');pg.wait_for_timeout(1200)
        P=[f for f in pg.frames if f!=pg.main_frame and f.evaluate("typeof PYE==='object'")][0]
        chk(f"{w} PyE renderiza",P.locator("#v-learn .les").count()==26)
        chk(f"{w} PyE conectada",P.evaluate("document.getElementById('sync').textContent").startswith("El progreso se guarda"))
        P.evaluate("PYE.save({cid:'pyetest',kind:'q',qk:'b:p101',mod:1,topic:'x',correct:true,xp:10})");pg.wait_for_timeout(100)
        chk(f"{w} PyE escribe en 'pye'","pyetest" in pg.evaluate("JSON.parse(localStorage.getItem('mk_pye')||'[]').map(r=>r.cid)"))
        if w==390:pg.screenshot(path=os.path.join(H,"out","h390p.png"))
        pg.click('[data-s="imc"]');pg.wait_for_timeout(1200)
        I=[f for f in pg.frames if f!=pg.main_frame and f.evaluate("typeof IMC==='object'")][0]
        chk(f"{w} IMC renderiza",I.locator("#v-learn .les").count()==24)
        chk(f"{w} IMC conectada",I.evaluate("document.getElementById('sync').textContent").startswith("El progreso se guarda"))
        I.evaluate("IMC.save({cid:'imctest',kind:'q',qk:'b:x01',mod:6,topic:'CAPM',correct:true,xp:10})");pg.wait_for_timeout(100)
        chk(f"{w} IMC escribe en 'imc'","imctest" in pg.evaluate("JSON.parse(localStorage.getItem('mk_imc')||'[]').map(r=>r.cid)"))
        chk(f"{w} siete materias",pg.locator('#subj button:not([data-s="rep"])').count()==7)
        chk(f"{w} repaso primero",pg.eval_on_selector_all("#subj button","bs=>bs[0].dataset.s")=="rep")
        sw=pg.evaluate("document.documentElement.scrollWidth");chk(f"{w} barra sin scroll",sw<=w,sw)
        chk(f"{w} IMC no ve registros de PyE",I.evaluate("IMC.log.some(r=>r.cid==='pyetest')")==False)
        chk(f"{w} PyE no ve registros de IMC",P.evaluate("PYE.log.some(r=>r.cid==='imctest')")==False)
        pg.click('[data-s="tfi"]');pg.wait_for_timeout(1200)
        T=[f for f in pg.frames if f!=pg.main_frame and f.evaluate("typeof TFI==='object'")][0]
        chk(f"{w} TFI renderiza",T.locator("#v-learn .les").count()==25)
        chk(f"{w} TFI conectada",T.evaluate("document.getElementById('sync').textContent").startswith("El progreso se guarda"))
        T.evaluate("TFI.save({cid:'tfitest',kind:'q',qk:'b:a101',mod:1,topic:'Fisher y tasas',correct:true,xp:10})");pg.wait_for_timeout(100)
        chk(f"{w} TFI escribe en 'tfi'","tfitest" in pg.evaluate("JSON.parse(localStorage.getItem('mk_tfi')||'[]').map(r=>r.cid)"))
        chk(f"{w} IMC no ve registros de TFI",I.evaluate("IMC.log.some(r=>r.cid==='tfitest')")==False)
        chk(f"{w} TFI no ve registros de IMC",T.evaluate("TFI.log.some(r=>r.cid==='imctest')")==False)
        sw=pg.evaluate("document.documentElement.scrollWidth");chk(f"{w} sin scroll horizontal (TFI)",sw<=w,sw)
        if w==390:pg.screenshot(path=os.path.join(H,"out","h390t.png"))
        pg.click('[data-s="val"]');pg.wait_for_timeout(1500)
        fv=pg.frame_locator('iframe[title="Valuación"]')
        chk(f"{w} Valuación renderiza",("Aprender" in fv.locator("#tabs").inner_text()),"")
        V=[f for f in pg.frames if f!=pg.main_frame and f.evaluate("typeof refreshHead==='function'")][0]
        chk(f"{w} Valuación conectada a la base",V.evaluate("dbOk")==True)
        V.evaluate("save({cid:'hubtest1',kind:'train',topic:'Costo de capital',title:'t',correct:true,firstTry:true,answer:'',xp:45,at:Date.now()})")
        pg.wait_for_timeout(100)
        vals=pg.evaluate("JSON.parse(localStorage.getItem('mk_val')||'[]').map(r=>r.cid)")
        chk(f"{w} Valuación escribe en 'val'","hubtest1" in vals,vals)
        chk(f"{w} nada en 'game'",pg.evaluate("localStorage.getItem('mk_game')") is None)
        pg.click('[data-s="fos"]');pg.wait_for_timeout(1200)
        F=[f for f in pg.frames if f!=pg.main_frame and f.evaluate("typeof revState==='function'")][0]
        chk(f"{w} FOS carga su historial desde 'fos'",F.evaluate("log.length")>=len(HIST),F.evaluate("log.length"))
        chk(f"{w} FOS no ve registros de Valuación",F.evaluate("log.some(r=>r.cid==='hubtest1')")==False)
        chk(f"{w} FOS no ve registros de IMC",F.evaluate("log.some(r=>r.cid==='imctest')")==False)
        F.evaluate("setTab('play')");F.evaluate("award(cur||{id:'x',k:'build',t:'CDS',title:'t'},true,true,'hub')");pg.wait_for_timeout(100)
        chk(f"{w} FOS escribe en 'fos'",pg.evaluate("JSON.parse(localStorage.getItem('mk_fos')).some(r=>r.answer==='hub')"))
        chk(f"{w} Valuación no recibe el registro de FOS",V.evaluate("logs.some(r=>r.answer==='hub')")==False)
        chk(f"{w} Valuación sigue viva oculta",V.evaluate("logs.some(r=>r.cid==='hubtest1')"))
        chk(f"{w} hash #fos",pg.evaluate("location.hash")=="#fos")
        sw=pg.evaluate("document.documentElement.scrollWidth");chk(f"{w} sin scroll horizontal",sw<=w,sw)
        fh=pg.evaluate("document.querySelector('iframe[title=FOS]').getBoundingClientRect().height");chk(f"{w} el marco ocupa la pantalla",fh>820-120,fh)
        if w==390:pg.screenshot(path=os.path.join(H,"out","h390.png"))
        pg.reload();pg.wait_for_timeout(4000)
        chk(f"{w} recuerda la materia",pg.get_attribute('[data-s="fos"]',"aria-pressed")=="true")
        def until(fn,ms=10000):
            for _ in range(ms//100):
                try:
                    if fn():return True
                except Exception:pass
                pg.wait_for_timeout(100)
            return False
        chk(f"{w} FOS persiste tras recargar",until(lambda:[f for f in pg.frames if f!=pg.main_frame and f.evaluate("typeof revState==='function'")][0].evaluate("log.some(r=>r.answer==='hub')")))
        pg.click('[data-s="val"]');pg.wait_for_timeout(3000)
        chk(f"{w} Valuación persiste tras recargar",until(lambda:[f for f in pg.frames if f!=pg.main_frame and f.evaluate("typeof refreshHead==='function'")][0].evaluate("logs.some(r=>r.cid==='hubtest1')")))
        if w==390:pg.screenshot(path=os.path.join(H,"out","h390v.png"))
        ctx.close()
    # sin runtime: aviso y apps en modo sin conexión
    pg=b.new_page();pg.on("pageerror",lambda x:errs.append(f"JS sin claude {x}"));pg.goto(URL);pg.wait_for_timeout(11500)
    chk("sin runtime muestra aviso",pg.is_visible("#note"))
    b.close()
os.remove(tmp);print(ok,"ok");print("ERRS",errs)
