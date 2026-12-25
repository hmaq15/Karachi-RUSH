function range157(){return [165,135,57,147,245,125,105][hunting()?hunt.gun:0]||165}
function cursor156(p){
 if(p.free157)return [.5,.5];
 if(p.aimUntil>runTime&&!duo)return [p.cx156,p.cy156];
 return [.5,p.wet?.48:.34]
}
function vector157(a,b){return [Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b)]}
function aimStep157(p,dt){
 const stick=input.x||input.y;
 if(stick||input.fire&&!(p.aimUntil>runTime)){
 if(!p.free157){p.az157=p.fireYaw??p.yaw;p.el157=p.firePitch||0;p.arm157=0}
 p.free157=true;p.aimUntil=0;
 }
 if(p.free157){
 p.az157=angle(p.az157+input.x*dt*Math.PI*210/180);
 p.el157=clamp(p.el157-input.y*dt*Math.PI*150/180,-80*Math.PI/180,85*Math.PI/180);
 orbit=angle(p.az157-p.yaw);
 let d=vector157(p.az157,p.el157),Y=p.y+1.7;
 let len=[9.5,6.2,12.5][camMode]*opts.follow/100;
 // Lift the boom along the local vertical. Retain the exact stick axis as sight.
 let up=vector157(p.az157,p.el157+Math.PI/2),rise=lite?0:.22;
 let back=d.map((v,i)=>rise*up[i]-v);
 for(let r=.4;r<=len+.45;r+=.5){
 let x=p.x+r*back[0],y=Y+r*back[1],z=p.z+r*back[2];
 if(collides(x,z,.32,y)||y<.35&&land(x,z)||p.wet&&p.y<-2&&y>-.25){len=Math.max(0,r-.6);break}
 }
 p.arm157=Math.min(len,smooth(p.arm157,len,14,dt));
 let eye=[p.x+back[0]*p.arm157,Y+back[1]*p.arm157,p.z+back[2]*p.arm157];
 p.sight157={eye,at:eye.map((v,i)=>v+d[i]),fov:1.02*opts.fov/100};
 if(!lite&&(!(p.preview157>runTime)||stick&&p.preview157>runTime+.045)){aim156(p);p.preview157=runTime+.065}
 else if(lite){p.fireYaw=p.az157;p.firePitch=p.el157}
 }else{
 p.sight157=follow157(dt);
 p.fireYaw=p.yaw;p.firePitch=0;
 }
 if(p.use157){p.use157=false;use147()}
}
function aim156(p){
 p.obscured157=false;let a=p.yaw,b=0;
 if(p.free157&&!input.back&&!keys.KeyV){a=p.az157;b=p.el157;
 if(!lite&&p.sight157){
 let [x,y,z]=p.sight157.eye,d=vector157(a,b),[,L]=contact156({x,y,z},d,range157()+p.arm157);
 if(L<=p.arm157+.02){p.obscured157=true}
 else{
 let X=x+L*d[0]-p.x,Y=y+L*d[1]-p.y-1.7,Z=z+L*d[2]-p.z;
 a=Math.atan2(X,Z);b=Math.atan2(Y,Math.hypot(X,Z))
 }
 }
 }
 else {
 let cam=(input.back||keys.KeyV)?follow157(0):p.sight157;
 let [u,v]=cursor156(p);
 if(cam&&!lite){
 let {eye,at}=cam,V=view(eye,at,p.flight?p.roll*(opts.invert?1:1-opts.horizon/100):0),R=Math.tan(cam.fov/2),aspect=canvas.width/canvas.height*(duo?match.vertical?.5:2:1);
 let vp=mult(projection(cam.fov,aspect),V);
 let d=[0,4,8].map(i=>vp[i+3]+(2*u-1)*vp[i]*R*R*aspect*aspect+(1-2*v)*vp[i+1]*R*R);
 let l=Math.hypot(...d)||1;d=d.map(x=>x/l);
 let [X,Y,Z]=eye,origin={x:X,y:Y,z:Z},[,L]=contact156(origin,d,range157()+Math.hypot(X-p.x,Y-p.y-1.7,Z-p.z));
 let x=X+d[0]*L-p.x,y=Y+d[1]*L-p.y-1.7,z=Z+d[2]*L-p.z;
 if(x*d[0]+y*d[1]+z*d[2]<=0)[x,y,z]=d;
 a=Math.atan2(x,z);b=Math.atan2(y,Math.hypot(x,z))
 }else if(p.aimUntil>runTime&&!duo)a+=Math.atan2((u-.5)*canvas.width,(.61-v)*canvas.height);
 else if(input.back||keys.KeyV)a+=Math.PI
 }
 p.fireYaw=a;p.firePitch=b;return vector157(a,b)
}
