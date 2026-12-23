import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// CITY DRIVE — single-floor garage and interactive Alexandria street.
const container=document.getElementById('scene-container');
const scene=new THREE.Scene();scene.background=new THREE.Color(0x91b8d5);scene.fog=new THREE.Fog(0x91b8d5,48,125);
const camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.1,300);camera.position.set(23,21,29);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;container.appendChild(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,0,2);controls.enableDamping=true;controls.dampingFactor=.06;controls.maxPolarAngle=Math.PI*.49;controls.minDistance=12;controls.maxDistance=75;
scene.add(new THREE.HemisphereLight(0xd9edff,0x65704e,2));
const sun=new THREE.DirectionalLight(0xffedcf,3);sun.position.set(-22,35,18);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-45;sun.shadow.camera.right=45;sun.shadow.camera.top=45;sun.shadow.camera.bottom=-45;scene.add(sun);
const M={};function mat(n,c,r=.82,m=0){return M[n]=new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m})}
mat('concrete',0x858b8c);mat('wall',0xc5c8c4);mat('trim',0x394a58);mat('roof',0x53616a,.7,.15);mat('road',0x30383e);mat('sidewalk',0xb9b7ac);mat('line',0xf5e9c8);mat('glass',0x8fc4d7,.25,.2);mat('darkGlass',0x243b4d,.25,.2);mat('rubber',0x17191b);mat('white',0xf1eee3);mat('black',0x252b31);mat('red',0xd94a3e);mat('yellow',0xe7b84e);mat('metal',0x77838a,.35,.65);
function B(p,n,s,pos,m,cast=true){const o=new THREE.Mesh(new THREE.BoxGeometry(...s),m);o.name=n;o.position.set(...pos);o.castShadow=cast;o.receiveShadow=true;p.add(o);return o}
function C(p,rt,rb,h,pos,m,seg=12){const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),m);o.position.set(...pos);o.castShadow=true;p.add(o);return o}
function ground(w,d,color,y=-.22){const o=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshStandardMaterial({color,roughness:1}));o.rotation.x=-Math.PI/2;o.position.y=y;o.receiveShadow=true;scene.add(o)}
function texture(text,bg='#263746',fg='#f4c16d'){const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,512,128);x.fillStyle=fg;x.font='bold 48px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(text,256,66);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
// Street and sidewalks.
ground(150,130,0x6d875d);B(scene,'road',[100,.16,12],[0,-.08,13],M.road);B(scene,'sidewalk-front',[100,.28,2],[0,.02,6],M.sidewalk);B(scene,'sidewalk-back',[100,.28,2],[0,.02,20],M.sidewalk);B(scene,'driveway',[34,.12,9],[-5,-.09,3],M.concrete);
for(let x=-46;x<48;x+=8)B(scene,'lane-dash',[4.2,.025,.16],[x,.012,13],M.line,false);B(scene,'stop-line',[.18,.03,7],[10,.02,13],M.line,false);for(let i=0;i<7;i++)B(scene,'crosswalk',[.75,.035,5],[12+i*1.05,.025,13],M.white,false);
// Single-floor open garage and canopy roof.
const garage=new THREE.Group();garage.position.set(-7,0,-5);garage.scale.set(1.25,1.12,1.25);scene.add(garage);
B(garage,'floor',[23,.28,17],[0,.02,0],M.concrete);B(garage,'back-wall',[23,5.2,.45],[0,2.65,-8.25],M.wall);B(garage,'left-wall',[.45,5.2,17],[-11.25,2.65,0],M.wall);B(garage,'right-wall',[.45,5.2,17],[11.25,2.65,0],M.wall);
B(garage,'front-beam',[23,.65,.55],[0,5,8.25],M.trim);B(garage,'back-beam',[23,.4,.45],[0,5,-8.25],M.trim);B(garage,'roof-left',[8,.32,17],[-7.5,5.25,0],M.roof);B(garage,'roof-right',[8,.32,17],[7.5,5.25,0],M.roof);B(garage,'roof-beam',[7,.22,17],[0,5.25,0],M.trim);
for(const x of [-10.5,-3.7,3.7,10.5])B(garage,'column',[.48,5,.48],[x,2.5,7.8],M.white);for(const x of [-10.5,0,10.5])B(garage,'back-column',[.48,5,.48],[x,2.5,-7.8],M.white);
B(garage,'sign-board',[7.2,1.25,.18],[0,4.15,8.57],M.trim);const gs=new THREE.Mesh(new THREE.PlaneGeometry(6.8,1.05),new THREE.MeshBasicMaterial({map:texture('CITY PARKING')}));gs.position.set(-7,4.15,8.68);garage.add(gs);
for(const x of [-7,0,7]){const l=new THREE.PointLight(0xffd89a,14,11);l.position.set(x,4.5,1);garage.add(l)}
// Eight numbered parking bays.
const slots=[];for(let r=0;r<2;r++)for(let c=0;c<4;c++){const x=-8.7+c*5.8,z=r===0?-5:1.2,g=new THREE.Group();g.position.set(x,0,z);garage.add(g);for(const sx of [-2.2,2.2])B(g,'bay-side',[.11,.035,4.4],[sx,.025,0],M.line,false);for(const sz of [-2.2,2.2])B(g,'bay-end',[4.4,.035,.11],[0,.025,sz],M.line,false);const n=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.7),new THREE.MeshBasicMaterial({map:texture(String(r*4+c+1),'#858b8c','#fff5d8')}));n.rotation.x=-Math.PI/2;n.position.y=.04;g.add(n);slots.push({x:-7+x,z:-5+z})}
// Cars are made from boxes/cylinders; local +Z is forward.
const specs=[['Amber GT','Sport Coupe',0xd84a35,-15.7,-9.8,0],['Ocean S','Luxury Sedan',0x287ca7,-9.9,-9.8,1],['Sunrise Mini','City Hatchback',0xe4b34d,-4.1,-9.8,2],['Forest X','Urban SUV',0x57805b,1.7,-9.8,3],['Pearl Classic','Classic Coupe',0xe5e2d8,-15.7,-3.6,4]];
const cars=[];function makeCar(s,i){const root=new THREE.Group();root.position.set(s[3],0,s[4]);root.userData={name:s[0],type:s[1],color:s[2],index:i,isCar:true,speed:0};scene.add(root);const paint=new THREE.MeshStandardMaterial({color:s[2],metalness:.35,roughness:.28});const cabinGlass=new THREE.MeshStandardMaterial({color:0x9bcddd,metalness:.05,roughness:.18,transparent:true,opacity:.12,depthWrite:false});const clearGlass=new THREE.MeshStandardMaterial({color:0xc5e8f5,metalness:0,roughness:.08,transparent:true,opacity:.08,depthWrite:false});B(root,'body',[2.15,.62,4.05],[0,.72,0],paint);B(root,'hood',[2.08,.18,1.15],[0,1.05,1.28],paint);B(root,'cabin',[1.68,.78,1.85],[0,1.34,-.18],cabinGlass);B(root,'windshield',[1.55,.62,.08],[0,1.36,.77],clearGlass);B(root,'rear-window',[1.52,.58,.08],[0,1.36,-1.1],clearGlass);B(root,'roof',[1.72,.12,1.35],[0,1.77,-.18],paint);const wheels=[];for(const side of [-1,1])for(const z of [-1.3,1.3]){const w=C(root,.43,.43,.24,[side*1.08,.48,z],M.rubber,16);w.rotation.z=Math.PI/2;wheels.push(w);const h=C(root,.2,.2,.255,[side*1.08,.48,z],M.metal);h.rotation.z=Math.PI/2}for(const x of [-.72,.72]){B(root,'headlight',[.48,.18,.07],[x,.83,2.04],new THREE.MeshStandardMaterial({color:0xfff0c1,emissive:0x8c6b30,emissiveIntensity:.35}));B(root,'taillight',[.48,.18,.07],[x,.83,-2.04],M.red)}B(root,'front-bumper',[2.1,.2,.18],[0,.48,2.05],M.black);B(root,'rear-bumper',[2.1,.2,.18],[0,.48,-2.05],M.black);root.userData.wheels=wheels;cars.push(root)}
specs.forEach(makeCar);
// City buildings with windows and shop signs.
function building(x,z,w,d,h,color,name){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);B(g,'building',[w,h,d],[0,h/2,0],new THREE.MeshStandardMaterial({color,roughness:.88}));B(g,'roof-edge',[w+.3,.28,d+.3],[0,h+.12,0],M.trim);const rows=Math.floor(h/2.3),cols=Math.max(2,Math.floor(w/2.3));for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const wx=-w/2+(c+.5)*w/cols,wy=1.2+r*2;if(wy<h-.7){B(g,'window',[.85,.95,.06],[wx,wy,d/2+.04],M.glass,false);B(g,'frame',[.95,1.05,.07],[wx,wy,d/2+.01],M.white,false)}}const sign=new THREE.Mesh(new THREE.PlaneGeometry(Math.min(w-1,7),1),new THREE.MeshBasicMaterial({map:texture(name,'#344b58','#f7d28e')}));sign.position.set(0,Math.min(h-1,5),d/2+.1);g.add(sign)}
building(-25,0,9,9,11,0xd6b99a,'MARKET');building(-34,14,10,10,15,0xc6d0d1,'CAFE');building(26,-1,10,10,13,0xd1c6b2,'CITY HOTEL');building(37,13,9,9,10,0xb7c8b8,'MINI MART');building(-22,30,13,9,9,0xd5c9b8,'RESIDENCE');building(24,31,14,10,12,0xbfc9d7,'APARTMENTS');

// TAB Software local-brand shop: storefront and a visible furnished interior.
const tabShop=new THREE.Group();tabShop.position.set(14,0,-5);scene.add(tabShop);
const shopWall=new THREE.MeshStandardMaterial({color:0x1769aa,roughness:.8});
const shopAccent=new THREE.MeshStandardMaterial({color:0xe8b85b,metalness:.25,roughness:.4});
const shopGlass=new THREE.MeshStandardMaterial({color:0x9ed5e5,transparent:true,opacity:.28,roughness:.15,depthWrite:false});
B(tabShop,'building',[10,.25,8],[0,.13,0],M.concrete);
B(tabShop,'building',[10,5,.35],[0,2.65,-4],shopWall);
B(tabShop,'building',[.35,5,8],[-4.82,2.65,0],shopWall);
B(tabShop,'building',[.35,5,8],[4.82,2.65,0],shopWall);
B(tabShop,'building',[10,.35,8],[0,5.15,0],M.trim);
B(tabShop,'shop-window',[3.05,2.65,.1],[-2.65,2.05,4.05],shopGlass);
B(tabShop,'shop-window',[3.05,2.65,.1],[2.65,2.05,4.05],shopGlass);
B(tabShop,'shop-door',[1.45,3.15,.12],[0,1.72,4.08],M.darkGlass);
B(tabShop,'shop-door-handle',[.07,.65,.08],[.48,1.7,4.18],shopAccent);
B(tabShop,'shop-sign',[8.3,1.15,.2],[0,4.35,4.22],shopAccent);
const tabSign=new THREE.Mesh(new THREE.PlaneGeometry(7.9,.86),new THREE.MeshBasicMaterial({map:texture('TAB SOFTWARE','#172b46','#f4c16d')}));
tabSign.position.set(0,4.35,4.34);tabShop.add(tabSign);
B(tabShop,'shop-counter',[5.8,.95,1.05],[0,.65,-1.25],shopAccent);
for(const x of [-3.5,3.5]){B(tabShop,'shop-shelf',[1.25,2.1,.55],[x,1.25,-2.8],M.trim);for(let y=.55;y<2;y+=.55)B(tabShop,'shop-shelf-line',[1.3,.07,.62],[x,y,-2.48],shopAccent)}
const shopGlow=new THREE.PointLight(0xffd99a,18,14);shopGlow.position.set(0,4,-.5);tabShop.add(shopGlow);
// Street name sign.
C(scene,.07,.07,3.8,[6.8,1.9,7.1],M.metal);B(scene,'street-sign',[4.8,.85,.14],[6.8,3.45,7.1],M.trim);const street=new THREE.Mesh(new THREE.PlaneGeometry(4.5,.63),new THREE.MeshBasicMaterial({map:texture('EL GEISH STREET','#234c42','#f5f1d8')}));street.position.set(6.8,3.45,7.19);scene.add(street);
// Trees, streetlights, clouds.
function tree(x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);scene.add(g);C(g,.22,.32,2.3,[0,1.15,0],new THREE.MeshStandardMaterial({color:0x76553a}),8);const leaves=new THREE.MeshStandardMaterial({color:0x47764a});for(const p of [[0,2.8,0],[-.55,2.5,.15],[.55,2.45,-.1],[0,3.4,.1]]){const o=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),leaves);o.position.set(...p);o.scale.set(1,.9,.9);o.castShadow=true;g.add(o)}}[[-43,4,1.2],[-40,23,1],[-30,28,1.1],[-17,27,.9],[17,28,1.1],[32,26,1.1],[44,6,1.2],[43,24,.9],[-3,27,1],[12,28,.9],[-44,-9,1]].forEach(p=>tree(...p));
function lamp(x,z){C(scene,.12,.18,4.8,[x,2.4,z],M.metal,10);B(scene,'lamp-arm',[1.4,.12,.12],[x+.55,4.65,z],M.metal);B(scene,'lamp-head',[.7,.16,.38],[x+1.05,4.58,z],M.yellow);const l=new THREE.PointLight(0xffd79a,3,10);l.position.set(x+1.05,4.3,z);scene.add(l)}[-38,-18,4,23,43].forEach(x=>{lamp(x,7);lamp(x,21)});
function cloud(x,y,z,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);scene.add(g);for(const [a,b,c,r] of [[0,0,0,1],[-1.1,-.1,0,.75],[.9,.05,.1,.8],[.2,.45,0,.7]]){const o=new THREE.Mesh(new THREE.SphereGeometry(1,14,12),new THREE.MeshStandardMaterial({color:0xffffff}));o.position.set(a,b,c);o.scale.set(r,.55*r,.55*r);g.add(o)}return g}const clouds=[cloud(-25,24,-25,2.4),cloud(5,29,-35,2),cloud(34,25,-20,2.3),cloud(-42,27,10,1.8)];
// Traffic light changes red / amber / green.
const signal=new THREE.Group();signal.position.set(15,0,7);scene.add(signal);C(signal,.12,.16,5.2,[0,2.6,0],M.metal,10);B(signal,'traffic-box',[.75,2.15,.55],[0,4,0],M.black);const bulbs=[];[0xe84136,0xf2bd42,0x35c879].forEach((c,i)=>{const o=new THREE.Mesh(new THREE.CircleGeometry(.23,20),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:i===0?1:.2}));o.position.set(0,4.68-i*.68,.29);signal.add(o);bulbs.push(o)});let phase=0,phaseTime=0;
function brandShirtTexture(){const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');x.clearRect(0,0,512,256);x.fillStyle='#ffffff';x.font='900 112px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('TAB',256,132);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
const tabShirtLogo=brandShirtTexture();
function person(x,z,color){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const shirt=new THREE.MeshStandardMaterial({color,map:tabShirtLogo,transparent:true,roughness:.78}),pants=new THREE.MeshStandardMaterial({color:0x34445b}),skin=new THREE.MeshStandardMaterial({color:0xc98f69});C(g,.24,.28,.85,[0,1.05,0],shirt,10);const head=new THREE.Mesh(new THREE.SphereGeometry(.23,12,10),skin);head.position.y=1.62;g.add(head);for(const side of [-1,1]){C(g,.09,.11,.75,[side*.14,.38,0],pants,8);C(g,.075,.09,.7,[side*.34,1.05,0],shirt,8)}g.userData.base=x;g.userData.t=Math.random()*6;return g}const people=[person(10.2,5.8,0xd45b45),person(12,5.8,0x426f9c),person(19.5,20.7,0xe1ae48),person(22,20.7,0x8c6ab0),person(-1,20.7,0xb85d69)];
// Select cars by clicking the 3D model or the vehicle list.
let selected=null,driving=null,driveIntent=null;const ray=new THREE.Raycaster(),pointer=new THREE.Vector2(),keys=new Set();let toastTimeout;
function toast(msg){const el=document.getElementById('toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>el.classList.remove('show'),2200)}
function renderList(){const list=document.getElementById('vehicle-list');list.innerHTML='';cars.forEach(car=>{const b=document.createElement('button');b.className='vehicle-item'+(car===selected?' active':'');const color=car.userData.color.toString(16).padStart(6,'0');b.innerHTML='<span class="car-swatch" style="background:#'+color+'"></span><span class="vehicle-meta"><strong>'+car.userData.name+'</strong><small>'+car.userData.type+'</small></span><span class="vehicle-state">'+(car===driving?'DRIVING':'READY')+'</span>';b.onclick=()=>select(car);list.appendChild(b)});document.getElementById('vehicle-count').textContent=cars.length;document.getElementById('vehicle-count-badge').textContent=String(cars.length).padStart(2,'0');document.getElementById('selected-name').textContent=selected?selected.userData.name:'No vehicle selected';document.getElementById('selected-status').textContent=driving?'You are driving this vehicle':selected?'Selected • ready to drive':'Click a car in the scene or list';document.getElementById('drive-btn').disabled=!selected||!!driving;document.getElementById('drive-btn').textContent=driveIntent?(driveIntent==='enter'?'▶ START ENTERING GARAGE':'▶ START EXITING GARAGE'):'▶ START DRIVING';document.getElementById('exit-btn').hidden=!driving;document.getElementById('drive-hud').hidden=!driving}
function select(car){if(driving&&car!==driving){toast('Exit your current vehicle first (E).');return}selected=car;renderList();toast(car.userData.name+' selected')}
function findCar(o){while(o){if(o.userData?.isCar)return o;o=o.parent}return null}
renderer.domElement.addEventListener('pointerdown',e=>{if(e.button!==0)return;const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);const hits=ray.intersectObjects(cars,true);if(hits.length){const car=findCar(hits[0].object);if(car)select(car)}});
function openDriveChoice(){if(driving)return;document.getElementById('drive-choice').hidden=false}
function chooseDriveIntent(intent){driveIntent=intent;document.getElementById('drive-choice').hidden=true;if(!selected){toast('Choose a vehicle from the list first.');renderList();return}startDrive()}
function startDrive(){if(!selected||driving){if(!selected)toast('Select a vehicle first.');return}driving=selected;driving.userData.speed=0;
  if(driveIntent==='enter'){driving.position.set(-7,0,14.5);driving.rotation.y=Math.PI;toast('Drive forward to enter the garage.')}
  else {driving.position.set(-7,0,3.4);driving.rotation.y=0;toast('Drive forward to exit the garage.')}
  lookYaw=0;lookPitch=0;draggingLook=false;
  // Place the camera just behind the windshield, at driver's eye height.
  cameraPosition.copy(driving.localToWorld(new THREE.Vector3(0,1.48,.48)));
  camera.position.copy(cameraPosition);
  const initialTarget=driving.localToWorld(new THREE.Vector3(0,1.48,12));camera.lookAt(initialTarget);
  controls.enabled=false;document.getElementById('hud-message').textContent=driveIntent==='enter'?'Entering garage':'Leaving garage';renderList()}
function exitDrive(){if(!driving)return;driving.userData.speed=0;driving=null;driveIntent=null;draggingLook=false;lookYaw=0;lookPitch=0;controls.enabled=true;camera.position.set(23,21,29);controls.target.set(0,0,2);controls.update();renderList();toast('You exited the vehicle')}
document.getElementById('drive-btn').onclick=openDriveChoice;
document.getElementById('enter-garage').onclick=()=>chooseDriveIntent('enter');
document.getElementById('leave-garage').onclick=()=>chooseDriveIntent('exit');
document.getElementById('cancel-drive-choice').onclick=()=>{document.getElementById('drive-choice').hidden=true};
document.getElementById('drive-choice').addEventListener('click',e=>{if(e.target.id==='drive-choice')document.getElementById('drive-choice').hidden=true});
document.getElementById('exit-btn').onclick=exitDrive;
document.getElementById('camera-btn').onclick=()=>{if(driving){lookYaw=0;lookPitch=0;toast('Driver view centered')}else{camera.position.set(23,21,29);controls.target.set(0,0,2);controls.update()}};
document.getElementById('minimize-controls').onclick=e=>{const card=document.getElementById('controls-card'),hide=card.classList.toggle('collapsed');card.querySelector('.controls-grid').style.display=hide?'none':'grid';card.querySelector('.hint').style.display=hide?'none':'block';e.currentTarget.textContent=hide?'+':'−'};
window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();if(k==='e'&&driving){exitDrive();return}keys.add(k)});
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>keys.clear());
const clock=new THREE.Clock();
// First-person driver camera: automatic follow with optional mouse-look.
const cameraPosition=new THREE.Vector3(),cameraTarget=new THREE.Vector3(),cameraDesired=new THREE.Vector3(),targetDesired=new THREE.Vector3();
let lookYaw=0,lookPitch=0,draggingLook=false,lastPointerX=0,lastPointerY=0;
renderer.domElement.addEventListener('pointerdown',e=>{if(!driving||e.button!==0)return;draggingLook=true;lastPointerX=e.clientX;lastPointerY=e.clientY;renderer.domElement.setPointerCapture?.(e.pointerId)});
renderer.domElement.addEventListener('pointermove',e=>{if(!draggingLook||!driving)return;const dx=e.clientX-lastPointerX,dy=e.clientY-lastPointerY;lastPointerX=e.clientX;lastPointerY=e.clientY;lookYaw=THREE.MathUtils.clamp(lookYaw-dx*.0035,-1.15,1.15);lookPitch=THREE.MathUtils.clamp(lookPitch-dy*.0025,-.42,.38)});
renderer.domElement.addEventListener('pointerup',()=>draggingLook=false);
renderer.domElement.addEventListener('pointercancel',()=>draggingLook=false);
renderer.domElement.addEventListener('lostpointercapture',()=>draggingLook=false);
// Collision system: solid garage walls/columns and city buildings.
scene.updateMatrixWorld(true);
const solidBoxes=[];
scene.traverse(o=>{
  if(!o.isMesh)return;
  if(['back-wall','left-wall','right-wall','column','back-column','building'].includes(o.name)){
    const box=new THREE.Box3().setFromObject(o);
    solidBoxes.push({minX:box.min.x,maxX:box.max.x,minZ:box.min.z,maxZ:box.max.z});
  }
});
function blockedAt(x,z,car){
  // Approximate the vehicle footprint with a conservative rectangle.
  const rx=1.18,rz=2.12;
  for(const b of solidBoxes){
    const nearX=THREE.MathUtils.clamp(x,b.minX,b.maxX);
    const nearZ=THREE.MathUtils.clamp(z,b.minZ,b.maxZ);
    const dx=(x-nearX)/rx,dz=(z-nearZ)/rz;
    if(dx*dx+dz*dz<1)return true;
  }
  // People are moving obstacles.
  for(const p of people){
    const dx=x-p.position.x,dz=z-p.position.z;
    if((dx*dx)/(1.65*1.65)+(dz*dz)/(2.35*2.35)<1)return true;
  }
  // Parked / other vehicles are solid too.
  for(const other of cars){
    if(other===car)continue;
    const dx=x-other.position.x,dz=z-other.position.z;
    if((dx*dx)/(2.35*2.35)+(dz*dz)/(3.15*3.15)<1)return true;
  }
  return false;
}
function drive(dt){if(!driving)return;const d=driving.userData,go=keys.has('w')||keys.has('arrowup'),back=keys.has('s')||keys.has('arrowdown'),left=keys.has('a')||keys.has('arrowleft'),right=keys.has('d')||keys.has('arrowright'),brake=keys.has(' ');if(brake)d.speed*=Math.max(0,1-dt*7.5);else if(go)d.speed=Math.min(12.5,d.speed+10.5*dt);else if(back)d.speed=Math.max(-5.5,d.speed-10.5*dt);else d.speed*=Math.max(0,1-dt*1.4);if(Math.abs(d.speed)<.025)d.speed=0;const steer=(right?1:0)-(left?1:0);if(Math.abs(d.speed)>.15)driving.rotation.y-=steer*dt*1.65*Math.min(1,Math.abs(d.speed)/3);const moveX=Math.sin(driving.rotation.y)*d.speed*dt,moveZ=Math.cos(driving.rotation.y)*d.speed*dt;
if(phase===0&&driving.position.x>8&&driving.position.x<21&&driving.position.z<11.5&&driving.position.z+moveZ>=11.5&&moveZ>0){d.speed=0;toast('RED LIGHT — wait for green.')}
const nextX=THREE.MathUtils.clamp(driving.position.x+moveX,-46,46);
const nextZ=THREE.MathUtils.clamp(driving.position.z+moveZ,-19,25);
let hit=false;
// Resolve each axis separately so the car can slide along a wall.
if(!blockedAt(nextX,driving.position.z,driving))driving.position.x=nextX;else if(Math.abs(moveX)>.001)hit=true;
if(!blockedAt(driving.position.x,nextZ,driving))driving.position.z=nextZ;else if(Math.abs(moveZ)>.001)hit=true;
if(hit){d.speed=0;toast('Obstacle ahead — movement blocked.');}d.wheels.forEach(w=>w.rotation.x+=d.speed*dt*1.9);document.getElementById('speed-value').textContent=Math.round(Math.abs(d.speed)*3.6);document.getElementById('gear-value').textContent=d.speed<-.1?'R':Math.abs(d.speed)<.1?'P':'D';document.getElementById('hud-message').textContent=brake?'Braking':(phase===0&&driving.position.x>8&&driving.position.x<21&&driving.position.z<11.5?'Red light — stop':Math.abs(d.speed)<.1?'Vehicle stopped':'Drive carefully');// Smoothly keep the camera inside the cabin, looking ahead along the car's heading.
const yaw=driving.rotation.y+lookYaw;
cameraDesired.copy(driving.localToWorld(new THREE.Vector3(0,1.48,.48)));
const forward=new THREE.Vector3(Math.sin(yaw),Math.sin(lookPitch),Math.cos(yaw)).normalize();
targetDesired.copy(cameraDesired).add(forward.multiplyScalar(12));
camera.position.lerp(cameraDesired,1-Math.exp(-12*dt));
cameraTarget.lerp(targetDesired,1-Math.exp(-12*dt));camera.lookAt(cameraTarget)}
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);drive(dt);phaseTime+=dt;if(phaseTime>(phase===1?2:6)){phaseTime=0;phase=(phase+1)%3}bulbs.forEach((b,i)=>b.material.opacity=i===phase?1:.2);people.forEach((p,i)=>{p.userData.t+=dt*(.8+i*.08);p.position.x=p.userData.base+Math.sin(p.userData.t)*.45;p.rotation.y=Math.sin(p.userData.t)>0?Math.PI/2:-Math.PI/2});clouds.forEach((c,i)=>{c.position.x+=dt*(.15+i*.025);if(c.position.x>55)c.position.x=-55});if(!driving)controls.update();renderer.render(scene,camera)}
renderList();animate();window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});setTimeout(()=>document.getElementById('loading-screen').classList.add('done'),900);