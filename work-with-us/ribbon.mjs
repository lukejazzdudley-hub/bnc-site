// Project a twisted strip of closely spaced metal vanes in depth order.
export function vanes(phase=0,study=false){
 const tau=2*Math.PI,parts=[];
 for(let i=0;i<152;i++){
  const t=i*tau/152,a=t*1.5+phase,b=t*2+.32;
  const r=study?184+42*Math.sin(3*t):172+68*Math.cos(3*t);
  const x=r*Math.cos(b),y=r*Math.sin(b),z=92*Math.sin(t*3);
  const project=(u,v)=>{
   const radius=u*Math.cos(a)-v*Math.sin(a);
   const X=x+radius*Math.cos(b),Y=y+radius*Math.sin(b),Z=z+u*Math.sin(a)+v*Math.cos(a);
   const tilt=study?.78:.56;
   const h=Y*Math.cos(tilt)-Z*Math.sin(tilt),d=Y*Math.sin(tilt)+Z*Math.cos(tilt);
   const scale=900/(1050-d);
   return [(340+X*scale).toFixed(1),(330+h*scale).toFixed(1),d];
  };
  const pts=[project(-92,-19),project(92,-19),project(92,19),project(-92,19)];
  const light=.5+.5*Math.sin(a*2+b+.6),tone=Math.round(19+181*light**2);
  const ink=Math.cos(a*2-.5)>.68?'rgb('+[12,36+Math.round(light*42),145+Math.round(light*105)]+')':'rgb('+[tone,tone,tone+1]+')';
  parts.push({d:project(0,0)[2],p:pts.map(([x,y])=>x+','+y).join(' '),ink});
 }
 return parts.sort((a,b)=>a.d-b.d);
}
export function sculpture(study=false){
 return `<svg class="vanes" viewBox="0 0 680 660" data-study="${Number(study)}" aria-hidden="true" stroke="#f4f2eb" stroke-width=".85" stroke-linejoin="round">${vanes(0,study).map(v=>`<polygon points="${v.p}" fill="${v.ink}"/>`).join('')}</svg>`;
}
