import * as THREE from 'three';

const PLATES = [
  {title:'Cobalt Noon',artist:'Elena Vance',year:2026,price:2640,medium:'Pigment print on Hahnemühle Photo Rag',dims:'90 × 120 cm',edition:'Edition of 12 + 2 AP',style:'floral',w:90,h:120},
  {title:'Azure Caustics',artist:'Henri Delacroix',year:2026,price:1880,medium:'Cyanotype & silver gelatin print',dims:'110 × 140 cm',edition:'Unique',style:'pool',w:110,h:140},
  {title:'Vermilion Gesture IV',artist:'Sora Takahashi',year:2025,price:2905,medium:'Acrylic & raw pigment on canvas',dims:'95 × 125 cm',edition:'Unique',style:'brush',w:95,h:125},
  {title:'Botanical Monotype',artist:'Camille Laurent',year:2025,price:2340,medium:'Botanical monotype on cotton rag',dims:'80 × 110 cm',edition:'Edition of 8',style:'leaf',w:80,h:110},
  {title:'Terracotta & Cobalt Duo',artist:'Mateo Conti',year:2025,price:3120,medium:'Archival pigment print',dims:'90 × 120 cm',edition:'Edition of 10',style:'vases',w:90,h:120},
  {title:'Violet Prism Study',artist:'Nadia Lind',year:2026,price:1720,medium:'Chromogenic print',dims:'85 × 115 cm',edition:'Edition of 15',style:'prism',w:85,h:115},
  {title:'Solar Prism No. 8',artist:'Louise Weber',year:2025,price:3210,medium:'24k gold leaf & archival pigment on cotton rag',dims:'100 × 100 cm',edition:'Edition of 5',style:'gold',w:100,h:100},
  {title:'Chromatic Drift',artist:'Akira Morita',year:2026,price:1450,medium:'Archival pigment print',dims:'90 × 110 cm',edition:'Edition of 25',style:'blobs',w:90,h:110},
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
    case 'floral': grad('#f7efdc','#f3e8cf');
      for(let k=0;k<9;k++){const bx=W*(.18+(k%3)*.3),by=H*(.12+Math.floor(k/3)*.34);
        x.strokeStyle='#1d3fae';x.lineWidth=7;x.beginPath();x.moveTo(bx,H);x.quadraticCurveTo(bx+30,by+120,bx,by);x.stroke();
        x.fillStyle='#2447b8';for(let l=0;l<6;l++){x.save();x.translate(bx,by+l*46);x.rotate(l%2?.8:-.8);x.beginPath();x.ellipse(42,0,58,20,0,0,6.29);x.fill();x.restore();}}
      [[.25,.28],[.72,.2],[.55,.62],[.2,.78],[.82,.82]].forEach(([fx,fy])=>{x.fillStyle='#f2c531';
        for(let pt=0;pt<6;pt++){x.beginPath();x.ellipse(W*fx+Math.cos(pt*1.05)*34,H*fy+Math.sin(pt*1.05)*34,36,24,pt*1.05,0,6.29);x.fill();}
        x.fillStyle='#e8a91c';x.beginPath();x.arc(W*fx,H*fy,17,0,6.29);x.fill();}); break;
    case 'pool': grad('#084a96','#1a6fc0');
      for(let k=0;k<220;k++){x.strokeStyle=`rgba(190,235,255,${.3+r()*.55})`;x.lineWidth=1.2+r()*2.4;x.beginPath();
        const cx0=r()*W,cy0=r()*H,rr=12+r()*42;x.arc(cx0,cy0,rr,r()*3,r()*3+2.4);x.stroke();}
      blobs(['rgba(6,60,140,.65)','rgba(120,210,255,.5)'],12); break;
    case 'brush': grad('#faf3e7','#f4e9d8');
      for(let k=0;k<5;k++){x.strokeStyle=k%2?'#e4572e':'#d9431f';x.lineCap='round';x.lineWidth=26+r()*20;x.globalAlpha=.88;
        x.beginPath();x.arc(W*.95,H*(.12+k*.2),W*(.34+k*.13),Math.PI*.95,Math.PI*1.62);x.stroke();}
      x.globalAlpha=1; break;
    case 'leaf': grad('#fbfaf5','#f1efe6');
      x.strokeStyle='#2e6b3e';x.lineWidth=6;x.beginPath();x.moveTo(W/2,H*.92);x.lineTo(W/2,H*.1);x.stroke();
      x.fillStyle='#35794a';x.beginPath();x.moveTo(W/2,H*.08);
      x.bezierCurveTo(W*.88,H*.3,W*.82,H*.68,W/2,H*.9);x.bezierCurveTo(W*.18,H*.68,W*.12,H*.3,W/2,H*.08);x.fill();
      x.strokeStyle='rgba(255,255,255,.65)';x.lineWidth=3;
      for(let k=0;k<11;k++){const y0=H*(.16+k*.07);x.beginPath();x.moveTo(W/2,y0);x.lineTo(W*(.5+(k%2?.24:-.24)),y0+H*.07);x.stroke();} break;
    case 'vases': grad('#e9d9c8','#dcc3a8'); x.fillStyle='#cdb096';x.fillRect(0,H*.74,W,H*.26);
      x.fillStyle='#b06a44';x.beginPath();x.moveTo(W*.3,H*.28);x.lineTo(W*.42,H*.28);x.bezierCurveTo(W*.5,H*.45,W*.52,H*.66,W*.44,H*.76);
      x.lineTo(W*.28,H*.76);x.bezierCurveTo(W*.2,H*.66,W*.22,H*.45,W*.3,H*.28);x.fill();
      x.strokeStyle='#b06a44';x.lineWidth=13;x.beginPath();x.arc(W*.24,H*.42,34,1.2,4.4);x.stroke();x.beginPath();x.arc(W*.48,H*.42,34,-1.2,1.9);x.stroke();
      x.fillStyle='#1d3fae';x.beginPath();x.moveTo(W*.58,H*.44);x.lineTo(W*.76,H*.44);x.lineTo(W*.73,H*.76);x.lineTo(W*.61,H*.76);x.closePath();x.fill(); break;
    case 'prism': grad('#efe9f6','#ddd2ee');
      const pg=x.createLinearGradient(W*.35,0,W*.65,0);pg.addColorStop(0,'rgba(190,150,230,.25)');pg.addColorStop(.5,'rgba(230,190,255,.95)');pg.addColorStop(1,'rgba(150,110,210,.35)');
      x.fillStyle=pg;x.beginPath();x.moveTo(W*.44,H*.16);x.lineTo(W*.58,H*.16);x.lineTo(W*.62,H*.78);x.lineTo(W*.4,H*.78);x.closePath();x.fill();
      x.strokeStyle='rgba(255,120,200,.75)';x.lineWidth=4;x.beginPath();x.moveTo(W*.5,H*.72);x.lineTo(W*.14,H*.92);x.moveTo(W*.5,H*.72);x.lineTo(W*.88,H*.9);x.stroke();
      blobs(['rgba(255,180,230,.55)'],5); break;
    case 'gold': grad('#d9a83c','#b9822a'); blobs(['rgba(255,226,150,.8)','rgba(150,100,20,.55)','rgba(255,246,200,.7)'],20);
      x.strokeStyle='rgba(120,80,10,.35)';for(let k=0;k<8;k++){x.beginPath();x.moveTo(r()*W,0);x.lineTo(r()*W,H);x.stroke();} break;
    case 'blobs': grad('#faf6ee','#f3ecdf');
      [['#f06423',.3,.3,120],['#f2c531',.62,.24,95],['#2447b8',.72,.48,105],['#f49ac1',.42,.55,115],['#7fc8a9',.24,.72,90],['#e4572e',.66,.78,100],['#a8c8e8',.85,.3,70]].forEach(([col,fx,fy,rr])=>{
        x.fillStyle=col;x.globalAlpha=.92;x.beginPath();
        for(let a=0;a<=6.3;a+=.5){const rad=rr*(0.78+r()*.4);const px=W*fx+Math.cos(a)*rad,py=H*fy+Math.sin(a)*rad*.82;a===0?x.moveTo(px,py):x.lineTo(px,py);}
        x.closePath();x.fill();});x.globalAlpha=1; break;
  }
  grain(); return c;
}
PLATES.forEach((p,i)=>{p.canvas=makeArt(p,i);p.img=p.canvas.toDataURL('image/jpeg',.88)});

/* ---------- three.js salon: white alabaster curved pavilion ---------- */
const canvas=$('scene');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
const scene=new THREE.Scene();scene.background=new THREE.Color(0xf3f1ec);scene.fog=new THREE.Fog(0xf3f1ec,34,72);
const camera=new THREE.PerspectiveCamera(70,1,.1,140);

scene.add(new THREE.HemisphereLight(0xffffff,0xe6dcc8,1.25));
scene.add(new THREE.AmbientLight(0xfff6e8,.55));
const sun=new THREE.DirectionalLight(0xfff1da,2.0);sun.position.set(7,16,6);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-24;sun.shadow.camera.right=24;sun.shadow.camera.top=24;sun.shadow.camera.bottom=-24;scene.add(sun);
const fill=new THREE.PointLight(0xffffff,260,55);fill.position.set(0,7.5,2);scene.add(fill);

/* ---- circular curved corridor, paintings on BOTH walls ----
   The salon is a ring: an inner wall (left) and an outer wall (right)
   around one centre. The camera walks the centreline arc between them,
   so the corridor keeps bending left, paintings ahead on both sides
   grow toward the viewer and pass by — one continuous curve. */
const R_IN=17,R_OUT=27,R_CAM=22.6,STEP=.17; /* radii + radians per plate */
const arcPoint=(r,a,y)=>new THREE.Vector3(r*Math.sin(a),y,r*Math.cos(a));
const wallH=9.2;
/* left wall: outside of the inner cylinder (convex, bends away ahead) */
const innerWall=new THREE.Mesh(new THREE.CylinderGeometry(R_IN,R_IN,wallH,128,1,true),
  new THREE.MeshStandardMaterial({color:0xf7f4ee,roughness:.96}));
innerWall.position.y=wallH/2;innerWall.receiveShadow=true;scene.add(innerWall);
/* right wall: inside of the outer cylinder (concave) */
const outerWall=new THREE.Mesh(new THREE.CylinderGeometry(R_OUT,R_OUT,wallH,128,1,true),
  new THREE.MeshStandardMaterial({color:0xf8f5ef,roughness:.96,side:THREE.BackSide}));
outerWall.position.y=wallH/2;outerWall.receiveShadow=true;scene.add(outerWall);
/* pale glossy floor following the ring, soft colour reflections */
const floor=new THREE.Mesh(new THREE.CircleGeometry(R_OUT,96),new THREE.MeshStandardMaterial({color:0xf0ede5,roughness:.32,metalness:.08}));
floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
/* ceiling disc + glowing skylight ring that follows the corridor curve */
const ceil=new THREE.Mesh(new THREE.CircleGeometry(R_OUT,96),new THREE.MeshStandardMaterial({color:0xfaf7f1,roughness:1,side:THREE.DoubleSide}));
ceil.rotation.x=Math.PI/2;ceil.position.y=wallH;scene.add(ceil);
const sky=new THREE.Mesh(new THREE.RingGeometry(R_IN+2.8,R_OUT-2.8,128),
  new THREE.MeshBasicMaterial({color:0xfffdf4,side:THREE.DoubleSide}));
sky.rotation.x=Math.PI/2;sky.position.y=wallH-.04;scene.add(sky);
/* soft cove strip where walls meet the ceiling, both sides */
[R_IN+.06,R_OUT-.06].forEach(r=>{
  const cove=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.5,128,1,true),
    new THREE.MeshStandardMaterial({color:0xfdfaf3,roughness:1,side:THREE.DoubleSide}));
  cove.position.y=wallH-.25;scene.add(cove);});

/* placements: plates alternate left (inner) / right (outer) wall along
   the arc, staggered, so both walls are always in view while walking */
const PLACE=PLATES.map((p,i)=>{
  const a=i*STEP,left=i%2===0,r=left?R_IN+.38:R_OUT-.38;
  const pt=arcPoint(r,a,0);
  return{x:pt.x,z:pt.z,rot:left?a-.52:a+Math.PI+.34,pw:2.9};
});
const pickables=[];const groups=[];
function addPainting(p,i){
  const pl=PLACE[i],pw=pl.pw,ph=pw*p.h/p.w;
  const group=new THREE.Group();
  const frame=new THREE.Mesh(new THREE.BoxGeometry(pw+.14,ph+.14,.09),
    new THREE.MeshStandardMaterial({color:0xb99a6b,roughness:.45,metalness:.35}));
  frame.castShadow=false;group.add(frame);
  const tex=new THREE.CanvasTexture(p.canvas);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
  const art=new THREE.Mesh(new THREE.PlaneGeometry(pw,ph),new THREE.MeshStandardMaterial({map:tex,roughness:.9}));
  art.position.z=.055;art.userData.plate=i;group.add(art);pickables.push(art);
  /* caption under the painting, left-aligned like the original */
  const cc=document.createElement('canvas');cc.width=760;cc.height=130;const cx=cc.getContext('2d');
  cx.fillStyle='#2a2c33';cx.font='italic 500 34px Inter,sans-serif';cx.textAlign='left';
  cx.fillText(`Plate ${String(i+1).padStart(2,'0')} · ${p.artist}, ${p.title}`,4,44);
  cx.fillStyle='#8a877f';cx.font='28px Inter,sans-serif';
  cx.fillText(`${p.year} · ${p.dims.replace(' × ',' x ')}`,4,94);
  const capW=Math.max(pw,3.1);
  const cap=new THREE.Mesh(new THREE.PlaneGeometry(capW,capW*130/760),
    new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cc),transparent:true}));
  cap.position.set(-pw/2+capW/2,-ph/2-.38,.06);group.add(cap);
  group.position.set(pl.x,3.35,pl.z);group.rotation.y=pl.rot;
  scene.add(group);groups.push(group);
}
PLATES.forEach((p,i)=>addPainting(p,i));

/* camera walk along arc — momentum glide like the original salon:
   scroll/drag impart velocity, friction eases it out, camera bobs and
   leans gently with speed, paintings parallax past. pos is 0..1 across
   the plates; dest (when set) is a plate to spring-settle onto. */
let pos=0,vel=0,dest=null,look=0,lookTarget=0,mouseLook=0,auto=false,zoom=0,zoomTarget=0;
let walkDist=0,lastPlate=-1;
const clamp01=v=>Math.max(0,Math.min(PLATES.length-1,v));
const _p=new THREE.Vector3(),_l=new THREE.Vector3();
function updateCamera(){
  /* one continuous circular arc: the camera travels the corridor
     centreline and always looks further around the bend, so paintings
     on the left and right walls come forward and pass — no jumps
     between plate viewpoints, the heading turns with the curve */
  const a=-.30+pos*STEP;
  _p.copy(arcPoint(R_CAM,a,3.3));
  _l.copy(arcPoint(21.3,a+.37+look*.30,3.05));
  const speed=Math.min(1,Math.abs(vel)*6);
  const bob=Math.sin(walkDist*7)*.04*speed;
  camera.position.copy(_p);camera.position.y+=bob;
  if(zoom){const dir=_l.clone().sub(_p).normalize();camera.position.addScaledVector(dir,zoom*1.6);}
  camera.lookAt(_l.x,_l.y+bob*.5,_l.z);
  /* keep the warm fill light travelling with the visitor */
  const fp=arcPoint(R_CAM,a+.3,7.4);fill.position.copy(fp);
  const idx=Math.round(pos);
  if(idx!==lastPlate){lastPlate=idx;$('plateLabel').textContent='Plate '+String(idx+1).padStart(2,'0');}
}
function resize(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
addEventListener('resize',resize);resize();

let last=performance.now();
function tick(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;
  if(auto){
    dest=null;
    vel+=(0.22-vel)*Math.min(1,dt*1.6); /* gentle constant dolly */
    if(pos>=PLATES.length-1){pos=PLATES.length-1;vel=0;setAuto(false);}
  }else if(dest!==null){
    /* critically-damped spring onto the destination plate */
    const accel=(dest-pos)*16-vel*7.2;
    vel+=accel*dt;
    if(Math.abs(dest-pos)<.002&&Math.abs(vel)<.01){pos=dest;vel=0;dest=null;}
  }else{
    vel*=Math.exp(-2.0*dt); /* friction: long smooth glide-out */
    if(Math.abs(vel)<.00005)vel=0;
  }
  const before=pos;
  pos=clamp01(pos+vel*dt);
  if((pos===0&&vel<0)||(pos===PLATES.length-1&&vel>0))vel=0;
  walkDist+=Math.abs(pos-before);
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
function goToPlate(i){dest=clamp01(i);}
function step(d){
  const cur=dest!==null?dest:pos;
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
  vel=Math.max(-1.6,Math.min(1.6,vel+d*.0065));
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
  if(v){dest=null;if(pos>=PLATES.length-1){pos=0;vel=0;}}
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
  const dPos=-dx*.0016; /* drag left = walk forward */
  pos=clamp01(pos+dPos);
  const now=performance.now(),dt=Math.max(8,now-lastDragT)/1000;
  dragVel=dragVel*.65+(dPos/dt)*.35;lastDragT=now;
  drag={x:e.clientX,y:e.clientY};
});
function endDrag(e){
  if(!drag)return;
  const wasDrag=moved>7;drag=null;
  if(wasDrag){ /* release with inertia, unless the finger had stopped */
    vel=(performance.now()-lastDragT<90)?Math.max(-1.6,Math.min(1.6,dragVel)):0;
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
$('navNote').onclick=()=>{$('notePanel').hidden=false;$('folioPanel').hidden=true};
$('navAcquire').onclick=()=>{$('folioPanel').hidden=false;$('notePanel').hidden=true};
$('navPlates').onclick=()=>setView(true);
$('navExhibition').onclick=()=>{setView(false);$('notePanel').hidden=true;$('folioPanel').hidden=true;goToPlate(0);};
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

/* zoom: ctrl+wheel + pinch */
function setZoom(v){zoomTarget=Math.max(0,Math.min(1,v));}
let pinch=null;
canvas.addEventListener('touchmove',e=>{
  if(e.touches.length!==2)return;
  e.preventDefault();
  const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,
                     e.touches[0].clientY-e.touches[1].clientY);
  if(pinch!==null)setZoom(zoomTarget+(d-pinch)*.004);
  pinch=d;
},{passive:false});
canvas.addEventListener('touchend',()=>{pinch=null;});
