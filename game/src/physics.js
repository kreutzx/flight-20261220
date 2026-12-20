// Flight model: throttle discipline, stall, flaps, gear, fuel burn,
// crosswind drift, airframe damage and a graded touchdown.
export function newPlane(ac){return{x:0,y:0,alt:420,speed:96,heading:24,pitch:0,roll:0,throttle:.62,flaps:0,gear:true,fuel:ac.fuel,damage:0,vspeed:0,dist:0,stall:false};}
export function stepPlane(p,ac,input,front,dt){
 const refit=input.refitBonus||0;
 const top=ac.top+refit*3,stallSpeed=ac.stall-p.flaps*4;
 if(input.throttleUp)p.throttle=Math.min(1,p.throttle+dt*.55);
 if(input.throttleDown)p.throttle=Math.max(0,p.throttle-dt*.55);
 const target=stallSpeed-14+p.throttle*(top-stallSpeed+14)-(p.gear?7:0)-p.flaps*5;
 p.speed+=(target-p.speed)*Math.min(1,dt*.55);
 p.stall=p.speed<stallSpeed+3;
 const agility=ac.agility*(p.stall?.35:1);
 if(input.left)p.roll=Math.max(-1,p.roll-dt*2.6*agility);
 if(input.right)p.roll=Math.min(1,p.roll+dt*2.6*agility);
 if(!input.left&&!input.right)p.roll*=(1-Math.min(1,dt*2.2));
 if(input.up)p.pitch=Math.min(1,p.pitch+dt*2.1*agility);
 if(input.down)p.pitch=Math.max(-1,p.pitch-dt*2.1*agility);
 if(!input.up&&!input.down)p.pitch*=(1-Math.min(1,dt*1.7));
 if(input.mouseSteer){p.roll+=(input.mouseX-p.roll)*Math.min(1,dt*5);p.pitch+=(input.mouseY-p.pitch)*Math.min(1,dt*5);}
 p.heading=(p.heading+p.roll*38*dt+360)%360;
 const wind=front?front.wind:8,gust=front?front.gust:0;
 const cross=Math.sin((p.heading-90)*Math.PI/180)*wind*.16;
 p.x+= (p.roll*46+cross)*dt;
 p.x=Math.max(-260,Math.min(260,p.x));
 const lift=(p.speed-stallSpeed)*.09*ac.climb;
 p.vspeed=p.pitch*26+lift-4-(p.stall?17:0)+Math.sin(p.dist*.01)*gust*.35;
 p.alt+=p.vspeed*dt*3.2;
 p.dist+=p.speed*dt*.55;
 p.fuel=Math.max(0,p.fuel-dt*(.22+p.throttle*.5));
 if(p.fuel<=0){p.throttle=0;}
 if(p.alt<=0){p.alt=0;}
 return p;
}
export function gradeLanding(p,centreline){
 const sink=Math.abs(Math.min(0,p.vspeed));
 let score=100-sink*4-Math.abs(centreline)*.55-Math.max(0,p.speed-72)*1.1-(p.gear?0:38)-p.damage*.4;
 score=Math.max(0,Math.min(100,Math.round(score)));
 const grade=score>=92?'A+':score>=84?'A':score>=74?'B':score>=62?'C':score>=48?'D':'ROUGH';
 return {score,grade,sink:sink.toFixed(1),centreline:Math.round(Math.abs(centreline))};
}
