import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {storeFor} from '../cadence/search/measurement.mjs';
import {mobileComparisons, mobileComparisonPath} from '../content/mobile-comparisons.mjs';
const read = route => readFileSync(new URL('..' + route + 'index.html', import.meta.url), 'utf8');
const header = route => read(route).split('<h1')[1].split(/<\/header>|<\/div><figure|<section/)[0];
const stores = html => [...html.matchAll(/href="([^"]+)"/g)].map(m => storeFor(m[1].replaceAll('&amp;', '&'))).filter(Boolean);

test('local offer and download links appear in the static introduction', () => {
  for (const route of ['songwriting-app', 'rap-writing-app', 'resources/choosing-a-songwriting-app',
    'resources/best-songwriting-apps-for-iphone', 'resources/best-songwriting-app-ios-android']) {
    const hero = header('/cadence/' + route + '/');
    assert.ok(/unlimited/i.test(hero) && /free/i.test(hero) && /iPhone and iPad/.test(hero), route);
    assert.ok(stores(hero).includes('apple'), route);
    if (!route.endsWith('for-iphone')) assert.ok(stores(hero).includes('google'), route);
  }
});

test('free comparison distinguishes song slots, phone ideas and optional Pro tools', () => {
  const page = read('/cadence/resources/choosing-a-songwriting-app/');
  const opening = page.split('id="opening-title"')[1]?.split('</header>')[0] || '';
  assert.match(opening, /songcraft.io\/pricing/);
  assert.match(opening, /five songs/i);
  assert.match(opening, /songcage.com\/mobile/);
  assert.match(opening, /three ideas/i);
  assert.match(opening, /15 December 2026/);
  assert.ok(page.includes('/cadence/rap-writing-app/#rhymers-block-alternative'));
  const exercise = page.split('Which free songwriting app is best for beginners?</h3>')[1]?.split('</p>')[0] || '';
  assert.match(exercise, /Cadence on Android, iPhone or iPad/);
  assert.ok(exercise.includes('/cadence/guide/#export-audio'));
  assert.ok(page.includes('/cadence/resources/how-to-write-a-song-hook/'));
  const rap = read('/cadence/rap-writing-app/').split('id="rhymers-block-alternative"')[1].split('</section>')[0];
  for (const text of ['rhymersblock.net/proDetails', 'free', '/cadence/#session-rhyme', 'WAV']) assert.ok(rap.includes(text), text);
});

test('current Apple name, note limits and optional sync agree in public and machine-readable copy', () => {
  const html = read('/cadence/');
  for (const text of ['Cadence: Songwriting Studio', 'unlimited song notes', 'no account']) {
    assert.ok(html.split('<main>')[0].toLowerCase().includes(text.toLowerCase()), text);
    assert.ok(html.split('<main>')[1].toLowerCase().includes(text.toLowerCase()), text);
  }
  assert.ok(html.includes('href="https://play.google.com/store/apps/details?id=io.cadenceapp.mobile">Cadence: Lyrics &amp; Rhymes on Google Play</a>'));
  assert.ok(html.includes('href="https://apps.apple.com/app/id6778554520">Cadence: Songwriting Studio on the App Store</a>'));
  assert.doesNotMatch(html, /apps\.apple\.com[^>]*>Cadence: Lyrics &amp; Rhymes/);
  assert.ok(html.includes('Private sync'));
});

test('language comparisons send readers directly to the right store with local offer context', () => {
  for (const item of mobileComparisons) {
    const hero = header(mobileComparisonPath(item));
    assert.ok(hero.includes('apps.apple.com/' + item.country.toLowerCase() + '/app/' + item.appleSlug + '/id6778554520'), item.code);
    assert.deepEqual(stores(hero), ['apple','google']);
    assert.ok(read(mobileComparisonPath(item)).includes('href="#plans">Cadence</a>'));
    assert.match(hero, /gratis|gratuit|de graça/);
    assert.match(hero, /Android/);
  }
});

test('recordings play only on request and come with visible steps and build context', () => {
  for (const [route, film] of [['songwriting-app','transcribe'], ['rap-writing-app','rhyme-families']]) {
    const html = read('/cadence/' + route + '/');
    const figure = html.match(/<figure class="writing-clip">[\s\S]+?<\/figure>/)?.[0] || '';
    assert.ok(figure.includes('/screens/' + film + '.mp4'));
    assert.match(figure, /controls playsinline preload="none"/);
    assert.doesNotMatch(figure, /autoplay/);
    assert.match(figure, /Earlier build/);
    assert.match(figure, /aria-describedby="clip-steps"/);
    assert.match(figure, /id="clip-steps"/);
  }
});

test('Android keeps its own offer and primary store', () => {
  const html = header('/cadence/songwriting-app-android/');
  assert.equal(stores(html)[0], 'google');
  assert.match(html, /offline/);
  assert.match(html, /unlimited.*free|free.*unlimited/i);
  assert.match(html, /no account or subscription/i);
  assert.doesNotMatch(html, /free cloud sync|coming soon|local writing update/i);
});

test('sound lessons connect distinct writing exercises to the demonstrated rhyme controls', () => {
  const vowel = read('/cadence/resources/assonance-vs-consonance/');
  const phrase = read('/cadence/resources/multi-word-rhymes/');
  assert.ok(vowel.includes('Signal in the Gold'));
  assert.ok(vowel.includes('Song actions → Rhymes → Assonance'));
  assert.ok(phrase.includes('Song actions → Rhymes → Multi-word'));
  for (const html of [vowel, phrase]) {
    const note = html.split('id="workflow-in-practice"')[1].split('</aside>')[0];
    assert.ok(note.includes('href="/cadence/#session-rhyme"'));
    assert.deepEqual(stores(note), ['apple','google']);
    assert.match(note, /free on Android, iPhone and iPad/);
    assert.ok(!stores(header(html === vowel ? '/cadence/resources/assonance-vs-consonance/' : '/cadence/resources/multi-word-rhymes/')).length);
  }
});
