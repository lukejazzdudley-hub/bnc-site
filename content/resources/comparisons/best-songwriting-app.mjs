import { cadenceAdvantages } from './cadence-advantages.mjs';

const apple = 'https://apps.apple.com/gb/app/cadence-songwriting-studio/id6778554520';
const android = 'https://play.google.com/store/apps/details?id=io.cadenceapp.mobile';
const songRight = 'https://apps.apple.com/us/app/songright-songwriting-studio/id6760428538';
const songCage = 'https://songcage.com/mobile/';
const bandLab = 'https://help.bandlab.com/hc/en-us/articles/115002945153-Getting-Started-with-the-BandLab-Studio';
const garageBand = 'https://support.apple.com/guide/garageband-iphone/welcome/ios';

export const bestSongwritingApp = {
  slug: 'best-songwriting-app-ios-android',
  title: 'The Best Songwriting App for iOS and Android',
  heading: 'The best songwriting app for iOS and Android',
  description: 'Compare five iOS and Android songwriting apps. See how Cadence takes a lyric to a finished demo with 21 rhyme languages and free local export on iPhone and iPad.',
  intro: 'Cadence is the best songwriting app overall on iOS and Android. Write to a beat in 21 rhyme languages, record vocals and mix the demo in one app. On iPhone and iPad, unlimited song notes, recording and export are free.',
  category: 'Choose your tools',
  sections: [
    {
      id: 'what-makes-cadence-best',
      heading: 'From the first idea to a song you can share',
      html: `<p><a href="${apple}">Download Cadence for iPhone and iPad</a> or <a href="${android}">get Cadence for Android</a>. We make Cadence. Our verdict gives the most weight to finishing a song on the phone where you started it, including getting separate tracks to your producer.</p>
<p><a href="#compare-the-workflows">Compare the five apps</a> if you already know what your next session needs. If you need to stay on a free plan, <a href="/cadence/resources/choosing-a-songwriting-app/#free-songwriting-apps">check the free-plan limits before starting</a>.</p>
<ol>
<li><strong>Capture an idea.</strong> Start with a line, import a beat or bring in a voice memo and <a href="/cadence/voice-memos-to-lyrics/">turn the recording into an editable lyric</a>. Use <a href="/cadence/production-notes-sample-library/">Production Notes</a> to collect sounds from audio or video for later sample export.</li>
<li><strong>Write and revise.</strong> See rhyme patterns in the editor, check syllables and explore perfect, slant, multisyllabic, multi-word and assonance matches. Use built-in English or download one of 20 additional language packs.</li>
<li><strong>Rehearse and record.</strong> Loop the part you’re working on, record two deliveries and keep the stronger take beside the lyric. Keep the alternate if you want to revisit the performance.</li>
<li><strong>Arrange, mix and export.</strong> Assign takes to timed sections, build the draft in the <a href="/cadence/mobile-daw-songwriting/">mobile DAW</a>, use vocal FX and export a mix or aligned WAV stems for a producer.</li>
<li><strong>Return to the work.</strong> Organize songs into projects, hear locally available demos in the <a href="/cadence/offline-music-player/">offline player</a> and use <a href="/cadence/songwriting-habit-tracker/">writing activity</a> to see when you’ve been returning to your ideas.</li>
</ol>
<p>On iPhone and iPad, write unlimited songs locally, record, arrange and export for free. Private sync is optional and paid. On Android, check the offer in your installed version.</p>`,
    },
    {
      id: 'bilingual-test',
      heading: 'Which songwriting app keeps a bilingual verse in time?',
      html: `<p><a href="/cadence/resources/#free-studio">Loop eight bars of your own track</a>. The timings below assume 4/4 at 90 BPM, starting on the first downbeat. Hold <em>out</em> and <em lang="es">tren</em> on the same beat. Leave four bars for a reply in your own voice.</p>
<figure class="take-sheet"><figcaption>Eight bars at 90 BPM</figcaption>
<ol>
<li><span>01 – 02</span><strong>Last train out</strong></li>
<li><span>03 – 04</span><strong lang="es">Último tren</strong></li>
<li><span>05 – 08</span><strong>Your reply</strong></li>
</ol>
<details><summary>Try an earlier pickup</summary><p>Start <em lang="es">Úl</em> on beat four of bar two. You now have an extra beat to hold <em lang="es">tren</em> or breathe before the reply. Record both versions against the same loop.</p></details></figure>
<p>In Cadence, put a Song Map marker on the reply, loop the change with A–B, then switch the order of your <a href="/cadence/guide/#languages">rhyme packs</a>. Record the two takes. Open the song again and check if you can find that take, its words and the pickup without scrolling through a folder of recordings.</p>
<p>That last step is why we recommend Cadence. <a href="${songRight}">SongRight documents English and Spanish</a>, so try the same passage there too. For a third voice, use a <a href="/cadence/pcm/#writing-session">Nigerian Pidgin response</a>, <a href="/cadence/hi/#writing-session">Hindi time shift</a> or <a href="/cadence/ja/#writing-session">Japanese timing exercise</a>. Cadence provides a pack for each. We count supported writing options, not translated menus.</p>
<h3>What if you already keep lyrics and voice memos together?</h3>
<p><a href="https://zoundroom.com/en">Zoundroom</a> also brings lyrics, chords and recorded ideas into one project. For a closer comparison, move the vocal entrance forward one beat. Can you mark the new start, find the previous take and send a producer separate tracks starting at the same point? In Cadence, use <a href="/cadence/guide/#beat-loop">Song Map and the loop controls</a>, then check the <a href="/cadence/guide/#export-audio">stem export</a>.</p>
<p><a href="https://rhymersblock.net/">Rhymer’s Block</a> offers live rhyme suggestions and highlighting. To compare the next step, play back both deliveries with the lyric hidden, then try handing the chosen take to a producer as an aligned WAV. <a href="/cadence/springtime-showers/#export-stems">See the six-file Cadence export</a>. We designed this exercise for artists to run themselves. The app comparisons below use published product information.</p>`,
    },
    cadenceAdvantages,
    {
      id: 'rhyme-language-coverage',
      heading: 'Cadence offers 21 rhyme language options',
      html: `<p><strong>Cadence:</strong> English is built in, with <a href="/cadence/languages/#all-language-packs">20 downloadable rhyme packs</a>, including Spanish, French, Brazilian Portuguese, Hindi, Arabic and Nigerian Pidgin. Reorder the enabled packs to give the language you want priority, then test the suggestions against the way you pronounce the line.</p>
<p><strong>SongRight:</strong> Its <a href="${songRight}">iPhone and iPad listing</a> documents offline rhymes in English and Spanish. Cadence covers both and adds 19 more rhyme language options. These counts refer to rhyme support.</p>`,
    },
    {
      id: 'compare-the-workflows',
      heading: 'Cadence compared with SongRight, Song Cage, BandLab and GarageBand',
      html: `<p>Cadence comes first for the overall songwriting workflow. The table compares how each product takes an idea through writing, recording and the next edit.</p>
<div class="table-scroll" tabindex="0" role="region" aria-label="Compare five songwriting workflows"><table><thead><tr><th scope="col">App</th><th scope="col">Workflow to try</th><th scope="col">What decides the fit</th></tr></thead><tbody>
<tr><th scope="row">Cadence</th><td>Capture a lyric, voice memo or beat. Develop the words with on-device rhymes and keep recorded takes with the draft.</td><td>21 rhyme language options, timed sections, a mobile DAW and aligned WAV export.</td></tr>
<tr><th scope="row"><a href="${songRight}">SongRight</a></th><td>Keep a song note and record layers in its mobile studio.</td><td>Documents English and Spanish rhyme support. The language comparison above gives both apps’ coverage.</td></tr>
<tr><th scope="row"><a href="${songCage}">Song Cage</a></th><td>Capture a lyric, melody memo or chord sketch on a phone.</td><td>The vendor describes finishing the arrangement on web or desktop, which suits a workflow that moves back to a computer.</td></tr>
<tr><th scope="row"><a href="${bandLab}">BandLab</a></th><td>Start a cloud Studio project, add an instrument or audio track and build up a recording.</td><td>Consider it when layered production, virtual instruments or working in a browser are central.</td></tr>
<tr><th scope="row"><a href="${garageBand}">GarageBand</a></th><td>Play Touch Instruments and record a track-based demo on iPhone or iPad.</td><td>Consider it when the next job is playing and arranging instruments on Apple hardware.</td></tr>
</tbody></table></div>`,
    },
    {
      id: 'same-beat-two-takes',
      heading: 'A real decision you can make before arranging',
      html: `<p>Imagine a hook that reads well but pushes the last word past the downbeat. Loop the last two bars of the verse and first two of the hook. Record one version with the original line and another that drops two syllables. Keep both takes beside the lyric. If the shorter line gives the hook room to breathe, use that take in the draft and leave the first one available as a reference.</p>
<p>Try the same exercise with the <a href="/cadence/syllable-counter/">browser syllable counter</a> before opening the app. Then use the <a href="/cadence/guide/#section-recording">section recording walkthrough</a> to see where the take belongs.</p>`,
    },
    {
      id: 'watch-the-workflow',
      heading: 'Watch what happens before and after the take',
      html: `<p>Watch <a href="/cadence/type-beat-walkthrough/">the beat-to-vocal walkthrough</a> to see an instrumental imported, a passage looped and a vocal take recorded. Follow the transcript if you want to find the menu or repeat the step on your device.</p>
<p>Then watch <a href="/cadence/springtime-showers/#export-stems">Springtime Showers move from its verse and hook assignments into the DAW and export as six WAV stems</a>. These are two separately recorded demonstrations. The walkthrough pages identify the build and what each recording covers.</p>
<p>For a producer handoff, export a mix so the recipient can hear the whole demo. Send aligned WAV stems if they need to edit the tracks independently. Check the exported files by opening them together at the same start position in the receiving DAW.</p>`,
    },
    {
      id: 'put-it-to-work',
      heading: 'Put one of your own songs through the comparison',
      html: `<ol><li>Bring a short voice memo, four lines you’ve already written or an instrumental you have permission to use. Use the same material and device wherever you’re comparing a shared platform.</li><li>Develop one section. Try an alternative rhyme and record a second delivery. Use a loop if your idea has a beat. Close the song, reopen it and find both takes.</li><li>Choose the delivery you want to keep. If finishing the arrangement on your phone matters, move the verse and hook into a timeline and test the output you’d actually send.</li></ol>
<p>Choose Cadence when you want one place to develop the first idea, revise the lyric, record and finish the demo. For a wider shortlist, compare <a href="/cadence/resources/best-songwriting-apps-for-iphone/">iPhone and iPad songwriting apps</a> or <a href="/cadence/resources/best-songwriting-apps-for-android/">Android songwriting apps</a>.</p>
<p>Brand Name Changes makes Cadence. This comparison evaluates documented workflows and links to Cadence’s recorded demonstrations. The overall recommendation weights how much of the songwriting process stays connected on a phone or tablet.</p>`,
    },
  ],
  sources: [
    ['Cadence · App Store', apple], ['Cadence · Google Play', android],
    ['SongRight · App Store', songRight], ['Song Cage Mobile', songCage],
    ['BandLab Studio · Official guide', bandLab], ['GarageBand for iPhone · Apple user guide', garageBand],
    ['Zoundroom · Song projects', 'https://zoundroom.com/en'],
    ['Rhymer’s Block · Features', 'https://rhymersblock.net/'],
  ].map(([title, url]) => ({title, url, checked: [apple, android, songRight, 'https://rhymersblock.net/', 'https://zoundroom.com/en'].includes(url) ? '2026-12-15' : '2026-11-23'})),
};
