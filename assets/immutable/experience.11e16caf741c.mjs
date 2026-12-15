const study=document.querySelector('[data-design-comparison]');
if(study){
 const range=document.querySelector('#design-reveal');
 const update=()=>{study.style.setProperty('--reveal',`${range.value}%`);range.setAttribute('aria-valuetext',`${range.value}% art-directed execution`);};
 range.addEventListener('input',update);study.dataset.ready='true';update();
}
const showcase=document.querySelector('[data-project-switcher]');
if(showcase){
 const projects={wine:{name:'Harbour & Vine',slug:'harbour-and-vine',image:'harbour-wine.webp',alt:'Original candlelit wine-bar imagery for the Harbour and Vine fictional concept'},volt:{name:'Volt & Co.',slug:'volt-and-co',image:'volt-light-v2.webp',alt:'Original architectural lighting imagery for the Volt and Co fictional concept'},physio:{name:'Still Room',slug:'still-room',image:'still-human-v2.webp',alt:'Movement session for the Still Room fictional concept'}};
 const host=showcase.querySelector('[data-showcase-field]');let field=null;
 let starting=false;
 const startField=async()=>{if(field||starting)return;starting=true;const {imageField}=await import('/work-with-us/effects/field.mjs');field=await imageField(host,{mode:1});};
 showcase.addEventListener('pointerenter',startField,{once:true});showcase.addEventListener('focusin',startField,{once:true});
 showcase.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{
  const key=button.dataset.project,project=projects[key],src='/assets/studio/'+project.image;
  showcase.dataset.active=key;showcase.querySelectorAll('[data-project]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  const image=host.querySelector('img');image.srcset='';image.alt=project.alt;if(field)field.setSource(src);else image.src=src;
  const link=showcase.querySelector('[data-project-link]');link.href='/work-with-us/concepts/'+project.slug+'/';link.setAttribute('aria-label',`${project.name} Explore concept for a fictional business`);showcase.querySelector('[data-project-name]').textContent=project.name;
 }));
}

const sculpture=document.querySelector('.vanes');
if(sculpture&&!navigator.connection?.saveData){
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const {vanes}=await import('/work-with-us/ribbon.mjs');
 const blades=[...sculpture.children];
 let phase=0,goal=0,frame,last=0,visible=false;
 function tick(time){
  frame=0;
  if(!visible||reduced.matches||document.hidden)return;
  if(time-last>32){
   last=time;
   phase+=(goal-phase)*.08;
   vanes(phase,sculpture.dataset.study==='1').forEach(({p,ink},i)=>{
    blades[i].setAttribute('points',p);
    blades[i].setAttribute('fill',ink);
   });
  }
  if(Math.abs(goal-phase)>.001)frame=requestAnimationFrame(tick);
 }
 function move(value){goal=value;if(!frame)frame=requestAnimationFrame(tick);}
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)move(.42);}).observe(sculpture);
 sculpture.addEventListener('pointermove',e=>{
  const box=sculpture.getBoundingClientRect();
  move((e.clientX-box.left)/box.width*2+(e.clientY-box.top)/box.height-.9);
 });
 sculpture.addEventListener('pointerleave',()=>move(.42));
}
