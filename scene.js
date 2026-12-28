import * as THREE from "three";
const canvas=document.querySelector("#scene");const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));
const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.set(0,1.8,11);
scene.add(new THREE.AmbientLight(0xffffff,.75));const key=new THREE.DirectionalLight(0xffffff,3);key.position.set(4,6,6);scene.add(key);
const group=new THREE.Group();group.rotation.set(-.42,-.5,.06);group.position.y=-1.4;scene.add(group);
function panel(w,h,d,x,y,z,o=.16){const g=new THREE.BoxGeometry(w,h,d);const m=new THREE.Mesh(g,new THREE.MeshPhysicalMaterial({color:0xffffff,metalness:.12,roughness:.14,transparent:true,opacity:o,clearcoat:1}));m.position.set(x,y,z);m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g),new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.55})));group.add(m);return m}
panel(7.4,4.6,.18,0,0,0,.12);const panels=[panel(1.6,1,.14,-2.4,1.2,.5),panel(1.6,1,.14,-.8,1.2,.75),panel(1.6,1,.14,.8,1.2,1),panel(1.6,1,.14,2.4,1.2,1.25),panel(6.2,.72,.16,0,-1.45,.6,.28)];
let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function resize(){renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);camera.aspect=canvas.clientWidth/canvas.clientHeight;camera.updateProjectionMatrix()}addEventListener('resize',resize);resize();
function animate(t){requestAnimationFrame(animate);const hero=document.querySelector('.hero');const p=Math.min(1,Math.max(0,scrollY/Math.max(1,hero.offsetHeight-innerHeight)));group.rotation.x=-.42+p*.34+my*.1;group.rotation.y=-.5+p*.58+mx*.14;group.position.y=-1.4+p*1.5+Math.sin(t*.0008)*.07;panels.forEach((el,i)=>{const q=Math.min(1,Math.max(0,p*1.65-i*.12));el.position.z=.45+q*1.35;el.position.y=(i<4?1.2:-1.45)+q*.5});renderer.render(scene,camera)}requestAnimationFrame(animate);
