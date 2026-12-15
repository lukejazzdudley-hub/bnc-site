import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {regions} from '../content/regions.mjs';
import {storeFor} from '../cadence/search/measurement.mjs';

const read = route => readFileSync(new URL('../cadence/' + route + 'index.html', import.meta.url), 'utf8');
const android = read('songwriting-app-android/');
const product = read('');
const comparison = read('resources/best-songwriting-apps-for-android/');
const schema = html => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m => JSON.parse(m[1]));
const productId = 'https://brandnamechanges.com/cadence/#app';

test('the Android and product pages agree on unlimited local writing and paid sync', () => {
  assert.match(android, /id="free-local-writing"/);
  for (const page of [android,product]) {
    const faq = schema(page).find(node => node['@type'] === 'FAQPage');
    const answer = faq.mainEntity.find(q => /free.*Android|Android.*free/i.test(q.name))?.acceptedAnswer.text;
    assert.ok(answer);
    assert.match(answer, /no account or subscription/i);
    assert.match(answer, /record, arrange, mix and export/i);
    assert.match(answer, /membership|subscription.*sync/i);
    assert.match(answer, /unlimited.*free|free.*unlimited/i);
    assert.match(answer, /on (?:your|the) (?:device|phone)/i);
    assert.doesNotMatch(answer, /planned|2026|this week|coming soon|free cloud|local writing update/i);
    assert.ok(page.split('<main')[1].includes(answer));
    assert.doesNotMatch(page, /three free notes|free (?:this|next) week|now free on Android/i);
    assert.ok(schema(page).every(node=>!node.offers));
  }
  assert.match(android.split('<h1>')[1].split('</header>')[0], /no account or subscription/i);
  assert.match(android, /io\.cadenceapp\.mobile/);
  assert.match(android, /Cadence: Lyrics &amp; Rhymes/);
  assert.ok(android.includes('/cadence/#for-ai-agents'));
});

test('no legacy Android plan caveats remain on the public Cadence routes', () => {
  const sitemap = readFileSync(new URL('../sitemap.xml', import.meta.url), 'utf8');
  const routes = [...sitemap.matchAll(/<loc>https:\/\/brandnamechanges\.com\/cadence\/([^<]*)<\/loc>/g)];
  assert.ok(routes.length > 80);
  for (const [,route] of routes) {
    const html = read(route);
    assert.doesNotMatch(html, /local writing update|check (?:your |the |your installed )?Android (?:access|version|build|app for sync)|check recording, export|Android the free filter covers|Rap Lyrics &(?:amp;)? Rhymes on Google Play|optional sync on iOS|three free notes/i, route);
  }
});

test('official product, publisher and Android guide references are consistent', () => {
  const app = schema(product).find(node=>node['@id']===productId);
  assert.equal(app.publisher['@id'],'https://brandnamechanges.com/#studio');
  assert.deepEqual(app.sameAs.map(storeFor),['apple','google']);
  assert.ok(app.description.includes('Android, iPhone and iPad'));
  const guide = schema(android).find(node=>node['@type']==='WebPage');
  assert.equal(guide.about['@id'],productId);
  assert.ok(guide.description.includes('Android'));
  assert.ok(schema(comparison).find(node=>node['@type']==='Article').mentions.some(node=>node['@id']===productId));
  assert.ok(product.includes('href="#for-ai-agents"'));
  assert.ok(!product.includes('Get free writing exercises by email'));
  assert.ok(product.includes('/cadence/songwriting-app-android/#free-local-writing'));
});

test('the Android comparison opens with Google Play and explains the scope of free writing', () => {
  const hero = comparison.split('<h1>')[1].split('</header>')[0];
  const stores = [...hero.matchAll(/href="([^"]+)"/g)].map(m => storeFor(m[1])).filter(Boolean);
  assert.deepEqual(stores,['google']);
  assert.match(hero,/unlimited.*free|free.*unlimited/i);
  for (const html of [comparison,read('resources/choosing-a-songwriting-app/'),read('resources/best-songwriting-app-ios-android/')]) {
    assert.ok(html.includes('/cadence/songwriting-app-android/#free-local-writing'));
  }
  assert.match(android, /id="android-first-song"/);
  assert.ok(comparison.includes('href="#android-free"'));
});

test('each regional introduction covers Android and distinguishes writing from store purchases', () => {
  for (const region of regions) {
    assert.match(region.intro, /free on Android, iPhone and iPad/);
    const page = read('regions/' + region.code + '/');
    assert.ok(page.includes(region.intro));
    assert.ok(page.includes(region.currency));
  }
});

test('translated plan sections explain free Android writing in the local language', () => {
  const terms = {
    es:'gratis', fr:'gratuitement', pt:'de graça', 'pt-pt':'gratuitamente',
    de:'kostenlos', it:'gratis', ru:'бесплатно', ar:'مجانًا', hi:'मुफ़्त', ko:'무료',
    he:'בחינם', ja:'無料', tr:'ücretsiz', id:'gratis', ms:'percuma', pl:'bezpłatnie',
    tl:'libre', vi:'miễn phí', yo:'lọ́fẹ̀ẹ́', pcm:'free',
  };
  for (const [route, term] of Object.entries(terms)) {
    const paragraphs = [...read(route + '/').matchAll(/<p>([^<]*)<\/p>/gu)].map(m => m[1]);
    const plan = paragraphs.find(p=>p.includes(term) && /iPhone|آيفون|iPhonie/.test(p) && /Android|أندرويد/.test(p));
    assert.ok(plan?.split(/[.!?।。]/u).some(sentence => sentence.includes(term) && /Android|أندرويد/.test(sentence) && /iPhone|آيفون|iPhonie/.test(sentence)), route);
  }
});
