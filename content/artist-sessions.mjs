// Each prompt is a writing exercise. None is a generated pack result or a quotation.
export const sessions = {
  es: {
    beat: 'Crear ritmo',
    prompt: "Give the singer a choice between a station and a watch. Which last syllable leaves a longer silence after the train goes?",
    heading: 'Dos finales para un verso sobre la distancia',
    lines: ['Oigo tus pasos en la estación', 'Oigo tus pasos y miro el reloj'],
    listen: 'Canta las dos versiones después de «Perdí tu dirección». Con estación cierras la rima consonante. Con reloj conservas la vocal tónica y dejas al personaje esperando. En Cadence, repite los mismos dos compases y escucha dónde cae la última sílaba.',
    tool: 'Wikcionario · paso', url: 'https://es.wiktionary.org/wiki/paso', use: 'Prueba con otro sentido de «paso». ¿Qué cambia si pasa el tren en lugar de la persona?'
  },
  fr: {
    beat: 'Créer une boucle',
    prompt: "Can you fit « au soleil » into the melody without shortening « place »? Begin the longer line before the downbeat.",
    heading: 'Écrire un refrain qui tient sur deux mesures',
    lines: ['Je te garde une place', 'Je te garde une place au soleil'],
    listen: 'Chante « place » sur le premier temps de la deuxième mesure. Dans la version longue, avance « je te » avant le premier temps. Enregistre les deux prises dans Cadence sur la même boucle et écoute si le mot « soleil » a encore de la place.',
    tool: 'Portail lexical du CNRTL', url: 'https://www.cnrtl.fr/', use: 'Cherche « place » puis ouvre les synonymes. Remplace ce nom par un lieu précis pour commencer le couplet.'
  },
  pt: {
    beat: 'Criar batida',
    prompt: "Record the nasal endings of “trem” and “também” at the same pitch. Keep the take that still sounds like a real conversation.",
    heading: 'Como gravar um refrão sem engolir a última palavra',
    lines: ['Guardei seu lugar no trem', 'Guardei seu lugar também'],
    listen: 'No Cadence, faça um loop de dois compassos. Grave uma vez alongando o som nasal de «trem» e outra deixando «também» cair na mesma batida. O que muda quando o lugar deixa de ser uma imagem concreta?',
    tool: 'Michaelis · português brasileiro', url: 'https://michaelis.uol.com.br/moderno-portugues/', use: 'Procure «trem» e veja os usos regionais. Escreva uma resposta em que a palavra ganhe outro sentido.'
  },
  'pt-pt': {
    beat: 'Criar uma batida',
    prompt: "Read the key and window lines twice. Swap the word order to find a natural breath before the chorus.",
    heading: 'Onde respirar num verso em português europeu',
    lines: ['Ficou a chave à janela', 'À janela ficou a chave'],
    listen: 'Leia as duas frases depressa e depois cante-as. Na primeira, ouça o encontro de «chave» com «à». Na segunda, experimente uma pausa depois de «janela». Grave ambas no Cadence e escolha a que deixa espaço para a entrada do refrão.',
    tool: 'Dicionário Priberam', url: 'https://dicionario.priberam.org/', use: 'Consulte «chave» na variante europeia. Troque o objeto por um sentido figurado na última estrofe.'
  },
  de: {
    beat: 'Beat erstellen',
    prompt: "Move the harbour to the front of the sentence. Can you delay the final “aus” by a beat and still hear the verb clearly?",
    heading: 'Songtexte schreiben mit trennbaren Verben',
    lines: ['Ich steige am Hafen aus', 'Am Hafen steige ich aus'],
    listen: 'Lass in Cadence zwei Takte laufen. Sing „aus“ beide Male auf die letzte Zählzeit. Wo bleibt mehr Platz für eine Pause vor dem letzten Wort? Probiere dieselbe Betonung mit „ein“ und hör, wie sich die Geschichte dreht.',
    tool: 'Duden online', url: 'https://www.duden.de/', use: 'Schlag „aussteigen“ nach und such dir für die zweite Strophe eine übertragene Bedeutung aus.'
  },
  it: {
    beat: 'Crea il ritmo',
    prompt: "Give “resta ancora” one continuous note, then let the comma interrupt it. Which version sounds like a request?",
    heading: 'Due vocali su una nota o su due?',
    lines: ['Resta ancora un minuto', 'Resta, ancora un minuto'],
    listen: 'In Cadence metti in loop la stessa battuta. Nella prima take unisci le due a di «resta ancora». Nella seconda lascia un respiro dopo «resta». Ascolta se la pausa trasforma la richiesta in un ripensamento.',
    tool: 'Vocabolario Treccani', url: 'https://www.treccani.it/vocabolario/', use: 'Cerca «ancora» e confronta gli accenti di àncora e ancóra. Scrivi un verso in cui la melodia faccia capire quale intendi.'
  },
  ru: {
    beat: 'Создать бит',
    prompt: "One stress changes a castle into a lock. Sing each version without showing the listener the accent marks.",
    heading: 'Как поставить ударение на сильную долю',
    lines: ['Вдали темнеет за́мок', 'В двери заело замо́к'],
    listen: 'Слово пишется одинаково, но ударение меняет смысл. В Cadence зациклите два такта. Сначала спойте «за́» на сильную долю, затем сдвиньте начало второй строки так, чтобы на неё пришлось «мо́к».',
    tool: 'Викисловарь · замок', url: 'https://ru.wiktionary.org/wiki/замок', use: 'Сравните произношение двух слов и придумайте переход от здания к двери.'
  },
  ar: {
    beat: 'أنشئ إيقاعًا',
    prompt: "Hold the final vowel of each line and then try both as spoken phrases. Listen for the ending in the variety of Arabic you perform.",
    heading: 'كيف تكتب لازمة تختلف نهايتها عند الغناء؟',
    lines: ['تركتُ عند الباب رسالة', 'وعلى الورق علامة'],
    listen: 'غنِّ «رسالة» و«علامة» من دون وصل آخر الكلمة بما بعدها. اسمع امتداد الألف ثم انتبه إلى الفرق بين اللام والميم. كرّر المقطع في Cadence وسجّل محاولة باللهجة التي تغنّي بها عادةً.',
    tool: 'معجم الدوحة التاريخي', url: 'https://www.dohadictionary.org/', use: 'ابحث عن الجذر «رسل» واختر فعلاً يحكي ما حدث للرسالة في المقطع التالي.'
  },
  hi: {
    beat: 'बीट बनाएँ',
    prompt: "Change a letter that arrived yesterday into one due tomorrow. Leave the melody fixed and listen to how the verb changes the pickup.",
    heading: 'हिन्दी में मुखड़ा लिखें और लय पर परखें',
    lines: ['कल तेरी चिट्ठी आई थी', 'कल तेरी चिट्ठी आएगी'],
    listen: 'पहली पंक्ति याद है और दूसरी उम्मीद। Cadence में दो बार का लूप लगाएँ और दोनों पंक्तियाँ रिकॉर्ड करें। «कल» को एक ही जगह रखें और सुनें कि «आएगी» के लिए कहाँ से समय निकालना पड़ता है।',
    tool: 'हिन्दवी डिक्शनरी', url: 'https://www.hindwi.org/dictionary', use: '«कल» के अर्थ देखें। अब एक ऐसी पंक्ति लिखें जिसमें पूरा मतलब आख़िरी शब्द से पता चले।'
  },
  ko: {
    beat: '비트 만들기',
    prompt: "Keep the rhythm of the first line and give the polite ending its own note. Does that extra beat change who seems to be listening?",
    heading: '같은 후렴을 두 가지 말투로 부르기',
    lines: ['오늘도 여기서 기다려', '오늘도 여기서 기다려요'],
    listen: 'Cadence에서 두 마디를 반복하고 마지막 음을 같은 박에 맞춰 보세요. 두 번째 줄에서는 ‘요’를 붙일 자리를 어디서 만들 수 있나요? 두 녹음을 번갈아 들으며 상대와의 거리가 어떻게 느껴지는지 비교하세요.',
    tool: '한국어기초사전', url: 'https://krdict.korean.go.kr/eng/mainAction', use: '‘기다리다’를 찾아 발음을 듣고 예문에서 다른 상황을 골라 다음 줄을 써 보세요.'
  },
  he: {
    beat: 'יצירת מקצב',
    prompt: "Move the promise from yesterday to tomorrow. Put the changed verb on the strong beat in each take.",
    heading: 'איך שינוי בזמן הפועל משנה את הפזמון',
    lines: ['אתמול כתבתי לך', 'מחר אכתוב לך'],
    listen: 'הקליטו את שתי השורות באותה לולאה ב־Cadence. השאירו את המילה ״לך״ על אותה פעימה. הקשיבו להבדל בין ההטעמה של ״כתבתי״ לזו של ״אכתוב״ ונסו להתחיל את השורה השנייה מאוחר יותר.',
    tool: 'Pealim', url: 'https://www.pealim.com/', use: 'חפשו את הפועל לכתוב ובחרו צורת רבים. מי עוד נכנס לסיפור כשעוברים מ״כתבתי״ ל״כתבנו״?'
  },
  ja: {
    beat: 'ビートを作る',
    prompt: "Tap out the opening of each station line. Leave the length of the bar fixed when changing today to yesterday.",
    heading: '作詞のコツ。文字数と拍を分けて考える',
    lines: ['きょうも駅で待つ', 'きのうも駅で待つ'],
    listen: '「きょう」は「きょ・う」の2拍、「きのう」は「き・の・う」の3拍です。Cadenceで同じ2小節をループし、「駅」の入りを固定して録音します。2行目だけ歌い出しを少し早めると、どう聞こえますか。',
    tool: '東京大学の日本語アクセント辞書 OJAD', url: 'https://www.gavo.t.u-tokyo.ac.jp/ojad/eng/pages/home', use: '「待つ」と「待って」のアクセントを調べ、語尾のメロディーを変えてみましょう。'
  },
  tr: {
    beat: 'Ritim oluştur',
    prompt: "Strip the shared ending off the room and window lines. Sing the stems alone before deciding how close the rhyme sounds.",
    heading: 'Şarkı sözünde ekleri çıkarınca kafiye kalıyor mu?',
    lines: ['Sesin kaldı odamda', 'Bir iz kaldı camda'],
    listen: 'İki dizede de aynı görevdeki «-da» ekini ayır. Sonra «odam» ve «cam» kelimelerini dinle. Cadence içinde aynı ölçüyü döngüye alıp bu kez «kaldı» kelimesini iki farklı vuruşta söyle.',
    tool: 'TDK Sözlükleri', url: 'https://sozluk.gov.tr/', use: '«İz» kelimesinin anlamlarına bak. İkinci kıtada camdaki izin kime ait olduğunu bir fiille anlat.'
  },
  id: {
    beat: 'Buat ketukan',
    prompt: "Keep the alley in view but turn off the shop light. Is the mood worth losing the end rhyme?",
    heading: 'Menulis lirik lagu dengan rima yang tidak dipaksakan',
    lines: ['Hujan berhenti di ujung gang', 'Lampu warung masih terang'],
    listen: 'Di Cadence, ulangi dua birama dan rekam kedua baris. Dengarkan bunyi akhir «gang» dan «terang». Coba ganti «masih terang» dengan «mulai padam». Apakah perubahan suasana lebih penting daripada rimanya?',
    tool: 'KBBI Daring', url: 'https://kbbi.kemendikdasmen.go.id/', use: 'Cari arti «gang» yang sesuai dengan tempat dalam cerita. Akses entri dapat memerlukan akun gratis.'
  },
  ms: {
    beat: 'Cipta rentak',
    prompt: "Try ending the bar on coming home, then carry the verb over the bar line to return the key. Which story comes through first?",
    heading: 'Bina korus daripada dua maksud satu perkataan',
    lines: ['Malam ini aku pulang', 'Malam ini aku pulangkan kunci'],
    listen: 'Dalam Cadence, ulang dua bar yang sama. Nyanyikan «pulang» dengan nada panjang dahulu. Kemudian pendekkan nada itu supaya «kunci» sempat masuk. Dengar perubahan cerita apabila imbuhan mengubah kata kerja.',
    tool: 'Pusat Rujukan Persuratan Melayu', url: 'https://prpm.dbp.gov.my/', use: 'Cari «pulang» dan semak bentuk terbitannya. Pilih satu bentuk lain untuk rangkap terakhir.'
  },
  pl: {
    beat: 'Utwórz rytm',
    prompt: "Sing the same word with two meanings. Ask a listener where the road becomes too expensive and what gave it away.",
    heading: 'Jak zmienić sens refrenu jednym akcentem',
    lines: ['Ta droga prowadzi do domu', 'Ta droga była za droga'],
    listen: 'W drugiej linijce „droga” nazywa trasę, a potem mówi o cenie. Zapętl dwa takty w Cadence. Nagraj dwie wersje i za każdym razem podkreśl inne wystąpienie słowa. Zostaw tę, w której słuchacz wychwyci grę słów.',
    tool: 'Wikisłownik · droga', url: 'https://pl.wiktionary.org/wiki/droga', use: 'Sprawdź znaczenia i odmianę. Dopisz wers, który zdradzi, ile kosztował powrót.'
  },
  tl: {
    beat: 'Gumawa ng beat',
    prompt: "Record the question alone. Leave a gap for a second singer to answer, then move that answer half a beat earlier.",
    heading: 'Paano gawing sagutan ang koro',
    lines: ['Saan ka uuwi?', 'Sa tabi mo pa rin.'],
    listen: 'Sa Cadence, ulitin ang apat na kumpas. Irekord ang tanong, saka sagutin ito agad. Sa susunod na bersiyon, maghintay ng isang kumpas bago sumagot. Alin ang parang may pag-aalinlangan?',
    tool: 'Diksiyonaryo.ph', url: 'https://diksiyonaryo.ph/', use: 'Hanapin ang salitang «uwi». Subukan ang «babalik» sa halip na «uuwi» at pakinggan kung saan pumapasok ang diin.'
  },
  vi: {
    beat: 'Tạo nhịp',
    prompt: "Sing both endings on one pitch, then let the melody turn. Would someone listening without a lyric sheet hear home or mother?",
    heading: 'Viết lời theo giai điệu mà vẫn nghe rõ thanh điệu',
    lines: ['Mưa rơi trên mái nhà', 'Mưa rơi, em nhớ má'],
    listen: 'Lặp lại hai ô nhịp trong Cadence. Hát thử «nhà» và «má» trên cùng một nốt cuối, rồi đổi hướng giai điệu. Nghe lại mà không nhìn lời để kiểm tra xem người nghe có nhận ra từng từ không.',
    tool: 'Wiktionary tiếng Việt · ma', url: 'https://vi.wiktionary.org/wiki/ma', use: 'Đọc «ma» và «má» theo giọng của bạn. Thử lại với một cặp từ chỉ khác dấu thanh trong bài của mình.'
  },
  yo: {
    beat: 'Ṣẹ̀dá ìlù',
    prompt: "Speak the market lines first. Add the tune, then check the tones of the last word with a fluent listener.",
    heading: 'Bí ohùn ṣe ń yí ìtumọ̀ ọ̀rọ̀ orin padà',
    lines: ['Mo rà á ní ọjà', 'Mo rí ọ̀rẹ́ mi ní ọjà'],
    listen: 'Sọ àwọn ìlà méjèèjì kí o tó kọrin. Nínú Cadence, tún apá orin náà ṣe, kí o sì gba ohùn rẹ sílẹ̀. Fetí sí bí o ṣe pe «ọjà». Ṣé ìtumọ̀ náà ṣì yé ọ nígbà tí o kọrin?',
    tool: 'Lingawa · Yorùbá', url: 'https://www.lingawa.com/dictionary/yoruba', use: 'Wá «ọjà» àti «ọjá». Fara balẹ̀ wo àmì ohùn kí o tó yan èyí tí o fẹ́ lò.'
  },
  pcm: {
    beat: 'Make beat',
    prompt: "At the gate in the rain, is the singer angry or pleading? Change only the silence before the last word and listen back.",
    heading: 'How to turn wetin happen for road to chorus',
    lines: ['I don reach gate, rain still dey fall', 'You say make I come, you no pick my call'],
    listen: 'Try sing only “pick my call” as the reply. For Cadence, loop the last two bars. Record am once like say you dey vex, then once like say you dey beg. Leave small space before “call” for the second take. Which one carry the gist?',
    tool: 'BBC News Pidgin', url: 'https://www.bbc.com/pidgin', use: 'Read one headline aloud, close the page, come tell your own story for your own words. Na the rhythm you dey listen for.'
  },
};
