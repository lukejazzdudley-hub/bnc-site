// Pick a source the artist can explore without uploading a recording.
export const regionalSessions = {
  gb: {
    heading: 'Write a verse that keeps your speaking voice',
    prompt: 'Listen to a poet read at the Poetry Archive. Tap the table when their voice slows. Close the recording and describe the last bus home in your own words. Record that sentence twice, first as a voice memo, then over four bars. If you have to change your accent to make the rhyme fit, try moving the rhyme inside the line.',
    url: 'https://poetryarchive.org/', link: 'Listen to poets read their own work',
    next: '/cadence/resources/internal-rhymes-and-rhyme-schemes/', action: 'Move a rhyme off the line ending'
  },
  us: {
    heading: 'Build a hook around a bass note',
    prompt: 'Try the basslines lesson in Ableton Learning Music. Put one low note on beat one and move the next note just ahead of beat three. Sing the title twice, leaving that second note empty on the repeat. Record a voice memo of the better version before adding any more words.',
    url: 'https://learningmusic.ableton.com/', link: 'Make a pattern in Ableton Learning Music',
    next: '/cadence/resources/how-to-write-a-song-hook/', action: 'Shape a four-bar hook'
  },
  ca: {
    heading: 'Write an English and French chorus to the same picture',
    prompt: 'Choose a short film you can watch on the National Film Board of Canada site. Mute a scene and write what the character wants, once in French and once in English. Try “Reste encore” and “Don’t go yet” over a three-note phrase. Put the held note on “core” or “yet”. Keep your own recording separate from the film.',
    url: 'https://www.nfb.ca/', link: 'Find a film at the NFB',
    next: '/cadence/fr/dictionnaire-rimes/', action: 'Find a French rhyme for the reply'
  },
  au: {
    heading: 'Time the first vocal entrance',
    prompt: 'Pick two independent releases on triple j Unearthed. Count the bars before each voice enters. Try your own verse straight from the downbeat and again after two instrumental bars. Put a Song Map marker at each possible entry in Cadence. Listen without looking at the timeline and choose where the vocal feels expected.',
    url: 'https://www.abc.net.au/triplejunearthed/', link: 'Listen on triple j Unearthed',
    next: '/cadence/guide/#beat-loop', action: 'Find the beat controls'
  },
  in: {
    heading: 'Songwriting tools for Hindi and other Indian languages',
    prompt: 'Cadence has a Hindi rhyme pack and built-in English. For a Hinglish hook, try “कल फिर मिलेंगे” over two bars. Answer with “Same time tomorrow”. Land “कल” and “same” on the same beat, then check where the longer answer finishes. Record both before shortening either line.',
    url: 'https://www.hindwi.org/dictionary', link: 'Look up a Hindi word in Hindwi',
    extra: 'For an Urdu verse, try <a href="https://www.rekhta.org/qaafiya">Rekhta’s free Qaafiya dictionary</a>. For Bengali, Tamil, Telugu or Marathi, keep a spoken reference beside the lyric. These languages and Urdu do not have dedicated Cadence rhyme packs. A Hindi spelling or an English transliteration can change the sound you need.',
    next: '/cadence/hi/#writing-session', action: 'Try the Hindi hook exercise'
  },
  za: {
    heading: 'Leave space for a response in another language',
    prompt: 'Use Music In Africa to find a South African artist interview. Pick a subject from the conversation and write your own question in one language. Ask a co-writer for a reply in the language they would naturally use. Record the call over two bars and try the reply both across the last beat and after a rest. Keep a reference take for words outside the available rhyme packs.',
    url: 'https://www.musicinafrica.net/', link: 'Explore Music In Africa',
    next: '/cadence/voice-memos-to-lyrics/', action: 'Keep a reference take beside your words'
  },
};
