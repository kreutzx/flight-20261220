import {BIOMES,STRIPS,FRONTS,MISSIONS,SORTIES,RINGS,CONTRACTS,REFITS,FEATS,AIRCRAFT,COUNTS} from './registry.js';
// Boot validator: every advertised count must be a real registry length and
// every cross-reference must resolve, or the hangar board shows the drift.
export function validate(){
 const checks=[];
 const eq=(label,got,want)=>checks.push({label,ok:got===want,got,want});
 eq('sorties',SORTIES.length,432);eq('rings',RINGS.length,288);
 eq('strips',STRIPS.length,36);eq('contracts',CONTRACTS.length,96);
 eq('refits',REFITS.length,60);eq('feats',FEATS.length,120);
 eq('biomes',BIOMES.length,12);eq('aircraft',AIRCRAFT.length,18);
 eq('missions',MISSIONS.length,72);eq('fronts',FRONTS.length,72);
 const refsOk=SORTIES.every(s=>MISSIONS[s.mission]&&FRONTS[s.front])
  &&RINGS.every(r=>MISSIONS[r.mission])
  &&CONTRACTS.every(c=>BIOMES[c.biome])
  &&STRIPS.every(s=>BIOMES[s.biome]);
 checks.push({label:'cross-refs',ok:refsOk,got:refsOk?'all':'broken',want:'all'});
 const idsOk=[SORTIES,RINGS,STRIPS,CONTRACTS,REFITS,FEATS].every(a=>a.every((r,i)=>r.id===i));
 checks.push({label:'registry ids',ok:idsOk,got:idsOk?'sequential':'gap',want:'sequential'});
 return {ok:checks.every(c=>c.ok),checks,counts:COUNTS};
}
