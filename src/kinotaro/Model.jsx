import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from '../../vendor/three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from '../../vendor/three/examples/jsm/controls/OrbitControls.js';
import { cards, mod, src } from './data';
import { cx } from './styles';

export default function Model({hero=false,index=0}) {
 const host=useRef(null), state=useRef({index}); state.current.index=index;
 useEffect(()=>{
  const el=host.current; if(!el)return; let renderer,frame,closed=false;
  try {renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});} catch(e) {el.dataset.failed='true'; return;}
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.setClearColor(0,0); el.appendChild(renderer.domElement);
  const scene=new THREE.Scene(); const camera=new THREE.PerspectiveCamera(35,1,.01,100); camera.position.set(0,0,hero?4.6:5.7);
  scene.add(new THREE.HemisphereLight(0xffffff,0xffffff,2.1)); const sun=new THREE.DirectionalLight(0xffffff,1); sun.position.set(2,3,5); scene.add(sun);
  const loader=new GLTFLoader(); let controls, heroModel=null, dragging=false; const groups=[];
  if(hero){controls=new OrbitControls(camera,renderer.domElement); controls.cursorStyle='grab'; controls.enablePan=false; controls.enableZoom=false; controls.enableDamping=true; controls.addEventListener('start',()=>{dragging=true}); controls.addEventListener('end',()=>{dragging=false}); loader.load(src('Kinotaro-Spirited-Away.glb'),g=>{if(closed)return; const obj=g.scene; let box=new THREE.Box3().setFromObject(obj),size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3()); const wrap=new THREE.Group(); obj.position.sub(center); wrap.add(obj); wrap.scale.setScalar(2.25/Math.max(size.x,size.y,size.z)); heroModel=wrap; scene.add(wrap);});}
  else {
   cards.forEach(([,file],i)=>loader.load(src(file),g=>{if(closed)return; const obj=g.scene; const box=new THREE.Box3().setFromObject(obj),size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3()); obj.position.sub(center); const materials=[];obj.traverse(child=>{if(!child.material)return;for(const m of (Array.isArray(child.material)?child.material:[child.material])){m.transparent=true;materials.push({material:m,opacity:m.opacity});}}); const turn=new THREE.Group();turn.add(obj);turn.scale.setScalar(2.55/Math.max(size.y,size.x));const place=new THREE.Group();place.add(turn);place.visible=false;place.userData={turn,i,rotation:0,materials};groups.push(place);scene.add(place);}));
  }
  const resize=()=>{let w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;if(!hero)camera.position.z=Math.max(5.7, 7.5/camera.aspect);camera.updateProjectionMatrix();}; const ro=new ResizeObserver(resize);ro.observe(el);resize();
  let previous=0, renderedIndex=state.current.index, transition=null; const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const distance=(i,center)=>mod(i-center+5,10)-5;
  const tick=(ms)=>{
   if(closed)return;
   const delta=previous?Math.min((ms-previous)/1000,.05):0;previous=ms;
   if(heroModel&&!dragging&&!reduced.matches)heroModel.rotation.y+=delta*.22;
   if(renderedIndex!==state.current.index){
    const from=renderedIndex,to=state.current.index;
    const starts=new Map();
    for(const group of groups){
     const oldDistance=distance(group.userData.i,from),newDistance=distance(group.userData.i,to);
     if(group.visible) starts.set(group.userData.i,{x:group.position.x,z:group.position.z,opacity:group.userData.fade??1});
     else if(Math.abs(newDistance)<=1) starts.set(group.userData.i,{x:Math.sign(newDistance||oldDistance)*4.3,z:-.7,opacity:0});
    }
    transition={from,to,starts,start:ms};renderedIndex=to;
   }
   const progress=transition?(reduced.matches?1:Math.min((ms-transition.start)/650,1)):1;
   const ease=1-Math.pow(1-progress,3);
   for(const group of groups){
    const d=distance(group.userData.i,renderedIndex);
    const start=transition?.starts.get(group.userData.i);
    group.visible=Math.abs(d)<=1||!!start&&progress<1;
    if(!group.visible)continue;
    const targetX=Math.max(-2,Math.min(2,d))*2.15,targetZ=d===0?0:-.7;
    group.position.x=start?start.x+(targetX-start.x)*ease:targetX;
    group.position.z=start?start.z+(targetZ-start.z)*ease:targetZ;
    const opacity=start?start.opacity+((Math.abs(d)<=1?1:0)-start.opacity)*ease:1;
    group.userData.fade=opacity;
    for(const entry of group.userData.materials)entry.material.opacity=entry.opacity*opacity;
   }
   if(transition&&progress>=1)transition=null;
   controls?.update();renderer.render(scene,camera);frame=requestAnimationFrame(tick);
  }; frame=requestAnimationFrame(tick);
  return ()=>{closed=true;cancelAnimationFrame(frame);ro.disconnect();controls?.dispose();scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose());}});renderer.dispose();renderer.domElement.remove();};
 },[hero]);return <div ref={host} className={cx('kt-model '+(hero?'kt-hero-model':'kt-card-model'))} role="img" aria-label={hero?'Вращаемая 3D-модель карт':'Карусель 3D-карт'}/>;
}
