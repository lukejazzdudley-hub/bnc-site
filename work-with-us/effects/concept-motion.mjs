import {mountLuminaire} from './luminaire.mjs?v=20261026-materials';
const menus={plates:[['Charred leeks','Butter beans, hazelnut and a sharp green dressing.'],['Crab on toast','Brown crab, lemon and warm sourdough.'],['Chocolate & cherries','Dark chocolate crémeux, cherries and sea salt.']],wine:[['Albariño','Citrus, salt and a little Atlantic freshness.'],['Chenin Blanc','Orchard fruit, soft texture and a long finish.'],['Garnacha','Red cherry, gentle spice and a little warmth.']],table:[['Sourdough & cultured butter','Warm bread, whipped butter and flaky salt.'],['Burrata & roast tomatoes','Basil oil, warm tomatoes and a spoon for everyone.'],['A little cheese','A changing British selection with crackers and quince.']]};
export function mountConceptMotion({openDemo}){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const menu=document.querySelector('[data-menu-items]');
 if(menu){
  const prices={plates:[9,13,8],wine:[9,8,10],table:[5,12,14]};
  const order=new Map(),clear=document.querySelector('[data-clear]');
  const update=()=>{
   const items=[...order.entries()];
   const total=items.reduce((sum,[,v])=>sum+v.count*v.price,0);
   document.querySelector('[data-bill]').textContent='Your table · £'+total;
   document.querySelector('[data-order]').textContent=items.map(([title,v])=>v.count+' × '+title).join(' · ');
   clear.disabled=!items.length;
   for(const item of menu.children){
    const count=order.get(item.dataset.name)?.count||0;
    item.querySelector('output').textContent=count;
    item.querySelector('button').disabled=!count;
   }
  };
  const render=key=>{
   menu.replaceChildren(...menus[key].map(([title,copy],i)=>{
    const row=document.createElement('article'),price=prices[key][i];
    row.dataset.name=title;
    row.innerHTML='<h3></h3><p></p><div class="portion"><strong>£'+price+'</strong><button type="button">−</button><output>0</output><button type="button">+</button></div>';
    row.querySelector('h3').textContent=title;
    row.querySelector('p').textContent=copy;
    row.querySelectorAll('button').forEach((button,index)=>{
     button.setAttribute('aria-label',(index?'Add ':'Remove ')+title);
     button.onclick=()=>{
      const count=(order.get(title)?.count||0)+(index?1:-1);
      if(count)order.set(title,{count,price});else order.delete(title);
      update();
     };
    });
    return row;
   }));
   update();
  };
  clear.onclick=()=>{order.clear();update();};
  document.querySelectorAll('[data-menu]').forEach(button=>button.onclick=()=>{
   document.querySelectorAll('[data-menu]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
   render(button.dataset.menu);
  });
  render('plates');
 }
 const host=document.querySelector('[data-luminaire]'),level=document.querySelector('#light-level'),assembly=document.querySelector('#assembly-level'),power=document.querySelector('[data-power-toggle]');let luminaire=null,savedLevel=80;
 if(host){const observer=new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)return;observer.disconnect();mountLuminaire(host).then(control=>{luminaire=control;luminaire?.setEnergy(Number(level.value)/100);luminaire?.setAssembly(Number(assembly.value)/100);}).catch(error=>{host.dataset.motionState='fallback';console.warn('Optional lighting study unavailable; original poster retained.',error.message);});},{rootMargin:'100px'});observer.observe(host);}
 const updateLight=()=>{if(!level)return;const value=Number(level.value)/100;document.querySelector('output[for=light-level]').textContent=level.value+'%';host.style.setProperty('--poster-light',String(.3+value*.7));luminaire?.setEnergy(value);power.setAttribute('aria-pressed',String(value>0));power.setAttribute('aria-label',value>0?'Turn the demo circuit off':'Turn the demo circuit on');document.querySelector('[data-power-label]').textContent=value>0?'CIRCUIT ON':'CIRCUIT OFF';};
 level?.addEventListener('input',updateLight);power?.addEventListener('click',()=>{if(Number(level.value)>0){savedLevel=Number(level.value);level.value='0';}else level.value=String(savedLevel||80);updateLight();});updateLight();
 assembly?.addEventListener('input',()=>{luminaire?.setAssembly(Number(assembly.value)/100);host.dataset.assembly=assembly.value;});
 const electric={lighting:['Light that works with the room.','From a useful task light to the atmosphere of a whole space. Start with what you want the room to feel like.'],socket:['Power where you actually need it.','Small changes can make a space easier to use. Explore the example estimate for additional sockets and small works.'],rewire:['A plan for the whole picture.','For a larger project, a considered first conversation is a useful place to start. Try the clearly labelled example estimate.']};
 document.querySelectorAll('[data-electrical-service]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-electrical-service]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));const key=button.dataset.electricalService;document.querySelector('[data-electric-title]').textContent=electric[key][0];document.querySelector('[data-electric-copy]').textContent=electric[key][1];document.querySelector('#job').value=key;}));
 const route=document.querySelector('.electric-approach');if(route){const update=()=>{const r=route.getBoundingClientRect();route.style.setProperty('--route-progress',String(reduced.matches?1:Math.max(0,Math.min(1,(innerHeight-r.top)/innerHeight))));};addEventListener('scroll',update,{passive:true});update();}
 document.querySelectorAll('[data-treatment]').forEach(button=>button.addEventListener('click',()=>{document.querySelector('#treatment').value=button.dataset.treatment;openDemo(button);}));
 if(!reduced.matches&&window.Motion){
  const {animate,inView}=window.Motion;
  const title=document.querySelector('.wine-title h1,.electric-heading h1');if(title)animate(title,{clipPath:['inset(0 0 100% 0)','inset(0 0 0% 0)'],transform:['translateY(14px)','translateY(0)']},{duration:.9,ease:[.22,1,.36,1]});
  inView('.wine-sequence',element=>{const mark=element.querySelector('.wine-monogram');if(mark)animate(mark,{transform:['rotate(-9deg)','rotate(0deg)']},{duration:.9,ease:[.22,1,.36,1]});});
 }
}
