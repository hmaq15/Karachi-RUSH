const assert=require('assert'),fs=require('fs'),{createCanvas}=require('@napi-rs/canvas');
function create(file){
 let code=fs.readFileSync(file,'utf8').split('<script>').pop().split('</script>')[0];
 let fake=new Proxy(function(){return fake},{get:(o,k)=>k===Symbol.toPrimitive?()=>1:k==='then'?undefined:k in o?o[k]:fake});
 let canvas=createCanvas(800,450),get=canvas.getContext.bind(canvas);canvas.getContext=k=>k==='webgl'?null:get(k);canvas.style={};canvas.focus=canvas.addEventListener=()=>{};
 let ui={mini0:createCanvas(220,220),mini1:createCanvas(220,220),game:canvas,map:createCanvas(368,368),overview:createCanvas(960,960),speedfx:createCanvas(640,360)};
 Object.values(ui).forEach(c=>{c.style={};c.parentElement={classList:fake}});
 let doc={querySelector:()=>({}),getElementById:id=>ui[id]??={addEventListener:fake,classList:fake,style:{},focus:fake,parentElement:fake},createElement:()=>createCanvas(128,128)};
 let d={index:0,id:'DualShock',mapping:'standard',buttons:Array.from({length:18},()=>({value:0})),axes:[0,0,0,0]},pads=[];
 let win={addEventListener:fake,location:{search:''},navigator:{getGamepads:()=>pads}};
 let source=code.replace('reset();mapStatic();',`window.get=()=>({player,keys,step,controls,train,boost,nos,drift,camera,phase,runTime,AIR,MAXSPD,prepare:()=>{traffic.length=npcs.length=pickups.length=ramps.length=0;collides=()=>false;roofAt=()=>0;surface147=()=>0;player.patch=null;}});reset();mapStatic();`);
 let seed=123,math=Object.create(Math);math.random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
 new Function('window','document','innerWidth','innerHeight','requestAnimationFrame','addEventListener','location','Math',source)(win,doc,800,450,()=>{},()=>{},win.location,math);
 return {d,pads,G:win.get}
}
function play(file,fps,pad,variant){
 let {d,pads,G}=create(file);G().train();G().prepare();if(pad)pads.push(d);
 let sample=[],dt=1/fps,N=60/fps,time=0,initial=G().player;let m={};
 if(variant==='boost'){initial.effects[3]=1000}
 function commands(t){
  if(variant==='accel')return {gas:t<18,brake:t>=18&&t<23,reverse:t>=23&&t<26}
  if(variant==='boost')return {gas:true,boost:t>=1&&t<12}
  if(variant==='drift')return {gas:true,steer:t>=3&&t<5?.72:t>=5&&t<7?-.66:0,hand:t>=3&&t<5.5}
  if(variant==='jump')return {gas:t<2,jump:[1,1.5,2,2.5,3].some(x=>t>=x&&t<x+.05),boost:t>=3.5&&t<4.5,pitch:t>=3.5&&t<4.5?.65:0,steer:t>=2&&t<2.5?.4:0}
 }
 G().controls(0);
 const dur={accel:26,boost:14,drift:10,jump:10}[variant];
 for(let f=0;f<dur*fps;f++){
  let t=f/fps,c=commands(t),g=G(),k=g.keys,p=g.player;time=1000*(f+1)/fps;
  if(pad){
   for(let [i,v] of [[7,c.gas],[4,c.brake],[6,c.reverse],[5,c.hand],[0,c.jump||c.boost]])d.buttons[i].value=+!!v;
   d.axes[0]=c.steer||0;d.axes[1]=-(c.pitch||0)
  }else{
   Object.assign(k,{ArrowUp:!!c.gas,ArrowDown:!!(c.reverse||c.brake),ArrowRight:c.steer>0,ArrowLeft:c.steer<0,KeyW:!!c.hand,KeyA:!!c.jump,Space:!!c.boost,KeyI:c.pitch>0});
  }
  g.controls(time);
  for(let j=0;j<N;j++){
   g.step(1/60);g=G();p=g.player;
   let mph=p.speed*2.2369362920544;
   if(m.t60==null&&mph>=60)m.t60=f/fps+j/60;
   if(m.t100==null&&mph>=100)m.t100=f/fps+j/60;
   if(variant==='accel'&&t>=18&&m.stop==null){if(!m.brakeStart)m.brakeStart=[p.x,p.z];if(Math.abs(p.speed)<.15)m.stop=Math.hypot(p.x-m.brakeStart[0],p.z-m.brakeStart[1])}
   m.max=Math.max(m.max||0,mph);m.height=Math.max(m.height||0,p.y);m.lat=Math.max(m.lat||0,Math.abs(p.lat||0));m.min=Math.min(m.min||0,mph);m.drift=Math.max(m.drift||0,g.drift);m.vy=Math.max(m.vy||0,p.vy);
   sample.push([p.x,p.y,p.z,p.yaw,p.speed,p.vx,p.vy,p.vz,p.pitch,p.roll,p.steer,p.susp,p.yawRate||0,p.slide||0,g.nos,+g.boost,g.drift].map(v=>v||0));
  }
 }
 return {sample,m}
}
let files=['147.html','151.html','index.html'];
for(let v of ['accel','boost','drift','jump'])for(let fps of [20,30,60])for(let pad of [false,true]){
 let [a,b,c]=files.map(f=>play(f,fps,pad,v));let diff=(x,y)=>Math.max(...x.sample.map((r,i)=>Math.max(...r.map((n,j)=>Math.abs(n-y.sample[i][j])))));
 let d1=diff(a,b),d2=diff(a,c);
 console.log(v,fps,pad?'DS4':'KB','max absolute field delta',d1.toFixed(8),d2.toFixed(8),JSON.stringify(a.m),d2>1e-7?JSON.stringify(c.m):'');
 assert(d2<1e-7, 'Unexpected trajectory divergence '+v+fps+pad)
}
