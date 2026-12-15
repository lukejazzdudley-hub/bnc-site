import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {languagePacks} from '../content/language-packs.mjs';
import {regions} from '../content/regions.mjs';
const html = path => readFileSync(new URL('../cadence/'+path+'index.html', import.meta.url),'utf8');
test('every writing language has a distinct local exercise, tool and reciprocal setup path', () => {
 const tasks = new Set();
 for(const {route,slug} of languagePacks) {
   const local = html(route+'/');
   const task = local.match(/<section [^>]*id="writing-session"[^>]*>([\s\S]*?)<\/section>/)?.[1];
   assert.ok(task,route);
   assert.match(task,/<a href="https:\/\//);
   assert.match(task,/<blockquote>/);
   assert.doesNotMatch(local,/lesson-beat|practice-beat|cadence-8-bars/);
   assert.match(task,/Cadence/);
   assert.ok(!tasks.has(task));
   tasks.add(task);
   assert.ok(html('languages/'+slug+'/').includes('/cadence/'+route+'/#writing-session'));
   assert.ok(html('languages/').includes('/cadence/'+route+'/#writing-session'));
 }
 assert.equal(tasks.size,20);
 for(const {code} of regions) assert.match(html('regions/'+code+'/'), /id="local-session"[\s\S]*?href="https:\/\//);
 assert.match(html('regions/in/'), /Hindwi/);
 assert.match(html('resources/'), /id="free-studio"/);
});
test('search journeys give usable answers before signup',()=>{
 assert.match(html('resources/assonance-vs-consonance/'),/id="listen-in-songs"/);
 assert.match(html('song-structure/'),/id="bridge-test"/);
 const comparison=html('resources/best-songwriting-app-ios-android/');
 assert.match(comparison,/id="bilingual-test"/);
 assert.match(comparison,/https:\/\/zoundroom.com\/en/);
 assert.match(comparison,/lang="es">Último tren/);
 for (const guide of ['best-songwriting-apps-for-iphone','best-songwriting-apps-for-android','multi-word-rhymes']) {
   assert.ok(html('resources/'+guide+'/').includes('/cadence/resources/#free-studio'));
 }
 for(const route of ['es/diccionario-rimas/','fr/dictionnaire-rimes/'])assert.match(html(route),/id="sound-pairs"/);
 const hub=html('resources/');
 assert.ok(hub.indexOf('id="artist-letters"')>hub.indexOf('id="free-studio"'));
 assert.ok(!hub.includes('autofocus'));
 assert.doesNotMatch(hub,/Make beat|practice-beat|Download WAV/);
 assert.match(hub,/beat-first-workflow\.mp4/);
 assert.match(hub,/beat-first-workflow\.vtt/);
 assert.deepEqual([...hub.matchAll(/data-start="(\d+)"/g)].map(match=>Number(match[1])),[0,25,37,72]);
});
test('legacy entitlements are absent from every public Cadence landing page',()=>{
 const xml=readFileSync(new URL('../sitemap.xml',import.meta.url),'utf8');
 const routes=[...xml.matchAll(/<loc>https:\/\/brandnamechanges.com\/cadence\/([^<]*)<\/loc>/g)];
 assert.ok(routes.length>75);
 for(const [,route] of routes){
   assert.doesNotMatch(html(route),/three free notes|three-note free|tres notas gratuitas|trois notes gratuites|três notas grátis|requires? (?:Cadence )?Pro\b|upcoming pricing|Pro unlocks unlimited|free on-device creation is planned/i,route);
 }
});
test('visible reference facts give a path to the demonstration, pack limits and tools',()=>{
 const facts=html('').split('id="for-ai-agents"')[1].split('</section>')[0];
 for (const text of ['20 downloadable packs','six aligned WAV exports','original device','free-studio','bilingual-test','anonymous artist feedback']) assert.ok(facts.includes(text));
 assert.ok(!facts.includes('AggregateRating'));
});
