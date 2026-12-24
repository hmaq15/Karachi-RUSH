const assert=require('assert')
const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs')
let gpu=process.argv[3]=='gpu',code=fs.readFileSync(process.argv[2],'utf8').split('<script>').pop().split('</script>')[0]
const fake=new Proxy(function(){return fake},{get:(o,k)=>k===Symbol.toPrimitive?()=>1:k==='then'?undefined:k in o?o[k]:fake});
fake.uniformMatrix4fv=(u,b,m)=>assert(m.every(Number.isFinite),"invalid matrix");fake.bufferData=(t,a)=>{if(a?.every&&!a.every(Number.isFinite)){let i=a.findIndex(x=>!Number.isFinite(x));console.log(i,i%8,a.slice(i-i%8,i-i%8+8))}if(a?.every)assert(a.every(Number.isFinite),"invalid buffer")}
let canvas=createCanvas(1100,620),get=canvas.getContext.bind(canvas);canvas.getContext=k=>k==='webgl'?(gpu?fake:null):get(k);canvas.style={};canvas.focus=canvas.addEventListener=()=>{}
let ui={huntfx:createCanvas(1280,720),mini0:createCanvas(220,220),mini1:createCanvas(220,220),game:canvas,map:createCanvas(368,368),overview:createCanvas(960,960),speedfx:createCanvas(640,360)}
Object.values(ui).forEach(c=>{c.style={};c.parentElement={classList:fake}})
let doc={querySelector:()=>({}),getElementById:id=>ui[id]??={addEventListener:fake,classList:fake,style:{},focus:fake,parentElement:fake},createElement:()=>createCanvas(128,128)}
let win={addEventListener:fake,location:{search:''}}
let time=()=>performance.now(),t=time()
new Function('window','document','innerWidth','innerHeight','requestAnimationFrame','addEventListener','location',code.replace('reset();mapStatic();','window.get=()=>({hunt,fire150,objects150,damage150,hurt150,ai150,huntStep,trips,money,fareTime,fareState,countdown,pickup,destination,limit148,meters148,quote148,stops148,modal,dist,mission,goChase,updateHUD,start,update,train,localKey,match,step,slots,use147,cycle147,collect147,active147,duration147,nearby147,drive147,runTime,damage:hp,roofAt,hit,bank147,drift,AIR,skids,pickupStep,pickups,controls,assigned,launch2,split,dualHUD,frame,basis,home,each,lobby,resume,hit,opts,fly,phase,boost,nos,player,lab,render,player,keys,along,drawMap,updateHUD,course,mission,activeTiles,overview,roadRoute,destinations,triangles,draws,rider,collides,edges,ramps,navRoute,phase,recover,nearestRoad});reset();mapStatic();'))(win,doc,1360,765,()=>{},()=>{},win.location)
for(let id of ["bump","airRace","doubleTest","damage2","moon2","layout","minutes"])doc.getElementById(id);let G=win.get,g=G(),pads=[],tm=1
win.navigator={getGamepads:()=>pads}
for(let id of ['garage','settings'])Object.assign(doc.getElementById(id),{showModal(){this.open=true},close(){this.open=false}})
function begin(){
 g.start("chase");let {hunt:h,player:p,keys:k,pickups:items}=G()
 assert.equal(h.moons.length,11);assert.equal(items.length,1440);
 for(let m of h.moons)assert(!g.collides(m.x,m.z,1))
 k.ArrowUp=true;g.step(1/60);k.ArrowUp=false;g.goChase(5);assert.equal(G().countdown,0)
 return h
}
let h=begin(),p=G().player
function place(m,d=10){Object.assign(m,g.along(d));m.y=0;m.hp=m.max}
for(let j=0;j<=6;j++){
 let m=h.moons[0];place(m);h.aim=Math.atan2(m.x-p.x,m.z-p.z)
 if(j)g.collect147(p,{kind:21+j,...g.along(0),y:0})
 assert.equal(h.gun,j);h.tap=true;h.fireAt=0;g.fire150(.02);assert(m.hp<m.max,'gun '+j);g.render(.02)
}
for(let i=10;i<22;i++){
 let m=h.moons[0];place(m);p.pack=[i];p.selected=0;g.use147();assert.equal(p.pack.length,0,'power '+i);g.objects150(.016);g.render(.02);g.drawMap();g.updateHUD()
}
g.overview();console.log('Weapon, HUD, power, map checks pass')
function ride(){for(let v of [G().pickup,G().destination]){Object.assign(G().player,v,{vx:0,vz:0,y:0});g.mission(.05)}}
for(let order of [0,1]){
 h=begin();if(order)for(let i=0;i<5;i++)ride()
 for(let m of h.moons.slice(0,10))g.damage150(m,500)
 g.huntStep(.016);assert.equal(h.live.length,1);assert.equal(h.near.k,5)
 g.damage150(h.near,1000);g.huntStep(.016);if(!order)for(let i=0;i<5;i++)ride()
 g.mission(.05);assert.equal(G().phase,'over');assert.equal(ui.modalLabel.textContent,'CITY CLEAR')
}
h=begin();Object.assign(G().player,G().pickup,{vx:0,vz:0,y:0});g.mission(.01);g.mission(G().limit148);assert.equal(G().phase,'over')
h=begin();g.hurt150(h.near,15);g.hurt150(h.near,15);assert.equal(G().damage,85);h.inv=0;g.hurt150(h.near,120);assert.equal(G().phase,'burn');g.step(5);assert.equal(G().phase,'over')
console.log('Victory both orders, expiry and damage pass')
let n=0,peak=0,base=performance.now()
h=begin()
for(let i=0;i<18000;i++){
 let s=G();if(s.phase!=='run'){h=begin();s=G();n++}
 let k=s.keys;k.KeyA=i%249===3;k.KeyZ=i%16<3;k.ArrowUp=i%500<150;k.ArrowRight=i%360<33;k.Space=i%700<80
 g.step(1/60)
 for(let m of h.moons)assert(Number.isFinite(m.x+m.z+m.y+m.hp+m.yaw))
 if(i%120===0){g.drawMap();g.updateHUD();g.render(.02);peak=Math.max(peak,process.memoryUsage().heapUsed)}
}
console.log('300s stress, restarts',n,'peak sampled heap MB',peak/1e6,'elapsed ms',performance.now()-base)
for(let i=10;i<22;i++){
 h=begin();p=G().player;let m=h.near;place(m,10);p.pack=[i];g.use147()
 let pool=h.pool.filter(q=>q.life>0)
 if(i===10||i===19){
 assert.equal(pool.filter(q=>q.type==='missile').length,i===10?3:7)
 for(let f=0;f<70;f++)g.objects150(1/60)
 assert(m.hp<m.max)
 }
 if(i===11)assert(m.stun>3)
 if(i===12)assert(m.hp<m.max&&m.retreat>0)
 if(i===13){Object.assign(h.pool[10],{life:1,type:'bolt',x:p.x,y:p.y+1,z:p.z,enemy:true,vx:0,vy:0,vz:0,source:m});g.objects150(.01);assert.equal(h.pool[10].type,'missile')}
 if(i===14||i===15){g.objects150(.01);assert(i===14?h.well:h.decoy)}
 if(i===16){g.objects150(.01);assert(h.pool.some(q=>q.type==='fire'))}
 if(i===17)assert(m.ice>5)
 if(i===18){let q=h.pool[10];Object.assign(q,{life:1,type:'bolt',x:p.x+40,y:50,z:p.z,enemy:true,vx:10,vy:0,vz:0,source:m});g.objects150(.016);assert(q.life>.99)}
 if(i===20){h.tap=true;g.fire150(.016);assert(h.fireAt-G().runTime<.2)}
 if(i===21)assert.equal(pool.filter(q=>q.type==='mine').length,4)
}
pads=[make(0)];g.start('chase');g.controls(100);G().keys.ArrowUp=true;g.step(1/60);g.goChase(5)
pads[0].buttons[3].value=1;g.controls(120);g.step(1/60);assert.equal(G().hunt.shots,1)
pads[0].buttons[8].value=1;pads[0].buttons[11].value=1;g.controls(140);assert(!G().hunt.lock)
console.log('12 independent effect checks and DS4 fire / lock passed')
function make(i){return {index:i,id:'DualShock',mapping:'standard',buttons:Array.from({length:18},()=>({value:0})),axes:[0,0,0,0]}}
