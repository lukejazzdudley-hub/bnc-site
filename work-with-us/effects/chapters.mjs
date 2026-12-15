// The page itself is the timeline. Nothing here loops or intercepts scrolling.
export function chapters(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const glass=document.querySelector('.pour'),light=document.querySelector('.conduit'),portrait=document.querySelector('.exposure');
 const scene=(glass||light||portrait)?.parentElement;
 if(!scene)return;
 const clamp=n=>Math.max(0,Math.min(1,n));
 const elements=[];
 const track=(node,paint)=>{if(node)elements.push([node,paint]);};
 if(glass){
  track(glass.querySelector('svg'),p=>'rotate('+(-95*p)+'deg)');
  track(glass.querySelector('img'),p=>'rotate('+(48*p)+'deg)');
  track(scene.querySelector('h1 span'),p=>'translateX('+(-9*p)+'vw)');
  track(scene.querySelector('h1 span+span'),p=>'translateX('+(12*p)+'vw)');
 }
 if(light){
  for(const layer of light.querySelectorAll('img,svg'))track(layer,p=>'scale('+(1+.28*p)+')');
  scene.querySelectorAll('h1>span').forEach((line,i)=>track(line,p=>'translateX('+(-p*(i+1)*6)+'vw)'));
 }
 if(portrait){
  track(portrait.querySelector('img'),p=>'rotate('+(-25*p)+'deg)');
  portrait.querySelectorAll('use').forEach((layer,i)=>{
   const angle=-4.8*(i+1);
   layer.style.transformOrigin='583px 814px';
   track(layer,p=>'rotate('+(angle+(1-Math.pow(1-p,4))*(-25-angle))+'deg)');
  });
  track(scene.querySelector('h1 i'),p=>'translateX('+(p*13)+'vw)');
 }
 const path=light?.querySelector('path');
 let frame=0;
 const draw=()=>{
  frame=0;
  const box=scene.getBoundingClientRect();
  const p=reduced.matches?0:clamp(-box.top/box.height);
  for(const [node,paint] of elements)node.style.transform=paint(p);
  if(path)path.style.strokeDashoffset=String(p);
 };
 const request=()=>{if(!frame)frame=requestAnimationFrame(draw);};
 addEventListener('scroll',request,{passive:true});
 addEventListener('resize',request);
 reduced.addEventListener('change',request);
 draw();
 if(reduced.matches||!window.Motion)return;
 const {animate}=window.Motion;
 const ease=[.19,.83,.22,1];
 if(glass){
  glass.animate([{rotate:'-54deg'},{rotate:'0deg'}],{duration:1450,easing:'cubic-bezier(.19,.83,.22,1)'});
  animate(scene.querySelector('h1'),{clipPath:['inset(0 100% 0 0)','inset(0 0% 0 0)']},{duration:1.1,ease});
 }
 if(light){
  animate(path,{strokeDashoffset:[1,0],opacity:[1,1,.3]},{duration:1.65,ease:[.5,0,.2,1]});
  animate(light.querySelector('img'),{filter:['brightness(.14)','brightness(1)']},{duration:1.3,ease,delay:.15});
 }
 if(portrait){
  portrait.animate([{rotate:'-25deg'},{rotate:'0deg'}],{duration:1450,easing:'cubic-bezier(.22,.85,.19,1)'});
  portrait.querySelectorAll('use').forEach((node,i)=>animate(node,{opacity:[0,.11]},{duration:.48,delay:.1+i*.085,ease}));
 }
}
