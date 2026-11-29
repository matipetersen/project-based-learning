from playwright.sync_api import sync_playwright
MOCK="""window.__store=window.__store||{};window.claude={use:async(n)=>{if(n!=='db')return null;return{collection:()=>({doc:id=>({set:async r=>{localStorage.setItem('mk_'+id,JSON.stringify(r))}}),onSnapshot:(cb,er)=>{setTimeout(()=>{const ds=Object.keys(localStorage).filter(k=>k.startsWith('mk_')).map(k=>({data:()=>JSON.parse(localStorage[k])}));cb({docs:ds,size:ds.length,empty:!ds.length})},300)}})}}}"""
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':800});pg=c.new_page();e=[]
    pg.on("pageerror",lambda x:e.append(str(x)))
    pg.add_init_script(MOCK)
    pg.goto("file://"+__import__("os").path.abspath("out.html"));pg.wait_for_timeout(600)
    pg.evaluate("save({cid:'l:fisher:3',kind:'lesson',topic:'x',title:'t',correct:true,firstTry:true,answer:'fisher',xp:100,at:Date.now(),score:3})")
    pg.wait_for_timeout(200)
    pg2=c.new_page();pg2.add_init_script(MOCK);pg2.on("pageerror",lambda x:e.append(str(x)))
    pg2.goto("file://"+__import__("os").path.abspath("out.html"));pg2.wait_for_timeout(900)
    print(pg2.inner_text("main")[:120].replace("\n"," "),pg2.inner_text("#xp"),e)
