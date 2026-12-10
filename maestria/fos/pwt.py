# Prueba de estrés + recorrido de modos para Desafíos FOS (Chromium real, sin "document" falso).
import os,json,sys
from playwright.sync_api import sync_playwright
HTML=sys.argv[1] if len(sys.argv)>1 else "desafios-fos.html"
URL="file://"+os.path.abspath(HTML);errs=[]
_hp=os.path.join(os.path.dirname(os.path.abspath(__file__)),"historial-game.json")
HIST=json.load(open(_hp)) if os.path.exists(_hp) else []
import datetime as _dt
_t=lambda h,m,s_=30:int(_dt.datetime(2026,11,30,h,m,s_,tzinfo=_dt.timezone.utc).timestamp()*1000)
VOIDREC={"cid":"g:parArb","kind":"calc","topic":"Paridad","title":"Arbitraje por paridad","correct":False,"firstTry":False,"answer":"anulado","xp":-50,"at":_t(18,19)}
KEEPREC={"cid":"g:parArb","kind":"calc","topic":"Paridad","title":"Arbitraje por paridad","correct":False,"firstTry":False,"answer":"se mantiene","xp":-50,"at":_t(18,25)}
HIST=HIST+[VOIDREC,KEEPREC]  # historial real: local, fuera de git
# Adaptador con la forma que documenta el runtime: {docs,size,empty,docChanges()} y SIN metadata.
MOCK="""window.__H=%s;window.claude={use:async n=>{if(n!=='db')return null;const K='mkfos';const rd=()=>{try{return JSON.parse(localStorage.getItem(K)||'null')}catch(e){return null}};if(!rd())localStorage.setItem(K,JSON.stringify(window.__H));const subs=[];
 const snap=()=>{const a=rd();const docs=a.map((r,i)=>({id:'d'+i,exists:true,data:()=>r}));return{docs,size:docs.length,empty:!docs.length,docChanges:()=>[]}};
 return{collection:()=>({add:async r=>{const a=rd();a.push(r);localStorage.setItem(K,JSON.stringify(a));subs.forEach(cb=>cb(snap()))},onSnapshot:(cb,er)=>{subs.push(cb);setTimeout(()=>cb(snap()),200);return()=>{}}})}}};"""%json.dumps(HIST)
STRESS=r"""()=>{const bad=[];const F=(...a)=>{if(bad.length<30)bad.push(a.join(' '))};const txt=s=>/NaN|undefined|Infinity/.test(s);
 const one=q=>{if(!q||!q.opts)return F('mc sin opts',q&&q.title);if(q.opts.length<3)F('mc <3',q.title);if(q.opts.filter(o=>o.err===null).length!==1)F('mc ≠1 correcta',q.title);if(new Set(q.opts.map(o=>o.s)).size!==q.opts.length)F('mc dup',q.title);if(txt((q.q||'')+(q.exp||'')+q.opts.map(o=>o.s).join('|')))F('mc texto',q.title)};
 for(const [k,g] of Object.entries(G))for(let i=0;i<1500;i++){const I=g.gen();if(!I.steps||!I.steps.length)F('G vacío',k);I.steps.forEach((s,j)=>{if(s.opts){if(!(s.c>=0&&s.c<s.opts.length))F('G opt',k,j)}else if(typeof s.a!=='number'||!isFinite(s.a))F('G NaN',k,j)});if(txt(I.ctx+I.exp+I.steps.map(s=>s.l+(s.h||'')).join('')))F('G texto',k)}
 for(const k of Object.keys(MCB))for(let i=0;i<1500;i++)one(MCB[k]());
 ARB.forEach(a=>{for(let i=0;i<500;i++){const x=a.gen();if(txt(JSON.stringify(x)))F('ARB',a.id)}});
 LESSONS.forEach(L=>(L.q||[]).forEach((q,j)=>{for(let i=0;i<200;i++)one(typeof q==='function'?q():q)}));
 for(let i=0;i<200;i++){const X=buildFinal();if(X.length!==30)F('final len',X.length);if(X.filter(q=>q.kind==='p').length!==15)F('final 15p');X.forEach(one)}
 GQ.forEach(q=>one(mcGQ(q)));
 // Banco de clases (80 preguntas): 4 opciones, 1 correcta, sin duplicados, tema válido; simulacro del banco
 if(BANK.length!==150)F('BANK 150',BANK.length);if(new Set(BANK.map(q=>q.id)).size!==150)F('BANK ids');if(BANK.filter(q=>!q.clase&&!q.src).length!==40)F('modelo 40');{const E=BANK.filter(q=>q.src==='EJ');if(E.length!==30||E.map(q=>'abcd'[q.opts.findIndex(o=>o.err===null)]).join('')!=='dcdccbbcacabacacdbcdddacccadca')F('ejecutiva')}{const K='BCADCADBCBECADBAECBDCADAEBDCBDBCDBACBDAC';BANK.filter(q=>!q.clase&&!q.src).forEach((q,i)=>{if('ABCDE'[q.opts.findIndex(o=>o.err===null)]!==K[i])F('clave modelo',i+1)})}
 BANK.forEach(q=>{one({...bkMC(q),title:q.id});if(q.opts.length<4||q.opts.length>5)F('bk 4-5',q.id);if(!TOPX.includes(q.t))F('bk tema',q.id,q.t)});
 for(let i=0;i<200;i++){const X=buildBank30();if(X.length!==30||X.filter(q=>q.kind==='p').length!==15)F('bank30');if(new Set(X.map(q=>q.q)).size!==30)F('bank30 dup');X.forEach(one)}
 {const X=buildFinal();if(X.filter(q=>/^(Clase \d|Modelo del profe|Final Ejecutiva)/.test(q.title)).length!==8)F('final sin 8 del banco')}
 {const X=buildOpc(15);if(X.filter(q=>/^(Clase \d|Modelo del profe|Final Ejecutiva)/.test(q.title)).length!==5)F('opc sin 5 del banco')}
 // Guía de Opciones: banco fijo, teoría y generadores nuevos (con recálculo independiente)
 [...OPG,...OPT].forEach(q=>{if(q.opts.length!==4)F('guía opts',q.title);if(q.opts.filter(o=>o.err===null).length!==1)F('guía una correcta',q.title);if(new Set(q.opts.map(o=>o.s)).size!==4)F('guía dup',q.title)});
 if(OPG.length!==13)F('OPG 13',OPG.length);
 const ok_=q=>q.opts.find(o=>o.err===null).s;
 for(let i=0;i<3000;i++){
  let q=MCB.opRepl(),x=q.x,pay=v=>x.typ==="call"?Math.max(v-x.K,0):Math.max(x.K-v,0),D=(pay(x.Su)-pay(x.Sd))/(x.Su-x.Sd),B=(pay(x.Sd)-D*x.Sd)/x.Rr;
  if(!ok_(q).includes(f(Math.abs(D)))||!ok_(q).includes(B<0?"endeudarse":"prestar")||!ok_(q).startsWith(D>=0?"Comprar":"Vender"))F('opRepl',ok_(q),D,B);
  q=MCB.opTwo();x=q.x;if(x.viol){if(!ok_(q).startsWith("No se puede"))F('opTwo viol')}else{const p=(x.Rr-x.d)/(x.u-x.d),py=v=>x.typ==="call"?Math.max(v-100,0):Math.max(100-v,0);let V=0;for(let k=0;k<=2;k++){const c=[1,2,1][k];V+=c*Math.pow(p,2-k)*Math.pow(1-p,k)*py(100*Math.pow(x.u,2-k)*Math.pow(x.d,k))}V/=x.Rr*x.Rr;if(ok_(q)!==f(V))F('opTwo',ok_(q),V)}
  q=MCB.opIns();x=q.x;const A=x.typ==="put"?x.pr-(x.K-x.S)+x.K*(1-Math.exp(-x.r*x.T)):x.pr-(x.S-x.K)-x.K*(1-Math.exp(-x.r*x.T));if(ok_(q)!==f(A))F('opIns',ok_(q),A);if(!(A>0))F('opIns A>0',A);
  q=MCB.opPutBound();x=q.x;if((x.Pp<x.lb)!==x.arb||!(x.Pp>0))F('opPutBound',x);if(ok_(q).startsWith("No")===x.arb)F('opPutBound ok',ok_(q));
  q=MCB.opCallBound();x=q.x;if((x.C<x.lb)!==x.arb||!(x.C>0))F('opCallBound',x);if(ok_(q).startsWith("No")===x.arb)F('opCallBound ok',ok_(q));
  q=MCB.opNoArb();x=q.x;const c=x.Rr>=x.u?"alto":x.Rr<=x.d?"bajo":"ok";if(c!==x.c)F('opNoArb',x);
  q=MCB.opATM();x=q.x;const cp=x.c==="div"?(-1):x.c==="cero"?0:1;if(ok_(q)!==(cp>0?"El call vale más que el put":cp<0?"El put vale más que el call":"El call vale lo mismo que el put"))F('opATM',x)}
 for(let i=0;i<1500;i++){const I=G.binDiv.gen(),x=I.x;if(x.C0<x.C0e-1e-9)F('binDiv americana < europea');if(I.steps[3].c!==(x.exU>x.contU?0:1))F('binDiv decisión');if(Math.abs(I.steps[4].a-x.C0)>1e-9)F('binDiv C0')}
 for(let i=0;i<300;i++){const X=buildOpc(15);if(X.length!==15)F('buildOpc len',X.length);X.forEach(one)}
 // parArb: el call y el put cotizan positivos y el diagnóstico de arbitraje es coherente (5.000 corridas)
 {let neg=0;for(let i=0;i<5000;i++){const I=G.parArb.gen(),m=I.ctx.match(/Call (\S+) y put (\S+?)\.$/);if(!m){F('parArb ctx',I.ctx);continue}
  const C=num(m[1]),Pp=num(m[2]),fair=I.steps[1].a,gap=(C-Pp)-fair;
  if(!(C>0)||!(Pp>0)){neg++;if(neg<4)F('parArb precio no positivo',I.ctx)}
  if(I.steps[2].c!==(gap>0?0:1))F('parArb lado caro',I.ctx);if(Math.abs(Math.abs(gap)-I.steps[3].a)>0.011)F('parArb ganancia',I.ctx,gap,I.steps[3].a)}
  if(neg)F('parArb: precios no positivos en',neg,'de 5000')}
 // binSys: el sistema da lo mismo que el atajo con p, y Δ está entre −1 y 1
 for(let i=0;i<3000;i++){const I=G.binSys.gen(),a=I.steps.map(x=>x.a),Rr=+I.ctx.match(/R = ([\d,]+)/)[1].replace(",",".");
  if(Math.abs(a[4]-(a[2]*100+a[3]))>1e-6)F('binSys precio ≠ Δ·S + B');if(Math.abs(a[2])>1+1e-9)F('binSys |Δ| > 1',a[2]);
  if(Math.abs(a[4]-(a[5]*a[0]+(1-a[5])*a[1])/Rr)>1e-6)F('binSys sistema ≠ atajo con p',a[4],(a[5]*a[0]+(1-a[5])*a[1])/Rr)}
 // revState: Leitner derivado del log
 {const D=864e5,t0=new Date(2026,10,20,12).getTime(),r=(c,at,ok)=>({cid:c==='a'?B[0].id:c,kind:'build',topic:'CDS',title:c,correct:ok,firstTry:ok,answer:'',xp:0,at});
  const E=(n,got,exp)=>{if(JSON.stringify(got)!==JSON.stringify(exp))F('rev',n,JSON.stringify(got),'≠',JSON.stringify(exp))};
  const st=(L,now)=>{const x=revState(L,now);return Object.keys(x).sort().map(k=>(k===B[0].id?'a':k)+':'+x[k].box+':'+(x[k].ready?1:0))};
  E('sin errores',st([r('a',t0,true)],t0+D),[]);
  E('error → listo ya',st([r('a',t0,false)],t0+60e3),['a:0:1']);
  E('acierto mismo día → espera',st([r('a',t0,false),r('a',t0+3600e3,true)],t0+7200e3),['a:1:0']);
  E('al día siguiente → listo',st([r('a',t0,false),r('a',t0+3600e3,true)],t0+D),['a:1:1']);
  E('2 aciertos mismo día no sacan',st([r('a',t0,false),r('a',t0+3600e3,true),r('a',t0+7200e3,true)],t0+8000e3),['a:1:0']);
  E('2.º acierto otro día → sale',st([r('a',t0,false),r('a',t0+3600e3,true),r('a',t0+D,true)],t0+D+60e3),[]);
  E('re-falla → vuelve a 0',st([r('a',t0,false),r('a',t0+3600e3,true),r('a',t0+D,false)],t0+D+60e3),['a:0:1']);
  E('error de hace 15 días no entra',st([r('a',t0,false)],t0+15*D),[]);
  E('rapid/lesson no entran',st([{...r('a',t0,false),kind:'rapid'},{...r('a',t0,false),kind:'lesson'}],t0+60e3),[]);
  E('ids viejos no entran',st([{...r('a',t0,false),cid:'c9'}],t0+60e3),[]);
 }
 return bad}"""
with sync_playwright() as p:
    b=p.chromium.launch()
    pg=b.new_page();pg.on("pageerror",lambda x:errs.append("JS "+str(x)));pg.goto(URL);pg.wait_for_timeout(300)
    r=pg.evaluate(STRESS);print("estrés:", "OK" if not r else r);errs+=["estrés "+x for x in r];pg.close()
    for w in (390,1000):
        ctx=b.new_context(viewport={'width':w,'height':900});pg=ctx.new_page();pg.add_init_script(MOCK)
        pg.on("pageerror",lambda x:errs.append(f"JS {w} "+str(x)));pg.on("console",lambda m:errs.append(f"console {w} "+m.text) if m.type=="error" else None)
        pg.goto(URL);pg.wait_for_timeout(900)
        n=pg.evaluate("log.length");print(w,"historial cargado:",n)
        if pg.evaluate("log.some(r=>r.answer==='anulado')"):errs.append(f"{w} el registro anulado sigue en el historial")
        if not pg.evaluate("log.some(r=>r.answer==='se mantiene')"):errs.append(f"{w} se anuló un registro que no correspondía")
        if pg.evaluate("isVoid({cid:'g:parArb',at:Date.UTC(2026,10,30,18,20),xp:-50})||isVoid({cid:'g:parF',at:Date.UTC(2026,10,30,18,19,30),xp:-50})||isVoid({cid:'g:parArb',at:Date.UTC(2026,10,30,18,19,30),xp:-30})"):errs.append(f"{w} isVoid demasiado amplio")
        if n<len(HIST)-1:errs.append(f"{w} historial no cargó ({n}/{len(HIST)})")
        pg.click("#tab-play")
        for m in pg.eval_on_selector_all(".mode","e=>e.map(x=>x.dataset.m)"):
            pg.click(f'.mode[data-m="{m}"]');pg.wait_for_timeout(150)
            sw=pg.evaluate("document.documentElement.scrollWidth")
            if sw>w:errs.append(f"{w} {m} scroll horizontal {sw}")
            if not pg.inner_text("#card").strip():errs.append(f"{w} {m} tarjeta vacía")
        pg.click('.mode[data-m="rev"]');pg.wait_for_timeout(150);rv=pg.inner_text("#rev-btn");nt=pg.inner_text("#pool-note");print(w,"repaso:",rv,"|",nt)
        if rv.split("(")[-1].rstrip(")")!=nt.split(" ")[0]:errs.append(f"{w} contador ≠ pool: {rv} / {nt}")
        if HIST:
            n0=pg.evaluate("revDue().length");pg.evaluate("award(cur,true,true,'test')");pg.wait_for_timeout(100)
            n1=pg.evaluate("revDue().length");tt=pg.inner_text("#toast")
            if n1!=n0-1 or not ("Vuelve mañana" in tt or "Fuera del repaso" in tt):errs.append(f"{w} acierto en repaso: {n0}->{n1} toast={tt!r}")
            if "(%d)"%pg.evaluate("pool().length") not in pg.inner_text("#rev-btn"):errs.append(f"{w} etiqueta no se actualizó")
        if HIST and "(0)" in rv:errs.append(f"{w} repaso vacío con historial real")
        pg.click("#tab-learn");pg.wait_for_timeout(100)
        if HIST and pg.get_by_role("button",name="Repasar ahora").count()!=1:errs.append(f"{w} falta aviso de repaso en Aprender")
        if HIST:
            pg.get_by_role("button",name="Repasar ahora").click();pg.wait_for_timeout(150)
            if pg.get_attribute('.mode[data-m="rev"]',"aria-pressed")!="true":errs.append(f"{w} Repasar ahora no abre el modo")
            pg.click("#tab-learn");pg.wait_for_timeout(100)
        if pg.evaluate("document.documentElement.scrollWidth")>w:errs.append(f"{w} learn scroll horizontal")
        # L13 con el método del sistema
        i13=pg.evaluate("LESSONS.findIndex(L=>L.id==='L13')");pg.evaluate(f"setTab('learn');renderLesson({i13})");pg.wait_for_timeout(80)
        tx=pg.inner_text("#learn")
        if "conciliación" not in tx or "Restando (B·R se cancela)" not in tx:errs.append(f"{w} L13 sin el método del sistema")
        if pg.evaluate("LESSONS[%d].g[0]"%0 if False else f"LESSONS[{i13}].g[0]")!="binSys":errs.append(f"{w} L13 no arranca con binSys")
        fig=pg.locator("figure.vz").first
        for _ in range(4):fig.locator("button").click();pg.wait_for_timeout(30)
        ft=fig.inner_text()
        if "Mismo número" not in ft or fig.locator("button").is_visible():errs.append(f"{w} árbol paso a paso: {ft[-200:]}")
        if pg.evaluate("document.documentElement.scrollWidth")>w:errs.append(f"{w} L13 scroll horizontal")
        if w==390:fig.screenshot(path="l13.png")
        # Simulacro con el formato de la guía: «No sabe/no contesta», notas con descuento y contrafáctico
        if w==390:
            pg.click("#tab-play");pg.click('.mode[data-m="exam"]');pg.wait_for_timeout(100)
            pg.click("#card button:has-text('Opciones (Parte 2)')");pg.wait_for_timeout(100)
            plan=["ns","bad","bad"]+["ok"]*12
            for i,act in enumerate(plan):
                ex=pg.locator("#card .exo");cnt=ex.count()
                if ex.nth(cnt-1).inner_text().split(") ",1)[1]!="No sabe / no contesta":errs.append(f"{w} última opción no es NS/NC")
                if act=="ns":ex.nth(cnt-1).click();pg.click("#card button:has-text('Confirmar: no contesto')")
                else:
                    k=pg.evaluate(f"window.__exq[{i}].opts.findIndex(o=>o.err{'===' if act=='ok' else '!=='}null)")
                    ex.nth(k).click();pg.click("#card button:has-text('Responder · "+("Dudo" if act=="bad" else "Seguro")+"')")
                pg.wait_for_timeout(30)
            g=pg.inner_text("#card .exgrades")
            # 12 bien, 2 mal, 1 en blanco de 15: sin descuento 8,0; −¼: (12 − 0,5)/15×10 = 7,7; −⅓: 7,6. Contrafáctico: las 2 «Dudo» en blanco → 8,0.
            for want in ("sin descuento 8,0","con −¼ por incorrecta 7,7","con −⅓ 7,6","Bien 12, mal 2, sin contestar 1","con −¼ tendrías 8,0 (te convenía dejarlas)"):
                if want not in g:errs.append(f"{w} notas: falta «{want}» en {g[:300]}")
            if pg.evaluate("log.filter(r=>r.kind==='exam').slice(-1)[0].title")!="Opciones, formato guía (15)":errs.append(f"{w} registro del simulacro")
                # Puente Aprender → Desafíos
        if HIST:
            lt=sorted(pg.evaluate("[...learnedTopics()]"));print(w,"temas aprendidos:",lt)
            if lt!=sorted(["Forwards","Futuros","ROFEX","Tasas"]):errs.append(f"{w} temas aprendidos {lt}")
            pg.click("#tab-play");pg.click('.mode[data-m="mix"]');pg.wait_for_timeout(100)
            tps=set(pg.evaluate("pool().map(x=>x.t)"))
            if not tps<=set(lt):errs.append(f"{w} el filtro deja pasar {tps-set(lt)}")
            pg.uncheck("#f-learned");pg.wait_for_timeout(100)
            if len(set(pg.evaluate("pool().map(x=>x.t)")))<=len(lt):errs.append(f"{w} destildar no amplía el pool")
            pg.check("#f-learned");pg.wait_for_timeout(100)
            pg.select_option("#f-topic","CDS");pg.wait_for_timeout(100)
            if "todavía no tiene lección" not in pg.inner_text("#card"):errs.append(f"{w} mensaje de tema sin lección")
            pg.select_option("#f-topic","");pg.wait_for_timeout(100)
            # hoja de fórmulas: abrirla quita el primer intento
            for _ in range(10):
                if pg.locator("#card .fbtn").count():break
                pg.evaluate("show(pick())")
            pg.click("#card .fbtn");pg.wait_for_timeout(50)
            if pg.locator("#card .fsheet li").count()<2:errs.append(f"{w} hoja de fórmulas vacía")
            pg.evaluate("award(cur,true,true,'peek')")
            if pg.evaluate("log[log.length-1].firstTry")!=False:errs.append(f"{w} la hoja no quitó el primer intento")
            # puente de 5 desafíos sobre Futuros
            pg.evaluate("startBridge(LESSONS[2])");pg.wait_for_timeout(100)
            nt=pg.inner_text("#pool-note")
            if not nt.startswith("Puente de Futuros: 0 de 5"):errs.append(f"{w} nota del puente: {nt}")
            if set(pg.evaluate("pool().map(x=>x.t)"))!={"Futuros"}:errs.append(f"{w} el puente no filtra el tema")
            for i in range(5):pg.evaluate("show(pick());award(cur,true,true,'puente')")
            pg.wait_for_timeout(150);tt=pg.inner_text("#toast")
            if "Puente de Futuros completo: 5 de 5" not in tt or pg.evaluate("bridge")!=None:errs.append(f"{w} cierre del puente: {tt!r}")
            if pg.input_value("#f-topic")!="":errs.append(f"{w} tras el puente no vuelve a todos los temas")
            if pg.evaluate("document.documentElement.scrollWidth")>w:errs.append(f"{w} desafíos scroll horizontal")
            if w==390:pg.screenshot(path="b390.png")
        # Banco de clases: secuencial, registra kind bank, la fallada entra al repaso
        pg.click("#tab-play");pg.click('.mode[data-m="bank"]');pg.wait_for_timeout(120)
        nt=pg.inner_text("#pool-note")
        if "de 150" not in nt:errs.append(f"{w} nota del banco: {nt}")
        id0=pg.evaluate("cur.id")
        if id0!="bk:m1" and not HIST:errs.append(f"{w} el banco no arranca por la primera: {id0}")
        pg.locator("#card .conf button").first.click()
        k=pg.evaluate("[...document.querySelectorAll('#card .exo')].findIndex(b=>cur.opts.find(o=>o.err===null).s===b.textContent.slice(3))")
        pg.locator("#card .exo").nth(k).click();pg.wait_for_timeout(80)
        r=pg.evaluate("log[log.length-1]")
        if r["kind"]!="bank" or r["cid"]!=id0 or not r["correct"]:errs.append(f"{w} registro del banco {r}")
        if "Correcto" not in pg.inner_text("#card .result"):errs.append(f"{w} sin resultado en banco")
        pg.click("#card .result button");pg.wait_for_timeout(80);id1=pg.evaluate("cur.id")
        if id1==id0:errs.append(f"{w} el banco repite la misma")
        pg.locator("#card .conf button").nth(1).click()
        k=pg.evaluate("[...document.querySelectorAll('#card .exo')].findIndex(b=>cur.opts.find(o=>o.err===null).s!==b.textContent.slice(3))")
        pg.locator("#card .exo").nth(k).click();pg.wait_for_timeout(80)
        if pg.evaluate("log[log.length-1].correct")!=False or id1 not in pg.evaluate("revDue()"):errs.append(f"{w} la fallada del banco no entra al repaso")
        if "Correcta:" not in pg.inner_text("#card .result"):errs.append(f"{w} el banco no muestra la correcta")
        if pg.evaluate("document.documentElement.scrollWidth")>w:errs.append(f"{w} banco scroll horizontal")
        if w==390:pg.screenshot(path="bk390.png",full_page=False)
        pg.click('.mode[data-m="exam"]');pg.wait_for_timeout(80);pg.click("#card button:has-text('Banco de clases')");pg.wait_for_timeout(80)
        if pg.evaluate("window.__exq.length")!=30:errs.append(f"{w} simulacro banco")
        # Modelo del profe: 40 en orden, todas bien → 40/40 y nota 10
        pg.click('.mode[data-m="exam"]');pg.wait_for_timeout(80);pg.click("#card button:has-text('Modelo de examen del profe')");pg.wait_for_timeout(80)
        if pg.evaluate("window.__exq.length")!=40 or pg.evaluate("window.__exq[0].q.slice(0,30)")!="Comprás un futuro de dólar con":errs.append(f"{w} modelo orden")
        for i in range(40):
            k=pg.evaluate(f"window.__exq[{i}].opts.findIndex(o=>o.err===null)");pg.locator("#card .exo").nth(k).click();pg.click("#card button:has-text('Responder · Seguro')");pg.wait_for_timeout(15)
        if "40 de 40" not in pg.inner_text("#card") or pg.evaluate("log.filter(r=>r.kind==='exam').slice(-1)[0].title")!="Modelo del profe (40)":errs.append(f"{w} modelo resultado "+pg.inner_text("#card")[:120])
        # Final Ejecutiva: 30 en orden
        pg.click('.mode[data-m="exam"]');pg.wait_for_timeout(80);pg.click("#card button:has-text('Final Ejecutiva')");pg.wait_for_timeout(80)
        if pg.evaluate("window.__exq.length")!=30 or not pg.evaluate("window.__exq[0].q").startswith("Una acción se vende hoy en $100"):errs.append(f"{w} ejecutiva orden")
        for i in range(30):
            k=pg.evaluate(f"window.__exq[{i}].opts.findIndex(o=>o.err===null)");pg.locator("#card .exo").nth(k).click();pg.click("#card button:has-text('Responder · Seguro')");pg.wait_for_timeout(15)
        if "30 de 30" not in pg.inner_text("#card") or pg.evaluate("log.filter(r=>r.kind==='exam').slice(-1)[0].title")!="Final Ejecutiva (30)":errs.append(f"{w} ejecutiva resultado "+pg.inner_text("#card")[:120])
        ctx.close()
    b.close()
print("ERRS",errs)
