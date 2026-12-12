import {boardCore} from './board-core.mjs';
export function createBoard(canvas){
 const gl=canvas.getContext('webgl',{antialias:true,alpha:false});if(!gl)throw Error('WebGL unavailable; use the existing isometric demo.');
 const vertex='attribute vec3 p;attribute vec3 c;varying vec3 color;void main(){gl_Position=vec4(p,1.0);color=c;}';
 const fragment='precision mediump float;varying vec3 color;void main(){gl_FragColor=vec4(color,1.0);}';
 function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
 const prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 for(const [name,offset] of [['p',0],['c',12]]){const i=gl.getAttribLocation(prog,name);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,offset)}
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(.10,.14,.12,1);
 const core=boardCore();let faces=[],camera={azimuth:-.72,pitch:.65,cx:7,cy:5.5,zoom:.14,aspect:1,panX:0,panY:0};
 function draw(){const r=canvas.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);const w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}camera.aspect=w/h;gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const data=[];for(const f of faces)for(const p of f.v)data.push(...core.project(p,camera),...f.color);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,data.length/6)}
 const observer=new ResizeObserver(draw);observer.observe(canvas);
 return {camera,setScene(map,catalog,options){faces=core.scene(map,catalog,options);draw()},draw,pick(clientX,clientY){const r=canvas.getBoundingClientRect();return core.pick(faces,camera,(clientX-r.left)/r.width*2-1,1-(clientY-r.top)/r.height*2)},reset(map){Object.assign(camera,{azimuth:-.72,pitch:.65,cx:map.width/2,cy:map.height/2,zoom:1.6/Math.max(map.width,map.height),panX:0,panY:0});draw()}}
}
