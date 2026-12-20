// Seeded procedural world: one course per sortie — rings to thread, a
// runway to land on, a town, river, fields, trees, traffic and birds.
// Same seed, same course, so screenshots are earned played state.
export function rng(seed){let s=seed>>>0||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
export function buildCourse(sortie,mission,biome){
 const r=rng(sortie.seed*7919+mission.id*104729);
 const rings=[];const n=mission.rings+3;
 for(let i=0;i<n;i++)rings.push({z:520+i*620+r()*180,x:(r()-.5)*300,alt:260+r()*460,radius:64-i*2,done:false,missed:false});
 const trees=[];for(let i=0;i<260;i++)trees.push({z:r()*6800,x:(r()-.5)*1500,s:.6+r()*1.3,kind:(r()*3)|0});
 const houses=[];for(let i=0;i<90;i++)houses.push({z:900+r()*5200,x:(r()<.5?-1:1)*(190+r()*520),w:26+r()*46,h:18+r()*44,kind:(r()*4)|0});
 const fields=[];for(let i=0;i<70;i++)fields.push({z:i*105+r()*40,x:(r()-.5)*1300,w:180+r()*360,c:(r()*4)|0});
 const clouds=[];for(let i=0;i<34;i++)clouds.push({z:r()*6800,x:(r()-.5)*1600,y:560+r()*420,s:.7+r()*1.6});
 const birds=[];for(let i=0;i<22;i++)birds.push({z:600+r()*5600,x:(r()-.5)*700,y:330+r()*300,ph:r()*6.28});
 const traffic=[];for(let i=0;i<5;i++)traffic.push({z:1400+i*1150+r()*400,x:(r()-.5)*900,alt:640+r()*260,dir:r()<.5?1:-1});
 const peaks=[];for(let i=0;i<26;i++)peaks.push({x:-1500+i*122+r()*60,h:120+r()*300,w:180+r()*220});
 return {rings,trees,houses,fields,clouds,birds,traffic,peaks,
  runwayZ:560+n*620+900,biome,seed:sortie.seed};
}
export function terrainHeight(x,z){
 return Math.sin(x*.004+z*.0011)*38+Math.cos(z*.0021-x*.0017)*30;
}
