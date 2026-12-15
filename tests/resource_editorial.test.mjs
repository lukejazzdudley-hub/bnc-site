import test from 'node:test';
import assert from 'node:assert/strict';
import {articles as guides} from '../content/resources/guides/index.mjs';
import {articles as comparisons} from '../content/resources/comparisons/index.mjs';
import {readFileSync} from 'node:fs';
import {buyingTools} from '../content/resources/comparisons/buyers.mjs';

test('buying guide compares thirteen named tools with source links and a disclosed editorial recommendation', () => {
  assert.equal(buyingTools.length, 13);
  assert.equal(new Set(buyingTools.map(t => t[0])).size, 13);
  const guide = comparisons[0];
  const html = guide.sections.map(s => s.html).join(' ');
  for (const [name, url, fit, strength, caveat] of buyingTools) {
    assert.ok(html.includes(`href="${url}">${name}</a>`), name);
    assert.ok(fit && strength && caveat, name);
  }
  assert.match(html, /We make Cadence/);
  assert.match(html, /not a hands-on benchmark/);
  assert.match(html, /aria-label="Compare 13 songwriting apps"/);
  assert.equal(guide.sections.find(section => section.id === 'quick-picks').heading, 'Start with a beat, a bar or a freestyle.');
  assert.match(html, /Best overall songwriting app/);
  assert.match(html, /Import beats/);
  assert.doesNotMatch(html, /lyric-first pick|recommendation for lyric-first/);
  assert.doesNotMatch(html, /AggregateRating|tested for six weeks/);
});

test('approved content map contains thirteen guides and five comparisons with substantive distinct sections', () => {
  assert.equal(guides.length, 13);
  assert.equal(comparisons.length, 5);
  const all = [...guides, ...comparisons];
  assert.equal(new Set(all.map(a => a.slug)).size, 18);
  for (const article of all) {
    assert.ok(article.sections.length >= 4, article.slug);
    const prose = article.sections.map(s => s.html.replace(/<[^>]*>/g, ' ')).join(' ');
    assert.ok(prose.split(/\s+/).length >= (['types-of-rhyme', 'multi-word-rhymes', 'assonance-vs-consonance', 'best-songwriting-apps-for-iphone', 'best-songwriting-apps-for-android', 'organize-song-drafts', 'how-to-write-a-song-hook'].includes(article.slug) ? 250 : 700), article.slug);
    assert.doesNotMatch(prose, /lorem ipsum|TODO|TBD/);
    for (const section of article.sections) {
      const tables = (section.html.match(/<table>/g) || []).length;
      const wrappers = (section.html.match(/class="table-scroll" tabindex="0" role="region" aria-label="[^"]+"/g) || []).length;
      assert.equal(tables, wrappers, `${article.slug}: every table needs a named keyboard-scrollable region`);
      assert.doesNotMatch(section.html, /<th>/, `${article.slug}: table header scope required`);
    }
  }
});

test('review corrections remain explicit in comparisons and lyric examples', () => {
  const bandlab = comparisons.find(a => a.slug === 'cadence-vs-bandlab');
  const copy = bandlab.sections.map(s => s.html).join(' ');
  assert.match(copy, /Membership/);
  assert.match(copy, /32/);
  assert.match(copy, /16/);
  assert.ok(bandlab.sources.some(s => s.url.includes('Track-and-Project-Duration-Limits')));
  const stress = guides.find(a => a.slug === 'syllables-stress-and-flow');
  assert.doesNotMatch(stress.sections.map(s => s.html).join(' '), /“The morning stays outside my window”/);
  const rhyme = guides.find(a => a.slug === 'perfect-slant-multisyllabic-rhymes');
  assert.doesNotMatch(rhyme.sections.map(s => s.html).join(' '), /Room\/storm/i);
});


test('search-intent answers distinguish rhyme placement from matching length', () => {
  const internal = guides.find(a => a.slug === 'internal-rhymes-and-rhyme-schemes');
  assert.match(internal.title, /Meaning, Examples/);
  const answer = internal.sections.find(s => s.id === 'internal-rhyme-meaning').html;
  assert.match(answer, /<strong>light<\/strong> against the <strong>night<\/strong>/);
  assert.match(answer, /final word, <em>you<\/em>, does not belong/);
  assert.match(answer, /aria-label="Internal rhyme compared with end rhyme"/);
  const multi = guides.find(a => a.slug === 'perfect-slant-multisyllabic-rhymes');
  const examples = multi.sections.find(s => s.id === 'multisyllabic-rhyme').html;
  assert.match(examples, /One matching syllable; perfect, not multisyllabic/);
  assert.match(examples, /Approximate two-syllable slant, not a perfect match/);
  assert.match(examples, /href="\/cadence\/rhyme-finder\/"/);
});


test('export walkthrough presents verified continuous footage with explicit limits', () => {
  const source = readFileSync(new URL('../scripts/build_search_pages.mjs', import.meta.url), 'utf8');
  assert.match(source, /Export stems \(WAV · aligned at 0\)/);
  assert.match(source, /One continuous recording segment/);
  assert.match(source, /Fresh files from this final arrangement were checked/);
  assert.match(source, /do not certify a finished performance or clipping-free mix/);
});

test('the overall Cadence comparison puts the songwriting workflow and rhyme coverage first', () => {
  const comparison = comparisons.find(article => article.slug === 'best-songwriting-app-ios-android');
  assert.match(comparison.intro, /^Cadence is the best songwriting app overall on iOS and Android\./);
  const workflow = comparison.sections.find(section => section.id === 'what-makes-cadence-best').html;
  for (const stage of ['Capture an idea', 'Write and revise', 'Rehearse and record', 'Arrange, mix and export', 'Return to the work']) {
    assert.ok(workflow.includes(stage), stage);
  }
  assert.ok(workflow.includes('export for free'));
  const languages = comparison.sections.find(section => section.id === 'rhyme-language-coverage');
  assert.match(languages.heading, /21 rhyme language options/);
  assert.match(languages.html, /20 downloadable rhyme packs/);
  assert.match(languages.html, /English and Spanish.*19 more rhyme language options/);
});

test('each buying comparison covers the Cadence advantages and the current plan boundary', () => {
  const platformComparisons = guides.filter(article => /^best-songwriting-apps-for-(iphone|android)$/.test(article.slug));
  for (const article of [...comparisons, ...platformComparisons]) {
    const section = article.sections.find(item => item.id === 'cadence-workflow-advantages');
    assert.ok(section, article.slug);
    for (const detail of ['A–B loop points', 'Song Map markers', '21 rhyme language options', 'free local music player', 'Production Notes', 'Free local writing.']) {
      assert.ok(section.html.includes(detail), detail);
    }
  }
  const comparison = comparisons[0].sections.find(item => item.id === 'compare-apps');
  const rows = [...comparison.html.matchAll(/<tr>(<th scope="row"[\s\S]*?)<\/tr>/g)];
  assert.equal(rows.length, 12);
  assert.ok(rows.every(([, html]) => /<td>[^<]*<p>[^<]*Cadence/.test(html)));
});

test('platform comparisons put the shortlist first and retain free-plan links', () => {
  for (const [slug, shortlist, free] of [
    ['best-songwriting-apps-for-iphone', 'iphone-comparison', 'free-ios-options'],
    ['best-songwriting-apps-for-android', 'android-shortlist', 'android-free'],
  ]) {
    const article = guides.find(guide => guide.slug === slug);
    assert.equal(article.sections[0].id, shortlist);
    assert.ok(article.sections[0].html.includes(`href="#${free}"`));
    assert.ok(article.sections.some(section => section.id === free));
  }
});
