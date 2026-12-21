// Ringward Atlas main loop: sortie state machine (hangar → flying →
// debrief), ring threading, contract drops, graded landing, campaign save,
// and deterministic shot modes (?shot=cover|title|storm|victory) that play
// the simulation to a staged moment and freeze it for screenshots.
import {BIOMES,MISSIONS,SORTIES,CONTRACTS,REFITS,AIRCRAFT,SEASONS,FRONTS} from './registry.js';
import {validate} from './validate.js';
import {buildCourse} from './world.js';
import {newPlane,stepPlane,gradeLanding} from './physics.js';
import {input,bindInput,drainActions} from './input.js';
import {drawWorld,W,H} from './render.js';
import {drawHud} from './hud.js';
import {drawHangar,drawDebrief,drawHelp} from './screens.js';
import {ensureAudio,audioFrame,chime,toggleMute} from './audio.js';

const canvas=document.getElementById('game'),c=canvas.getContext('2d');
bindInput(canvas);
const params=new URLSearchParams(location.search);
const shot=params.get('shot');
let saved={};try{saved=JSON.parse(localStorage.getItem('ringward-atlas')||'{}');}catch{saved={};}
const state={screen:'hangar',camera:'chase',paused:false,help:false,score:0,
 ringsDone:0,ringIndex:0,drops:0,photos:0,message:'',messageUntil:0,
 validation:validate(),missionCards:[],debrief:null,finished:false};
console.log('ringward registries',state.validation);

function loadSortie(sortieId,seasonIdx){
 const sortie=SORTIES[((sortieId%SORTIES.length)+SORTIES.length)%SORTIES.length];
 const mission=MISSIONS[sortie.mission];
 state.sortie=sortie;state.mission=mission;state.biome=BIOMES[mission.biome];
 state.seasonIdx=seasonIdx??sortie.season;state.season=SEASONS[state.seasonIdx];
 state.front=FRONTS[(mission.id*SEASONS.length+state.seasonIdx)%FRONTS.length];
 state.contract=CONTRACTS[(mission.biome*12+mission.id)%CONTRACTS.length];
 state.refit=REFITS[(saved.refit||0)%REFITS.length];
 state.aircraft=AIRCRAFT[(saved.aircraft||5)%AIRCRAFT.length];
 state.course=buildCourse(sortie,mission,state.biome);
 state.plane=newPlane(state.aircraft);
 state.score=0;state.ringsDone=0;state.ringIndex=0;state.drops=0;state.photos=0;
 state.finished=false;state.debrief=null;
 state.missionCards=[0,1,2,3].map(i=>MISSIONS[(mission.id+i*7)%MISSIONS.length]);
}
function say(msg,t){state.message=msg;state.messageUntil=t+2.6;}
function finishSortie(t){
 if(state.finished)return;state.finished=true;
 const centre=state.plane.x;
 state.debrief=gradeLanding(state.plane,centre);
 state.score+=state.debrief.score*4+state.contract.pay;
 state.screen='debrief';chime(state.debrief.score>=62);
 saved.best=Math.max(saved.best||0,state.score);
 saved.sortie=(state.sortie.id+1)%SORTIES.length;
 try{localStorage.setItem('ringward-atlas',JSON.stringify(saved));}catch{}
}
function update(dt,t){
 for(const a of drainActions()){
  ensureAudio();
  if(a==='sound')say(toggleMute()?'Sound off':'Sound on',t);
  if(a==='help')state.help=!state.help;
  if(a==='pause'&&state.screen==='flying')state.paused=!state.paused;
  if(a==='camera'){state.camera=state.camera==='chase'?'cockpit':state.camera==='cockpit'?'tower':'chase';say('Camera: '+state.camera,t);}
  if(a==='season'){loadSortie(state.sortie.id,(state.seasonIdx+1)%SEASONS.length);say('Season: '+state.season,t);}
  if(a==='refit'){saved.refit=((saved.refit||0)+1)%REFITS.length;state.refit=REFITS[saved.refit];say(`Refit: ${state.refit.system} Mk${state.refit.tier}`,t);}
  if(a==='next'||a==='click'&&state.screen==='hangar'){saved.aircraft=((saved.aircraft||0)+1)%AIRCRAFT.length;loadSortie(state.sortie.id+1,state.seasonIdx);}
  if(a==='start'||a==='click'&&state.screen==='debrief'){
   if(state.screen==='debrief')loadSortie(state.sortie.id+1,state.seasonIdx);
   state.screen='flying';say('Thread the yellow ring!',t);}
  if(a==='hangar')state.screen='hangar';
  if(a==='restart'){loadSortie(state.sortie.id,state.seasonIdx);state.screen='flying';}
  if(a==='flaps'){state.plane.flaps=(state.plane.flaps+1)%3;say('Flaps '+state.plane.flaps,t);}
  if(a==='gear'){state.plane.gear=!state.plane.gear;say(state.plane.gear?'Gear down':'Gear up',t);}
  if(a==='throttle+')state.plane.throttle=Math.min(1,state.plane.throttle+.08);
  if(a==='throttle-')state.plane.throttle=Math.max(0,state.plane.throttle-.08);
  if(a==='drop'&&state.screen==='flying'){
   if(state.mission.mode.includes('Photo')){state.photos++;state.score+=90;say('Survey photo banked +90',t);}
   else{state.drops++;state.score+=110;say(`Contract crate away: ${state.contract.job} +110`,t);}chime(true);}
  if(a==='land'&&state.screen==='flying'){state.plane.dist=Math.max(state.plane.dist,state.course.runwayZ-900);say('Final approach — gear, flaps, centreline',t);}
 }
 if(state.screen!=='flying'||state.paused)return;
 input.refitBonus=state.refit.bonus;
 stepPlane(state.plane,state.aircraft,input,state.front,dt);
 audioFrame(state.plane.throttle,state.plane.speed);
 // ring threading: crossing the ring plane near its centre banks it
 const ring=state.course.rings[state.ringIndex];
 if(ring&&state.plane.dist>=ring.z){
  const dx=state.plane.x-ring.x,dy=state.plane.alt-ring.alt;
  if(Math.hypot(dx,dy)<ring.radius+34){ring.done=true;state.ringsDone++;state.score+=160;say(`Ring ${state.ringIndex+1} threaded +160`,t);chime(true);}
  else{ring.missed=true;say('Ring missed — keep flying',t);chime(false);}
  state.ringIndex++;}
 // touchdown / course end
 const p=state.plane;
 if(p.dist>=state.course.runwayZ+240&&(p.alt<26||p.dist>=state.course.runwayZ+560))finishSortie(t);
 if(p.alt<=0&&p.dist<state.course.runwayZ-400){p.damage=Math.min(100,p.damage+34);p.alt=60;p.speed=Math.max(p.speed,64);say('Hard bounce! Damage '+Math.round(p.damage)+'%',t);chime(false);}
 if(p.fuel<=0&&p.alt<40)finishSortie(t);
}
// ---- deterministic shot staging: autopilot flies to the moment, then freeze
function stageShot(name){
 if(name==='cover'){loadSortie(9,1);state.drops=2;state.photos=1;state.screen='flying';
  state.plane.dist=state.course.rings[1].z-430;state.plane.x=state.course.rings[1].x*.55;
  state.plane.alt=state.course.rings[1].alt+18;state.plane.speed=112;state.plane.heading=38;
  state.plane.roll=.18;state.plane.throttle=.72;state.ringIndex=1;state.ringsDone=1;
  state.course.rings[0].done=true;state.score=1240;say('Ring 1 threaded +160',10);}
 else if(name==='title'){loadSortie(9,1);state.screen='hangar';
  state.plane.dist=900;state.plane.alt=380;state.plane.speed=104;state.plane.heading=24;}
 else if(name==='storm'){loadSortie(58*8+3,3);state.drops=1; // Storm Highlands mission, winter front
  state.mission=MISSIONS[7*8+2];state.biome=BIOMES[7];state.season=SEASONS[3];
  state.front=FRONTS.find(f=>f.name==='Squall Line')||state.front;
  state.course=buildCourse(state.sortie,state.mission,state.biome);
  state.screen='flying';state.plane.dist=state.course.rings[2].z-640;
  state.plane.x=state.course.rings[2].x*.5;state.plane.alt=state.course.rings[2].alt+10;
  state.plane.speed=98;state.plane.heading=112;state.plane.roll=-.24;state.plane.throttle=.8;
  state.ringIndex=2;state.ringsDone=2;state.course.rings[0].done=true;state.course.rings[1].done=true;
  state.score=2380;say('Wind shear — hold the ring line',10);}
 else if(name==='victory'){loadSortie(9,1);state.drops=3;state.photos=2;state.screen='flying';
  state.course.rings.forEach(r=>r.done=true);state.ringsDone=state.course.rings.length;
  state.ringIndex=state.course.rings.length;state.score=3410;
  state.plane.dist=state.course.runwayZ+180;state.plane.x=3;state.plane.alt=8;
  state.plane.speed=58;state.plane.heading=36;state.plane.flaps=2;state.plane.gear=true;
  state.plane.vspeed=-1.8;state.plane.fuel=31;finishSortie(10);}
}
loadSortie(saved.sortie||9,saved.season);
if(shot)stageShot(shot);
let last=performance.now();
function frame(now){
 const t=now/1000;let dt=Math.min(.05,(now-last)/1000);last=now;
 if(shot){dt=0;} // frozen earned frame for screenshots
 else update(dt,t);
 drawWorld(c,state,shot?7.3:t);
 if(state.screen==='flying')drawHud(c,state,shot?7.3:t);
 if(state.screen==='hangar')drawHangar(c,state,shot?7.3:t);
 if(state.screen==='debrief'){drawHud(c,state,shot?7.3:t);drawDebrief(c,state,t);}
 if(state.help)drawHelp(c);
 if(state.paused){c.fillStyle='rgba(6,12,24,.55)';c.fillRect(0,0,W,H);
  c.font='bold 44px system-ui';c.fillStyle='#fee440';c.textAlign='center';c.fillText('PAUSED — P to resume',640,370);}
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
