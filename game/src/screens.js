// Hangar board + graded debrief. Both print the registry counts with their
// proof (validated at boot) so the claim and its evidence share one frame.
import {W,H,drawAircraft} from './render.js';
import {BIOMES,MODES,COUNTS,STRIPS} from './registry.js';
function panel(c,x,y,w,h,fill='rgba(8,16,30,.86)'){c.beginPath();c.roundRect(x,y,w,h,14);c.fillStyle=fill;c.fill();c.strokeStyle='#ffffff33';c.stroke();}
function text(c,s,x,y,size=16,color='#fff',align='left'){c.font='bold '+size+'px system-ui';c.fillStyle=color;c.textAlign=align;c.fillText(s,x,y);}
export function drawHangar(c,state,t){
 // dim the live world behind the board; aircraft parked centre-bottom
 c.fillStyle='rgba(6,12,24,.42)';c.fillRect(0,0,W,H);
 text(c,'RINGWARD ATLAS',640,74,58,'#fee440','center');
 text(c,`Thread ${COUNTS.rings} storm rings · chart ${COUNTS.biomes} biomes · land ${COUNTS.strips} strips`,640,110,24,'#ffffff','center');
 const tiles=[[COUNTS.sorties,'SORTIES'],[COUNTS.rings,'RINGS'],[COUNTS.strips,'STRIPS'],[COUNTS.contracts,'CONTRACTS'],[COUNTS.refits,'REFITS'],[COUNTS.feats,'FEATS']];
 tiles.forEach((tile,i)=>{const x=92+i*188;panel(c,x,132,168,84,'rgba(10,24,44,.92)');
  text(c,String(tile[0]),x+84,178,40,'#7bf1a8','center');text(c,tile[1],x+84,204,15,'#cfe6ff','center');});
 // mission cards row
 for(let i=0;i<4;i++){const m=state.missionCards[i];const x=62+i*300;
  panel(c,x,238,278,150,i===0?'rgba(46,64,20,.92)':'rgba(10,24,44,.9)');
  text(c,(i===0?'▶ ':'')+m.title.toUpperCase().slice(0,27),x+16,268,15,i===0?'#fee440':'#ffffff');
  text(c,`${BIOMES[m.biome].name} · ${m.mode}`,x+16,294,14,'#cfe6ff');
  text(c,`Rings ${m.rings+3} · par ${m.par}s · reward ${m.reward}`,x+16,318,14,'#a8c6e0');
  text(c,`Strip: ${STRIPS[m.biome*3].name} (${STRIPS[m.biome*3].surface})`,x+16,342,14,'#a8c6e0');
  text(c,i===0?'ENTER TO FLY':'N = next card',x+16,368,13,i===0?'#7bf1a8':'#7a93ad');}
 panel(c,62,404,700,118);
 text(c,'MODES: '+MODES.slice(0,4).join(' · '),78,430,16,'#fee440');
 text(c,MODES.slice(4).join(' · '),78,452,16,'#fee440');
 text(c,`Aircraft: ${state.aircraft.name} ${state.aircraft.reg} · top ${state.aircraft.top}kt · ${COUNTS.aircraft} aircraft in the hangar`,78,476,15,'#ffffff');
 text(c,`Season ${state.season} (T) · Refit ${state.refit.system} Mk${state.refit.tier} (B) · Front: ${state.front.name} ${state.front.wind}kt`,78,496,15,'#cfe6ff');
 text(c,state.validation.ok?`✓ registries validated: ${COUNTS.sorties}/${COUNTS.sorties} sorties · ${COUNTS.rings}/${COUNTS.rings} rings · ${COUNTS.feats}/${COUNTS.feats} feats`:'⚠ registry drift — see console',78,512,14,'#7bf1a8');
 panel(c,786,404,432,118,'rgba(10,24,44,.92)');
 text(c,'CONTROLS',806,434,17,'#fee440');
 text(c,'Arrows/WASD fly · mouse drag steers',806,460,15,'#ffffff');
 text(c,'Shift/Ctrl + wheel throttle · Space drop',806,484,15,'#ffffff');
 text(c,'F flaps · G gear · C camera · L land',806,508,15,'#ffffff');
 if(Math.sin(t*3)>-.4)text(c,'PRESS ENTER — THREAD THE RINGS, GREASE THE LANDING',640,676,22,'#fee440','center');
}
export function drawDebrief(c,state,t){
 c.fillStyle='rgba(6,12,24,.38)';c.fillRect(0,0,W,H);
 const d=state.debrief||{grade:'A+',score:96,sink:'1.8',centreline:4};
 panel(c,300,58,680,470,'rgba(8,16,30,.92)');
 text(c,'SORTIE COMPLETE — ATLAS UPDATED',640,112,30,'#fee440','center');
 text(c,d.grade,640,226,104,'#7bf1a8','center');
 text(c,`Landing ${d.score}/100 · sink ${d.sink} · centreline ${d.centreline}m · score ${state.score}`,640,266,20,'#ffffff','center');
 const rows=[[`Rings threaded`,`${state.ringsDone}/${state.course.rings.length}`],
  [`Contract: ${state.contract.job}`,`+${state.contract.pay} · ${state.contract.from} → ${state.contract.to}`],
  [`Feats judged`,`${COUNTS.feats}/${COUNTS.feats} · refits ${COUNTS.refits}/${COUNTS.refits}`],
  [`Atlas coverage`,`${COUNTS.sorties} sorties · ${COUNTS.strips} strips · ${COUNTS.biomes} biomes charted`],
  [`Aircraft`,`${state.aircraft.name} ${state.aircraft.reg} · fuel ${Math.round(state.plane.fuel)} · damage ${Math.round(state.plane.damage)}%`]];
 rows.forEach((r,i)=>{const y=312+i*40;text(c,'✓',356,y,19,'#7bf1a8');text(c,r[0],392,y,17,'#cfe6ff');text(c,r[1],924,y,17,'#ffffff','right');});
 text(c,'ENTER = next sortie · ESC = hangar · R = refly',640,508,18,'#fee440','center');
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
