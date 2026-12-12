import {readFileSync,writeFileSync,renameSync,existsSync,openSync,closeSync,unlinkSync} from 'node:fs';
import {engine} from './engine.mjs';
const e=engine(),[op,path,json]=process.argv.slice(2);
if(!path)throw Error('usage: new|hud|apply|validate path [command JSON]');
const read=()=>e.validate(JSON.parse(readFileSync(path,'utf8')));
function write(s){const tmp=path+'.tmp';writeFileSync(tmp,JSON.stringify(s,null,2)+'\n',{mode:0o600});renameSync(tmp,path)}
if(op==='map')console.log(e.renderMap(e.hud(read()).map));
else if(op==='hud')console.log(JSON.stringify(e.hud(read()),null,2));
else if(op==='validate')console.log('valid revision '+read().revision);
else if(op==='new'||op==='apply'){const lock=path+'.lock';const fd=openSync(lock,'wx',0o600);try{if(op==='new'){if(existsSync(path))throw Error('save exists');write(e.demo());console.log('created revision 0')}else{const r=e.resolve(read(),JSON.parse(json));write(r.state);console.log(JSON.stringify({revision:r.state.revision,details:r.details},null,2))}}finally{closeSync(fd);unlinkSync(lock)}}else throw Error('unknown operation');
