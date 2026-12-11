import {engine} from './engine.mjs';
const e=engine();let s=e.demo();
function apply(cmd){let r=e.resolve(s,{id:'demo-'+s.revision,expectedRevision:s.revision,...cmd});s=r.state;console.log(JSON.stringify({revision:s.revision,command:cmd,details:r.details}));}
apply({type:'start',participants:['pc','mira','aldric','nyssa','raider']});
for(let i=0;i<100&&s.combat;i++){if(s.actors.raider.hp===0){apply({type:'endCombat'});apply({type:'quest',quest:'tollhouse',progress:1,status:'completed'});break}const id=s.combat.pending?.reactors[0]??s.combat.order[s.combat.index];if(id==='pc'){console.log('PLAYER DECISION REQUIRED.');break}apply(e.propose(s,id));}
console.log(JSON.stringify(e.hud(s),null,2));
