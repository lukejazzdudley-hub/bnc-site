const SCREEN_MATERIAL = 'MAT-F03V5-screen-b01-v8-library';

export function resolvePhoneStageMode({ reducedMotion, saveData, webglAvailable }) {
  return reducedMotion || saveData || !webglAvailable ? 'poster' : 'live';
}

export function selectActiveChapter(candidates, viewportHeight, coveredTop = 0) {
  if (!candidates.length) return null;
  const centre = (viewportHeight + coveredTop) / 2;
  return candidates
    .map((candidate) => ({
      ...candidate,
      distance: candidate.top <= centre && candidate.bottom >= centre
        ? 0
        : Math.min(Math.abs(candidate.top - centre), Math.abs(candidate.bottom - centre)),
    }))
    .sort((left, right) => left.distance - right.distance)[0].chapter;
}

export function cameraOrbitForProgress(pose, progress) {
  const amount = Math.min(1, Math.max(0, progress));
  const interpolate = (from, to) => from + (to - from) * amount;
  return `${interpolate(pose.from.theta, pose.to.theta).toFixed(2)}deg `
    + `${interpolate(pose.from.phi, pose.to.phi).toFixed(2)}deg `
    + `${interpolate(pose.from.radius, pose.to.radius).toFixed(2)}%`;
}

export function smoothMotionProgress(progress) {
  const amount = Math.min(1, Math.max(0, progress));
  return amount * amount * (3 - 2 * amount);
}

export function modelOrientationForProgress(pose, progress) {
  const amount = Math.min(1, Math.max(0, progress));
  const interpolate = (from, to) => from + (to - from) * amount;
  return `${interpolate(pose.from.roll, pose.to.roll).toFixed(2)}deg `
    + `${interpolate(pose.from.pitch, pose.to.pitch).toFixed(2)}deg `
    + `${interpolate(pose.from.yaw, pose.to.yaw).toFixed(2)}deg`;
}

export function progressAcrossBounds(bounds, viewportHeight) {
  const start = viewportHeight * 0.82;
  const end = viewportHeight * 0.18;
  const height = Math.max(0, bounds.bottom - bounds.top);
  return Math.min(1, Math.max(0, (start - bounds.top) / Math.max(1, height + start - end)));
}

export function screenPlanForChapter(chapter) {
  if (chapter.screenImage) return { kind: 'image', source: chapter.screenImage };
  if (chapter.screenVideo) return { kind: 'video', source: chapter.screenVideo };
  return null;
}

export function shouldCommitVideoFrame(video, activeVideo) {
  return Boolean(video && video === activeVideo);
}

export function containRectForSource(sourceWidth, sourceHeight, targetWidth, targetHeight) {
  if (!sourceWidth || !sourceHeight) return { x: 0, y: 0, width: targetWidth, height: targetHeight };
  const scale = Math.min(targetWidth / sourceWidth, targetHeight / sourceHeight);
  const width = sourceWidth * scale;
  const height = sourceHeight * scale;
  return {
    x: (targetWidth - width) / 2,
    y: (targetHeight - height) / 2,
    width,
    height,
  };
}

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch (error) {
    console.warn('[Cadence] WebGL capability check failed; using the poster fallback.', error);
    return false;
  }
}

function visitorMode() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = Boolean(navigator.connection?.saveData);

  // Do not create even a throwaway WebGL context for visitors who have
  // explicitly requested the lightweight poster experience.
  if (reducedMotion || saveData) return 'poster';

  return resolvePhoneStageMode({ reducedMotion, saveData, webglAvailable: supportsWebGL() });
}

function parsePose(chapter) {
  const parse = (value, fallback) => {
    const parts = String(value || '').split(',').map(Number);
    return parts.length === 3 && parts.every(Number.isFinite)
      ? { theta: parts[0], phi: parts[1], radius: parts[2] }
      : fallback;
  };
  return {
    from: parse(chapter.dataset.poseFrom, { theta: -10, phi: 78, radius: 105 }),
    to: parse(chapter.dataset.poseTo, { theta: 8, phi: 82, radius: 96 }),
  };
}

function parseOrientation(chapter) {
  const parse = (value, fallback) => {
    const parts = String(value || '').split(',').map(Number);
    return parts.length === 3 && parts.every(Number.isFinite)
      ? { roll: parts[0], pitch: parts[1], yaw: parts[2] }
      : fallback;
  };
  return {
    from: parse(chapter.dataset.orientationFrom, { roll: 15, pitch: -4, yaw: -8 }),
    to: parse(chapter.dataset.orientationTo, { roll: 15, pitch: 0, yaw: 0 }),
  };
}

async function waitForModel(viewer) {
  if (viewer.loaded || viewer.model?.materials?.length) return;
  await new Promise((resolve, reject) => {
    const ready = () => { cleanup(); resolve(); };
    const fail = () => { cleanup(); reject(new Error('Handset unavailable')); };
    const timeout = setTimeout(fail, 15000);
    function cleanup() {
      clearTimeout(timeout);
      viewer.removeEventListener('load', ready);
      viewer.removeEventListener('error', fail);
    }
    viewer.addEventListener('load', ready);
    viewer.addEventListener('error', fail);
  });
}

// On a narrow screen the phone sits above the copy. Pick the chapter
// in the middle of the remaining reading area, including for poster mode.
function coveredTop(device) {
  if (!device || !window.matchMedia('(max-width: 960px) and (min-height: 541px)').matches) return 0;
  const bounds = device.getBoundingClientRect();
  return bounds.top <= 69 ? Math.max(0, bounds.bottom) : 0;
}

function highlightCue(story, chapter) {
  if (!story) return;
  for (const cue of story.querySelectorAll('.cue-strip a')) {
    if (cue.hash === '#'+chapter.id) cue.setAttribute('aria-current', 'step');
    else cue.removeAttribute('aria-current');
  }
}

export async function initialiseViewer(viewer) {
  viewer.dataset.initialising = 'true';
  if (viewer.getAttribute('reveal') === 'manual') viewer.loading = 'eager';
  await waitForModel(viewer);
  viewer.dataset.modelReady = 'true';
  const material = viewer.model?.getMaterialByName(SCREEN_MATERIAL);
  const baseColorTexture = material?.pbrMetallicRoughness?.baseColorTexture;
  if (!baseColorTexture || !material?.emissiveTexture) {
    throw new Error(`Cadence screen material ${SCREEN_MATERIAL} is missing`);
  }

  const setScreenTexture = (texture) => {
    baseColorTexture.setTexture(texture);
    material.emissiveTexture.setTexture(texture);
  };

  const still = viewer.dataset.staticScreen || viewer.closest('[data-phone-chapter]')?.dataset.screenImage;
  if (still) {
    setScreenTexture(await viewer.createTexture(still));
    viewer.dataset.screenBound = 'true';
    viewer.dataset.controllerReady = 'true';
    viewer.dispatchEvent(new CustomEvent('cadence-phone-ready', { bubbles: true }));
    return;
  }

  const texture = viewer.createCanvasTexture();
  const canvas = texture.source.element;
  canvas.width = 620;
  canvas.height = 1348;
  const context = canvas.getContext('2d', { alpha: false });
  context.translate(0, canvas.height);
  context.scale(1, -1);
  setScreenTexture(texture);
  viewer.dataset.screenBound = 'true';

  return (video) => {
    const rect = containRectForSource(video.videoWidth, video.videoHeight, canvas.width, canvas.height);
    context.drawImage(video, rect.x, rect.y, rect.width, rect.height);
    texture.source.update();
  };
}

// Clip seconds, caption and centre of the control in the original recording.
const details = {
  capture: [[0, 'Take actions', 31, 43], [.45, 'Transcribe to lyrics', 31, 42], [3.25, 'Transcribing', 70, 72], [5.4, 'Saved to the memo', 50, 86, 105], [8.4, 'Hook 01', 30, 72]],
  rhyme: [[0, 'Perfect', 29, 66], [2, 'Slant', 29, 66], [4.54, 'Multi-syllable', 47.5, 69, 213], [7.24, 'Multi-word', 28.5, 71.5]],
  arrange: [[0, 'Song Map', 49, 33, 104], [5, 'Play the beat', 41, 93], [10, 'Build in DAW', 71, 8], [12.15, 'DAW card', 40, 34], [13.08, 'DAW timeline', 55, 30]],
  finish: [[0, 'Mixer', 30, 39], [1.4, 'Track FX', 57, 88], [3.08, 'Lead vocal', 52, 30], [3.97, 'Wet preview', 50, 46, 118], [8, 'Vocal effects', 50, 85, 119]],
};

export function detailForTime(chapter, time) {
  const [start, label, x, y, zoom = 184] = details[chapter].findLast(([second]) => second <= time);
  return {start, label, x, y, zoom};
}

function startStory(story, viewer) {
  const chapters = [...story.querySelectorAll('[data-phone-chapter]')];
  const device = story.querySelector('.cadence-live-device');
  const detail = device.querySelector('.film-detail');
  const title = device.querySelector('[data-phone-status]');
  const action = device.querySelector('[data-action-name]');
  const play = device.querySelector('[data-play]');
  const expand = device.querySelector('[data-expand]');
  const progress = device.querySelector('progress');
  const cinema = document.querySelector('#feature-cinema');
  const full = cinema.querySelector('video');
  const standby = device.querySelector('.film-standby');
  const camera = parsePose(story);
  const rhyme = story.querySelector('#session-rhyme');
  const cuts = rhyme.querySelectorAll('[data-cut]');
  rhyme.querySelector('.rhyme-cuts').hidden = false;
  rhyme.querySelector('[data-cut-hint]').hidden = false;
  let chapter, activeVideo, paint;
  let visible = false, pinned = false, scheduled = false;
  let lastStep = -1;
  let revealed = false;

  const buttonState = () => {
    const ended = activeVideo?.ended;
    const playing = activeVideo && !activeVideo.paused;
    play.textContent = ended ? '↻' : playing ? 'Ⅱ' : '▶';
    play.setAttribute('aria-label', ended ? 'Replay clip' : playing ? 'Pause clip' : 'Play clip');
  };

  function playback() {
    if (!activeVideo) return;
    if (!visible || document.hidden || cinema.open || pinned) activeVideo.pause();
    else if (activeVideo.paused && !activeVideo.ended) {
      const video = activeVideo;
      video.play().catch(error => {
        if (activeVideo !== video || error.name === 'AbortError') return;
        pinned = true;
        buttonState();
      });
    }
  }

  function showPoster() {
    const poster = chapter.dataset.screenVideo.replace('.mp4', '.webp');
    const image = new Image();
    image.alt = '';
    image.src = poster;
    standby.replaceChildren(image);
    device.dataset.filmState = 'still';
    play.hidden = true;
    expand.textContent = 'Watch clip';
  }

  function removeVideo() {
    const old = activeVideo;
    activeVideo = null;
    if (!old) return;
    old.pause();
    old.removeAttribute('src');
    old.load();
    old.remove();
  }

  function loadClip() {
    removeVideo();
    lastStep = -1;
    const video = document.createElement('video');
    activeVideo = video;
    video.muted = true;
    video.playsInline = true;
    video.tabIndex = -1;
    video.disablePictureInPicture = true;
    video.preload = 'auto';
    video.src = screenPlanForChapter(chapter.dataset).source;
    detail.replaceChildren(video);

    let scheduledFrame = false;
    let revealing = false;
    function draw() {
      if (!shouldCommitVideoFrame(video, activeVideo) || video.readyState < 2 || !visible || document.hidden) return;
      paint(video);
      const frame = detailForTime(chapter.dataset.productProof, video.currentTime);
      if (lastStep !== frame.start) {
        lastStep = frame.start;
        action.textContent = frame.label;
        if (chapter === rhyme) {
          for (const cut of cuts) {
            cut.setAttribute('aria-pressed', String(detailForTime('rhyme', Number(cut.dataset.cut)).start === frame.start));
          }
        }
        video.style.setProperty('--zoom', frame.zoom+'%');
        video.style.transform = 'translate(-'+frame.x+'%,-'+frame.y+'%)';
      }
      progress.value = video.currentTime / video.duration || 0;
      if (viewer.dataset.screenFrame !== video.currentSrc) viewer.dataset.screenFrame = video.currentSrc;
      if (!revealed) {
        revealing = true;
        revealed = true;
        viewer.dismissPoster();
        requestAnimationFrame(() => requestAnimationFrame(reveal));
      } else if (!revealing && play.hidden) reveal();
      if (scheduledFrame || video.paused) return;
      scheduledFrame = true;
      const next = () => { scheduledFrame = false; draw(); };
      if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(next);
      else requestAnimationFrame(next);
    }
    function reveal() {
      if (activeVideo !== video) return;
      revealing = false;
      device.dataset.filmState = 'ready';
      play.hidden = false;
      expand.textContent = 'Enlarge';
      buttonState();
    }
    video.addEventListener('loadeddata', draw);
    video.addEventListener('playing', draw);
    video.addEventListener('seeked', draw);
    video.addEventListener('pause', draw);
    for (const event of ['play','pause','ended']) video.addEventListener(event, buttonState);
    video.addEventListener('error', () => {
      if (activeVideo !== video) return;
      viewer.dataset.screenError = 'Recording unavailable';
      removeVideo();
      showPoster();
    });
    playback();
  }

  function update() {
    scheduled = false;
    if (cinema.open) return;
    const next = selectActiveChapter(chapters.map(item => {
      const {top, bottom} = item.getBoundingClientRect();
      return {chapter:item, top, bottom};
    }), window.innerHeight, coveredTop(device));
    if (chapter !== next) {
      chapter = next;
      removeVideo();
      pinned = false;
      highlightCue(story, chapter);
      chapters.forEach(item => item.classList.toggle('is-active', item === chapter));
      title.textContent = chapter.dataset.phoneStatus;
      action.textContent = details[chapter.dataset.productProof][0][1];
      progress.value = 0;
      if (document.documentElement.dataset.phoneStage === 'poster') showPoster();
      else {
        if (!revealed || device.dataset.filmState === 'still') device.dataset.filmState = 'loading';
        play.hidden = true;
        expand.textContent = 'Watch clip';
      }
    }
    if (!visible || !paint) return;
    const progressAlongStory = progressAcrossBounds(story.getBoundingClientRect(), innerHeight);
    const orbit = cameraOrbitForProgress(camera, smoothMotionProgress(progressAlongStory));
    if (viewer.cameraOrbit !== orbit) viewer.cameraOrbit = orbit;
    if (!activeVideo && device.dataset.filmState !== 'still') loadClip();
  }
  function refresh() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(update);
  }
  device.querySelector('.film-desk').hidden = false;
  play.addEventListener('click', () => {
    if (!activeVideo) return;
    pinned = !activeVideo.paused;
    if (activeVideo.ended) activeVideo.currentTime = 0;
    playback();
  });
  function showClip(source, time) {
    cinema.querySelector('strong').textContent = source.dataset.phoneStatus;
    full.src = source.dataset.screenVideo;
    full.currentTime = time;
    cinema.showModal();
    playback();
    full.play().catch(() => full.focus());
  }
  expand.addEventListener('click', () => showClip(chapter, activeVideo && !activeVideo.ended ? activeVideo.currentTime : 0));
  for (const cut of cuts) {
    cut.addEventListener('click', () => {
      const time = Number(cut.dataset.cut);
      if (chapter !== rhyme || !activeVideo || !activeVideo.readyState) {
        showClip(rhyme, time);
        return;
      }
      pinned = true;
      activeVideo.pause();
      activeVideo.currentTime = time;
    });
  }
  cinema.addEventListener('close', () => {
    if (full.paused && full.src === activeVideo?.src) pinned = true;
    full.pause();
    if (activeVideo && activeVideo.src === full.src && full.readyState >= 1) {
      activeVideo.currentTime = full.currentTime;
      if (full.ended) pinned = true;
    }
    full.removeAttribute('src');
    full.load();
    refresh();
    playback();
  });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .35;
    update();
    playback();
  }, {threshold: .35});
  observer.observe(device);
  document.addEventListener('visibilitychange', playback);
  window.addEventListener('scroll', refresh, {passive:true});
  window.addEventListener('resize', refresh);
  update();
  return draw => {
    paint = draw;
    if (!paint) showPoster();
    else update();
  };
}

function startPhoneStages() {
  const viewers = [...document.querySelectorAll('model-viewer[data-live-phone]')];
  if (!viewers.length) return;
  const mode = visitorMode();
  document.documentElement.dataset.phoneStage = mode;
  const story = document.querySelector('[data-phone-story]');
  const connect = story && startStory(story, story.querySelector('[data-live-phone]'));
  if (mode !== 'live') return;

  const observer = new IntersectionObserver(entries => {
    for (const {target:viewer, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(viewer);
      import('../assets/vendor/model-viewer.min.js')
        .then(() => initialiseViewer(viewer))
        .then(paint => {
          viewer.dataset.controllerReady = 'true';
          if (connect) connect(paint);
          else {
            const parent = viewer.closest('[data-phone-chapter]');
            const camera = parsePose(parent);
            viewer.orientation = modelOrientationForProgress(parseOrientation(parent), 1);
            const orbit = () => {
              viewer.cameraOrbit = cameraOrbitForProgress(camera, smoothMotionProgress(progressAcrossBounds(parent.getBoundingClientRect(), innerHeight)));
            };
            window.addEventListener('scroll', orbit, {passive:true});
            orbit();
          }
        })
        .catch(error => {
          viewer.dataset.screenError = error.message;
          document.documentElement.dataset.phoneStage = 'poster';
          connect?.(null);
        });
    }
  }, {rootMargin:'400px'});
  viewers.forEach((viewer) => observer.observe(viewer));
}

if (typeof document !== 'undefined') {
  // The vendor reads this configuration as the custom element is defined.
  window.ModelViewerElement ??= {};
  window.ModelViewerElement.dracoDecoderLocation = new URL('../assets/vendor/three/draco/', import.meta.url).href;
  startPhoneStages();
  const skip = document.querySelector('[data-export-start]');
  if (skip) {
    const film = skip.closest('figure').querySelector('video');
    skip.hidden = false;
    skip.addEventListener('click', () => {
      film.currentTime = 66;
      film.scrollIntoView({block:'nearest'});
      film.play().catch(() => film.focus({preventScroll:true}));
    });
  }
}
