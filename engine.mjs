// Pure engine: inject RNG for tests; default Math.random for gameplay.
export function engine(random=Math.random){
 const copy=x=>JSON.parse(JSON.stringify(x));
 const fail=m=>{throw Error(m)};
 const check=(b,m)=>{if(!b)fail(m)};
 const int=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
 const distance=(a,b)=>5*Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));
 const roll=(n,s)=>{check(int(n,1,100)&&int(s,2,100),"invalid dice");return Array.from({length:n},()=>1+Math.floor(random()*s))};
 const sum=a=>a.reduce((x,y)=>x+y,0);
 const d20=(mode=0)=>{check([-1,0,1].includes(mode),"invalid roll mode");const dice=roll(mode?2:1,20);return {dice,value:mode===1?Math.max(...dice):mode===-1?Math.min(...dice):dice[0]}};
 const entity=(s,id)=>s.actors[id]||fail("unknown actor "+id);
 const blocked=(s,p)=>s.map.walls.some(w=>w.x===p.x&&w.y===p.y);
 const occupied=(s,p,id)=>Object.values(s.actors).some(a=>a.id!==id&&a.hp>0&&a.pos.x===p.x&&a.pos.y===p.y);
 const point=(s,p)=>p&&int(p.x,0,s.map.width-1)&&int(p.y,0,s.map.height-1);
 function validate(s){
  check(s.schema===1&&int(s.revision,0,Number.MAX_SAFE_INTEGER),"invalid schema/revision");
  check(s.map&&int(s.map.width,1,200)&&int(s.map.height,1,200)&&Array.isArray(s.map.walls)&&Array.isArray(s.map.difficult),"invalid map");
  check(Object.values(s.actors).filter(a=>a.control==="player").length===1,"exactly one player");
  for(const [id,a] of Object.entries(s.actors)){
   check(a.id===id&&["player","companion","enemy"].includes(a.control),"invalid actor");
   check(int(a.hp,0,a.maxHp)&&int(a.maxHp,1,100000)&&int(a.tempHp,0,100000),"invalid HP");
   check(int(a.ac,1,100)&&int(a.speed,0,500)&&point(s,a.pos)&&!blocked(s,a.pos),"invalid statistics or position");
   check(!a.hp||!occupied(s,a.pos,a.id),"overlapping actors");
   check(int(a.level,1,20)&&int(a.xp,0,1000000)&&int(a.gold,0,100000000),"invalid progression");
   check(int(a.death.success,0,3)&&int(a.death.failure,0,3)&&!(a.hp>0&&(a.death.success||a.death.failure||a.death.dead||a.death.stable)),"invalid death saves");
   check(Array.isArray(a.conditions)&&Array.isArray(a.inventory)&&Array.isArray(a.known)&&Array.isArray(a.spells)&&a.slots&&a.maxSlots,"invalid trackers");
   for(const [k,v] of Object.entries(a.slots))check(int(v,0,a.maxSlots[k]),"invalid spell slots");
   for(const [k,v] of Object.entries(a.maxSlots))check(int(v,0,100)&&int(a.slots[k],0,v),"missing spell slot");
   check(int(a.hitDice,0,a.level)&&int(a.hitDie,4,12),"invalid hit dice");
   for(const i of a.inventory)check(typeof i.id==="string"&&int(i.qty,0,100000),"invalid inventory");
  }
  if(s.combat){const c=s.combat;check(int(c.round,1,100000)&&int(c.index,0,c.order.length-1)&&new Set(c.order).size===c.order.length&&c.order.every(id=>s.actors[id]),"invalid initiative");check(c.economy&&typeof c.economy.action==="boolean"&&typeof c.economy.bonus==="boolean"&&int(c.economy.move,0,1000),"invalid action economy");}
  check(Array.isArray(s.events)&&s.events.length===s.revision&&s.events.every((e,i)=>e.revision===i+1),"event sequence invalid");
  return s;
 }
 function actor(id,name,control,x,y,over={}){
  return {id,name,control,level:1,xp:0,hp:12,maxHp:12,tempHp:0,ac:14,speed:30,pos:{x,y},ability:{str:2,dex:2,con:2,int:0,wis:0,cha:0},proficiency:2,attack:{name:"Sword",bonus:4,dice:1,sides:8,mod:2,range:5,type:"slashing"},hitDie:8,hitDice:1,slots:{},maxSlots:{},spells:[],inventory:[],gold:0,conditions:[],concentration:null,death:{success:0,failure:0,dead:false,stable:false},known:[],relationships:{},personality:null,...over};
 }
 function demo(){
  return validate({schema:1,revision:0,clock:{day:1,minute:540},location:"Briarwatch",scene:{present:["pc","mira","aldric","nyssa"],summary:"The party meets at the old tollhouse."},map:{width:12,height:10,walls:[{x:5,y:3},{x:5,y:4}],difficult:[{x:4,y:5}]},actors:{
   pc:actor("pc","Player","player",2,5,{hp:12,maxHp:12,ac:18,hitDie:10,inventory:[{id:"healing-potion",qty:2}]}),
   mira:actor("mira","Mira","companion",2,4,{hp:10,maxHp:10,personality:"Pragmatic scout; dry humour; dislikes needless cruelty."}),
   aldric:actor("aldric","Aldric","companion",2,6,{hp:10,maxHp:10,personality:"Patient healer; protects the innocent.",slots:{1:2},maxSlots:{1:2},spells:["cure-wounds","healing-word","bless"],spellAbility:"wis",ability:{str:1,dex:0,con:2,int:0,wis:3,cha:1}}),
   nyssa:actor("nyssa","Nyssa","companion",1,5,{hp:8,maxHp:8,hitDie:6,ac:12,personality:"Curious scholar; guarded and ambitious.",slots:{1:2},maxSlots:{1:2},spells:["magic-missile","fire-bolt"],spellAbility:"int",ability:{str:-1,dex:2,con:2,int:3,wis:1,cha:0}}),
   raider:actor("raider","Tollhouse raider","enemy",7,5,{hp:11,maxHp:11,ac:13,attack:{name:"Club",bonus:3,dice:1,sides:4,mod:1,range:5,type:"bludgeoning"}})
  },combat:null,quests:{tollhouse:{title:"Clear the old tollhouse",status:"active",progress:0,target:1}},world:{locations:{Briarwatch:{visited:true},Tollhouse:{visited:false}},factions:{},scheduled:[],rumours:[]},events:[]});
 }
 function damage(a,n,critical=false){
  check(int(n,0,100000),"invalid damage");
  if(a.death.dead)return;
  const absorbed=Math.min(a.tempHp,n);a.tempHp-=absorbed;n-=absorbed;
  if(!n)return;
  if(a.hp===0){
   if(n>=a.maxHp){a.death.dead=true;return}
   a.death.stable=false;a.death.success=0;a.death.failure=Math.min(3,a.death.failure+(critical?2:1));if(a.death.failure===3)a.death.dead=true;return;
  }
  const old=a.hp;a.hp=Math.max(0,a.hp-n);
  if(!a.hp){a.concentration=null;if(n-old>=a.maxHp||a.control==="enemy")a.death.dead=true;}
 }
 function bless(s,id){return Object.values(s.actors).some(p=>p.concentration?.spell==="bless"&&p.concentration.targets.includes(id))?roll(1,4)[0]:0}
 function harm(s,a,n,critical=false){const was=a.concentration;damage(a,n,critical);if(n>0&&was&&a.concentration){const dc=Math.min(30,Math.max(10,Math.floor(n/2))),die=d20().value,extra=bless(s,a.id),total=die+a.ability.con+extra+(a.saveProficiencies?.includes("con")?a.proficiency:0);if(total<dc)a.concentration=null;return {dc,die,extra,total,maintained:!!a.concentration}}return null}
 function heal(a,n){check(int(n,0,100000)&&!a.death.dead,"invalid healing");a.hp=Math.min(a.maxHp,a.hp+n);if(a.hp)a.death={success:0,failure:0,dead:false,stable:false}}
 function resetTurn(s){const c=s.combat,a=entity(s,c.order[c.index]);c.economy={action:true,bonus:true,move:a.speed,slotSpent:false};c.reactions[a.id]=true;
  let result=null;if(a.hp===0&&!a.death.dead&&!a.death.stable){const r=d20().value;result=r;if(r===20)heal(a,1);else if(r<10){a.death.failure=Math.min(3,a.death.failure+(r===1?2:1));if(a.death.failure===3)a.death.dead=true}else{a.death.success++;if(a.death.success===3){a.death.stable=true;a.death.success=0;a.death.failure=0}}}
  for(const p of Object.values(s.actors)){if(p.concentration&&c.round>=p.concentration.expiresRound&&a.id===p.id)p.concentration=null}
  return result;
 }
 function active(s,id){check(s.combat&&s.combat.order[s.combat.index]===id,"not actor turn");const a=entity(s,id);check(a.hp>0&&!a.death.dead,"actor cannot act");return a}
 function spend(c,key){check(c.economy[key],"resource unavailable: "+key);c.economy[key]=false}
 function sight(s,a,b){
  const dx=b.x-a.x,dy=b.y-a.y,steps=Math.max(Math.abs(dx),Math.abs(dy));
  for(let i=1;i<steps;i++)if(blocked(s,{x:Math.round(a.x+dx*i/steps),y:Math.round(a.y+dy*i/steps)}))return false;
  return true;
 }
 function resolve(input,cmd){
  validate(input);check(cmd.expectedRevision===input.revision,"stale save");check(typeof cmd.id==="string"&&cmd.id.length>0&&!input.events.some(e=>e.id===cmd.id),"duplicate/missing command id");
  const s=copy(input),c=s.combat,details={};const a=cmd.actor?entity(s,cmd.actor):null;
  switch(cmd.type){
   case "start":{check(!c,"already in combat");check(Array.isArray(cmd.participants)&&new Set(cmd.participants).size===cmd.participants.length&&cmd.participants.length>=2,"invalid participants");const entries=cmd.participants.map(id=>{const p=entity(s,id);check(p.hp>0&&!p.death.dead,"unavailable participant");const die=d20();return {id,die:die.value,total:die.value+p.ability.dex}}).sort((x,y)=>y.total-x.total||x.id.localeCompare(y.id));s.combat={round:1,index:0,order:entries.map(x=>x.id),initiative:entries,reactions:Object.fromEntries(entries.map(x=>[x.id,true]))};resetTurn(s);details.initiative=entries;break}
   case "move":{active(s,a.id);check(Array.isArray(cmd.path)&&cmd.path.length>0,"path required");for(const p of cmd.path){check(point(s,p)&&distance(a.pos,p)===5&&!blocked(s,p)&&!occupied(s,p,a.id),"illegal movement");if(p.x!==a.pos.x&&p.y!==a.pos.y)check(!blocked(s,{x:p.x,y:a.pos.y})&&!blocked(s,{x:a.pos.x,y:p.y}),"blocked corner");const cost=s.map.difficult.some(w=>w.x===p.x&&w.y===p.y)?10:5;check(c.economy.move>=cost,"movement exceeded");c.economy.move-=cost;a.pos=copy(p)}details.position=a.pos;break}
   case "attack":{active(s,a.id);const t=entity(s,cmd.target);check(t.id!==a.id&&t.hp>0&&distance(a.pos,t.pos)<=a.attack.range&&sight(s,a.pos,t.pos),"target invalid/out of range");spend(c,"action");const r=d20(cmd.mode??0),blessBonus=bless(s,a.id),total=r.value+a.attack.bonus+blessBonus,hit=r.value===20||(r.value!==1&&total>=t.ac+(cmd.cover??0));check([0,2,5].includes(cmd.cover??0),"invalid cover");let dealt=0,dice=[];if(hit){dice=roll(a.attack.dice*(r.value===20?2:1),a.attack.sides);dealt=Math.max(0,sum(dice)+a.attack.mod);details.concentration=harm(s,t,dealt,r.value===20)}Object.assign(details,{...r,total,blessBonus,hit,critical:r.value===20,damageDice:dice,damage:dealt,targetHp:t.hp});break}
   case "cast":{
    active(s,a.id);check(a.spells.includes(cmd.spell),"spell not prepared");check(["cure-wounds","healing-word","magic-missile","fire-bolt","bless"].includes(cmd.spell),"spell unsupported");
    const spell=cmd.spell,level=cmd.level??(spell==="fire-bolt"?0:1),cantrip=spell==="fire-bolt",mod=a.ability[a.spellAbility??"int"];check(Number.isInteger(mod),"invalid spell ability");
    check(cantrip?level===0:int(level,1,9)&&a.slots[level]>0&&!c.economy.slotSpent,"slot unavailable");
    const ids=cmd.targets??[cmd.target];check(Array.isArray(ids)&&ids.length>0,"targets required");const ts=ids.map(id=>entity(s,id));const reach=spell==="cure-wounds"?5:spell==="healing-word"?60:spell==="bless"?30:120;
    for(const t of ts)check(!t.death.dead&&distance(a.pos,t.pos)<=reach&&sight(s,a.pos,t.pos),"target invalid/out of range");
    spend(c,spell==="healing-word"?"bonus":"action");if(!cantrip){a.slots[level]--;c.economy.slotSpent=true}details.spell=spell;details.level=level;
    if(spell==="cure-wounds"||spell==="healing-word"){check(ts.length===1,"one target");const dice=roll(2*level,spell==="cure-wounds"?8:4),t=ts[0];heal(t,Math.max(0,sum(dice)+mod));Object.assign(details,{dice,target:t.id,hp:t.hp})}
    if(spell==="fire-bolt"){check(ts.length===1&&ts[0].hp>0,"one living target");const t=ts[0],r=d20(cmd.mode??0),extra=bless(s,a.id),total=r.value+a.proficiency+mod+extra,hit=r.value===20||(r.value!==1&&total>=t.ac+(cmd.cover??0));check([0,2,5].includes(cmd.cover??0),"invalid cover");const dice=hit?roll((1+[5,11,17].filter(x=>a.level>=x).length)*(r.value===20?2:1),10):[];const n=sum(dice);Object.assign(details,{...r,extra,total,hit,dice,damage:n,concentration:hit?harm(s,t,n,r.value===20):null,targetHp:t.hp})}
    if(spell==="magic-missile"){check(ids.length===level+2,"assign every dart");const die=roll(1,4)[0],group={};for(const t of ts)group[t.id]=(group[t.id]??0)+die+1;details.die=die;details.hits=Object.entries(group).map(([id,n])=>{const t=entity(s,id);return {id,damage:n,concentration:harm(s,t,n),hp:t.hp}})}
    if(spell==="bless"){check(new Set(ids).size===ids.length&&ids.length<=level+2,"invalid bless targets");a.concentration={spell,targets:ids,expiresRound:c.round+10};details.targets=ids}
    break
   }
   case "dash":active(s,a.id);spend(c,"action");c.economy.move+=a.speed;break;
   case "endTurn":{check(c&&c.order[c.index]===a.id,"not current turn");c.index++;if(c.index===c.order.length){c.index=0;c.round++}details.nextActor=c.order[c.index];details.deathSave=resetTurn(s);break}
   case "endCombat":{check(c,"no combat");check(!Object.values(s.actors).some(p=>p.control==="enemy"&&p.hp>0&&c.order.includes(p.id))||cmd.dmReason,"active enemies require DM reason");s.combat=null;details.reason=cmd.dmReason||"enemies defeated";break}
   case "check":{check(a&&a.hp>0&&Object.hasOwn(a.ability,cmd.ability)&&int(cmd.dc,1,40)&&[0,1,2].includes(cmd.proficiency??0),"invalid check");const r=d20(cmd.mode??0),total=r.value+a.ability[cmd.ability]+a.proficiency*(cmd.proficiency??0);Object.assign(details,{...r,total,success:total>=cmd.dc});break}
   case "potion":{check(a&&a.hp>0,"invalid actor");if(c){active(s,a.id);spend(c,"bonus")}const p=a.inventory.find(i=>i.id==="healing-potion"&&i.qty>0);check(p,"no potion");p.qty--;const dice=roll(2,4);heal(a,sum(dice)+2);Object.assign(details,{dice,hp:a.hp});break}
   case "shortRest":{check(!c&&a.hp>0&&int(cmd.dice,0,a.hitDice),"invalid short rest");const dice=cmd.dice?roll(cmd.dice,a.hitDie):[];a.hitDice-=cmd.dice;heal(a,sum(dice.map(d=>Math.max(0,d+a.ability.con))));details.dice=dice;break}
   case "longRest":{check(!c&&a.hp>0&&cmd.dmApproved===true,"long rest requires DM eligibility");heal(a,a.maxHp);a.hitDice=a.level;a.slots=copy(a.maxSlots);a.concentration=null;break}
   case "travel":{check(!c&&typeof cmd.location==="string"&&int(cmd.minutes,1,10080),"invalid travel");s.location=cmd.location;const minutes=s.clock.minute+cmd.minutes;s.clock.day+=Math.floor(minutes/1440);s.clock.minute=minutes%1440;s.world.locations[cmd.location]={...(s.world.locations[cmd.location]||{}),visited:true};break}
   case "journal":{check(typeof cmd.summary==="string"&&Array.isArray(cmd.present)&&cmd.present.every(id=>s.actors[id]),"invalid scene");s.scene={summary:cmd.summary,present:cmd.present};break}
   case "knowledge":{check(a&&typeof cmd.fact==="string"&&typeof cmd.source==="string","knowledge needs source");a.known.push({fact:cmd.fact,source:cmd.source,revision:s.revision+1});break}
   case "quest":{const q=s.quests[cmd.quest];check(q&&int(cmd.progress,0,q.target)&&["active","completed","failed"].includes(cmd.status),"invalid quest update");q.progress=cmd.progress;q.status=cmd.status;break}
   case "reward":{check(a&&int(cmd.xp??0,0,100000)&&int(cmd.gold??0,0,100000)&&typeof cmd.reason==="string","invalid reward");a.xp+=cmd.xp??0;a.gold+=cmd.gold??0;break}
   default:fail("unsupported command: "+cmd.type);
  }
  s.revision++;s.events.push({revision:s.revision,id:cmd.id,command:copy(cmd),details});return {state:validate(s),details};
 }
 function hud(s){validate(s);return {revision:s.revision,clock:s.clock,location:s.location,scene:s.scene,combat:s.combat,party:Object.values(s.actors).filter(a=>a.control!=="enemy"),enemies:Object.values(s.actors).filter(a=>a.control==="enemy"&&s.combat?.order.includes(a.id)).map(a=>({id:a.id,name:a.name,pos:a.pos,defeated:a.death.dead,wounded:a.hp<a.maxHp})),map:s.map,quests:s.quests}}
 function propose(s,id){
  validate(s);const a=entity(s,id),c=s.combat;check(c&&c.order[c.index]===id&&a.control!=="player","NPC turns only");
  const command=(type,extra={})=>({type,actor:id,id:"npc-"+s.revision+"-"+id,expectedRevision:s.revision,...extra});
  if(!a.hp)return command("endTurn");
  const foes=Object.values(s.actors).filter(t=>t.hp>0&&c.order.includes(t.id)&&(a.control==="enemy"?t.control!=="enemy":t.control==="enemy")).sort((x,y)=>distance(a.pos,x.pos)-distance(a.pos,y.pos)||x.id.localeCompare(y.id));
  const allies=Object.values(s.actors).filter(t=>t.control!=="enemy"&&!t.death.dead&&c.order.includes(t.id)).sort((x,y)=>x.hp/x.maxHp-y.hp/y.maxHp);
  const wounded=allies.find(t=>t.hp/t.maxHp<0.5&&distance(a.pos,t.pos)<=60&&sight(s,a.pos,t.pos));
  if(a.control==="companion"&&wounded&&c.economy.bonus&&!c.economy.slotSpent&&a.slots[1]>0&&a.spells.includes("healing-word"))return command("cast",{spell:"healing-word",target:wounded.id});
  const t=foes[0];if(!t)return command("endTurn");
  if(c.economy.action&&sight(s,a.pos,t.pos)){
   if(a.spells.includes("magic-missile")&&a.slots[1]>0&&!c.economy.slotSpent&&distance(a.pos,t.pos)<=120)return command("cast",{spell:"magic-missile",targets:[t.id,t.id,t.id]});
   if(a.spells.includes("fire-bolt")&&distance(a.pos,t.pos)<=120)return command("cast",{spell:"fire-bolt",target:t.id});
   if(distance(a.pos,t.pos)<=a.attack.range)return command("attack",{target:t.id});
  }
  if(c.economy.action&&c.economy.move>=5){
   const candidates=[];for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){if(!dx&&!dy)continue;const p={x:a.pos.x+dx,y:a.pos.y+dy};if(!point(s,p)||blocked(s,p)||occupied(s,p,a.id))continue;if(dx&&dy&&(blocked(s,{x:p.x,y:a.pos.y})||blocked(s,{x:a.pos.x,y:p.y})))continue;const cost=s.map.difficult.some(w=>w.x===p.x&&w.y===p.y)?10:5;if(cost<=c.economy.move&&distance(p,t.pos)<distance(a.pos,t.pos))candidates.push(p)}
   candidates.sort((x,y)=>distance(x,t.pos)-distance(y,t.pos));if(candidates.length)return command("move",{path:[candidates[0]]});
  }
  return command("endTurn");
 }
 return {demo,validate,resolve,hud,roll,d20,distance,propose};
}
