from pathlib import Path
s=Path('base.html').read_text().replace('1.5.6','1.5.7')
def sub(a,b):
 global s
 assert a in s,a
 s=s.replace(a,b)
sub('function camera(dt){','''function camera(dt){
 if(phase==="run"&&player.sight157&&!input.back&&!keys.KeyV)return player.sight157;
 return follow157(dt)
}
function follow157(dt){''')
a=s.index('function cursor156');b=s.index('function contact156',a)
s=s[:a]+Path('combat.js').read_text()+s[b:]
sub('seaLife(p,dt);','seaLife(p,dt);aimStep157(p,dt);')
sub('if(tap(1))use147();','if(tap(1))player.use157=true;')
sub('function resetView(){','function resetView(){if(player){player.sight157=null;player.free157=false;player.aimUntil=0;player.use157=false;}')
sub('function recover(){','function recover(){resetView();')
sub('let h={aim:obj.beam?.until>runTime?obj.fireYaw:obj.yaw+orbit,pitch:obj.beam?.until>runTime?obj.firePitch:0','let h={aim:obj.fireYaw??obj.yaw,pitch:obj.firePitch||0')
sub('model(bx[12],bx[13],bx[14],h.aim','model(obj.x,obj.y+1.7,obj.z,h.aim')
sub('if(phase==="run"&&p0.prevY','if(!p0.free157&&phase==="run"&&p0.prevY')
sub('if(l<=0||k<0)return;', 'if(x*x+y*y+z*z<=r*r){if(best>0){best=0;who=t}return}if(l<=0||k<0)return;')
sub('q.dir156=[-q.vx/107,-q.vy/107,-q.vz/107]', 'q.dir156=[-q.vx,-q.vy,-q.vz].map(v=>v/(Math.hypot(q.vx,q.vy,q.vz)||1))')
sub('if(hunting()){hunt.hits++;','player.hitUntil=runTime+.16;if(hunting()){hunt.hits++;')
sub('p.next156=t+', '''p.block157=!target&&L<range157()-.01?t+.24:0;
 if(h&&target&&h.moons.includes(target))h.direct157=(h.direct157||0)+1;
 p.next156=t+''')
sub('100*h.hits/Math.max(1,h.shots))+'+"'"+'% accuracy','100*(h.direct157||0)/Math.max(1,h.shots))+'+"'"+'% direct Moon hits')
sub('tag.textContent=msg', '''if(p.free157&&lite)msg='AIM '+Math.round(angle(p.az157-p.yaw)*57.2958)+'°  /  UP '+Math.round(p.el157*57.2958)+'°';
 if(p.block157>runTime)msg='BLOCKED';
 else if(hunting()&&hunt.near?.shot>0&&hunt.near.d<165)msg=hunt.near.name.toUpperCase()+'  ·  CHARGING';
 if(tag.textContent!==msg)tag.textContent=msg''')
sub('player.cx156=e.clientX','player.free157=false;player.sight157=null;player.cx156=e.clientX')
sub('dead156=dz156','dead156=opt157("deadAim",12,0,45)/100')
sub('(.98-dead156),0,1),1.55)','(1-opt157("outerAim",2,0,25)/100-dead156),0,1),opt157("curveAim",155,100,250)/100)')
sub('input.x=a156*f156*sx156;input.y=b156*f156*sy156;', '''input.x=a156*f156*opt157("aimX",100,30,200)/100;input.y=b156*f156*opt157("aimY",100,30,200)/100*(cfg.flipAim?-1:1);
 const alt156=cfg.extraAim??-1;
 if(held(13)&&tap(11)){resetView();input.back=0;player.center157=true;return}
 if(!held(13)&&!held(11))player.center157=false;''')
sub('input.back=held(13);','input.back=held(13)&&!player.center157;')
sub('if(alt156>=0&&held(alt156))input.fire=true;else if(tap(10)', '''if(alt156>=0&&held(alt156)&&!player.center157&&!held(13))input.fire=true;
 if(alt156===11&&held(13)&&tap(10)){camMode=(camMode+1)%3;input.back=0;camReady=false;return}
 if(alt156===10&&!held(13)){}else if(tap(10)''')
sub('if(alt156!==11&&tap(11)&&','if(!player.center157&&alt156!==11&&tap(11)&&')
sub('camMode=(camMode+1)%3;resetView()', 'camMode=(camMode+1)%3;camReady=false')
a=s.index("$('alt156').onchange");b=s.index('function update(dt)',a)
s=s[:a]+'''function opt157(k,d,l,h){return Number.isFinite(cfg[k])?clamp(cfg[k],l,h):d}
function bindAim157(){
 for(let [id,key,d] of [['alt156','extraAim',-1],['aimX156','aimX',100],['aimY156','aimY',100],['aimD156','deadAim',12],['curve157','curveAim',155],['outer157','outerAim',2],['flip157','flipAim',0]]){
 let el=$(id);el.value=cfg[key]??d;el.onchange=el.oninput=e=>{cfg[key]=+e.target.value;savePad()}
 }
 $('reset157').onclick=()=>{for(let key of ['extraAim','aimX','aimY','deadAim','curveAim','outerAim','flipAim'])delete cfg[key];bindAim157();savePad()}
}
''' + s[b:]
sub('function syncPanel(){','function syncPanel(){bindAim157();')
sub('<label>Combat FX','''<label>Response ×100<input id="curve157" type="range" min="100" max="250"></label><label>Outer deadzone %<input id="outer157" type="range" min="0" max="25"></label><label>Vertical aim<select id="flip157"><option value="0">Normal</option><option value="1">Inverted</option></select></label><button id="reset157">Reset aim</button><p>Right stick holds aim. Hold D-pad ↓ then tap R3 to follow. With extra fire, ↓ + L3 restores the displaced camera or horn action.</p><label>Combat FX''')
sub('if(held(13)&&tap(11))','if(held(13)&&tap(11))')
sub('if(phase!=="run"){clearCross();return}', 'if(phase!=="run"){clearCross();return}')
sub('));carAt(p);\ncarJets(p);','));if(!p.free157||p.arm157>3.2){carAt(p);carJets(p);}\n')
sub('function contact156(o,d,range){','''function contact156(o,d,range){
 let mag=Math.hypot(...d);if(!Number.isFinite(mag)||mag<1e-8||!(range>0))return [null,0];
 if(Math.abs(mag-1)>1e-6)d=d.map(v=>v/mag);''')
sub('if(entry<best)', 'if(entry<best||entry===best&&!who)')
sub('p.block157=!target','if(p.obscured157){target=null;L=0}p.block157=!target')
sub('function clearCross(){if(player)player.jumpQueued=false;', 'function clearCross(){if(player){player.use157=false;player.jumpQueued=false;}')
sub('player.sight157=null;player.free157=false;', 'player.sight157=null;player.free157=false;player.fireYaw=player.yaw;player.firePitch=0;player.preview157=0;')
sub('if(held(13)&&tap(11)){resetView();input.back=0;player.center157=true;return}', 'if(held(13)&&tap(11)){resetView();player.center157=true;}if(player.center157){input.x=input.y=0;}')
sub('min="1" max="50" value="12"', 'min="0" max="30" value="12"')
sub('if(tap(1))player.use157=true;', 'if(tap(1))player.use157=true;')
sub('if(k==="KeyQ")use147()', 'if(k==="KeyQ")player.use157=true')
sub('id="reset157"', 'type="button" id="reset157"')
sub('k==="KeyQ"?use147():cycle147()', 'k==="KeyQ"?(player.use157=true):cycle147()')
sub('if(stick||input.fire&&!(p.aimUntil>runTime))','if(stick||input.fire&&!(p.aimUntil>runTime))')
sub('if(alt156>=0&&held(alt156)', 'if((alt156===10||alt156===11)&&held(alt156)')
sub('if(panel.open&&now>=paintAt){','''if(panel.open&&now>=paintAt){
 let u=axis(2),v=axis(3),r=Math.hypot(u,v),dz=opt157("deadAim",12,0,30)/100;
 let f=Math.pow(clamp((r-dz)/(1-opt157("outerAim",2,0,25)/100-dz),0,1),opt157("curveAim",155,100,250)/100)/(r||1);
 $("preview157").textContent="Stick "+u.toFixed(2)+" / "+v.toFixed(2)+" → "+Math.round(210*u*f*opt157("aimX",100,30,200)/100)+"°/s yaw, "+Math.round((cfg.flipAim?150:-150)*v*f*opt157("aimY",100,30,200)/100)+"°/s pitch";
''')
sub('<dialog id="padPanel" aria-label="Controller settings">','''<dialog id="padPanel" aria-label="Controller settings"><div id="preview157"></div><label>Fire alongside △<select id="profile157"><option value="-1">None</option><option value="10">L3 · ↓ + L3 horn</option><option value="11">R3 · ↓ + L3 camera</option></select></label><label>Camera<select id="cam157"><option value="0">Chase</option><option value="1">Close</option><option value="2">High</option></select></label>''')
sub('function bindAim157(){','''function bindAim157(){
 $("cam157").value=camMode;$("cam157").onchange=e=>{camMode=+e.target.value;camReady=false};
 $("profile157").value=cfg.extraAim??-1;$("profile157").onchange=e=>{cfg.extraAim=+e.target.value;savePad();bindAim157()};
''')
sub('cfg[key]=+e.target.value;savePad()', 'cfg[key]=+e.target.value;if(key==="extraAim")$("profile157").value=cfg[key];savePad()')
sub('let best=range,who=null;', 'let best=range,who=null;if(collides(o.x,o.z,.09,o.y))return [null,0];')
# Presentation only. The simulation replay uses the prior HUD for comparison.
sub('pose(p,()=>{dot(.45+p.y', '''if(p.free157&&!input.back&&!keys.KeyV){
 let r=H*.19/zoom;
 g.beginPath();g.moveTo(p.x,p.z);g.lineTo(p.x+Math.sin(p.az157)*r,p.z+Math.cos(p.az157)*r);
 stroke("#092532",4/zoom);stroke("#ffcf50",2/zoom)
 }
 pose(p,()=>{dot(.45+p.y''')
sub("if(p.free157&&lite)msg='AIM '+Math.round(angle(p.az157-p.yaw)*57.2958)+'°  /  UP '+Math.round(p.el157*57.2958)+'°';", """if(p.free157&&lite){
 let a=angle(p.az157-p.yaw);
 node.style.left=(X+W*(.5+Math.sin(a)*.19*viewH/Math.max(1,viewW)))*100+'%';
 node.style.top=(Y+H*(.61-Math.cos(a)*.19))*100+'%';
 msg=(p.el157<0?'DOWN ':'UP ')+Math.round(Math.abs(p.el157)*57.2958)+'°'+(p.wet?'  /  '+Math.round(-p.y)+' m':'')
 }""")
sub('*.19*viewH/Math.max(1,viewW)', '*.19*(duo?viewH/viewW:canvas.height/canvas.width)')
sub("else if(hunting()&&hunt.near?.shot>0&&hunt.near.d<165)msg=hunt.near.name.toUpperCase()+'  ·  CHARGING';","""else if(hunting()&&hunt.near?.shot>0&&hunt.near.d<165&&!lite)msg='INCOMING';
 else if(!lite&&p.hitUntil>runTime)msg='HIT';""")
Path('game/index.html').write_text(s)
