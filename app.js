import * as THREE from 'three';

const PLATES = [
  {title:'Cobalt Noon',artist:'Elena Vance',year:2026,price:2640,medium:'Pigment print on Hahnemühle Photo Rag',dims:'80 × 100 cm',edition:'Edition of 12 + 2 AP',style:'cobalt',w:80,h:100},
  {title:'Azure Caustics',artist:'Sofia Marlowe',year:2025,price:1880,medium:'Cyanotype & silver gelatin print',dims:'70 × 90 cm',edition:'Unique',style:'caustics',w:70,h:90},
  {title:'Gilded Hour',artist:'Amara Chen',year:2026,price:3210,medium:'24k gold leaf & archival pigment on cotton rag',dims:'110 × 85 cm',edition:'Edition of 5',style:'gilded',w:110,h:85},
  {title:'Alabaster Silence',artist:'Julien Mercier',year:2024,price:4120,medium:'Oil & marble dust on Belgian linen',dims:'130 × 162 cm',edition:'Unique',style:'alabaster',w:130,h:162},
  {title:'Solar Study II',artist:'Theo Lindqvist',year:2026,price:1450,medium:'Archival pigment print',dims:'60 × 80 cm',edition:'Edition of 25',style:'solar',w:60,h:80},
  {title:'Vermilion Field',artist:'Sofia Marlowe',year:2025,price:2905,medium:'Acrylic & raw pigment on canvas',dims:'100 × 120 cm',edition:'Unique',style:'vermilion',w:100,h:120},
  {title:'Ivory Reverie',artist:'Amara Chen',year:2025,price:2340,medium:'Sumi ink & gold leaf on washi',dims:'75 × 95 cm',edition:'Edition of 8',style:'ivory',w:75,h:95},
  {title:'Chromatic Drift',artist:'Theo Lindqvist',year:2026,price:1720,medium:'Chromogenic print',dims:'90 × 70 cm',edition:'Edition of 15',style:'drift',w:90,h:70},
  {title:'Midnight Horizon',artist:'Julien Mercier',year:2025,price:3640,medium:'Layered oil glaze & cold wax',dims:'95 × 125 cm',edition:'Unique',style:'midnight',w:95,h:125},
];
const euro = n => '€' + n.toLocaleString('en-IE');
const $ = id => document.getElementById(id);

/* ---------- procedural abstract paintings ---------- */
function seeded(seed){let s=seed;return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}}
function makeArt(plate,i){
  const W=640,H=Math.round(640*plate.h/plate.w),c=document.createElement('canvas');c.width=W;c.height=H;
  const x=c.getContext('2d'),r=seeded(1234+i*777);
  const grad=(c1,c2)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(0,0,W,H)};
  const grain=()=>{x.globalAlpha=.05;for(let n=0;n<2600;n++){x.fillStyle=r()>.5?'#fff':'#000';x.fillRect(r()*W,r()*H,1.6,1.6)}x.globalAlpha=1};
  const arcs=(cols,n)=>{for(let k=0;k<n;k++){x.strokeStyle=cols[k%cols.length];x.lineWidth=2+r()*26;x.globalAlpha=.35+r()*.5;x.beginPath();x.arc(W*(.2+r()*.6),H*(.25+r()*.55),40+r()*W*.55,r()*6.28,r()*6.28+2+r()*3);x.stroke()}x.globalAlpha=1};
  const blobs=(cols,n)=>{for(let k=0;k<n;k++){const bx=r()*W,by=r()*H,br=40+r()*170,g=x.createRadialGradient(bx,by,0,bx,by,br);g.addColorStop(0,cols[k%cols.length]);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.arc(bx,by,br,0,6.29);x.fill()}};
  switch(plate.style){
    case 'cobalt': grad('#1d3fae','#7fb0e8'); x.fillStyle='#f6e7b8';x.beginPath();x.arc(W*.68,H*.3,64,0,6.29);x.fill(); arcs(['#ffffff','#0e2470','#a9c8f5'],16); break;
    case 'caustics': grad('#0b4f6c','#bfe6ef'); for(let k=0;k<70;k++){x.strokeStyle=`rgba(255,255,255,${.25+r()*.6})`;x.lineWidth=1+r()*3;x.beginPath();const y0=r()*H;x.moveTo(0,y0);for(let px=0;px<=W;px+=32)x.lineTo(px,y0+Math.sin(px*.02+k)*16);x.stroke()} blobs(['rgba(20,120,160,.7)'],8); break;
    case 'gilded': grad('#f3e3bd','#e8c87e'); blobs(['rgba(212,160,32,.85)','rgba(255,240,200,.9)','rgba(150,100,20,.6)'],16); arcs(['#a97c14','#fff3d0'],10); break;
    case 'alabaster': grad('#f7f3ea','#e6ddcb'); arcs(['#d8cdb4','#ffffff','#c9bb9c'],12); blobs(['rgba(255,255,255,.9)'],6); break;
    case 'solar': grad('#fdf3d8','#f7b733'); x.fillStyle='#e8641c';x.beginPath();x.arc(W/2,H*.42,110,0,6.29);x.fill(); x.fillStyle='rgba(232,100,28,.35)';x.beginPath();x.arc(W/2,H*.42,165,0,6.29);x.fill(); for(let k=0;k<9;k++){x.fillStyle=`rgba(120,60,10,${.12+k*.05})`;x.fillRect(0,H*.62+k*H*.045,W,3)} break;
    case 'vermilion': grad('#c93a17','#7e1d08'); blobs(['rgba(255,120,40,.8)','rgba(90,10,0,.7)','rgba(255,190,90,.6)'],15); arcs(['#ffb37a','#5e1404'],8); break;
    case 'ivory': grad('#faf6ec','#efe6d2'); x.strokeStyle='#2b2620';for(let k=0;k<7;k++){x.lineWidth=3+r()*13;x.globalAlpha=.75;x.beginPath();x.moveTo(W*.15+r()*W*.2,H*.15+k*H*.11);x.bezierCurveTo(W*.45,H*.1+k*H*.12,W*.6,H*.3+k*H*.1,W*.82,H*.18+k*H*.11);x.stroke()}x.globalAlpha=1;blobs(['rgba(205,165,60,.75)'],5); break;
    case 'drift': grad('#e8e2f4','#a8c8e8'); blobs(['rgba(240,120,160,.75)','rgba(90,160,230,.75)','rgba(250,220,120,.75)','rgba(140,220,190,.7)'],18); arcs(['#ffffff'],7); break;
    case 'midnight': grad('#0a1226','#27406e'); x.fillStyle='#f4ecd8';x.beginPath();x.arc(W*.72,H*.24,42,0,6.29);x.fill(); for(let k=0;k<160;k++){x.fillStyle=`rgba(255,255,255,${.3+r()*.7})`;x.fillRect(r()*W,r()*H*.6,2,2)} x.fillStyle='#060b18';x.fillRect(0,H*.66,W,H*.34); x.strokeStyle='rgba(180,205,255,.55)';for(let k=0;k<12;k++){x.beginPath();x.moveTo(W*.55+r()*W*.35,H*.7+k*H*.025);x.lineTo(W*.65+r()*W*.35,H*.7+k*H*.025);x.stroke()} break;
  }
  grain(); return c;
}
PLATES.forEach((p,i)=>{p.canvas=makeArt(p,i);p.img=p.canvas.toDataURL('image/jpeg',.88)});

/* ---------- three.js salon ---------- */
const canvas=$('scene');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x100e0c);scene.fog=new THREE.Fog(0x100e0c,24,58);
const camera=new THREE.PerspectiveCamera(58,1,.1,120);

const R=17, ARC=2.35; // wall radius + total arc
const hemi=new THREE.HemisphereLight(0xffe6c0,0x2a2118,.55);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffd9a0,1.1);sun.position.set(6,14,4);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-22;sun.shadow.camera.right=22;sun.shadow.camera.top=22;sun.shadow.camera.bottom=-22;scene.add(sun);
const fill=new THREE.PointLight(0xffc978,90,42);fill.position.set(0,6,0);scene.add(fill);

// curved wall (inside of cylinder segment)
const wallMat=new THREE.MeshStandardMaterial({color:0x2a251e,roughness:.95,side:THREE.BackSide});
const wall=new THREE.Mesh(new THREE.CylinderGeometry(R,R,9,96,1,true,-ARC/2-Math.PI/2+Math.PI,ARC),wallMat);
wall.position.y=4.5;wall.receiveShadow=true;scene.add(wall);
// floor
const floor=new THREE.Mesh(new THREE.CircleGeometry(R+6,72),new THREE.MeshStandardMaterial({color:0x1c1813,roughness:.55,metalness:.25}));
floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
// ceiling ring + skylight glow
const ceil=new THREE.Mesh(new THREE.RingGeometry(4,R+2,72),new THREE.MeshStandardMaterial({color:0x1a1712,roughness:1,side:THREE.DoubleSide}));
ceil.rotation.x=Math.PI/2;ceil.position.y=9;scene.add(ceil);
const sky=new THREE.Mesh(new THREE.CircleGeometry(4,48),new THREE.MeshBasicMaterial({color:0xffe2ae}));
sky.rotation.x=Math.PI/2;sky.position.y=9.01;scene.add(sky);
// benches
const benchMat=new THREE.MeshStandardMaterial({color:0xcbbfa6,roughness:.85});
[-.55,0,.55].forEach(a=>{const b=new THREE.Mesh(new THREE.BoxGeometry(3.4,.45,1),benchMat);
  b.position.set(Math.sin(a)*(R-4.6),.45,-Math.cos(a)*(R-4.6));b.rotation.y=a;b.castShadow=b.receiveShadow=true;scene.add(b);
  const leg=new THREE.Mesh(new THREE.BoxGeometry(3,.45,.7),new THREE.MeshStandardMaterial({color:0x8a7d68}));
  leg.position.set(b.position.x,.22,b.position.z);leg.rotation.y=a;scene.add(leg);});

const pickables=[];const groups=[];
function addPainting(p,i){
  const total=PLATES.length;
  const a=-ARC/2+(i+.5)*(ARC/total);
  const pw=2.5, ph=pw*p.h/p.w;
  const group=new THREE.Group();
  const frame=new THREE.Mesh(new THREE.BoxGeometry(pw+.22,ph+.22,.09),new THREE.MeshStandardMaterial({color:0x8a6d35,roughness:.35,metalness:.65}));
  frame.castShadow=true;group.add(frame);
  const mat=new THREE.Mesh(new THREE.PlaneGeometry(pw+.1,ph+.1),new THREE.MeshStandardMaterial({color:0xefe7d6,roughness:1}));
  mat.position.z=.051;group.add(mat);
  const tex=new THREE.CanvasTexture(p.canvas);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
  const art=new THREE.Mesh(new THREE.PlaneGeometry(pw,ph),new THREE.MeshStandardMaterial({map:tex,roughness:.85}));
  art.position.z=.058;art.userData.plate=i;group.add(art);pickables.push(art);
  // caption
  const cc=document.createElement('canvas');cc.width=512;cc.height=110;const cx=cc.getContext('2d');
  cx.fillStyle='#e8dfca';cx.font='600 34px Inter,sans-serif';cx.textAlign='center';cx.fillText(p.title,256,42);
  cx.fillStyle='#a79c8a';cx.font='26px Inter,sans-serif';cx.fillText(`${p.artist}, ${p.year}`,256,82);
  const cap=new THREE.Mesh(new THREE.PlaneGeometry(2.2,.47),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cc),transparent:true}));
  cap.position.set(0,-ph/2-.42,.06);group.add(cap);
  group.position.set(Math.sin(a)*(R-.35),3.1,-Math.cos(a)*(R-.35));
  group.rotation.y=a;scene.add(group);groups.push(group);
}
function layoutPaintings(){groups.forEach((g,i)=>{const a=-ARC/2+(i+.5)*(ARC/PLATES.length);
  g.position.set(Math.sin(a)*(R-.35),3.1,-Math.cos(a)*(R-.35));g.rotation.y=a;});}
PLATES.forEach((p,i)=>addPainting(p,i));

/* camera walk along arc — momentum glide like the original salon:
   scroll/drag impart velocity, friction eases it out, camera bobs and
   leans gently with speed, paintings parallax past. pos is 0..1 across
   the plates; dest (when set) is a plate to spring-settle onto. */
let pos=0,vel=0,dest=null,look=0,lookTarget=0,mouseLook=0,auto=false,zoom=0,zoomTarget=0;
let walkDist=0,lastPlate=-1;
const plateAngle=i=>-ARC/2+(i+.5)*(ARC/PLATES.length);
const clamp01=v=>Math.max(0,Math.min(1,v));
function updateCamera(){
  const a=plateAngle(pos*(PLATES.length-1));
  const camR=R-7.2-zoom*3.4;
  const speed=Math.min(1,Math.abs(vel)*6);
  const bob=Math.sin(walkDist*7)*.045*speed;
  camera.position.set(Math.sin(a)*camR,3.0+bob,-Math.cos(a)*camR);
  const la=a+look*.5+Math.max(-.16,Math.min(.16,vel*1.1));
  camera.lookAt(Math.sin(la)*R,2.9+bob*.5,-Math.cos(la)*R);
  camera.rotation.z+=Math.sin(walkDist*3.5)*.006*speed;
  const idx=Math.round(pos*(PLATES.length-1));
  if(idx!==lastPlate){lastPlate=idx;$('plateLabel').textContent='Plate '+String(idx+1).padStart(2,'0');}
}
function resize(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
addEventListener('resize',resize);resize();

let last=performance.now();
function tick(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;
  if(auto){
    dest=null;
    vel+=(0.03-vel)*Math.min(1,dt*1.6); /* gentle constant dolly */
    if(pos>=1){pos=1;vel=0;setAuto(false);}
  }else if(dest!==null){
    /* critically-damped spring onto the destination plate */
    const accel=(dest-pos)*28-vel*9.6;
    vel+=accel*dt;
    if(Math.abs(dest-pos)<.0004&&Math.abs(vel)<.002){pos=dest;vel=0;dest=null;}
  }else{
    vel*=Math.exp(-2.35*dt); /* friction: long smooth glide-out */
    if(Math.abs(vel)<.00005)vel=0;
  }
  const before=pos;
  pos=clamp01(pos+vel*dt);
  if((pos===0&&vel<0)||(pos===1&&vel>0))vel=0;
  walkDist+=Math.abs(pos-before)*(PLATES.length-1);
  zoom+=(zoomTarget-zoom)*(1-Math.exp(-dt*5));
  lookTarget=mouseLook;
  look+=(lookTarget-look)*(1-Math.exp(-dt*4));
  updateCamera();renderer.render(scene,camera);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
setTimeout(()=>$('loader').classList.add('done'),650);

/* interactions: scroll + drag walk (with inertia), click painting */
const salonBlocked=()=>!$('dialogWrap').hidden||!$('indexView').hidden
  ||!$('notePanel').hidden||!$('folioPanel').hidden;
function goToPlate(i){dest=clamp01(i/(PLATES.length-1));}
function step(d){
  const cur=dest!==null?dest*(PLATES.length-1):pos*(PLATES.length-1);
  goToPlate(Math.max(0,Math.min(PLATES.length-1,Math.round(cur)+d)));
}
addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey){ /* pinch-zoom gesture */
    if(!salonBlocked()){e.preventDefault();setZoom(zoomTarget-e.deltaY*.002);}
    return;
  }
  if(salonBlocked())return; /* let modal/panels scroll themselves */
  e.preventDefault();
  const unit=e.deltaMode===1?33:e.deltaMode===2?innerHeight:1;
  let d=(e.deltaY+e.deltaX)*unit;
  d=Math.max(-260,Math.min(260,d));
  dest=null;setAuto(false);
  vel=Math.max(-.42,Math.min(.42,vel+d*.0016));
},{passive:false});
addEventListener('keydown',e=>{
  if(e.key==='Escape'){closeDialog();$('notePanel').hidden=true;$('folioPanel').hidden=true;return;}
  if(salonBlocked())return;
  if(e.key==='ArrowRight'||e.key==='PageDown'||e.key===' '){e.preventDefault();step(1);}
  if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();step(-1);}
});
$('walkFwd').onclick=()=>step(1);$('walkBack').onclick=()=>step(-1);
$('brand').onclick=()=>{lookTarget=0;mouseLook=0;goToPlate(0);};
function setAuto(v){
  auto=v;$('autoWalk').setAttribute('aria-pressed',v);
  $('autoWalk').textContent=v?'Wandering…':'Auto Walk';
  if(v){dest=null;if(pos>=1){pos=0;vel=0;}}
}
$('autoWalk').onclick=()=>setAuto(!auto);
addEventListener('pointermove',e=>{
  if(e.pointerType==='mouse'&&!drag)mouseLook=(e.clientX/innerWidth-.5)*.4;
});

let drag=null,moved=0,dragVel=0,lastDragT=0;
canvas.addEventListener('pointerdown',e=>{
  drag={x:e.clientX,y:e.clientY};moved=0;dragVel=0;lastDragT=performance.now();
  dest=null;setAuto(false);vel=0;
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove',e=>{
  if(!drag)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  moved+=Math.abs(dx)+Math.abs(dy);
  const dPos=-dx*.00038; /* drag left = walk forward */
  pos=clamp01(pos+dPos);
  const now=performance.now(),dt=Math.max(8,now-lastDragT)/1000;
  dragVel=dragVel*.65+(dPos/dt)*.35;lastDragT=now;
  drag={x:e.clientX,y:e.clientY};
});
function endDrag(e){
  if(!drag)return;
  const wasDrag=moved>7;drag=null;
  if(wasDrag){ /* release with inertia, unless the finger had stopped */
    vel=(performance.now()-lastDragT<90)?Math.max(-.42,Math.min(.42,dragVel)):0;
    return;
  }
  const nd=new THREE.Vector2((e.clientX/innerWidth)*2-1,-(e.clientY/innerHeight)*2+1);
  const ray=new THREE.Raycaster();ray.setFromCamera(nd,camera);
  const hit=ray.intersectObjects(pickables)[0];
  if(hit)openDialog(hit.object.userData.plate);
}
canvas.addEventListener('pointerup',endDrag);
canvas.addEventListener('pointercancel',()=>{drag=null;vel=0;});

/* panels */
$('noteBtn').onclick=()=>{$('notePanel').hidden=false;$('folioPanel').hidden=true};
$('folioBtn').onclick=()=>{$('folioPanel').hidden=false;$('notePanel').hidden=true};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>$(b.dataset.close).hidden=true);

/* dialog */
let current=0;
function openDialog(i){
  current=i;const p=PLATES[i];
  $('dImg').src=p.img;$('dImg').alt=p.title;$('dSpaceImg').src=p.img;$('dSpaceImg').alt=p.title;
  $('dPlate').textContent=`Plate ${String(i+1).padStart(2,'0')} ` + ' / ' + String(PLATES.length).padStart(2,'0');
  $('dTitle').textContent=p.title;$('dArtist').textContent=`${p.artist} · ${p.year}`;
  $('dMedium').textContent=p.medium;$('dDims').textContent=p.dims;$('dEdition').textContent=p.edition;
  $('dSpaceCaption').textContent=`Shown at ${p.dims} — scale reference`;
  document.querySelector('input[name=frame][value="0"]').checked=true;updatePrice();
  showDetail(true);setAuto(false);vel=0;dest=null;$('dialogWrap').hidden=false;$('dClose').focus({preventScroll:true});
}
function closeDialog(){$('dialogWrap').hidden=true}
function frameCost(){return +document.querySelector('input[name=frame]:checked').value}
function frameName(){return document.querySelector('input[name=frame]:checked').closest('label').textContent.trim().replace(/\s+/g,' ')}
function updatePrice(){$('dPrice').textContent=euro(PLATES[current].price+frameCost())}
document.querySelectorAll('input[name=frame]').forEach(r=>r.onchange=updatePrice);
function showDetail(detail){
  $('dDetail').hidden=!detail;$('dSpace').hidden=detail;
  $('dTabDetail').classList.toggle('active',detail);$('dTabSpace').classList.toggle('active',!detail);
}
$('dTabDetail').onclick=()=>showDetail(true);$('dTabSpace').onclick=()=>showDetail(false);
$('dClose').onclick=closeDialog;$('dReturn').onclick=closeDialog;
$('dialogWrap').addEventListener('pointerdown',e=>{if(e.target===$('dialogWrap'))closeDialog()});
$('dPrev').onclick=()=>openDialog((current+PLATES.length-1)%PLATES.length);
$('dNext').onclick=()=>openDialog((current+1)%PLATES.length);

/* folio */
const folio=[];
function renderFolio(){
  const box=$('folioItems');box.innerHTML='';
  folio.forEach((f,idx)=>{
    const el=document.createElement('div');el.className='folio-item';
    el.innerHTML=`<img src="${f.plate.img}" alt=""><div><h3>${f.plate.title}</h3><p>${f.plate.artist}, ${f.plate.year}</p><p>${f.frame}</p></div>
      <div class="fi-price">${euro(f.total)}<br><button class="remove">Remove</button></div>`;
    el.querySelector('.remove').onclick=()=>{folio.splice(idx,1);renderFolio()};
    box.appendChild(el);
  });
  $('folioEmpty').hidden=folio.length>0;
  $('folioTotal').textContent=euro(folio.reduce((s,f)=>s+f.total,0));
  $('requestBtn').disabled=folio.length===0;
  $('folioCount').hidden=folio.length===0;$('folioCount').textContent=folio.length;
}
$('dAcquire').onclick=()=>{
  folio.push({plate:PLATES[current],frame:frameName(),total:PLATES[current].price+frameCost()});
  renderFolio();closeDialog();$('folioPanel').hidden=false;$('requestDone').hidden=true;
};
$('requestBtn').onclick=()=>{$('requestDone').hidden=false;folio.length=0;renderFolio();$('requestDone').hidden=false};
renderFolio();

/* index view */
const grid=$('indexGrid');
PLATES.forEach((p,i)=>{
  const card=document.createElement('button');card.className='index-card';
  card.innerHTML=`<figure><img src="${p.img}" alt="${p.title}"></figure><h3>${p.title}</h3>
    <p>${p.artist} · ${p.year} · Plate ${String(i+1).padStart(2,'0')}</p><p class="ic-price">${euro(p.price)}</p>`;
  card.onclick=()=>openDialog(i);grid.appendChild(card);
});
function setView(index){
  $('indexView').hidden=!index;
  $('tabIndex').classList.toggle('active',index);$('tabSalon').classList.toggle('active',!index);
  $('tabIndex').setAttribute('aria-pressed',index);$('tabSalon').setAttribute('aria-pressed',!index);
}
$('tabIndex').onclick=()=>setView(true);$('tabSalon').onclick=()=>setView(false);

/* ---------- extras: day/night, music, zoom, upload ---------- */
let night=true;
$('dayNight').onclick=()=>{
  night=!night;document.body.classList.toggle('day',!night);
  $('dayNight').textContent=night?'☾ Night':'☀ Day';
  $('dayNight').setAttribute('aria-pressed',night);
  if(night){
    scene.background.set(0x100e0c);scene.fog.color.set(0x100e0c);
    wallMat.color.set(0x2a251e);floor.material.color.set(0x1c1813);ceil.material.color.set(0x1a1712);
    hemi.intensity=.55;sun.intensity=1.1;sun.color.set(0xffd9a0);fill.intensity=90;
  }else{
    scene.background.set(0xefe9df);scene.fog.color.set(0xefe9df);
    wallMat.color.set(0xf6f1e7);floor.material.color.set(0xe4dbc9);ceil.material.color.set(0xfaf6ec);
    hemi.intensity=1.15;sun.intensity=2.1;sun.color.set(0xfff1da);fill.intensity=60;
  }
};

/* zoom: buttons, ctrl+wheel, pinch */
const setZoom=v=>zoomTarget=Math.max(-.6,Math.min(1.4,v));
$('zoomIn').onclick=()=>setZoom(zoomTarget+.35);
$('zoomOut').onclick=()=>setZoom(zoomTarget-.35);
let pinchD=0;
canvas.addEventListener('touchmove',e=>{
  if(e.touches.length===2){const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
    if(pinchD)setZoom(zoomTarget+(d-pinchD)*.004);pinchD=d;}
},{passive:true});
canvas.addEventListener('touchend',()=>pinchD=0);

/* ambient music: generative piano-ish pads (WebAudio, no file needed) */
let audio=null,musicTimer=null;
function playNote(freq,t,dur,vol){
  const o=audio.createOscillator(),g=audio.createGain(),f=audio.createBiquadFilter();
  o.type='sine';o.frequency.value=freq;f.type='lowpass';f.frequency.value=1400;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.4);
  g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(f).connect(g).connect(audio.destination);o.start(t);o.stop(t+dur+.1);
}
function musicLoop(){
  if(!audio)return;const t=audio.currentTime+.05;
  const chords=[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7]];
  const ch=chords[Math.floor(Math.random()*chords.length)];
  ch.forEach((fr,i)=>playNote(fr,t+i*.18,4.5,.05));
  playNote(ch[0]*2,t+1.2,3,.028);
  musicTimer=setTimeout(musicLoop,3400);
}
$('musicBtn').onclick=()=>{
  if(audio){clearTimeout(musicTimer);audio.close();audio=null;
    $('musicBtn').setAttribute('aria-pressed','false');$('musicBtn').textContent='♪ Music';return;}
  audio=new (window.AudioContext||window.webkitAudioContext)();
  $('musicBtn').setAttribute('aria-pressed','true');$('musicBtn').textContent='♪ Playing';
  musicLoop();
};

/* upload your own photo -> hangs as a new plate */
$('uploadInput').addEventListener('change',e=>{
  const file=e.target.files[0];if(!file)return;
  const url=URL.createObjectURL(file),img=new Image();
  img.onload=()=>{
    const c=document.createElement('canvas');
    const scale=Math.min(1,900/img.width);c.width=img.width*scale;c.height=img.height*scale;
    c.getContext('2d').drawImage(img,0,0,c.width,c.height);
    const name=file.name.replace(/\.[^.]+$/,'').replace(/[-_]+/g,' ').slice(0,40)||'Untitled';
    const plate={title:name.charAt(0).toUpperCase()+name.slice(1),artist:'Your collection',year:new Date().getFullYear(),
      price:0,medium:'Your uploaded photograph',dims:`${img.width} × ${img.height} px`,edition:'One of one',
      w:c.width,h:c.height,canvas:c,img:c.toDataURL('image/jpeg',.9)};
    PLATES.push(plate);addPainting(plate,PLATES.length-1);layoutPaintings();
    const card=document.createElement('button');card.className='index-card';
    card.innerHTML=`<figure><img src="${plate.img}" alt="${plate.title}"></figure><h3>${plate.title}</h3>
      <p>Your collection · Plate ${String(PLATES.length).padStart(2,'0')}</p><p class="ic-price">Yours</p>`;
    card.onclick=()=>openDialog(PLATES.length-1);grid.appendChild(card);
    goToPlate(PLATES.length-1); /* walk to your new plate */
    setTimeout(()=>openDialog(PLATES.length-1),900);
  };
  img.src=url;e.target.value='';
});
