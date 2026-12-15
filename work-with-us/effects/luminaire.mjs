// Original architectural luminaire: a spatial assembly, never a stock product model.
export async function mountLuminaire(host){
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 if(preference.matches||navigator.connection?.saveData)return null;
 const T=await import('../../assets/vendor/three/three.module.min.js');
 const {RoomEnvironment}=await import('../../assets/vendor/three/addons/environments/RoomEnvironment.js');
 const canvas=document.createElement('canvas');canvas.className='motion-field';canvas.setAttribute('aria-hidden','true');canvas.hidden=true;
 let renderer;
 try{renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});}catch{return null;}
 renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1.25:1.5));renderer.setClearColor(0x19191a,1);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(34,1,.1,50);camera.position.set(3.3,3.2,6.7);camera.lookAt(0,.45,0);
 const room=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer),environment=pmrem.fromScene(room,.04);scene.environment=environment.texture;scene.environmentIntensity=.7;room.dispose();pmrem.dispose();
 const metal=new T.MeshStandardMaterial({color:0x393736,metalness:.93,roughness:.25});
 const brass=new T.MeshStandardMaterial({color:0xc76639,metalness:.85,roughness:.28});
 const dark=new T.MeshStandardMaterial({color:0x111b15,metalness:.35,roughness:.55});
 const milk=new T.MeshPhysicalMaterial({color:0xffefcc,roughness:.3,metalness:0,emissive:0xffd89c,emissiveIntensity:3,clearcoat:.7,clearcoatRoughness:.2});
 const ceramic=new T.MeshStandardMaterial({color:0xdee4cf,roughness:.62});
 const root=new T.Group();root.rotation.z=-.23;scene.add(root);
 const housing=new T.Group(),circuit=new T.Group(),diffuser=new T.Group();root.add(housing,circuit,diffuser);
 const ring=(outer,inner,depth,material)=>{const shape=new T.Shape();shape.absarc(0,0,outer,0,Math.PI*2,false);const hole=new T.Path();hole.absarc(0,0,inner,0,Math.PI*2,true);shape.holes.push(hole);const geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.012,bevelThickness:.012,curveSegments:80});geo.rotateX(Math.PI/2);geo.translate(0,depth/2,0);return new T.Mesh(geo,material);};
 housing.add(ring(1.42,1.21,.19,metal));circuit.add(ring(1.35,1.24,.018,brass));diffuser.add(ring(1.36,1.25,.055,milk));
 const chips=new T.InstancedMesh(new T.BoxGeometry(.055,.022,.09),ceramic,64),matrix=new T.Matrix4(),q=new T.Quaternion();
 for(let i=0;i<64;i++){const a=i/64*Math.PI*2;q.setFromAxisAngle(new T.Vector3(0,1,0),-a);matrix.compose(new T.Vector3(Math.cos(a)*1.3,-.018,Math.sin(a)*1.3),q,new T.Vector3(1,1,1));chips.setMatrixAt(i,matrix);}circuit.add(chips);
 const wire=(a,b,radius,material)=>{const direction=new T.Vector3().subVectors(b,a);const mesh=new T.Mesh(new T.CylinderGeometry(radius,radius,direction.length(),8),material);mesh.position.copy(a).add(b).multiplyScalar(.5);mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),direction.normalize());return mesh;};
 const top=new T.Vector3(0,2.15,0);
 for(let i=0;i<3;i++){const a=i/3*Math.PI*2;housing.add(wire(new T.Vector3(Math.cos(a)*1.3,.11,Math.sin(a)*1.3),top,.006,brass));}
 const canopy=new T.Mesh(new T.CylinderGeometry(.19,.19,.09,48),metal);canopy.position.y=2.2;housing.add(canopy);
 housing.add(wire(new T.Vector3(0,2.24,0),new T.Vector3(0,3.5,0),.009,dark));
 const rim=new T.Mesh(new T.TorusGeometry(1.43,.012,8,128),brass);rim.rotation.x=Math.PI/2;rim.position.y=.09;housing.add(rim);
 const key=new T.DirectionalLight(0xeef8dc,3);key.position.set(-3,5,4);scene.add(key);
 const fill=new T.DirectionalLight(0xff7845,1.3);fill.position.set(5,1,-3);scene.add(fill);
 const spot=new T.PointLight(0xffdcaa,20,7,2);spot.position.set(0,-.6,0);scene.add(spot);
 const textureCanvas=document.createElement('canvas');textureCanvas.width=256;textureCanvas.height=256;const ctx=textureCanvas.getContext('2d'),gradient=ctx.createRadialGradient(128,128,5,128,128,120);gradient.addColorStop(0,'rgba(255,229,169,.95)');gradient.addColorStop(.55,'rgba(255,219,138,.2)');gradient.addColorStop(1,'rgba(255,219,138,0)');ctx.fillStyle=gradient;ctx.fillRect(0,0,256,256);const poolTexture=new T.CanvasTexture(textureCanvas);poolTexture.colorSpace=T.SRGBColorSpace;
 const pool=new T.Mesh(new T.PlaneGeometry(6,6),new T.MeshBasicMaterial({map:poolTexture,transparent:true,opacity:.25,depthWrite:false}));pool.rotation.x=-Math.PI/2;pool.position.y=-2.09;scene.add(pool);
 host.append(canvas);let disposed=false,visible=false,frame=0,last=0,count=0,energy=.8,targetEnergy=.8,assembly=.16,targetAssembly=1,x=0,y=0,tx=0,ty=0,lost=false;
 const render=time=>{frame=0;if(disposed||!visible||document.hidden||preference.matches||lost)return;if(time-last>31){last=time;x+=(tx-x)*.07;y+=(ty-y)*.07;energy+=(targetEnergy-energy)*.09;assembly+=(targetAssembly-assembly)*.08;
  root.rotation.y=-.35+x*.3;root.rotation.x=.08+y*.14;housing.position.y=.17+(1-assembly)*.7;circuit.position.y=.04-(1-assembly)*.25;diffuser.position.y=-.06-(1-assembly)*.95;
  milk.emissiveIntensity=.02+energy*4;spot.intensity=energy*22;pool.material.opacity=energy*.27;renderer.render(scene,camera);count++;host.dataset.renderCount=String(count);host.dataset.motionState='ready';canvas.hidden=false;
  if(Math.max(Math.abs(tx-x),Math.abs(ty-y),Math.abs(energy-targetEnergy),Math.abs(assembly-targetAssembly))<.001)return;
 }frame=requestAnimationFrame(render);};
 const stop=()=>{if(frame)cancelAnimationFrame(frame);frame=0;};const start=()=>{if(!frame&&!disposed&&visible&&!document.hidden&&!preference.matches&&!lost)frame=requestAnimationFrame(render);};
 const resize=()=>{const box=host.getBoundingClientRect();if(!box.width||!box.height)return;renderer.setSize(box.width,box.height,false);camera.aspect=box.width/box.height;camera.position.z=camera.aspect<.8?8.8:6.7;camera.lookAt(0,.45,0);camera.updateProjectionMatrix();start();};
 const sizing=new ResizeObserver(resize);sizing.observe(host);resize();const observing=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;visible?start():stop();});observing.observe(host);
 const move=event=>{if(event.pointerType==='touch')return;const r=host.getBoundingClientRect();tx=(event.clientX-r.left)/r.width-.5;ty=(event.clientY-r.top)/r.height-.5;start();};const leave=()=>{tx=ty=0;start();};host.addEventListener('pointermove',move,{passive:true});host.addEventListener('pointerleave',leave);
 const visibility=()=>document.hidden?stop():start();document.addEventListener('visibilitychange',visibility);const reduced=()=>{canvas.hidden=preference.matches;preference.matches?stop():start();};preference.addEventListener('change',reduced);
 const contextLost=event=>{event.preventDefault();lost=true;stop();canvas.hidden=true;host.dataset.motionState='fallback';};canvas.addEventListener('webglcontextlost',contextLost);
 return {setEnergy(value){targetEnergy=Math.max(0,Math.min(1,value));start();},setAssembly(value){targetAssembly=Math.max(0,Math.min(1,value));start();},dispose(){disposed=true;stop();sizing.disconnect();observing.disconnect();host.removeEventListener('pointermove',move);host.removeEventListener('pointerleave',leave);document.removeEventListener('visibilitychange',visibility);preference.removeEventListener('change',reduced);canvas.removeEventListener('webglcontextlost',contextLost);scene.traverse(object=>{object.geometry?.dispose();for(const material of Array.isArray(object.material)?object.material:[object.material])material?.dispose();});environment.texture.dispose();poolTexture.dispose();renderer.dispose();canvas.remove();host.dataset.motionState='fallback';}};
}
