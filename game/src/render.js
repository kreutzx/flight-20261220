// Software 3D renderer: layered sky, peaks, perspective ground with river,
// roads and crop fields, projected town/trees/rings/runway, and a detailed
// chase-view aircraft with lit instruments in the HUD layer.
import {terrainHeight,riverX,roadX} from './world.js';
import {STRIPS} from './registry.js';
export const W=1280,H=720;
function poly(c,pts,fill){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=fill;c.fill();}
function circle(c,x,y,r,fill){c.beginPath();c.arc(x,y,r,0,6.283);c.fillStyle=fill;c.fill();}
export function projector(state){
 const horizon=292-state.plane.pitch*46-Math.min(60,state.plane.alt*.035);
 return {horizon,
  p(x,alt,z){const dz=Math.max(24,z-state.plane.dist);const s=980/dz;
   return {x:W/2+(x-state.plane.x)*s,y:horizon+(state.plane.alt-alt)*s*.62,s,dz};}};
}
export function drawWorld(c,state,t){
 const b=state.biome,pr=projector(state),hz=pr.horizon;
 const sky=c.createLinearGradient(0,0,0,hz+80);sky.addColorStop(0,b.sky[0]);sky.addColorStop(1,b.sky[1]);
 c.fillStyle=sky;c.fillRect(0,0,W,H);
 // sun / moon + aurora ribbons on night biomes
 if(b.weather==='night'){for(let i=0;i<130;i++){const x=(i*173)%W,y=(i*97)%260;c.fillStyle=i%5?'#ffffffcc':'#ffe9a8';c.fillRect(x,y,2,2);}
  for(let band=0;band<3;band++){c.beginPath();for(let x=0;x<=W;x+=32){const y=58+band*34+Math.sin(x*.006+t*.4+band)*22;x?c.lineTo(x,y):c.moveTo(x,y);}
   c.strokeStyle=['#7bf1a866','#00f5d455','#f15bb544'][band];c.lineWidth=20-band*4;c.stroke();}
  circle(c,1090,86,30,'#f7f3d9');circle(c,1078,78,26,b.sky[0]);}
 else{circle(c,1090,88,44,'#fff3b0');circle(c,1090,88,60,'#fff3b033');}
 // far peaks with snow caps
 state.course.peaks.forEach((pk,i)=>{const x=pk.x-((state.plane.dist*.12)%122);
  poly(c,[[x,hz+6],[x+pk.w/2,hz-pk.h],[x+pk.w,hz+6]],i%2?b.far:b.mid);
  poly(c,[[x+pk.w/2-26,hz-pk.h+44],[x+pk.w/2,hz-pk.h],[x+pk.w/2+26,hz-pk.h+44],[x+pk.w/2+8,hz-pk.h+30],[x+pk.w/2-8,hz-pk.h+38]],'#ffffffdd');});
 // ground base + perspective bands
 c.fillStyle=b.ground;c.fillRect(0,hz,W,H-hz);
 for(let i=0;i<26;i++){const z0=state.plane.dist+i*i*9+((state.plane.dist%90));const a=pr.p(-900,0,z0),d=pr.p(900,0,z0+90);
  if(a.y>H+40)continue;c.fillStyle=i%2?b.field[1]+'55':b.field[2]+'44';c.fillRect(0,Math.min(a.y,d.y),W,Math.abs(a.y-d.y)+2);}
 // crop fields (projected quads)
 state.course.fields.forEach(f=>{const dz=f.z-state.plane.dist;if(dz<30||dz>4200)return;
  const a=pr.p(f.x-f.w/2,0,f.z),d=pr.p(f.x+f.w/2,0,f.z),e=pr.p(f.x+f.w/2,0,f.z+150),g=pr.p(f.x-f.w/2,0,f.z+150);
  poly(c,[[a.x,a.y],[d.x,d.y],[e.x,e.y],[g.x,g.y]],b.field[f.c]+'d9');
  c.strokeStyle='#2e5a34aa';c.lineWidth=Math.max(1,3*a.s*.1);c.beginPath();
  c.moveTo(a.x,a.y);c.lineTo(d.x,d.y);c.lineTo(e.x,e.y);c.lineTo(g.x,g.y);c.closePath();c.stroke();
  c.strokeStyle='#0000002e';c.lineWidth=1;for(let i=1;i<f.rows;i++){c.beginPath();c.moveTo(a.x+(d.x-a.x)*i/f.rows,a.y+(d.y-a.y)*i/f.rows);c.lineTo(g.x+(e.x-g.x)*i/f.rows,g.y+(e.y-g.y)*i/f.rows);c.stroke();}
  if(f.hay&&dz<2400)for(let i=0;i<5;i++){const q=pr.p(f.x-f.w/3+i*f.w/6,4,f.z+30+i*22);
   c.fillStyle='#e8c96a';c.beginPath();c.ellipse(q.x,q.y,Math.max(2,13*q.s*.1),Math.max(1.5,8*q.s*.1),0,0,6.283);c.fill();
   c.strokeStyle='#b8963e';c.stroke();}});
 // river: a bright S-curve to the horizon
 c.beginPath();for(let i=0;i<=30;i++){const z=state.plane.dist+60+i*i*14;const x=riverX(z);const q=pr.p(x,0,z);i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y);}
 c.strokeStyle=b.water;c.lineWidth=26;c.lineCap='round';c.stroke();
 c.strokeStyle='#ffffff66';c.lineWidth=5;c.stroke();
 // road with dashes
 c.beginPath();for(let i=0;i<=30;i++){const z=state.plane.dist+60+i*i*14;const x=roadX(z);const q=pr.p(x,0,z);i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y);}
 c.strokeStyle='#5a5a5a';c.lineWidth=13;c.stroke();c.strokeStyle='#ffe9a8';c.setLineDash([16,20]);c.lineWidth=3;c.stroke();c.setLineDash([]);
 drawRailway(c,state,pr,t);drawBridgesCarsBoats(c,state,pr,t);
 drawRunway(c,state,pr);drawProps(c,state,pr,t);drawTown(c,state,pr);drawTrees(c,state,pr);
 drawTurbines(c,state,pr,t);drawBalloons(c,state,pr,t);
 drawTraffic(c,state,pr,t);drawBirds(c,state,pr,t);
 drawRings(c,state,pr,t);drawClouds(c,state,pr);
 if(state.camera!=='cockpit')drawAircraft(c,state,t);
 else drawCockpit(c,state,t);
 drawWeather(c,state,t);
}
function drawRunway(c,state,pr){
 const z=state.course.runwayZ,dz=z-state.plane.dist;if(dz<-300)return;
 // beacon pillar + named strip label so the landing strip reads from afar
 const strip=STRIPS[state.mission.biome*4+(state.mission.id%4)];
 const bq=pr.p(0,0,z);c.strokeStyle='#7bf1a866';c.lineWidth=5;
 c.beginPath();c.moveTo(bq.x,bq.y);c.lineTo(bq.x,bq.y-150);c.stroke();
 circle(c,bq.x,bq.y-156,7,'#7bf1a8');
 const bl=`${strip.name.toUpperCase()} · ${(Math.max(0,dz)/1000).toFixed(1)}km`;
 c.font='bold 14px system-ui';const bw=c.measureText(bl).width+20;
 c.beginPath();c.roundRect(bq.x-bw/2,bq.y-196,bw,26,8);c.fillStyle='rgba(8,24,20,.88)';c.fill();
 c.fillStyle='#7bf1a8';c.textAlign='center';c.fillText(bl,bq.x,bq.y-178);
 for(let i=1;i<=6;i++){const q=pr.p(0,10,z-i*260);if(q.y<H)circle(c,q.x,q.y,Math.max(2,6-i*.5),'#fee440cc');}
 const a=pr.p(-46,0,z),b=pr.p(46,0,z),d=pr.p(46,0,z+620),e=pr.p(-46,0,z+620);
 poly(c,[[a.x,a.y],[b.x,b.y],[d.x,d.y],[e.x,e.y]],'#3c4148');
 c.strokeStyle='#ffffff';c.lineWidth=Math.max(2,7*a.s*.14);
 c.beginPath();c.moveTo(a.x,a.y);c.lineTo(e.x,e.y);c.moveTo(b.x,b.y);c.lineTo(d.x,d.y);c.stroke();
 for(let i=0;i<7;i++){const q1=pr.p(0,0,z+40+i*86),q2=pr.p(0,0,z+82+i*86);
  c.strokeStyle='#ffffff';c.lineWidth=Math.max(2,9*q1.s*.12);c.beginPath();c.moveTo(q1.x,q1.y);c.lineTo(q2.x,q2.y);c.stroke();}
 for(let i=-3;i<=3;i++){if(!i)continue;const q=pr.p(i*12,0,z+14);c.fillStyle='#ffffff';c.fillRect(q.x-3,q.y-8,6,16);}
 // threshold lamps + windsock + hangar
 [-58,58].forEach(x=>{for(let i=0;i<6;i++){const q=pr.p(x,6,z+i*120);circle(c,q.x,q.y,Math.max(2,5*q.s*.1),'#fee440');}});
 const hs=pr.p(120,0,z+180);c.fillStyle='#8a5a3a';c.fillRect(hs.x,hs.y-52*hs.s*.12,110*hs.s*.12,52*hs.s*.12);
 poly(c,[[hs.x-6,hs.y-52*hs.s*.12],[hs.x+55*hs.s*.12,hs.y-84*hs.s*.12],[hs.x+116*hs.s*.12,hs.y-52*hs.s*.12]],state.biome.roof);
 const ws=pr.p(-92,0,z+90);c.strokeStyle='#333';c.lineWidth=3;c.beginPath();c.moveTo(ws.x,ws.y);c.lineTo(ws.x,ws.y-56);c.stroke();
 poly(c,[[ws.x,ws.y-56],[ws.x+38+Math.sin(state.plane.dist*.02)*6,ws.y-48],[ws.x,ws.y-40]],'#ff7b54');
}
function drawTown(c,state,pr){
 const b=state.biome;const sorted=[...state.course.houses].sort((a,d)=>d.z-a.z);
 sorted.forEach(h=>{const dz=h.z-state.plane.dist;if(dz<40||dz>3800)return;
  const q=pr.p(h.x,0,h.z),s=Math.min(1.9,q.s*.62),w=h.w*s,hh=h.h*s;
  c.fillStyle='#0000002a';c.beginPath();c.ellipse(q.x+8,q.y,w*.62,7*s,0,0,6.283);c.fill();
  c.fillStyle=h.kind===3?'#e8e2d2':b.town;c.fillRect(q.x-w/2,q.y-hh,w,hh);
  poly(c,[[q.x-w/2-4,q.y-hh],[q.x,q.y-hh-hh*.52],[q.x+w/2+4,q.y-hh]],b.roof);
  for(let r=0;r<4;r++)for(let col=0;col<4;col++){const lit=((r*4+col+h.kind*3)%5)/5<h.lit+.25;
   c.fillStyle=lit?'#ffd97a':'#7fc4e8';c.fillRect(q.x-w/2+5+col*w/4,q.y-hh+7+r*hh/4.4,Math.max(2,w/10),Math.max(2,hh/9));}
  c.fillStyle='#5a4632';c.fillRect(q.x-3*s,q.y-16*s,6*s,16*s); // door
  if(h.kind===4&&dz<2600){c.fillStyle='#ffffff88';for(let k=0;k<3;k++)circle(c,q.x+w*.3+k*7*s,q.y-hh-hh*.5-k*13*s,(5+k*3)*s,'#ffffff66');} // chimney smoke
  if(dz<3000){circle(c,q.x+w*.62,q.y-20*s,Math.max(1.6,3.4*s),'#fee440');c.strokeStyle='#333a';c.lineWidth=1.6;
   c.beginPath();c.moveTo(q.x+w*.62,q.y);c.lineTo(q.x+w*.62,q.y-20*s);c.stroke();} // street lamp
  if(h.kind===2){c.fillStyle='#f4f0e6';c.fillRect(q.x-5*s,q.y-hh*2.1,10*s,hh*1.2);poly(c,[[q.x-9*s,q.y-hh*2.1],[q.x,q.y-hh*2.75],[q.x+9*s,q.y-hh*2.1]],b.roof);}
  if(h.kind===1){c.fillStyle='#9aa7b1';c.fillRect(q.x+w*.28,q.y-hh*1.75,7*s,hh*.8);circle(c,q.x+w*.32,q.y-hh*1.82,11*s,'#c7d3dc');}});
}
function drawTrees(c,state,pr){
 const sorted=[...state.course.trees].sort((a,d)=>d.z-a.z);
 sorted.forEach(tr=>{const dz=tr.z-state.plane.dist;if(dz<35||dz>3400)return;
  const q=pr.p(tr.x,terrainHeight(tr.x,tr.z)*.4,tr.z),s=Math.min(1.2,q.s*.3)*tr.s;
  c.fillStyle='#00000026';c.beginPath();c.ellipse(q.x+6,q.y,20*s,5*s,0,0,6.283);c.fill();
  c.fillStyle='#5a4632';c.fillRect(q.x-2.5*s,q.y-18*s,5*s,18*s);
  if(tr.kind===0){poly(c,[[q.x-20*s,q.y-14*s],[q.x,q.y-64*s],[q.x+20*s,q.y-14*s]],'#2e6b3e');
   poly(c,[[q.x-15*s,q.y-34*s],[q.x,q.y-78*s],[q.x+15*s,q.y-34*s]],'#35784a');}
  else{circle(c,q.x,q.y-36*s,22*s,tr.kind===1?'#3e8a52':tr.kind===3?'#7fbf5a':'#6fae4e');if(tr.kind===3){circle(c,q.x-8*s,q.y-42*s,5*s,'#ffb7d5');circle(c,q.x+10*s,q.y-30*s,5*s,'#ffffff');}
   circle(c,q.x-15*s,q.y-24*s,15*s,'#4e9a5e');circle(c,q.x+15*s,q.y-25*s,16*s,'#35784a');}});
}
function drawRings(c,state,pr,t){
 state.course.rings.forEach((r,i)=>{const dz=r.z-state.plane.dist;if(dz<20||dz>5200||i<state.ringIndex)return;
  const q=pr.p(r.x,r.alt,r.z),rad=Math.max(9,r.radius*q.s*.62);
  const next=i===state.ringIndex;
  c.beginPath();c.ellipse(q.x,q.y,rad,rad*.92,0,0,6.283);
  c.strokeStyle=r.done?'#7bf1a8':r.missed?'#ff596488':next?'#fee440':'#ffffffcc';
  c.lineWidth=Math.max(3,rad*.13);c.stroke();
  c.beginPath();c.ellipse(q.x,q.y,rad*.82,rad*.75,0,0,6.283);
  c.strokeStyle=next?'#ff7b54':'#00c2ff88';c.lineWidth=Math.max(2,rad*.06);c.stroke();
  for(let k=0;k<8;k++){const a=k/8*6.283+t*(next?.9:.25);
   circle(c,q.x+Math.cos(a)*rad,q.y+Math.sin(a)*rad*.92,Math.max(2,rad*.07),next?'#ffffff':'#fee440');}
  const gq=pr.p(r.x,0,r.z);c.fillStyle='#00000026';c.beginPath();c.ellipse(gq.x,gq.y,rad*.9,Math.max(3,rad*.16),0,0,6.283);c.fill();
  if(next){c.strokeStyle='#fee44055';c.lineWidth=Math.max(3,rad*.16);c.beginPath();c.moveTo(q.x,q.y+rad);c.lineTo(gq.x,gq.y);c.stroke();}
  if(i<=state.ringIndex+2){const dl=Math.round(dz)+'m';c.font='bold 13px system-ui';const dw=c.measureText(dl).width+14;
   c.beginPath();c.roundRect(q.x+rad*.55,q.y+rad*.55,dw,20,6);c.fillStyle='rgba(10,20,38,.85)';c.fill();
   c.fillStyle='#cfe6ff';c.textAlign='center';c.fillText(dl,q.x+rad*.55+dw/2,q.y+rad*.55+15);}
  if(next){c.fillStyle='#14213d';const label='RING '+(i+1)+'/'+state.course.rings.length;
   c.font='bold 17px system-ui';const w=c.measureText(label).width+22;
   c.beginPath();c.roundRect(q.x-w/2,q.y-rad-42,w,28,8);c.fillStyle='#fee440';c.fill();
   c.fillStyle='#14213d';c.textAlign='center';c.fillText(label,q.x,q.y-rad-22);}
 });
}
function drawClouds(c,state,pr){
 state.course.clouds.forEach(cl=>{const dz=cl.z-state.plane.dist;if(dz<60||dz>4600)return;
  const q=pr.p(cl.x,cl.y,cl.z),s=Math.min(1.5,q.s*.5)*cl.s;
  c.fillStyle=state.biome.weather==='storm'?'#8a97a8cc':'#ffffffd9';
  [[0,0,58],[48,8,42],[-50,10,44],[18,-18,40]].forEach(o=>{c.beginPath();c.ellipse(q.x+o[0]*s,q.y+o[1]*s,o[2]*s,o[2]*.42*s,0,0,6.283);c.fill();});
  const sh=pr.p(cl.x+90,0,cl.z);c.fillStyle='#14301e33';c.beginPath();c.ellipse(sh.x,sh.y,150*s,20*s,0,0,6.283);c.fill();});
}
function drawBirds(c,state,pr,t){
 c.strokeStyle='#22304a';c.lineWidth=3;
 state.course.birds.forEach(bd=>{const dz=bd.z-state.plane.dist;if(dz<50||dz>2600)return;
  const q=pr.p(bd.x+Math.sin(t+bd.ph)*30,bd.y,bd.z),f=Math.sin(t*9+bd.ph)*7;
  c.beginPath();c.moveTo(q.x-17,q.y+f);c.quadraticCurveTo(q.x-5,q.y-7,q.x,q.y);
  c.quadraticCurveTo(q.x+5,q.y-7,q.x+17,q.y+f);c.stroke();});
}
function drawTraffic(c,state,pr,t){
 state.course.traffic.forEach(tr=>{const dz=tr.z-state.plane.dist;if(dz<80||dz>4200)return;
  const q=pr.p(tr.x+((t*36*tr.dir)%500),tr.alt,tr.z),s=Math.min(1.35,q.s*.55);
  c.save();c.translate(q.x,q.y);c.scale(tr.dir*s,s);c.fillStyle='#f4f7fa';
  c.beginPath();c.ellipse(0,0,54,10,0,0,6.283);c.fill();
  poly(c,[[-8,-2],[16,-26],[30,-26],[14,-2]],'#d7e3ee');poly(c,[[-48,-2],[-62,-22],[-48,-22],[-38,-2]],`hsl(${tr.hue||20} 75% 55%)`);
  c.fillStyle='#2b6a8a';for(let i=0;i<9;i++)c.fillRect(-34+i*8,-4,4,4);c.restore();
  c.strokeStyle='#ffffff55';c.lineWidth=3;c.beginPath();c.moveTo(q.x-tr.dir*60*s,q.y+4);c.lineTo(q.x-tr.dir*190*s,q.y+12);c.stroke();});
}
export function drawAircraft(c,state,t){
 const p=state.plane,ac=state.aircraft;
 const cx=W/2+p.roll*36,cy=492-p.pitch*30+Math.sin(t*2.2)*3;
 c.save();c.translate(cx,cy);c.rotate(p.roll*.34);
 c.fillStyle='#00000030';c.beginPath();c.ellipse(10,118,190,20,0,0,6.283);c.fill();
 const body=`hsl(${ac.hue} 62% 46%)`,dark=`hsl(${ac.hue} 58% 30%)`,light=`hsl(${ac.hue} 70% 62%)`;
 // wingtip contrail ribbons + exhaust puffs trailing toward the camera
 [-248,248].forEach(x=>{c.beginPath();c.moveTo(x,42);
  c.quadraticCurveTo(x*1.12,110,x*.92,190);c.quadraticCurveTo(x*.8,110,x-14,52);c.closePath();
  c.fillStyle='#ffffff3d';c.fill();});
 for(let i=0;i<5;i++)circle(c,Math.sin(t*7+i)*8,128+i*17,7+i*4,'#ffffff2e');
 // main wing (behind fuselage from chase view) with roundels + flaps
 poly(c,[[-252,26],[-58,-6],[58,-6],[252,26],[238,58],[58,34],[-58,34],[-238,58]],body);
 poly(c,[[-238,58],[-58,34],[58,34],[238,58],[228,74],[-228,74]],dark);
 [-168,168].forEach(x=>{circle(c,x,34,27,'#ffffff');circle(c,x,34,20,'#e63946');circle(c,x,34,11,'#ffffff');circle(c,x,34,6,'#1d3557');});
 c.fillStyle='#fee440';c.fillRect(-252,26,34,12);c.fillRect(218,26,34,12);
 c.fillStyle='#ffffffcc';c.fillRect(-120,20,10,40);c.fillRect(110,20,10,40);c.fillRect(-70,14,8,34);c.fillRect(62,14,8,34);
 if(p.flaps){c.fillStyle='#ffd166';c.fillRect(-150,66,86,13);c.fillRect(64,66,86,13);}
 // tailplane + fin
 poly(c,[[-104,96],[-24,78],[24,78],[104,96],[94,114],[-94,114]],dark);
 poly(c,[[-13,88],[0,34],[15,88],[7,104],[-7,104]],'#fee440');
 c.fillStyle='#14213d';c.font='bold 13px system-ui';c.textAlign='center';c.fillText(ac.reg,0,80);
 // fuselage
 const grad=c.createLinearGradient(-46,0,46,0);grad.addColorStop(0,dark);grad.addColorStop(.5,light);grad.addColorStop(1,dark);
 c.beginPath();c.ellipse(0,38,47,86,0,0,6.283);c.fillStyle=grad;c.fill();
 c.fillStyle='#ffffff';c.fillRect(-47,58,94,13);
 // canopy with pilot silhouette
 c.beginPath();c.ellipse(0,-6,27,42,0,0,6.283);c.fillStyle='#bfe9ff';c.fill();
 c.beginPath();c.ellipse(0,-6,21,35,0,0,6.283);c.fillStyle='#5aa9d6';c.fill();
 circle(c,0,4,11,'#8a5a3a');c.fillStyle='#22304a';c.beginPath();c.arc(0,1,12,3.4,6.0);c.fill();
 c.fillStyle='#ffffff88';c.beginPath();c.ellipse(-9,-20,7,20,-.4,0,6.283);c.fill();
 c.fillStyle='#14213d';c.font='bold 16px system-ui';c.textAlign='center';c.fillText(ac.reg,0,70);
 c.fillStyle='#fee440';c.fillRect(-47,80,94,8);
 // nose + spinning propeller disc ahead of the aircraft
 c.beginPath();c.ellipse(0,-52,30,20,0,0,6.283);c.fillStyle=dark;c.fill();
 c.save();c.translate(0,-62);c.rotate(t*38);
 c.fillStyle='#22304a77';c.beginPath();c.ellipse(0,0,62,8,0,0,6.283);c.fill();
 c.beginPath();c.ellipse(0,0,8,38,0,0,6.283);c.fill();c.restore();
 c.beginPath();c.ellipse(0,-62,64,40,0,0,6.283);c.strokeStyle='#ffffff44';c.lineWidth=3;c.stroke();
 circle(c,0,-62,9,'#fee440');
 // gear + nav lights
 if(p.gear){c.strokeStyle='#333';c.lineWidth=6;
  [[-42,72,-58,112],[42,72,58,112],[0,104,0,126]].forEach(l=>{c.beginPath();c.moveTo(l[0],l[1]);c.lineTo(l[2],l[3]);c.stroke();});
  [[-58,116],[58,116],[0,130]].forEach(q=>{circle(c,q[0],q[1],13,'#222');circle(c,q[0],q[1],6,'#c7d3dc');});}
 circle(c,-250,40,7,'#ff5964');circle(c,250,40,7,'#7bf1a8');
 if(Math.sin(t*6)>0)circle(c,0,96,6,'#ffffff');
 c.restore();
}
function drawCockpit(c,state,t){
 // instrument coaming: gauges lit across the bottom, nose ahead centre
 poly(c,[[0,H],[0,548],[360,500],[920,500],[W,548],[W,H]],'#1b2436');
 poly(c,[[520,520],[640,430],[760,520]],'#2b3a55');
 c.save();c.translate(640,428);c.rotate(t*38);c.fillStyle='#22304a88';
 c.beginPath();c.ellipse(0,0,120,13,0,0,6.283);c.fill();c.restore();
}
function drawWeather(c,state,t){
 const w=state.biome.weather;
 if(w==='storm'||w==='ash'){c.strokeStyle=w==='storm'?'#dbeafeaa':'#d9c7b299';c.lineWidth=2;
  for(let i=0;i<150;i++){const x=(i*89+t*620)%W,y=(i*137+t*880)%H;
   c.beginPath();c.moveTo(x,y);c.lineTo(x-9,y+24);c.stroke();}
  if(w==='storm'){const bx=180+((Math.floor(t*2)*337)%900);
   c.strokeStyle='#fff7ae';c.lineWidth=4;c.beginPath();let lx=bx,ly=40;c.moveTo(lx,ly);
   for(let i=0;i<6;i++){lx+=((i*53)%41)-20;ly+=44;c.lineTo(lx,ly);}c.stroke();
   c.strokeStyle='#fee44088';c.lineWidth=9;c.stroke();
   c.strokeStyle='#dbeafe77';c.lineWidth=1.6;
   for(let i=0;i<40;i++){const x=(i*97+t*300)%W,y=470+(i*61)%220;
    c.beginPath();c.ellipse(x,y,7,2.4,0,0,6.283);c.stroke();}}}
 if(w==='snow'){c.fillStyle='#ffffffcc';for(let i=0;i<170;i++){const x=(i*73+t*46)%W,y=(i*111+t*130)%H;circle(c,x,y,2+(i%3),'#ffffffcc');}}
 if(w==='fog'){const g=c.createLinearGradient(0,180,0,560);g.addColorStop(0,'#ffffff00');g.addColorStop(1,'#eef7ee99');
  c.fillStyle=g;c.fillRect(0,180,W,380);}
 if(w==='gust'){c.strokeStyle='#ffffff66';c.lineWidth=3;
  for(let i=0;i<16;i++){const y=90+i*34,x=((t*420+i*197)%(W+320))-160;
   c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+70,y-12,x+150,y);c.stroke();}}
}

function drawRailway(c,state,pr,t){
 // twin rails + sleepers sweeping in from the left, a train with lit windows
 c.beginPath();for(let i=0;i<=26;i++){const z=state.plane.dist+60+i*i*16;
  const q=pr.p(-560+Math.sin(z*.0007)*120,0,z);i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y);}
 c.strokeStyle='#4a4238';c.lineWidth=9;c.stroke();
 c.strokeStyle='#c7d3dc';c.lineWidth=2;c.setLineDash([10,14]);c.stroke();c.setLineDash([]);
 const tz=state.plane.dist+1500+((t*90)%900);
 for(let car=0;car<5;car++){const q=pr.p(-560+Math.sin((tz-car*150)*.0007)*120,16,tz-car*150);
  const s=Math.min(1.2,q.s*.5);c.fillStyle=car?'#2e6b8a':'#b8543f';
  c.fillRect(q.x-52*s,q.y-26*s,104*s,26*s);
  c.fillStyle='#ffd97a';for(let i=0;i<6;i++)c.fillRect(q.x-44*s+i*16*s,q.y-20*s,9*s,9*s);}
}
function drawBridgesCarsBoats(c,state,pr,t){
 state.course.bridges.forEach(br=>{const dz=br.z-state.plane.dist;if(dz<60||dz>4200)return;
  const a=pr.p(riverX(br.z)-190,14,br.z),d=pr.p(riverX(br.z)+190,14,br.z);
  c.strokeStyle='#8a6a4a';c.lineWidth=Math.max(3,16*a.s*.12);
  c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo((a.x+d.x)/2,a.y-46*a.s*.3,d.x,d.y);c.stroke();
  c.strokeStyle='#5a4632';c.lineWidth=2;
  for(let i=0;i<=6;i++){const x=a.x+(d.x-a.x)*i/6;c.beginPath();c.moveTo(x,a.y-8);c.lineTo(x,a.y+16*a.s*.12);c.stroke();}});
 state.course.cars.forEach(car=>{const z=car.z+((t*130*car.dir)%700);
  const dz=z-state.plane.dist;if(dz<50||dz>3600)return;
  const q=pr.p(roadX(z)+car.lane,5,z),s=Math.min(1.1,q.s*.42);
  c.fillStyle=`hsl(${car.hue} 70% 52%)`;c.fillRect(q.x-17*s,q.y-11*s,34*s,11*s);
  c.fillStyle='#dff3ff';c.fillRect(q.x-9*s,q.y-18*s,18*s,8*s);
  circle(c,q.x+car.dir*19*s,q.y-5*s,Math.max(1.5,3*s),'#fff7ae');});
 state.course.boats.forEach(bt=>{const z=bt.z+((t*46*bt.dir)%520);
  const dz=z-state.plane.dist;if(dz<60||dz>3800)return;
  const q=pr.p(riverX(z),4,z),s=Math.min(1.15,q.s*.45);
  poly(c,[[q.x-30*s,q.y],[q.x+30*s,q.y],[q.x+18*s,q.y+11*s],[q.x-18*s,q.y+11*s]],`hsl(${bt.hue} 65% 45%)`);
  poly(c,[[q.x,q.y-4*s],[q.x,q.y-46*s],[q.x+24*s,q.y-4*s]],'#ffffff');
  c.strokeStyle='#ffffff88';c.lineWidth=2;c.beginPath();
  c.moveTo(q.x-bt.dir*32*s,q.y+8*s);c.lineTo(q.x-bt.dir*86*s,q.y+14*s);c.stroke();});
}
function drawProps(c,state,pr,t){
 const sorted=[...state.course.props].sort((a,d)=>d.z-a.z);
 sorted.forEach(prp=>{const dz=prp.z-state.plane.dist;if(dz<45||dz>3400)return;
  const q=pr.p(prp.x,0,prp.z),s=Math.min(1.4,q.s*.5);
  if(prp.kind===0){c.fillStyle='#e8c96a';c.beginPath();c.ellipse(q.x,q.y-8*s,17*s,11*s,0,0,6.283);c.fill();
   c.strokeStyle='#b8963e';c.beginPath();c.ellipse(q.x,q.y-8*s,10*s,6*s,0,0,6.283);c.stroke();}
  else if(prp.kind===1){c.fillStyle='#c7d3dc';c.fillRect(q.x-11*s,q.y-58*s,22*s,58*s);
   poly(c,[[q.x-13*s,q.y-58*s],[q.x,q.y-76*s],[q.x+13*s,q.y-58*s]],'#8a5a3a');}
  else if(prp.kind===2){c.fillStyle='#a83e32';c.fillRect(q.x-30*s,q.y-30*s,60*s,30*s);
   poly(c,[[q.x-34*s,q.y-30*s],[q.x,q.y-52*s],[q.x+34*s,q.y-30*s]],'#6e2a22');
   c.strokeStyle='#fff';c.lineWidth=2.4*s;c.strokeRect(q.x-9*s,q.y-24*s,18*s,24*s);}
  else{circle(c,q.x,q.y-26*s,Math.max(1.8,4*s),'#fee440');
   c.strokeStyle='#333a';c.beginPath();c.moveTo(q.x,q.y);c.lineTo(q.x,q.y-26*s);c.stroke();}});
}
function drawTurbines(c,state,pr,t){
 state.course.turbines.forEach(tb=>{const dz=tb.z-state.plane.dist;if(dz<70||dz>4200)return;
  const q=pr.p(tb.x,0,tb.z),s=Math.min(1.3,q.s*.5),top=q.y-118*s;
  c.strokeStyle='#eef4f8';c.lineWidth=Math.max(2,6*s);
  c.beginPath();c.moveTo(q.x,q.y);c.lineTo(q.x,top);c.stroke();
  for(let i=0;i<3;i++){const a=tb.ph+t*2.4+i*2.094;
   c.beginPath();c.moveTo(q.x,top);c.lineTo(q.x+Math.cos(a)*46*s,top+Math.sin(a)*46*s);c.stroke();}
  circle(c,q.x,top,Math.max(2,5*s),'#ffffff');});
}
function drawBalloons(c,state,pr,t){
 state.course.balloons.forEach(bl=>{const dz=bl.z-state.plane.dist;if(dz<420||dz>4600)return;
  const q=pr.p(bl.x+Math.sin(t*.5+bl.hue)*26,bl.y+Math.sin(t*.8+bl.hue)*14,bl.z);
  const s=Math.min(.95,q.s*.5)*bl.s;
  for(let i=-2;i<=2;i++){c.fillStyle=`hsl(${(bl.hue+i*36+360)%360} 78% 58%)`;
   c.beginPath();c.ellipse(q.x+i*13*s,q.y,15*s,34*s,0,0,6.283);c.fill();}
  c.strokeStyle='#5a4632';c.lineWidth=1.8;
  c.beginPath();c.moveTo(q.x-14*s,q.y+28*s);c.lineTo(q.x-8*s,q.y+48*s);
  c.moveTo(q.x+14*s,q.y+28*s);c.lineTo(q.x+8*s,q.y+48*s);c.stroke();
  c.fillStyle='#8a5a3a';c.fillRect(q.x-11*s,q.y+48*s,22*s,15*s);});
}
