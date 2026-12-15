export const freeStudio = `<section class="resource-shell session-desk" id="free-studio" aria-labelledby="desk-title">
  <div>
    <h2 id="desk-title">Make an eight-bar practice beat</h2>
    <p>Choose a tempo. Sing a question over four bars and answer it over the next four. The low hit marks the downbeat. Leave the last bar empty once and listen for the pickup.</p>
    <form id="practice-beat" hidden>
      <label for="tempo">Tempo in BPM</label>
      <div class="desk-row"><input type="number" min="60" max="160" id="tempo" name="tempo" value="90" required><button type="submit">Make beat</button></div>
      <p role="status" id="practice-duration">60–160 BPM · Straight 4/4</p>
      <div class="bar-map" hidden>
        <div class="bar-titles" aria-hidden="true"><span>Question</span><span>Answer</span></div>
        <div id="practice-bars" role="group" aria-label="Jump to a bar">${Array.from({length:8},(_,i)=>`<button type="button" aria-label="Jump to bar ${i+1}, ${i<4?'question':'answer'}">${i+1}</button>`).join('')}</div>
      </div>
      <audio id="practice-player" controls loop hidden aria-label="Eight-bar instrumental practice beat"></audio>
      <a id="practice-download" hidden download>Download WAV</a>
    </form>
    <noscript>Use the free grid in <a href="https://learningmusic.ableton.com/">Ableton Learning Music</a> to tap out a beat. Enable JavaScript for the WAV generator.</noscript>
    <p>Made in your browser with three synthesised sounds. No account or email needed. <a href="/cadence/guide/#beat-loop">Import the WAV into Cadence</a> and loop the change at bar five.</p>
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
