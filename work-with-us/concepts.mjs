const form=document.querySelector('.concept-demo');
if(form){
 const steps=[...form.querySelectorAll('.demo-step')],confirmation=form.querySelector('.demo-confirmation'),reset=form.querySelector('[data-reset]');
 let current=0;
 form.addEventListener('submit',e=>e.preventDefault());
 const value=name=>form.elements.namedItem(name)?.value||'';
 const availability=()=>{
  const wine=form.dataset.demo==='wine';
  const select=form.elements.namedItem(wine?'time':'slot');
  if(!select)return;
  const previous=select.value;
  const times=wine
   ? (value('date')==='Sunday'?['17:00','18:30']:parseInt(value('party'))>=4?['18:00','20:30']:['18:00','19:30','21:00'])
   : (value('practitioner').startsWith('Sam')?['Monday, 15:00','Thursday, 11:30']:['Tuesday, 10:00','Wednesday, 14:30','Friday, 09:00']);
  select.replaceChildren(...times.map(time=>new Option(time,time,false,time===previous)));
 };
 form.addEventListener('change',availability);
 const show=()=>{
  availability();
  steps.forEach((step,i)=>{step.hidden=i!==current;});
  const summary=form.querySelector('[data-summary]');
  if(summary)summary.textContent=form.dataset.demo==='wine'?`${value('party')} · ${value('date')} · ${value('time')}`:`${value('treatment')} with ${value('practitioner')} · ${{'First appointment':'55 min · £85','Follow-up':'30 min · £55','Movement assessment':'45 min · £70'}[value('treatment')]}. `;
  steps[current]?.querySelector('select,button')?.focus();
 };
 form.querySelectorAll('[data-next]').forEach(button=>button.addEventListener('click',()=>{current=Math.min(current+1,steps.length-1);show();}));
 form.querySelectorAll('[data-back]').forEach(button=>button.addEventListener('click',()=>{current=Math.max(0,current-1);show();}));
 const priceTable={socket:{small:'£120–180',large:'£180–260'},lighting:{small:'£180–300',large:'£300–480'},rewire:{small:'£3,000–4,500',large:'£4,500–6,500'}};
 form.querySelector('[data-quote]')?.addEventListener('click',()=>{form.querySelector('.quote-result').textContent=`Illustrative estimate: ${priceTable[value('job')][value('size')]}. This is a demo, not a real quote.`;});
 form.querySelector('[data-confirm]')?.addEventListener('click',()=>{
  steps.forEach(step=>{step.hidden=true;});
  const details=form.dataset.demo==='wine'?`${value('party')} · ${value('date')} · ${value('time')}`:`${value('treatment')} · ${value('practitioner')} · ${value('slot')}`;
  confirmation.textContent=`${details}. This is a demo. No appointment or table has been booked.`;
  confirmation.focus();reset.hidden=false;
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

import {mountConceptMotion} from './effects/concept-motion.mjs?v=20261026-materials';
mountConceptMotion({openDemo});
