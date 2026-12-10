/* ===================== UNIT 3 CONTENT DATA, LIKES AND DISLIKES =====================
   English for Communication, Unit 3. A 2 hour, speaking-first lesson for A1 (some A2).
   Rebuilt 2026-12-02 as one-screen slides (same engine as Units 1, 2, 5 and 8). The old scrolling
   page is kept as a backup in _deliverables/EFC-Unit3-old-page-backup-2026-12-02/.
   Lesson (minutes): Engage 15 (Preference Movement), Learn 20 (Point and Say: hobbies),
   Learn 10 (Grammar Support and Fix the Frame), Practice 15 (Guided Speaking and Because Bridge),
   Practice 15 (Listening and Model It), Communicate 30 (Hobby Expo Mingle, four classmates or more),
   Reflect and Assess 15 (Self-Check, Exit Ticket) = 120.
   Grammar focus: like / love / don't like + verb-ing, and because. "Hate" and the he/she report
   are not in the main lesson. A1 American English, no dashes.
   Words and sentences have recorded voices (js/efc-voice.js).
   2026-12-09: the activities were changed so the lesson is not the same as the other units: Hobby Bingo and
   Hobby Charades (Words), Sentence Train (Grammar), Two Truths and a Lie (Practice), Speed Circles (Expo).
   The words, grammar, listening, output and exit ticket are the same. The old lesson is backed up in
   _deliverables/EFC-Activity-Variety-Backups-2026-12-09/unit-3-before. */

const SECTION_META = [
  {key:'cover', label:'Cover'},
  {key:'s1', label:'Engage: Preference Movement'},
  {key:'s2', label:'Point & Say: Hobbies'},
  {key:'s3', label:'Grammar Support: Like, Love, Don’t Like'},
  {key:'s4', label:'Guided Speaking and Because Bridge'},
  {key:'s5', label:'Listening: Who Likes What?'},
  {key:'s5b', label:'Model It'},
  {key:'s6', label:'Hobby Expo Mingle'},
  {key:'s7', label:'Self-Check'},
  {key:'exit', label:'Exit Ticket'},
  {key:'complete', label:'Complete'}
];

const COURSE_META = {
  course: 'English for Communication',
  courseCode: 'communication',
  unit: 'Unit 3, Likes and Dislikes',
  unitCode: 'unit-3'
};

const LESSON_OBJECTIVES = [
  'Say eight hobbies.',
  'Say what you like, love and don’t like with a verb-ing word.',
  'Give a reason with because.',
  'Listen to a short talk about likes, dislikes and reasons.',
  'Ask four classmates about their hobbies.'
];
const LESSON_GOAL = 'At the end, you talk to four classmates about what they like and don’t like.';

const ART = 'efc-u3/';
const PIC = {
  soccer:   {file:ART + 'soccer.jpg',   alt:'Students playing soccer on a field'},
  music:    {file:ART + 'music.jpg',    alt:'A young woman listening to music with headphones'},
  movies:   {file:ART + 'movies.jpg',   alt:'Two friends watching a movie with popcorn'},
  cooking:  {file:ART + 'cooking.jpg',  alt:'A young man cooking in a kitchen'},
  games:    {file:ART + 'games.jpg',    alt:'Friends playing video games'},
  swimming: {file:ART + 'swimming.jpg', alt:'A young woman swimming in a pool'},
  reading:  {file:ART + 'reading.jpg',  alt:'A young man reading a book in a library'},
  running:  {file:ART + 'running.jpg',  alt:'A young woman running in a park'}
};

/* The eight hobbies (the six words from Unit 1 plus playing games and running).
   plural: the hobby word is a plural noun, so the reason says "they're". */
const HOBBIES = [
  {pic:'soccer',   word:'playing soccer'},
  {pic:'music',    word:'listening to music'},
  {pic:'movies',   word:'watching movies', plural:true},
  {pic:'cooking',  word:'cooking'},
  {pic:'games',    word:'playing games', plural:true},
  {pic:'swimming', word:'swimming'},
  {pic:'reading',  word:'reading'},
  {pic:'running',  word:'running'}
];

/* ===== Engage: Preference Movement ===== */
const MOVE = {
  steps: [
    'Listen to the sentence. Look at the photo.',
    'Is it true for you? Show your thumb: up or down.',
    'Then walk to the Thumbs Up side or the Thumbs Down side of the room.'
  ],
  prompts: [
    {pic:'soccer', say:'I like playing soccer.'},
    {pic:'music', say:'I like listening to music.'},
    {pic:'movies', say:'I enjoy watching movies.'},
    {pic:'cooking', say:'I don’t like cooking.'},
    {pic:'games', say:'I love playing games.'}
  ],
  talk: ['Do you like it?', 'Why?'],
  answers: ['Me too!', 'Me neither.', 'I like it because it’s fun.', 'I don’t like it because it’s boring.']
};

/* ===== Learn: Point & Say ===== */
const POINT_SAY = {
  steps: [
    'Work with a partner.',
    'Partner A points to a photo.',
    'Partner B says the hobby. Example: "playing soccer".',
    'Switch roles. Do all eight hobbies.'
  ]
};
const PIC_QUIZ = [
  {pic:'cooking', options:['reading', 'cooking', 'running'], correct:1},
  {pic:'games', options:['playing games', 'playing soccer', 'watching movies'], correct:0},
  {pic:'music', options:['swimming', 'listening to music', 'cooking'], correct:1},
  {pic:'running', options:['running', 'swimming', 'reading'], correct:0}
];

/* ===== Learn: Grammar Support ===== */
const PATTERN1 = [
  {pic:'soccer', say:'I like playing soccer.'},
  {pic:'music', say:'I love listening to music.'},
  {pic:'cooking', say:'I like cooking.'}
];
const PATTERN2 = {
  good: ['I don’t like running.', 'I don’t like cooking.'],
  bad: 'I am not like running.',
  note: 'don’t like + verb-ing'
};
const PATTERN3 = [
  {main:'I like swimming', because:'it’s relaxing', say:'I like swimming because it’s relaxing.'},
  {main:'I like playing games', because:'they’re fun', say:'I like playing games because they’re fun.'},
  {main:'I don’t like running', because:'it’s tiring', say:'I don’t like running because it’s tiring.'}
];
const FIX_FRAME = [
  {wrong:'I like cook.', options:['I like cooks.', 'I like cooking.', 'I like to cooking.'], correct:1},
  {wrong:'I am not like sports.', options:['I don’t like sports.', 'I not like sports.', 'I no like sports.'], correct:0},
  {wrong:'I love play games.', options:['I love played games.', 'I love to playing games.', 'I love playing games.'], correct:2}
];

/* ===== Practice: Guided Speaking and Because Bridge ===== */
const FRAME4 = [
  {ic:'like', frame:'I like ___.', say:'I like swimming.'},
  {ic:'love', frame:'I love ___.', say:'I love playing games.'},
  {ic:'dislike', frame:'I don’t like ___.', say:'I don’t like running.'},
  {ic:'bridge', frame:'I like ___ because it’s ___.', say:'I like swimming because it’s relaxing.'}
];
const ADJ = ['fun', 'relaxing', 'interesting', 'exciting', 'difficult', 'tiring'];
const BUILD = {
  frames: [
    {key:'like', frame:'I like ___.'},
    {key:'love', frame:'I love ___.'},
    {key:'dislike', frame:'I don’t like ___.'},
    {key:'why', frame:'I like ___ because ___.'}
  ],
  model: ['I like swimming.', 'I love playing games.', 'I don’t like running.', 'I like swimming because it’s relaxing.']
};
const BUILD_STEPS = [
  'Choose one hobby for each frame.',
  'Choose a reason word. Say your four sentences alone.',
  'Say them to a partner. Your partner says: "Me too!" or "Why?"'
];
const hobbyOf = word => HOBBIES.find(h => h.word === word);
/* "swimming" + "relaxing" -> "it’s relaxing"; "playing games" + "fun" -> "they’re fun" */
const becauseText = (word, adj) => ((hobbyOf(word) || {}).plural ? 'they’re ' : 'it’s ') + adj;

/* ===== Practice: Listening, Who Likes What? ===== */
const TALKS = [
  {
    key:'mai', name:'Mai', who:'A',
    lines:['Hi, I’m Mai.', 'I like swimming because it’s relaxing.', 'I love listening to music because it’s fun.', 'I don’t like running because it’s tiring.'],
    tasks: [
      {q:'1. What does Mai love?', options:['Listening to music', 'Playing games'], correct:0},
      {q:'2. What doesn’t Mai like?', options:['Swimming', 'Running'], correct:1},
      {q:'3. Why does Mai like swimming?', options:['It’s relaxing.', 'It’s tiring.'], correct:0}
    ]
  },
  {
    key:'tom', name:'Tom', who:'B',
    lines:['Hello, I’m Tom.', 'I love playing soccer because it’s exciting.', 'I like watching movies because they’re interesting.', 'I don’t like cooking because it’s difficult.'],
    tasks: [
      {q:'1. What does Tom love?', options:['Playing soccer', 'Reading'], correct:0},
      {q:'2. What doesn’t Tom like?', options:['Watching movies', 'Cooking'], correct:1},
      {q:'3. Why does Tom like watching movies?', options:['They’re fun.', 'They’re interesting.'], correct:1}
    ]
  }
];
const VOICE = {A:{pitch:1.15}, B:{pitch:0.8}};

/* ===== Model It: AVOID vs DO THIS ===== */
const MODEL_IT = {
  avoid: [
    {who:'A', text:'What do you like doing?'},
    {who:'B', text:'Soccer.'},
    {who:'A', text:'Why?'},
    {who:'B', text:'Fun.'}
  ],
  good: [
    {who:'A', text:'What do you like doing?'},
    {who:'B', text:'I like playing soccer because it’s exciting.'},
    {who:'A', text:'What don’t you like doing?'},
    {who:'B', text:'I don’t like cooking because it’s difficult. How about you?'}
  ],
  cues: [
    {head:'Like', text:'I like playing soccer.'},
    {head:'Reason', text:'because it’s exciting.'},
    {head:'Don’t like', text:'I don’t like cooking.'},
    {head:'Ask back', text:'How about you?'}
  ],
  pick: {q:'Which talk is clearer and more interesting?', options:['Talk 1: AVOID', 'Talk 2: DO THIS'], correct:1}
};

/* ===== Communicate: Hobby Expo Mingle ===== */
const MINGLE_MIN = 4;
const MINGLE = {
  mission: 'Welcome to the Hobby Expo! Find out what four classmates like and don’t like.',
  questions: [
    {q:'What do you like doing?', frame:'I like ___.'},
    {q:'What do you love doing?', frame:'I love ___.'},
    {q:'What don’t you like doing?', frame:'I don’t like ___.'},
    {q:'Why do you like it?', frame:'I like ___ because it’s ___.'}
  ],
  steps: [
    {ic:'find', head:'Find', text:'A classmate. Stand up.'},
    {ic:'ask', head:'Ask', text:'Four questions. Listen.'},
    {ic:'write', head:'Write', text:'Name and key words'},
    {ic:'thanks', head:'Say', text:'"Thank you!"'},
    {ic:'move', head:'Move', text:'Talk to four or more classmates'}
  ],
  demo: [
    {who:'A', text:'What do you like doing?'},
    {who:'B', text:'I like swimming.'},
    {who:'A', text:'What do you love doing?'},
    {who:'B', text:'I love listening to music.'},
    {who:'A', text:'What don’t you like doing?'},
    {who:'B', text:'I don’t like running.'},
    {who:'A', text:'Why do you like it?'},
    {who:'B', text:'I like swimming because it’s relaxing.'},
    {who:'A', text:'Thank you!'}
  ],
  columns: ['Classmate’s name', 'Likes', 'Loves', 'Doesn’t like', 'Why']
};
const SAFETY_NET = [
  {ic:'ask', head:'Question', say:'What do you like doing?'},
  {ic:'like', head:'Like', say:'I like ___.'},
  {ic:'love', head:'Love', say:'I love ___.'},
  {ic:'dislike', head:'Don’t like', say:'I don’t like ___.'},
  {ic:'bridge', head:'Because Bridge', say:'I like ___ because it’s ___.'},
  {ic:'back', head:'Ask back', say:'How about you?'}
];
const MINGLE_HELP = ['Can you say that again, please?', 'Slowly, please.', 'Me too!', 'Really?', 'Thank you!'];


/* ===== Added 2026-12-09: new class games so the lesson is not the same as other units ===== */
/* Words: Hobby Bingo (listen, find, tap) and Hobby Charades (act it out, guess) */
const CHARADES = {
  guess: HOBBIES.map(h => `Is it ${h.word}?`),
  answers: ['Yes, it is!', 'No, it isn’t.']
};
/* Grammar: Sentence Train (put the words in order) */
const TRAIN1 = [
  {id:'t1', text:'I like swimming.'},
  {id:'t2', text:'I don’t like running.'},
  {id:'t3', text:'I love playing games.'}
];
const TRAIN2 = [
  {id:'t4', text:'I like cooking because it’s difficult.'},
  {id:'t5', text:'I like watching movies because they’re fun.'}
];
/* Practice: Two Truths and a Lie */
const TRUTHS = {
  steps: [
    'Look at your sentences on "Build your sentences".',
    'Say three sentences about you. Two are true. One is a lie.',
    'Your partner guesses the lie.',
    'Then you say if it is true or a lie. Switch roles.'
  ],
  example: ['I like swimming.', 'I love playing games.', 'I don’t like running.'],
  guess: ['I think number 1 is the lie.', 'I think number 2 is the lie.', 'I think number 3 is the lie.'],
  reply: ['Yes! That’s the lie.', 'No, it’s true!']
};
/* Communicate: Speed Circles (inner circle and outer circle, new partner every round) */
const CIRCLES = {
  steps: [
    'Make two circles. The inside circle looks out. The outside circle looks in.',
    'Face one partner. Ask the question on the screen. Listen. Answer.',
    'When you hear "Time to change partners!", the outside circle moves one step.',
    'Write the names of four classmates.'
  ]
};
const ROUNDS = [
  {q:'What do you like doing?', a:'I like ___.'},
  {q:'What don’t you like doing?', a:'I don’t like ___.'},
  {q:'Why do you like it?', a:'I like ___ because it’s ___.'},
  {q:'What do you love doing?', a:'I love ___.'},
  {q:'What don’t you like doing? Why?', a:'I don’t like ___ because it’s ___.'},
  {q:'Tell me about you.', a:'I like ___. I love ___. How about you?'}
];
const ROUND_SECS = 120;

/* ===== Reflect and Assess ===== */
const CAN_DO = [
  'I can name hobbies.',
  'I can say what I like and don’t like.',
  'I can use verb-ing after like, love and don’t like.',
  'I can give a reason with because.'
];
const SCALE = [
  {v:1, label:'Not yet'},
  {v:2, label:'Almost'},
  {v:3, label:'Yes!'}
];
const EXTRA = {
  label:'Extra practice: English Expedition, Station 1 "Meet the World"',
  note:'Review "I like..." sentences, hobbies and word order. About 12 minutes, on your phone.',
  href:'https://wonder-library.vercel.app/#/english'
};
const EXIT_CFG = {
  outcome: 'I can talk about what I like and don’t like.',
  like: 'One activity you like',
  dislike: 'One activity you don’t like',
  sentence: {a:'I like', b:'because'}
};
