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
new Function('window','document','innerWidth','innerHeight','requestAnimationFrame','addEventListener','location',code.replace('reset();mapStatic();','window.get=()=>({hunt,camMode,sample151,cfg,start,update,train,localKey,match,step,slots,use147,cycle147,collect147,active147,duration147,nearby147,drive147,runTime,damage:hp,roofAt,hit,bank147,drift,AIR,skids,pickupStep,pickups,controls,assigned,launch2,split,dualHUD,frame,basis,home,each,lobby,resume,hit,opts,fly,phase,boost,nos,player,lab,render,player,keys,along,drawMap,updateHUD,course,mission,activeTiles,overview,roadRoute,destinations,triangles,draws,rider,collides,edges,ramps,navRoute,phase,recover,nearestRoad});reset();mapStatic();'))(win,doc,1360,765,()=>{},()=>{},win.location)
for(let id of ["bump","airRace","doubleTest","damage2","moon2","layout","minutes"])doc.getElementById(id);let G=win.get,g=G(),pads=[],tm=1
win.navigator={getGamepads:()=>pads}
for(let id of ['garage','settings'])Object.assign(doc.getElementById(id),{showModal(){this.open=true},close(){this.open=false}})
function make(i){return {index:i,id:'DualShock',mapping:'standard',buttons:Array.from({length:18},()=>({value:0})),axes:[0,0,0,0]}}
for(let raw of [false,true,'nonstandard'])for(let fps of [20,30,60]){
 let d=make(0);pads=[d];if(raw){d.mapping='';d.axes.push(0,0)}
 let cross=raw===true?1:0
 const btn=(i,v)=>d.buttons[i].value=v;
 function tick(n=1){while(n--){tm+=1000/fps;g.controls(tm);for(let j=0;j<60/fps;j++)g.step(1/60)}}
 g.start("chase");G().cfg.face=raw===true?'raw':'standard';G().cfg.instant=false;G().cfg.tap=110;tick()
 btn(7,1);btn(cross,1);tick(Math.floor(.09*fps));btn(cross,0);tick();assert(G().player.vy>8)
 btn(cross,1);tick(Math.ceil(fps*.19));assert(G().boost);btn(cross,0);tick();assert(!G().boost)
 g.start('chase');tick();let s=G(),p=s.player;btn(cross,1);s.sample151(p,s.cfg,d,tm+2);btn(cross,0);s.sample151(p,s.cfg,d,tm+9);tick();assert(p.vy>7)
 tick(5*fps);let h=G().hunt,cam=G().camMode;h.gun=0;h.aim=p.yaw;btn(3,1);tick(7);assert(h.shots===1);assert(G().player.speed>0)
 btn(3,0);tick();btn(10,1);tick();assert.equal(h.shots,1);btn(10,0);h.gun=1;h.end=100;btn(3,1);tick(fps);assert(h.shots>4);btn(3,0);btn(11,1);tick();assert.equal(G().camMode,(cam+1)%3)
 btn(11,0);tick();btn(8,1);btn(11,1);tick();assert(!h.lock)
 btn(11,0);btn(8,0);btn(7,0);tick()
 g.start('free');G().cfg.instant=true;tick();btn(cross,1);tick();assert(G().player.vy>7);btn(8,1);tick();assert(G().boost);btn(8,0);tick();assert(!G().boost)
 console.log(raw===true?'Raw':raw?'Nonstandard metadata':'Standard',fps,'OK')
}
let d=make(0);pads=[d];
function b(i,v){d.buttons[i].value=v}
function tick(n=1){while(n--){g.controls(tm+=1000/60);g.step(1/60)}}
function fresh(){d.axes.fill(0);for(let i=0;i<18;i++)b(i,0);g.start('chase');G().cfg.face='standard';G().cfg.instant=false;tick()}
function tap(i){b(i,1);tick(3);b(i,0);tick()}
function cross(){tap(0);assert(G().player.vy>6)}
fresh();b(7,1);b(5,1);d.axes[0]=.6;b(3,1);cross();b(5,0);b(0,1);tick(12);assert(G().boost);b(0,0);tick();assert(!G().boost);b(3,0);
fresh();tap(9);assert.equal(G().phase,'pause');tap(9);assert.equal(G().phase,'run');cross();
fresh();tap(12);tap(12);tick();cross();
fresh();g.recover();tick();cross();
fresh();let p=G().player;p.pack=[3];tap(1);cross();b(0,1);b(7,1);tick(12);assert(G().boost);b(0,0);tick();assert(!G().boost);
fresh();tap(0);let vy=G().player.vy;tick(3);tap(0);assert(G().player.flight&&G().player.vy>vy);
console.log('Pause/map/recovery, drift+fire+Cross, repeated aerial Cross and active flight power passed')
