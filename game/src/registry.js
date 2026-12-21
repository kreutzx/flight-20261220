// Ringward Atlas registries. Every headline count in the title, hangar and
// debrief is a length of one of these tables, cross-checked by validate.js
// at boot. Content scales by adding rows here, never by editing the engine.
export const BIOMES=[
 {name:'Emerald Valley',sky:['#7ec8f7','#dff3ff'],far:'#5b8f6e',mid:'#3f7a4e',ground:'#58a05c',field:['#7fbf5a','#e8d27a','#4e9a52','#c9e29a'],water:'#2e9fd8',accent:'#ffb703',town:'#f4e3c1',roof:'#b8543f',weather:'clear'},
 {name:'Ember Canyon',sky:['#f7b267','#ffe8c9'],far:'#a65a3a',mid:'#8a452c',ground:'#c47b4a',field:['#d99a5b','#b96a3e','#e8c07a','#9c5533'],water:'#3aa6a0',accent:'#ffd166',town:'#f2d5ae',roof:'#7a3b2e',weather:'gust'},
 {name:'Snowpeak Range',sky:['#a8d8f0','#f4fbff'],far:'#dfeef7',mid:'#b9d4e6',ground:'#eef6fb',field:['#ffffff','#d9ecf7','#c4ddef','#f7fcff'],water:'#7fc4e8',accent:'#ff5964',town:'#e8eef4',roof:'#546e7a',weather:'snow'},
 {name:'Coral Islands',sky:['#5fd4e8','#e0fbff'],far:'#3aa88f',mid:'#2b8a74',ground:'#f2e2a4',field:['#ffe9a8','#8fd694','#f7d774','#6fc7a5'],water:'#12a5c4',accent:'#ff7b54',town:'#fff3d6',roof:'#e76f51',weather:'clear'},
 {name:'Ashfall Volcano',sky:['#6b5b73','#c9a68a'],far:'#4a3f4d',mid:'#5d4a42',ground:'#6e5a4e',field:['#7a6655','#59473c','#8a7460','#4e3d34'],water:'#e76f51',accent:'#ffb703',town:'#d9c7b2',roof:'#3d2c29',weather:'ash'},
 {name:'Mistwood Lakes',sky:['#9fc5b8','#eef7ee'],far:'#5f8575',mid:'#476b5c',ground:'#5e8f6a',field:['#79a87e','#a8c69a','#4e7a5e','#c9d9a8'],water:'#4e9a9a',accent:'#ffd166',town:'#efe6cc',roof:'#6b4f35',weather:'fog'},
 {name:'Neon Night City',sky:['#141b3d','#3d2b63'],far:'#232a52',mid:'#1b2142',ground:'#252b4a',field:['#2e3560','#3a2b63','#1f4a5e','#46306e'],water:'#1b6a8a',accent:'#00f5d4',town:'#2b3260',roof:'#f15bb5',weather:'night'},
 {name:'Storm Highlands',sky:['#5a6b84','#a8b8c9'],far:'#4a5a6e',mid:'#3d4f42',ground:'#4e6b52',field:['#5e7f5e','#7a9a6a','#46604e','#8aa87a'],water:'#3a7ca5',accent:'#fee440',town:'#e2d9c4',roof:'#5a4632',weather:'storm'},
 {name:'Golden Steppe',sky:['#8fd0f7','#fff3d6'],far:'#c9a86a',mid:'#b08d4e',ground:'#d9b96a',field:['#e8d27a','#c9a84e','#f2e29a','#b8963e'],water:'#4e9fd8',accent:'#e76f51',town:'#f7ecd2',roof:'#a65a3a',weather:'gust'},
 {name:'Bamboo Highlands',sky:['#a8e6c9','#f2fff5'],far:'#4e8a62',mid:'#3a7050',ground:'#4e9a5e',field:['#6fbf7a','#a8d97a','#3e8a52','#c9e8a0'],water:'#3aa88f',accent:'#ffb703',town:'#f4ecd8',roof:'#8a5a3a',weather:'fog'},
 {name:'Crimson Mesa',sky:['#f79d84','#ffe3d3'],far:'#9c4a3a',mid:'#843e30',ground:'#b85c42',field:['#c97a54','#a6503a','#e09a6a','#8f4230'],water:'#2e8a9a',accent:'#fee440',town:'#f2dbc2',roof:'#6e3327',weather:'clear'},
 {name:'Aurora Tundra',sky:['#0f2b3d','#1b4a5e'],far:'#2b5a6e',mid:'#224a52',ground:'#d9eef2',field:['#eef7f9','#c4e2ea','#a8d0dc','#ffffff'],water:'#2b8aaa',accent:'#7bf1a8',town:'#e8f2f4',roof:'#3a6a7a',weather:'night'},
 {name:'Lavender Coast',sky:['#8ec9eb','#f3e8ff'],far:'#7a6aa8',mid:'#5e8a6e',ground:'#8a9a5e',field:['#b8a6d9','#e8d27a','#7fbf5a','#d9c2e8'],water:'#2e8ac4',accent:'#f15bb5',town:'#fff6e8',roof:'#7a4a8a',weather:'clear'},
 {name:'Sapphire Fjords',sky:['#6ab4e8','#e0f4ff'],far:'#3a6a8a',mid:'#2e5a52',ground:'#4e7a62',field:['#6fae7a','#a8c69a','#3e6b52','#c9d9a8'],water:'#1266a8',accent:'#fee440',town:'#f4ecd8',roof:'#8a3a2e',weather:'fog'},
 {name:'Amber Savannah',sky:['#f7c873','#fff0d0'],far:'#b08a4e',mid:'#9c7a3e',ground:'#c9a854',field:['#e0bc62','#b8963e','#d9a84e','#8a9a4e'],water:'#3a9ab8',accent:'#e76f51',town:'#f7e8c8',roof:'#7a4a2e',weather:'gust'},
 {name:'Frostpine Taiga',sky:['#b8d8e8','#f7fcff'],far:'#5e7a8a',mid:'#3e5e52',ground:'#dfeef0',field:['#ffffff','#c4dde6','#a8c8b8','#eef7f9'],water:'#5aa8c4',accent:'#ff7b54',town:'#efe4d0',roof:'#4a3a2e',weather:'snow'},
];
const STRIP_A=['Kite','Heron','Lantern','Compass','Willow','Cinder','Harbour','Summit','Meadow','Beacon','Falcon','Tide','Ember','Juniper','Marigold','Quartz'];
const STRIP_B=['Field','Strip','Roost','Landing','Yard','Gate','Reach','Shelf','Hollow','Point','Terrace','Watch','Crossing','Haven','Lookout','Flats'];
const SURFACES=['grass','gravel','tarmac','ice','sand','rooftop'];
export const STRIPS=[];
BIOMES.forEach((b,bi)=>{for(let i=0;i<4;i++)STRIPS.push({id:STRIPS.length,name:STRIP_A[(bi*4+i)%16]+' '+STRIP_B[(bi*3+i*5)%16],biome:bi,surface:SURFACES[(bi+i)%6],length:420+((bi*137+i*211)%780),heading:(bi*37+i*119)%360,elev:40+((bi*89+i*57)%900),lamps:6+((bi+i)%7),fuel:(bi+i)%3!==0});});
export const SEASONS=['Spring Thaw','Summer Thermals','Autumn Gales','Winter Whiteout','Monsoon Break','Aurora Dark','Harvest Haze','Solstice Glow'];
export const WEATHER_SYSTEMS=['Jet-Stream Ribbon','Squall Line','Ridge Rotor','Katabatic Drain','Sea-Breeze Front','Thermal Column','Fog Bank','Hail Shaft','Crosswind Veil','Glass Calm','Dust Devil Alley','Lightning Anvil','Foehn Wall','Monsoon Pulse','Trade-Wind Lane','Ice-Crystal Veil'];
export const FRONTS=[];WEATHER_SYSTEMS.forEach((w,wi)=>SEASONS.forEach((s,si)=>FRONTS.push({id:FRONTS.length,name:w,season:s,wind:4+((wi*7+si*11)%34),gust:(wi+si)%9,rain:(wi*si)%4,fog:(wi+2*si)%3})));
export const MODES=['Ring Thread','Cargo Drop','Canyon Dash','Strip Landing','Rescue Sweep','Photo Survey','Storm Slalom','Night Beacon Run','Balloon Escort','Lighthouse Relay','Glacier Survey','Festival Banner Run'];
const MISSION_VERBS=['Thread','Chart','Sweep','Race','Ferry','Survey','Escort','Relay'];
export const MISSIONS=[];
BIOMES.forEach((b,bi)=>{for(let i=0;i<8;i++){const mode=MODES[(bi+i)%12];MISSIONS.push({id:MISSIONS.length,biome:bi,mode,verb:MISSION_VERBS[i],title:`${MISSION_VERBS[i]} the ${b.name} ${mode.split(' ')[0]}s`,rings:4+((bi+i)%5),par:75+((bi*13+i*17)%90),reward:120+((bi*31+i*47)%480)});}});
export const SORTIES=[];MISSIONS.forEach(m=>SEASONS.forEach((s,si)=>SORTIES.push({id:SORTIES.length,mission:m.id,season:si,front:(m.id*SEASONS.length+si)%FRONTS.length,seed:1000+m.id*97+si*131})));
export const RINGS=[];MISSIONS.forEach(m=>{for(let i=0;i<4;i++)RINGS.push({id:RINGS.length,mission:m.id,leg:i+1,radius:26-((m.id+i)%4)*3,alt:180+((m.id*53+i*97)%620)});});
const JOBS=['Mail','Medicine','Survey Film','Seed & Tools','Lighthouse Oil','School Books','River Charts','Festival Banners','Vaccine Coldbox','Tide Gauges','Orchard Grafts','Radio Valves'];
export const CONTRACTS=[];BIOMES.forEach((b,bi)=>JOBS.forEach((j,ji)=>CONTRACTS.push({id:CONTRACTS.length,biome:bi,job:j,from:STRIPS[bi*4+(ji%4)].name,to:STRIPS[bi*4+((ji+1)%4)].name,pay:40+((bi*29+ji*53)%260)})));
const SYSTEMS=['Engine','Propeller','Wing Kit','Fuel Tanks','Flaps','Turbocharger','Rudder','Skis & Floats','Ring Magnet','Cargo Winch','Storm Glass','Night Lamps','De-Ice Boots','Gyro Compass','Cargo Parachute','Rain Gutters'];
export const REFITS=[];SYSTEMS.forEach((s,si)=>{for(let t=1;t<=6;t++)REFITS.push({id:REFITS.length,system:s,tier:t,bonus:t*2+si%3});});
const VIRTUES=['Threader','Greaser','Navigator','Storm Rider','Night Owl','Cartographer','Rescuer','Photographer','Fuel Miser','Crosswind Hand','Ring Keeper','Strip Master','Cloud Reader','River Follower','Peak Skimmer','Beacon Chaser','Cargo Saint','Tailwind Banker','Stall Dancer','Compass True','Atlas Maker','Front Runner','Island Hopper','Aurora Witness','Bridge Dipper','Balloon Escort','Fjord Runner','Savanna Drifter','Taiga Tracker','Lavender Scout','Greaser Supreme','Ledger Keeper','Dawn Patrol','Harvest Hand','Solstice Flyer','Compass Rose'];
export const FEATS=[];VIRTUES.forEach((v,vi)=>{for(let g=1;g<=5;g++)FEATS.push({id:FEATS.length,name:v,grade:g});});
const PLANE_NAMES=['Kitehawk','Heron','Lantern','Compass Rose','Willow','Cinder','Harbourlight','Summit','Meadowlark','Beacon','Falcon','Tidewalker','Atlas','Ringward','Stormglass','Aurora','Steppe Runner','Bamboo Swift','Lavender','Fjordling','Amber','Frostpine','Marigold','Quartz'];
export const AIRCRAFT=PLANE_NAMES.map((n,i)=>({id:i,name:n,reg:'RW-'+(100+i*7),top:118+i*6,agility:.72+(i%6)*.11,climb:.8+(i%5)*.13,fuel:70+(i%7)*9,stall:34+(i%5)*3,hue:(i*47)%360}));
export const COUNTS={sorties:SORTIES.length,rings:RINGS.length,strips:STRIPS.length,contracts:CONTRACTS.length,refits:REFITS.length,feats:FEATS.length,biomes:BIOMES.length,aircraft:AIRCRAFT.length,missions:MISSIONS.length,fronts:FRONTS.length,modes:MODES.length,seasons:SEASONS.length,weather:WEATHER_SYSTEMS.length,jobs:JOBS.length,systems:SYSTEMS.length};
export const TITLE=`RINGWARD ATLAS: thread ${COUNTS.rings} storm rings, chart ${COUNTS.biomes} biomes, land ${COUNTS.strips} strips — ${COUNTS.sorties} sorties, ${COUNTS.contracts} contracts, ${COUNTS.refits} refits, ${COUNTS.feats} feats`;
