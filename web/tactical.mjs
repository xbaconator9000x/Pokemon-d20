import {engine} from '../engine.mjs';
const e=engine(), $=id=>document.getElementById(id);
const initial=await fetch('../campaign/tactical-demo.json').then(r=>{if(!r.ok)throw Error('Demo unavailable');return r.json()});
let state=e.validate(structuredClone(initial)), selection=null, drag=null, ghost=null, serial=0, view='iso';
const display=()=>e.hud(state), pc=()=>state.actors.pc, current=()=>state.combat?.pending?.reactors[0]??state.combat?.order[state.combat.index];
function action(type,extra={}){const r=e.resolve(state,{id:'browser-'+state.revision+'-'+(++serial),expectedRevision:state.revision,type,...extra});state=r.state;selection=null;return r.details}
function log(msg){$('status').textContent=msg}
function render(){
 const h=display(),m=h.map,el=$('map');el.innerHTML=view==='iso'?e.renderIsometric(m,{path:selection?.path,destination:selection?.destination}):e.renderMap(m);const svg=el.querySelector('svg');svg.style.width='100%';svg.style.touchAction='none';
 const cell=36,ns='http://www.w3.org/2000/svg',g=document.createElementNS(ns,'g');g.setAttribute('transform','translate(0 42)');g.setAttribute('pointer-events','none');
 function rect(x,y,stroke,fill){const r=document.createElementNS(ns,'rect');for(const [k,v] of Object.entries({x:x*cell+1,y:y*cell+1,width:cell-2,height:cell-2,rx:4,stroke,fill,'stroke-width':2}))r.setAttribute(k,v);g.append(r)}
 if(view==='flat'&&selection?.reachable){for(const p of selection.path)rect(p.x,p.y,'#9ae6b4','#45a67245')}else if(view==='flat'&&selection?.destination)rect(selection.destination.x,selection.destination.y,'#ff8080','#c6383845');svg.append(g);
 $('stats').textContent='Revision '+state.revision+' | Round '+(state.combat?.round??'—')+' | Turn: '+(current()??'none')+' | Movement: '+(state.combat?.economy.move??0)+' ft | Elevation: '+e.elevation(state,pc().pos)+' ft';
 $('confirm').disabled=!selection?.reachable||!selection.path.length||selection.revision!==state.revision||current()!=='pc'||!!state.combat?.pending;
 $('end').disabled=current()!=='pc'||!!state.combat?.pending;
 $('attack').disabled=current()!=='pc'||!!state.combat?.pending||!state.combat?.economy.action;
 $('react').hidden=state.combat?.pending?.reactors[0]!=='pc';$('decline').hidden=$('react').hidden;
 const target=state.actors.guard,visible=h.map.tokens.some(t=>t.id==='guard');if(!visible){$('target').textContent='Guard: not in current vision';$('attack').disabled=true;return}const cv=e.coverBetween(state,pc().pos,target.pos);$('target').textContent='Guard: '+(cv.total?'total cover':cv.cover===5?'three-quarters cover':cv.cover===2?'half cover':'no cover')+' | '+(cv.visible?'visible':'not visible')+' | Range '+e.distance3(state,pc().pos,target.pos)+' ft';
}
function grid(evt){if(view==='iso'){const el=document.elementFromPoint(evt.clientX,evt.clientY)?.closest('[data-x][data-y]');return el&&$('map').contains(el)?{x:Number(el.dataset.x),y:Number(el.dataset.y)}:null}const svg=$('map').querySelector('svg'),p=svg.createSVGPoint();p.x=evt.clientX;p.y=evt.clientY;const q=p.matrixTransform(svg.getScreenCTM().inverse());const x=Math.floor(q.x/36),y=Math.floor((q.y-42)/36);return x>=0&&y>=0&&x<state.map.width&&y<state.map.height?{x,y}:null}
function select(p){if(!p||current()!=='pc'||state.combat?.pending)return;try{selection={...e.planPath(state,'pc',p),destination:p};log(selection.reachable?'Preview: '+selection.cost+' ft; confirm to move.':'Destination unreachable this turn.');render()}catch(err){log(err.message)}}
$('map').addEventListener('pointerdown',evt=>{const p=grid(evt);if(!p)return;drag={pointer:evt.pointerId,start:p,fromPlayer:p.x===pc().pos.x&&p.y===pc().pos.y};$('map').setPointerCapture(evt.pointerId);evt.preventDefault()});
$('map').addEventListener('pointermove',evt=>{if(!drag?.fromPlayer||drag.pointer!==evt.pointerId)return;const p=grid(evt);if(!p)return;if(!ghost){ghost=document.createElementNS('http://www.w3.org/2000/svg','circle');ghost.setAttribute('r','12');ghost.setAttribute('fill','#3879bd');ghost.setAttribute('stroke','#e8f4ff');ghost.setAttribute('stroke-dasharray','3 2');ghost.setAttribute('opacity','.75');ghost.setAttribute('pointer-events','none');$('map').querySelector('svg').append(ghost)}if(view==='iso'){const svg=$('map').querySelector('svg'),q=svg.createSVGPoint();q.x=evt.clientX;q.y=evt.clientY;const local=q.matrixTransform(svg.getScreenCTM().inverse());ghost.setAttribute('cx',local.x);ghost.setAttribute('cy',local.y)}else{ghost.setAttribute('cx',(p.x+.5)*36);ghost.setAttribute('cy',42+(p.y+.5)*36)}});
$('map').addEventListener('pointerup',evt=>{if(!drag||drag.pointer!==evt.pointerId)return;const p=grid(evt);drag=null;ghost?.remove();ghost=null;select(p)});
$('map').addEventListener('pointercancel',()=>{drag=null;ghost?.remove();ghost=null});
function settleNPC(){for(let i=0;i<100&&state.combat;i++){if(state.actors.guard.death.dead){action('endCombat');break}if(current()==='pc')break;const cmd=e.propose(state,current());const {type,id,expectedRevision,...rest}=cmd;action(type,rest)}}
function perform(fn){try{fn();render()}catch(err){log(err.message);render()}}
$('confirm').onclick=()=>perform(()=>{if(!selection?.reachable||selection.revision!==state.revision)return;const d=action('moveTo',{actor:'pc',destination:selection.destination});settleNPC();log(d.pending?'Movement interrupted by a reaction.':'Movement committed.')});
$('end').onclick=()=>perform(()=>{action('endTurn',{actor:'pc'});settleNPC();log('Turn advanced.')});
$('attack').onclick=()=>perform(()=>{const d=action('attack',{actor:'pc',target:'guard'});settleNPC();log(d.hit?'Hit for '+d.damage+' damage.':'Miss.')});
$('react').onclick=()=>perform(()=>{action('opportunity',{actor:'pc',choice:'attack'});settleNPC();log('Reaction resolved.')});
$('decline').onclick=()=>perform(()=>{action('opportunity',{actor:'pc',choice:'decline'});settleNPC();log('Reaction declined.')});
$('view').onchange=()=>{view=$('view').value;render()};
$('reset').onclick=()=>{state=e.validate(structuredClone(initial));selection=null;log('Demo reset.');render()};
$('save').onclick=()=>{localStorage.setItem('dm-gpt-tactical-demo',JSON.stringify(state));log('Demo saved on this device.')};
$('load').onclick=()=>perform(()=>{const raw=localStorage.getItem('dm-gpt-tactical-demo');if(!raw)throw Error('No local save');state=e.validate(JSON.parse(raw));selection=null;log('Local save loaded.')});
render();
