// Pure engine: inject RNG for tests; default Math.random for gameplay.
export function engine(random=Math.random){
 function sourceCatalog(){
 return {
  hgtmh1:{title:"Heliana's Guide to Monster Hunting: Part 1",kind:"third-party",access:"reference",scope:["monster hunts","harvesting","crafting"],url:"https://www.dndbeyond.com/sources/dnd/hgtmh1"},
  hgtmh2:{title:"Heliana's Guide to Monster Hunting: Part 2",kind:"third-party",access:"reference",scope:["monster hunts","species","items","crafting"],url:"https://www.dndbeyond.com/sources/dnd/hgtmh2"},
  egtw:{"title":"Explorer's Guide to Wildemount","year":2020,"kind":"setting","publisher":"Wizards of the Coast","access":"reference","scope":["Exandria","subclasses","dunamancy","backgrounds","monsters","items","starter adventures"],"url":"https://www.dndbeyond.com/sources/dnd/egtw"},
  tcsr:{"title":"Tal'Dorei Campaign Setting Reborn","year":2022,"kind":"third-party","publisher":"Darrington Press","access":"reference","scope":["Exandria","subclasses","hemocraft","feats","backgrounds","items","monsters"],"url":"https://www.dndbeyond.com/sources/dnd/tcsr"},
  cotn:{"title":"Critical Role: Call of the Netherdeep","year":2022,"kind":"adventure","publisher":"Wizards of the Coast","access":"reference","scope":["Exandria","adventure","rivals","monsters","items"],"url":"https://www.dndbeyond.com/sources/dnd/cotn"},
  crbh:{"title":"Critical Role: Blood Hunter","year":2020,"kind":"third-party","publisher":"Matthew Mercer","access":"reference","scope":["class","subclasses","hemocraft"],"url":"https://www.dndbeyond.com/classes/357975-blood-hunter"},
  srd:{title:"System Reference Document 5.2.1",year:2025,kind:"core",access:"cc-by",scope:["core rules","classes","spells","monsters","items"],url:"https://www.dndbeyond.com/srd"},
  phb24:{title:"Player's Handbook (2024)",year:2024,kind:"core",access:"reference",scope:["player options","spells","equipment"]},
  dmg24:{title:"Dungeon Master's Guide (2024)",year:2024,kind:"core",access:"reference",scope:["DM rules","magic items","bastions","campaigns"]},
  mm25:{title:"Monster Manual (2025)",year:2025,kind:"core",access:"reference",scope:["monsters","encounters"]},
  xge:{title:"Xanathar's Guide to Everything",year:2017,kind:"legacy",access:"reference",scope:["subclasses","spells","downtime","tools"]},
  tce:{title:"Tasha's Cauldron of Everything",year:2020,kind:"legacy",access:"reference",scope:["subclasses","artificer","feats","spells","patrons","sidekicks"]},
  mpmm:{title:"Mordenkainen Presents: Monsters of the Multiverse",year:2022,kind:"legacy",access:"reference",scope:["species","monsters"]},
  ftd:{title:"Fizban's Treasury of Dragons",year:2021,kind:"legacy",access:"reference",scope:["dragons","subclasses","spells","items"]},
  vrgr:{title:"Van Richten's Guide to Ravenloft",year:2021,kind:"setting",access:"reference",scope:["horror","lineages","dark gifts"]},
  eberron:{title:"Eberron: Rising from the Last War",year:2019,kind:"setting",access:"reference",scope:["artificer","species","patrons","setting"]},
  bmt:{title:"The Book of Many Things",year:2023,kind:"legacy",access:"reference",scope:["feats","items","encounters"]},
  planescape:{title:"Planescape: Adventures in the Multiverse",year:2023,kind:"setting",access:"reference",scope:["backgrounds","feats","planes","monsters"]},
  dragonlance:{title:"Dragonlance: Shadow of the Dragon Queen",year:2022,kind:"setting",access:"reference",scope:["backgrounds","feats","setting"]},
  bigby:{title:"Bigby Presents: Glory of the Giants",year:2023,kind:"legacy",access:"reference",scope:["subclasses","feats","giants","items"]},
  ggr:{title:"Guildmasters' Guide to Ravnica",year:2018,kind:"setting",access:"reference",scope:["species","guilds","backgrounds"]},
  theros:{title:"Mythic Odysseys of Theros",year:2020,kind:"setting",access:"reference",scope:["species","piety","monsters"]},
  strixhaven:{title:"Strixhaven: A Curriculum of Chaos",year:2021,kind:"setting",access:"reference",scope:["backgrounds","feats","spells"]},
  frhof:{title:"Forgotten Realms: Heroes of Faerûn",year:2025,kind:"revised",access:"reference",scope:["subclasses","backgrounds","feats","spells"]},
  frad:{title:"Forgotten Realms: Adventures in Faerûn",year:2025,kind:"setting",access:"reference",scope:["setting","adventures","DM resources"]},
  efoa:{title:"Eberron: Forge of the Artificer",year:2025,kind:"revised",access:"reference",scope:["artificer","subclasses","species","setting"]},
  rthw:{title:"Ravenloft: The Horrors Within",year:2026,kind:"revised",access:"reference",scope:["subclasses","species","dark gifts","horror","monsters"],url:"https://www.dndbeyond.com/sources/dnd/rthw"},
  au:{title:"Arcana Unleashed",year:2026,kind:"revised",access:"reference",scope:["subclasses","spells","feats","backgrounds","factions","patrons","items"],url:"https://www.dndbeyond.com/sources/dnd/au"}
 };
}

 function homebrewPacks(){
  const root="https://dnd2024.wikidot.com/";
  const entries=[["class:artificer","Artificer","efoa","artificer:main"],["subclass:artificer:alchemist","Alchemist","efoa","artificer:alchemist"],["subclass:artificer:armorer","Armorer","efoa","artificer:armorer"],["subclass:artificer:artillerist","Artillerist","efoa","artificer:artillerist"],["subclass:artificer:battle-smith","Battle Smith","efoa","artificer:battle-smith"],["subclass:artificer:cartographer","Cartographer","efoa","artificer:cartographer"],["subclass:artificer:reanimator","Reanimator","rthw","artificer:reanimator"]];
  return {...{"wildemount":{"id":"wildemount","name":"Explorer's Guide to Wildemount","category":"supplemental","origin":"published-supplements","version":"2026-12-12","sources":["egtw"],"indexUrl":"https://www.dndbeyond.com/sources/dnd/egtw","options":[{"key":"subclass:fighter:echo-knight","name":"Echo Knight","source":"egtw","version":"2020","locator":"https://www.dndbeyond.com/sources/dnd/egtw","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"},{"key":"subclass:wizard:chronurgy-magic","name":"Chronurgy Magic","source":"egtw","version":"2020","locator":"https://www.dndbeyond.com/sources/dnd/egtw","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"},{"key":"subclass:wizard:graviturgy-magic","name":"Graviturgy Magic","source":"egtw","version":"2020","locator":"https://www.dndbeyond.com/sources/dnd/egtw","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"},{"key":"background:grinner","name":"Grinner","source":"egtw","version":"2020","locator":"https://www.dndbeyond.com/sources/dnd/egtw","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"},{"key":"background:volstrucker-agent","name":"Volstrucker Agent","source":"egtw","version":"2020","locator":"https://www.dndbeyond.com/sources/dnd/egtw","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"},{"key":"rule:dunamancy","name":"Dunamancy","source":"egtw","version":"2020","locator":"https://www.dndbeyond.com/sources/dnd/egtw","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"},{"key":"rule:heroic-chronicle","name":"Heroic Chronicle","source":"egtw","version":"2020","locator":"https://www.dndbeyond.com/sources/dnd/egtw","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"}]},"taldorei-reborn":{"id":"taldorei-reborn","name":"Tal'Dorei Campaign Setting Reborn","category":"third-party","origin":"published-supplements","version":"2026-12-12","sources":["tcsr"],"indexUrl":"https://www.dndbeyond.com/sources/dnd/tcsr","options":[{"key":"subclass:barbarian:juggernaut","name":"Path of the Juggernaut","source":"tcsr","version":"2022","locator":"https://www.dndbeyond.com/sources/dnd/tcsr","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"},{"key":"subclass:bard:tragedy","name":"College of Tragedy","source":"tcsr","version":"2022","locator":"https://www.dndbeyond.com/sources/dnd/tcsr","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"},{"key":"subclass:cleric:blood","name":"Blood Domain","source":"tcsr","version":"2022","locator":"https://www.dndbeyond.com/sources/dnd/tcsr","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"},{"key":"subclass:cleric:moon","name":"Moon Domain","source":"tcsr","version":"2022","locator":"https://www.dndbeyond.com/sources/dnd/tcsr","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"},{"key":"subclass:druid:blighted","name":"Circle of the Blighted","source":"tcsr","version":"2022","locator":"https://www.dndbeyond.com/sources/dnd/tcsr","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"},{"key":"subclass:monk:cobalt-soul","name":"Way of the Cobalt Soul","source":"tcsr","version":"2022","locator":"https://www.dndbeyond.com/sources/dnd/tcsr","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"},{"key":"subclass:paladin:open-sea","name":"Oath of the Open Sea","source":"tcsr","version":"2022","locator":"https://www.dndbeyond.com/sources/dnd/tcsr","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"},{"key":"subclass:sorcerer:runechild","name":"Runechild","source":"tcsr","version":"2022","locator":"https://www.dndbeyond.com/sources/dnd/tcsr","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"},{"key":"subclass:wizard:blood-magic","name":"Blood Magic","source":"tcsr","version":"2022","locator":"https://www.dndbeyond.com/sources/dnd/tcsr","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"}]},"critical-role-blood-hunter":{"id":"critical-role-blood-hunter","name":"Critical Role: Blood Hunter","category":"third-party","origin":"published-supplements","version":"2026-12-12","sources":["crbh"],"indexUrl":"https://www.dndbeyond.com/classes/357975-blood-hunter","options":[{"key":"class:blood-hunter","name":"Blood Hunter","source":"crbh","version":"2020","locator":"https://www.dndbeyond.com/classes/357975-blood-hunter","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"},{"key":"subclass:blood-hunter:ghostslayer","name":"Order of the Ghostslayer","source":"crbh","version":"2020","locator":"https://www.dndbeyond.com/classes/357975-blood-hunter","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"},{"key":"subclass:blood-hunter:lycan","name":"Order of the Lycan","source":"crbh","version":"2020","locator":"https://www.dndbeyond.com/classes/357975-blood-hunter","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"},{"key":"subclass:blood-hunter:mutant","name":"Order of the Mutant","source":"crbh","version":"2020","locator":"https://www.dndbeyond.com/classes/357975-blood-hunter","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"},{"key":"subclass:blood-hunter:profane-soul","name":"Order of the Profane Soul","source":"crbh","version":"2020","locator":"https://www.dndbeyond.com/classes/357975-blood-hunter","compatibility":"unreviewed","status":"reference","verification":"published option name confirmed; 2024 conversion requires review"}]}},"artificer-expanded":{id:"artificer-expanded",name:"Expanded Artificer",category:"supplemental",origin:"published-supplements",version:"2026-12-12",sources:["efoa","rthw"],indexUrl:root+"home:home#Classes",options:entries.map(([key,name,source,path])=>({key,name,source,version:source==="efoa"?"2025":"2026",locator:root+path,compatibility:"2024",status:"reference",verification:key.endsWith(":reanimator")?"publisher-confirmed; supplied page inaccessible":"indexed source; mechanics require review"}))}};
 }
 function applyHomebrewPack(profile,id,enabled=true){
  const packs=homebrewPacks();if(!Object.hasOwn(packs,id)||typeof enabled!=="boolean")throw Error("unknown content pack");const pack=packs[id],p=JSON.parse(JSON.stringify(profile));policy.validateProfile(p);p.homebrewPacks??=[];
  if(enabled){if(!p.homebrewPacks.includes(id))p.homebrewPacks.push(id);for(const source of pack.sources)if(!p.enabled.includes(source))p.enabled.push(source);for(const o of pack.options)if(!p.options.some(v=>v.key===o.key&&v.source===o.source&&v.version===o.version))p.options.push({...o,packManaged:id})}
  else p.homebrewPacks=p.homebrewPacks.filter(x=>x!==id);
  // Disabling the pack does not revoke separately enabled books or references.
  return policy.validateProfile(p)
 }
 function artificerOptions(profile){
  policy.validateProfile(profile);if(!profile.enabled.includes("efoa"))return [];
  const list=["alchemist","armorer","artillerist","battle-smith","cartographer"];if(profile.enabled.includes("rthw")&&((profile.homebrewPacks??[]).includes("artificer-expanded")||profile.options.some(o=>o.key==="subclass:artificer:reanimator"&&o.source==="rthw"&&!o.packManaged)))list.push("reanimator");return list
 }

 function rulePolicy(){
 const books=sourceCatalog();
 const defaults=["srd","phb24","dmg24","mm25","xge","tce","mpmm","ftd","bmt","bigby","frhof","efoa","au"];
 const core=["srd","phb24","dmg24","mm25"];
 const requiredLatest={"class:artificer":"efoa","subclass:artificer:alchemist":"efoa","subclass:artificer:armorer":"efoa","subclass:artificer:artillerist":"efoa","subclass:artificer:battle-smith":"efoa","subclass:artificer:cartographer":"efoa","subclass:artificer:reanimator":"rthw","species:goliath":"phb24","species:orc":"phb24","subclass:fighter:champion":"phb24","subclass:wizard:evoker":"phb24"};
 const kinds=["class","subclass","species","background","feat","spell","monster","item","rule"];
 const defaultProfile=()=>({edition:"2024",enabled:[...defaults],options:[],houseRules:[]});
 function assert(ok,msg){if(!ok)throw Error(msg)}
 function validateProfile(p){
  assert(p&&p.edition==="2024"&&Array.isArray(p.enabled)&&Array.isArray(p.options)&&Array.isArray(p.houseRules),"invalid rules profile");
  assert(new Set(p.enabled).size===p.enabled.length&&p.enabled.every(k=>Object.hasOwn(books,k))&&core.every(k=>p.enabled.includes(k)),"invalid enabled sources");
  if(p.homebrewPacks!==undefined)assert(Array.isArray(p.homebrewPacks)&&new Set(p.homebrewPacks).size===p.homebrewPacks.length&&p.homebrewPacks.every(id=>Object.hasOwn(homebrewPacks(),id)&&homebrewPacks()[id].sources.every(source=>p.enabled.includes(source))),"invalid homebrew pack selection");
  const ids=new Set();
  for(const o of p.options){
   assert(o&&typeof o.key==="string"&&kinds.includes(o.key.split(":")[0])&&/^[a-z][a-z0-9:-]*$/.test(o.key)&&typeof o.name==="string"&&o.name.trim()&&Object.hasOwn(books,o.source)&&typeof o.version==="string"&&o.version.trim(),"invalid option");
   assert(["reference","manual-verified","implemented"].includes(o.status)&&typeof o.locator==="string"&&o.locator.trim(),"option needs provenance");
   assert(o.status!=="implemented","supplement implementation requires reviewed engine code, not save metadata");
   assert(o.compatibility==="2024"||o.compatibility==="adapted-legacy"||o.compatibility==="unreviewed","invalid compatibility");
   if(o.packManaged!==undefined)assert(Object.hasOwn(homebrewPacks(),o.packManaged)&&homebrewPacks()[o.packManaged].options.some(x=>x.key===o.key&&x.source===o.source&&x.version===o.version),"invalid managed option");
   const id=o.key+"@"+o.source+"@"+o.version;assert(!ids.has(id),"duplicate option version");ids.add(id);
  }
  for(const h of p.houseRules)assert(h&&typeof h.id==="string"&&h.id.trim()&&typeof h.text==="string"&&h.text.trim(),"invalid house rule");
  return p;
 }
 function select(p,key){
  validateProfile(p);
  const versions=p.options.filter(o=>o.key===key&&p.enabled.includes(o.source)&&(!o.packManaged||(p.homebrewPacks??[]).includes(o.packManaged)));
  const required=requiredLatest[key];
  if(required&&!p.enabled.includes(required))return {status:"unavailable",reason:"revised source not enabled",required};
  if(required&&!versions.some(o=>o.source===required))return {status:"reference-required",required,reason:"revised option must be verified"};
  const ranked=versions.filter(o=>!required||o.source===required).sort((a,b)=>books[b.source].year-books[a.source].year);
  if(!ranked.length)return {status:"reference-required",reason:"option not registered"};
  const newest=ranked[0];if(ranked.length>1&&books[ranked[1].source].year===books[newest.source].year)return {status:"review-required",reason:"same-year versions need explicit resolution"};
  if(newest.compatibility==="unreviewed"||newest.status==="reference")return {status:"review-required",option:newest};
  return {status:"manual-only",option:newest};
 }
 return {books,core,defaultProfile,validateProfile,select};
}
 function characterDraft(input,profile=null){
 const abilities=["str","dex","con","int","wis","cha"];
 const classes={artificer:[8,["con","int"]],barbarian:[12,["str","con"]],bard:[8,["dex","cha"]],cleric:[8,["wis","cha"]],druid:[8,["int","wis"]],fighter:[10,["str","con"]],monk:[8,["str","dex"]],paladin:[10,["wis","cha"]],ranger:[10,["str","dex"]],rogue:[8,["dex","int"]],sorcerer:[6,["con","cha"]],warlock:[8,["wis","cha"]],wizard:[6,["int","wis"]]};
 const backgrounds={acolyte:{abilities:["int","wis","cha"],feat:"Magic Initiate (Cleric)",skills:["insight","religion"]},criminal:{abilities:["dex","con","int"],feat:"Alert",skills:["sleight-of-hand","stealth"]},sage:{abilities:["con","int","wis"],feat:"Magic Initiate (Wizard)",skills:["arcana","history"]},soldier:{abilities:["str","dex","con"],feat:"Savage Attacker",skills:["athletics","intimidation"]}};
 const species=["dragonborn","dwarf","elf","gnome","goliath","halfling","human","orc","tiefling"];
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 check(input&&typeof input.name==="string"&&input.name.trim().length>0&&input.name.length<=100,"name required");
 check(Object.hasOwn(classes,input.class),"unsupported class draft; verify supplemental options first");
 check(Object.hasOwn(backgrounds,input.background)&&species.includes(input.species),"unsupported origin draft");
 check(input.scores&&Object.keys(input.scores).length===6&&abilities.every(k=>Number.isInteger(input.scores[k])&&input.scores[k]>=8&&input.scores[k]<=15),"invalid base scores");
 const values=abilities.map(k=>input.scores[k]);
 if(input.method==="standard")check(values.slice().sort((a,b)=>a-b).join(",")==="8,10,12,13,14,15","invalid standard array");
 else if(input.method==="point-buy"){const cost=[0,1,2,3,4,5,7,9];check(values.reduce((n,v)=>n+cost[v-8],0)===27,"point buy must spend 27 points")}
 else check(false,"only standard array and point buy supported");
 const bg=backgrounds[input.background],boosts=input.boosts;
 check(boosts&&Object.keys(boosts).every(k=>bg.abilities.includes(k))&&Object.values(boosts).every(x=>Number.isInteger(x)&&x>=1&&x<=2)&&Object.values(boosts).reduce((n,x)=>n+x,0)===3,"invalid background boosts");
 const scores=Object.fromEntries(abilities.map(k=>[k,input.scores[k]+(boosts[k]??0)]));
 const mods=Object.fromEntries(abilities.map(k=>[k,Math.floor((scores[k]-10)/2)]));
 const [hitDie,saveProficiencies]=classes[input.class];
 return {status:"draft",name:input.name,class:input.class,species:input.species,background:input.background,level:1,baseScores:{...input.scores},scores,mods,hitDie,maxHp:Math.max(1,hitDie+mods.con),proficiency:2,saveProficiencies,backgroundSkills:bg.skills,originFeat:bg.feat,source:input.class==="artificer"?"efoa":"srd",...(input.class==="artificer"?{spellAbility:"int",subclassOptions:profile?artificerOptions(profile):["alchemist","armorer","artillerist","battle-smith","cartographer"],subclassLevel:3}:{}),pending:["species traits and choices","class features and choices","skills and languages","equipment and proficiencies","origin feat choices and mechanics","spell choices if applicable","engine support validation"],readyForPlay:false};
}

 function importSpec(raw){
  check(raw&&raw.schema==="dmgpt-character-1"&&words(raw.name,100),"invalid character import format");
  const abilities=["str","dex","con","int","wis","cha"],classes=["artificer","barbarian","bard","cleric","druid","fighter","monk","paladin","ranger","rogue","sorcerer","warlock","wizard"],dice={artificer:8,barbarian:12,bard:8,cleric:8,druid:8,fighter:10,monk:8,paladin:10,ranger:10,rogue:8,sorcerer:6,warlock:8,wizard:6};
  check(Array.isArray(raw.classes)&&raw.classes.length>=1&&raw.classes.length<=13&&new Set(raw.classes.map(c=>c.name)).size===raw.classes.length&&raw.classes.every(c=>classes.includes(c.name)&&int(c.level,1,20)&&(!c.subclass||words(c.subclass,100))),"invalid class levels");
  const level=raw.classes.reduce((n,c)=>n+c.level,0);check(level<=20,"level exceeds 20");check(raw.scores&&abilities.every(k=>int(raw.scores[k],1,30)),"review final ability scores");
  const mods=Object.fromEntries(abilities.map(k=>[k,Math.floor((raw.scores[k]-10)/2)]));check(raw.saves&&abilities.every(k=>int(raw.saves[k],-20,40)),"review final saving throws");
  check(words(raw.species,100)&&words(raw.background,100)&&int(raw.xp,0,1000000)&&int(raw.hp,1,raw.maxHp)&&int(raw.maxHp,1,100000)&&int(raw.tempHp,0,100000)&&int(raw.ac,1,100)&&int(raw.speed,0,500)&&int(raw.gold,0,100000000),"missing or invalid reviewed sheet statistics");
  check(Array.isArray(raw.attacks)&&raw.attacks.length>=1&&raw.attacks.length<=20&&new Set(raw.attacks.map(a=>a.id)).size===raw.attacks.length,"review at least one attack");for(const a of raw.attacks){check(key(a.id)&&["acid","bludgeoning","cold","fire","force","lightning","necrotic","piercing","poison","psychic","radiant","slashing","thunder"].includes(a.type)&&typeof a.melee==="boolean","invalid attack definition");attackSpec(a)}
  const attacks=raw.attacks.map(a=>Object.fromEntries(Object.entries(a).filter(([k])=>["id","name","bonus","dice","sides","mod","range","longRange","type","melee"].includes(k))));
  const strings=(a,max)=>Array.isArray(a)&&a.length<=max&&a.every(x=>words(x,200));
  check(strings(raw.spells,500)&&strings(raw.features,500)&&strings(raw.skills,100)&&strings(raw.languages,100),"review spell/features/skill/language lists");
  check(raw.slots&&raw.maxSlots&&Object.keys(raw.slots).length===Object.keys(raw.maxSlots).length&&Object.keys(raw.maxSlots).every(k=>/^[1-9]$/.test(k)&&int(raw.maxSlots[k],0,20)&&int(raw.slots[k],0,raw.maxSlots[k])),"review spell slots");
  check(Array.isArray(raw.inventory)&&raw.inventory.length<=500&&new Set(raw.inventory.map(i=>i.id)).size===raw.inventory.length&&raw.inventory.every(i=>typeof i.id==="string"&&/^[a-z0-9][a-z0-9:-]{0,99}$/.test(i.id)&&words(i.name,200)&&int(i.qty,1,100000)&&typeof i.equipped==="boolean"&&typeof i.attuned==="boolean"),"review inventory");
  check(int(raw.hitDice,0,level)&&int(raw.initiative,-20,40),"review hit dice/initiative");
  check(raw.spellAbility===undefined||abilities.includes(raw.spellAbility),"invalid spell ability");check(!raw.spells.length||raw.spellAbility!==undefined,"review spellcasting ability");
  const record={schema:raw.schema,name:raw.name,classes:raw.classes.map(c=>({name:c.name,level:c.level,...(c.subclass?{subclass:c.subclass}:{})})),species:raw.species,background:raw.background,scores:Object.fromEntries(abilities.map(k=>[k,raw.scores[k]])),saves:Object.fromEntries(abilities.map(k=>[k,raw.saves[k]])),xp:raw.xp,hp:raw.hp,maxHp:raw.maxHp,tempHp:raw.tempHp,ac:raw.ac,speed:raw.speed,gold:raw.gold,attacks,spells:[...raw.spells],features:[...raw.features],skills:[...raw.skills],languages:[...raw.languages],slots:copy(raw.slots),maxSlots:copy(raw.maxSlots),inventory:raw.inventory.map(i=>({id:i.id,name:i.name,qty:i.qty,equipped:i.equipped,attuned:i.attuned})),hitDice:raw.hitDice,initiative:raw.initiative,...(raw.spellAbility?{spellAbility:raw.spellAbility}:{}),source:["ddb-json","ddb-pdf","manual-json"].includes(raw.source)?raw.source:"manual-json"};
  const blockers=[];if(new Set(raw.classes.map(c=>dice[c.name])).size>1)blockers.push("Mixed hit dice need per-class recovery support");if(raw.classes.some(c=>c.name==="warlock"))blockers.push("Pact Magic needs separate slot tracking");if(raw.classes.length>1&&raw.spells.length)blockers.push("Multiclass spellcasting needs per-class ability support");
  const manual=["Imported class/subclass features, feats, item effects, proficiency details and resource counters require DM adjudication","Spell list retained as reference; only implemented spells may be resolved mechanically","Equipment AC and attack values are reviewed snapshots; changing equipment is not automated","Import does not verify character legality"];
  return {record,level,mods,hitDie:dice[raw.classes[0].name],blockers,manual}
 }
 function ddbReview(input){
  const d=input?.data??input;check(d&&words(d.name,100)&&Array.isArray(d.classes)&&d.classes.length>0&&Array.isArray(d.stats),"not a recognized D&D Beyond character payload");
  const names=["str","dex","con","int","wis","cha"],baseScores={};for(const row of d.stats)if(int(row.id,1,6)&&int(row.value,1,30))baseScores[names[row.id-1]]=row.value;
  const list=Array.isArray(d.inventory)?d.inventory.slice(0,500).map(i=>({externalId:String(i.id??""),name:String(i.definition?.name??i.name??"Unknown item").slice(0,200),qty:i.quantity??null,equipped:i.equipped??null,attuned:i.isAttuned??null})):[];
  const classes=d.classes.map(c=>({name:String(c.definition?.name??"").toLowerCase(),level:c.level??null,subclass:c.subclassDefinition?.name??null}));
  const spellNames=[...new Set([...(Array.isArray(d.classSpells)?d.classSpells.flatMap(c=>c.spells??[]):[]),...Object.values(d.spells??{}).flatMap(v=>Array.isArray(v)?v:[])].map(x=>x?.definition?.name).filter(x=>typeof x==="string"))];
  const featureNames=[...new Set([...d.classes.flatMap(c=>(c.classFeatures??[]).map(x=>x.definition?.name)),...(d.feats??[]).map(x=>x.definition?.name)].filter(x=>typeof x==="string"))];
  return {kind:"ddb-review",name:d.name,classes,baseScores,species:d.race?.fullName??d.race?.baseName??null,background:d.background?.definition?.name??null,xp:d.currentXp??null,rawHP:{base:d.baseHitPoints??null,bonus:d.bonusHitPoints??null,override:d.overrideHitPoints??null,removed:d.removedHitPoints??null,temp:d.temporaryHitPoints??null},inventory:list,spellNames,featureNames,reviewRequired:["Final ability scores (base values omit modifiers/overrides)","Final HP, AC, speed, saves, initiative, attack formulas","Spell slots and hit dice remaining, currencies and resource counters","Equipment effects, class features and rules version"],readyForPlay:false}
 }
 function importComparison(state,raw){
  const v=importSpec(raw),a=Object.values(state.actors).find(x=>x.control==="player");return {incoming:v.record,level:v.level,blockers:v.blockers,manual:v.manual,existing:{name:a.name,level:a.level,hp:a.hp,maxHp:a.maxHp,xp:a.xp,ac:a.ac,gold:a.gold,slots:copy(a.slots),inventory:copy(a.inventory)},canInitialize:!state.combat&&!a.characterFinalized&&a.level===1&&a.xp===0&&state.events.every(e=>["rulesProfile","homebrewPack","configure","draftCharacter"].includes(e.command.type)),overwrite:false}
 }

 function starterBuild(input,choices){
 const d=characterDraft(input);
 if(d.class!=="fighter"||d.species!=="human"||d.background!=="soldier")throw Error("starter finalization supports Human Soldier Fighter only");
 const allowed=["acrobatics","animal-handling","history","insight","persuasion","perception","survival"],all=["acrobatics","animal-handling","arcana","athletics","deception","history","insight","intimidation","investigation","medicine","nature","perception","performance","persuasion","religion","sleight-of-hand","stealth","survival"];
 if(!choices||!Array.isArray(choices.classSkills)||choices.classSkills.length!==2||new Set(choices.classSkills).size!==2||!choices.classSkills.every(k=>allowed.includes(k))||!all.includes(choices.humanSkill)||[...choices.classSkills,...d.backgroundSkills].includes(choices.humanSkill))throw Error("choose distinct skill proficiencies");
 if(!["small","medium"].includes(choices.size)||choices.style!=="defense"||choices.humanFeat!=="tough"||choices.equipment!=="sword-and-board")throw Error("unsupported starter choices");
 if(!Array.isArray(choices.languages)||choices.languages.length!==2||new Set(choices.languages).size!==2||!choices.languages.every(x=>["draconic","dwarvish","elvish","giant","gnomish","goblin","halfling","orc","common-sign-language"].includes(x)))throw Error("choose two standard languages other than Common");
 if(!["dice-set","dragonchess-set","playing-card-set","three-dragon-ante-set"].includes(choices.gamingSet))throw Error("choose gaming set proficiency");
 if(d.scores.str<13)throw Error("starter armor requires Strength 13 to avoid speed penalty");
 return {name:d.name,class:"fighter",species:"human",background:"soldier",level:1,scores:d.scores,ability:d.mods,proficiency:2,maxHp:d.maxHp+2,hp:d.maxHp+2,ac:19,speed:30,size:choices.size,hitDie:10,hitDice:1,saveProficiencies:d.saveProficiencies,skills:[...d.backgroundSkills,...choices.classSkills,choices.humanSkill],languages:["common",...choices.languages],toolProficiencies:[choices.gamingSet],feats:["savage-attacker","tough","defense"],heroicInspiration:false,masteries:["longsword","greatsword","mace"],resources:{secondWind:{current:2,max:2}},attack:{id:"longsword",name:"Longsword",bonus:d.mods.str+2,dice:1,sides:8,mod:d.mods.str,range:5,type:"slashing",melee:true,mastery:"sap"},equipment:{armor:"chain-mail",shield:true,weapon:"longsword"},inventory:[{id:"chain-mail",qty:1},{id:"shield",qty:1},{id:"longsword",qty:1},{id:"greatsword",qty:1},{id:"mace",qty:1},{id:"explorers-pack",qty:1},{id:choices.gamingSet,qty:1}],gold:205-75-10-15-50-5-10-(choices.gamingSet==="dragonchess-set"?1:choices.gamingSet==="three-dragon-ante-set"?1:0),status:"starter-supported",manualFeatures:["Heroic Inspiration reroll and transfer","Savage Attacker optional reroll","equipment pack contents and encumbrance","changing weapon and armor outside current supported loadout"]};
 }
 const policy=rulePolicy();
 const copy=x=>JSON.parse(JSON.stringify(x));
 const fail=m=>{throw Error(m)};
 const check=(b,m)=>{if(!b)fail(m)};
 const int=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
 const distance=(a,b)=>5*Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));
 const roll=(n,s)=>{check(int(n,1,100)&&int(s,2,100),"invalid dice");return Array.from({length:n},()=>1+Math.floor(random()*s))};
 const sum=a=>a.reduce((x,y)=>x+y,0);
 const d20=(mode=0)=>{check([-1,0,1].includes(mode),"invalid roll mode");const dice=roll(mode?2:1,20);return {dice,value:mode===1?Math.max(...dice):mode===-1?Math.min(...dice):dice[0]}};
 const entity=(s,id)=>Object.hasOwn(s.actors,id)?s.actors[id]:fail("unknown actor "+id);
 const blocked=(s,p)=>s.map.walls.some(w=>w.x===p.x&&w.y===p.y)||(geometry(s).obstacles??[]).some(o=>o.x===p.x&&o.y===p.y&&o.blocksMove);
 const occupied=(s,p,id)=>Object.values(s.actors).some(a=>onMap(s,a)&&a.id!==id&&a.hp>0&&a.pos.x===p.x&&a.pos.y===p.y);
 const point=(s,p)=>p&&int(p.x,0,s.map.width-1)&&int(p.y,0,s.map.height-1);

 function adventureCatalog(){return {...{"call-of-the-netherdeep":{"id":"call-of-the-netherdeep","title":"Critical Role: Call of the Netherdeep","publisher":"Wizards of the Coast","year":2022,"edition":"2014-5e","levels":[3,12],"genre":"heroic fantasy","url":"https://www.dndbeyond.com/sources/dnd/cotn","availability":"source-required","source":"cotn"},"frozen-sick":{"id":"frozen-sick","title":"Frozen Sick","publisher":"Wizards of the Coast","year":2020,"edition":"2014-5e","levels":[1,3],"genre":"arctic mystery","url":"https://www.dndbeyond.com/sources/dnd/wa/frozen-sick","availability":"public-reference","source":"egtw"},"tide-of-retribution":{"id":"tide-of-retribution","title":"Tide of Retribution","publisher":"Wizards of the Coast","year":2020,"edition":"2014-5e","levels":[1,3],"genre":"Wildemount starter adventure","url":"https://www.dndbeyond.com/sources/dnd/egtw","availability":"source-required","source":"egtw"},"dangerous-designs":{"id":"dangerous-designs","title":"Dangerous Designs","publisher":"Wizards of the Coast","year":2020,"edition":"2014-5e","levels":[1,3],"genre":"Wildemount starter adventure","url":"https://www.dndbeyond.com/sources/dnd/egtw","availability":"source-required","source":"egtw"},"unwelcome-spirits":{"id":"unwelcome-spirits","title":"Unwelcome Spirits","publisher":"Wizards of the Coast","year":2020,"edition":"2014-5e","levels":[1,3],"genre":"Wildemount starter adventure","url":"https://www.dndbeyond.com/sources/dnd/egtw","availability":"source-required","source":"egtw"}},
  "curse-of-strahd":{id:"curse-of-strahd",title:"Curse of Strahd",publisher:"Wizards of the Coast",year:2016,edition:"2014-5e",levels:[1,10],genre:"gothic horror",url:"https://www.dndbeyond.com/sources/dnd/cos",availability:"source-required"},
  "descent-into-avernus":{id:"descent-into-avernus",title:"Baldur's Gate: Descent into Avernus",publisher:"Wizards of the Coast",year:2019,edition:"2014-5e",levels:[1,13],genre:"dark fantasy",url:"https://www.dndbeyond.com/sources/dnd/bgdia",availability:"source-required"}
 }}
 function adventureSpec(a){
  check(a&&a.schema==="dmgpt-adventure-1"&&key(a.id)&&words(a.title,150)&&words(a.version,100)&&["published","original"].includes(a.kind)&&["2014-5e","2024-5e"].includes(a.edition),"invalid adventure pack");
  if(a.kind==="published"){const d=adventureCatalog()[a.id];check(d&&a.title===d.title&&a.edition===d.edition&&a.sourceUrl===d.url,"published adventure provenance mismatch")}
  check(Array.isArray(a.nodes)&&a.nodes.length>0&&a.nodes.length<=1000&&new Set(a.nodes.map(n=>n.id)).size===a.nodes.length,"invalid adventure nodes");
  const ids=new Set(a.nodes.map(n=>n.id));check(ids.has(a.entry),"missing entry node");
  for(const n of a.nodes){check(key(n.id)&&words(n.title,150)&&words(n.locator,500)&&Array.isArray(n.links)&&new Set(n.links).size===n.links.length&&n.links.every(id=>ids.has(id)),"invalid adventure node");check(n.playerTitle===undefined||words(n.playerTitle,150),"invalid player title");check(n.level===undefined||int(n.level,1,20),"invalid recommended level")}
  return a
 }
 function adventureStateSpec(a){
  adventureSpec(a.pack);const ids=new Set(a.pack.nodes.map(n=>n.id));check(ids.has(a.current)&&Array.isArray(a.visited)&&a.visited.includes(a.current)&&new Set(a.visited).size===a.visited.length&&a.visited.every(id=>ids.has(id)),"invalid adventure position");
  check(Array.isArray(a.reviews)&&a.reviews.every(r=>ids.has(r.node)&&words(r.locator,500)&&words(r.reason,2000)&&["source-reviewed","original-authored"].includes(r.status)&&r.status===(a.pack.kind==="published"?"source-reviewed":"original-authored")),"invalid adventure source review");
  check(Array.isArray(a.adaptations)&&a.adaptations.every(r=>ids.has(r.node)&&words(r.locator,500)&&words(r.change,2000)&&words(r.reason,2000)&&["rules","difficulty","table-preference","player-consequence"].includes(r.kind)),"invalid adaptation log");
  check(Array.isArray(a.discoveries)&&new Set(a.discoveries.map(d=>d.id)).size===a.discoveries.length&&a.discoveries.every(d=>key(d.id)&&ids.has(d.node)&&words(d.text,2000)),"invalid adventure discoveries");return a
 }
 function adventureGate(s){const a=s.adventure;if(!a)return {ready:false,reason:"no adventure selected"};const n=a.pack.nodes.find(x=>x.id===a.current),r=a.reviews.filter(x=>x.node===n.id).at(-1);return {ready:!!r,reason:r?"DM source review recorded (not independent verification)":"inspect the authorized source before narrating this scene",node:n.id,locator:n.locator,sourceUrl:a.pack.sourceUrl??null}}
 function adventurePublic(s){const a=s.adventure;if(!a)return null;const n=a.pack.nodes.find(x=>x.id===a.current);return {title:a.pack.title,kind:a.pack.kind,edition:a.pack.edition,location:n.playerTitle??null,discoveries:a.discoveries.map(({id,text})=>({id,text}))}}

 function validate(s){
  check(s.schema===1&&int(s.revision,0,Number.MAX_SAFE_INTEGER),"invalid schema/revision");if(s.rules)policy.validateProfile(s.rules);if(s.adventure)adventureStateSpec(s.adventure);if(s.config)validateConfig(s.config);if(s.maps){check(Object.hasOwn(s.maps,s.activeMap),"active map missing");for(const [id,m] of Object.entries(s.maps)){mapSpec(m);check(id===m.id&&m.links.every(l=>Object.hasOwn(s.maps,l.to)),"invalid map registry")}const m=s.maps[s.activeMap];check(m.scaleFeet===5&&s.map.width===m.width&&s.map.height===m.height&&JSON.stringify(s.map.walls)===JSON.stringify(m.walls)&&JSON.stringify(s.map.difficult)===JSON.stringify(m.difficult),"active geometry mismatch");}if(s.progress){check(Array.isArray(s.progress.awards)&&Array.isArray(s.progress.milestones)&&s.progress.pendingLevels&&new Set(s.progress.awards.map(a=>a.id)).size===s.progress.awards.length,"invalid progress ledger");}if(s.characterDraft)check(s.characterDraft.status==="draft"&&s.characterDraft.readyForPlay===false,"invalid character draft");
  check(s.map&&int(s.map.width,1,200)&&int(s.map.height,1,200)&&Array.isArray(s.map.walls)&&Array.isArray(s.map.difficult),"invalid map");
  check(Object.values(s.actors).filter(a=>a.control==="player").length===1,"exactly one player");
  for(const [id,a] of Object.entries(s.actors)){
   check(a.id===id&&["player","companion","enemy"].includes(a.control),"invalid actor");if(a.pet){check(a.control==="companion"&&s.actors[a.pet.owner]?.control==="player"&&["steel-defender","custom"].includes(a.pet.kind)&&["free","owner-bonus","no-attack"].includes(a.pet.actionPolicy)&&Array.isArray(a.pet.upgrades),"invalid owned companion");if(a.pet.kind==="steel-defender")check(a.pet.actionPolicy==="owner-bonus"&&int(a.resources?.repair?.current,0,3)&&a.resources.repair.max===3,"invalid Steel Defender resources");check(a.inventory.filter(i=>i.attuned&&i.qty>0).length<=3,"pet attunement limit")}
   check(int(a.hp,0,a.maxHp)&&int(a.maxHp,1,100000)&&int(a.tempHp,0,100000),"invalid HP");
   check(int(a.ac,1,100)&&int(a.speed,0,500)&&(onMap(s,a)?point(s,a.pos)&&!blocked(s,a.pos):Object.hasOwn(s.maps,a.mapId)&&int(a.pos.x,0,s.maps[a.mapId].width-1)&&int(a.pos.y,0,s.maps[a.mapId].height-1)),"invalid statistics or position");
   check(!onMap(s,a)||!a.hp||!occupied(s,a.pos,a.id),"overlapping actors");if(a.profile)profileSpec(a.profile);
   check(int(a.level,1,20)&&int(a.xp,0,1000000)&&int(a.gold,0,100000000),"invalid progression");
   check(int(a.death.success,0,3)&&int(a.death.failure,0,3)&&!(a.hp>0&&(a.death.success||a.death.failure||a.death.dead||a.death.stable)),"invalid death saves");
   check(Array.isArray(a.conditions)&&a.conditions.every(x=>["prone","poisoned","blinded","restrained","incapacitated","stunned","paralyzed","unconscious","deafened"].includes(x))&&new Set(a.conditions).size===a.conditions.length&&Array.isArray(a.inventory)&&Array.isArray(a.known)&&Array.isArray(a.spells)&&a.slots&&a.maxSlots,"invalid trackers");
   for(const [k,v] of Object.entries(a.slots))check(int(v,0,a.maxSlots[k]),"invalid spell slots");
   for(const [k,v] of Object.entries(a.maxSlots))check(int(v,0,100)&&int(a.slots[k],0,v),"missing spell slot");
   check(int(a.hitDice,0,a.level)&&int(a.hitDie,4,12),"invalid hit dice");if(a.attackOptions){check(Array.isArray(a.attackOptions)&&a.attackOptions.length>0&&a.attackOptions.length<=20&&new Set(a.attackOptions.map(x=>x.id)).size===a.attackOptions.length,"invalid attack options");for(const x of a.attackOptions){check(key(x.id),"invalid attack id");attackSpec(x)}check(a.attackOptions.some(x=>JSON.stringify(x)===JSON.stringify(a.attack)),"default attack not in options")}if(a.initiativeModifier!==undefined)check(int(a.initiativeModifier,-10,25),"invalid initiative modifier");if(a.saveModifiers)check(["str","dex","con","int","wis","cha"].every(k=>int(a.saveModifiers[k],-10,25)),"invalid save modifiers");if(a.catalogueRef)check(a.control==="enemy"&&typeof a.catalogueRef.id==="string"&&words(a.catalogueRef.source,100)&&a.catalogueRef.coverage==="basic-attacks","invalid creature provenance");for(const key of ["resistances","immunities","vulnerabilities","conditionImmunities"])if(a[key])check(Array.isArray(a[key])&&a[key].every(x=>typeof x==="string"),"invalid defense");if(a.resources?.secondWind)check(int(a.resources.secondWind.current,0,a.resources.secondWind.max)&&int(a.resources.secondWind.max,1,4),"invalid second wind");
   for(const i of a.inventory)check(typeof i.id==="string"&&int(i.qty,0,100000),"invalid inventory");
  }
  if(s.combat){const c=s.combat;check(int(c.round,1,100000)&&int(c.index,0,c.order.length-1)&&new Set(c.order).size===c.order.length&&c.order.every(id=>Object.hasOwn(s.actors,id)&&onMap(s,s.actors[id])),"invalid initiative");check(c.economy&&typeof c.economy.action==="boolean"&&typeof c.economy.bonus==="boolean"&&int(c.economy.move,0,1000),"invalid action economy");if(c.group){const g=c.group,t=turnGroup(s);check(t&&t.owner===g.owner&&JSON.stringify(t.ids)===JSON.stringify(g.ids)&&Array.isArray(g.done)&&new Set(g.done).size===g.done.length&&g.done.every(id=>g.ids.includes(id))&&!g.done.includes(c.order[c.index])&&g.ids.every(id=>g.economies[id]&&typeof g.economies[id].action==="boolean"&&typeof g.economies[id].bonus==="boolean"&&int(g.economies[id].move,0,1000)),"invalid shared turn")}if(c.pending){const p=c.pending;check(Array.isArray(p.reactors)&&p.reactors.length>0&&new Set(p.reactors).size===p.reactors.length&&p.reactors.every(id=>c.order.includes(id)&&c.reactions[id]),"invalid pending reaction actors");if(p.type==="deflect"){check(p.attacker===c.order[c.index]&&c.order.includes(p.target)&&p.attack&&p.reactors.every(id=>deflectors(s,s.actors[p.attacker],s.actors[p.target]).includes(id)),"invalid deflect pending");attackReady(s,s.actors[p.attacker],s.actors[p.target],p.attack)}else check(p.type==="opportunity"&&p.mover===c.order[c.index]&&Array.isArray(p.path)&&p.path.length>0,"invalid pending opportunity");}}
  check(Array.isArray(s.events)&&s.events.length===s.revision&&s.events.every((e,i)=>e.revision===i+1),"event sequence invalid");
  return s;
 }
 function actor(id,name,control,x,y,over={}){
  return {id,name,control,level:1,xp:0,hp:12,maxHp:12,tempHp:0,ac:14,speed:30,pos:{x,y},ability:{str:2,dex:2,con:2,int:0,wis:0,cha:0},proficiency:2,attack:{name:"Sword",bonus:4,dice:1,sides:8,mod:2,range:5,type:"slashing"},hitDie:8,hitDice:1,slots:{},maxSlots:{},spells:[],inventory:[],gold:0,conditions:[],concentration:null,death:{success:0,failure:0,dead:false,stable:false},known:[],relationships:{},personality:null,...over};
 }

 function key(x){return typeof x==="string"&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(x)&&!["constructor","prototype"].includes(x)}
 function words(x,max=2000){return typeof x==="string"&&x.trim().length>0&&x.length<=max}
 function defaultConfig(){return {progression:"xp",xpDistribution:"individual",skillCheckXP:0,awardPolicy:"one-per-challenge",genre:"balanced",difficulty:"standard",rulings:"flexible",mapDetail:"detailed",fogOfWar:true,enemyHP:"hidden",companionAgency:"independent",conflict:"organic",worldClock:"in-game",heightRule:"raw",notes:""}}
 function validateConfig(c){
  check(c&&typeof c==="object"&&!Array.isArray(c)&&Object.keys(c).every(k=>Object.hasOwn(defaultConfig(),k))&&Object.keys(defaultConfig()).every(k=>k==="heightRule"||Object.hasOwn(c,k)),"invalid campaign configuration");
  for(const [k,values] of Object.entries({progression:["xp","milestone"],xpDistribution:["individual","equal-party"],awardPolicy:["one-per-challenge"],genre:["balanced","dungeon-crawler","sandbox","political","mystery","survival"],difficulty:["gentle","standard","hard","lethal"],rulings:["strict","flexible","rule-of-cool"],mapDetail:["simple","detailed","illustrated"],enemyHP:["hidden","exact"],companionAgency:["independent","tactical-orders"],conflict:["low","organic","high"],worldClock:["in-game"]}))check(values.includes(c[k]),"invalid campaign option: "+k);
  check(["raw","bg3","cinematic"].includes(c.heightRule??"raw"),"invalid height rule");check(int(c.skillCheckXP,0,1000)&&typeof c.fogOfWar==="boolean"&&typeof c.notes==="string"&&c.notes.length<=4000,"invalid settings");return c
 }
 function settings(s){return {...defaultConfig(),...s.config}}
 function participants(s){return Object.values(s.actors).filter(a=>a.control!=="enemy"&&!a.pet&&!a.death.dead)}
 function progress(s){return s.progress??(s.progress={awards:[],milestones:[],pendingLevels:{}})}
 const xpThresholds=[0,300,900,2700,6500,14000,23000,34000,48000,64000,85000,100000,120000,140000,165000,195000,225000,265000,305000,355000];
 function queueLevel(s,a){const pr=progress(s);let target=a.level;while(target<20&&a.xp>=xpThresholds[target])target++;if(target>a.level)pr.pendingLevels[a.id]=Math.max(pr.pendingLevels[a.id]??0,target)}
 function awardXP(s,id,amount,awardId,reason){
  check(key(awardId)&&int(amount,0,100000)&&words(reason),"invalid XP award");const pr=progress(s);check(!pr.awards.some(x=>x.id===awardId),"challenge already rewarded");
  check(settings(s).progression==="xp","XP disabled in milestone campaign");
  const actor=entity(s,id);check(actor.control!=="enemy"&&!actor.pet&&!actor.death.dead,"invalid XP recipient");const recipients=settings(s).xpDistribution==="equal-party"?participants(s):[actor];
  for(const a of recipients){a.xp+=amount;queueLevel(s,a)}
  pr.awards.push({id:awardId,amount,recipients:recipients.map(a=>a.id),reason,revision:s.revision+1});return recipients.map(a=>a.id)
 }
 function cellKey(p){return p.x+","+p.y}
 const terrainTypes=["grass","earth","stone","wood","sand","water","mud","snow","lava","road","carpet","rubble","vegetation"];

 function assetCatalog(){return {
  "stone-wall":{label:"Stone wall",kind:"solid",width:1,depth:1,height:10,style:"masonry"},
  "castle-tower":{label:"Castle tower",kind:"solid",width:2,depth:2,height:20,style:"castle"},
  "battlement":{label:"Battlement",kind:"solid",width:1,depth:1,height:4,style:"castle"},
  "platform":{label:"Raised platform",kind:"surface",width:2,depth:2,height:10,style:"wood"},
  "stone-platform":{label:"Stone platform",kind:"surface",width:2,depth:2,height:10,style:"masonry"},
  "stairs":{label:"Stair landing",kind:"stairs",width:1,depth:1,height:5,style:"masonry"},
  "doorway":{label:"Doorway with door",kind:"door",width:1,depth:1,height:10,style:"wood"},
  "glass-panel":{label:"Glass barrier",kind:"glass",width:1,depth:1,height:8,style:"glass"},
  "pillar":{label:"Stone pillar",kind:"solid",width:1,depth:1,height:10,style:"pillar"},
  "crate":{label:"Crate",kind:"solid",width:1,depth:1,height:4,style:"wood"},
  "barrel":{label:"Barrel",kind:"solid",width:1,depth:1,height:3,style:"barrel"},
  "table":{label:"Table",kind:"solid",width:1,depth:1,height:3,style:"wood"},
  "tree":{label:"Tree",kind:"solid",width:1,depth:1,height:10,style:"tree"},
  "stone-floor":{label:"Stone floor",kind:"decor",width:1,depth:1,height:1,style:"masonry"},
  "wood-floor":{label:"Wood floor",kind:"decor",width:1,depth:1,height:1,style:"wood"},
  "bridge":{label:"Bridge deck",kind:"surface",width:1,depth:3,height:5,style:"wood"}
 }}
 function assetCells(a){const w=a.rotation%180?a.depth:a.width,d=a.rotation%180?a.width:a.depth;return Array.from({length:w*d},(_,i)=>({x:a.x+i%w,y:a.y+Math.floor(i/w)}))}
 function assetSpec(m,a){
  const def=assetCatalog()[a?.asset];check(a&&key(a.id)&&Object.hasOwn(assetCatalog(),a.asset)&&def&&int(a.x,0,m.width-1)&&int(a.y,0,m.height-1)&&int(a.width,1,12)&&int(a.depth,1,12)&&int(a.height,1,100)&&[0,90,180,270].includes(a.rotation)&&typeof a.hidden==="boolean","invalid modular asset");
  check(assetCells(a).every(p=>p.x<m.width&&p.y<m.height),"asset outside map");if(["door","stairs"].includes(def.kind))check(a.width===1&&a.depth===1,"door/stair must occupy one grid cell");
  if(["surface","stairs"].includes(def.kind))check(a.height%5===0,"surface height must align to 5 ft");if(def.kind==="door")check(typeof a.open==="boolean"&&typeof a.locked==="boolean"&&!(a.open&&a.locked),"invalid door state");else check(a.open===undefined&&a.locked===undefined,"door state on non-door asset");
  check(!a.hidden||!["surface","stairs","decor"].includes(def.kind),"hidden walkable assets unsupported");return a
 }
 function compileAssets(m){
  const out=copy(m),assets=out.assets??[],catalog=assetCatalog();
  check(Array.isArray(assets)&&assets.length<=300&&new Set(assets.map(a=>a.id)).size===assets.length,"invalid asset registry");
  out.obstacles=(out.obstacles??[]).filter(o=>!o.assetId);out.elevation=(out.elevation??[]).filter(o=>!o.assetId);out.connectors=(out.connectors??[]).filter(o=>!o.assetId);
  const used=new Set([...out.walls,...out.obstacles,...out.elevation].map(cellKey));
  for(const a of assets){assetSpec(out,a);const def=catalog[a.asset];for(const c of assetCells(a)){
    const k=cellKey(c);check(!used.has(k),"asset overlaps existing geometry");used.add(k);
    if(def.kind==="surface"||def.kind==="stairs")out.elevation.push({...c,z:a.height,assetId:a.id});
    else if(def.kind!=="decor"){const isDoor=def.kind==="door",open=isDoor&&a.open;out.obstacles.push({...c,id:"asset-"+a.id+"-"+c.x+"-"+c.y,assetId:a.id,height:a.height,blocksMove:!open,blocksSight:!open&&def.kind!=="glass",blocksEffect:!open,hidden:a.hidden,...(isDoor?{kind:"door",open:a.open,locked:a.locked}:{kind:"object"})})}
  }}
  const at=p=>p.x>=0&&p.x<out.width&&p.y>=0&&p.y<out.height;
  const z=p=>out.elevation.find(q=>cellKey(q)===cellKey(p))?.z??0;
  for(const a of assets.filter(a=>catalog[a.asset].kind==="stairs")){
    const v=[[1,0],[0,1],[-1,0],[0,-1]][a.rotation/90];const from={x:a.x-v[0],y:a.y-v[1]},to={x:a.x+v[0],y:a.y+v[1]},mid={x:a.x,y:a.y};
    check(at(from)&&at(to)&&z(from)===a.height-5&&z(to)===a.height+5,"stairs need adjacent lower and upper surfaces");
    check(![from,to].some(p=>out.walls.some(w=>cellKey(w)===cellKey(p))||out.obstacles.some(o=>o.blocksMove&&cellKey(o)===cellKey(p))),"stairs endpoints blocked");
    out.connectors.push({from,to:mid,kind:"stairs",assetId:a.id},{from:mid,to,kind:"stairs",assetId:a.id})
  }
  return out
 }
 function editAssets(s,cmd){
  check(!s.combat&&s.maps&&cmd.dmApproved===true&&words(cmd.reason),"scene editing requires DM approval outside combat");const m=currentMap(s),before=copy(m),next=copy(m);next.assets??=[];
  check(Array.isArray(cmd.edits)&&cmd.edits.length>0&&cmd.edits.length<=100,"invalid edit batch");
  for(const edit of cmd.edits){check(edit&&["place","transform","remove","duplicate"].includes(edit.op),"invalid asset operation");const i=next.assets.findIndex(a=>a.id===edit.id);
   if(edit.op==="place"){check(edit.placement&&i<0&&edit.id===edit.placement.id,"invalid placement");next.assets.push(copy(edit.placement))}
   else {check(i>=0,"unknown scene asset");const old=next.assets[i];if(edit.op==="remove")next.assets.splice(i,1);else if(edit.op==="transform"){check(edit.transform&&Object.keys(edit.transform).every(k=>["x","y","width","depth","height","rotation"].includes(k)),"invalid transform");next.assets[i]={...old,...copy(edit.transform)}}else{check(key(edit.newId)&&!next.assets.some(a=>a.id===edit.newId)&&int(edit.x,0,m.width-1)&&int(edit.y,0,m.height-1),"invalid duplicate");next.assets.push({...copy(old),id:edit.newId,x:edit.x,y:edit.y})}}
  }
  const compiled=compileAssets(next);mapSpec(compiled);for(const a of Object.values(s.actors).filter(a=>onMap(s,a))){const z1=before.elevation?.find(p=>cellKey(p)===cellKey(a.pos))?.z??0,z2=compiled.elevation.find(p=>cellKey(p)===cellKey(a.pos))?.z??0;check(z1===z2,"cannot change an occupied surface")}
  s.maps[s.activeMap]=compiled;return {assets:compiled.assets.length,edits:cmd.edits.length}
 }

 function mapSpec(m){
  check(m&&key(m.id)&&words(m.name,100)&&["world","region","settlement","interior","dungeon","battlefield"].includes(m.kind)&&int(m.width,1,120)&&int(m.height,1,120),"invalid map identity or dimensions");
  check([5,10,30,100,500,5280].includes(m.scaleFeet)&&(["interior","dungeon","battlefield"].includes(m.kind)?m.scaleFeet===5:true),"invalid map scale");
  const at=p=>p&&int(p.x,0,m.width-1)&&int(p.y,0,m.height-1);
  for(const k of ["walls","difficult","terrain","features","discovered"]){check(Array.isArray(m[k])&&m[k].length<=14400&&m[k].every(at),"invalid map layer "+k)}
  for(const k of ["walls","difficult","terrain","discovered"])check(new Set(m[k].map(cellKey)).size===m[k].length,"duplicate map cell: "+k);
  check(m.terrain.every(t=>terrainTypes.includes(t.type)),"invalid terrain type");
  check(m.features.every(f=>key(f.id)&&words(f.label,100)&&["door","stairs","tree","pillar","water","furniture","landmark","trap","chest","light","cover","bridge","exit"].includes(f.kind)&&typeof f.hidden==="boolean"),"invalid map feature");
  check(new Set(m.features.map(f=>f.id)).size===m.features.length,"duplicate map feature");
  if(m.elevation){check(Array.isArray(m.elevation)&&m.elevation.every(e=>at(e)&&int(e.z,-100,500)&&e.z%5===0)&&new Set(m.elevation.map(cellKey)).size===m.elevation.length,"invalid elevation layer")}if(m.obstacles){check(Array.isArray(m.obstacles)&&m.obstacles.every(o=>at(o)&&key(o.id)&&int(o.height,1,100)&&typeof o.blocksMove==="boolean"&&typeof o.blocksSight==="boolean"&&typeof o.blocksEffect==="boolean"&&typeof o.hidden==="boolean"&&(o.kind===undefined||["door","object"].includes(o.kind))&&(o.kind!=="door"||typeof o.open==="boolean"&&typeof o.locked==="boolean"&&(!o.open||!o.blocksMove&&!o.blocksSight&&!o.blocksEffect)&&(!o.open||!o.locked)))&&new Set(m.obstacles.map(o=>o.id)).size===m.obstacles.length,"invalid obstacle layer")}if(m.connectors){check(Array.isArray(m.connectors)&&m.connectors.every(l=>at(l.from)&&at(l.to)&&distance(l.from,l.to)===5&&["stairs","ladder","slope"].includes(l.kind)),"invalid elevation connectors")}if(m.visionRadius!==undefined)check(int(m.visionRadius,5,120),"invalid vision radius");
  if(m.assets){const rebuilt=compileAssets(m);for(const k of ["obstacles","elevation","connectors"])check(JSON.stringify(m[k]??[])===JSON.stringify(rebuilt[k]),"asset geometry mismatch: "+k)}
  check(Array.isArray(m.links)&&m.links.every(l=>key(l.to)&&words(l.label,100)&&typeof l.hidden==="boolean"),"invalid map links");
  return m
 }
 function currentMap(s){return s.maps?.[s.activeMap]??null}
 function onMap(s,a){return !s.maps||a.mapId===s.activeMap}
 function geometry(s){return currentMap(s)??s.map}
 function elevation(s,pos){return geometry(s).elevation?.find(p=>p.x===pos.x&&p.y===pos.y)?.z??0}
 function distance3(s,a,b){return Math.max(distance(a,b),Math.abs(elevation(s,a)-elevation(s,b)))}
 function physical(s){const m=geometry(s);return !!(m.elevation||m.obstacles||m.visionRadius)}
 function mapProjection(s,id=s.activeMap){
  if(!s.maps)return {...copy(s.map),tokens:Object.values(s.actors).filter(a=>a.control!=="enemy"||s.combat?.order.includes(a.id)).map(a=>({id:a.id,name:a.name,control:a.control,pos:copy(a.pos)}))};
  check(Object.hasOwn(s.maps,id),"unknown map");const m=s.maps[id],fog=settings(s).fogOfWar,seen=new Set(m.discovered.map(cellKey)),visible=p=>!fog||seen.has(cellKey(p));const live=id===s.activeMap?currentVision(s):null,liveSet=live?new Set(live.map(cellKey)):null;
  return {id:m.id,name:m.name,kind:m.kind,width:m.width,height:m.height,scaleFeet:m.scaleFeet,detail:settings(s).mapDetail,discovered:copy(m.discovered),fog,walls:m.walls.filter(visible),difficult:m.difficult.filter(visible),terrain:m.terrain.filter(visible),...(m.assets?{assets:m.assets.filter(a=>!a.hidden&&assetCells(a).every(visible))}:{}),...(m.elevation?{elevation:m.elevation.filter(visible)}:{}),...(m.obstacles?{obstacles:m.obstacles.filter(o=>!o.hidden&&visible(o))}:{}),...(m.connectors?{connectors:m.connectors.filter(l=>visible(l.from)&&visible(l.to))}:{}),...(live?{visible:live}:{}),features:m.features.filter(f=>!f.hidden&&visible(f)),links:m.links.filter(l=>!l.hidden&&s.maps[l.to]?.discovered.length>0),tokens:id===s.activeMap?Object.values(s.actors).filter(a=>onMap(s,a)&&(a.control!=="enemy"||visible(a.pos)&&(!fog||!liveSet||liveSet.has(cellKey(a.pos)))&&s.combat?.order.includes(a.id))).map(a=>({id:a.id,name:a.name,control:a.control,pos:copy(a.pos),...(m.elevation?{z:elevation(s,a.pos)}:{})})):[]}
 }
 function profileSpec(v){
  check(v&&words(v.voice,300)&&words(v.worldview,500)&&words(v.motive,500)&&words(v.fear,500)&&words(v.boundary,500)&&words(v.flaw,500)&&Array.isArray(v.values)&&v.values.length>=2&&v.values.length<=10&&v.values.every(x=>words(x,100))&&Array.isArray(v.goals)&&v.goals.length>=1&&v.goals.length<=10&&v.goals.every(x=>words(x,300)),"incomplete NPC personality");
  return v
 }
 function newCampaign(spec){
  check(spec&&key(spec.id)&&words(spec.title,150)&&words(spec.premise,2000),"invalid campaign identity");const config=validateConfig(copy(spec.config??defaultConfig()));
  check(Array.isArray(spec.maps)&&spec.maps.length>=1&&spec.maps.length<=100,"campaign needs authored maps");
  const maps={};for(const raw of spec.maps){const m=raw.assets?compileAssets(raw):raw;mapSpec(m);check(!Object.hasOwn(maps,m.id),"duplicate map");maps[m.id]=copy(m)}for(const m of Object.values(maps))for(const l of m.links)check(Object.hasOwn(maps,l.to),"unresolved map link");
  check(Object.hasOwn(maps,spec.startMap),"unknown starting map");
  const m=maps[spec.startMap];check(m.scaleFeet===5,"start on a local map");check(Array.isArray(spec.companions)&&spec.companions.length<=5,"invalid party");check(spec.player&&words(spec.player.name,100)&&spec.player.pos,"player placeholder required");
  const roster=[{id:"pc",name:spec.player.name,pos:spec.player.pos,control:"player"},...spec.companions.map(x=>({...x,control:"companion"}))],actors={};
  for(const r of roster){check(key(r.id)&&!Object.hasOwn(actors,r.id)&&words(r.name,100)&&r.pos,"invalid roster");if(r.control==="companion")profileSpec(r.profile);actors[r.id]=actor(r.id,r.name,r.control,r.pos.x,r.pos.y,{mapId:m.id,...(r.profile?{profile:copy(r.profile)}:{})})}
  for(const a of Object.values(actors))if(!m.discovered.some(p=>cellKey(p)===cellKey(a.pos)))m.discovered.push(copy(a.pos));
  const initial={schema:1,revision:0,campaign:{id:spec.id,title:spec.title,premise:spec.premise},config,progress:{awards:[],milestones:[],pendingLevels:{}},rules:policy.defaultProfile(),clock:{day:1,minute:540},location:m.name,scene:{present:Object.keys(actors),summary:spec.premise},map:{width:m.width,height:m.height,walls:copy(m.walls),difficult:copy(m.difficult)},maps,activeMap:m.id,actors,combat:null,quests:{},world:{locations:{[m.name]:{visited:true}},factions:{},scheduled:[],rumours:[],npcs:{},conflicts:{},rulings:[]},events:[]};validate(initial);updateVision(initial);return validate(initial)
 }


 function renderMap(m,options={}){
 const unit=options.unit??36;if(!Number.isInteger(unit)||unit<16||unit>80)throw Error("invalid cell size");
 if(!m||!Number.isInteger(m.width)||!Number.isInteger(m.height)||m.width<1||m.height<1||m.width>120||m.height>120)throw Error("invalid projected map");
 const esc=x=>String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;");
 const palette={grass:"#526549",earth:"#81705a",stone:"#777b76",wood:"#8e6b47",sand:"#b6a27b",water:"#427d91",mud:"#6c5949",snow:"#c8d3db",lava:"#bd5436",road:"#9b8c72",carpet:"#783f52",rubble:"#757268",vegetation:"#3a593e"};
 const seen=new Set((m.discovered??[]).map(p=>p.x+","+p.y)),terrain=new Map((m.terrain??[]).map(p=>[p.x+","+p.y,p.type])),walls=new Set((m.walls??[]).map(p=>p.x+","+p.y)),rough=new Set((m.difficult??[]).map(p=>p.x+","+p.y));
 const W=m.width*unit,H=m.height*unit,top=42,bottom=38,parts=[];
 const put=x=>parts.push(x),r=(x,y,w,h,fill,extra="")=>put('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" '+extra+'/>');
 const line=(x1,y1,x2,y2,stroke,extra="")=>put('<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="'+stroke+'" fill="none" '+extra+'/>');
 const circle=(x,y,rad,fill,extra="")=>put('<circle cx="'+x+'" cy="'+y+'" r="'+rad+'" fill="'+fill+'" '+extra+'/>');
 const text=(x,y,label,size,extra="")=>put('<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="#f0eee5" font-family="system-ui,sans-serif" '+extra+'>'+esc(label)+'</text>');
 put('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+(H+top+bottom)+'" role="img" aria-label="'+esc(m.name??"Battle map")+'">');
 r(0,0,W,H+top+bottom,"#222821");text(10,18,m.name??"Battle map",13,'font-weight="bold"');text(10,33,(m.kind??"local")+" | "+(m.scaleFeet??5)+" ft per cell",10);
 put('<g transform="translate(0 '+top+')">');
 for(let y=0;y<m.height;y++)for(let x=0;x<m.width;x++){
  const k=x+","+y,X=x*unit,Y=y*unit,visible=!m.fog||seen.has(k);
  if(!visible){r(X,Y,unit,unit,"#242825",'stroke="#303630" stroke-width=".6"');continue}
  const type=terrain.get(k)??"stone",fill=palette[type]??palette.stone;
  r(X,Y,unit,unit,fill,'stroke="#222821" stroke-opacity=".45" stroke-width=".75"');
  if(m.detail!=="simple"){
   const q=(x*31+y*17)%11;
   if(type==="wood"){for(let j=1;j<4;j++)line(X,Y+j*unit/4,X+unit,Y+j*unit/4,"#4b3c2d",'stroke-opacity=".45"');}
   else if(type==="water"){for(let j=1;j<3;j++)put('<path d="M'+(X+4)+' '+(Y+j*unit/3)+' q'+(unit/8)+' -4 '+(unit/4)+' 0 t'+(unit/4)+' 0" fill="none" stroke="#a7d6d6" stroke-opacity=".5"/>');}
   else if(type==="grass"||type==="vegetation"){for(let j=0;j<3;j++)line(X+5+j*unit/4,Y+unit-7-q/2,X+8+j*unit/4,Y+unit-13-q/2,"#344f35",'stroke-width="1.3"');}
   else{line(X+4,Y+5+q,X+unit*.55,Y+6+q,"#242821",'stroke-opacity=".20"');circle(X+unit*.75,Y+unit*.7,1.5,"#d2c7a5",'opacity=".27"');}
  }
  if(rough.has(k)){for(let j=0;j<3;j++){const xx=X+unit*(.2+j*.25),yy=Y+unit*(.4+(j%2)*.25);circle(xx,yy,unit*.09,"#4d4c42",'stroke="#a5a18b" stroke-width=".8"')}}
  if(walls.has(k)){r(X,Y,unit,unit,"#363c37",'stroke="#181d19" stroke-width="1.2"');line(X,Y+unit/2,X+unit,Y+unit/2,"#787e72");line(X+unit*.5,Y,X+unit*.5,Y+unit/2,"#787e72");line(X+unit*.25,Y+unit/2,X+unit*.25,Y+unit,"#787e72");}
 }
 for(const z of m.elevation??[]){if(m.fog&&!seen.has(z.x+","+z.y))continue;const X=z.x*unit,Y=z.y*unit;if(z.z!==0){r(X,Y,unit,unit,z.z>0?"#e2ce93":"#2c4370",'opacity=".20"');text(X+3,Y+10,(z.z>0?"+":"")+z.z+"ft",8)}}
 for(const o of m.obstacles??[]){if(o.hidden||m.fog&&!seen.has(o.x+","+o.y))continue;const X=o.x*unit,Y=o.y*unit;const color=o.open?"#5b855d":o.blocksSight?"#53564d":o.blocksEffect?"#76b8c8":"#b7a075";r(X+unit*.09,Y+unit*.09,unit*.82,unit*.82,color,'rx="3" stroke="#d6d5bc" stroke-width="1.1" opacity=".75"');text(X+unit*.5,Y+unit*.61,o.open?"OPEN":o.height+"ft",8,'text-anchor="middle"')}
 for(const l of m.connectors??[]){const x1=(l.from.x+.5)*unit,y1=(l.from.y+.5)*unit,x2=(l.to.x+.5)*unit,y2=(l.to.y+.5)*unit;line(x1,y1,x2,y2,"#f0d28d",'stroke-dasharray="3 3" stroke-width="2"')}
 for(const f of m.features??[]){
  if(f.hidden||m.fog&&!seen.has(f.x+","+f.y))continue;
  const X=f.x*unit,Y=f.y*unit,cx=X+unit/2,cy=Y+unit/2;
  put('<g><title>'+esc(f.label)+'</title>');
  if(f.kind==="tree"){circle(cx,cy,unit*.38,"#304b35",'stroke="#263a28" stroke-width="2"');circle(cx-unit*.1,cy-unit*.12,unit*.21,"#52754b");}
  else if(f.kind==="pillar"){circle(cx,cy,unit*.33,"#444a47",'stroke="#c4bba7" stroke-width="2"');circle(cx,cy,unit*.19,"#92958b");}
  else if(f.kind==="door"||f.kind==="exit"){r(X+unit*.1,Y+unit*.27,unit*.8,unit*.46,"#7a4f31",'stroke="#e4c596" stroke-width="1.6"');circle(X+unit*.73,cy,2,"#e4c596");}
  else if(f.kind==="stairs"){for(let j=0;j<5;j++)line(X+unit*.12,Y+unit*(.15+j*.17),X+unit*.88,Y+unit*(.15+j*.17),"#d1c9b8",'stroke-width="2"');}
  else if(f.kind==="light"){circle(cx,cy,unit*.46,"#f5c16b",'opacity=".23"');circle(cx,cy,unit*.12,"#f9df92",'stroke="#a75c2d" stroke-width="1.5"');}
  else if(f.kind==="chest"){r(X+unit*.2,Y+unit*.27,unit*.6,unit*.46,"#704a2c",'rx="2" stroke="#d5b36a" stroke-width="1.6"');r(cx-2,cy-3,4,6,"#d5b36a");}
  else if(f.kind==="furniture"||f.kind==="cover"||f.kind==="bridge"){r(X+unit*.12,Y+unit*.15,unit*.76,unit*.7,"#785940",'rx="2" stroke="#b69b76" stroke-width="1.4"');line(X+unit*.2,Y+unit*.38,X+unit*.8,Y+unit*.38,"#47392c");}
  else {circle(cx,cy,unit*.22,"#594f3d",'stroke="#e0c27b" stroke-width="1.4"');text(cx,cy+4,f.kind==="trap"?"!":"•",12,'text-anchor="middle"');}
  put('</g>');
 }
 if(m.fog&&m.visible){const live=new Set(m.visible.map(p=>p.x+","+p.y));for(const k of seen){if(live.has(k))continue;const [x,y]=k.split(",").map(Number);r(x*unit,y*unit,unit,unit,"#151b20",'opacity=".45"')}}
 for(const t of m.tokens??[]){const cx=(t.pos.x+.5)*unit,cy=(t.pos.y+.5)*unit;if(m.fog&&t.control==="enemy"&&!seen.has(t.pos.x+","+t.pos.y))continue;const color=t.control==="player"?"#3879bd":t.control==="enemy"?"#a13c37":"#478854";put('<g><title>'+esc(t.name)+'</title>');circle(cx,cy,unit*.35,color,'stroke="#f4ead0" stroke-width="1.7"');text(cx,cy+unit*.11,t.control==="player"?"YOU":t.name.slice(0,2).toUpperCase(),unit*.25,'font-weight="bold" text-anchor="middle"');put('</g>')}
 put('</g>');text(9,H+top+16,"Blue: player  ·  Green: ally  ·  Red: enemy",Math.min(11,W/35));text(9,H+top+30,m.fog?"Dark cells: unexplored":"All mapped cells shown",10);put('</svg>');return parts.join("\n");
}

 function renderIsometric(m,options={}){
 const u=options.unit??42;if(!Number.isInteger(u)||u<20||u>80||!m||!Number.isInteger(m.width)||!Number.isInteger(m.height)||m.width<1||m.height<1||m.width>120||m.height>120)throw Error("invalid isometric map");
 const esc=x=>String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
 const key=p=>p.x+","+p.y,seen=new Set((m.discovered??[]).map(key)),live=m.visible?new Set(m.visible.map(key)):null,terrain=new Map((m.terrain??[]).map(p=>[key(p),p.type])),heights=new Map((m.elevation??[]).map(p=>[key(p),p.z])),walls=new Set((m.walls??[]).map(key)),rough=new Set((m.difficult??[]).map(key));
 const obstacles=new Map();for(const o of m.obstacles??[]){if(!o.hidden){const k=key(o);obstacles.set(k,[...(obstacles.get(k)??[]),o])}}
 const tokens=new Map();for(const t of m.tokens??[]){const k=key(t.pos);if(!m.fog||t.control!=="enemy"||seen.has(k)&&(!live||live.has(k)))tokens.set(k,[...(tokens.get(k)??[]),t])}
 const features=new Map();for(const f of m.features??[]){if(!f.hidden){const k=key(f);features.set(k,[...(features.get(k)??[]),f])}}
 const palette={grass:"#637951",earth:"#a18a65",stone:"#8b8b80",wood:"#b29263",sand:"#cbb88b",water:"#497f99",mud:"#80654d",snow:"#c8d3db",lava:"#bd5436",road:"#a99b80",carpet:"#783f52",rubble:"#857d69",vegetation:"#3a593e"};
 const H=(Math.max(0,...heights.values())+Math.max(10,...(m.obstacles??[]).map(o=>o.height)))*u/7.5+48,originX=m.height*u/2+24,originY=H,W=(m.width+m.height)*u/2+48,V=H+(m.width+m.height)*u/4+Math.max(0,-Math.min(0,...heights.values()))*u/7.5+52;
 const project=(x,y,z)=>[originX+(x-y)*u/2,originY+(x+y)*u/4-z*u/7.5],parts=[];
 const poly=(pts,fill,extra="")=>parts.push('<polygon points="'+pts.map(p=>p.join(",")).join(" ")+'" fill="'+fill+'" '+extra+'/>');
 const line=(a,b,color,width=1,extra="")=>parts.push('<path d="M'+a.join(" ")+' L'+b.join(" ")+'" stroke="'+color+'" stroke-width="'+width+'" fill="none" '+extra+'/>');
 const ellipse=(p,rx,ry,fill,extra="")=>parts.push('<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" '+extra+'/>');
 const text=(p,label,size=10,extra="")=>parts.push('<text x="'+p[0]+'" y="'+p[1]+'" fill="#f4efe0" font-size="'+size+'" font-family="system-ui,sans-serif" '+extra+'>'+esc(label)+'</text>');
 function prism(x,y,z,top,inset,fill,left,right,attrs=""){
  const a=project(x+inset,y+inset,top),b=project(x+1-inset,y+inset,top),c=project(x+1-inset,y+1-inset,top),d=project(x+inset,y+1-inset,top);
  const B=project(x+1-inset,y+inset,z),C=project(x+1-inset,y+1-inset,z),D=project(x+inset,y+1-inset,z);
  if(top>z){poly([b,c,C,B],right,'stroke="#252923" stroke-width=".7" '+attrs);poly([d,c,C,D],left,'stroke="#252923" stroke-width=".7" '+attrs)}
  poly([a,b,c,d],fill,'stroke="#30372e" stroke-width=".65" '+attrs);
  return [a,b,c,d]
 }
 parts.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+V+'" role="img" aria-label="'+esc((m.name??"Battlefield")+" isometric view")+'">','<rect width="'+W+'" height="'+V+'" fill="#202722"/>');
 text([12,20],m.name??"Battlefield",15,'font-weight="bold"');text([12,36],"Isometric · "+(m.scaleFeet??5)+" ft / tile",10);
 const route=new Set((options.path??[]).map(key)),dest=options.destination?key(options.destination):null;
 // Painter ordering by depth, then x. Only use projected data; no private geometry.
 for(let depth=0;depth<=m.width+m.height-2;depth++)for(let x=Math.max(0,depth-m.height+1);x<=Math.min(m.width-1,depth);x++){
  const y=depth-x,k=key({x,y}),known=!m.fog||seen.has(k),z=known?heights.get(k)??0:0,dim=known&&m.fog&&live&&!live.has(k),attrs='data-x="'+x+'" data-y="'+y+'"';
  parts.push('<g '+attrs+'>');
  const type=terrain.get(k)??"stone",color=known?(palette[type]??palette.stone):"#303933",floor=prism(x,y,Math.min(-1,z-1),z,0,color,known?"#655b49":"#212b24",known?"#4d493c":"#202a23",attrs);
  if(known&&m.detail!=="simple"){const [a,b,c,d]=floor;if(type==="wood"){for(const t of [.25,.5,.75])line(project(x+t,y,z+.01),project(x+t,y+1,z+.01),"#685438",.7)}else if(type==="water"){line(project(x+.15,y+.35,z),project(x+.85,y+.35,z),"#91bdca",1);line(project(x+.25,y+.7,z),project(x+.7,y+.7,z),"#91bdca",.8)}else{line(project(x+.1,y+.25,z),project(x+.45,y+.25,z),"#d3d1ae",.7,'opacity=".3"');}}
  if(known&&rough.has(k))for(const [dx,dy] of [[.25,.25],[.65,.35],[.45,.7]])ellipse(project(x+dx,y+dy,z),u*.09,u*.05,"#5c594e",'stroke="#b1a48a" stroke-width=".6"');
  if(route.has(k)||dest===k)poly(floor,route.has(k)?"#4eae7644":"#bf565644",'stroke="'+(route.has(k)?"#a5e2a9":"#f18d81")+'" stroke-width="2" '+attrs);
  if(known&&z)text(project(x+.18,y+.62,z+.15),(z>0?"+":"")+z+"ft",8,'paint-order="stroke" stroke="#33382c" stroke-width="2"');
  if(known&&walls.has(k)){prism(x,y,z,z+10,.03,"#a3a69a","#656e64","#4e584e",attrs);for(const h of [3,6]){line(project(x+.97,y+.03,z+h),project(x+.97,y+.97,z+h),"#abb1a0",.6);line(project(x+.03,y+.97,z+h),project(x+.97,y+.97,z+h),"#92998c",.6)}}
  if(known)for(const o of obstacles.get(k)??[]){if(o.open){line(project(x+.1,y+.1,z),project(x+.1,y+.9,z),"#93c99a",2);continue}const glass=!o.blocksSight&&o.blocksEffect,fill=glass?"#92c9d6":"#b6a78a";prism(x,y,z,z+o.height,.14,fill,glass?"#59899a":"#87765b",glass?"#416d7e":"#645641",attrs+(glass?' opacity=".68"':""))}
  if(known)for(const f of features.get(k)??[]){const center=project(x+.5,y+.5,z);if(f.kind==="tree"){line(center,project(x+.5,y+.5,z+6),"#78563a",4);ellipse(project(x+.5,y+.5,z+6),u*.3,u*.22,"#41633e",'stroke="#2a432f" stroke-width="1"');ellipse(project(x+.4,y+.4,z+8),u*.23,u*.18,"#6b8750")}else if(f.kind==="stairs"){for(let j=0;j<4;j++){const h=j*.8;line(project(x+j*.2,y+.08,z+h),project(x+j*.2,y+.92,z+h),"#f0d49a",2)}}else if(f.kind==="light"){ellipse(project(x+.5,y+.5,z+2),u*.13,u*.09,"#e9b95c",'opacity=".8"')}else if(["furniture","chest","cover","pillar"].includes(f.kind)){prism(x,y,z,z+(f.kind==="pillar"?7:3),.22,"#b28c5f","#846443","#624d37",attrs)}}
  if(dim)poly(floor,"#11191666",'pointer-events="none"');
  for(const t of tokens.get(k)??[]){const foot=project(x+.5,y+.5,z+.1),body=project(x+.5,y+.5,z+3.2),color=t.control==="player"?"#478cdd":t.control==="enemy"?"#b64c41":"#5c9e66";ellipse(foot,u*.25,u*.12,"#111b17",'opacity=".7"');ellipse(body,u*.21,u*.28,color,'stroke="#f2e4c7" stroke-width="1.6" '+attrs);text([body[0],body[1]+3],t.control==="player"?"YOU":t.name.slice(0,2).toUpperCase(),8,'text-anchor="middle" font-weight="bold" pointer-events="none"');}
  parts.push('</g>');
 }
 text([12,V-13],"Raised surfaces and walls are drawn from the same tactical geometry.",10);
 parts.push("</svg>");return parts.join("\n");
}
 function demo(){
  return validate({schema:1,revision:0,rules:policy.defaultProfile(),clock:{day:1,minute:540},location:"Briarwatch",scene:{present:["pc","mira","aldric","nyssa"],summary:"The party meets at the old tollhouse."},map:{width:12,height:10,walls:[{x:5,y:3},{x:5,y:4}],difficult:[{x:4,y:5}]},actors:{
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
   if(a.death.stable)a.death.success=0;a.death.stable=false;a.death.failure=Math.min(3,a.death.failure+(critical?2:1));if(a.death.failure===3)a.death.dead=true;return;
  }
  const old=a.hp;a.hp=Math.max(0,a.hp-n);
  if(!a.hp){a.concentration=null;if(n-old>=a.maxHp||a.control==="enemy"||a.pet?.kind==="steel-defender")a.death.dead=true;else {a.conditions=[...new Set([...a.conditions,"prone"])]}}
 }
 function bless(s,id){return Object.values(s.actors).some(p=>p.concentration?.spell==="bless"&&p.concentration.targets.includes(id))?roll(1,4)[0]:0}
 function harm(s,a,n,critical=false){const was=a.concentration;damage(a,n,critical);if(n>0&&was&&a.concentration){const dc=Math.min(30,Math.max(10,Math.floor(n/2))),die=d20().value,extra=bless(s,a.id),total=die+extra+(a.saveModifiers?.con??a.ability.con+(a.saveProficiencies?.includes("con")?a.proficiency:0));if(total<dc)a.concentration=null;return {dc,die,extra,total,maintained:!!a.concentration}}return null}
 function mitigate(a,n,type){if(a.immunities?.includes(type))return 0;if(a.resistances?.includes(type))n=Math.floor(n/2);if(a.vulnerabilities?.includes(type))n*=2;return n}
 function heal(a,n){check(int(n,0,100000)&&!a.death.dead,"invalid healing");a.hp=Math.min(a.maxHp,a.hp+n);if(a.hp)a.death={success:0,failure:0,dead:false,stable:false}}

 function playerControlled(a){return a.control==="player"||!!a.pet}
 function steelStats(owner){const cls=owner.classes?.find(x=>x.name==="artificer"),level=cls?.level??(owner.class==="artificer"?owner.level:0),sub=cls?.subclass??owner.subclass;check(level>=3&&typeof sub==="string"&&sub.toLowerCase().replace(/-/g," ")==="battle smith","Steel Defender requires Battle Smith level 3");const mod=owner.ability.int,pb=owner.proficiency;check(int(mod,-5,10)&&int(pb,2,6),"invalid owner modifiers");return {level,ac:12+mod,maxHp:5+5*level,speed:40,ability:{str:2,dex:1,con:2,int:-3,wis:0,cha:-2},proficiency:pb,attack:{id:"rend",name:"Force-Empowered Rend",bonus:mod+pb,dice:1,sides:8,mod:2+mod,range:5,type:"force",melee:true},hitDie:8,immunities:["poison"],conditionImmunities:["charmed","exhaustion","poisoned"]}}
 function addPet(s,cmd){
  const owner=entity(s,cmd.owner),v=cmd.pet;check(!s.combat&&owner.control==="player"&&onMap(s,owner)&&cmd.playerApproved===true&&cmd.dmApproved===true&&v&&key(v.id)&&!Object.hasOwn(s.actors,v.id)&&words(v.name,100)&&point(s,v.pos)&&!blocked(s,v.pos)&&!occupied(s,v.pos,v.id),"invalid companion registration");check(Object.values(s.actors).filter(a=>a.pet?.owner===owner.id).length<10,"pet limit");check(["steel-defender","custom"].includes(v.kind),"unsupported pet type");
  let stats,actionPolicy;if(v.kind==="steel-defender"){check(!Object.values(s.actors).some(a=>a.pet?.owner===owner.id&&a.pet.kind===v.kind&&!a.death.dead),"only one living Steel Defender");stats=steelStats(owner);actionPolicy="owner-bonus"}else{const t=v.stats;check(t&&int(t.maxHp,1,1000)&&int(t.ac,1,40)&&int(t.speed,0,120)&&int(t.level,1,20)&&int(t.hitDie,4,12)&&int(t.proficiency,0,6)&&["str","dex","con","int","wis","cha"].every(k=>int(t.ability?.[k],-5,10))&&["free","owner-bonus","no-attack"].includes(v.actionPolicy),"review custom pet statistics");attackSpec(t.attack);stats={maxHp:t.maxHp,ac:t.ac,speed:t.speed,level:t.level,hitDie:t.hitDie,proficiency:t.proficiency,ability:copy(t.ability),attack:copy(t.attack)};actionPolicy=v.actionPolicy}
  check(int(v.hp,1,stats.maxHp)&&int(v.hitDice,0,stats.level),"confirm current pet HP and hit dice");if(v.kind==="steel-defender")check(int(v.repairUses,0,3),"confirm remaining repair uses");const pet={owner:owner.id,kind:v.kind,actionPolicy,source:v.kind==="steel-defender"?"efoa-2025":"dm-approved",notes:typeof v.notes==="string"?v.notes.slice(0,2000):"",upgrades:[]};const a=actor(v.id,v.name,"companion",v.pos.x,v.pos.y,{...stats,hp:v.hp,hitDice:v.hitDice,pet,...(s.maps?{mapId:s.activeMap}:{}),...(v.kind==="steel-defender"?{resources:{repair:{current:v.repairUses,max:3}}}:{})});s.actors[a.id]=a;return a
 }
 function syncSteel(s,a){check(a.pet?.kind==="steel-defender","not a Steel Defender");const d=steelStats(entity(s,a.pet.owner)),missing=a.maxHp-a.hp,spent=a.level-a.hitDice;Object.assign(a,d,{hp:a.death.dead?0:Math.max(1,d.maxHp-missing),hitDice:Math.min(d.level,Math.max(0,d.level-spent))});}
 function petActionAllowed(s,a,kind){if(!a.pet)return;const owner=entity(s,a.pet.owner);check(!(a.pet.actionPolicy==="no-attack"&&kind==="attack"),"this pet cannot attack");if(a.pet.actionPolicy==="owner-bonus"&&capable(owner))check((s.combat.petCommands?.[a.id]===true||kind==="attack"&&s.combat.petCommands?.[a.id]==="rend"),"owner must command pet using bonus action or Rend substitution")}
 function smithExtra(a){return a.classes?.some(x=>x.name==="artificer"&&x.level>=5&&x.subclass?.toLowerCase().replace(/-/g," ")==="battle smith")??false}
 function spendAttack(c,a){if(smithExtra(a)){if(c.economy.action){spend(c,"action");c.economy.attacksRemaining=1}else{check(c.economy.attacksRemaining>0,"no attacks remaining");c.economy.attacksRemaining--}}else spend(c,"action")}
 function attackReady(s,a,t,cmd){const attack=cmd.attackId===undefined?a.attack:optionsFor(a).find(x=>x.id===cmd.attackId);check(attack,"unknown attack");const d=distance3(s,a.pos,t.pos);check(onMap(s,t)&&t.id!==a.id&&!t.death.dead&&d<=(attack.longRange??attack.range)&&!coverBetween(s,a.pos,t.pos).total,"target invalid/out of range or total cover");check([0,2,5].includes(cmd.cover??0)&&[-1,0,1].includes(cmd.mode??0),"invalid attack modifiers")}
 function deflectors(s,a,t){return s.combat.order.filter(id=>{const p=entity(s,id);return p.pet?.kind==="steel-defender"&&p.id!==t.id&&p.id!==a.id&&capable(p)&&s.combat.reactions[id]&&distance3(s,p.pos,a.pos)<=5&&sight(s,p.pos,a.pos)&&hostile(p,a)})}
 function turnGroup(s){const c=s.combat;if(!c)return null;const id=c.order[c.index],owner=s.actors[id].pet?.owner??id;const ids=c.order.filter(x=>x===owner||s.actors[x].pet?.owner===owner);return ids.length>1?{owner,ids}:null}
 function focusTurn(s,id){const c=s.combat,g=c?.group;check(g&&g.ids.includes(id)&&!g.done.includes(id)&&!c.pending,"actor is not available in shared turn");g.economies[c.order[c.index]]=copy(c.economy);c.index=c.order.indexOf(id);c.economy=copy(g.economies[id]);}
 function beginGroup(s){const c=s.combat,t=turnGroup(s);delete c.group;if(!t||c.order[c.index]!==t.owner)return;const economies={};for(const id of t.ids){const a=entity(s,id);economies[id]={action:true,bonus:true,move:speed(a),slotSpent:false};if(id!==t.owner){a.dodging=false;c.reactions[id]=true;for(const x of Object.values(s.actors))if(x.sapUntil?.actor===id&&c.round>=x.sapUntil.round)delete x.sapUntil;}}c.group={...t,economies,done:[]};}
 function finishGroupActor(s,a,details){const c=s.combat,g=c.group;if(!g)return false;if(a.pet){if(c.economy.action&&capable(a)){a.dodging=true;details.defaultDodge=true}if(c.petCommands)delete c.petCommands[a.id]}g.economies[a.id]=copy(c.economy);g.done.push(a.id);const next=g.ids.find(id=>!g.done.includes(id));if(next){c.index=c.order.indexOf(next);c.economy=copy(g.economies[next]);details.nextActor=next;return true}c.index=Math.max(...g.ids.map(id=>c.order.indexOf(id)));delete c.group;return false}
 function resetTurn(s){const c=s.combat,a=entity(s,c.order[c.index]);if(a.sapUntil&&c.round>=a.sapUntil.round&&a.id===a.sapUntil.actor)delete a.sapUntil;for(const t of Object.values(s.actors))if(t.sapUntil?.actor===a.id&&c.round>=t.sapUntil.round)delete t.sapUntil;c.economy={action:true,bonus:true,move:speed(a),slotSpent:false};c.reactions[a.id]=true;a.dodging=false;
  let result=null;if(a.hp===0&&!a.death.dead&&!a.death.stable){const r=d20().value;result=r;if(r===20)heal(a,1);else if(r<10){a.death.failure=Math.min(3,a.death.failure+(r===1?2:1));if(a.death.failure===3)a.death.dead=true}else{a.death.success++;if(a.death.success===3){a.death.stable=true;a.death.success=0;a.death.failure=0}}}
  for(const p of Object.values(s.actors)){if(p.concentration&&c.round>=p.concentration.expiresRound&&a.id===p.id)p.concentration=null}
  beginGroup(s);return result;
 }
 function active(s,id){check(s.combat&&s.combat.order[s.combat.index]===id,"not actor turn");const a=entity(s,id);check(capable(a),"actor cannot act");return a}
 function spend(c,key){check(c.economy[key],"resource unavailable: "+key);c.economy[key]=false}
 function rayCell(a,b,x,y){
  let lo=0,hi=1;for(const [u,v,min,max] of [[a.x,b.x,x,x+1],[a.y,b.y,y,y+1]]){const d=v-u;if(Math.abs(d)<1e-9){if(u<=min||u>=max)return null;continue}let t1=(min-u)/d,t2=(max-u)/d;if(t1>t2)[t1,t2]=[t2,t1];lo=Math.max(lo,t1);hi=Math.min(hi,t2);if(hi-lo<1e-8)return null}return [lo,hi]
 }
 function rayBlocked(s,a,b,channel,ignoreEndCell=false){
  const m=geometry(s);for(let y=Math.max(0,Math.floor(Math.min(a.y,b.y)));y<=Math.min(m.height-1,Math.floor(Math.max(a.y,b.y)));y++)for(let x=Math.max(0,Math.floor(Math.min(a.x,b.x)));x<=Math.min(m.width-1,Math.floor(Math.max(a.x,b.x)));x++){
   if(ignoreEndCell&&x===Math.floor(b.x)&&y===Math.floor(b.y))continue;const span=rayCell(a,b,x,y);if(!span)continue;const [lo,hi]=span,z=Math.min(a.z+(b.z-a.z)*lo,a.z+(b.z-a.z)*hi),ground=elevation(s,{x,y});if(z<ground-1e-7)return true;
   if(m.walls.some(w=>w.x===x&&w.y===y)&&z<ground+100)return true;
   if((m.obstacles??[]).some(o=>o.x===x&&o.y===y&&o[channel]&&z<ground+o.height-1e-7))return true;
  }return false
 }
 function sight(s,a,b){
  if(!physical(s)){const dx=b.x-a.x,dy=b.y-a.y,steps=Math.max(Math.abs(dx),Math.abs(dy));for(let i=1;i<steps;i++)if(blocked(s,{x:Math.round(a.x+dx*i/steps),y:Math.round(a.y+dy*i/steps)}))return false;return true}
  return !rayBlocked(s,{x:a.x+.5,y:a.y+.5,z:elevation(s,a)+5},{x:b.x+.5,y:b.y+.5,z:elevation(s,b)+5},"blocksSight")
 }
 function coverBetween(s,a,b){
  if(!physical(s))return sight(s,a,b)?{cover:0,visible:true,total:false}:{cover:0,visible:false,total:true};
  const from={x:a.x+.5,y:a.y+.5,z:elevation(s,a)+5};let blocked=0,total=0,seen=0;
  for(const x of [.2,.5,.8])for(const y of [.2,.5,.8])for(const h of [1,3,5,6]){const target={x:b.x+x,y:b.y+y,z:elevation(s,b)+h};total++;if(rayBlocked(s,from,target,"blocksEffect"))blocked++;if(!rayBlocked(s,from,target,"blocksSight"))seen++}
  const ratio=blocked/total;return {cover:ratio>=.75?5:ratio>=.5?2:0,total:blocked===total,visible:seen>0,blockedRays:blocked,totalRays:total}
 }
 function highGround(s,a,b,ranged){if(!ranged||settings(s).heightRule!=="bg3")return 0;const delta=elevation(s,a)-elevation(s,b);return delta>=10?2:delta<=-10?-2:0}
 function currentVision(s){
  const m=currentMap(s);if(!m?.visionRadius)return null;const cells=[];const viewers=Object.values(s.actors).filter(a=>onMap(s,a)&&a.control!=="enemy"&&a.hp>0&&!has(a,"blinded","unconscious"));
  for(const a of viewers){const radius=Math.ceil(m.visionRadius/5);for(let y=Math.max(0,a.pos.y-radius);y<=Math.min(m.height-1,a.pos.y+radius);y++)for(let x=Math.max(0,a.pos.x-radius);x<=Math.min(m.width-1,a.pos.x+radius);x++){const p={x,y};if(distance3(s,a.pos,p)>m.visionRadius)continue;const q={x:x+.5,y:y+.5,z:elevation(s,p)+5},from={x:a.pos.x+.5,y:a.pos.y+.5,z:elevation(s,a.pos)+5};if(!rayBlocked(s,from,q,"blocksSight",blocked(s,p)))cells.push(p)}}
  return [...new Map(cells.map(p=>[cellKey(p),p])).values()]
 }
 function updateVision(s){const m=currentMap(s),v=currentVision(s);if(v){const seen=new Set(m.discovered.map(cellKey));for(const p of v)if(!seen.has(cellKey(p))){m.discovered.push(p);seen.add(cellKey(p))}}}

 function hostile(a,b){return (a.control==="enemy")!==(b.control==="enemy")}
 function has(a,...conditions){return conditions.some(x=>a.conditions.includes(x))||(conditions.includes("unconscious")&&a.hp===0&&!a.death.dead)}
 function capable(a){return a.hp>0&&!a.death.dead&&!has(a,"incapacitated","stunned","paralyzed","unconscious")}
 function speed(a){return has(a,"restrained","stunned","paralyzed","unconscious")?0:a.speed}
 function modeWith(mode,adv,dis){check([-1,0,1].includes(mode),"invalid roll mode");adv=adv||mode===1;dis=dis||mode===-1;return adv===dis?0:adv?1:-1}
 function dodgeActive(a){return !!a.dodging&&capable(a)&&speed(a)>0}
 function attackMode(s,a,t,mode,ranged=false,extraDis=false){const close=ranged&&Object.values(s.actors).some(p=>onMap(s,p)&&hostile(a,p)&&capable(p)&&distance3(s,a.pos,p.pos)<=5&&sight(s,p.pos,a.pos));return modeWith(mode,has(t,"blinded","restrained","stunned","paralyzed","unconscious")||(has(t,"prone")&&distance3(s,a.pos,t.pos)<=5),extraDis||has(a,"blinded","poisoned","prone","restrained")||(has(t,"prone")&&distance3(s,a.pos,t.pos)>5)||(dodgeActive(t)&&sight(s,t.pos,a.pos))||close)}
 function attackSpec(a){check(a&&words(a.name,100)&&int(a.bonus,-10,25)&&int(a.dice,1,20)&&int(a.sides,2,20)&&int(a.mod,-10,25)&&int(a.range,5,300)&&words(a.type,40)&&(a.longRange===undefined||a.melee===false&&int(a.longRange,a.range,1000)),"invalid attack");return a}
 function optionsFor(a){return a.attackOptions??[a.attack]}
 function meleeOption(a){return optionsFor(a).find(x=>x.melee===true||x.melee!==false&&x.range<=10)}
 function weaponAttack(s,a,t,cmd,deflected=false){
  const attack=cmd.type==="opportunity"?meleeOption(a):cmd.attackId===undefined?a.attack:optionsFor(a).find(x=>x.id===cmd.attackId);check(attack,"unknown or unavailable attack");if(cmd.type==="opportunity"&&cmd.attackId!==undefined)check(cmd.attackId===attack.id,"invalid opportunity attack selection");const dist=distance3(s,a.pos,t.pos);
  const geometryCover=coverBetween(s,a.pos,t.pos);check(onMap(s,t)&&t.id!==a.id&&!t.death.dead&&dist<=(attack.longRange??attack.range)&&!geometryCover.total,"target invalid/out of range or total cover");
  check([0,2,5].includes(cmd.cover??0),"invalid cover");const ranged=attack.melee===false||(attack.range>10&&!attack.melee),cover=Math.max(geometryCover.cover,cmd.cover??0),heightBonus=highGround(s,a.pos,t.pos,ranged);const mode=attackMode(s,a,t,cmd.mode??0,ranged,!!a.sapUntil||!geometryCover.visible||dist>attack.range||deflected);delete a.sapUntil;
  const r=d20(mode),blessBonus=bless(s,a.id),total=r.value+attack.bonus+blessBonus+heightBonus,hit=r.value===20||(r.value!==1&&total>=t.ac+cover);const critical=hit&&(r.value===20||(distance3(s,a.pos,t.pos)<=5&&has(t,"paralyzed","unconscious")));let dealt=0,raw=0,dice=[],concentration=null;
  if(hit){dice=roll(attack.dice*(critical?2:1),attack.sides);raw=Math.max(0,sum(dice)+attack.mod);dealt=mitigate(t,raw,attack.type);concentration=harm(s,t,dealt,critical);if(attack.mastery==="sap"&&t.hp>0&&s.combat)t.sapUntil={actor:a.id,round:s.combat.round+1}} 
  return {...r,attackName:attack.name,attackId:attack.id??null,mode,total,blessBonus,cover,heightBonus,hit,critical,damageDice:dice,rawDamage:raw,damage:dealt,concentration,targetHp:t.hp};
 }
 function stepCost(s,a,p,from=a.pos){check(point(s,p)&&distance(from,p)===5&&!blocked(s,p)&&!occupied(s,p,a.id),"illegal movement");if(p.x!==from.x&&p.y!==from.y)check(!blocked(s,{x:p.x,y:from.y})&&!blocked(s,{x:from.x,y:p.y}),"blocked corner");const dz=Math.abs(elevation(s,p)-elevation(s,from)),connector=geometry(s).connectors?.find(l=>(cellKey(l.from)===cellKey(from)&&cellKey(l.to)===cellKey(p))||(cellKey(l.to)===cellKey(from)&&cellKey(l.from)===cellKey(p)));check(!dz||connector,"height change requires stairs, ladder or slope");return Math.max(5,dz)+(connector?.kind==="ladder"?Math.max(5,dz):0)+(s.map.difficult.some(w=>w.x===p.x&&w.y===p.y)?5:0)+(has(a,"prone")?5:0)}
 function planPath(s,id,destination,options={}){
  validate(s);const a=entity(s,id);check(onMap(s,a)&&capable(a)&&point(s,destination),"invalid path actor/destination");const budget=s.combat?(s.combat.order[s.combat.index]===id&&!s.combat.pending?s.combat.economy.move:0):speed(a);const max=Math.min(budget,options.budget??budget);check(int(max,0,1000),"invalid path budget");
  const known=s.maps&&settings(s).fogOfWar&&options.knownOnly!==false?new Set(currentMap(s).discovered.map(cellKey)):null;
  const start=cellKey(a.pos),queue=[{p:a.pos,cost:0,path:[]}],best=new Map([[start,queue[0]]]);while(queue.length){queue.sort((a,b)=>a.cost-b.cost);const node=queue.shift();if(best.get(cellKey(node.p))!==node)continue;if(cellKey(node.p)===cellKey(destination))return {reachable:true,cost:node.cost,path:copy(node.path),remaining:max-node.cost,revision:s.revision};
   for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){if(!dx&&!dy)continue;const p={x:node.p.x+dx,y:node.p.y+dy};if(known&&!known.has(cellKey(p)))continue;let step;try{step=stepCost(s,a,p,node.p)}catch{continue}const cost=node.cost+step,k=cellKey(p);if(cost>max||best.has(k)&&best.get(k).cost<=cost)continue;const next={p,cost,path:[...node.path,p]};best.set(k,next);queue.push(next)}
  }return {reachable:false,cost:null,path:[],remaining:max,revision:s.revision}
 }

 function eligibleReactor(s,r,a,p){const reach=r.pet?.actionPolicy==="no-attack"?0:meleeOption(r)?.range??0;return reach>0&&hostile(r,a)&&capable(r)&&s.combat.reactions[r.id]&&sight(s,r.pos,a.pos)&&distance3(s,r.pos,a.pos)<=reach&&distance3(s,r.pos,p)>reach}
 function advancePath(s,a,path,skipFirst=false){
  const c=s.combat;let moved=0;
  for(let i=0;i<path.length;i++){const p=path[i],cost=stepCost(s,a,p);check(c.economy.move>=cost,"movement exceeded");
   if(!(skipFirst&&i===0)&&!c.economy.disengaged){const reactors=c.order.filter(id=>eligibleReactor(s,entity(s,id),a,p));if(reactors.length){c.pending={type:"opportunity",mover:a.id,reactors,path:copy(path.slice(i))};return {position:copy(a.pos),moved,pending:copy(c.pending)}}}
   c.economy.move-=cost;a.pos=copy(p);if(s.maps&&a.control!=="enemy"){const m=currentMap(s);if(!m.discovered.some(q=>cellKey(q)===cellKey(p)))m.discovered.push(copy(p))}moved+=cost;
  }return {position:copy(a.pos),moved,pending:null}
 }
 function resolve(input,cmd){
  validate(input);check(cmd.expectedRevision===input.revision,"stale save");check(typeof cmd.id==="string"&&cmd.id.length>0&&!input.events.some(e=>e.id===cmd.id),"duplicate/missing command id");
  const s=copy(input),c=s.combat,details={};const a=cmd.actor?entity(s,cmd.actor):null;
  if(a?.pet&&["move","moveTo","exploreTo","attack","dash","dodge","disengage","stand","endTurn","opportunity","petRepair","check","door","shortRest","longRest"].includes(cmd.type))check(cmd.playerApproved===true,"owned companion needs player choice");if(a?.pet&&["cast","potion","secondWind"].includes(cmd.type))fail("pet action requires its own reviewed rules");
  if(c?.pending)check(cmd.type===(c.pending.type==="deflect"?"deflectAttack":"opportunity"),"resolve pending reaction before continuing");
  switch(cmd.type){
   case "start":{check(!c,"already in combat");check(Array.isArray(cmd.participants)&&new Set(cmd.participants).size===cmd.participants.length&&cmd.participants.length>=2,"invalid participants");const included=[...cmd.participants];for(const id of cmd.participants){const a=entity(s,id);if(a.pet)check(cmd.participants.includes(a.pet.owner),"pet owner must join initiative");else if(a.control==="player")for(const pet of Object.values(s.actors).filter(x=>x.pet?.owner===a.id&&onMap(s,x)&&x.hp>0&&!x.death.dead)){if(pet.pet.kind==="steel-defender")syncSteel(s,pet);if(!included.includes(pet.id))included.push(pet.id)}}for(const id of included)check(onMap(s,s.actors[id])&&s.actors[id].hp>0&&!s.actors[id].death.dead,"unavailable participant");const entries=included.filter(id=>!s.actors[id].pet).map(id=>{const p=entity(s,id);check(onMap(s,p)&&p.hp>0&&!p.death.dead,"unavailable participant");const die=d20();return {id,die:die.value,total:die.value+(p.initiativeModifier??p.ability.dex)}}).sort((x,y)=>y.total-x.total||x.id.localeCompare(y.id));const grouped=entries.flatMap(x=>[x,...included.filter(id=>s.actors[id].pet?.owner===x.id).map(id=>({id,die:null,total:x.total,linkedTo:x.id}))]);s.combat={round:1,index:0,order:grouped.map(x=>x.id),initiative:grouped,reactions:Object.fromEntries(grouped.map(x=>[x.id,true])),...(grouped.some(x=>x.linkedTo)?{petCommands:{}}:{})};resetTurn(s);details.initiative=grouped;break}
   case "registerPet":{const pet=addPet(s,cmd);details.pet=pet.id;break}
   case "syncPet":{check(!c&&a?.pet&&cmd.playerApproved===true&&cmd.dmApproved===true,"pet sync requires review outside combat");syncSteel(s,a);details.maxHp=a.maxHp;details.ac=a.ac;break}
   case "focusCompanion":{check(cmd.playerApproved===true&&a&&playerControlled(a),"shared turn focus requires player choice");focusTurn(s,a.id);details.actor=a.id;break}
   case "commandRend":{check(a?.control==="player"&&smithExtra(a)&&cmd.playerApproved===true,"Battle Smith Extra Attack required");active(s,a.id);const t=entity(s,cmd.target);check(t.pet?.owner===a.id&&t.pet.kind==="steel-defender"&&capable(t)&&c.group?.ids.includes(t.id)&&!c.group.done.includes(t.id)&&!c.petCommands?.[t.id]&&c.group.economies[t.id].action,"Rend unavailable");spendAttack(c,a);c.petCommands[t.id]="rend";details.pet=t.id;break}
   case "commandPet":{check(a?.control==="player"&&cmd.playerApproved===true,"owner command requires player choice");active(s,a.id);const t=entity(s,cmd.target);check(t.pet?.owner===a.id&&t.pet.actionPolicy==="owner-bonus"&&c.order.includes(t.id)&&capable(t)&&!c.group?.done.includes(t.id)&&!c.petCommands?.[t.id],"pet unavailable");spend(c,"bonus");c.petCommands??={};c.petCommands[t.id]=true;details.pet=t.id;break}
   case "petRepair":{check(a?.pet?.kind==="steel-defender"&&a.resources.repair.current>0,"repair unavailable");active(s,a.id);petActionAllowed(s,a,"repair");const t=entity(s,cmd.target??a.id);check(t.pet?.kind==="steel-defender"&&!t.death.dead&&distance3(s,a.pos,t.pos)<=5&&sight(s,a.pos,t.pos),"repair target unsupported");spend(c,"action");a.resources.repair.current--;const dice=roll(2,8),amount=Math.max(0,sum(dice)+entity(s,a.pet.owner).ability.int);heal(t,amount);Object.assign(details,{dice,amount,hp:t.hp,remaining:a.resources.repair.current});break}
   case "petTransfer":{check(!c&&a?.control==="player"&&cmd.playerApproved===true&&cmd.dmApproved===true&&int(cmd.qty,1,1000),"pet equipment transfer requires approval");const pet=entity(s,cmd.target);check(pet.pet?.owner===a.id&&["give","take"].includes(cmd.direction),"invalid pet transfer");const [from,to]=cmd.direction==="give"?[a,pet]:[pet,a],i=from.inventory.find(x=>x.id===cmd.item&&x.qty>=cmd.qty);check(i&&!to.inventory.some(x=>x.id===i.id&&x.qty>0),"item missing or duplicate instance");const moved={...copy(i),qty:cmd.qty,equipped:false,attuned:false};i.qty-=cmd.qty;if(!i.qty)from.inventory=from.inventory.filter(x=>x!==i);to.inventory=to.inventory.filter(x=>x.id!==moved.id||x.qty>0);to.inventory.push(moved);details.item=moved.id;break}
   case "petAttune":{check(!c&&a?.pet&&cmd.playerApproved===true&&cmd.dmApproved===true&&typeof cmd.attuned==="boolean"&&words(cmd.reason),"attunement requires reviewed eligibility and rest");const i=a.inventory.find(x=>x.id===cmd.item&&x.qty===1);check(i,"pet must own unique item");check(!cmd.attuned||i.attuned||a.inventory.filter(x=>x.attuned&&x.qty>0).length<3,"pet attunement limit");i.attuned=cmd.attuned;details.attuned=i.attuned;break}
   case "petUpgrade":{check(!c&&a?.pet&&cmd.playerApproved===true&&cmd.dmApproved===true&&words(cmd.name,100)&&words(cmd.description)&&words(cmd.reason),"upgrade requires review");check(a.pet.upgrades.length<100,"upgrade limit");a.pet.upgrades.push({name:cmd.name,description:cmd.description,reason:cmd.reason,status:"manual"});details.upgrade=cmd.name;break}
   case "editScene":{Object.assign(details,editAssets(s,cmd));break}
   case "door":{check(s.maps&&a&&onMap(s,a)&&capable(a)&&["open","close"].includes(cmd.choice),"invalid door interaction");if(c){active(s,a.id);petActionAllowed(s,a,"interact")}else if(a.control==="player")check(cmd.playerApproved===true,"player approval required");const door=currentMap(s).obstacles?.find(o=>o.id===cmd.obstacle);check(door&&door.kind==="door"&&!door.hidden&&distance3(s,a.pos,door)<=5&&door.open!==(cmd.choice==="open"),"door unavailable");check(!door.locked,"door is locked");if(cmd.choice==="close")check(!occupied(s,door,null),"doorway occupied");if(c){check(!c.economy.interaction,"free object interaction already used");c.economy.interaction=true}door.open=cmd.choice==="open";door.blocksMove=door.blocksSight=door.blocksEffect=!door.open;if(door.assetId){const a=currentMap(s).assets.find(a=>a.id===door.assetId);check(a,"asset door missing");a.open=door.open;}details.open=door.open;break}
   case "forcedDrop":{check(s.maps&&a&&onMap(s,a)&&!a.death.dead&&cmd.dmApproved===true&&words(cmd.reason)&&point(s,cmd.destination)&&distance(a.pos,cmd.destination)===5&&!blocked(s,cmd.destination)&&!occupied(s,cmd.destination,a.id),"invalid forced drop");const feet=elevation(s,a.pos)-elevation(s,cmd.destination);check(feet>0,"destination must be below actor");const n=Math.min(20,Math.floor(feet/10)),dice=n?roll(n,6):[],raw=sum(dice),dealt=mitigate(a,raw,"bludgeoning");a.pos=copy(cmd.destination);const concentration=harm(s,a,dealt);if(dealt>0&&!a.conditionImmunities?.includes("prone")&&!a.death.dead)a.conditions=[...new Set([...a.conditions,"prone"])];Object.assign(details,{feet,dice,rawDamage:raw,damage:dealt,concentration,hp:a.hp,position:copy(a.pos)});break}
   case "moveTo":{active(s,a.id);const plan=planPath(s,a.id,cmd.destination);check(plan.reachable&&plan.path.length,"destination unreachable");Object.assign(details,advancePath(s,a,plan.path));break}
   case "exploreTo":{check(!c&&a&&playerControlled(a)&&cmd.playerApproved===true,"exploration requires player approval outside combat");const plan=planPath(s,a.id,cmd.destination);check(plan.reachable&&plan.path.length,"destination unreachable");a.pos=copy(plan.path.at(-1));details.path=plan.path;details.cost=plan.cost;details.position=copy(a.pos);break}
   case "move":{active(s,a.id);check(speed(a)>0,"speed is zero");check(Array.isArray(cmd.path)&&cmd.path.length>0,"path required");let total=0,from=a.pos;for(const p of cmd.path){total+=stepCost(s,a,p,from);from=p}check(c.economy.move>=total,"movement exceeded");Object.assign(details,advancePath(s,a,cmd.path));break}
   case "opportunity":{
    check(c?.pending?.type==="opportunity"&&a?.id===c.pending.reactors[0],"wrong reaction actor");check(["attack","decline"].includes(cmd.choice),"reaction choice required");
    const pending=c.pending,mover=entity(s,pending.mover);check(eligibleReactor(s,a,mover,pending.path[0]),"reaction no longer legal");
    if(cmd.choice==="attack"){check(a.pet?.actionPolicy!=="no-attack","pet cannot attack");c.reactions[a.id]=false;details.attack=weaponAttack(s,a,mover,cmd)}
    pending.reactors.shift();details.reactor=a.id;details.choice=cmd.choice;
    if(!capable(mover)){c.pending=null;details.movementCancelled=true}
    else if(pending.reactors.length){details.pending=copy(pending)}
    else{const path=pending.path;c.pending=null;Object.assign(details,advancePath(s,mover,path,true))}
    break
   }
   case "attack":{active(s,a.id);petActionAllowed(s,a,"attack");const t=entity(s,cmd.target);attackReady(s,a,t,cmd);spendAttack(c,a);const reactors=c.order.includes(t.id)?deflectors(s,a,t):[];if(reactors.length){c.pending={type:"deflect",attacker:a.id,target:t.id,reactors,attack:{...(cmd.attackId!==undefined?{attackId:cmd.attackId}:{}),cover:cmd.cover??0,mode:cmd.mode??0}};details.pending=copy(c.pending)}else Object.assign(details,weaponAttack(s,a,t,cmd));break}
   case "deflectAttack":{check(c?.pending?.type==="deflect"&&a?.id===c.pending.reactors[0]&&cmd.playerApproved===true&&["deflect","decline"].includes(cmd.choice),"wrong Deflect Attack decision");const q=c.pending,attacker=entity(s,q.attacker),target=entity(s,q.target);check(deflectors(s,attacker,target).includes(a.id),"Deflect Attack no longer legal");if(cmd.choice==="deflect"){c.reactions[a.id]=false;c.pending=null;details.deflected=true;Object.assign(details,weaponAttack(s,attacker,target,q.attack,true))}else{q.reactors.shift();if(q.reactors.length)details.pending=copy(q);else{c.pending=null;Object.assign(details,weaponAttack(s,attacker,target,q.attack))}}break}
   case "disengage":{active(s,a.id);petActionAllowed(s,a,"disengage");spend(c,"action");c.economy.disengaged=true;break}
   case "dodge":{active(s,a.id);spend(c,"action");a.dodging=true;break}
   case "stand":{active(s,a.id);check(has(a,"prone")&&speed(a)>0,"cannot stand");const cost=Math.floor(speed(a)/2);check(c.economy.move>=cost,"insufficient movement");c.economy.move-=cost;a.conditions=a.conditions.filter(x=>x!=="prone");details.cost=cost;break}
   case "condition":{check(a&&typeof cmd.reason==="string"&&cmd.reason.trim()&&cmd.dmApproved===true&&["prone","poisoned","blinded","restrained","incapacitated","stunned","paralyzed","unconscious","deafened"].includes(cmd.condition)&&["apply","remove"].includes(cmd.change),"invalid condition adjudication");
    if(cmd.change==="apply"){if(a.conditionImmunities?.includes(cmd.condition)){details.immune=true;break}a.conditions=[...new Set([...a.conditions,cmd.condition])];if(has(a,"unconscious"))a.conditions=[...new Set([...a.conditions,"prone"])];if(!capable(a))a.concentration=null;if(c&&speed(a)===0){if(c.order[c.index]===a.id)c.economy.move=0;else if(c.group?.economies[a.id])c.group.economies[a.id].move=0}}
    else a.conditions=a.conditions.filter(x=>x!==cmd.condition);details.conditions=a.conditions;break}
   case "secondWind":{active(s,a.id);check(a.class==="fighter"&&a.resources?.secondWind?.current>0,"Second Wind unavailable");spend(c,"bonus");a.resources.secondWind.current--;const dice=roll(1,10),n=dice[0]+a.level;heal(a,n);Object.assign(details,{dice,healing:n,hp:a.hp,remaining:a.resources.secondWind.current});break}
   case "grantItem":{check(!c&&a&&cmd.dmApproved===true&&typeof cmd.item==="string"&&/^[a-z0-9-]+$/.test(cmd.item)&&int(cmd.qty,1,1000)&&typeof cmd.reason==="string"&&cmd.reason.trim(),"invalid loot grant");const item=a.inventory.find(i=>i.id===cmd.item);if(item)item.qty+=cmd.qty;else a.inventory.push({id:cmd.item,qty:cmd.qty});details.quantity=a.inventory.find(i=>i.id===cmd.item).qty;break}
   case "transferItem":{check(!c&&a&&cmd.playerApproved===true&&int(cmd.qty,1,1000),"invalid transfer");const t=entity(s,cmd.target);check(t.id!==a.id&&a.control!=="enemy"&&t.control!=="enemy"&&!a.pet&&!t.pet,"use petTransfer for owned companions");const item=a.inventory.find(i=>i.id===cmd.item);check(item&&item.qty>=cmd.qty,"insufficient quantity");item.qty-=cmd.qty;const target=t.inventory.find(i=>i.id===cmd.item);if(target)target.qty+=cmd.qty;else t.inventory.push({id:cmd.item,qty:cmd.qty});break}

   case "savingThrow":{check(a&&a.hp>0&&Object.hasOwn(a.ability,cmd.ability)&&int(cmd.dc,1,40)&&typeof cmd.reason==="string"&&cmd.reason.trim(),"invalid saving throw");if(["str","dex"].includes(cmd.ability)&&has(a,"stunned","paralyzed","unconscious")){details.success=false;details.automaticFailure=true;break}check(!cmd.origin||point(s,cmd.origin),"invalid save origin");const cover=cmd.ability==="dex"&&cmd.origin?coverBetween(s,cmd.origin,a.pos).cover:0;const mode=modeWith(cmd.mode??0,cmd.ability==="dex"&&dodgeActive(a),cmd.ability==="dex"&&has(a,"restrained")),r=d20(mode),extra=bless(s,a.id),proficiency=a.saveProficiencies?.includes(cmd.ability)?a.proficiency:0,total=r.value+(a.saveModifiers?.[cmd.ability]??a.ability[cmd.ability]+(a.pet?.kind==="steel-defender"?a.proficiency:proficiency))+extra+cover;Object.assign(details,{...r,mode,extra,proficiency,cover,total,success:total>=cmd.dc});break}
   case "cast":{
    active(s,a.id);check(a.spells.includes(cmd.spell),"spell not prepared");check(["cure-wounds","healing-word","magic-missile","fire-bolt","bless"].includes(cmd.spell),"spell unsupported");
    const spell=cmd.spell,level=cmd.level??(spell==="fire-bolt"?0:1),cantrip=spell==="fire-bolt",mod=a.ability[a.spellAbility??"int"];check(Number.isInteger(mod),"invalid spell ability");
    check(cantrip?level===0:int(level,1,9)&&a.slots[level]>0&&!c.economy.slotSpent,"slot unavailable");
    const ids=cmd.targets??[cmd.target];check(Array.isArray(ids)&&ids.length>0,"targets required");const ts=ids.map(id=>entity(s,id));const reach=spell==="cure-wounds"?5:spell==="healing-word"?60:spell==="bless"?30:120;
    for(const t of ts){const cov=coverBetween(s,a.pos,t.pos);check(onMap(s,t)&&!t.death.dead&&distance3(s,a.pos,t.pos)<=reach&&!cov.total&&(spell==="fire-bolt"||cov.visible),"target invalid/out of range or total cover")}
    spend(c,spell==="healing-word"?"bonus":"action");if(!cantrip){a.slots[level]--;c.economy.slotSpent=true}details.spell=spell;details.level=level;
    if(spell==="cure-wounds"||spell==="healing-word"){check(ts.length===1,"one target");const dice=roll(2*level,spell==="cure-wounds"?8:4),t=ts[0];heal(t,Math.max(0,sum(dice)+mod));Object.assign(details,{dice,target:t.id,hp:t.hp})}
    if(spell==="fire-bolt"){check(ts.length===1&&!ts[0].death.dead,"one living target");const t=ts[0],cov=coverBetween(s,a.pos,t.pos),cover=Math.max(cov.cover,cmd.cover??0),heightBonus=highGround(s,a.pos,t.pos,true),r=d20(attackMode(s,a,t,cmd.mode??0,true,!cov.visible)),extra=bless(s,a.id),total=r.value+a.proficiency+mod+extra+heightBonus,hit=r.value===20||(r.value!==1&&total>=t.ac+cover);check([0,2,5].includes(cmd.cover??0),"invalid cover");const critical=hit&&(r.value===20||(distance(a.pos,t.pos)<=5&&has(t,"paralyzed","unconscious")));const dice=hit?roll((1+[5,11,17].filter(x=>a.level>=x).length)*(critical?2:1),10):[];const raw=sum(dice),n=mitigate(t,raw,"fire");Object.assign(details,{...r,extra,total,cover,heightBonus,hit,critical,dice,rawDamage:raw,damage:n,concentration:hit?harm(s,t,n,critical):null,targetHp:t.hp})}
    if(spell==="magic-missile"){check(ids.length===level+2,"assign every dart");const die=roll(1,4)[0],group={};for(const t of ts)group[t.id]=(group[t.id]??0)+die+1;details.die=die;details.hits=Object.entries(group).map(([id,n])=>{const t=entity(s,id),dealt=mitigate(t,n,"force");return {id,rawDamage:n,damage:dealt,concentration:harm(s,t,dealt),hp:t.hp}})}
    if(spell==="bless"){check(new Set(ids).size===ids.length&&ids.length<=level+2,"invalid bless targets");a.concentration={spell,targets:ids,expiresRound:c.round+10};details.targets=ids}
    break
   }
   case "dash":active(s,a.id);petActionAllowed(s,a,"dash");spend(c,"action");c.economy.move+=speed(a);break;
   case "endTurn":{check(c&&c.order[c.index]===a.id,"not current turn");const grouped=!!c.group;if(finishGroupActor(s,a,details))break;if(a.pet&&!grouped){if(c.economy.action&&capable(a)){a.dodging=true;details.defaultDodge=true}if(c.petCommands)delete c.petCommands[a.id]}c.index++;if(c.index===c.order.length){c.index=0;c.round++}details.nextActor=c.order[c.index];details.deathSave=resetTurn(s);break}
   case "endCombat":{check(c,"no combat");check(!Object.values(s.actors).some(p=>p.control==="enemy"&&p.hp>0&&c.order.includes(p.id))||cmd.dmReason,"active enemies require DM reason");s.combat=null;details.reason=cmd.dmReason||"enemies defeated";break}
   case "check":{check(a&&a.hp>0&&Object.hasOwn(a.ability,cmd.ability)&&int(cmd.dc,1,40)&&[0,1,2].includes(cmd.proficiency??0),"invalid check");const r=d20(modeWith(cmd.mode??0,false,has(a,"poisoned"))),total=r.value+a.ability[cmd.ability]+a.proficiency*(a.pet?.kind==="steel-defender"?1:cmd.proficiency??0);Object.assign(details,{...r,total,success:total>=cmd.dc});if(details.success&&!a.pet&&s.config&&settings(s).progression==="xp"&&settings(s).skillCheckXP>0&&cmd.challengeId&&cmd.meaningful===true){const pr=progress(s);if(!pr.awards.some(x=>x.id===cmd.challengeId)){details.xpRecipients=awardXP(s,a.id,settings(s).skillCheckXP,cmd.challengeId,"Meaningful skill check: "+cmd.ability);details.xpAward=settings(s).skillCheckXP}}break}
   case "potion":{check(a&&a.hp>0,"invalid actor");if(c){active(s,a.id);spend(c,"bonus")}const p=a.inventory.find(i=>i.id==="healing-potion"&&i.qty>0);check(p,"no potion");p.qty--;const dice=roll(2,4);heal(a,sum(dice)+2);Object.assign(details,{dice,hp:a.hp});break}
   case "shortRest":{check(!c&&a.hp>0&&int(cmd.dice,0,a.hitDice),"invalid short rest");const dice=cmd.dice?roll(cmd.dice,a.hitDie):[];a.hitDice-=cmd.dice;heal(a,sum(dice.map(d=>Math.max(0,d+a.ability.con))));if(a.resources?.secondWind)a.resources.secondWind.current=Math.min(a.resources.secondWind.max,a.resources.secondWind.current+1);details.dice=dice;break}
   case "longRest":{check(!c&&a.hp>0&&cmd.dmApproved===true,"long rest requires DM eligibility");heal(a,a.maxHp);a.hitDice=a.level;a.slots=copy(a.maxSlots);a.concentration=null;if(a.resources?.secondWind)a.resources.secondWind.current=a.resources.secondWind.max;if(a.pet?.kind==="steel-defender")a.resources.repair.current=3;if(a.species==="human")a.heroicInspiration=true;break}
   case "travel":{check(!s.maps,"mapped campaigns use enterMap");check(!c&&typeof cmd.location==="string"&&int(cmd.minutes,1,10080),"invalid travel");s.location=cmd.location;const minutes=s.clock.minute+cmd.minutes;s.clock.day+=Math.floor(minutes/1440);s.clock.minute=minutes%1440;s.world.locations[cmd.location]={...(s.world.locations[cmd.location]||{}),visited:true};break}
   case "homebrewPack":{check(!c&&cmd.playerApproved===true&&typeof cmd.enabled==="boolean","content pack changes need approval outside combat");check(!s.characterDraft,"finish or replace existing draft before changing content packs");s.rules=applyHomebrewPack(s.rules??policy.defaultProfile(),cmd.pack,cmd.enabled);details.pack=cmd.pack;details.enabled=cmd.enabled;break}
   case "rulesProfile":{
    check(!c,"source policy cannot change during combat");check(cmd.playerApproved===true,"source policy needs player approval");const p=copy(cmd.profile);policy.validateProfile(p);s.rules=p;details.enabled=p.enabled;break
   }
   case "importCharacter":{check(!c&&cmd.playerApproved===true&&cmd.manualApproved===true,"import requires explicit review and manual-mechanics approval");const v=importSpec(cmd.record),comparison=importComparison(s,cmd.record);check(comparison.canInitialize,"existing campaign character cannot be overwritten");check(!v.blockers.length,v.blockers.join("; "));const r=v.record,pc=Object.values(s.actors).find(x=>x.control==="player");check(!r.classes.some(x=>x.name==="artificer")||(s.rules??policy.defaultProfile()).enabled.includes("efoa"),"Artificer source disabled");check(!r.classes.some(x=>x.name==="artificer"&&x.subclass?.toLowerCase()==="reanimator")||artificerOptions(s.rules??policy.defaultProfile()).includes("reanimator"),"Reanimator source disabled");Object.assign(pc,{name:r.name,class:r.classes[0].name,classes:r.classes,species:r.species,background:r.background,level:v.level,scores:r.scores,ability:v.mods,saveModifiers:r.saves,proficiency:2+Math.floor((v.level-1)/4),xp:r.xp,hp:r.hp,maxHp:r.maxHp,tempHp:r.tempHp,ac:r.ac,speed:r.speed,gold:r.gold,attack:r.attacks[0],attackOptions:r.attacks,hitDie:v.hitDie,hitDice:r.hitDice,initiativeModifier:r.initiative,spells:r.spells.map(x=>x.toLowerCase().replace(/[^a-z0-9]+/g,"-")),slots:r.slots,maxSlots:r.maxSlots,inventory:r.inventory,skills:r.skills,languages:r.languages,spellAbility:r.spellAbility??null,importedFeatures:r.features,importSource:r.source,manualFeatures:v.manual,characterFinalized:true});s.characterDraft=null;details.character=pc.name;details.manualFeatures=v.manual;break}
   case "finalizeStarter":{check(!c&&cmd.playerApproved===true&&s.characterDraft&&cmd.input,"finalization requires player-approved draft");const d=characterDraft(cmd.input);check(JSON.stringify(d)===JSON.stringify(s.characterDraft),"input differs from saved draft");const b=starterBuild(cmd.input,cmd.choices);const pc=Object.values(s.actors).find(x=>x.control==="player");check(!pc.characterFinalized&&pc.xp===0&&pc.level===1,"cannot replace an established character");Object.assign(pc,b,{characterFinalized:true});s.characterDraft=null;details.character=pc.name;details.manualFeatures=b.manualFeatures;break}
   case "draftCharacter":{
    check(!c&&cmd.playerApproved===true,"draft requires explicit player choices outside combat");check(cmd.input?.class!=="artificer"||(s.rules??policy.defaultProfile()).enabled.includes("efoa"),"Artificer source disabled");s.characterDraft=characterDraft(cmd.input,s.rules??policy.defaultProfile());details.draft=s.characterDraft;break
   }
   case "relationship":{
    check(a&&s.actors[cmd.target]&&cmd.target!==a.id&&typeof cmd.reason==="string"&&cmd.reason.trim()&&int(cmd.delta,-5,5),"invalid relationship");
    const old=a.relationships[cmd.target]??{trust:0,history:[]};check(typeof old.trust==="number"&&Array.isArray(old.history),"invalid prior relationship");
    const trust=Math.min(100,Math.max(-100,old.trust+cmd.delta));a.relationships[cmd.target]={trust,history:[...old.history,{revision:s.revision+1,delta:trust-old.trust,reason:cmd.reason}]};details.trust=trust;break
   }
   case "journal":{check(typeof cmd.summary==="string"&&Array.isArray(cmd.present)&&cmd.present.every(id=>s.actors[id]),"invalid scene");s.scene={summary:cmd.summary,present:cmd.present};break}
   case "knowledge":{check(a&&typeof cmd.fact==="string"&&typeof cmd.source==="string","knowledge needs source");a.known.push({fact:cmd.fact,source:cmd.source,revision:s.revision+1});break}
   case "quest":{const q=s.quests[cmd.quest];check(q&&int(cmd.progress,0,q.target)&&["active","completed","failed"].includes(cmd.status),"invalid quest update");q.progress=cmd.progress;q.status=cmd.status;break}
   case "reward":{check(a&&int(cmd.xp??0,0,100000)&&int(cmd.gold??0,0,100000)&&words(cmd.reason),"invalid reward");if(cmd.xp){check(!a.pet,"pets advance through owner or reviewed upgrades");if(s.config){details.recipients=awardXP(s,a.id,cmd.xp,cmd.awardId,cmd.reason)}else a.xp+=cmd.xp;}a.gold+=cmd.gold??0;break}
   case "attachAdventure":{check(!c&&!s.adventure&&cmd.dmApproved===true&&cmd.playerApproved===true,"adventure attachment requires approval and a fresh module");const pack=adventureSpec(copy(cmd.pack));if(pack.kind==="published")check(cmd.authorizedSource===true,"authorized adventure source required");s.adventure={pack,current:pack.entry,visited:[pack.entry],reviews:[],adaptations:[],discoveries:[]};details.title=pack.title;break}
   case "reviewAdventureNode":{check(!c&&s.adventure&&cmd.dmApproved===true&&words(cmd.reason,2000),"DM source review required outside combat");const a=s.adventure,n=a.pack.nodes.find(x=>x.id===a.current);check(cmd.locator===n.locator,"review must reference the current source section");if(a.pack.kind==="published")check(cmd.sourceInspected===true,"source must be inspected, not inferred");a.reviews.push({node:n.id,locator:n.locator,reason:cmd.reason,status:a.pack.kind==="published"?"source-reviewed":"original-authored"});details.ready=true;break}
   case "advanceAdventure":{check(!c&&s.adventure&&cmd.dmApproved===true&&cmd.playerApproved===true&&adventureGate(s).ready,"review current scene before advancing");const a=s.adventure,n=a.pack.nodes.find(x=>x.id===a.current);check(n.links.includes(cmd.node),"unregistered adventure transition");a.current=cmd.node;if(!a.visited.includes(cmd.node))a.visited.push(cmd.node);a.reviews=a.reviews.filter(r=>r.node!==cmd.node);details.sourceReviewRequired=true;break}
   case "adventureDiscovery":{check(s.adventure&&cmd.dmApproved===true&&adventureGate(s).ready&&key(cmd.discoveryId)&&words(cmd.text,2000)&&!s.adventure.discoveries.some(x=>x.id===cmd.discoveryId),"invalid or unreviewed discovery");s.adventure.discoveries.push({id:cmd.discoveryId,node:s.adventure.current,text:cmd.text});details.discovery=cmd.discoveryId;break}
   case "adventureAdaptation":{check(s.adventure&&cmd.dmApproved===true&&adventureGate(s).ready&&["rules","difficulty","table-preference","player-consequence"].includes(cmd.kind)&&words(cmd.change,2000)&&words(cmd.reason,2000),"invalid adaptation");if(["difficulty","table-preference"].includes(cmd.kind))check(cmd.playerApproved===true,"table adaptation requires player approval");const a=s.adventure,n=a.pack.nodes.find(x=>x.id===a.current);a.adaptations.push({node:n.id,locator:n.locator,kind:cmd.kind,change:cmd.change,reason:cmd.reason});details.logged=true;break}
   case "configure":{check(!c&&cmd.playerApproved===true,"configuration changes require approval outside combat");const cfg=validateConfig(copy(cmd.config));s.config=cfg;details.config=copy(cfg);break}
   case "milestone":{check(!c&&settings(s).progression==="milestone"&&key(cmd.milestoneId)&&words(cmd.reason)&&cmd.dmApproved===true,"invalid milestone");const pr=progress(s);check(!pr.milestones.some(m=>m.id===cmd.milestoneId),"duplicate milestone");const eligible=participants(s),ids=cmd.recipients??eligible.map(a=>a.id);check(Array.isArray(ids)&&ids.length&&new Set(ids).size===ids.length&&ids.every(id=>eligible.some(a=>a.id===id)),"invalid milestone recipients");for(const id of ids){const p=entity(s,id);pr.pendingLevels[id]=Math.min(20,Math.max(p.level,pr.pendingLevels[id]??0)+1)}pr.milestones.push({id:cmd.milestoneId,reason:cmd.reason,recipients:ids,revision:s.revision+1});details.pendingLevels=copy(pr.pendingLevels);break}
   case "spawnEncounter":{check(!c&&s.maps&&cmd.dmApproved===true&&Array.isArray(cmd.enemies)&&cmd.enemies.length>=1&&cmd.enemies.length<=20,"invalid encounter spawn");const ids=[];for(const enemy of cmd.enemies){check(key(enemy.id)&&!Object.hasOwn(s.actors,enemy.id)&&words(enemy.name,100)&&point(s,enemy.pos)&&!blocked(s,enemy.pos)&&!occupied(s,enemy.pos,enemy.id)&&int(enemy.hp,1,10000)&&int(enemy.ac,1,40)&&int(enemy.speed,0,120)&&int(enemy.level??1,1,20)&&enemy.ability&&["str","dex","con","int","wis","cha"].every(k=>int(enemy.ability[k],-10,20))&&enemy.attack&&words(enemy.attack.name,100)&&int(enemy.attack.bonus,-10,25)&&int(enemy.attack.dice,1,20)&&int(enemy.attack.sides,2,20)&&int(enemy.attack.mod,-10,25)&&int(enemy.attack.range,5,300)&&words(enemy.attack.type,40),"invalid enemy stat block");s.actors[enemy.id]=actor(enemy.id,enemy.name,"enemy",enemy.pos.x,enemy.pos.y,{mapId:s.activeMap,hp:enemy.hp,maxHp:enemy.hp,ac:enemy.ac,speed:enemy.speed,level:enemy.level??1,ability:copy(enemy.ability),attack:copy(enemy.attack),...(enemy.resistances?{resistances:copy(enemy.resistances)}:{}),...(enemy.immunities?{immunities:copy(enemy.immunities)}:{}),...(enemy.vulnerabilities?{vulnerabilities:copy(enemy.vulnerabilities)}:{}),...(enemy.conditionImmunities?{conditionImmunities:copy(enemy.conditionImmunities)}:{}),...(enemy.attackOptions?{attackOptions:copy(enemy.attackOptions)}:{}),...(enemy.saveModifiers?{saveModifiers:copy(enemy.saveModifiers)}:{}),...(enemy.initiativeModifier!==undefined?{initiativeModifier:enemy.initiativeModifier}:{}),...(enemy.catalogueRef?{catalogueRef:copy(enemy.catalogueRef)}:{})});ids.push(enemy.id)}details.spawned=ids;break}
   case "registerMap":{check(!c&&s.maps&&cmd.dmApproved===true,"map registration requires a mapped campaign");const m=mapSpec(cmd.map.assets?compileAssets(cmd.map):copy(cmd.map));check(!Object.hasOwn(s.maps,m.id)&&m.links.every(l=>l.to===m.id||Object.hasOwn(s.maps,l.to)),"duplicate map or unknown link");s.maps[m.id]=m;break}
   case "linkMaps":{check(!c&&s.maps&&cmd.dmApproved===true&&Object.hasOwn(s.maps,cmd.from)&&Object.hasOwn(s.maps,cmd.to)&&cmd.from!==cmd.to&&words(cmd.label,100)&&typeof cmd.hidden==="boolean","invalid map link");const a=s.maps[cmd.from];check(!a.links.some(l=>l.to===cmd.to),"duplicate link");a.links.push({to:cmd.to,label:cmd.label,hidden:cmd.hidden});break}
   case "enterMap":{check(!c&&s.maps&&Object.hasOwn(s.maps,cmd.mapId)&&cmd.playerApproved===true&&int(cmd.minutes,0,10080),"invalid map entry");const m=s.maps[cmd.mapId],old=currentMap(s);check(m.scaleFeet===5&&(m.id===old.id||old.links.some(l=>l.to===m.id&&!l.hidden)),"map must be connected and local");const pc=Object.values(s.actors).find(a=>a.control==="player");check(cmd.positions&&Object.hasOwn(cmd.positions,pc.id)&&Object.keys(cmd.positions).every(id=>Object.hasOwn(s.actors,id)&&onMap(s,s.actors[id])&&s.actors[id].control!=="enemy"),"invalid travelling party");s.activeMap=m.id;s.map={width:m.width,height:m.height,walls:copy(m.walls),difficult:copy(m.difficult)};for(const [id,pos] of Object.entries(cmd.positions)){const a=entity(s,id);a.mapId=m.id;a.pos=copy(pos);if(!m.discovered.some(p=>cellKey(p)===cellKey(pos)))m.discovered.push(copy(pos))}s.location=m.name;const minutes=s.clock.minute+cmd.minutes;s.clock.day+=Math.floor(minutes/1440);s.clock.minute=minutes%1440;s.scene={present:Object.keys(cmd.positions),summary:"Arrived at "+m.name};s.world.locations[m.name]={visited:true};break}
   case "revealMap":{check(s.maps&&cmd.dmApproved===true&&Array.isArray(cmd.cells)&&cmd.cells.length<=14400,"invalid discovery");const m=currentMap(s);for(const pos of cmd.cells){check(int(pos.x,0,m.width-1)&&int(pos.y,0,m.height-1),"invalid discovery cell");if(!m.discovered.some(p=>cellKey(p)===cellKey(pos)))m.discovered.push(copy(pos))}break}
   case "revealFeature":{check(s.maps&&cmd.dmApproved===true,"invalid feature reveal");const f=currentMap(s).features.find(f=>f.id===cmd.feature);check(f&&currentMap(s).discovered.some(p=>cellKey(p)===cellKey(f)),"feature location not discovered");f.hidden=false;break}
   case "npcProfile":{check(cmd.dmApproved===true&&key(cmd.npcId)&&words(cmd.name,100)&&cmd.npcId!=="pc","invalid NPC profile");profileSpec(cmd.profile);s.world.npcs??={};const prev=s.world.npcs[cmd.npcId];check(!prev||words(cmd.reason),"personality change requires reason");const target=s.actors[cmd.npcId];check(!target||target.control!=="player","player personality is theirs");s.world.npcs[cmd.npcId]={name:cmd.name,profile:copy(cmd.profile),history:[...(prev?.history??[]),{revision:s.revision+1,reason:cmd.reason??"introduced",previous:prev?.profile??null}]};if(target)target.profile=copy(cmd.profile);break}
   case "conflict":{check(cmd.dmApproved===true&&key(cmd.conflictId)&&Array.isArray(cmd.parties)&&cmd.parties.length>=2&&new Set(cmd.parties).size===cmd.parties.length&&cmd.parties.every(id=>Object.hasOwn(s.actors,id)||Object.hasOwn(s.world.npcs??{},id))&&words(cmd.cause)&&words(cmd.consequence)&&["latent","active","resolved","escalated"].includes(cmd.status),"invalid conflict");s.world.conflicts??={};const prev=s.world.conflicts[cmd.conflictId];if(prev)check(JSON.stringify(prev.parties)===JSON.stringify(cmd.parties),"conflict identity changed");s.world.conflicts[cmd.conflictId]={parties:copy(cmd.parties),cause:prev?.cause??cmd.cause,status:cmd.status,history:[...(prev?.history??[]),{revision:s.revision+1,consequence:cmd.consequence,status:cmd.status}]};break}
   case "ruling":{check(cmd.dmApproved===true&&words(cmd.intent)&&words(cmd.reason)&&["raw","allow","conditional","deny"].includes(cmd.decision)&&words(cmd.ruleReference,500),"invalid DM ruling");check(cmd.decision!=="conditional"||words(cmd.conditions),"conditional ruling requires conditions");check(settings(s).rulings!=="strict"||["raw","deny"].includes(cmd.decision)||cmd.playerApproved===true,"strict campaign exception needs approval");s.world.rulings??=[];s.world.rulings.push({revision:s.revision+1,intent:cmd.intent,decision:cmd.decision,reason:cmd.reason,ruleReference:cmd.ruleReference,conditions:cmd.conditions??null});details.decision=cmd.decision;break}
   default:fail("unsupported command: "+cmd.type);
  }
  updateVision(s);s.revision++;s.events.push({revision:s.revision,id:cmd.id,command:copy(cmd),details});return {state:validate(s),details};
 }
 function hud(s){validate(s);const map=mapProjection(s);return {revision:s.revision,campaign:s.campaign??null,adventure:adventurePublic(s),config:settings(s),progress:s.progress?{pendingLevels:copy(s.progress.pendingLevels),milestoneCount:s.progress.milestones.length,awardCount:s.progress.awards.length}:null,clock:s.clock,location:s.location,scene:s.scene,combat:s.combat,characterDraft:s.characterDraft??null,party:Object.values(s.actors).filter(a=>a.control!=="enemy").map(({known,relationships,personality,profile,...publicActor})=>publicActor),enemies:Object.values(s.actors).filter(a=>a.control==="enemy"&&s.combat?.order.includes(a.id)&&(!s.maps||map.tokens.some(t=>t.id===a.id))).map(a=>({id:a.id,name:a.name,pos:a.pos,defeated:a.death.dead,wounded:a.hp<a.maxHp,...(settings(s).enemyHP==="exact"?{hp:a.hp,maxHp:a.maxHp,ac:a.ac}:{})})),map,quests:s.quests}}
 function propose(s,id){
  validate(s);const a=entity(s,id),c=s.combat;check(c&&!playerControlled(a),"NPC turns only");
  const command=(type,extra={})=>({type,actor:id,id:"npc-"+s.revision+"-"+id,expectedRevision:s.revision,...extra});
  if(c.pending){check(c.pending.reactors[0]===id,"not current reaction");return command("opportunity",{choice:"attack"})}check(c.order[c.index]===id,"not current turn");
  if(!capable(a))return command("endTurn");if(has(a,"prone")&&speed(a)>0&&c.economy.move>=Math.floor(speed(a)/2))return command("stand");if(a.class==="fighter"&&a.resources?.secondWind?.current>0&&a.hp/a.maxHp<0.5&&c.economy.bonus)return command("secondWind");
  const foes=Object.values(s.actors).filter(t=>t.hp>0&&c.order.includes(t.id)&&(a.control==="enemy"?t.control!=="enemy":t.control==="enemy")).sort((x,y)=>distance(a.pos,x.pos)-distance(a.pos,y.pos)||x.id.localeCompare(y.id));
  const allies=Object.values(s.actors).filter(t=>t.control!=="enemy"&&!t.death.dead&&c.order.includes(t.id)).sort((x,y)=>x.hp/x.maxHp-y.hp/y.maxHp);
  const wounded=allies.find(t=>t.hp/t.maxHp<0.5&&distance(a.pos,t.pos)<=60&&sight(s,a.pos,t.pos));
  if(a.control==="companion"&&wounded&&c.economy.bonus&&!c.economy.slotSpent&&a.slots[1]>0&&a.spells.includes("healing-word"))return command("cast",{spell:"healing-word",target:wounded.id});
  const t=foes[0];if(!t)return command("endTurn");
  if(c.economy.action&&sight(s,a.pos,t.pos)&&!coverBetween(s,a.pos,t.pos).total){
   if(a.spells.includes("magic-missile")&&a.slots[1]>0&&!c.economy.slotSpent&&distance3(s,a.pos,t.pos)<=120)return command("cast",{spell:"magic-missile",targets:[t.id,t.id,t.id]});
   if(a.spells.includes("fire-bolt")&&distance3(s,a.pos,t.pos)<=120)return command("cast",{spell:"fire-bolt",target:t.id});
   const d=distance3(s,a.pos,t.pos),choice=optionsFor(a).filter(x=>d<=(x.longRange??x.range)).sort((x,y)=>(d>x.range)-(d>y.range)||(x.melee===false)-(y.melee===false))[0];if(choice)return command("attack",{target:t.id,...(choice.id?{attackId:choice.id}:{})});
  }
  if(c.economy.action&&c.economy.move>=5&&speed(a)>0){
   const candidates=[];for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){if(!dx&&!dy)continue;const p={x:a.pos.x+dx,y:a.pos.y+dy};if(!point(s,p)||blocked(s,p)||occupied(s,p,a.id))continue;if(dx&&dy&&(blocked(s,{x:p.x,y:a.pos.y})||blocked(s,{x:a.pos.x,y:p.y})))continue;let cost;try{cost=stepCost(s,a,p)}catch{continue}if(cost<=c.economy.move&&distance(p,t.pos)<distance(a.pos,t.pos))candidates.push(p)}
   candidates.sort((x,y)=>distance(x,t.pos)-distance(y,t.pos));if(candidates.length)return command("move",{path:[candidates[0]]});
  }
  return command("endTurn");
 }
 return {demo,validate,resolve,hud,roll,d20,distance,propose,sourceCatalog,rulePolicy,characterDraft,starterBuild,defaultConfig,validateConfig,newCampaign,mapProjection,renderMap,renderIsometric,planPath,coverBetween,distance3,elevation,assetCatalog,assetCells,compileAssets,homebrewPacks,applyHomebrewPack,artificerOptions,importSpec,ddbReview,importComparison,playerControlled,steelStats,adventureCatalog,adventureSpec,adventureGate,adventurePublic};
}
