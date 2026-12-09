// Use the lit, pre-rendered view at rest. Pointer movement rotates the same mesh in WebGL.
const baseAngles=[[22,-12,-22],[33,12,17],[29,-18,6],[19,22,35]];
const vertexSource=`
attribute vec3 pos,normal,pigment;
uniform vec3 angle;
varying vec3 color;
varying vec3 surface;
void main(){
 vec3 c=cos(angle),s=sin(angle);
 mat3 rx=mat3(1.,0.,0., 0.,c.x,s.x, 0.,-s.x,c.x);
 mat3 ry=mat3(c.y,0.,-s.y, 0.,1.,0., s.y,0.,c.y);
 mat3 rz=mat3(c.z,s.z,0., -s.z,c.z,0., 0.,0.,1.);
 mat3 rot=rz*ry*rx;vec3 v=rot*pos;
 gl_Position=vec4(v.xy/1.11,-v.z*.50,1.);
 surface=rot*normal;color=pigment;
}`;
const fragmentSource=`
precision mediump float;
varying vec3 color,surface;
void main(){vec3 n=normalize(surface);if(n.z<0.)n=-n;
 float light=.79+.27*max(dot(n,normalize(vec3(-.6,.8,1.0))),0.);
 gl_FragColor=vec4(color*light,1.);}
`;
async function initFlower(canvas,name){
 const response=await fetch('assets/'+name+'.bin');if(!response.ok)throw Error('Missing model');const data=await response.arrayBuffer();
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true});if(!gl)throw Error('WebGL unavailable');
 const program=gl.createProgram();
 for(const [kind,code] of [[gl.VERTEX_SHADER,vertexSource],[gl.FRAGMENT_SHADER,fragmentSource]]){
  const shader=gl.createShader(kind);gl.shaderSource(shader,code);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error('Shader compilation');gl.attachShader(program,shader)
 }
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Shader link');gl.useProgram(program);
 const h=new DataView(data),count=h.getUint32(0,true),indices=h.getUint32(4,true);let offset=8;
 for(const [attr,ArrayType,type,normalised] of [['pos',Float32Array,gl.FLOAT,false],['normal',Int8Array,gl.BYTE,true],['pigment',Uint8Array,gl.UNSIGNED_BYTE,true]]){
  const dataPart=new ArrayType(data,offset,count*3);offset+=dataPart.byteLength;
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,dataPart,gl.STATIC_DRAW);
  const location=gl.getAttribLocation(program,attr);gl.enableVertexAttribArray(location);gl.vertexAttribPointer(location,3,type,normalised,0,0)
 }
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(data,offset,indices),gl.STATIC_DRAW);
 gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);const rotation=gl.getUniformLocation(program,'angle');
 return angles=>{
  const size=Math.max(1,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2)));
  if(canvas.width!==size||canvas.height!==size){canvas.width=size;canvas.height=size}gl.viewport(0,0,size,size);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform3fv(rotation,angles.map(v=>v*Math.PI/180));gl.drawElements(gl.TRIANGLES,indices,gl.UNSIGNED_SHORT,0)
 };
}
for(const [i,button] of [...document.querySelectorAll('.specimen')].entries()){
 const flower=button.querySelector('.flower'),canvas=flower.querySelector('canvas');
 let renderer,inside=false,point=[0,0],frame=0;
 function draw(){frame=0;if(!inside||!renderer||!motion)return;
  const [x,y,z]=baseAngles[flowers.indexOf(projects[i].flower)];renderer([x+point[1]*16,y+point[0]*17,z+point[0]*2]);flower.classList.add('live')}
 button.addEventListener('pointerenter',async e=>{
  if(e.pointerType==='touch'||!motion)return;inside=true;
  try{renderer=await (button.modelPromise??=initFlower(canvas,projects[i].flower));draw()}catch{flower.classList.remove('live')}
 });
 button.addEventListener('pointermove',e=>{
  if(!inside)return;const rect=flower.getBoundingClientRect();
  point=[(e.clientX-rect.left)/rect.width*2-1,(e.clientY-rect.top)/rect.height*2-1];if(!frame)frame=requestAnimationFrame(draw)
 });
 button.addEventListener('pointerleave',()=>{inside=false;flower.classList.remove('live')});
 canvas.addEventListener('webglcontextlost',()=>{inside=false;flower.classList.remove('live')})
}
