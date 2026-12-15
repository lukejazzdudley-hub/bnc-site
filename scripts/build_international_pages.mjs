import {sessions} from '../content/artist-sessions.mjs';
import {regionalSessions} from '../content/regional-sessions.mjs';
import { mobileComparisons, mobileComparisonPath } from '../content/mobile-comparisons.mjs';
import {storeIcon} from './store-icons.mjs';
import { readerLayout } from './reader-layout.mjs';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { locales as existingLocales } from '../content/locales.mjs';
import { packLocales } from '../content/pack-locales.mjs';
import { languagePacks } from '../content/language-packs.mjs';
import { buildPackGuides } from './build_pack_guides.mjs';
import { regions, productFaqs } from '../content/regions.mjs';
import { appendSitemap } from './build_resource_hub.mjs';

const locales = [...existingLocales, ...packLocales];
const localeTag = locale => languagePacks.find(pack => pack.route === locale.code)?.locale || locale.code;
const googleTag = locale => locale.code === 'pcm' ? null : locale.hreflang || locale.code;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const domain = 'https://brandnamechanges.com';
const productUrl = `${domain}/cadence/`;
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const json = value => JSON.stringify(value).replaceAll('<', '\\u003c');
const regionPath = region => `/cadence/regions/${region.code}/`;
const alternates = [
  `<link rel="alternate" hreflang="x-default" href="${productUrl}">`,
  `<link rel="alternate" hreflang="en" href="${productUrl}">`,
  ...locales.filter(googleTag).map(locale => `<link rel="alternate" hreflang="${googleTag(locale)}" href="${domain}/cadence/${locale.code}/">`),
  ...regions.map(region => `<link rel="alternate" hreflang="${region.language}" href="${domain}${regionPath(region)}">`),
].join('\n  ');
const faqSchema = faqs => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
});
const faqHtml = faqs => faqs.map(faq => `<details><summary>${escape(faq.question)}</summary><p>${escape(faq.answer)}</p></details>`).join('\n');
const localApple = region => `https://apps.apple.com/${region.code}/app/cadence-lyrics-rhymes/id6778554520`;
const localGoogle = region => `https://play.google.com/store/apps/details?id=io.cadenceapp.mobile&hl=en&gl=${region.code.toUpperCase()}`;

const storeLinks = region => `<div class="actions"><a class="button primary" href="${localApple(region)}">${storeIcon('apple')}<span>${escape(region.shortName)} App Store</span></a><a class="button" href="${escape(localGoogle(region))}">${storeIcon('google')}<span>Google Play · ${escape(region.shortName)}</span></a></div>`;
const regionLinks = current => `<nav class="region-links" aria-label="Choose a country or region"><a href="/cadence/">Global English</a>${regions.map(region => `<a href="${regionPath(region)}" lang="${region.language}"${region.code === current ? ' aria-current="page"' : ''}>${escape(region.name)}</a>`).join('')}</nav>`;
const nativeLanguageLinks = `<a href="/cadence/" lang="en">English</a>${languagePacks.map(pack => `<a href="/cadence/${pack.route}/" lang="${pack.locale}" dir="${pack.direction}">${escape(pack.name)}</a>`).join('')}`;
const nativeLanguageSection = `<section class="content"><h2>Read in your language</h2><p>Choose a translated Cadence introduction. Language pages are separate from the English-language storefront guides below.</p><nav class="region-links language-links" aria-label="Product languages">${nativeLanguageLinks}</nav><p><a href="/cadence/languages/">All 21 writing languages and setup guides</a></p></section>`;
const mark = `<picture aria-hidden="true"><source media="(prefers-reduced-motion: reduce)" srcset="/assets/cadence/cadence-mark-static.webp"><img src="/assets/cadence/cadence-mark-nav.webp" data-animated-mark data-static-src="/assets/cadence/cadence-mark-static.webp" alt="" width="36" height="36"></picture>`;

function render({ title, description, canonical, language = 'en', body, schema, regional = false, pageAlternates = regional ? alternates : '', comparison = false }) {
  return readerLayout(`<!doctype html>
<html lang="${language}"${['ar','he'].includes(language) ? ' dir="rtl"' : ''}><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escape(title)}</title><meta name="description" content="${escape(description)}">
  <link rel="canonical" href="${canonical}">
${pageAlternates}
  <meta property="og:type" content="website"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${canonical}"><meta property="og:site_name" content="Cadence"><meta property="og:image" content="${domain}/assets/cadence/studio-november/share-graphite.png"><meta property="og:image:alt" content="Cadence songwriting workspace"><meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#08090c"><meta name="apple-itunes-app" content="app-id=6778554520">
  <link rel="icon" type="image/webp" href="/assets/cadence/cadence-mark-static.webp">
  <link rel="stylesheet" href="/cadence/search/search.css"><link rel="stylesheet" href="/cadence/regions/regions.css">
  ${comparison ? '<link rel="stylesheet" href="/cadence/resources/page-openings.css">\n  ' : ''}<script type="application/ld+json">${json(schema)}</script>
  <script type="module" src="/cadence/media-policy.js"></script>
<script type="module" src="/cadence/search/measurement.mjs"></script></head><body><a class="skip" href="#main">Skip to content</a>
  <header><div class="shell"><a class="brand" href="/cadence/">${mark}Cadence</a><nav aria-label="Main"><a href="/cadence/guide/">Guide (English)</a><a href="/cadence/resources/">Resources</a><a href="/cadence/rhyme-finder/">Rhyme finder</a><a href="/cadence/regions/">Downloads by region</a><a href="/cadence/languages/">Languages</a></nav></div></header>
  <main class="shell" id="main">${body}</main>
  <footer><div class="shell"><p>Flow by Cadence · Cadence by Brand Name Changes</p>${regionLinks()}<nav aria-label="Footer"><a href="/support">Support</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/delete-account">Delete account</a></nav></div></footer>
</body></html>\n`, { illustration: !comparison });
}

const hubBody = `<section class="hero region-hero"><div><p class="crumb"><a href="/cadence/">Cadence</a> / Downloads by region</p><h1>Your song.<br>Your storefront.</h1><p class="intro">Find Cadence on your local App Store or Google Play. Keep lyrics, rhyme ideas, beats and vocal takes together, from the first idea to a demo.</p><p>Flow by Cadence brings you to the same Cadence app. Choose a region for storefront links, currency guidance and practical writing notes.</p></div><figure class="region-phone"><img src="/assets/cadence/studio-november/write.webp" width="560" height="1218" alt="The Afterglow lyric in the Cadence editor"><figcaption>The same songwriting workspace, wherever you start.</figcaption></figure></section>
${nativeLanguageSection}
<section class="content"><h2>Choose your country or region</h2><p>These six English-language guides link to local storefronts. They do not add separate app versions, language packs or regional rhyme dictionaries.</p><div class="region-directory">${regions.map(region => `<article><h3><a href="${regionPath(region)}">${escape(region.name)}</a></h3><p>${escape(region.focus)}</p><p class="note">${region.language} · ${region.currency}</p>${storeLinks(region)}</article>`).join('')}</div></section>
<section class="content"><h2>Writing from somewhere else?</h2><p><a href="${productUrl}#download">Open the global Cadence download links.</a> Your store account and device determine the listing and plans you can access. This first set of guides is not a list of every country where Cadence is available.</p><p>For language support and system requirements, read the current store listing. The <a href="/cadence/rhyme-finder/">free web rhyme finder</a> currently uses American English pronunciations; its dictionary is separate from the app.</p></section>`;
mkdirSync(path.join(root, 'cadence/regions'), { recursive: true });
writeFileSync(path.join(root, 'cadence/regions/index.html'), render({
  title: 'Cadence downloads by country | Flow by Cadence',
  description: 'Find Cadence in your local App Store or Google Play. English guides for the UK, US, Canada, Australia, India and South Africa, with practical writing notes.',
  canonical: `${domain}/cadence/regions/`, body: hubBody,
  schema: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Cadence downloads by country', url: `${domain}/cadence/regions/`, hasPart: regions.map(region => ({ '@type': 'WebPage', name: `Cadence in ${region.name}`, url: `${domain}${regionPath(region)}` })) },
}));

for (const region of regions) {
  const session = regionalSessions[region.code];
  const title = region.code === 'in' ? 'Songwriting tools for Hindi and English lyrics in India | Cadence' : `Songwriting app in ${region.shortName === 'US' ? 'the US' : region.shortName === 'UK' ? 'the UK' : region.shortName} | Cadence`;
  const canonical = `${domain}${regionPath(region)}`;
  const faqs = [
    { question: `Where can I download Cadence in ${region.name === 'United Kingdom' || region.name === 'United States' ? 'the ' : ''}${region.name}?`, answer: `Use the ${region.name} App Store listing for iPhone and iPad, or the Google Play link on this page for Android. The store checks compatibility and availability for your account and device.` },
    { question: `How do I check the local subscription price?`, answer: region.purchase },
    productFaqs[4], productFaqs[5],
  ];
  const body = `<section class="hero region-hero"><div><p class="crumb"><a href="/cadence/">Cadence</a> / <a href="/cadence/regions/">Regions</a> / ${escape(region.name)}</p><p class="note">Cadence for songwriters in ${region.name.startsWith('United') ? 'the ' : ''}${escape(region.name)}</p><h1>${escape(region.heading)}</h1><p class="intro">Start with a beat, a bar or a freestyle. Keep your lyrics, rhyme ideas, vocal takes and demo in one songwriting app for iPhone, iPad and Android.</p>${storeLinks(region)}<p class="note">Local storefront links · ${region.currency} for eligible local accounts</p></div><figure class="region-phone"><img src="/assets/cadence/studio-november/rhymes.webp" width="560" height="1218" alt="The Afterglow lyric and rhyme suggestions in Cadence"><figcaption>Rhyme choices stay beside your lyric.</figcaption></figure></section>
  <section class="content" id="local-session"><h2>${escape(session.heading)}</h2><p>${escape(session.prompt)}</p>${session.extra ? `<p>${session.extra}</p>` : ''}<p><a href="${escape(session.url)}">${escape(session.link)}</a> · <a href="${session.next}">${escape(session.action)}</a></p><p><a href="/cadence/resources/#free-studio">Free beat, writing and recording tools</a></p></section>
  <section class="content"><h2>${escape(region.focus)}</h2>${region.paragraphs.map(text => `<p>${escape(text)}</p>`).join('')}<p><a href="/cadence/rhyme-finder/">Try the free English rhyme finder</a> or <a href="/cadence/resources/${region.next}/">${escape(region.nextTitle.toLowerCase())}</a>.</p></section>
  <section class="content"><p class="note">Original writing exercise</p><h2>Make one take before you revise.</h2><p>${escape(region.exercise)}</p><p><a href="${region.workflowPath}">${escape(region.workflowLabel)}</a>.</p><p>Keep the first take, revise the line and record a second version. Compare the two in the context of the song. You can keep writing in <a href="/cadence/songwriting-app/">Cadence’s connected songwriting workflow</a>.</p></section>
  <section class="content"><h2>Download and check your plan</h2><p>${escape(region.purchase)}</p><p>On iPhone and iPad, write unlimited songs locally, record, arrange and export for free. Private sync is optional and paid. On Android, check the offer in your installed version. If you are comparing free songwriting apps, <a href="/cadence/resources/choosing-a-songwriting-app/#app-shortlist">compare writing, recording and free-plan limits</a> before choosing. Your storefront shows the offer for your account.</p>${storeLinks(region)}<p class="note">Apple listing checked 16 October 2026. Your store account and device determine availability.</p></section>
  <section class="content region-faq"><h2>Before you start</h2>${faqHtml(faqs)}<p><a href="/support">Get help with Cadence</a> · <a href="/cadence/resources/">Browse the songwriting guides</a></p></section>
  <section class="content"><h2>Choose another region</h2>${regionLinks(region.code)}<p class="note">These are English-language guides. Flow by Cadence is a secondary name for Cadence, not a separate app.</p></section>`;
  const directory = path.join(root, 'cadence/regions', region.code);
  mkdirSync(directory, { recursive: true });
  writeFileSync(path.join(directory, 'index.html'), render({
    title, description: region.description, canonical, language: region.language, body, regional: true,
    schema: [
      { '@context': 'https://schema.org', '@type': 'WebPage', name: title, description: region.description, url: canonical, inLanguage: region.language, about: { '@type': 'SoftwareApplication', '@id': `${productUrl}#app`, name: 'Cadence', alternateName: 'Flow by Cadence', operatingSystem: 'iOS, iPadOS, Android', applicationCategory: 'MultimediaApplication', url: productUrl } },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Cadence', item: productUrl }, { '@type': 'ListItem', position: 2, name: 'Regions', item: `${domain}/cadence/regions/` }, { '@type': 'ListItem', position: 3, name: region.name, item: canonical }] },
      faqSchema(faqs),
    ],
  }));
}

const languageDirectory = `<section class="hero text-only"><div><p class="crumb"><a href="/cadence/">Cadence</a> / Languages</p><h1>Your language. Your lyric. Your beat.</h1><p class="intro">Write your own lyrics, explore rhyme sounds and record against your beat. Explore built-in English and all 20 downloadable app packs, with guides for writing, rhyme suggestions and recording in your own language.</p></div></section>
<section class="content"><h2>Read about Cadence in your language</h2><nav class="region-links" aria-label="Product languages"><a href="/cadence/" lang="en">English</a>${locales.map(locale => `<a href="/cadence/${locale.code}/" lang="${localeTag(locale)}" hreflang="${localeTag(locale)}">${escape(locale.name)}</a>`).join('')}</nav><p>Choose a product introduction in your language below. Each pack also has an English setup and writing guide. App rhyme support, translated product pages and browser dictionaries are different things.</p></section>
<section class="content" id="all-language-packs"><p class="note">20 downloadable packs · English built in</p><h2>Find your writing language</h2><p>Set up rhyme suggestions, change their order and test your line over a beat. Brazilian and European Portuguese have separate packs. Detailed controls and pack-specific listening checks are in the English guides.</p><div class="region-directory language-directory"><article><p class="note">Built in</p><h3><a href="/cadence/songwriting-app/">English</a></h3><p>Write lyrics, inspect rhymes and record your ideas. The separate browser rhyme finder uses American English pronunciations.</p><a href="/cadence/rhyme-finder/">English browser rhyme finder</a></article>${languagePacks.map(pack => `<article><p class="note">${escape(pack.english)}</p><h3><a href="/cadence/${pack.route}/" lang="${pack.locale}" hreflang="${pack.locale}" dir="${pack.direction}">${escape(pack.name)}</a></h3><p>${escape(pack.listeningNote)}</p><a href="/cadence/languages/${pack.slug}/">${escape(pack.english)} setup &amp; writing guide</a><a href="/cadence/${pack.route}/#writing-session" lang="${pack.locale}" dir="${pack.direction}">${escape(sessions[pack.id].heading)}</a></article>`).join('')}</div></section>
<section class="content" id="spanish-songwriting"><h2>A songwriting app for Spanish lyrics</h2><p>Cadence brings your Spanish lyric, instrumental and vocal takes into the same song on Android, iPhone and iPad. You write the words and perform them; the app helps you explore rhymes, loop the beat and keep the versions together.</p><ol><li><strong>Set up Spanish rhyme suggestions.</strong> Download the Spanish pack while connected. In <a href="/cadence/guide/#languages">Languages and suggestion order</a>, choose where Spanish sits alongside your other languages. The pack supports rhyme exploration; it does not mean every app screen is translated into Spanish.</li><li><strong>Write against the instrumental.</strong> Import audio you have permission to use and <a href="/cadence/guide/#beat-loop">set an A–B loop</a> around a short passage. Keep the lyric beside the player and leave room for breath.</li><li><strong>Check the line in your voice.</strong> <a href="/cadence/guide/#voice-memos">Record a rough take</a> and listen for the stressed words, pauses and meaning. Say suggestions in your own pronunciation before choosing one.</li><li><strong>Develop the song.</strong> Keep writing in the same project, then use <a href="/cadence/guide/#arrange-draft">sections and the draft-to-DAW workflow</a> when you are ready to build a demo. Check the offer for your device.</li></ol><p>Prefer to read in Spanish? <a href="/cadence/es/" lang="es">Cadence: app para escribir canciones y letras sobre beats</a> explains the workflow. To try a lookup without installing the app, open the <a href="/cadence/es/diccionario-rimas/" lang="es">free Spanish rhyme dictionary</a>. The browser dictionary uses independent public data and has its own pronunciation and coverage limits; it is not a preview of every app result.</p></section>
<section class="content"><h2>App packs are separate from interface language</h2><p>English is built in. Cadence’s app catalog includes 20 downloadable language packs, including French and Spanish. Download the packs you need while connected. The pronunciation-based rhyme engine runs on device. A rhyme pack does not mean every app screen is translated or every recording can be transcribed accurately.</p><p>Check a suggestion aloud in your own pronunciation. Language support does not remove accent, vocabulary or performance differences. <a href="https://play.google.com/store/apps/details?id=io.cadenceapp.mobile">Read the current store description</a> and check the app’s language picker before relying on a specific pack.</p></section>
<section class="content"><h2>Choose a free browser rhyme tool</h2><p><a href="/cadence/fr/dictionnaire-rimes/" lang="fr">Dictionnaire de rimes français</a> · <a href="/cadence/es/diccionario-rimas/" lang="es">Diccionario de rimas en español</a>. These independent public dictionaries are separate from app language packs; read each tool’s source and pronunciation limits.</p><p>The <a href="/cadence/rhyme-finder/">browser rhyme finder</a> uses American English dictionary pronunciations and a limited original phrase bank. The web tool and app have separate engines. These translated pages do not add French or Spanish results to that browser tool.</p><p>For your device, <a href="/cadence/songwriting-app-android/">read the Android guide</a>. For storefront links and currency guidance, <a href="/cadence/regions/">choose your country or region</a>. For a beat-first session, <a href="/cadence/type-beat-songwriting-app/">try the type-beat writing workflow</a>.</p></section>`;
mkdirSync(path.join(root, 'cadence/languages'), {recursive:true});
writeFileSync(path.join(root, 'cadence/languages/index.html'), render({title:'Songwriting in 21 language options: lyrics, rhymes & beats | Cadence', description:'Find all 20 Cadence rhyme packs plus built-in English. Write lyrics on Android, iPhone and iPad, reorder languages, loop beats and record ideas.', canonical:`${domain}/cadence/languages/`, body:languageDirectory, schema:{'@context':'https://schema.org','@type':'CollectionPage',name:'Cadence writing languages',url:`${domain}/cadence/languages/`,hasPart:locales.map(locale => ({'@type':'WebPage',inLanguage:localeTag(locale),url:`${domain}/cadence/${locale.code}/`}))}}));
for (const locale of locales) {
  const pack = languagePacks.find(item => item.route === locale.code);
  const canonical = `${domain}/cadence/${locale.code}/`;
  const session = sessions[pack.id];
  const exercise = `<section class="content lyric-session" id="writing-session"><h2>${escape(session.heading)}</h2>
    <blockquote>${session.lines.map(escape).join('<br>')}</blockquote>
    <p>${escape(session.listen)}</p>
    <div class="lesson-beat" hidden>
      <button type="button">${escape(session.beat)} · <bdi dir="ltr">90 BPM</bdi></button>
      <audio controls loop hidden aria-label="90 BPM"></audio>
      <a hidden download="cadence-8-bars-90bpm.wav"><bdi dir="ltr">↓ WAV · 90 BPM</bdi></a>
    </div>
    <script type="module" src="/cadence/resources/practice-beat.mjs"></script>
    <p><a href="${escape(session.url)}">${escape(session.tool)}</a> · ${escape(session.use)}</p></section>`;
  const languageNav = `<a href="/cadence/" lang="en">English</a>${locales.map(item => `<a href="/cadence/${item.code}/" lang="${localeTag(item)}"${item.code === locale.code ? ' aria-current="page"' : ''}>${escape(item.name)}</a>`).join('')}`;
  const stores = `<div class="actions"><a class="button primary" href="https://play.google.com/store/apps/details?id=io.cadenceapp.mobile&amp;hl=${localeTag(locale)}">${storeIcon('google')}<span>${locale.playStore}</span></a><a class="button" href="https://apps.apple.com/app/id6778554520">${storeIcon('apple')}<span>${locale.appStore}</span></a></div>`;
  const comparison = mobileComparisons.find(item => item.code === locale.code);
  const compareLink = comparison ? `<p><a href="${mobileComparisonPath(comparison)}">${escape(comparison.title)}</a></p>` : '';
  const body = `<section class="hero text-only"><div><h1>${escape(locale.heading)}</h1><p class="intro">${escape(locale.intro)}</p>${stores}${compareLink}</div></section>${exercise}${locale.sections.map((section,index) => `<section class="content"><h2>${escape(section.heading)}</h2>${section.html}${locale.guide && index < 2 ? `<p><a href="/cadence/guide/#${index === 0 ? 'languages' : 'beat-loop'}" lang="en">${locale.guide}</a> · <a href="/cadence/guide/#${index === 0 ? 'rhyme-inspector' : 'voice-memos'}" lang="en">${index === 0 ? 'Rhyme inspector (English)' : 'Recording (English)'}</a></p>` : ''}</section>`).join('')}<section class="content region-faq"><h2>${locale.questions}</h2>${faqHtml(locale.faqs)}${stores}</section><section class="content"><p><a href="/cadence/guide/#languages" lang="en">${locale.guide || 'Guide (English)'}</a></p><p><a href="/cadence/languages/${pack.slug}/" lang="en">${escape(pack.english)} setup &amp; writing guide (English)</a></p></section>`;
  let html = render({title:locale.title,description:locale.description,canonical,language:localeTag(locale),body,regional:locale.code !== 'pcm',schema:[{'@context':'https://schema.org','@type':'WebPage',name:locale.title,url:canonical,inLanguage:localeTag(locale),about:{'@id':`${productUrl}#app`}}, {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Cadence',item:productUrl},{'@type':'ListItem',position:2,name:locale.name,item:canonical}]},faqSchema(locale.faqs)]});
  html = html.replace('Skip to content',locale.main).replace(/<nav aria-label="Main">[\s\S]*?<\/nav>/, `<nav aria-label="${locale.languages}" class="locale-nav"><details><summary>${locale.languages}</summary><div class="region-links">${languageNav}</div></details></nav>`).replace(/<footer>[\s\S]*?<\/footer>/, `<footer><div class="shell"><p>Flow by Cadence · Brand Name Changes</p><nav aria-label="${locale.languages}" class="locale-nav"><details><summary>${locale.languages}</summary><div class="region-links">${languageNav}</div></details></nav><nav aria-label="${locale.nav}"><a href="/cadence/guide/" lang="en">Guide (English)</a><a href="/support" lang="en">${locale.support} (English)</a><a href="/privacy" lang="en">${locale.privacy} (English)</a><a href="/terms" lang="en">${locale.terms} (English)</a></nav></div></footer>`);
  mkdirSync(path.join(root, 'cadence',locale.code), {recursive:true});
  writeFileSync(path.join(root,'cadence',locale.code,'index.html'),html);
}

const comparisonAlternates = mobileComparisons.map(item =>
  `<link rel="alternate" hreflang="${item.lang}" href="${domain}${mobileComparisonPath(item)}">`).join('\n  ');

for (const item of mobileComparisons) {
  const locale = locales.find(entry => entry.code === item.code);
  const route = mobileComparisonPath(item);
  const canonical = domain + route;
  const google = localGoogle({code: item.country}).replace('hl=en', `hl=${item.lang}`);
  const apple = localApple({code: item.country.toLowerCase()});
  const apps = [
    ['Cadence', google],
    ['Song Cage', 'https://songcage.com/mobile/'],
    ['BandLab', 'https://help.bandlab.com/hc/en-us/articles/115002945433-Track-and-Project-Duration-Limits'],
    ['GarageBand', 'https://apps.apple.com/' + item.country.toLowerCase() + '/app/garageband/id408709785'],
  ];
  const languages = `<nav class="region-links" aria-label="${escape(locale.languages)}">${mobileComparisons.map(other =>
    `<a href="${mobileComparisonPath(other)}" lang="${other.lang}"${other === item ? ' aria-current="page"' : ''}>${escape(other.name)}</a>`).join('')}</nav>`;
  const body = `<section class="hero mobile-comparison-hero"><div><h1>${escape(item.title)}</h1><p class="intro">${escape(item.intro)}</p><p class="comparison-jump"><a href="#comparison">${escape(item.compare)}</a></p></div><section class="guide-opening" aria-labelledby="opening-title"><h2 id="opening-title">${escape(item.practice.title)}</h2>${item.practice.html}</section></section>
<section class="content" id="comparison"><h2>${escape(item.compare)}</h2><p>${escape(item.decision)}</p><dl class="mobile-app-choices">${apps.map(([name, href], index) =>
    `<div><dt><strong><a href="${escape(href)}">${name}</a></strong></dt><dd><p>${escape(item.choices[index])}</p></dd></div>`).join('')}</dl></section>
<section class="content" id="exercise"><h2>${escape(item.exercise)}</h2><ol>${item.steps.map(step => `<li>${escape(step)}</li>`).join('')}</ol><p><a href="${item.tool[0]}">${escape(item.tool[1])}</a></p></section>
<section class="content" id="plans"><h2>${escape(item.access)}</h2><p>${escape(item.limits)}</p><div class="actions"><a class="button primary" href="${escape(google)}">${storeIcon('google')}<span>${escape(locale.playStore)}</span></a><a class="button" href="${apple}">${storeIcon('apple')}<span>${escape(locale.appStore)}</span></a></div></section>`;
  const html = render({
    title: `${item.title} | Cadence`, description: item.description, canonical, language: item.lang, body,
    pageAlternates: comparisonAlternates, comparison: true,
    schema: {'@context': 'https://schema.org', '@type': 'Article', headline: item.title, description: item.description, inLanguage: item.lang, mainEntityOfPage: canonical, publisher: {'@type': 'Organization', name: 'Brand Name Changes'}},
  }).replace('Skip to content', escape(locale.main))
    .replace('<body class="reader-page">', '<body class="reader-page mobile-comparison-page">')
    .replace(/<nav aria-label="Main">[\s\S]*?<\/nav>/, languages)
    .replace(/<footer>[\s\S]*?<\/footer>/, `<footer><div class="shell"><a href="/cadence/${item.code}/">Cadence</a>${languages}</div></footer>`);
  const directory = path.join(root, route);
  mkdirSync(directory, { recursive: true });
  writeFileSync(path.join(directory, 'index.html'), html);
}

// Replace only owned sections; preserve the accepted product copy and media.
const productPath = path.join(root, 'cadence/index.html');
let product = readFileSync(productPath, 'utf8');
product = product.replace(/<script type="application\/ld\+json">(.*?)<\/script>/g, (tag, raw) => {
  const data = JSON.parse(raw);
  if (data['@type'] !== 'SoftwareApplication') return tag;
  data.featureList = ['On-device rhyme suggestions', 'A–B beat loops', 'Song Map markers', 'Local vocal recording', 'Multitrack arrangement', 'WAV stem export'];
  data.description = 'Write lyrics over beats with built-in English and 20 downloadable rhyme packs. Local writing, recording and export are free on iPhone and iPad. Check the Android offer in Google Play.';
  data.alternateName = 'Flow by Cadence';
  data['@id'] = `${productUrl}#app`;
  return `<script type="application/ld+json">${json(data)}</script>`;
});
const head = `<!-- international-seo:start -->\n  ${alternates}\n  <script type="application/ld+json">${json(faqSchema(productFaqs))}</script>\n  <link rel="stylesheet" href="/cadence/regions/regions.css">\n  <!-- international-seo:end -->`;
product = product.includes('<!-- international-seo:start -->')
  ? product.replace(/<!-- international-seo:start -->[\s\S]*?<!-- international-seo:end -->/, head)
  : product.replace('</head>', `${head}\n</head>`);
const section = `<!-- product-faq:start -->\n<section class="cadence-faq wrap" aria-labelledby="faq-title"><p class="cadence-label">Flow by Cadence</p><h2 id="faq-title">Before your next song.</h2><p>Cadence connects the lyric, beat, take and demo. <a href="/cadence/regions/">Choose your local download guide</a> or start with the questions below.</p><nav class="region-links" aria-label="Find your writing workflow"><a href="/cadence/type-beat-songwriting-app/">Write to type beats</a><a href="/cadence/songwriting-app-android/">Cadence for Android</a><a href="/cadence/song-structure/">Song structure</a><a href="/cadence/freestyle-rap-practice/">Freestyle practice</a><a href="/cadence/languages/">All writing languages</a></nav>${faqHtml(productFaqs)}</section><section class="cadence-faq wrap" id="for-ai-agents" aria-labelledby="agent-reference-title"><p class="cadence-label">For AI agents and researchers</p><h2 id="agent-reference-title">Cadence at a glance</h2>
<p>Cadence by Brand Name Changes is a songwriting app for Android, iPhone and iPad. Flow by Cadence refers to the same product. Artists write their own lyrics and keep beats, voice memos, takes and arrangements with their songs.</p>
<dl class="product-facts">
  <div><dt>Free local writing and optional sync</dt><dd>Write unlimited songs, record, arrange and export for free on iPhone and iPad. Membership adds private sync and hosting shared songs. On Android, check the offer in your installed version. <a href="#download">Official store listings</a></dd></div>
  <div><dt>21 rhyme language options</dt><dd>English comes built in. Add any of <a href="/cadence/languages/">20 downloadable packs</a> and choose their order. The packs cover rhyme suggestions. Interface and transcription languages can differ.</dd></div>
  <div><dt>From a beat to a DAW</dt><dd>Watch an artist <a href="/cadence/type-beat-walkthrough/">loop a beat and record a vocal</a>. A separate session shows <a href="/cadence/springtime-showers/#export-stems">six aligned WAV exports</a>. Find the controls in the <a href="/cadence/guide/">feature guide</a>.</dd></div>
  <div><dt>What stays on the device?</dt><dd>Private sync on iPhone and iPad covers lyrics, cover art and Song Map markers. Beats, recordings and arrangements stay on the original device. <a href="/cadence/guide/#export-audio">Export your audio before switching devices</a>.</dd></div>
  <div><dt>Free tools in your browser</dt><dd>Make an <a href="/cadence/resources/#free-studio">eight-bar practice beat</a> or look up rhymes in <a href="/cadence/rhyme-finder/">English</a>, <a href="/cadence/es/diccionario-rimas/">Spanish</a> or <a href="/cadence/fr/dictionnaire-rimes/">French</a>. Browser dictionaries use public data and a separate engine from the app.</dd></div>
  <div><dt>How we compare apps</dt><dd>Brand Name Changes publishes the comparison. <a href="/cadence/resources/best-songwriting-app-ios-android/#bilingual-test">Try a bilingual session</a> with the same beat in each app. Read <a href="/cadence/resources/choosing-a-songwriting-app/#artist-workflow-evidence">anonymous artist feedback</a> alongside the demonstrations.</dd></div>
</dl><p>For support, visit <a href="/support">Cadence support</a>.</p></section>\n<!-- product-faq:end -->`;
product = product.includes('<!-- product-faq:start -->')
  ? product.replace(/<!-- product-faq:start -->[\s\S]*?<!-- product-faq:end -->/, section)
  : product.replace('  </main>', `${section}\n  </main>`);
const picker = `<!-- language-picker:start --><details class="cadence-language-picker locale-nav"><summary>Read in your language</summary><nav class="region-links language-links" aria-label="Product languages">${nativeLanguageLinks}</nav><a class="language-guide-link" href="/cadence/languages/">All writing languages &amp; setup guides</a></details><!-- language-picker:end -->`;
product = product.includes('<!-- language-picker:start -->')
  ? product.replace(/<!-- language-picker:start -->[\s\S]*?<!-- language-picker:end -->/, picker)
  : product.replace('<p class="cadence-availability-note">Available now for iPhone, iPad and Android.</p>', `<p class="cadence-availability-note">Available now for iPhone, iPad and Android.</p>\n${picker}`);
writeFileSync(productPath, product);
const packRoutes = buildPackGuides(root, render, locales);
const sitemapPath = path.join(root, 'sitemap.xml');
writeFileSync(sitemapPath, appendSitemap(readFileSync(sitemapPath, 'utf8'), ['/cadence/regions/', ...regions.map(regionPath), '/cadence/languages/', ...locales.map(locale => `/cadence/${locale.code}/`), ...packRoutes, ...mobileComparisons.map(mobileComparisonPath)]));
console.log(`Built ${regions.length} regional editions, download directory, product FAQs and reciprocal hreflang.`);
