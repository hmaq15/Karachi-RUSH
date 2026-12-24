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
 let source=code.replace('reset();mapStatic();',`window.get=()=>({player,keys,step,controls,train,boost,nos,drift,driftScore,driftCombo,bank147,drive147,phase,runTime,AIR,MAXSPD,prepare:()=>{traffic.length=npcs.length=pickups.length=0;regions147.clear();collides=()=>false;roofAt=()=>0;surface147=()=>0;rampLaunch=()=>{};},fresh:(speed=0)=>{player={...equipment(),x:0,y:0,z:0,yaw:0,vy:0,speed,vx:0,vz:speed,susp:0,suspV:0,rampLock:0,steer:0,spin:0,roll:0,pitch:0,damage:0,oldX:0,oldZ:0};keys={};runTime=0;nos=100;nosLock=false;boost=false;boostBuff=0;drift=driftScore=driftCombo=0;elapsedMove=false;phase="run";pad=null;prev=0;clearCross();jumpLatch=false;impactClock=0;}});reset();mapStatic();`);
 let seed=123,math=Object.create(Math);math.random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
 new Function('window','document','innerWidth','innerHeight','requestAnimationFrame','addEventListener','location','Math',source)(win,doc,800,450,()=>{},()=>{},win.location,math);
 win.get().train();win.get().prepare();
 return {d,pads,G:win.get}
}
const MPH=2.2369362920544;
function run(app,fps,pad,scenario){
 let {d,pads,G}=app,tm=1000;let N=60/fps;
 pads.length=0;if(pad)pads.push(d);
 function clear(){for(let b of d.buttons)b.value=0;d.axes.fill(0);G().controls(tm+=1000/fps);}
 const start={accel:0,boost:0,corner:30,drift:30,reverse:30/MPH,forward:-15/MPH,brake:60/MPH,highCorner:53.6448,lowCorner:10,slalom:15}[scenario];
 G().fresh(start);clear();
 let m={normalSlip:0,maxSlip:0,peakDrift:0,maxMph:0,slidingTicks:0,postRelease:null,t30:null,t60:null,t100:null,zero:null,opposite10:null,initial:0,turnRadius:null,steerResponse:null,brakeDist:null,minMph:Infinity,reverseTransitions:0,steerReversal:null};
 let duration={accel:20,boost:9,corner:4,drift:4,reverse:5,forward:4,brake:5,highCorner:4,lowCorner:3,slalom:3}[scenario];
 let pastSign=Math.sign(start),release=2,slipAtRelease=null,maxSpeed=0;
 if(scenario==='boost')G().player.effects[3]=100;
 for(let f=0;f<fps*duration;f++){
  let t=f/fps,up=0,down=0,hand=false,steer=0,nos=false,brake=0;
  if(scenario==='accel'){up=1}
  if(scenario==='boost'){up=1;nos=true}
  if(scenario==='corner'||scenario==='highCorner'||scenario==='lowCorner'){up=.35;steer=t<3?.8:0;}
  if(scenario==='lowCorner'){up=0;steer=t<2?.8:0;}
  if(scenario==='slalom'){steer=t<1?.8:t<2?-.8:0;}
  if(scenario==='drift'){up=1;steer=t<1?.8:t<2?-.8:0;hand=t<2}
  if(scenario==='reverse')down=1;
  if(scenario==='forward')up=1;
  if(scenario==='brake')brake=1;
  let k=G().keys;
  if(pad){for(let [i,v] of [[7,up],[6,down],[4,brake],[5,hand],[0,nos]])d.buttons[i].value=+v;d.axes[0]=steer}
  else {Object.assign(k,{ArrowUp:!!up,ArrowDown:!!down||!!brake,ArrowRight:steer>0,ArrowLeft:steer<0,KeyW:hand,Space:nos});}
  G().controls(tm+=1000/fps)
  for(let j=0;j<N;j++){
   let elapsed=(f*N+j+1)/60;
   G().step(1/60);let g=G(),p=g.player,v=p.vx*Math.cos(p.yaw)-p.vz*Math.sin(p.yaw),s=p.speed*MPH;
   assert(Number.isFinite(p.x+p.z+p.speed+p.yaw+v));
   m.maxMph=Math.max(m.maxMph,s);m.minMph=Math.min(m.minMph,s);m.maxSlip=Math.max(m.maxSlip,Math.abs(v));m.peakDrift=Math.max(m.peakDrift,g.drift);
   if(!hand){if(t>=.25)m.normalSlip=Math.max(m.normalSlip,Math.abs(v));if(g.drift>2.3)m.slidingTicks++}
   if(s>=30&&m.t30==null)m.t30=elapsed;if(s>=60&&m.t60==null)m.t60=elapsed;if(s>=100&&m.t100==null)m.t100=elapsed;
   if((scenario==='reverse'||scenario==='brake'||scenario==='forward')&&m.zero==null&&(Math.abs(p.speed)<.22||Math.sign(p.speed)!==Math.sign(start))){m.zero=elapsed;m.brakeDist=Math.hypot(p.x,p.z)}
   if((scenario==='reverse'||scenario==='brake'||scenario==='forward')&&m.opposite10==null&&s*Math.sign(start)<=-10)m.opposite10=elapsed;
   let currSign=Math.abs(p.speed)>.22?Math.sign(p.speed):pastSign;if(currSign!==pastSign){m.reverseTransitions++;pastSign=currSign}
   if((scenario==='corner'||scenario==='highCorner'||scenario==='lowCorner')&&m.steerResponse==null&&Math.abs(p.yawRate||0)>.25)m.steerResponse=elapsed;
   if((scenario==='corner'||scenario==='highCorner'||scenario==='lowCorner')&&Math.abs(elapsed-1.5)<.001)m.turnRadius=Math.abs(p.speed/Math.max(.001,Math.abs(p.yawRate||0)));
   if(scenario==='slalom'&&elapsed>1&&m.steerReversal==null&&p.yawRate<-.25)m.steerReversal=elapsed-1;
   if(scenario==='drift'&&elapsed>=release&&slipAtRelease==null)slipAtRelease=Math.abs(v);
   if(scenario==='drift'&&elapsed>release&&m.postRelease==null&&Math.abs(v)<Math.max(1,slipAtRelease*.1))m.postRelease=elapsed-release;
   maxSpeed=Math.max(maxSpeed,Math.hypot(p.vx,p.vz)*MPH)
  }
 }
 m.maxVectorMph=maxSpeed;m.driftScore=G().driftScore;
 return m
}
let files=['154.html','index.html'];
for(let file of files){
 let app=create(file),metrics=[];
 for(let fps of [15,20,30,60])for(let pad of [false,true]){
  let r={};for(let sc of ['accel','boost','corner','highCorner','drift','reverse','forward','brake','lowCorner','slalom'])r[sc]=run(app,fps,pad,sc);
  if(file==='index.html'){ console.error("CHECK",fps,pad,r.corner.normalSlip,r.highCorner.normalSlip,r.drift.peakDrift,r.drift.postRelease,r.accel.t60,r.accel.maxVectorMph,r.boost.maxVectorMph,r.reverse.reverseTransitions,r.forward.reverseTransitions);
   assert(r.corner.slidingTicks===0&&r.highCorner.slidingTicks===0,'unintentional drift');
   assert(r.corner.normalSlip<1.3&&r.highCorner.normalSlip<1.3,'grip exceeded');
   assert(r.drift.peakDrift>5,'intentional drift disabled');
   assert(r.drift.postRelease!==null&&r.drift.postRelease<.40,'drift recovery too slow');
   assert(r.accel.t30>=.6&&r.accel.t30<=.8&&r.accel.t60>=1.3&&r.accel.t60<=1.6&&r.accel.t100>=2.7&&r.accel.t100<=3.2&&r.accel.maxVectorMph>=119.5&&r.accel.maxVectorMph<=120.1);
   assert(r.reverse.opposite10>=.5&&r.reverse.opposite10<=.7);
   assert(r.brake.brakeDist<12&&r.drift.postRelease<=.20);
   assert(r.lowCorner.slidingTicks===0&&r.slalom.slidingTicks===0&&r.slalom.steerReversal<.20);
   assert(r.boost.maxVectorMph>174.9&&r.boost.maxVectorMph<=175.01);
   assert(r.reverse.reverseTransitions===1&&r.forward.reverseTransitions===1,'direction oscillation');
  }
  metrics.push({fps,device:pad?'DS4':'keyboard',...r});
 }
 console.log(file,JSON.stringify(metrics));
}
