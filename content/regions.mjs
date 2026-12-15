import { androidWriting } from './local-writing.mjs';

// English-language storefront editions. These are not new app language packs.
export const regions = [
  {
    code: 'gb', language: 'en-GB', name: 'United Kingdom', shortName: 'UK', currency: 'GBP',
    description: 'Write songs for free on Android, iPhone and iPad in the UK. Keep unlimited drafts, test rhyme suggestions in your accent and find the UK store links.',
    intro: 'Write lyrics in your own accent, loop a beat and record two versions. Keep both lyrics for free on Android, iPhone and iPad. On iPhone and iPad you can export both takes for free too.',
    heading: 'Keep the verse in your voice.',
    workflowPath: '/cadence/type-beat-songwriting-app/', workflowLabel: 'Loop a type beat and record a verse',
    focus: 'Writing a UK verse with an English rhyme dictionary',
    paragraphs: [
      'A rhyme suggestion needs to survive your own pronunciation. If you write in a non-rhotic accent, an American dictionary may separate sounds you bring together or suggest a pairing you would never say. Scottish, Welsh, Northern Irish and English voices also differ; there is no single UK pronunciation setting that can decide the line for you.',
      'The free browser rhyme finder uses American English dictionary pronunciations. Use it to collect possible endings, then record your shortlist over the beat in Cadence. Keep the recording beside the lyric so the performance, rather than the spelling, decides which ending stays.',
    ],
    exercise: 'Say “car”, “far” and “spa” in your own voice. Note where you pronounce an r and where you do not. Write two original lines using the endings that actually connect for you, record both, then listen without reading. This is an accent check, not a claim that every word rhymes in every UK accent.',
    next: 'writing-rap-lyrics-over-a-beat', nextTitle: 'Write rap lyrics over a beat',
    purchase: 'Open the UK storefront to see the plans offered to your account in pounds sterling (GBP). An account registered in another country may show a different storefront. The final purchase screen is the source for price and renewal terms.',
  },
  {
    code: 'us', language: 'en-US', name: 'United States', shortName: 'US', currency: 'USD',
    description: 'Keep unlimited lyrics for free on Android, iPhone and iPad. Turn a voice memo into a song and find Cadence on the US App Store or Google Play.',
    intro: 'Start with a voice memo or an instrumental. Write a hook over the bass line, record it and send your producer the stems. Keep unlimited drafts for free on Android, iPhone and iPad.',
    heading: 'Find the rhyme. Keep the meaning.',
    workflowPath: '/cadence/freestyle-rap-practice/', workflowLabel: 'Practise a freestyle over a loop',
    focus: 'Use American English results as a starting point',
    paragraphs: [
      'The free browser tool uses American English pronunciations, but that does not make every result a fit for a US verse. Regional vowels, slang, reduced syllables and the stress you put on a word can change the connection. A dictionary match is a candidate for your line, not a verdict on your delivery.',
      'Start with a beat, a bar or a freestyle. Collect a few endings in the rhyme finder, write the line in Cadence and record two deliveries. A pair of words can share a sound and still pull attention away from what you mean. Keep the version that communicates the thought when the lyric is out of sight.',
    ],
    exercise: 'Use “motion” and “ocean” as possible endings. Write one line for each, then speak them to a four-beat loop. Mark the stressed syllables and leave a deliberate breath before one ending. Listen to whether that space helps the thought land; equal syllable counts alone cannot answer it.',
    next: 'syllables-stress-and-flow', nextTitle: 'Work with syllables, stress and flow',
    purchase: 'The US App Store link opens the US listing. Eligible US storefront accounts show purchases in US dollars (USD). Apple or Google determines the available plans and final checkout details for your account; this page does not quote a universal price.',
  },
  {
    code: 'ca', language: 'en-CA', name: 'Canada', shortName: 'Canada', currency: 'CAD',
    description: 'Write lyrics in English and French with Cadence in Canada. Try both rhyme tools and keep unlimited drafts for free on Android, iPhone and iPad.',
    intro: 'Write a chorus in English and French. Use the French rhyme pack alongside built-in English, then sing both versions over the same beat. Save both drafts for free on Android, iPhone and iPad.',
    heading: 'Keep both sides of the idea.',
    workflowPath: '/cadence/fr/dictionnaire-rimes/', workflowLabel: 'Look up rhymes for a French verse',
    focus: 'Keep bilingual drafts clear about what the tools can do',
    paragraphs: [
      'If your song moves between English and French, keep the full thought in the lyric and make a reference take of each passage. The iPhone and iPad interface supports French and English, though some screens still use English. Download the French writing pack separately for rhyme suggestions.',
      'The free browser rhyme finder currently searches English with American English dictionary pronunciations. It is not a French rhyme dictionary. For a passage in another language, use your recorded pronunciation as the reference instead of treating an English result or an unreviewed transcript as proof of the rhyme.',
    ],
    exercise: 'Write a short English hook and a separate response in the language you perform in. Record each before looking for matching endings. Mark the boundary between languages, then listen for shared rhythm. Keep an honest near-match rather than forcing the words into an English dictionary pattern.',
    next: 'organise-voice-memos-into-songs', nextTitle: 'Organise voice memos into songs',
    purchase: 'Use the Canadian listing to check plans for your Canadian storefront account in Canadian dollars (CAD). A dollar symbol in a US article is not a Canadian price. Confirm the currency, billing period and access described by the store before purchasing.',
  },
  {
    code: 'au', language: 'en-AU', name: 'Australia', shortName: 'Australia', currency: 'AUD',
    description: 'A songwriting app for Australian artists. Test a vocal entrance, loop a beat and keep unlimited drafts for free on Android, iPhone and iPad.',
    intro: 'Mark where the vocal comes in. Loop the lead-in, try an earlier entrance and listen back. Keep every draft for free on Android, iPhone and iPad.',
    heading: 'Let the take test the line.',
    workflowPath: '/cadence/voice-memos-to-lyrics/', workflowLabel: 'Turn a recorded melody into a lyric draft',
    focus: 'Check a suggestion in the voice you perform with',
    paragraphs: [
      'An American English rhyme list can be useful while writing in an Australian voice, but a list cannot hear your vowels or phrasing. Some performers pronounce a final r differently from the dictionary reference; a word may also lose a syllable in a take. Do not change your voice just to make a suggested ending work.',
      'Loop the section of the beat you are writing to, keep the lyric beside the player and record the line at performance speed. When a suggestion sounds unnatural, change the ending or the line itself. Cadence keeps that attempt with the song so you can compare what you wrote with what you actually said.',
    ],
    exercise: 'Try “day”, “away” and “today” at the end of three short lines. Keep the same beat but move the start of each line. Record a relaxed take and a tightly timed take, then choose the phrasing that feels intentional. The exercise checks timing and pronunciation without assuming one Australian accent.',
    next: 'internal-rhymes-and-rhyme-schemes', nextTitle: 'Explore internal rhymes and rhyme schemes',
    purchase: 'Australian storefront accounts can check available purchases in Australian dollars (AUD) through the links here. Prices quoted in pounds or US dollars elsewhere are not Australian offers. Read the current store purchase screen for your account before choosing a plan.',
  },
  {
    code: 'in', language: 'en-IN', name: 'India', shortName: 'India', currency: 'INR',
    description: 'Write Hindi, English and Hinglish lyrics with Cadence. Try the Hindi rhyme pack and save unlimited drafts for free on Android, iPhone and iPad.',
    intro: 'Write a Hindi or Hinglish hook over a beat. Find rhymes in Devanagari, switch to English for the reply and record both lines. Keep unlimited drafts for free on Android, iPhone and iPad.',
    heading: 'Write lyrics in Hindi and English.',
    workflowPath: '/cadence/hi/', workflowLabel: 'Open the Hindi songwriting app guide',
    focus: 'How to check a Hindi rhyme in Devanagari',
    paragraphs: [
      'Keep the spelling you sing from. If you draft in Roman script, put a Devanagari version of the last word on a spare line. For example, try रात beside raat in the Hindi pack. Spelling varies in Roman script, so the two searches can return different suggestions. The free browser finder uses American English pronunciations.',
      'Keep the line as you intend to perform it and record a reference take. Check any transcription against that audio, especially where languages change or a word has been romanised. Search an English ending when that is useful, then return to the whole verse to judge the sound and meaning together.',
    ],
    exercise: 'Write a four-line verse with an intentional language switch if that is part of your writing. Mark the exact switch and record the verse before editing its spelling. Compare where your breath and stress fall on each side. Keep those performance notes beside the lyric instead of forcing both passages into English rhyme results.',
    next: 'lyric-draft-to-recorded-demo', nextTitle: 'Move a lyric draft into a recorded demo',
    purchase: 'The Indian storefront links let eligible accounts check available purchases in Indian rupees (INR). The page does not promise a payment method or a plan that your store has not offered. Confirm your device compatibility and the final purchase terms on Apple or Google.',
  },
  {
    code: 'za', language: 'en-ZA', name: 'South Africa', shortName: 'South Africa', currency: 'ZAR',
    description: 'Write call-and-response lyrics and keep unlimited drafts for free on Android, iPhone and iPad. Find Cadence on the South African App Store and Google Play.',
    intro: 'Record a call and response in the languages you perform in. Keep the words and both takes with the beat. Write as many songs as you like for free on Android, iPhone and iPad.',
    heading: 'Keep the sound of your draft.',
    workflowPath: '/cadence/languages/', workflowLabel: 'Explore writing and rhyme packs by language',
    focus: 'Let the recording carry accent and language changes',
    paragraphs: [
      'A South African verse may use English, another language or several in one performance. This page is an English-language download guide. The free browser rhyme finder uses American English dictionary pronunciations; it cannot validate an Afrikaans, isiZulu, isiXhosa or other non-English rhyme. You can still record each part and compare both voices over the same loop.',
      'Make a short reference take before tidying the words on the page. Keep the original recording close while reviewing transcription, stress and line breaks. If a dictionary suggestion changes the natural sound of the line, keep your voice and revise the wording instead. A local storefront does not mean a separate regional pronunciation engine.',
    ],
    exercise: 'Record the same short hook twice: once spoken naturally and once over your beat. Mark any word whose pronunciation or syllable count changes. Build a second line around the performed ending and compare the pair by ear. If you switch languages, make that switch explicit in your notes rather than asking the English finder to infer it.',
    next: 'perfect-slant-multisyllabic-rhymes', nextTitle: 'Understand perfect, slant and multisyllabic rhymes',
    purchase: 'South African storefront accounts can check available purchases in rand (ZAR). Use the linked listing for the current offer; a conversion from an overseas article is not a store price. Your account and device determine the options shown by Apple or Google.',
  },
];

export const productFaqs = [
  { question: 'What is Flow by Cadence?', answer: 'Flow by Cadence is another way to find Cadence, the songwriting app from Brand Name Changes. Look for Cadence: Songwriting Studio on the UK or US App Store and Cadence: Rap Lyrics & Rhymes on Google Play. The App Store name varies by language.' },
  { question: 'Can I start with a beat or a freestyle?', answer: 'Yes. Start with a beat, a written lyric or a recorded idea. Keep the words, beat and vocal takes with the song, then develop the arrangement and demo in the same workspace.' },
  { question: 'Is Cadence available for iPhone, iPad and Android?', answer: 'Cadence is available on the App Store for iPhone and iPad, and on Google Play for Android. Use the regional download guide to open a local storefront and check device compatibility.' },
  { question: 'Is there a limit on free song notes?', answer: 'On Android, iPhone and iPad, write unlimited songs locally for free. On iPhone and iPad, you can also record, arrange and export with no account or subscription. Private sync and hosting a shared song require membership on iOS.' },
  { question: 'Does signing in back up all my recordings?', answer: 'No. Account sync is not a recording backup. Audio stays on your device unless you share it; keep exports of important recordings and finished work.' },
  { question: 'Does the free web rhyme finder support every language and accent?', answer: 'No. The free browser finder currently uses American English pronunciations and a limited original phrase bank. Check results aloud in your own accent. The website tool and the Cadence app use different rhyme engines.' },
  { question: 'What does the optional subscription cover?', answer: 'On iPhone and iPad, membership adds private sync for lyrics, cover art and Song Map markers, plus hosting a shared song. Invited writers can join that song for free. Recordings, beats and arrangements stay on the original device. Export them separately. Check the Android app for sync and sharing options.' },
  androidWriting,
];

export const searchFaqs = {
  'songwriting-app': [productFaqs[1], productFaqs[3], productFaqs[6]],
  'rap-writing-app': [
    productFaqs[3],
    { question: 'Can I record a verse while writing to a beat?', answer: 'Yes. Bring a beat into Cadence, loop the section you are writing and record vocal takes beside your lyric. Use those takes to check timing, breath and delivery before arranging a demo.' },
    { question: 'Do syllable counts decide whether a rap line flows?', answer: 'No. Counts are a reference. Stress, pauses and delivery change how a line lands, so record the line over the beat and judge the performance.' },
  ],
  'voice-memos-to-lyrics': [
    { question: 'Can I import an iPhone Voice Memo into Cadence?', answer: 'Yes. Share a recording from Voice Memos to Cadence, or import an audio file from within Cadence. Review the on-device transcript against the original recording before using it as your lyric.' },
    { question: 'Will a sung recording produce a perfect transcript?', answer: 'Not necessarily. Background music, singing, fast delivery and overlapping voices can reduce transcription accuracy. Listen to the take and correct the words before revising the lyric.' },
  ],
  'springtime-showers': [
    { question: 'What does the Springtime Showers walkthrough show?', answer: 'The real Cadence captures show a song moving from arrangement into a multitrack DAW and its vocal-effects controls. They do not document the original transcription or prove an audio-quality comparison.' },
    { question: 'Should I preserve an existing DAW session before rebuilding?', answer: 'Yes. Read the replacement confirmation before rebuilding from Arrange. Keep exports and any manual edits you want to preserve.' },
  ],
  'rhyme-finder': [
    { question: 'Is the Cadence web rhyme finder free?', answer: 'Yes. The English browser rhyme finder is free and does not require an account. The dictionary loads on your first search, and matching happens in your browser.' },
    productFaqs[5],
  ],
};
