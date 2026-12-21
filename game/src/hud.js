// HUD: compass ribbon, speed/altitude tapes, lit instrument cluster,
// minimap with course line, mission card and warning lamps. Altitude,
// speed and heading are always on screen, large enough to read at 300px.
import {W,H} from './render.js';
import {COUNTS,STRIPS,FEATS} from './registry.js';
function panel(c,x,y,w,h,fill='rgba(10,20,38,.82)'){c.beginPath();c.roundRect(x,y,w,h,12);c.fillStyle=fill;c.fill();c.strokeStyle='#ffffff33';c.lineWidth=1.5;c.stroke();}
function text(c,s,x,y,size=16,color='#fff',align='left',bold=true){c.font=(bold?'bold ':'')+size+'px system-ui';c.fillStyle=color;c.textAlign=align;c.fillText(s,x,y);}
export function drawHud(c,state,t){
 const p=state.plane;
 // compass ribbon
 panel(c,430,14,420,46);
 for(let d=-60;d<=60;d+=15){const hdg=Math.round((p.heading+d+360)%360);const x=640+d*3.1;
  const label=hdg===0?'N':hdg===90?'E':hdg===180?'S':hdg===270?'W':String(hdg).padStart(3,'0');
  text(c,label,x,42,hdg%90===0?19:14,hdg%90===0?'#fee440':'#cfe6ff','center');}
 polyTri(c,640,60);panel(c,596,66,88,26,'rgba(10,20,38,.92)');text(c,'HDG '+String(Math.round(p.heading)).padStart(3,'0')+'°',640,85,15,'#fee440','center');
 // speed tape (left) + altitude tape (right)
 tape(c,18,150,'SPD',Math.round(p.speed),'kt',0,220,p.speed<state.aircraft.stall+6?'#ff5964':'#7bf1a8');
 tape(c,W-112,150,'ALT',Math.round(p.alt),'ft',0,1400,'#7bf1a8');
 // mission card top-left
 panel(c,18,14,392,118);
 text(c,`${state.mission.verb} the ${state.biome.name}`.toUpperCase(),34,42,18,'#fee440');
 text(c,`${state.biome.name} · ${state.season} · ${state.front.name}`,34,66,15,'#cfe6ff');
 text(c,`Rings ${state.ringsDone}/${state.course.rings.length} · Score ${state.score} · ${state.contract.job}`,34,90,15,'#ffffff');
 text(c,`Wind ${state.front.wind}kt gust ${state.front.gust} · ${state.aircraft.name} ${state.aircraft.reg}`,34,114,14,'#a8c6e0');
 // counts strip top-right (title proof in every frame)
 panel(c,W-410,14,392,64);
 text(c,`${COUNTS.sorties} SORTIES · ${COUNTS.rings} RINGS · ${COUNTS.strips} STRIPS`,W-214,42,16,'#fee440','center');
 text(c,`${COUNTS.contracts} contracts · ${COUNTS.refits} refits · ${COUNTS.feats} feats · ${COUNTS.biomes} biomes`,W-214,66,14,'#cfe6ff','center');
 drawMinimap(c,state);drawInstruments(c,state,t);drawWarnings(c,state,t);drawLedger(c,state);drawFront(c,state,t);
}
function polyTri(c,x,y){c.beginPath();c.moveTo(x-9,y);c.lineTo(x+9,y);c.lineTo(x,y+11);c.closePath();c.fillStyle='#fee440';c.fill();}
function tape(c,x,y,label,val,unit,lo,hi,color){
 panel(c,x,y,94,300);text(c,label,x+47,y+24,15,'#fee440','center');
 for(let i=-3;i<=3;i++){const v=val+i*(label==='ALT'?100:20);const yy=y+150-i*36;
  if(v<lo||v>hi)continue;c.strokeStyle='#ffffff55';c.beginPath();c.moveTo(x+12,yy);c.lineTo(x+34,yy);c.stroke();
  text(c,String(Math.round(v)),x+62,yy+5,13,'#cfe6ff','center',false);}
 c.beginPath();c.roundRect(x+8,y+128,78,44,8);c.fillStyle='#0a1426';c.fill();c.strokeStyle=color;c.lineWidth=2;c.stroke();
 text(c,String(val),x+47,y+152,24,color,'center');text(c,unit,x+47,y+168,12,'#a8c6e0','center');
}
function drawMinimap(c,state){
 const x=W-196,y=92,w=178,h=196;panel(c,x,y,w,h);
 text(c,'ATLAS MAP',x+w/2,y+24,14,'#fee440','center');
 c.save();c.beginPath();c.roundRect(x+10,y+34,w-20,h-46,8);c.clip();
 c.fillStyle=state.biome.ground;c.fillRect(x+10,y+34,w-20,h-46);
 c.strokeStyle=state.biome.water;c.lineWidth=9;c.beginPath();
 for(let i=0;i<=20;i++){const yy=y+34+i*(h-46)/20,xx=x+w/2-34+Math.sin(i*.7)*22;i?c.lineTo(xx,yy):c.moveTo(xx,yy);}c.stroke();
 const total=state.course.runwayZ+620;
 state.course.rings.forEach((r,i)=>{const yy=y+34+(h-46)*(1-r.z/total),xx=x+w/2+r.x*.16;
  c.beginPath();c.arc(xx,yy,6,0,6.283);c.strokeStyle=r.done?'#7bf1a8':i===state.ringIndex?'#fee440':'#ffffff';c.lineWidth=2.5;c.stroke();});
 const ry=y+34+(h-46)*(1-state.course.runwayZ/total);
 c.fillStyle='#3c4148';c.fillRect(x+w/2-9,ry-26,18,30);c.strokeStyle='#fff';c.setLineDash([4,4]);
 c.beginPath();c.moveTo(x+w/2,ry+4);c.lineTo(x+w/2,ry-22);c.stroke();c.setLineDash([]);
 const py=y+34+(h-46)*(1-Math.min(1,state.plane.dist/total)),px=x+w/2+state.plane.x*.16;
 c.save();c.translate(px,py);c.rotate(state.plane.roll*.5);c.fillStyle='#fee440';
 c.beginPath();c.moveTo(0,-11);c.lineTo(8,9);c.lineTo(0,4);c.lineTo(-8,9);c.closePath();c.fill();c.restore();
 c.restore();
}
function gauge(c,x,y,r,label,value,frac,color){
 c.beginPath();c.arc(x,y,r,0,6.283);c.fillStyle='#101c30';c.fill();c.strokeStyle='#5a7a9a';c.lineWidth=3;c.stroke();
 for(let i=0;i<=10;i++){const a=Math.PI*.75+i/10*Math.PI*1.5;
  c.strokeStyle=i>8?'#ff5964':'#cfe6ff';c.lineWidth=2;c.beginPath();
  c.moveTo(x+Math.cos(a)*(r-7),y+Math.sin(a)*(r-7));c.lineTo(x+Math.cos(a)*(r-2),y+Math.sin(a)*(r-2));c.stroke();}
 const a=Math.PI*.75+Math.max(0,Math.min(1,frac))*Math.PI*1.5;
 c.strokeStyle=color;c.lineWidth=4;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*(r-10),y+Math.sin(a)*(r-10));c.stroke();
 c.beginPath();c.arc(x,y,5,0,6.283);c.fillStyle='#fee440';c.fill();
 text(c,label,x,y+r-8,11,'#a8c6e0','center');text(c,value,x,y+18,14,'#ffffff','center');
}
function drawInstruments(c,state,t){
 const p=state.plane;panel(c,300,H-118,680,104,'rgba(8,16,30,.88)');
 gauge(c,362,H-66,40,'AIRSPEED',String(Math.round(p.speed)),p.speed/220,'#7bf1a8');
 // artificial horizon
 c.save();c.beginPath();c.arc(462,H-66,40,0,6.283);c.clip();
 c.translate(462,H-66);c.rotate(-p.roll*.6);c.translate(0,p.pitch*22);
 c.fillStyle='#3a9ad9';c.fillRect(-60,-80,120,80);c.fillStyle='#8a5a3a';c.fillRect(-60,0,120,80);
 c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.moveTo(-60,0);c.lineTo(60,0);c.stroke();c.restore();
 c.beginPath();c.arc(462,H-66,40,0,6.283);c.strokeStyle='#5a7a9a';c.lineWidth=3;c.stroke();
 c.strokeStyle='#fee440';c.lineWidth=4;c.beginPath();c.moveTo(430,H-66);c.lineTo(452,H-66);c.moveTo(472,H-66);c.lineTo(494,H-66);c.stroke();
 text(c,'HORIZON',462,H-34,11,'#a8c6e0','center');
 gauge(c,562,H-66,40,'ALTIMETER',String(Math.round(p.alt)),p.alt/1400,'#7bf1a8');
 gauge(c,662,H-66,40,'VSI',(p.vspeed>=0?'+':'')+p.vspeed.toFixed(0),(p.vspeed+30)/60,p.vspeed<-12?'#ff5964':'#fee440');
 gauge(c,762,H-66,40,'FUEL',String(Math.round(p.fuel)),p.fuel/state.aircraft.fuel,p.fuel<18?'#ff5964':'#ffb703');
 gauge(c,862,H-66,40,'THROTTLE',Math.round(p.throttle*100)+'%',p.throttle,'#00f5d4');
 // lamps column
 const lamps=[['GEAR',p.gear?'#7bf1a8':'#445'],['FLAP '+p.flaps,p.flaps?'#fee440':'#445'],['STALL',p.stall&&Math.sin(t*10)>0?'#ff5964':'#445']];
 lamps.forEach((l,i)=>{c.beginPath();c.roundRect(918,H-104+i*32,52,24,6);c.fillStyle=l[1];c.fill();
  text(c,l[0],944,H-87+i*32,11,'#0a1426','center');});
}
function drawWarnings(c,state,t){
 const p=state.plane;let y=470;
 const warn=(s,color)=>{if(Math.sin(t*8)<-.2)return;panel(c,470,y,340,40,color);text(c,s,640,y+27,20,'#14213d','center');y+=48;};
 if(p.stall)warn('⚠ STALL — NOSE DOWN','#ff5964');
 else if(p.alt<150&&p.vspeed<-11)warn('⚠ SINK RATE','#ffb703');
 else if(state.front.gust>=7)warn('⚠ WIND SHEAR '+state.front.wind+'KT','#fee440');
 if(state.message&&t<state.messageUntil){panel(c,390,96,500,40,'rgba(10,20,38,.9)');
  text(c,state.message,640,123,19,'#7bf1a8','center');}
}

function drawLedger(c,state){
 // bottom-left ledger: contract, refit, next feat and atlas progress
 panel(c,18,468,272,118,'rgba(8,16,30,.88)');
 text(c,'ATLAS LEDGER',34,492,14,'#fee440');
 const feat=FEATS[(state.sortie.id*7+state.ringsDone)%FEATS.length];
 text(c,`Contract ${state.contract.job} +${state.contract.pay}`,34,514,13,'#ffffff');
 text(c,`${state.contract.from} → ${state.contract.to}`,34,532,12,'#a8c6e0');
 text(c,`Refit ${state.refit.system} Mk${state.refit.tier} (+${state.refit.bonus})`,34,550,13,'#cfe6ff');
 text(c,`Feat ${feat.name} ${'I'.repeat(feat.grade)} · drops ${state.drops} · photos ${state.photos}`,34,568,12,'#7bf1a8');
}
function drawFront(c,state,t){
 // bottom-right weather front + strip approach readout
 const x=W-290;panel(c,x,468,272,118,'rgba(8,16,30,.88)');
 text(c,'FRONT · '+state.front.name.toUpperCase().slice(0,22),x+16,492,13,'#fee440');
 const strip=STRIPS[state.mission.biome*4+(state.mission.id%4)];
 const dz=Math.max(0,state.course.runwayZ-state.plane.dist);
 text(c,`Wind ${state.front.wind}kt gust ${state.front.gust} · rain ${state.front.rain} · fog ${state.front.fog}`,x+16,514,13,'#ffffff');
 text(c,`${state.season} · ${state.biome.name}`,x+16,532,12,'#a8c6e0');
 text(c,`Strip ${strip.name} ${(dz/1000).toFixed(1)}km`,x+16,550,13,'#7bf1a8');
 text(c,`${strip.surface} ${strip.length}m · hdg ${String(strip.heading).padStart(3,'0')}° · elev ${strip.elev}ft`,x+16,568,12,'#cfe6ff');
 // wind arrow
 const a=(state.plane.heading-90)*Math.PI/180;
 c.strokeStyle='#00f5d4';c.lineWidth=3;c.beginPath();
 c.moveTo(x+238,506);c.lineTo(x+238+Math.cos(a)*20,506+Math.sin(a)*20);c.stroke();
 circle2(c,x+238,506,4,'#00f5d4');
}
function circle2(c,x,y,r,fill){c.beginPath();c.arc(x,y,r,0,6.283);c.fillStyle=fill;c.fill();}
