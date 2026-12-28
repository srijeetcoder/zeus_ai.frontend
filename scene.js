
import * as THREE from "three";
const canvas=document.querySelector("#three-canvas");
const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.set(0,2.4,11);camera.lookAt(0,0,0);
scene.add(new THREE.AmbientLight(0xffffff,.8));
const key=new THREE.DirectionalLight(0xffffff,3);key.position.set(4,6,6);scene.add(key);
const rim=new THREE.PointLight(0xffffff,30);rim.position.set(-5,2,4);scene.add(rim);
const group=new THREE.Group();group.rotation.set(-.48,-.55,.08);scene.add(group);
function panel(w,h,d,x,y,z,opacity=.32){
 const geo=new THREE.BoxGeometry(w,h,d);
 const mat=new THREE.MeshPhysicalMaterial({color:0xffffff,metalness:.15,roughness:.12,transparent:true,opacity,clearcoat:1});
 const mesh=new THREE.Mesh(geo,mat);mesh.position.set(x,y,z);
 const edges=new THREE.LineSegments(new THREE.EdgesGeometry(geo),new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.75}));
 mesh.add(edges);group.add(mesh);return mesh;
}
const deck=panel(6.8,4.3,.22,0,0,0,.2);
const panels=[panel(1.55,1.05,.16,-2.25,1.15,.55),panel(1.55,1.05,.16,-.75,1.15,.8),panel(1.55,1.05,.16,.75,1.15,1.05),panel(1.55,1.05,.16,2.25,1.15,1.3),panel(5.8,.72,.18,0,-1.35,.65,.42)];
const bolt=new THREE.Mesh(new THREE.OctahedronGeometry(.62),new THREE.MeshPhysicalMaterial({color:0xffffff,metalness:.7,roughness:.08,clearcoat:1}));
bolt.position.set(0,.15,1.35);bolt.scale.set(.65,1.35,.35);group.add(bolt);
let mx=0,my=0;addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
addEventListener("resize",resize);resize();
function animate(t){
 requestAnimationFrame(animate);
 const hero=document.querySelector(".hero");
 const p=Math.min(1,Math.max(0,scrollY/Math.max(1,hero.offsetHeight-innerHeight)));
 group.rotation.x=-.48+p*.42+my*.12;
 group.rotation.y=-.55+p*.72+mx*.18;
 group.position.y=-.4+p*1.1+Math.sin(t*.001)*.08;
 panels.forEach((el,i)=>{const q=Math.min(1,Math.max(0,p*1.7-i*.13));el.position.z=.45+q*1.5;el.position.y=(i<4?1.15:-1.35)+q*.55;el.rotation.x=-q*.22});
 bolt.rotation.y=t*.0012;bolt.position.z=1.35+p*1.2;
 renderer.render(scene,camera);
}
requestAnimationFrame(animate);
