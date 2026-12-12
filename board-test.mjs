import {boardCore} from './web/board-core.mjs';
import {engine} from './engine.mjs';
import {readFileSync} from 'node:fs';
function boardTests(core,e,state){
 let n=0;const ok=(x,m)=>{if(!x)throw Error(m);n++};const map=e.hud(state).map,catalog=e.assetCatalog(),faces=core.scene(map,catalog);ok(faces.length>1000,"mesh built");ok(faces.every(f=>f.v.every(p=>p.every(Number.isFinite))),"finite geometry");const c={azimuth:.4,pitch:.65,cx:7,cy:5.5,zoom:.11,aspect:1.5,panX:0,panY:0};const p=core.project([3,0,4],c),q=core.project([3,2,4],c);ok(q[1]>p[1],"height projects upward");ok(core.project([3,0,4],{...c,azimuth:1.3})[0]!==p[0],"orbit");const square=[{v:[[0,0,0],[1,0,0],[1,0,1]],hit:{kind:"cell",x:0,y:0}},{v:[[0,0,0],[1,0,1],[0,0,1]],hit:{kind:"cell",x:0,y:0}}],pt=core.project([.5,0,.5],c);ok(core.pick(square,c,pt[0],pt[1]).x===0,"picking");const before=JSON.stringify(state);core.scene(map,catalog,{path:[{x:6,y:8}]});ok(JSON.stringify(state)===before,"render cannot mutate state");const hidden={...map,fog:true,discovered:[{x:6,y:9}],visible:[{x:6,y:9}]};ok(!core.scene(hidden,catalog).some(f=>f.hit.id==="guard"||f.hit.id==="tower-west"),"hidden geometry and guard excluded");ok(faces.some(f=>f.hit.id==="platform"&&f.v.some(p=>p[1]>=2)),"raised platform actual geometry");return n
}
const e=engine(()=>.5),state=e.validate(JSON.parse(readFileSync(new URL('./campaign/modular-demo.json',import.meta.url),'utf8')));
console.log(JSON.stringify({boardAssertions:boardTests(boardCore(),e,state)}));
