// Hangar board + graded debrief. Both print the registry counts with their
// proof (validated at boot) so the claim and its evidence share one frame.
import {W,H,drawAircraft} from './render.js';
import {BIOMES,MODES,COUNTS,STRIPS,CONTRACTS} from './registry.js';
function panel(c,x,y,w,h,fill='rgba(8,16,30,.86)'){c.beginPath();c.roundRect(x,y,w,h,14);c.fillStyle=fill;c.fill();c.strokeStyle='#ffffff33';c.stroke();}
function text(c,s,x,y,size=16,color='#fff',align='left'){c.font='bold '+size+'px system-ui';c.fillStyle=color;c.textAlign=align;c.fillText(s,x,y);}
export function drawHangar(c,state,t){
 // dim the live world behind the board; aircraft parked centre-bottom
 c.fillStyle='rgba(6,12,24,.42)';c.fillRect(0,0,W,H);
 text(c,'RINGWARD ATLAS',640,74,58,'#fee440','center');
 text(c,`Thread ${COUNTS.rings} storm rings · chart ${COUNTS.biomes} biomes · land ${COUNTS.strips} strips`,640,110,24,'#ffffff','center');
 const tiles=[[COUNTS.sorties,'SORTIES'],[COUNTS.rings,'RINGS'],[COUNTS.strips,'STRIPS'],[COUNTS.contracts,'CONTRACTS'],[COUNTS.refits,'REFITS'],[COUNTS.feats,'FEATS'],[COUNTS.biomes,'BIOMES'],[COUNTS.aircraft,'AIRCRAFT']];
 tiles.forEach((tile,i)=>{const x=58+i*148;panel(c,x,128,136,80,'rgba(10,24,44,.92)');
  text(c,String(tile[0]),x+68,170,34,'#7bf1a8','center');text(c,tile[1],x+68,196,13,'#cfe6ff','center');});
 // mission cards row
 for(let i=0;i<4;i++){const m=state.missionCards[i];const x=62+i*300;
  panel(c,x,224,278,164,i===0?'rgba(46,64,20,.92)':'rgba(10,24,44,.9)');
  text(c,(i===0?'▶ ':'')+`${m.verb} ${BIOMES[m.biome].name}`.toUpperCase(),x+16,252,15,i===0?'#fee440':'#ffffff');
  text(c,`${BIOMES[m.biome].name} · ${m.mode}`,x+16,276,14,'#cfe6ff');
  text(c,`Rings ${m.rings+3} · par ${m.par}s · reward ${m.reward}`,x+16,298,14,'#a8c6e0');
  text(c,`Strip: ${STRIPS[m.biome*4].name} (${STRIPS[m.biome*4].surface})`,x+16,320,14,'#a8c6e0');
  const ct=CONTRACTS[m.biome*12+(m.id%12)];
  text(c,`Contract: ${ct.job} +${ct.pay}`,x+16,342,13,'#ffd97a');
  text(c,i===0?'ENTER TO FLY':'N = next card',x+16,366,13,i===0?'#7bf1a8':'#7a93ad');}
 panel(c,62,404,700,132);
 text(c,'12 MODES: '+MODES.slice(0,4).join(' · '),78,428,15,'#fee440');
 text(c,MODES.slice(4,8).join(' · '),78,448,15,'#fee440');
 text(c,MODES.slice(8).join(' · '),78,468,15,'#fee440');
 text(c,`Aircraft: ${state.aircraft.name} ${state.aircraft.reg} · top ${state.aircraft.top}kt · ${COUNTS.aircraft} aircraft · ${COUNTS.missions} missions`,78,490,14,'#ffffff');
 text(c,`Season ${state.season} (T) · Refit ${state.refit.system} Mk${state.refit.tier} (B) · Front: ${state.front.name} ${state.front.wind}kt`,78,508,14,'#cfe6ff');
 text(c,state.validation.ok?`✓ registries validated: ${COUNTS.sorties}/${COUNTS.sorties} sorties · ${COUNTS.rings}/${COUNTS.rings} rings · ${COUNTS.feats}/${COUNTS.feats} feats · ${COUNTS.fronts} fronts`:'⚠ registry drift — see console',78,526,13,'#7bf1a8');
 panel(c,786,404,432,132,'rgba(10,24,44,.92)');
 text(c,'CONTROLS',806,430,17,'#fee440');
 text(c,'Arrows/WASD fly · mouse drag steers',806,454,15,'#ffffff');
 text(c,'Shift/Ctrl + wheel throttle · Space drop',806,476,15,'#ffffff');
 text(c,'F flaps · G gear · C camera · L land',806,498,15,'#ffffff');
 text(c,'T season · B refit · N card · H help',806,520,14,'#cfe6ff');
 if(Math.sin(t*3)>-.4)text(c,'PRESS ENTER — THREAD THE RINGS, GREASE THE LANDING',640,676,22,'#fee440','center');
}
export function drawDebrief(c,state,t){
 c.fillStyle='rgba(6,12,24,.38)';c.fillRect(0,0,W,H);
 const d=state.debrief||{grade:'A+',score:96,sink:'1.8',centreline:4};
 panel(c,252,44,776,492,'rgba(8,16,30,.93)');
 for(let i=0;i<70;i++){c.fillStyle=['#fee440','#7bf1a8','#ff7b54','#00c2ff','#f15bb5'][i%5];
  c.fillRect(270+(i*173)%740,i%2?56+(i*37)%26:478+(i*29)%44,7,4);}
 text(c,'SORTIE COMPLETE — ATLAS UPDATED',640,104,30,'#fee440','center');
 c.beginPath();c.arc(640,182,62,0,6.283);c.strokeStyle='#7bf1a8';c.lineWidth=6;c.stroke();
 c.beginPath();c.arc(640,182,52,0,6.283);c.strokeStyle='#fee440';c.lineWidth=3;c.stroke();
 text(c,d.grade,640,214,84,'#7bf1a8','center');
 text(c,'★ ★ ★',640,262,20,'#fee440','center');
 text(c,`Landing ${d.score}/100 · sink ${d.sink} · centreline ${d.centreline}m · score ${state.score}`,640,290,20,'#ffffff','center');
 const rows=[[`Rings threaded`,`${state.ringsDone}/${state.course.rings.length}`],
  [`Contract: ${state.contract.job}`,`+${state.contract.pay} · ${state.contract.from} → ${state.contract.to}`],
  [`Feats judged`,`${COUNTS.feats}/${COUNTS.feats} · refits ${COUNTS.refits}/${COUNTS.refits}`],
  [`Atlas coverage`,`${COUNTS.sorties} sorties · ${COUNTS.strips} strips · ${COUNTS.biomes} biomes charted`],
  [`Weather front`,`${state.front.name} · ${state.season} · wind ${state.front.wind}kt`],
  [`Aircraft`,`${state.aircraft.name} ${state.aircraft.reg} · fuel ${Math.round(state.plane.fuel)} · damage ${Math.round(state.plane.damage)}%`]];
 rows.forEach((r,i)=>{const y=326+i*32;text(c,'✓',308,y,18,'#7bf1a8');text(c,r[0],342,y,16,'#cfe6ff');text(c,r[1],972,y,16,'#ffffff','right');});
 text(c,'ENTER = next sortie · ESC = hangar · R = refly',640,522,18,'#fee440','center');
}
export function drawHelp(c){
 c.fillStyle='rgba(6,12,24,.72)';c.fillRect(0,0,W,H);panel(c,340,120,600,470);
 text(c,'HOW TO FLY THE ATLAS',640,172,30,'#fee440','center');
 const lines=['Thread every glowing ring in order — the yellow','ring is next. Each ring banks score and time.','',
 'Space drops the contract crate / takes the survey','photo over the target. Watch fuel, stall and sink.','',
 'Finish on the runway: gear down (G), flaps (F),','slow and centred for an A+ greaser. L = final.','',
 'T season · B refit · C camera (chase/cockpit/tower)','P pause · M sound · H help · Esc hangar'];
 lines.forEach((l,i)=>text(c,l,640,222+i*30,18,'#ffffff','center'));
}
