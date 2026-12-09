// All four chapters occupy one continuous native scroll. The foreground and meadow
// use the same progress value so reversing the scroll retraces the camera path.
const pathSection = $('#garden');
const stage = pathSection.querySelector('.viewport');
const meadow = $('#meadow');
const ctx = meadow.getContext('2d');
const flowerButtons = [...specimens.children];
const lastChapter = projects.length-1;
pathSection.style.setProperty('--garden-length', (100+lastChapter*76)+'svh');
const homeCopy={
 tr:['Veri <em>Portfolyom</em>','Ben Ezgi. Kaydırdıkça bahçemdeki projelerle tanışacaksın. Pembe çiçeğe dokunursan hikâyemi okuyabilirsin.','Hakkımda'],
 en:['My Data <em>Portfolio</em>','I’m Ezgi. Scroll to meet the projects in my garden, or touch the pink flower to read my story.','About me']
};
const accents = ['#8a566d','#667047','#9a612d','#705e83'];
const positions = [[.71,.48],[.29,.48],[.72,.45],[.27,.51]];
const mobilePositions = [[.57,.65],[.38,.65],[.64,.66],[.40,.66]];
const chapters = [], dots = [];
let width=0, height=0, start=0, distance=1, progress=0, selected=-1, frame=0, previousTime=0, seconds=0, inView=true;
let pointerX=0,pointerY=0,panX=0,panY=0,wind=0,lastProgress=0;
let layers=[];
const airborneTargets=[];
let caught=null;
const hoverLabel=document.createElement('span');
hoverLabel.className='hover-label';hoverLabel.hidden=true;hoverLabel.setAttribute('aria-hidden','true');stage.append(hoverLabel);
function clamp(value,low=0,high=1){return Math.max(low,Math.min(high,value))}
function smooth(value){const v=clamp(value);return v*v*(3-2*v)}
for(let i=0;i<projects.length;i++){
 const chapter=document.createElement('article');chapter.className='chapter'+(i%2?' alternate':'');chapter.style.setProperty('--accent',accents[i%accents.length]);
 const title=i?'h2':'h1';
 chapter.innerHTML='<div class="eyebrow"><i></i><span></span></div><'+title+'></'+title+'><p></p><button class="entry"></button>';
 chapter.querySelector('.entry').onclick=()=>openProject(i);$('#chapters').append(chapter);chapters.push(chapter);
 const dot=document.createElement('button');dot.type='button';dot.onclick=()=>go(i);$('#stops').append(dot);dots.push(dot);
}
function go(i){
 const y=i<=lastChapter?start+distance*i/lastChapter:$('#work').getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle(stage).top);
 window.scrollTo({top:y,behavior:motion?'smooth':'instant'});
}
function sceneLabels(){
 $('#advance-label').textContent=selected===lastChapter?copy[lang].work:lang==='tr'?'Bahçede ilerle':'Explore the garden';
 $('#stops').setAttribute('aria-label',lang==='tr'?'Bahçe bölümleri':'Garden chapters');
 pathSection.setAttribute('aria-label',copy[lang].garden);
}
function translateChapters(){
 projects.forEach((project,i)=>{
  const entry=project[lang],chapter=chapters[i];
  const [title,body,action]=i?[entry.title,entry.intro,lang==='tr'?'Projeyi keşfet':'Explore the project']:homeCopy[lang];
  chapter.querySelector('.eyebrow span').textContent=i?entry.type.toLocaleUpperCase(lang):'DATA SCIENCE | MACHINE LEARNING | MULTI-AGENT AI | BIG DATA ENGINEERING';
  const heading=chapter.querySelector('h1,h2');
  if(i){heading.textContent=title;heading.classList.toggle('long-title',title.length>20)}else{heading.innerHTML=title}
  chapter.querySelector('p').textContent=body;
  chapter.querySelector('.entry').innerHTML=action+' <span aria-hidden="true">↗</span>';
  dots[i].setAttribute('aria-label',entry.label);
 });sceneLabels();
}
for(const link of document.querySelectorAll('a[href="#garden"]')){
 link.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  if(location.hash!=='#garden')history.pushState(null,'','#garden');
  go(0);
 })
}
$('#advance').onclick=()=>go(Math.min(projects.length,selected+1));
document.addEventListener('gardenlanguage',translateChapters);
translateChapters();
const images=projects.map(p=>{const img=new Image();img.src='assets/'+p.flower+'.webp';img.onload=()=>{layers=[];wake()};return img});
function rng(seed){return ()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}}
const gardenColors=[
 [[242,229,219],[238,237,219],[209,219,193]],
 [[227,237,221],[240,241,219],[198,217,188]],
 [[249,226,194],[250,237,208],[220,218,178]],
 [[231,223,239],[240,231,231],[202,214,197]]
];
function color(tone,p){
 const i=Math.floor(p),mix=smooth(p-i);
 return 'rgb('+gardenColors[i%gardenColors.length][tone].map((v,j)=>Math.round(v+(gardenColors[(i+1)%gardenColors.length][tone][j]-v)*mix)).join(',')+')'
}
function makeBorder(chapter,near){
 const layer=document.createElement('canvas'),g=layer.getContext('2d');
 const scale=Math.min(1.4,devicePixelRatio||1);
 layer.width=Math.ceil(width*scale);layer.height=Math.ceil(height*scale);g.scale(scale,scale);
 const rand=rng(873+chapter*451+(near?211:0)),mobile=width<=650;
 const mirror=chapter%2===1;const F=Math.min(width,height);
 // A meadow edge with curved stems, alternating leaves and whole flower heads.
 const stems=near?(mobile?17:34):(mobile?26:50);
 for(let j=0;j<stems;j++){
  const onRight=rand()<(mirror?.26:.74), edge=Math.pow(rand(),1.35)*.49;
  const bx=(onRight?1-edge:edge)*width,by=height*(1.025+.12*rand());
  let plantHeight=F*(.10+rand()*(near?.43:.35))*(1-.95*edge);
  const lean=(onRight?-1:1)*F*(.015+rand()*.19),ex=bx+lean,ey=by-plantHeight;
  const bend=F*(rand()-.5)*.15;
  function point(t){return [bx+(ex-bx)*t+bend*Math.sin(t*Math.PI),by-plantHeight*t]}
  const green=near?['#768956','#869866','#778b65','#9da77a']:['#a3b39a','#b8c2a5','#b3c39f'];
  const stemColor=green[Math.floor(rand()*green.length)];
  g.lineWidth=(near?1.4:.95)*F/700;g.strokeStyle=stemColor;g.beginPath();g.moveTo(bx,by);g.quadraticCurveTo((bx+ex)/2+bend*2,(by+ey)/2,ex,ey);g.stroke();
  const leaves=3+Math.floor(rand()*projects.length);
  for(let k=0;k<leaves;k++){
   const t=.13+k/(leaves+1)*.8,[lx,ly]=point(t);
   const sign=k%2?1:-1,sz=plantHeight*(.12+rand()*.11),lw=sz*(.13+rand()*.14);
   g.save();g.translate(lx,ly);g.rotate(sign*(.49+rand()*.65));g.fillStyle=stemColor;g.globalAlpha=.68+rand()*.25;
   g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-lw,-sz*.32,-lw*.45,-sz*.72,0,-sz);g.bezierCurveTo(lw*.14,-sz*.73,lw,-sz*.25,0,0);g.fill();g.restore();
  }
  const variety=rand()<.65?chapter:Math.floor(rand()*projects.length),img=images[variety];
  if(rand()<.82&&img.complete&&img.naturalWidth){const size=F*(near?.039:.015)*(1+rand()*1.6);g.save();g.translate(ex,ey);g.rotate(rand()*2.8);g.scale(1,.62+rand()*.32);g.drawImage(img,-size/2,-size/2,size,size);g.restore()}
 }
 return layer
}
const rand=rng(6233);
const drifters=Array.from({length:35},(_,i)=>({
 x:rand(),phase:rand(),depth:.16+.84*rand(),spin:rand()*6.28,type:i%3===0?'bloom':'petal',flower:Math.floor(rand()*projects.length),speed:.042+rand()*.053
}));
const petalColors=['#df9da8','#f1dcb2','#ecc781','#c4adc9'];
function drawAir(p,t){
 const mobile=width<=650;airborneTargets.length=0;ctx.save();
 for(let i=0;i<(mobile?23:drifters.length);i++){
  const f=drifters[i],r=f.depth,turn=f.spin+t*(.38+r*.46);
  const frac=((f.phase+t*f.speed*(.62+r*.61)+p*(.115+.13*r))%1+1)%1;
  let y=-.13+frac*1.29;
  let x=f.x+.056*Math.sin(turn*.83+p*.91)+.026*Math.sin(frac*7.2+f.spin)+panX*.009*r+wind*.07*r;
  const size=(f.type==='bloom'?12+46*r:5+11*r)*(mobile?.78:1);
  let px=x*width,py=y*height;
  if(f.type==='bloom'){
   if(caught?.index===i){px=caught.x;py=caught.y}
   airborneTargets.push({index:i,flower:f.flower,x:px,y:py,radius:Math.max(width<=650?17:13,size*.53)});
  }
  ctx.save();ctx.translate(px,py);ctx.rotate(turn*.68);
  ctx.globalAlpha=f.type==='bloom'?.41+.38*r:.50+.30*r;
  ctx.scale(1,.48+.52*Math.abs(Math.cos(turn*.79)));
  if(f.type==='bloom'){
   const img=images[f.flower];if(img.complete&&img.naturalWidth)ctx.drawImage(img,-size/2,-size/2,size,size);
  }else{ctx.fillStyle=petalColors[f.flower%petalColors.length];ctx.beginPath();ctx.moveTo(-size*.53,0);ctx.bezierCurveTo(-size*.16,-size*.54,size*.43,-size*.32,size*.62,0);ctx.bezierCurveTo(size*.17,size*.31,-size*.30,size*.29,-size*.53,0);ctx.fill()}
  ctx.restore()
 }ctx.restore()
}
function paint(p,t){
 if(!ctx)return;
 ctx.clearRect(0,0,width,height);
 const grad=ctx.createLinearGradient(0,0,width*.2,height);grad.addColorStop(0,color(0,p));grad.addColorStop(.57,color(1,p));grad.addColorStop(1,color(2,p));
 ctx.globalAlpha=.73;ctx.fillStyle=grad;ctx.fillRect(0,0,width,height);ctx.globalAlpha=1;
 const i=Math.floor(p),blend=smooth(p-i);
 for(const near of [false,true]){
  if(near)drawAir(p,t);
  for(const [chapter,opacity] of [[i,1-blend],[i+1,blend]]){
   if(opacity<.005||chapter>lastChapter)continue;
   const index=chapter*2+Number(near);layers[index]??=makeBorder(chapter,near);
   const depth=near?1:.4;const x=(Math.sin(t*.25+chapter)*2+panX*7+(p-chapter)*width*.22)*depth;
   const y=(panY*4-(p-chapter)*height*.085)*depth;
   ctx.globalAlpha=opacity*(near?.87:.40);ctx.drawImage(layers[index],x-width*.03,y-height*.04,width*1.06,height*1.08)
  }
 }ctx.globalAlpha=1
}
function switchChapter(index){
 selected=index;sceneLabels();
 chapters.forEach((chapter,i)=>{
  const visible=i===index;
  chapter.inert=!visible;chapter.setAttribute('aria-hidden',String(!visible));flowerButtons[i].inert=!visible;flowerButtons[i].setAttribute('aria-hidden',String(!visible));
  if(visible)dots[i].setAttribute('aria-current','step');else dots[i].removeAttribute('aria-current');
 })
}
let lastPaintedProgress=0;
function compose(p,t){
 if(Math.abs(p-lastPaintedProgress)>.002)releaseFlower();
 lastPaintedProgress=p;
 const index=Math.round(p);
 if(selected!==index)switchChapter(index);
 const mobile=width<=650, anchors=mobile?mobilePositions:positions;
 for(const key of Object.keys(layers)){if(Math.abs(Math.floor(key/2)-index)>2)delete layers[key]}
 for(let i=0;i<projects.length;i++){
  const delta=i-p,abs=Math.abs(delta),opacity=motion?1-smooth((abs-.16)/.61):Number(i===index);
  const flower=flowerButtons[i],chapter=chapters[i];
  chapter.style.visibility=flower.style.visibility=opacity<.005?'hidden':'visible';
  if(opacity<.005)continue;
  const move=motion?delta:0,direction=(i%2?-1:1);
  const [cx,cy]=anchors[i%anchors.length];
  const x=width*(cx+move*direction*.47)+(motion?panX*11:0);
  const y=height*(cy-move*.59)+(motion?Math.sin(t*.77+i)*4+panY*7:0);
  flower.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%) rotate('+(move*31+Math.sin(t*.47+i)*(motion?2.1:0))+'deg) perspective(800px) rotateX('+(-move*37)+'deg) rotateY('+(move*direction*42)+'deg) scale('+(1-.28*Math.min(Math.abs(move),1))+')';
  chapter.style.opacity=flower.style.opacity=opacity;
  chapter.style.transform='translate('+(-move*direction*(mobile?36:90))+'px,calc(-50% + '+(move*height*.19)+'px))'
 }
 paint(p,t)
}
function measure(){
 width=stage.clientWidth;height=stage.clientHeight;
 const dpr=Math.min(1.55,devicePixelRatio||1);meadow.width=Math.round(width*dpr);meadow.height=Math.round(height*dpr);ctx?.setTransform(dpr,0,0,dpr,0,0);layers=[];
 start=pathSection.getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle(stage).top);
 distance=Math.max(1,pathSection.offsetHeight-height);wake()
}
function tick(now){
 frame=0;const dt=previousTime?Math.min(.05,(now-previousTime)/1000):0;previousTime=now;
 progress=clamp((scrollY-start)/distance)*lastChapter;
 if(motion&&!dialog.open&&inView){
  seconds+=dt;const follow=1-Math.exp(-dt*5);panX+=(pointerX-panX)*follow;panY+=(pointerY-panY)*follow;
  wind=clamp(wind*Math.exp(-dt*2.5)+(progress-lastProgress)*4,-1,1)
 }else{panX=panY=wind=0}
 lastProgress=progress;compose(progress,seconds);
 if(motion&&inView&&!document.hidden&&!dialog.open)wake()
}
function wake(){if(!frame&&!document.hidden)frame=requestAnimationFrame(tick)}
function releaseFlower(){
 caught=null;hoverLabel.hidden=true;stage.classList.remove('catchable')
}
function blossomAt(event){
 if(event.target.closest('button,a,.chapter'))return null;
 const rect=stage.getBoundingClientRect(),x=event.clientX-rect.left,y=event.clientY-rect.top;
 return airborneTargets.findLast(f=>Math.hypot(f.x-x,f.y-y)<=f.radius)
}
stage.addEventListener('pointermove',event=>{
 if(event.pointerType==='touch')return;
 const hit=blossomAt(event);
 if(!hit){releaseFlower();return}
 caught=hit;hoverLabel.hidden=false;hoverLabel.textContent=projects[hit.flower][lang].label+' ↗';
 hoverLabel.style.left=clamp(hit.x,75,width-75)+'px';
 hoverLabel.style.top=clamp(hit.y+hit.radius+5,8,height-45)+'px';
 stage.classList.add('catchable');
});
stage.addEventListener('click',event=>{
 const hit=blossomAt(event);if(hit){releaseFlower();openProject(hit.flower)}
});
stage.addEventListener('pointerleave',releaseFlower);
stage.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const b=stage.getBoundingClientRect();pointerX=clamp((e.clientX-b.left)/width)*2-1;pointerY=clamp((e.clientY-b.top)/height)*2-1;wake()},{passive:true});
stage.addEventListener('pointerleave',()=>{pointerX=pointerY=0});
window.addEventListener('scroll',wake,{passive:true});window.addEventListener('resize',measure);
new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;wake()}).observe(pathSection);
document.addEventListener('visibilitychange',()=>{previousTime=0;wake()});
document.addEventListener('gardenmotion',wake);dialog.addEventListener('close',wake);
measure();
