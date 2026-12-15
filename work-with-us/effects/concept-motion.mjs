import {chapters} from './chapters.mjs?v=2';
import {mountLuminaire} from './luminaire.mjs?v=20261215-chapters';
const menus={plates:[['Charred leeks','Butter beans, hazelnut and a sharp green dressing.'],['Crab on toast','Brown crab, lemon and warm sourdough.'],['Chocolate & cherries','Dark chocolate crémeux, cherries and sea salt.']],wine:[['Albariño','Citrus, salt and a little Atlantic freshness.'],['Chenin Blanc','Orchard fruit, soft texture and a long finish.'],['Garnacha','Red cherry, gentle spice and a little warmth.']],table:[['Sourdough & cultured butter','Warm bread, whipped butter and flaky salt.'],['Burrata & roast tomatoes','Basil oil, warm tomatoes and a spoon for everyone.'],['A little cheese','A changing British selection with crackers and quince.']]};
export function mountConceptMotion({openDemo}){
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
   document.querySelector('.place-setting').dataset.selected=button.dataset.menu;
  });
  render('plates');
 }
 const host=document.querySelector('[data-luminaire]'),level=document.querySelector('#light-level'),assembly=document.querySelector('#assembly-level'),power=document.querySelector('[data-power-toggle]');let luminaire=null,savedLevel=80;
 if(host){const observer=new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)return;observer.disconnect();mountLuminaire(host).then(control=>{luminaire=control;luminaire?.setEnergy(Number(level.value)/100);luminaire?.setAssembly(Number(assembly.value)/100);}).catch(error=>{host.dataset.motionState='fallback';console.warn('Optional lighting study unavailable; original poster retained.',error.message);});},{rootMargin:'100px'});observer.observe(host);}
 const updateLight=()=>{if(!level)return;const value=Number(level.value)/100;document.querySelector('output[for=light-level]').textContent=level.value+'%';host.style.setProperty('--poster-light',String(.3+value*.7));luminaire?.setEnergy(value);power.setAttribute('aria-pressed',String(value>0));power.setAttribute('aria-label',value>0?'Turn the demo circuit off':'Turn the demo circuit on');document.querySelector('[data-power-label]').textContent=value>0?'CIRCUIT ON':'CIRCUIT OFF';};
 level?.addEventListener('input',updateLight);power?.addEventListener('click',()=>{if(Number(level.value)>0){savedLevel=Number(level.value);level.value='0';}else level.value=String(savedLevel||80);updateLight();});updateLight();
 assembly?.addEventListener('input',()=>{luminaire?.setAssembly(Number(assembly.value)/100);host.dataset.assembly=assembly.value;
  const separation=1-Number(assembly.value)/100;
  host.classList.toggle('show-section',separation>0);
  host.style.setProperty('--gap',separation*85+'px');});
 const services=document.querySelectorAll('[data-electrical-service]');
 if(services.length){
  const electric={
   lighting:['Lighting by zone.','Separate switches for the kitchen worktop, table and wall lights.'],
   socket:['Power where you use it.','Position sockets beside the desk, behind the TV and at both sides of the bed.'],
   rewire:['A room-by-room rewire.','Map the new circuits and agree which rooms can stay in use during the work.']
  };
  const job=document.querySelector('#job');
  const select=key=>{
   services.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.electricalService===key)));
   document.querySelector('.plans').dataset.selected=key;
   document.querySelector('[data-electric-title]').textContent=electric[key][0];
   document.querySelector('[data-electric-copy]').textContent=electric[key][1];
   job.value=key;
  };
  services.forEach(button=>button.addEventListener('click',()=>select(button.dataset.electricalService)));
  job.addEventListener('change',()=>select(job.value));
 }
 document.querySelectorAll('[data-treatment]').forEach(button=>button.addEventListener('click',()=>{document.querySelector('#treatment').value=button.dataset.treatment;openDemo(button);}));
 chapters();
}
