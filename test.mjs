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

function extraTests(engine){
 const e=engine(()=>0.5);let s=e.demo(),n=0;function ok(v,m){if(!v)throw Error(m);n++}
 function go(type,extra={}){let r=e.resolve(s,{id:"x"+s.revision,expectedRevision:s.revision,type,...extra});s=r.state;return r.details}
 go("start",{participants:["pc","mira","aldric","nyssa","raider"]});
 while(s.combat.order[s.combat.index]!=="nyssa")go("endTurn",{actor:s.combat.order[s.combat.index]});
 const hits=go("cast",{actor:"nyssa",spell:"magic-missile",targets:["raider","raider","raider"]});ok(hits.hits[0].damage===12&&s.actors.raider.hp===0,"missile damage");ok(s.actors.nyssa.slots[1]===1,"slot");
 go("endCombat");s.actors.pc.hp=1;go("start",{participants:["aldric","pc"]});
 while(s.combat.order[s.combat.index]!=="aldric")go("endTurn",{actor:s.combat.order[s.combat.index]});
 const p=e.propose(s,"aldric");ok(p.spell==="healing-word","AI heal decision");const rr=e.resolve(s,p);s=rr.state;ok(s.actors.pc.hp===10&&s.actors.aldric.slots[1]===1,"heal");
 let refused=false;try{go("cast",{actor:"aldric",spell:"bless",targets:["aldric","pc"]})}catch{refused=true}ok(refused,"one slot per turn");
 go("endTurn",{actor:"aldric"});go("endTurn",{actor:"pc"});go("cast",{actor:"aldric",spell:"bless",targets:["aldric","pc"]});ok(s.actors.aldric.concentration.spell==="bless","concentration tracking");
 return {assertions:n,revision:s.revision};
}
console.log(JSON.stringify(extraTests(engine)));
