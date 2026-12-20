// Keyboard + mouse. Held keys feed the flight model; taps are queued as
// one-shot actions the main loop drains each frame.
export const input={left:false,right:false,up:false,down:false,throttleUp:false,throttleDown:false,mouseSteer:false,mouseX:0,mouseY:0,actions:[]};
const HELD={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ShiftLeft:'throttleUp',ShiftRight:'throttleUp',ControlLeft:'throttleDown',ControlRight:'throttleDown'};
const TAPS={Space:'drop',KeyF:'flaps',KeyG:'gear',KeyC:'camera',KeyT:'season',KeyB:'refit',KeyP:'pause',KeyH:'help',KeyM:'sound',KeyR:'restart',Enter:'start',Escape:'hangar',KeyN:'next',KeyL:'land'};
export function bindInput(canvas){
 addEventListener('keydown',e=>{if(HELD[e.code]){input[HELD[e.code]]=true;e.preventDefault();}
  else if(TAPS[e.code]&&!e.repeat){input.actions.push(TAPS[e.code]);e.preventDefault();}});
 addEventListener('keyup',e=>{if(HELD[e.code])input[HELD[e.code]]=false;});
 let drag=false;
 canvas.addEventListener('pointerdown',e=>{drag=true;input.mouseSteer=true;move(e);});
 addEventListener('pointerup',()=>{drag=false;input.mouseSteer=false;});
 canvas.addEventListener('pointermove',e=>{if(drag)move(e);});
 function move(e){const r=canvas.getBoundingClientRect();
  input.mouseX=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2.4));
  input.mouseY=Math.max(-1,Math.min(1,(.5-(e.clientY-r.top)/r.height)*2.4));}
 canvas.addEventListener('wheel',e=>{input.actions.push(e.deltaY<0?'throttle+':'throttle-');e.preventDefault();},{passive:false});
 canvas.addEventListener('click',()=>input.actions.push('click'));
}
export function drainActions(){const a=input.actions.slice();input.actions.length=0;return a;}
