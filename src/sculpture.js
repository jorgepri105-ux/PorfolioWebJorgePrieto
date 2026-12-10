import * as THREE from "three";

const rings = 144;
const sides = 24;
const tau = Math.PI * 2;
const vector = () => new THREE.Vector3();

function createKnot() {
  const rest = Array.from({ length: rings }, (_, i) => {
    const t = i / rings * tau;
    const r = 1.24 + 0.46 * Math.cos(3 * t);
    return new THREE.Vector3(r * Math.cos(2*t), r * Math.sin(2*t), 0.6 * Math.sin(3*t));
  });
  const centers = rest.map(p => p.clone());
  const offsets = rest.map(vector);
  const target = rest.map(vector);
  const geometry = new THREE.BufferGeometry();
  const positions = new THREE.BufferAttribute(new Float32Array(rings*sides*3), 3);
  positions.setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute("position", positions);
  const colors = [], indices = [];
  const mint = new THREE.Color("#63f2cf"), violet = new THREE.Color("#aa96ff");
  for (let i=0; i<rings; i++) {
    for (let j=0; j<sides; j++) {
      const color = mint.clone().lerp(violet, 0.5 + 0.5*Math.sin(i/rings*tau + j/sides*tau));
      color.multiplyScalar(j%3 === 0 ? 1 : 0.43);
      colors.push(color.r,color.g,color.b);
      const a=i*sides+j, b=((i+1)%rings)*sides+j;
      const c=((i+1)%rings)*sides+(j+1)%sides, d=i*sides+(j+1)%sides;
      indices.push(a,d,b,d,c,b);
    }
  }
  geometry.setAttribute("color",new THREE.Float32BufferAttribute(colors,3));
  geometry.setIndex(indices);
  const tangent=vector(), normal=vector(), binormal=vector(), axis=vector(), p=vector();
  function update() {
    // Parallel transport keeps the cross section continuous through bends.
    const tangents = centers.map((_,i) => restTangents[i].subVectors(centers[(i+1)%rings],centers[(i+rings-1)%rings]).normalize());
    normal.set(0,0,1).addScaledVector(tangents[0],-tangents[0].z).normalize();
    frames[0].copy(normal);
    for(let i=1;i<=rings;i++) {
      const prev=tangents[(i-1)%rings], next=tangents[i%rings];
      axis.crossVectors(prev,next);
      if(axis.lengthSq()>1e-10) normal.applyAxisAngle(axis.normalize(),Math.acos(THREE.MathUtils.clamp(prev.dot(next),-1,1)));
      if(i<rings) frames[i].copy(normal);
    }
    const correction=Math.atan2(axis.crossVectors(normal,frames[0]).dot(tangents[0]),normal.dot(frames[0]));
    for(let i=0;i<rings;i++) {
      tangent.copy(tangents[i]); normal.copy(frames[i]).applyAxisAngle(tangent,correction*i/rings);
      binormal.crossVectors(tangent,normal);
      for(let j=0;j<sides;j++) {
        const a=tau*j/sides;
        p.copy(centers[i]).addScaledVector(normal,0.158*Math.cos(a)).addScaledVector(binormal,0.158*Math.sin(a));
        positions.setXYZ(i*sides+j,p.x,p.y,p.z);
      }
    }
    positions.needsUpdate=true;
    geometry.computeVertexNormals();
    geometry.computeBoundingSphere();
  }
  const restTangents = rest.map(vector), frames = rest.map(vector);
  update();
  return {rest,centers,offsets,target,geometry,update};
}

export function mountSculpture(canvas, controls) {
  const renderer = new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"low-power"});
  renderer.setClearColor(0,0);
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(36,1,0.1,50);
  const knot=createKnot();
  const material=new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.35,metalness:0.32});
  const mesh=new THREE.Mesh(knot.geometry,material);
  scene.add(mesh,new THREE.HemisphereLight(0xefedff,0x557882,2.1));
  for (const [color,p,power] of [[0xb7fff1,[2,3,4],3],[0xcabcff,[-3,1,1],2.2],[0x78a9ff,[0,-2,-3],3]]) {
    const light=new THREE.DirectionalLight(color,power); light.position.set(...p);scene.add(light);
  }
  const initial=()=>mesh.rotation.set(0.82,-0.25,-0.24);
  initial();
  const ray=new THREE.Raycaster(), pointer=new THREE.Vector2(),plane=new THREE.Plane();
  const planeNormal=vector(),start=vector(),delta=vector(),hoverPush=vector();
  let grab=null,hover=-1,drag=null,mode="shape",changed=false,visible=false,raf=0,last=0;
  let activePointer=null;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  function request() {if(visible && !document.hidden && !raf) raf=requestAnimationFrame(draw);}
  function resize() {
    const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.setSize(w,h,false);
    camera.aspect=w/h;camera.position.z=5.8/Math.min(1,camera.aspect);camera.updateProjectionMatrix();camera.updateMatrixWorld();request();
  }
  function locate(e) {
    const rect=canvas.getBoundingClientRect();
    pointer.set((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2);
    ray.setFromCamera(pointer,camera);
  }
  function hitRing() {
    mesh.updateMatrixWorld();
    const hit=ray.intersectObject(mesh,false)[0];
    return hit ? {index:Math.floor(hit.face.a/sides),point:hit.point} : null;
  }
  function weight(i,index,spread) {
    const d=Math.abs(i-index);return Math.exp(-(Math.min(d,rings-d)**2)/(2*spread**2));
  }
  function move(e) {
    if(activePointer!==null && activePointer!==e.pointerId)return;
    locate(e);
    if(grab) {
      if(ray.ray.intersectPlane(plane,delta)) {
        mesh.worldToLocal(delta).sub(start).clampLength(0,1.25);
        knot.target.forEach((v,i)=>v.copy(grab.base[i]).addScaledVector(delta,weight(i,grab.index,8)).clampLength(0,1.5));
      }
    } else if(drag) {
      mesh.rotation.y+=(e.clientX-drag.x)*.012;mesh.rotation.x+=(e.clientY-drag.y)*.012;
      drag={x:e.clientX,y:e.clientY};
    } else {
      const hit=mode==="shape" ? hitRing() : null;
      hover=hit?.index??-1;
      if(hit) {
        hoverPush.copy(mesh.worldToLocal(hit.point)).sub(knot.centers[hover]).normalize().multiplyScalar(.34);
        hoverPush.x+=.12;
      }
    }
    canvas.style.cursor=activePointer!==null?"grabbing":hover>=0?"grab":"move";request();
  }
  function down(e) {
    if(e.button!==0||activePointer!==null)return;
    locate(e);const hit=mode==="shape" ? hitRing() : null;
    activePointer=e.pointerId;canvas.setPointerCapture(e.pointerId);changed=true;hover=-1;
    if(hit) {
      camera.getWorldDirection(planeNormal);plane.setFromNormalAndCoplanarPoint(planeNormal,hit.point);
      start.copy(mesh.worldToLocal(hit.point.clone()));
      grab={index:hit.index,base:knot.target.map(v=>v.clone())};
    } else drag={x:e.clientX,y:e.clientY};
    canvas.style.cursor="grabbing";request();
  }
  function up(e) {
    if(e.pointerId!==activePointer)return;
    activePointer=null;grab=null;drag=null;hover=-1;canvas.style.cursor="grab";request();
  }
  function leave() {hover=-1;request();}
  function reset() {
    if(activePointer!==null && canvas.hasPointerCapture(activePointer))canvas.releasePointerCapture(activePointer);
    activePointer=null;grab=null;drag=null;hover=-1;changed=false;initial();knot.target.forEach(v=>v.set(0,0,0));request();
  }
  function key(e) {
    const turns={ArrowLeft:[0,-.15],ArrowRight:[0,.15],ArrowUp:[-.15,0],ArrowDown:[.15,0]};
    if(turns[e.key]){e.preventDefault();changed=true;mesh.rotation.x+=turns[e.key][0];mesh.rotation.y+=turns[e.key][1];request();}
  }
  const goal=vector();
  function draw(time) {
    raf=0;const dt=Math.min(.05,(time-last)/1000);last=time;
    const idle=!changed && hover<0 && !reduced.matches;
    if(idle)mesh.rotation.z+=dt*.10;
    let moving=false;
    for(let i=0;i<rings;i++) {
      goal.copy(knot.target[i]);
      if(hover>=0 && !reduced.matches)goal.addScaledVector(hoverPush,weight(i,hover,6));
      const offset=knot.offsets[i];if(offset.distanceToSquared(goal)>1e-8){
        offset.lerp(goal,reduced.matches?1:1-Math.exp(-18*Math.max(.008,dt)));moving=true;
      }
      knot.centers[i].copy(knot.rest[i]).add(offset);
    }
    if(moving)knot.update();
    renderer.render(scene,camera);if(moving||idle)request();
  }
  const events={pointerdown:down,pointermove:move,pointerup:up,pointercancel:up,lostpointercapture:up,pointerleave:leave,keydown:key};
  for(const [name,fn] of Object.entries(events))canvas.addEventListener(name,fn);
  const ro=new ResizeObserver(resize);ro.observe(canvas);
  const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;request();});io.observe(canvas);
  reduced.addEventListener("change",request);document.addEventListener("visibilitychange",request);resize();
  controls.current={reset,setMode(value){mode=value;leave();}};
  return ()=>{controls.current=null;cancelAnimationFrame(raf);io.disconnect();ro.disconnect();document.removeEventListener("visibilitychange",request);reduced.removeEventListener("change",request);for(const [name,fn] of Object.entries(events))canvas.removeEventListener(name,fn);knot.geometry.dispose();material.dispose();renderer.dispose();};
}
