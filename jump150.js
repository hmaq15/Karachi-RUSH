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
new Function('window','document','innerWidth','innerHeight','requestAnimationFrame','addEventListener','location',code.replace('reset();mapStatic();','window.get=()=>({cfg,start,update,train,localKey,match,step,slots,use147,cycle147,collect147,active147,duration147,nearby147,drive147,runTime,damage:hp,roofAt,hit,bank147,drift,AIR,skids,pickupStep,pickups,controls,assigned,launch2,split,dualHUD,frame,basis,home,each,lobby,resume,hit,opts,fly,phase,boost,nos,player,lab,render,player,keys,along,drawMap,updateHUD,course,mission,activeTiles,overview,roadRoute,destinations,triangles,draws,rider,collides,edges,ramps,navRoute,phase,recover,nearestRoad});reset();mapStatic();'))(win,doc,1360,765,()=>{},()=>{},win.location)
for(let id of ["bump","airRace","doubleTest","damage2","moon2","layout","minutes"])doc.getElementById(id);let G=win.get,g=G(),pads=[],tm=1
win.navigator={getGamepads:()=>pads}
for(let id of ['garage','settings'])Object.assign(doc.getElementById(id),{showModal(){this.open=true},close(){this.open=false}})
function make(i){return {index:i,id:'DualShock',mapping:'standard',buttons:Array.from({length:18},()=>({value:0})),axes:[0,0,0,0]}}
pads=[make(0)]
for(let fps of [20,30,60])for(let ms of [180,200,220]){
 g.start('free');G().cfg.tap=ms
 function tick(down){pads[0].buttons[0].value=+down;g.controls(tm+=1000/fps);for(let i=0;i<60/fps;i++)g.step(1/60)}
 tick(false);for(let k=0;k<Math.floor(.15*fps);k++)tick(true);tick(false)
 assert(G().player.vy>7);for(let k=0;k<fps*.3;k++)tick(true);assert(G().boost);tick(false);assert(!G().boost)
 tick(true);tick(false);assert(G().player.vy>7)
}
console.log('Tap, hold, release and air jump OK')
