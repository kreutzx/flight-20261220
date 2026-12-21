import {BIOMES,STRIPS,FRONTS,MISSIONS,SORTIES,RINGS,CONTRACTS,REFITS,FEATS,AIRCRAFT,MODES,SEASONS,WEATHER_SYSTEMS,COUNTS} from './registry.js';
// Boot validator: every advertised count must be a real registry length and
// every cross-reference must resolve, or the hangar board shows the drift.
export function validate(){
 const checks=[];
 const eq=(label,got,want)=>checks.push({label,ok:got===want,got,want});
 eq('sorties',SORTIES.length,1024);eq('rings',RINGS.length,512);
 eq('strips',STRIPS.length,64);eq('contracts',CONTRACTS.length,192);
 eq('refits',REFITS.length,96);eq('feats',FEATS.length,180);
 eq('biomes',BIOMES.length,16);eq('aircraft',AIRCRAFT.length,24);
 eq('missions',MISSIONS.length,128);eq('fronts',FRONTS.length,128);
 eq('modes',MODES.length,12);eq('seasons',SEASONS.length,8);
 eq('weather',WEATHER_SYSTEMS.length,16);
 const refsOk=SORTIES.every(s=>MISSIONS[s.mission]&&FRONTS[s.front])
  &&RINGS.every(r=>MISSIONS[r.mission])
  &&CONTRACTS.every(c=>BIOMES[c.biome])
  &&STRIPS.every(s=>BIOMES[s.biome]);
 checks.push({label:'cross-refs',ok:refsOk,got:refsOk?'all':'broken',want:'all'});
 const idsOk=[SORTIES,RINGS,STRIPS,CONTRACTS,REFITS,FEATS].every(a=>a.every((r,i)=>r.id===i));
 checks.push({label:'registry ids',ok:idsOk,got:idsOk?'sequential':'gap',want:'sequential'});
 const uniq=a=>new Set(a).size===a.length;
 const namesOk=uniq(STRIPS.map(x=>x.name))&&uniq(BIOMES.map(x=>x.name))&&uniq(AIRCRAFT.map(x=>x.reg));
 checks.push({label:'unique names',ok:namesOk,got:namesOk?'unique':'dupe',want:'unique'});
 const perBiome=BIOMES.every((b,bi)=>STRIPS.filter(x=>x.biome===bi).length===4
  &&CONTRACTS.filter(x=>x.biome===bi).length===12&&MISSIONS.filter(x=>x.biome===bi).length===8);
 checks.push({label:'per-biome rows',ok:perBiome,got:perBiome?'4/12/8':'drift',want:'4/12/8'});
 return {ok:checks.every(c=>c.ok),checks,counts:COUNTS};
}
