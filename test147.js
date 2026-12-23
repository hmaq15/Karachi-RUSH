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
new Function('window','document','innerWidth','innerHeight','requestAnimationFrame','addEventListener','location',code.replace('reset();mapStatic();','window.get=()=>({start,update,train,localKey,match,step,slots,use147,cycle147,collect147,active147,duration147,nearby147,drive147,runTime,damage:hp,roofAt,hit,bank147,drift,AIR,skids,pickupStep,pickups,controls,assigned,launch2,split,dualHUD,frame,basis,home,each,lobby,resume,hit,opts,fly,phase,boost,nos,player,lab,render,player,keys,along,drawMap,updateHUD,course,mission,activeTiles,overview,roadRoute,destinations,triangles,draws,rider,collides,edges,ramps,navRoute,phase,recover,nearestRoad});reset();mapStatic();'))(win,doc,1360,765,()=>{},()=>{},win.location)
for(let id of ["bump","airRace","doubleTest","damage2","moon2","layout","minutes"])doc.getElementById(id);let G=win.get,g=G(),pads=[],tm=1
win.navigator={getGamepads:()=>pads}
for(let id of ['garage','settings'])Object.assign(doc.getElementById(id),{showModal(){this.open=true},close(){this.open=false}})
function make(i){return {index:i,id:'DualShock',mapping:'standard',buttons:Array.from({length:18},()=>({value:0})),axes:[0,0,0,0]}}
pads=[make(0),make(1)]
ui.gameType.value="roam";ui.bump.checked=true
pads[0].buttons[0].value=1;g.lobby();pads[1].buttons[0].value=1;g.lobby()
assert.deepEqual(g.assigned.map(p=>p.index),[0,1])
for(let p of pads)p.buttons[0].value=0
g.launch2()
function tick(n=1){while(n--){g.controls(tm+=16.67);g.step(1/60)}}
tick();pads[0].buttons[7].value=1;tick(32);let [a,b]=G().slots;assert(a.player.speed>0&&!b.player.speed)
pads[1].buttons[0].value=1;tick(4);pads[1].buttons[0].value=0;tick(6);assert(b.player.y>0&&!a.player.y)
pads[0].buttons[0].value=1;tick(16);assert(G().slots[0].boost&&!G().slots[1].boost)
pads[0].buttons[0].value=0;tick();assert(!a.player.flight)
g.split(.03);g.dualHUD()
pads.pop();tick();assert(G().phase==='pause');pads.push(make(2));pads[1].buttons[0].value=1;tick(2);g.resume();assert(G().phase==='run');assert(g.assigned[1].index===2)
for(let i=0;i<32;i++){Object.assign(a.player,g.along(35*i));Object.assign(b.player,g.along(9550-40*i));G().match.vertical=i%2;g.split(.04);g.dualHUD()}
console.log('pads split OK',G().activeTiles.size)
ui.gameType.value="race";ui.airRace.checked=false;g.launch2();tick(185);for(let pt of G().match.gates){Object.assign(G().player,pt);tick()}assert.equal(G().phase,'over')
ui.gameType.value="tag";g.launch2();let m=G().match;m.clock=1;Object.assign(G().slots[1].player,G().player);tick();assert.equal(m.hunter,1);m.clock=m.total;tick();assert.equal(G().phase,'over')
g.home();pads=[make(0)];g.train();tick(3);
let p=G().player,k=G().keys,pad=pads[0],qs=G().pickups;
assert.equal(qs.length,1200);
let zones={},kinds=Array(10).fill(0);
for(let q of qs){kinds[q.kind]++;zones[q.zone]=(zones[q.zone]||0)+1;assert(!g.collides(q.x,q.z,1.2,q.y));assert.equal(g.nearby147(q,6).length,1);if(q.zone==='roof')assert(Math.abs(g.roofAt(q.x,q.z,q.y)-q.y)<.1)}
console.log(zones,kinds);assert(kinds.every(x=>x===120));
let btn=(i,v)=>{pad.buttons[i].value=v;tick()};
let press=i=>{btn(i,1);btn(i,0)};
for(let i of [3,4,5])g.collect147(p,qs.find(q=>q.kind===i));
assert(!g.collect147(p,qs.find(q=>q.kind===6)));assert.equal(p.pack.length,3);press(2);assert.equal(p.selected,1);btn(1,1);tick(10);assert.deepEqual(p.pack,[3,5]);assert(g.active147(p,4));btn(1,0);press(2);press(1);assert(p.flightPower>29);
press(0);assert(p.flight);pad.buttons[7].value=1;btn(0,1);tick(15);assert(p.lift&&p.vy>0);btn(0,0);assert(!p.lift&&!p.thrust);let vy=p.vy;tick(6);assert(p.vy<vy-1.7);pad.buttons[7].value=0;
g.train();p=G().player;let roof=G().pickups.find(q=>q.zone==='roof'&&q.kind>=3);Object.assign(p,{x:roof.x,z:roof.z,y:roof.y});tick();assert.equal(p.pack[0],roof.kind);assert(!g.nearby147(p,3).length);tick(2102);assert.equal(p.pack.length,2);console.log("roof respawn ok");
g.train();p=G().player;k=G().keys;
for(let i=0;i<10;i++){let q=G().pickups.find(a=>a.kind===i);g.collect147(p,q);if(i>=3){g.use147();assert(g.active147(p,i))}}
assert(p.pack.length===0);tick(1802);assert(!g.active147(p,3));
for(let gravity of [14,17.5,20]){g.train();g.AIR.gravity=gravity;p=G().player;k=G().keys;k.KeyA=true;let peak=0,j=0;do{tick();peak=Math.max(peak,p.y);j++}while(p.flight&&j<300);console.log('jump',gravity,peak,j/60)}
g.AIR.gravity=17.5;
g.train();p=G().player;let speed=0,ticks=0;while(speed<26.8224&&ticks<600){g.drive147(p,1/60,1,0,false);speed=p.speed;ticks++}
let d=0;for(let j=0;j<200&&p.speed>0;j++){g.drive147(p,1/60,0,1,false);d+=Math.max(0,p.speed)/60}
console.log('0-60',ticks/60,'stop',d);assert(ticks<180)
p.speed=30;p.steer=.75;p.vx=30*Math.sin(p.yaw);p.vz=30*Math.cos(p.yaw);
for(let j=0;j<180;j++){if(j===60)p.steer=0;g.drive147(p,1/60,1,0,j<60);if(j%30===29)console.log('drift',j,Math.round(p.speed),G().drift.toFixed(2))}
assert(G().drift<1);
for(let i=0;i<1000;i++)g.drive147(p,1/60,1,0,false);console.log('max cruise',p.speed*2.23694);assert(p.speed>53);
g.train();k=G().keys;k.KeyA=true;tick();k.KeyA=false;tick(8);for(let i=0;i<4;i++){k.KeyA=true;tick();k.KeyA=false;tick(11)}
p=G().player;assert(p.y>15);k.KeyW=k.ArrowRight=true;let inv=false;for(let i=0;i<90;i++){tick();if(p.flight&&g.basis(p)[5]<-.9)inv=true}assert(inv);
g.launch2(true);let A=G().slots[0].player,B=G().slots[1].player;assert(A.pack!==B.pack&&A.effects!==B.effects);
g.collect147(A,G().pickups.find(q=>q.kind===6));assert(!B.pack.length);g.use147();assert(!g.active147(B,6));g.split(.03);g.dualHUD();console.log('OK')
g.home();pads=[];g.start("free");p=G().player;k=G().keys
g.hit(40,p.x,p.z);assert(G().damage<100);g.collect147(p,{kind:0,x:p.x,y:0,z:p.z});assert.equal(G().damage,100)
g.train();p=G().player;k=G().keys;let q=G().pickups[0];Object.assign(p,g.along(19));p.oldX=p.x;p.oldZ=p.z;p.effects[9]=20;g.pickupStep(p);assert(q.ready>0)
g.train();p=G().player;k=G().keys;k.Space=true;k.ArrowUp=true;let high=0
for(let i=0;i<200;i++){Object.assign(p,g.along(30));g.step(1/60);high=Math.max(high,Math.hypot(p.vx,p.vz)*2.23693629)}
console.log('NOS',high);assert(Math.abs(high-175)<.02)
g.train();k=G().keys;p=G().player;k.KeyA=true;tick();k.KeyA=false;tick(12);k.ArrowUp=k.KeyA=true;tick();k.KeyA=k.ArrowUp=false;tick(11);k.KeyK=true;tick();assert(!p.flight.spin);
g.train();p=G().player;k=G().keys;k.KeyA=true;tick();k.KeyA=false;p.y=.55;p.vy=-5;tick();k.ArrowUp=k.KeyA=true;tick();assert(p.vy<0&&Math.hypot(p.vx,p.vz)>10)
g.train();p=G().player;k=G().keys;k.ArrowUp=true;
for(let i=0;i<18000;i++){k.KeyA=i%211===1;k.Space=i%331<42;k.ArrowRight=i%370<58;k.KeyW=i%515<24;g.step(1/60);assert(Number.isFinite(p.x+p.y+p.z+p.vx+p.speed));if(i%600===0){g.render(.02);g.drawMap();g.updateHUD()}}
console.log('300s simulation',G().activeTiles.size,process.memoryUsage().heapUsed/1e6)
