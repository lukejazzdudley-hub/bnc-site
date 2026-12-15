const root = '/assets/cadence/studio-november/';
export const renders = {
  library: {src: root + 'write.webp', alt: 'The Afterglow verse and chorus open in the Cadence lyric editor'},
  rhyme: {src: root + 'rhymes.webp', alt: 'Colour-coded lyrics and rhyme suggestions above the keyboard in Cadence'},
  takes: {src: root + 'mix.webp', alt: 'An imported vocal take on the Cadence studio timeline'},
  arrange: {src: root + 'studio.webp', alt: 'Keys, lead, bass and drums aligned on the Cadence studio timeline'},
};

// These are reading aids, not assertions that one capture depicts every stage.
export const visualGuides = {
  'best-songwriting-app-ios-android': {image: 'arrange', title: 'Hear where the draft becomes a demo', steps: ['Loop your beat', 'Choose the vocal take', 'Export aligned stems'], takeaway: 'Keep the verse, hook and recorded performance attached to the song as you arrange.', action: 'Watch the arrangement and stem export', href: '/cadence/springtime-showers/#export-stems'},
  'organize-song-drafts': {image: 'takes', title: 'Bring the draft and take together', steps: ['Name the song', 'Attach the recording', 'Write the next action'], takeaway: 'Keep the latest lyric and the take you want to hear beside it.', action: 'Import a voice memo', href: '/cadence/voice-memos-to-lyrics/'},
  'how-to-write-a-song-hook': {image: 'rhyme', title: 'Hear the same line in two positions', steps: ['Loop four bars', 'Move the stressed word', 'Record both versions'], takeaway: 'Keep the same melody and tempo while you compare the two deliveries.', action: 'Watch the beat-first workflow', href: '/cadence/type-beat-walkthrough/'},
  'best-songwriting-apps-for-android': {image: 'arrange', title: 'Run the same session in Cadence', steps: ['Import an instrumental', 'Record two takes', 'Check the handoff'], takeaway: 'Use the same files when you compare apps on your Android phone.', action: 'Follow the beat-first walkthrough', href: '/cadence/type-beat-walkthrough/'},
  'types-of-rhyme': {image: 'rhyme', title: 'Try it in Cadence', steps: ['Hear the ending', 'Check the stress', 'Try a new landing'], takeaway: 'Check the result against the same lyric or loop before choosing what to keep.', action: 'Open the feature walkthrough', href: '/cadence/guide/'},
  'multi-word-rhymes': {
    image: 'rhyme', title: 'Find a rhyme for “is told”',
    steps: ['Select both words at the end of “Each time the story is told”.', 'Open Song actions → Rhymes → Multi-word. Check the target includes “is”.', 'Try “his hold” in the reply. Sing “He loses a little more of his hold”.'],
    takeaway: 'Told and hold share a strong ending. The softer syllables before them give the pair its rhythm. Try it in a new song for free on Android, iPhone and iPad.',
    action: 'Watch “is told” become “his hold”', href: '/cadence/#session-rhyme', stores: 'both',
  },
  'assonance-vs-consonance': {
    image: 'rhyme', title: 'Keep the vowel and lose the rhyme',
    steps: ['In a Cadence note, type “We drove home slow”. Select “slow”.', 'Open Song actions → Rhymes → Assonance. Look for the same vowel with a different ending.', 'Try “We drove home alone”. Hold the last vowel and close it with the N.'],
    takeaway: 'Home and alone echo one another even though they end on different consonants. Record both versions free on Android, iPhone and iPad.',
    action: 'See how to use Rhyme Inspector', href: '/cadence/#session-rhyme', stores: 'both',
  },
  'best-songwriting-apps-for-iphone': {image: 'arrange', title: 'Try it in Cadence', steps: ['Import an idea', 'Record two takes', 'Check the export'], takeaway: 'Check the result against the same lyric or loop before choosing what to keep.', action: 'Open the feature walkthrough', href: '/cadence/guide/'},

  'choosing-a-songwriting-app': {image: 'takes', title: 'The first idea is only the beginning.', steps: ['Rehearse the idea', 'Keep the takes', 'Shape the arrangement'], takeaway: 'Start with a beat, a bar or a freestyle. Cadence keeps the next decisions connected to the same song.', action: 'Explore the connected workspace', href: '/cadence/'},
  'cadence-vs-bandlab': {image: 'takes', title: 'Keep the performance beside the words.', steps: ['Loop the section', 'Try the delivery', 'Keep the take'], takeaway: 'Cadence is a compelling fit when the song grows through repeated passes between a beat, the words and your voice.', action: 'See beat-led writing', href: '/cadence/rap-writing-app/'},
  'cadence-vs-garageband': {image: 'arrange', title: 'Give the idea a shape before polishing it.', steps: ['Choose sections', 'Place the takes', 'Build the demo'], takeaway: 'Compare the route from a first idea to an arrangement—not only the number of instruments in the toolbox.', action: 'Follow an arrangement', href: '/cadence/springtime-showers/'},
  'cadence-vs-song-cage': {image: 'rhyme', title: 'From something on the page to something you can perform.', steps: ['Find the words', 'Hear the delivery', 'Shape the song'], takeaway: 'Choose around your starting point: a beat and a vocal idea, or a chord and melody composition.', action: 'Explore songwriting in Cadence', href: '/cadence/songwriting-app/'},
  'writing-rap-lyrics-over-a-beat': {image: 'takes', title: 'The beat is part of the writing.', steps: ['Loop a passage', 'Leave room to breathe', 'Record a pass'], takeaway: 'A line that reads well still needs to land in time. Keep the beat audible while you test the delivery.', action: 'Try the beat-led workflow', href: '/cadence/rap-writing-app/'},
  'perfect-slant-multisyllabic-rhymes': {image: 'rhyme', title: 'Hear the relationship. Then choose the rhyme.', steps: ['Find the stress', 'Compare the sounds', 'Keep the meaning'], takeaway: 'Rhyme suggestions are options, not instructions. Read the full line aloud before committing to the match.', action: 'Explore the rhyme finder', href: '/cadence/rhyme-finder/'},
  'internal-rhymes-and-rhyme-schemes': {image: 'rhyme', title: 'Make a pattern the ear can follow.', steps: ['Set the landing', 'Weave inside it', 'Break it on purpose'], takeaway: 'Use internal rhymes to move a phrase forward. Leave space around the line you want the listener to remember.', action: 'Explore rhyme relationships', href: '/cadence/rhyme-finder/'},
  'syllables-stress-and-flow': {image: 'rhyme', title: 'Count helps. Delivery decides.', steps: ['Speak the line', 'Mark the stresses', 'Try it on the beat'], takeaway: 'Equal syllable counts do not guarantee equal flow. Where the weight falls matters just as much.', action: 'Write against a beat', href: '/cadence/rap-writing-app/'},
  'organise-voice-memos-into-songs': {image: 'takes', title: 'Keep the moment, not just the file.', steps: ['Name the idea', 'Keep its context', 'Choose the next move'], takeaway: 'The recording preserves delivery; a checked transcript helps you work on the words. Keep both attached to the song.', action: 'Turn a memo into a draft', href: '/cadence/voice-memos-to-lyrics/'},
  'lyric-draft-to-recorded-demo': {image: 'arrange', title: 'A demo should make the next decision easier.', steps: ['Test the delivery', 'Shape the sections', 'Share a useful draft'], takeaway: 'Finish enough to communicate the song. Keep important recordings exported before handing the project over.', action: 'See arrangement and takes', href: '/cadence/springtime-showers/'},
};
