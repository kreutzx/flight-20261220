// Procedural WebAudio: engine hum follows throttle, wind follows speed,
// ring chimes and a landing thump. No audio assets, starts on first gesture.
let ctx=null,engine=null,wind=null,muted=false;
export function ensureAudio(){
 if(ctx||muted)return;
 try{ctx=new (window.AudioContext||window.webkitAudioContext)();}catch{return;}
 const mk=(type,freq,gain)=>{const o=ctx.createOscillator(),g=ctx.createGain();
  o.type=type;o.frequency.value=freq;g.gain.value=gain;o.connect(g).connect(ctx.destination);o.start();return{o,g};};
 engine=mk('sawtooth',72,.015);wind=mk('triangle',220,.006);
}
export function audioFrame(throttle,speed){
 if(!ctx||muted)return;
 engine.o.frequency.value=58+throttle*96;engine.g.gain.value=.008+throttle*.026;
 wind.o.frequency.value=160+speed*2.4;wind.g.gain.value=.003+speed*.00012;
}
export function chime(good=true){
 if(!ctx||muted)return;const o=ctx.createOscillator(),g=ctx.createGain();
 o.type='sine';o.frequency.value=good?880:196;
 g.gain.setValueAtTime(.12,ctx.currentTime);
 g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.45);
 o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.5);
}
export function toggleMute(){muted=!muted;if(ctx)muted?ctx.suspend():ctx.resume();return muted;}
