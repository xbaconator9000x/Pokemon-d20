export function boardCore(){
 const palette={grass:"#61774c",earth:"#8f795c",stone:"#919084",wood:"#b08b57",sand:"#c6b58d",water:"#4d8299",mud:"#75604d",snow:"#c4d1da",lava:"#ae4b36",road:"#a99a78",carpet:"#784657",rubble:"#7a7668",vegetation:"#42623c"};
 const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255);
 const shade=(hex,k)=>rgb(hex).map(v=>Math.min(1,v*k));
 const key=p=>p.x+","+p.y;
 function project(p,c){
  const a=c.azimuth,b=c.pitch,dx=p[0]-c.cx,dz=p[2]-c.cy,x=dx*Math.cos(a)-dz*Math.sin(a),z=dx*Math.sin(a)+dz*Math.cos(a);
  return [(x+c.panX)*c.zoom/c.aspect,(p[1]*Math.cos(b)-z*Math.sin(b)+c.panY)*c.zoom,(-p[1]*Math.sin(b)-z*Math.cos(b))/100]
 }
 function scene(map,catalog,options={}){
  const faces=[],known=new Set((map.discovered??[]).map(key)),live=map.visible?new Set(map.visible.map(key)):null,heights=new Map((map.elevation??[]).map(p=>[key(p),p.z/5])),terrain=new Map((map.terrain??[]).map(p=>[key(p),p.type])),walls=new Set((map.walls??[]).map(key)),rough=new Set((map.difficult??[]).map(key)),assetIds=new Set((map.assets??[]).map(a=>a.id)),route=new Set((options.path??[]).map(key));
  const at=(x,z)=>heights.get(key({x,y:z}))??0;
  const isKnown=(x,z)=>!map.fog||known.has(key({x,y:z}));
  function face(v,color,hit,light=1){faces.push({v:[v[0],v[1],v[2]],color:shade(color,light),hit},{v:[v[0],v[2],v[3]],color:shade(color,light),hit})}
  function box(x,z,w,d,bottom,top,color,hit){
   const v=[[x,bottom,z],[x+w,bottom,z],[x+w,bottom,z+d],[x,bottom,z+d],[x,top,z],[x+w,top,z],[x+w,top,z+d],[x,top,z+d]];
   for(const [indices,light] of [[[0,1,5,4],.72],[[1,2,6,5],.59],[[2,3,7,6],.82],[[3,0,4,7],.9],[[4,5,6,7],1.08],[[3,2,1,0],.46]])face(indices.map(i=>v[i]),color,hit,light)
  }
  function cylinder(x,z,r,bottom,top,color,hit,segments=10){
   for(let i=0;i<segments;i++){const a=i*Math.PI*2/segments,b=(i+1)*Math.PI*2/segments,A=[x+r*Math.cos(a),bottom,z+r*Math.sin(a)],B=[x+r*Math.cos(b),bottom,z+r*Math.sin(b)],C=[B[0],top,B[2]],D=[A[0],top,A[2]];face([A,B,C,D],color,hit,.72+.22*Math.cos(a));faces.push({v:[[x,top,z],D,C],color:shade(color,1.08),hit})}
  }
  for(let y=0;y<map.height;y++)for(let x=0;x<map.width;x++){
   const k=key({x,y}),knownCell=isKnown(x,y),h=knownCell?at(x,y):0,hit={x,y,kind:"cell"},type=terrain.get(k)??"stone",dim=map.fog&&live&&!live.has(k),color=!knownCell?"#26312a":dim?"#4b5548":palette[type]??palette.stone;
   box(x+.012,y+.012,.976,.976,Math.min(-.18,h-.18),h,color,hit);
   if(knownCell&&route.has(k))box(x+.07,y+.07,.86,.86,h+.006,h+.024,"#67b57b",hit);
   if(knownCell&&options.destination?.x===x&&options.destination?.y===y&&!route.has(k))box(x+.1,y+.1,.8,.8,h+.006,h+.026,"#b9574b",hit);
   if(knownCell&&rough.has(k))for(const [dx,dz] of [[.2,.3],[.53,.63],[.76,.22]])box(x+dx,y+dz,.17,.17,h,h+.13,"#69695b",hit);
   if(knownCell&&walls.has(k))box(x,y,1,1,h,h+2,"#879084",hit);
  }
  for(const a of map.assets??[]){
   if(a.hidden)continue;const def=catalog[a.asset];if(!def)continue;const w=a.rotation%180?a.depth:a.width,d=a.rotation%180?a.width:a.depth,hit={x:a.x,y:a.y,kind:"asset",id:a.id};
   if(!Array.from({length:w*d},(_,i)=>isKnown(a.x+i%w,a.y+Math.floor(i/w))).every(Boolean))continue;
   const x=a.x,z=a.y,h=a.height/5,base=at(x,z),color=def.style==="wood"?"#af8652":def.style==="glass"?"#81bcca":"#92978a";
   if(def.kind==="surface"){for(let yy=z;yy<z+d;yy++)for(let xx=x;xx<x+w;xx++){const pick={x:xx,y:yy,kind:"asset",id:a.id};box(xx+.015,yy+.015,.97,.97,h-.07,h+.002,color,pick);if(route.has(key({x:xx,y:yy})))box(xx+.07,yy+.07,.86,.86,h+.006,h+.025,"#67b57b",pick);}continue}
   if(def.kind==="stairs"){for(let i=0;i<5;i++){const f=i/5,step=(i+1)/5,rot=a.rotation/90;let sx=x,sz=z,sw=1,sd=1;if(rot%2){sz+=rot===1?f:1-step;sd=.2}else{sx+=rot===0?f:1-step;sw=.2}box(sx,sz,sw,sd,Math.max(0,h-1),h-1+step,color,hit)}continue}
   if(def.kind==="decor"){box(x+.02,z+.02,w-.04,d-.04,base+.001,base+.014,color,hit);continue}
   if(def.kind==="door"){const t=Math.min(.15,h/4);box(x,z,.16,1,base,base+h,"#756b57",hit);box(x+.84,z,.16,1,base,base+h,"#756b57",hit);box(x,z,1,1,base+h-t,base+h,"#9e9580",hit);if(a.open)box(x+.14,z+.08,.10,.84,base,base+h-t,"#9a653a",hit);else box(x+.16,z+.39,.68,.22,base,base+h-t,"#95663d",hit);continue}
   if(def.style==="tree"){cylinder(x+.5,z+.5,.14,base,base+h*.65,"#765333",hit);cylinder(x+.5,z+.5,.46,base+h*.45,base+h,"#49683e",hit);continue}
   if(def.style==="barrel"||def.style==="pillar"){cylinder(x+.5,z+.5,.45,base,base+h,color,hit);continue}
   box(x+.025,z+.025,w-.05,d-.05,base,base+h,color,hit);
   if(def.style==="castle"){for(let xx=x;xx<x+w;xx++)for(let yy=z;yy<z+d;yy++){if(xx!==x&&yy!==z&&xx!==x+w-1&&yy!==z+d-1)continue;box(xx+.12,yy+.12,.28,.28,base+h-.08,base+h,"#c1bca6",hit)}}
   if(def.style==="masonry"||def.style==="castle"){for(let i=.3;i<h;i+=.42){box(x+.02,z+.015,w-.04,.012,base+i,base+i+.024,"#565f55",hit);box(x+.015,z+.02,.012,d-.04,base+i,base+i+.024,"#565f55",hit)}}
  }
  for(const o of map.obstacles??[]){if(o.hidden||!isKnown(o.x,o.y)||assetIds.has(o.assetId)||o.open)continue;box(o.x+.025,o.y+.025,.95,.95,at(o.x,o.y),at(o.x,o.y)+o.height/5,o.blocksSight?"#858c7f":"#80b7c6",{x:o.x,y:o.y,kind:"cell"})}
  for(const f of map.features??[]){if(f.hidden||!isKnown(f.x,f.y))continue;const h=at(f.x,f.y),hit={x:f.x,y:f.y,kind:"cell"};if(f.kind==="tree"){cylinder(f.x+.5,f.y+.5,.1,h,h+.9,"#775334",hit);cylinder(f.x+.5,f.y+.5,.42,h+.7,h+1.6,"#456c43",hit)}}
  for(const t of map.tokens??[]){const {x,y}=t.pos;if(t.control==="enemy"&&(!isKnown(x,y)||map.fog&&live&&!live.has(key(t.pos))))continue;const h=at(x,y),hit={x,y,kind:"token",id:t.id},col=t.control==="player"?"#418bd8":t.control==="enemy"?"#c15b4c":"#63a36d";cylinder(x+.5,y+.5,.36,h+.02,h+.13,"#d4ccaf",hit);cylinder(x+.5,y+.5,.26,h+.13,h+.85,col,hit);cylinder(x+.5,y+.5,.19,h+.85,h+1.13,col,hit)}
  return faces
 }
 function pick(faces,camera,nx,ny){
  let best=null;for(const f of faces){const [a,b,c]=f.v.map(p=>project(p,camera)),d=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);if(Math.abs(d)<1e-10)continue;const u=((b[1]-c[1])*(nx-c[0])+(c[0]-b[0])*(ny-c[1]))/d,v=((c[1]-a[1])*(nx-c[0])+(a[0]-c[0])*(ny-c[1]))/d,w=1-u-v;if(Math.min(u,v,w)<-1e-7)continue;const z=u*a[2]+v*b[2]+w*c[2];if(z< -1||z>1)continue;if(!best||z<best.depth)best={...f.hit,depth:z}}
  return best
 }
 return {project,scene,pick}
}
