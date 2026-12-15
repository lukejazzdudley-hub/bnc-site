const form=document.querySelector('.concept-demo');
if(form){
 const steps=[...form.querySelectorAll('.demo-step')],confirmation=form.querySelector('.demo-confirmation'),reset=form.querySelector('[data-reset]');
 const title=document.querySelector('#demo-title');
 const originalTitle=title.textContent;
 let current=0;
 form.addEventListener('submit',e=>e.preventDefault());
 const value=name=>form.elements.namedItem(name)?.value||'';
 const schedule=[['Monday, 15:00','Sam'],['Tuesday, 10:00','Alex'],['Wednesday, 14:30','Alex'],['Thursday, 11:30','Sam'],['Friday, 09:00','Alex']];
 const visits={'First appointment':'55 min · £85','Follow-up':'30 min · £55','Movement assessment':'45 min · £70'};
 const availability=()=>{
  const wine=form.dataset.demo==='wine';
  const select=form.elements.namedItem(wine?'time':'slot');
  if(!select)return;
  const previous=select.value;
  const times=wine
   ? (value('date')==='Sunday'?['17:00','18:30']:parseInt(value('party'))>=4?['18:00','20:30']:['18:00','19:30','21:00'])
   : schedule.filter(([,name])=>value('practitioner').startsWith(name)).map(([time])=>time);
  select.replaceChildren(...times.map(time=>new Option(time,time,false,time===previous)));
 };
 form.addEventListener('change',availability);
 const meal=()=>{
  const order=document.querySelector('[data-order]')?.textContent;
  return order?' — Menu plan: '+order+' · '+document.querySelector('[data-bill]').textContent:'';
 };
 const show=()=>{
  availability();
  form.classList.remove('complete');
  title.textContent=originalTitle;
  form.querySelectorAll('.demo-progress span').forEach((label,i)=>label.classList.toggle('active',i===current));
  steps.forEach((step,i)=>{step.hidden=i!==current;});
  const summary=form.querySelector('[data-summary]');
  if(summary)summary.textContent=form.dataset.demo==='wine'?`${value('party')} · ${value('date')} · ${value('time')}${meal()}`:`${value('treatment')} with ${value('practitioner')} · ${visits[value('treatment')]}. `;
  steps[current]?.querySelector('select,button')?.focus();
 };
 form.querySelectorAll('[data-next]').forEach(button=>button.addEventListener('click',()=>{current=Math.min(current+1,steps.length-1);show();}));
 form.querySelectorAll('[data-back]').forEach(button=>button.addEventListener('click',()=>{current=Math.max(0,current-1);show();}));
 const picker=document.querySelector('#visit-kind');
 if(picker){
  const days=[...document.querySelectorAll('[data-day]')];
  let selected=0;
  const refresh=()=>{
   const [time,name]=schedule[selected];
   days.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===selected)));
   document.querySelector('[data-visit-info]').textContent=visits[picker.value];
   document.querySelector('[data-visit-time]').textContent=time+' with '+name;
  };
  days.forEach((button,i)=>button.onclick=()=>{selected=i;refresh();});
  picker.onchange=refresh;
  refresh();
  const review=document.querySelector('[data-review-visit]');
  review.onclick=()=>{
   openDemo(review);
   const [time,name]=schedule[selected];
   form.elements.treatment.value=picker.value;
   form.elements.practitioner.value=name+' — physiotherapist';
   current=2;show();form.elements.slot.value=time;
  };
 }
 const quote=form.querySelector('[data-quote]');
 if(quote){
  const prices={socket:[[120,180],[180,260]],lighting:[[180,300],[300,480]],rewire:[[3000,4500],[4500,6500]]};
  const extras=[...form.querySelectorAll('.extras input')];
  const refresh=()=>{
   for(const item of extras){
    item.parentElement.hidden=item.value===value('job');
    if(item.parentElement.hidden)item.checked=false;
   }
  };
  form.addEventListener('prepare',refresh);
  form.addEventListener('change',refresh);
  quote.onclick=()=>{
   const jobs=[value('job'),...extras.filter(el=>el.checked).map(el=>el.value)];
   const totals=[0,0];
   const lines=jobs.map(job=>{
    const range=prices[job][Number(value('size')==='large')];
    range.forEach((n,i)=>totals[i]+=n);
    return form.querySelector('option[value="'+job+'"]').textContent+' · '+money(range);
   });
   function money(pair){return '£'+pair.map(n=>n.toLocaleString('en-GB')).join('–');}
   form.querySelector('.quote-result').textContent=lines.join('\n')+'\nEstimated total: '+money(totals)+'\nIllustrative only. A site survey would confirm the scope.';
  };
 }
 form.querySelector('[data-confirm]')?.addEventListener('click',()=>{
  form.classList.add('complete');
  steps.forEach(step=>{step.hidden=true;});
  const details=form.dataset.demo==='wine'?`${value('party')} · ${value('date')} · ${value('time')}${meal()}`:`${value('treatment')} · ${value('practitioner')} · ${value('slot')}`;
  const dining=form.dataset.demo==='wine';
  title.textContent=dining?'Your table plan':'Your visit plan';
  const note=document.createElement('small');
  note.textContent=dining?'This is a demo. No table has been reserved.':'This is a demo. No appointment has been booked.';
  confirmation.replaceChildren(details,note);
  reset.textContent=dining?'Plan another evening':'Choose another visit';
  reset.hidden=false;confirmation.focus();
 });
 form.addEventListener('change',()=>{const result=form.querySelector('.quote-result');if(result)result.textContent='';});
 form.addEventListener('prepare',event=>{
  if(confirmation?.textContent)reset.click();
  if(event.detail)form.elements.namedItem('treatment').value=event.detail;
  current=0;
  show();
  const result=form.querySelector('.quote-result');
  if(result)result.textContent='';
 });
 reset?.addEventListener('click',()=>{form.reset();current=0;confirmation.textContent='';reset.hidden=true;show();});
}
const dialog=document.querySelector('.booking-dialog');
let opener=null;
const openDemo=button=>{opener=button;form?.dispatchEvent(new CustomEvent('prepare',{detail:button.dataset.treatment}));dialog.showModal();document.documentElement.style.overflow='hidden';};
for(const button of document.querySelectorAll('[data-open-demo]'))button.addEventListener('click',()=>openDemo(button));
document.querySelector('[data-close-demo]')?.addEventListener('click',()=>dialog.close());
dialog?.addEventListener('close',()=>{document.documentElement.style.removeProperty('overflow');opener?.focus();});
dialog?.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});

import {mountConceptMotion} from './effects/concept-motion.mjs?v=20261215-chapters';
mountConceptMotion({openDemo});
