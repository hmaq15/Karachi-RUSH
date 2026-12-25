from pathlib import Path
import base64,json
builds=[]
for name in ['base.html','game/index.html']:
 s=Path(name).read_text().replace('if(l.time<20)return;', '''if(l.time<20)return;
 parent.postMessage({kr:true,samples:l.frames.map(t=>t*1000),draws:l.draw,triangles:l.tri,w:canvas.width,h:canvas.height,renderer:lite?"Canvas":"WebGL",memory:performance.memory?.usedJSHeapSize,steps:Math.round(benchTime*60)},'*');''').replace('player.speed=55;keys.ArrowUp', 'input.fire=u<3;input.x=.16;input.y=.08*Math.sin(t);player.speed=55;keys.ArrowUp').replace('function driveTest(){','''setTimeout(()=>{$("doubleTest").checked=window.name==="split";$("runTest").click()},1000);
function driveTest(){''')
 s=s.replace('<script>', '<script>let rand157=42;Math.random=()=>((rand157=Math.imul(1664525,rand157)+1013904223)>>>0)/4294967296;')
 builds.append(base64.b64encode(s.encode()).decode())
Path('Compare.html').write_text('''<!doctype html><meta charset=utf-8><title>Karachi RUSH • Laptop check</title><style>body{background:#091921;color:white;font:16px system-ui;margin:2vh 4vw}button,a{background:#ffcc51;color:#082131;border:0;border-radius:8px;padding:12px;font-weight:bold;cursor:pointer}iframe{display:block;width:90vw;height:65vh;border:0;margin-top:12px}pre{color:#9bf5dc;white-space:pre-wrap}</style><h2>Karachi RUSH · Laptop check</h2><p>Plug in your laptop, disconnect gamepads, close other games and keep this tab visible. Each build runs the same scripted drive solo and split-screen. Allow about two minutes.</p><button id="go">Run comparison</button> <a hidden id="save" download="Karachi-Rush-timing.json">Save results</a><pre id="log"></pre><div id="stage"></div><script>
const builds='''+json.dumps(builds)+''';
let results=[],i=0,frame;
go.onclick=()=>{go.disabled=true;save.hidden=true;results=[];i=0;log.textContent="";next()};
function next(){
if(i===4){stage.replaceChildren();save.href=URL.createObjectURL(new Blob([JSON.stringify({browser:navigator.userAgent,results},null,1)],{type:"application/json"}));save.hidden=false;go.disabled=false;log.textContent+="Compare median and p95 within each pair at equal resolution. Repeat three times. Flag increases over 5%.";return}
let mode=i<2?"solo":"split";log.textContent+="1.5."+(6+i%2)+" • "+mode+"  ";
frame=document.createElement("iframe");frame.name=mode;frame.setAttribute("sandbox","allow-scripts");frame.srcdoc=new TextDecoder().decode(Uint8Array.from(atob(builds[i%2]),c=>c.charCodeAt(0)));stage.replaceChildren(frame)}
window.onmessage=e=>{let d=e.data;if(e.source!==frame?.contentWindow||!d?.kr||i>=4)return;
let a=d.samples.slice().sort((a,b)=>a-b),n=a.length,q=p=>+a[Math.floor(n*p)].toFixed(2);
Object.assign(d,{build:"1.5."+(6+i%2),mode:frame.name,median:q(.5),p95:q(.95),p99:q(.99),fps:+(1000*n/a.reduce((a,b)=>a+b)).toFixed(1),stalls:a.filter(t=>t>50).length,avgDraws:d.draws/n,avgTriangles:d.triangles/n});
results.push(d);log.textContent+=d.renderer+" "+d.w+"×"+d.h+"  "+d.fps+" FPS   median "+d.median+" ms   p95 "+d.p95+" ms   p99 "+d.p99+" ms\\n";i++;next()}
</script>''')
