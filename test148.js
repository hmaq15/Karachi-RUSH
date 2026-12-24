const assert=require('assert')
const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs')
let gpu=process.argv[3]=='gpu',code=fs.readFileSync(process.argv[2],'utf8').split('<script>').pop().split('</script>')[0]
const fake=new Proxy(function(){return fake},{get:(o,k)=>k===Symbol.toPrimitive?()=>1:k==='then'?undefined:k in o?o[k]:fake});
fake.uniformMatrix4fv=(u,b,m)=>assert(m.every(Number.isFinite),"invalid matrix");fake.bufferData=(t,a)=>{if(a?.every&&!a.every(Number.isFinite)){let i=a.findIndex(x=>!Number.isFinite(x));console.log(i,i%8,a.slice(i-i%8,i-i%8+8))}if(a?.every)assert(a.every(Number.isFinite),"invalid buffer")}
let canvas=createCanvas(1100,620),get=canvas.getContext.bind(canvas);canvas.getContext=k=>k==='webgl'?(gpu?fake:null):get(k);canvas.style={};canvas.focus=canvas.addEventListener=()=>{}
let ui={mini0:createCanvas(220,220),mini1:createCanvas(220,220),game:canvas,map:createCanvas(368,368),overview:createCanvas(960,960),speedfx:createCanvas(640,360)}
Object.values(ui).forEach(c=>{c.style={};c.parentElement={classList:fake}})
let doc={querySelector:()=>({}),getElementById:id=>ui[id]??={addEventListener:fake,classList:fake,style:{},focus:fake,parentElement:fake},createElement:()=>createCanvas(128,128)}
let win={addEventListener:fake,location:{search:''}}
let time=()=>performance.now(),t=time()
new Function('window','document','innerWidth','innerHeight','requestAnimationFrame','addEventListener','location',code.replace('reset();mapStatic();','window.get=()=>({trips,money,fareTime,fareState,countdown,pickup,destination,limit148,meters148,quote148,stops148,modal,dist,mission,goChase,updateHUD,start,update,train,localKey,match,step,slots,use147,cycle147,collect147,active147,duration147,nearby147,drive147,runTime,damage:hp,roofAt,hit,bank147,drift,AIR,skids,pickupStep,pickups,controls,assigned,launch2,split,dualHUD,frame,basis,home,each,lobby,resume,hit,opts,fly,phase,boost,nos,player,lab,render,player,keys,along,drawMap,updateHUD,course,mission,activeTiles,overview,roadRoute,destinations,triangles,draws,rider,collides,edges,ramps,navRoute,phase,recover,nearestRoad});reset();mapStatic();'))(win,doc,1360,765,()=>{},()=>{},win.location)
for(let id of ["bump","airRace","doubleTest","damage2","moon2","layout","minutes"])doc.getElementById(id);let G=win.get,g=G(),pads=[],tm=1
win.navigator={getGamepads:()=>pads}
for(let id of ['garage','settings'])Object.assign(doc.getElementById(id),{showModal(){this.open=true},close(){this.open=false}})
g.start("chase"); console.log(G().stops148.length,G().pickup,G().destination)
let recent=[],earn=0
for(let i=0;i<500;i++){
 let s=G(),p=s.player
 for(let v of [s.pickup,s.destination]){
  assert(!recent.includes(v));recent.push(v);if(recent.length>16)recent.shift()
  assert(!s.collides(v.x,v.z,2))
 }
 let prev=s.pickup,len=0
 for(let a of s.roadRoute(prev,s.destination)){len+=s.dist(prev,a);prev=a}
 assert.equal(s.quote148,Math.round(400+len*.65));assert.equal(s.limit148,Math.ceil(len/24*1.15+8))
 s.mission(500);assert.equal(G().fareTime,0)
 Object.assign(p,s.pickup);p.vx=7;s.mission(.01);assert.equal(G().fareState,'pickup')
 p.vx=0;s.mission(.01);assert.equal(G().fareState,'deliver')
 if(!i){s.drawMap();s.updateHUD();s.overview();s.modal(false);s.update(1);assert.equal(G().fareTime,0);s.resume()}
 s.mission(s.limit148-.5);s.updateHUD();assert.equal(ui.time148.textContent,'0∶01')
 Object.assign(p,s.destination);s.mission(.05);earn+=s.quote148
 assert.equal(G().money,earn);assert.equal(G().trips,i+1);assert.equal(G().fareState,'pickup')
}
Object.assign(G().player,G().pickup);g.mission(.01);g.mission(G().limit148);assert.equal(G().phase,'over');assert.equal(G().money,earn);assert.equal(ui.modalTitle.textContent,"Time ran out")
g.start('chase');assert.equal(G().money,0);G().keys.ArrowUp=true;g.update(.016);g.goChase(5);assert(G().rider.active)
for(let i=0;i<40;i++){Object.assign(G().rider,{x:G().player.x,z:G().player.z});g.goChase(.016)}
assert.equal(G().phase,'burn');g.update(5);assert.equal(G().phase,'over')
g.start('free');g.updateHUD();assert.equal(ui.ride148.style.display,'none')
console.log('500 dispatches, payments, pause, timeout, capture, free passed')
