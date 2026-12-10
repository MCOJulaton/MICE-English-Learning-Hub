/* ===================== UNIT 10 CONTENT DATA, WHAT MAKES A GOOD HOME? =====================
   English for Communication, Unit 10. A 2 hour, speaking-first lesson for A1 (some A2).
   Rebuilt 2026-12-09 as one-screen slides (same engine as Units 1 to 9) with its own class games so it
   does not look like the other units. The OUTPUT is the same as before (OBE): tell a partner about
   MY PERFECT HOME: 3 rooms, 2 or 3 features, 2 wants, and a reason with "because". The four success
   criteria are the SAME on the cover and in the self-check.
   Lesson (minutes): Engage 15 (Which home, Guess My Home), Learn 25 (rooms: Furnish the House; home
   words: Match the Home), Practice 15 (I want ... because ... , Reason Roulette), Listen 15 (Finding a New
   Apartment, Model It), Design 20 (coin game: Help a Client, Design Your Home), Studio 20 (Home Design
   Studio with secret client cards), Present and Reflect 10 (My Perfect Home, Peer Feedback, Exit Ticket) = 120.
   The old page (section console, crossword) is backed up in
   _deliverables/EFC-Activity-Variety-Backups-2026-12-09/unit-10-before.
   Course note for the teacher: the master plan also names prepositions of location, "rent" and
   "roommate". Prepositions are taught in Unit 11 (Where is it?). They are not in the graded criteria
   here, so they are not added. A1 American English, no dashes. All lines have recorded voices (js/efc-voice.js). */

const SECTION_META = [
  {key:'cover', label:'Cover'},
  {key:'s1', label:'Engage: Which Home?'},
  {key:'s2', label:'Rooms: Furnish the House'},
  {key:'s3', label:'Home Words: Match the Home'},
  {key:'s4', label:'I Want ... Because ...'},
  {key:'s6', label:'Listening: Finding a New Apartment'},
  {key:'s6b', label:'Model It'},
  {key:'s5', label:'Help a Client'},
  {key:'s7', label:'Design Your Home'},
  {key:'s9', label:'Home Design Studio'},
  {key:'s10', label:'My Perfect Home'},
  {key:'s11', label:'Self-Check'},
  {key:'exit', label:'Exit Ticket'},
  {key:'complete', label:'Complete'}
];

const COURSE_META = {
  course: 'English for Communication',
  courseCode: 'communication',
  unit: 'Unit 10, Architecture: What Makes a Good Home?',
  unitCode: 'unit-10'
};

/* The same four criteria are used on the cover and in Check yourself. */
const LESSON_OBJECTIVES = [
  'Name 3 rooms: "There is a ___." "There are two ___."',
  'Describe 2 or 3 features: "It has a big kitchen." "It is quiet."',
  'Say 2 things you want: "I want a garden." "I want a big kitchen."',
  'Give a reason for 1 or 2 wants: "I want a garden because it is beautiful."'
];
const LESSON_GOAL = 'At the end, you tell a partner about your perfect home.';

const ART = 'comm-unit10/';
const PIC = {
  cover:     {file:ART + 'cover.jpg',        alt:'A bright modern home'},
  apartment: {file:ART + 'apartment.jpg',    alt:'An apartment building'},
  small:     {file:ART + 'small-house.jpg',  alt:'A small house'},
  family:    {file:ART + 'family-house.jpg', alt:'A big family house'},
  modern:    {file:ART + 'modern-house.jpg', alt:'A modern house'},
  beach:     {file:ART + 'beach-house.jpg',  alt:'A house on the beach'},
  old:       {file:ART + 'old-house.jpg',    alt:'An old house'},
  bedroom:   {file:ART + 'bedroom.jpg',      alt:'A bedroom with a bed'},
  bathroom:  {file:ART + 'bathroom.jpg',     alt:'A bathroom with a shower'},
  kitchen:   {file:ART + 'kitchen.jpg',      alt:'A kitchen with a stove'},
  livingroom:{file:ART + 'livingroom.jpg',   alt:'A living room with a sofa'},
  diningroom:{file:ART + 'diningroom.jpg',   alt:'A dining room with a table'},
  garden:    {file:ART + 'garden.jpg',       alt:'A garden with trees and flowers'},
  balcony:   {file:ART + 'balcony.jpg',      alt:'A balcony with plants'},
  quiet:     {file:ART + 'quiet.jpg',        alt:'A quiet room'},
  noisy:     {file:ART + 'noisy.jpg',        alt:'A noisy street'},
  cheap:     {file:ART + 'cheap.jpg',        alt:'A cheap, simple room'},
  expensive: {file:ART + 'expensive.jpg',    alt:'An expensive, fancy home'},
  dirty:     {file:ART + 'dirty.jpg',        alt:'A dirty, messy room'},
  near:      {file:ART + 'near.jpg',         alt:'A home near a university'},
  map:       {file:ART + 'map.jpg',          alt:'A map of a neighborhood'}
};

/* ===== Engage: Which home do you like? ===== */
const HOMES = [
  {id:'apartment', pic:'apartment', name:'Apartment',    say:'I like the apartment.'},
  {id:'small',     pic:'small',     name:'Small house',  say:'I like the small house.'},
  {id:'family',    pic:'family',    name:'Family house', say:'I like the family house.'},
  {id:'modern',    pic:'modern',    name:'Modern house', say:'I like the modern house.'},
  {id:'beach',     pic:'beach',     name:'Beach house',  say:'I like the beach house.'}
];
const GUESS = {
  steps: [
    'One partner holds the secret card. Do not show it.',
    'The other partner asks yes or no questions.',
    'Guess the home. Then change roles.'
  ],
  ask: ['Is it big?', 'Is it small?', 'Is it beautiful?', 'Is it near the beach?', 'Is it modern?'],
  answer: ['Yes, it is.', 'No, it is not.']
};
/* Secret cards for Games.peek: file + word. */
const GUESS_CARDS = HOMES.map(x => ({file:PIC[x.pic].file, alt:PIC[x.pic].alt, word:x.name}));

/* ===== Words: seven rooms ===== */
const ROOMS = [
  {id:'bedroom',    word:'bedroom',     say:'There is a bedroom.'},
  {id:'bathroom',   word:'bathroom',    say:'There is a bathroom.'},
  {id:'kitchen',    word:'kitchen',     say:'There is a kitchen.'},
  {id:'livingroom', word:'living room', say:'There is a living room.'},
  {id:'diningroom', word:'dining room', say:'There is a dining room.'},
  {id:'garden',     word:'garden',      say:'There is a garden.'},
  {id:'balcony',    word:'balcony',     say:'There is a balcony.'}
];
/* Furnish the House: tap a thing, then tap its room. 2 things per room. */
const THINGS_BY_ROOM = {
  bedroom:    ['bed', 'wardrobe'],
  bathroom:   ['shower', 'toilet'],
  kitchen:    ['stove', 'fridge'],
  livingroom: ['sofa', 'tv'],
  diningroom: ['plate', 'glass'],
  garden:     ['tree', 'flower'],
  balcony:    ['plant', 'railing']
};
const THING_WORDS = {bed:'bed', wardrobe:'wardrobe', shower:'shower', toilet:'toilet', stove:'stove', fridge:'fridge',
  sofa:'sofa', tv:'TV', plate:'plate', glass:'glass', tree:'tree', flower:'flower', plant:'plant', railing:'railing'};
const ROOM_NAME = Object.fromEntries(ROOMS.map(r => [r.id, r.word]));
const furnishSentence = (thing, room) => `There is a ${THING_WORDS[thing].replace(/^tv$/, 'TV')} in the ${ROOM_NAME[room]}.`;
const FURNISH_STEPS = [
  'Tap a thing at the bottom.',
  'Tap the room where it goes.',
  'Hear the sentence. Say it.'
];
/* What room is it? */
const ROOM_QUIZ = [
  {pic:'kitchen',    options:['kitchen', 'bedroom', 'balcony'], correct:0},
  {pic:'bathroom',   options:['dining room', 'bathroom', 'garden'], correct:1},
  {pic:'balcony',    options:['living room', 'garden', 'balcony'], correct:2},
  {pic:'diningroom', options:['dining room', 'kitchen', 'bedroom'], correct:0}
];
/* There is / There are */
const THERE_CARDS = [
  {pic:'diningroom',frame:'There is a ___.',       say:'There is a dining room.'},
  {pic:'bathroom', frame:'There are two ___.',    say:'There are two bathrooms.'},
  {pic:'kitchen',   frame:'It has a big ___.',    say:'It has a big kitchen.'},
  {pic:'quiet',    frame:'It is ___.',            say:'It is quiet.'}
];
const COUNT_QUIZ = [
  {icon:'bedroom',  n:3, options:['There is one bedroom.', 'There are three bedrooms.', 'There are two bedrooms.'], correct:1},
  {icon:'bathroom', n:2, options:['There are two bathrooms.', 'There is one bathroom.', 'There are three bathrooms.'], correct:0},
  {icon:'garden',   n:1, options:['There are two gardens.', 'There is one garden.', 'There are three gardens.'], correct:1},
  {icon:'balcony',  n:2, options:['There is one balcony.', 'There are three balconies.', 'There are two balconies.'], correct:2}
];
const COUNT_Q = 'How many? Choose the right sentence.';

/* ===== Words: home words (opposites + 3 singles). Photo pairs; say = "It is big." ===== */
const FEATURE_PAIRS = [
  {a:{word:'big',    pic:'family'},    b:{word:'small',     pic:'small'}},
  {a:{word:'clean',  pic:'bedroom'},   b:{word:'dirty',     pic:'dirty'}},
  {a:{word:'quiet',  pic:'quiet'},     b:{word:'noisy',     pic:'noisy'}},
  {a:{word:'cheap',  pic:'cheap'},     b:{word:'expensive', pic:'expensive'}},
  {a:{word:'modern', pic:'modern'},    b:{word:'old',       pic:'old'}}
];
const FEATURE_SINGLES = ['safe', 'beautiful', 'comfortable'];
const featureSay = w => `It is ${w}.`;
/* Match the Home: hear it, tap the photo. */
const MATCH_QUIZ = [
  {say:'It is quiet.',     options:['noisy', 'quiet', 'cheap'],       correct:1},
  {say:'It is expensive.', options:['cheap', 'small', 'expensive'],   correct:2},
  {say:'It is dirty.',     options:['bedroom', 'dirty', 'kitchen'],   correct:1},
  {say:'It is modern.',    options:['old', 'modern', 'small'],        correct:1}
];

/* ===== I want ... because ... ===== */
const BECAUSE = [
  {pic:'garden',    say:'I want a garden because it is beautiful.'},
  {pic:'kitchen',   say:'I want a big kitchen because I like cooking.'},
  {pic:'quiet',     say:'I want a quiet home because I study a lot.'},
  {pic:'apartment', say:'I want an apartment near my university because I can walk to class.'}
];
const BECAUSE_STEPS = ['Tap a card. Hear the sentence.', 'Say it with a partner.', 'Change one reason. Say it again.'];
const WHY_QUIZ = [
  {stem:'I want a big kitchen', pic:'kitchen',   options:['because I like cooking.', 'because it is quiet.', 'because it is far.'], correct:0},
  {stem:'I like my sofa',       pic:'livingroom',options:['because I like cooking.', 'because it is comfortable.', 'because it is dirty.'], correct:1},
  {stem:'I like this house',    pic:'beach',     options:['because it is noisy.', 'because I like cooking.', 'because it is beautiful.'], correct:2},
  {stem:'I want this apartment',pic:'apartment', options:['because it is near my university.', 'because it is dirty.', 'because I like cooking.'], correct:0}
];
/* Reason Roulette (Games.deck): flip a card, say the sentence with your own reason. */
const ROULETTE = [
  {title:'a garden',        text:'Say: I want a garden because ___.',        say:'I want a garden because it is beautiful.'},
  {title:'a balcony',       text:'Say: I want a balcony because ___.',       say:'I want a balcony because it is relaxing.'},
  {title:'a big kitchen',   text:'Say: I want a big kitchen because ___.',   say:'I want a big kitchen because I like cooking.'},
  {title:'a study room',    text:'Say: I want a study room because ___.',    say:'I want a study room because I study a lot.'},
  {title:'a pool',          text:'Say: I want a pool because ___.',          say:'I want a pool because it is fun.'},
  {title:'a quiet home', text:'Say: I want a quiet home because ___.', say:'I want a quiet home because I study a lot.'}
];

/* ===== Listen: Finding a New Apartment (A = agent, B = Mina) ===== */
const VOICE = {A:{pitch:1.15}, B:{pitch:0.8}};
const APARTMENT_TALK = {
  title: 'Finding a New Apartment',
  lines: [
    {who:'A', text:'Hello. How can I help you?'},
    {who:'B', text:'Hi. I am a student. I want an apartment.'},
    {who:'A', text:'We have two apartments. Apartment A is near the university.'},
    {who:'B', text:'How much is it?'},
    {who:'A', text:'Apartment A is five thousand baht. Apartment B is four thousand baht.'},
    {who:'B', text:'Does it have a balcony?'},
    {who:'A', text:'Apartment B has a balcony. Apartment A has no balcony.'},
    {who:'B', text:'I want a home near my university. I will take Apartment A, please.'}
  ],
  tasks: [
    {q:'1. Which apartment is cheaper?',               options:['Apartment A', 'Apartment B'], correct:1},
    {q:'2. Which apartment is near the university?',   options:['Apartment A', 'Apartment B'], correct:0},
    {q:'3. Which apartment has a balcony?',            options:['Apartment A', 'Apartment B'], correct:1},
    {q:'4. Which apartment does the student take?',    options:['Apartment A', 'Apartment B'], correct:0}
  ]
};
const MODEL_IT = {
  avoid: [
    {who:'A', text:'What kind of home do you want?'},
    {who:'B', text:'Apartment. Near.'},
    {who:'A', text:'Why?'},
    {who:'B', text:'Good.'}
  ],
  good: [
    {who:'A', text:'What kind of home do you want?'},
    {who:'B', text:'I want an apartment near my university.'},
    {who:'A', text:'Why?'},
    {who:'B', text:'Because I can walk to class.'}
  ],
  cues: [
    {head:'Want',    text:'I want a small apartment.'},
    {head:'Feature', text:'It has a balcony.'},
    {head:'Because', text:'Because I can walk to class.'},
    {head:'Thanks',  text:'Thank you!'}
  ]
};
const MODEL_LABELS = {A:'Agent', B:'Student'};

/* ===== Design: the coin game =====
   Every home starts with 1 bedroom, 1 bathroom and a small kitchen. They are free.
   Everything else costs coins. */
const NUMBER_WORDS = {1:'one', 2:'two', 3:'three', 4:'four'};
const BUILD_ROWS = [
  {id:'bedrooms',  label:'Bedrooms',        icon:'bedroom',    type:'count',  opts:[1,2,3,4]},
  {id:'bathrooms', label:'Bathrooms',       icon:'bathroom',   type:'count',  opts:[1,2,3]},
  {id:'kitchen',   label:'Kitchen',         icon:'kitchen',    type:'kitchen', opts:['small','big']},
  {id:'near',      label:'Near university', icon:'near',       type:'toggle', cost:2},
  {id:'livingroom',label:'Living room',     icon:'livingroom', type:'toggle', cost:1},
  {id:'study',     label:'Study room',      icon:'study',      type:'toggle', cost:1},
  {id:'balcony',   label:'Balcony',         icon:'balcony',    type:'toggle', cost:1},
  {id:'garden',    label:'Garden',          icon:'garden',     type:'toggle', cost:2},
  {id:'pool',      label:'Pool',            icon:'pool',       type:'toggle', cost:3}
];
const KITCHEN_BIG_COST = 2;
const COST_CHIPS = [
  {icon:'bedroom',    label:'Extra bedroom',   cost:1},
  {icon:'bathroom',   label:'Extra bathroom',  cost:1},
  {icon:'kitchen',    label:'Big kitchen',     cost:2},
  {icon:'near',       label:'Near university', cost:2},
  {icon:'livingroom', label:'Living room',     cost:1},
  {icon:'study',      label:'Study room',      cost:1},
  {icon:'balcony',    label:'Balcony',         cost:1},
  {icon:'garden',     label:'Garden',          cost:2},
  {icon:'pool',       label:'Pool',            cost:3}
];
const BUDGET_OWN = 10;
const DESIGN_RULES = [
  'Every home has 1 bedroom, 1 bathroom and a small kitchen. They are free.',
  'Other things cost coins. Look at the prices.',
  'Do not use more coins than you have.'
];
/* Clients. needs: what the client wants. Students choose the reason that fits. */
const CLIENTS = {
  mina: {
    id:'mina', name:'Mina', initial:'M', color:'#0F766E', coins:5,
    lines:['Hello. I am Mina.', 'I am a student.', 'I study a lot.', 'I want a home near my university.', 'I want a study room.', 'I have five coins.'],
    needs:[
      {id:'near',  icon:'near',  label:'Near university', test:h=>h.near,  thing:'a home near her university', reason:'she can walk to class', wrong:'she likes cooking'},
      {id:'study', icon:'study', label:'Study room',      test:h=>h.study, thing:'a study room',              reason:'she studies a lot',        wrong:'she likes movies'}
    ]
  },
  ploy: {
    id:'ploy', name:'The Ploy family', say:'The Ploys', verb:'want', initial:'P', color:'#1F5FA8', coins:8,
    lines:['Hello. We are the Ploy family.', 'We are four people.', 'We want three bedrooms.', 'We want two bathrooms.', 'We want a garden.', 'We have eight coins.'],
    needs:[
      {id:'beds',  icon:'bedroom',  label:'3 bedrooms',  test:h=>h.bedrooms>=3,  thing:'three bedrooms', reason:'they are four people', wrong:'it is near the university'},
      {id:'baths', icon:'bathroom', label:'2 bathrooms', test:h=>h.bathrooms>=2, thing:'two bathrooms',  reason:'they are four people', wrong:'they like cooking'},
      {id:'garden',icon:'garden',   label:'Garden',      test:h=>h.garden,       thing:'a garden',       reason:'it is safe',         wrong:'it is cheap'}
    ]
  },
  noi: {
    id:'noi', name:'Noi', initial:'N', color:'#D9740F', coins:7,
    lines:['Hello. I am Noi.', 'I like cooking.', 'I like plants.', 'I want a big kitchen.', 'I want a garden.', 'I have seven coins.'],
    needs:[
      {id:'kitchen', icon:'kitchen', label:'Big kitchen', test:h=>h.kitchen==='big', thing:'a big kitchen', reason:'she likes cooking', wrong:'she is a student'},
      {id:'garden',  icon:'garden',  label:'Garden',      test:h=>h.garden,          thing:'a garden',      reason:'she likes plants',  wrong:'it is near the university'}
    ]
  }
};
const CLIENT_ORDER = ['mina', 'ploy', 'noi'];
const CLIENT_STEPS = [
  'Choose a client. Hear the client.',
  'Build a home with the coins. Meet every need.',
  'For each need, choose the right reason.'
];
const clientSentence = (c, n) => `${c.say || c.name} ${c.verb || 'wants'} ${n.thing} because ${n.reason}.`;

/* ===== Studio: Home Design Studio (client and designer) ===== */
const STUDIO = {
  mission: 'Be the client and the designer. Find the right home for your partner.',
  cards: [
    {q:'What do you want?',          frame:'I want ___ because ___.'},
    {q:'Can you say that again, please?', frame:'I want ___.'},
    {q:'You want ___ because ___.',  say:'You want a garden because it is beautiful.', frame:'Yes, that is right!'}
  ],
  steps: [
    'Work in pairs. One is the client. One is the designer.',
    'Client: hold your card. Do not show it. Tell the designer what you want and why.',
    'Designer: listen. Say it back: "You want ___ because ___." Add up the coins.',
    'Check the card together. Then change roles.'
  ],
  demo: [
    {who:'A', text:'Hello. What do you want?'},
    {who:'B', text:'I want a big kitchen because I like cooking.'},
    {who:'A', text:'You want a big kitchen because you like cooking. Anything else?'},
    {who:'B', text:'I want a garden because I like plants.'},
    {who:'A', text:'You want a garden because you like plants. That is four coins.'},
    {who:'B', text:'Yes, that is right. Thank you!'}
  ],
  demoLabels: {A:'Designer', B:'Client'},
  help: ['Can you say that again, please?', 'Slowly, please.', 'Me too!', 'Yes, that is right!', 'Thank you!']
};
/* Secret client cards for Games.peek. */
const CLIENT_SLIPS = [
  {word:'You are Ben | Want: a big kitchen | Because: you like cooking | Want: a garden | Because: you like plants | You have 6 coins'},
  {word:'You are Ann | Want: a study room | Because: you study a lot | Want: a balcony | Because: it is relaxing | You have 5 coins'},
  {word:'You are Tom | Want: a pool | Because: it is fun | Want: a living room | Because: it is comfortable | You have 6 coins'},
  {word:'You are Lek | Want: a home near my university | Because: you can walk to class | Want: a study room | Because: you study a lot | You have 5 coins'},
  {word:'You are Pim | Want: a garden | Because: it is beautiful | Want: a balcony | Because: you like plants | You have 5 coins'},
  {word:'You are Nok | Want: a big kitchen | Because: it is useful | Want: a living room | Because: it is comfortable | You have 6 coins'},
  {word:'You are Mark | Want: a pool | Because: you like swimming | Want: a garden | Because: it is relaxing | You have 7 coins'},
  {word:'You are Fon | Want: a study room | Because: it is quiet | Want: a big kitchen | Because: you like cooking | You have 6 coins'}
];
const SAFETY_NET = [
  {ic:'ask',    head:'Ask',     say:'What do you want?'},
  {ic:'home',   head:'Want',    say:'I want ___ because ___.', ex:'I want a garden because it is beautiful.'},
  {ic:'back',   head:'Say it back', say:'You want ___ because ___.', ex:'You want a garden because it is beautiful.'},
  {ic:'coin',   head:'Coins',   say:'That is ___ coins.', ex:'That is four coins.'},
  {ic:'bridge', head:'Because Bridge', say:'Because ___.', ex:'Because it is beautiful.'},
  {ic:'thanks', head:'Thank you', say:'Thank you!'}
];
const STUDIO_SECS = 240;
const STUDIO_ROUNDS = [
  {q:'Round 1: get your jobs.', a:'Client and designer. Clients: hold your card to see it.', mute:true},
  {q:'Round 2: change jobs.',   a:'New client card. New designer.', mute:true},
  {q:'Round 3: change partners.', a:'Find a new partner. One more card each.', mute:true}
];

/* ===== Present: My Perfect Home ===== */
/* A want is a design extra. Each want has 3 reasons that fit. */
const WANTS = [
  {id:'garden',    icon:'garden',     label:'a garden',                  test:h=>h.garden,       reasons:['it is beautiful', 'it is relaxing', 'I like plants']},
  {id:'balcony',   icon:'balcony',    label:'a balcony',                 test:h=>h.balcony,      reasons:['it is relaxing', 'it is beautiful', 'I like plants']},
  {id:'pool',      icon:'pool',       label:'a pool',                    test:h=>h.pool,         reasons:['it is fun', 'it is relaxing', 'I like swimming']},
  {id:'study',     icon:'study',      label:'a study room',              test:h=>h.study,        reasons:['I study a lot', 'it is quiet', 'it is comfortable']},
  {id:'livingroom',icon:'livingroom', label:'a living room',             test:h=>h.livingroom,   reasons:['it is comfortable', 'I like movies', 'it is big']},
  {id:'kitchen',   icon:'kitchen',    label:'a big kitchen',             test:h=>h.kitchen==='big', reasons:['I like cooking', 'it is useful', 'it is comfortable']},
  {id:'near',      icon:'near',       label:'a home near my university', test:h=>h.near,         reasons:['I can walk to class', 'I study a lot', 'it is useful']}
];
const FEATURE_CHOICES = ['quiet', 'clean', 'modern', 'safe', 'beautiful', 'comfortable'];
const wantSentence = (w, reason) => `I want ${w.label} because ${reason}.`;
const TALK_OPEN = ['Hello.', 'This is my perfect home.'];
const TALK_CLOSE = 'Thank you.';
const SPEAK_STEPS = [
  'Look at your talk. Hear it.',
  'Say it two times. Then say it with no screen.',
  'Say it to a partner. Say it to your teacher.'
];
const PEER_CHECKLIST = [
  'Named 3 rooms: "There is a ___." "There are two ___."',
  'Described 2 or 3 features: "It has a big kitchen." "It is quiet."',
  'Said 2 things I want: "I want a garden." "I want a big kitchen."',
  'Gave a reason for 1 or 2 wants: "I want a garden because it is beautiful."'
];
const FEEDBACK = {
  steps: [
    'Say your perfect home to a new partner.',
    'Your partner gives you 1 Star and 1 Wish.',
    'Then change roles.'
  ],
  star: ['You named 3 rooms.', 'You gave a reason with "because".'],
  wish: ['Say 2 things you want.', 'Speak a little slower.']
};
const CAN_DO = [
  'I can name 3 rooms: There is a ___. There are two ___.',
  'I can describe 2 or 3 features: It has a big kitchen. It is quiet.',
  'I can say 2 things I want: I want a garden. I want a big kitchen.',
  'I can give a reason for 1 or 2 wants: I want a garden because it is beautiful.'
];
const SCALE = [
  {v:1, label:'Not yet'},
  {v:2, label:'Almost'},
  {v:3, label:'Yes!'}
];

/* Optional: write about your home (matches Part 3 of the printed worksheet) */
const WRITE_FRAMES = [
  'This is my perfect home.',
  'It has ______ bedrooms and ______ bathrooms.',
  'It has a ______ kitchen.',
  'It also has a ______ and a ______.',
  'My favorite room is the ______ because ______.',
  'I like my home because ______.'
];
const EXTRA = {
  note:'Practice more at home: build another home, then tell a friend about it. Say 3 rooms, 2 features, 2 wants and a reason.',
  label:'Back to the slides',
  href:'index.html'
};
const EXIT_CFG = {
  outcome: 'I can talk about my perfect home: rooms, features, what I want, and why.',
  questions: [
    {q:'There ___ three bedrooms in my home.', options:['is', 'are', 'am'], correct:1},
    {q:'Which sentence says what you want and why?', options:['I want a garden because it is beautiful.', 'It has a kitchen.', 'This is my home.'], correct:0}
  ]
};
