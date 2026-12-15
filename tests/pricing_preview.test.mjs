import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {productFaqs} from '../content/regions.mjs';
test('platform-specific local writing and sync remain qualified in visible copy and structured answers',()=>{
 const faq=productFaqs.find(f=>f.question.includes('optional subscription'));
 assert.match(faq.answer,/private sync for lyrics/);
 assert.match(faq.answer,/Recordings, beats and arrangements stay on the original device/);
 const html=readFileSync(new URL('../cadence/index.html',import.meta.url),'utf8');
 assert.ok(html.includes(faq.answer));
 const schemas=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
 assert.ok(schemas.some(s=>s.mainEntity?.some(q=>q.name===faq.question&&q.acceptedAnswer.text===faq.answer)));
 assert.match(html,/Write for free on Android, iPhone and iPad/);
});
