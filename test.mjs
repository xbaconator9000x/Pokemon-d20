import {engine} from './engine.mjs';
function tests(engine){
 const e=engine(()=>0.95);let s=e.demo(),n=0;
 function assert(x,m){if(!x)throw Error(m);n++}
 function run(type,extra={}){const r=e.resolve(s,{id:"t"+(s.revision+1),expectedRevision:s.revision,type,...extra});s=r.state;return r.details}
 function reject(type,extra={}){const before=JSON.stringify(s);let rejected=false;try{e.resolve(s,{id:"bad",expectedRevision:s.revision,type,...extra})}catch{rejected=true}assert(rejected&&JSON.stringify(s)===before,"must reject transaction")}
 assert(s.revision===0,"initial");
 run("start",{participants:["pc","raider"]});assert(s.combat.order[0]==="pc","initiative");
 reject("attack",{actor:"pc",target:"raider"});
 reject("move",{actor:"pc",path:[{x:5,y:5}]});
 run("move",{actor:"pc",path:[{x:3,y:5},{x:4,y:5},{x:5,y:5},{x:6,y:5}]});assert(s.combat.economy.move===5,"terrain movement");
 const r=run("attack",{actor:"pc",target:"raider"});assert(r.critical&&s.actors.raider.hp===0,"critical kill");
 reject("attack",{actor:"pc",target:"raider"});
 run("endCombat");run("reward",{actor:"pc",xp:50,gold:8,reason:"raider"});run("quest",{quest:"tollhouse",progress:1,status:"completed"});
 run("travel",{location:"Briarwatch",minutes:1500});assert(s.clock.day===2&&s.clock.minute===600,"calendar");
 run("knowledge",{actor:"mira",fact:"raider defeated",source:"witness"});assert(s.actors.pc.known.length===0,"knowledge separate");
 run("potion",{actor:"pc"});assert(s.actors.pc.inventory[0].qty===1,"potion consumption");
 const loaded=JSON.parse(JSON.stringify(s));assert(JSON.stringify(e.hud(loaded))===JSON.stringify(e.hud(s)),"save/load");
 let stale=false;try{e.resolve(s,{id:"stale",expectedRevision:0,type:"journal",summary:"x",present:[]})}catch{stale=true}assert(stale,"stale revision rejected");
 assert(s.events.length===s.revision,"journal");
 return {assertions:n,revision:s.revision};
}
console.log(JSON.stringify(tests(engine)));
