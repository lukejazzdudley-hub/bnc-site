// A dry, original 4/4 backing track. Generate PCM only on request, with no network or microphone.
export function practiceWav(bpm) {
  if (!Number.isInteger(bpm) || bpm < 60 || bpm > 160) throw new RangeError('Use 60–160 BPM');
  const rate = 22050, seconds = 60 / bpm;
  const frames = Math.round(rate * seconds * 32);
  const buffer = new ArrayBuffer(44 + frames * 2);
  const view = new DataView(buffer);
  for (const [offset, text] of [[0,'RIFF'],[8,'WAVEfmt '],[36,'data']]) {
    for (const [i,c] of [...text].entries()) view.setUint8(offset+i,c.charCodeAt(0));
  }
  for (const [offset,value] of [[4,buffer.byteLength-8],[16,16],[24,rate],[28,rate*2],[40,frames*2]]) {
    view.setUint32(offset,value,true);
  }
  for (const [offset,value] of [[20,1],[22,1],[32,2],[34,16]]) view.setUint16(offset,value,true);
  for (let step = 0; step < 64; step++) {
    const start = Math.round(step * seconds * rate / 2);
    const kick = step % 4 === 0;
    const snare = step % 4 === 2;
    const gain = step % 8 === 0 ? .84 : kick ? .55 : snare ? .32 : .09;
    for (let i=0; i<rate*.17; i++) {
      const t = i/rate;
      const phase = 2*Math.PI*t;
      const tone = kick ? Math.sin(phase*54+5*(1-Math.exp(-55*t)))
        : Math.sin(phase*(snare?315:2200))*.6+Math.sin(phase*3700)*.4;
      const envelope = Math.min(1,t*500)*Math.exp(-(kick?38:66)*t)*Math.min(1,(.17-t)*200);
      view.setInt16(44+(start+i)*2,Math.round(gain*32767*tone*envelope),true);
    }
  }
  return buffer;
}

if (typeof document !== 'undefined') {
  const lesson = document.querySelector('.lesson-beat');
  const form = document.querySelector('#practice-beat');
  if (form) activateStudio(form);
  if (lesson) {
    lesson.hidden = false;
    const make = lesson.querySelector('button');
    make.addEventListener('click', () => {
      const audio = lesson.querySelector('audio');
      const link = lesson.querySelector('a');
      audio.src = link.href = URL.createObjectURL(new Blob([practiceWav(90)], {type:'audio/wav'}));
      make.hidden = true;
      link.hidden = audio.hidden = false;
      audio.focus();
    }, {once:true});
  }
}

function activateStudio(form) {
  const player = document.querySelector('#practice-player');
  const download = document.querySelector('#practice-download');
  const message = document.querySelector('#practice-duration');
  const bars = [...form.querySelectorAll('#practice-bars button')];
  let url, barDuration;
  function markBar() {
    const current = Math.min(7, Math.floor(player.currentTime / barDuration + 1e-6));
    bars.forEach((button,index) => {
      if (index === current) button.setAttribute('aria-current','step');
      else button.removeAttribute('aria-current');
    });
  }
  bars.forEach((button,index) => button.addEventListener('click', () => {
    player.currentTime = index * barDuration;
    markBar();
  }));
  player.addEventListener('timeupdate', markBar);
  player.addEventListener('loadedmetadata', () => {
    form.querySelector('.bar-map').hidden = false;
    markBar();
  });
  form.hidden = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const bpm = form.elements.tempo.valueAsNumber;
    const next = URL.createObjectURL(new Blob([practiceWav(bpm)], {type:'audio/wav'}));
    player.pause();
    barDuration = 240 / bpm;
    form.querySelector('.bar-map').hidden = true;
    player.src = next;
    download.href = next;
    download.download = 'cadence-8-bars-'+bpm+'bpm.wav';
    player.hidden = download.hidden = false;
    message.textContent = bpm+' BPM · Eight bars in '+(1920/bpm).toFixed(1)+' seconds. Bar five starts at '+(960/bpm).toFixed(1)+' seconds.';
    if (url) URL.revokeObjectURL(url);
    url = next;
  });
}
