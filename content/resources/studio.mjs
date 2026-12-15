export const freeStudio = `<section class="resource-shell session-desk" id="free-studio" aria-labelledby="desk-title">
  <header>
    <span class="session-credit">After the Last Bus / 01:43</span>
    <h2 id="desk-title">Write to your beat.</h2>
    <p>Pick a section you keep rewinding. Watch how to loop it in Cadence while you work on the last line.</p>
  </header>
  <video width="480" height="1044" controls muted playsinline preload="none" aria-label="After the Last Bus, a silent Cadence screen recording" poster="/assets/cadence/type-beat/beat-first-poster.jpg" src="/assets/cadence/type-beat/beat-first-workflow.mp4">
    <track kind="captions" src="/assets/cadence/type-beat/beat-first-workflow.vtt" srclang="en" label="English">
  </video>
  <div class="session-chapters">
    <div aria-label="Jump to a step" role="group" hidden>
      <button type="button" data-start="0"><time datetime="PT0S">0:00</time><span>Import a beat</span></button>
      <button type="button" data-start="25"><time datetime="PT25S">0:25</time><span>Draft four lines</span></button>
      <button type="button" data-start="37"><time datetime="PT37S">0:37</time><span>Set the loop</span></button>
      <button type="button" data-start="72"><time datetime="PT72S">1:12</time><span>Save a take</span></button>
    </div>
    <p>Try starting A one beat early if your first word comes in before the downbeat. Move B just past the final syllable so you can hear how the line ends.</p>
    <p>Silent recording from an earlier build. Some steps run at 2× or 3× speed. <a href="/cadence/type-beat-walkthrough/#walkthrough-transcript">Read the transcript</a></p>
  </div>
  <div class="desk-sources">
    <h3>Free tools for the next take</h3>
    <p><a href="https://musiclab.chromeexperiments.com/Song-Maker/">Chrome Music Lab Song Maker</a><br>Draw the rhythm of your hook on one row. Move only the last two notes up or down. Sing both endings.</p>
    <p><a href="https://learningmusic.ableton.com/">Ableton Learning Music</a><br>Try a bassline against the drums. Listen for a space where the first word of your chorus will fit.</p>
    <p><a href="https://www.audacityteam.org/">Audacity for desktop</a><br>Import your WAV stems at the same start time. Mute the backing track to check breaths, then bring it back to judge timing.</p>
    <p><a href="/cadence/languages/#all-language-packs">Write in another language</a><br>Find a two-line exercise, a reference and a listening check for each downloadable pack.</p>
    <p><a href="/cadence/regions/">Browse regional resources</a> · <a href="/cadence/resources/choosing-a-songwriting-app/#free-songwriting-apps">Compare free plans</a></p>
  </div>
</section>`;

export const letters = `<section id="artist-letters" class="resource-shell session-desk" aria-labelledby="letters-title">
  <div>
    <h2 id="letters-title">A writing session in your inbox</h2>
    <p>Get occasional emails in English from Brand Name Changes with a songwriting exercise, a free tool to try and Cadence release news.</p>
    <p>For a taste, <a href="/cadence/song-structure/#bridge-test">try changing the story with a two-line bridge</a>. All the exercises here stay open to everyone.</p>
  </div>
  <p id="letters-unavailable">Signups are closed for now. Try a <a href="/cadence/resources/how-to-write-a-song-hook/">four-bar hook exercise</a> here instead.</p>
  <form hidden data-enabled="false" action="https://goupfxfloriqtucppmbx.supabase.co/functions/v1/cadence-letters" method="post" id="letters-form">
    <label for="artist-email">Email address</label>
    <input id="artist-email" name="email" type="email" maxlength="254" autocomplete="email" placeholder="you@example.com" required>
    <label class="consent-line"><input type="checkbox" name="consent" value="artist-letters-v1" required> Yes, email me writing exercises and Cadence news.</label>
    <button type="submit">Send confirmation link</button>
    <p>Confirm by email to join. Unsubscribe in any issue. <a href="/privacy#artist-letters">How we use your email</a></p>
    <p role="status" id="letters-status"></p>
  </form>
</section>`;
