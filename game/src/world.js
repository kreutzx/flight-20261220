// Seeded procedural world: one course per sortie — rings to thread, a
// runway to land on, two towns, river with boats and bridges, roads with
// cars, a railway, patchwork fields, orchards, wind turbines, balloons,
// traffic and bird flocks. Same seed, same course, so screenshots are
// earned played state, never a painted backdrop.
export function rng(seed){let s=seed>>>0||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
export function buildCourse(sortie,mission,biome){
 const r=rng(sortie.seed*7919+mission.id*104729);
 const rings=[];const n=mission.rings+3;
 for(let i=0;i<n;i++)rings.push({z:520+i*620+r()*180,x:(r()-.5)*300,alt:260+r()*460,radius:64-i*2,done:false,missed:false});
 const trees=[];for(let i=0;i<620;i++)trees.push({z:r()*7200,x:(r()-.5)*1700,s:.6+r()*1.5,kind:(r()*4)|0});
 // orchard rows: neat grids that read as patchwork from the chase view
 for(let row=0;row<7;row++)for(let i=0;i<14;i++)
  trees.push({z:700+row*820+i*46,x:(row%2?1:-1)*(330+((i*37)%180)),s:.75,kind:3});
 const houses=[];for(let i=0;i<190;i++)houses.push({z:500+r()*6200,x:(r()<.5?-1:1)*(150+r()*620),w:30+r()*54,h:20+r()*52,kind:(r()*5)|0,lit:r()});
 // a dense town centre the cover flies over: church, tower, market row
 for(let i=0;i<46;i++)houses.push({z:1050+i*58+r()*36,x:(i%2?1:-1)*(175+(i*53)%300),w:34+r()*40,h:26+r()*46,kind:i%9===0?2:i%7===0?1:(r()*3)|0,lit:r()});
 const fields=[];for(let i=0;i<150;i++)fields.push({z:i*52+r()*36,x:(r()-.5)*1500,w:170+r()*380,c:(r()*4)|0,rows:3+((r()*5)|0),hay:r()<.3});
 const clouds=[];for(let i=0;i<56;i++)clouds.push({z:r()*7200,x:(r()-.5)*1800,y:520+r()*460,s:.7+r()*1.8});
 const birds=[];for(let i=0;i<44;i++)birds.push({z:500+r()*6000,x:(r()-.5)*820,y:320+r()*320,ph:r()*6.28,flock:(i/7)|0});
 const traffic=[];for(let i=0;i<10;i++)traffic.push({z:950+i*720+r()*380,x:(r()-.5)*980,alt:600+r()*320,dir:r()<.5?1:-1,hue:(r()*360)|0});
 const peaks=[];for(let i=0;i<36;i++)peaks.push({x:-1700+i*102+r()*50,h:110+r()*320,w:170+r()*230});
 const balloons=[];for(let i=0;i<8;i++)balloons.push({z:900+i*780+r()*420,x:(r()-.5)*1100,y:430+r()*300,hue:(i*53+20)%360,s:.8+r()*.7});
 const turbines=[];for(let i=0;i<14;i++)turbines.push({z:800+i*470+r()*260,x:(i%2?1:-1)*(430+r()*420),ph:r()*6.28});
 const boats=[];for(let i=0;i<12;i++)boats.push({z:700+i*560+r()*300,dir:i%2?1:-1,hue:(i*67)%360});
 const cars=[];for(let i=0;i<26;i++)cars.push({z:r()*6800,dir:i%2?1:-1,hue:(i*41)%360,lane:(r()-.5)*16});
 const bridges=[1500,3100,4750].map(z=>({z:z+r()*240}));
 const props=[];for(let i=0;i<90;i++)props.push({z:r()*7000,x:(r()-.5)*1400,kind:(r()*4)|0}); // hay bales, silos, barns, lamps
 return {rings,trees,houses,fields,clouds,birds,traffic,peaks,balloons,turbines,boats,cars,bridges,props,
  runwayZ:560+n*620+900,biome,seed:sortie.seed};
}
export function terrainHeight(x,z){
 return Math.sin(x*.004+z*.0011)*38+Math.cos(z*.0021-x*.0017)*30;
}
export function riverX(z){return Math.sin(z*.0011)*330-240;}
export function roadX(z){return Math.cos(z*.0009)*260+300;}
