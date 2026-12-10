/* ===================== UNIT 4 CONTENT DATA, MY SCHOOL =====================
   English for Communication, Unit 4. A 2 hour, speaking-first lesson for A1 (some A2).
   Rebuilt 2026-12-02 as one-screen slides (same engine as Units 1, 2, 3, 5 and 8). The old scrolling
   page is kept as a backup in _deliverables/EFC-Unit4-old-page-backup-2026-12-02/.
   Lesson (minutes): Engage 15 (Campus Photo Talk), Learn 20 (Point and Say: campus places),
   Learn 10 (Grammar and Sentence Review: to, in, at, on), Practice 15 (Guided Speaking and Because Bridge),
   Practice 15 (Listening and Model It), Communicate 30 (Campus Tour Mingle, four classmates or more),
   Reflect and Assess 15 (Self-Check, Exit Ticket) = 120.
   2026-12-09: Memory Match, Word Sort, Schedule Swap and Find Someone Who replaced Point and Say, Match the
   verb, Say it with a partner and the open mingle (see the block of new data near the end).
   Six places (teacher confirmed 2026-12-02): library, cafeteria, classroom, computer lab, sports field, gym.
   "Sports field" replaces "playground". "Gym" is the Gymnasium on the PKRU map (building 34).
   Pictures: library, cafeteria, classroom and sports field use the existing campus images. The computer lab
   and gym are realistic AI photos made on 2026-12-04 (efc-u4-computerlab.jpg, efc-u4-gym.jpg), not real
   PKRU photos. To use real photos later, replace the files and keep the same names. A1 American English, no dashes. */

const SECTION_META = [
  {key:'cover', label:'Cover'},
  {key:'s1', label:'Engage: Campus Photo Talk'},
  {key:'s2', label:'Point & Say: Campus Places'},
  {key:'s3', label:'Grammar and Sentence Review'},
  {key:'s4', label:'Guided Speaking and Because Bridge'},
  {key:'s5', label:'Listening: Two Friends on Campus'},
  {key:'s5b', label:'Model It'},
  {key:'s6', label:'Campus Tour Mingle'},
  {key:'s7', label:'Self-Check'},
  {key:'exit', label:'Exit Ticket'},
  {key:'complete', label:'Complete'}
];

const COURSE_META = {
  course: 'English for Communication',
  courseCode: 'communication',
  unit: 'Unit 4, My School',
  unitCode: 'unit-4'
};

const LESSON_OBJECTIVES = [
  'Name six places on campus.',
  'Say where you go, study and eat, and when, with to, in, at and on.',
  'Give a reason with because.',
  'Listen to a short talk about campus life.',
  'Ask four classmates about their campus life.'
];
const LESSON_GOAL = 'At the end, you take a Campus Tour: you ask four classmates where they study, eat and play.';

const PIC = {
  library:   {file:'efc-u4-library.jpg',     alt:'Students reading in a library with many books'},
  cafeteria: {file:'efc-u4-canteen.jpg',     alt:'Students eating lunch at tables in a cafeteria'},
  classroom: {file:'efc-u4-classes.jpg',     alt:'A classroom building with open walkways'},
  lab:       {file:'efc-u4-computerlab.jpg', alt:'A computer lab with desks and computers'},
  field:     {file:'efc-u4-field.jpg',       alt:'A sports field and running track'},
  gym:       {file:'efc-u4-gym.jpg',         alt:'A gym with a basketball hoop and a ball'},
  cover:     {file:'efc-u4-cover.jpg',       alt:'Students walking on campus'}
};

/* The six campus places. see: one answer to "What can you see?" */
const PLACES = [
  {pic:'library',   word:'library',      see:'I can see books.'},
  {pic:'cafeteria', word:'cafeteria',    see:'I can see food and tables.'},
  {pic:'classroom', word:'classroom',    see:'I can see a classroom building.'},
  {pic:'lab',       word:'computer lab', see:'I can see computers.'},
  {pic:'field',     word:'sports field', see:'I can see a field and a track.'},
  {pic:'gym',       word:'gym',          see:'I can see a basketball hoop.'}
];

/* ===== Engage: Campus Photo Talk ===== */
const PHOTO_TALK = {
  steps: [
    'Look at the photo.',
    'Answer the question: What can you see?',
    'Then tell a partner: Where do you go on campus?'
  ],
  questions: ['What can you see?', 'Where do you study?', 'Where do you eat?', 'Where do you meet your friends?'],
  partner: {
    ask: ['Where do you study?', 'Where do you eat?', 'Where do you meet your friends?'],
    say: ['I study in the library.', 'I eat at the cafeteria.', 'I meet my friends at the sports field.', 'Me too!']
  }
};

/* ===== Learn: Point & Say ===== */
const POINT_SAY = {
  steps: [
    'Work with a partner.',
    'Partner A points to a photo.',
    'Partner B says the place. Example: "library".',
    'Switch roles. Do all six places.'
  ]
};
const PIC_QUIZ = [
  {pic:'cafeteria', options:['library', 'cafeteria', 'gym'], correct:1},
  {pic:'lab', options:['computer lab', 'classroom', 'sports field'], correct:0},
  {pic:'field', options:['gym', 'cafeteria', 'sports field'], correct:2},
  {pic:'classroom', options:['classroom', 'library', 'computer lab'], correct:0}
];

/* ===== Learn: Grammar and Sentence Review ===== */
const PATTERN1 = [
  {pic:'library', say:'I go to the library.'},
  {pic:'cafeteria', say:'I go to the cafeteria.'},
  {pic:'lab', say:'I go to the computer lab.'}
];
/* in = inside a room, at = a place for an activity */
const PATTERN2 = [
  {pic:'library',   a:'I study', prep:'in', b:'the library.',       say:'I study in the library.'},
  {pic:'classroom', a:'I study', prep:'in', b:'the classroom.',     say:'I study in the classroom.'},
  {pic:'cafeteria', a:'I eat',   prep:'at', b:'the cafeteria.',     say:'I eat at the cafeteria.'},
  {pic:'gym',       a:'I play sports', prep:'at', b:'the gym.',     say:'I play sports at the gym.'}
];
const PATTERN3 = [
  {pic:'classroom', a:'I go to class', day:'on Mondays', say:'I go to class on Mondays.'},
  {pic:'library',   a:'I study in the library', day:'on Tuesdays', say:'I study in the library on Tuesdays.'},
  {pic:'gym',       a:'I play sports', day:'on Fridays', say:'I play sports on Fridays.'}
];
const PATTERN4 = [
  {main:'My favorite place is the library', because:'it’s quiet', say:'My favorite place is the library because it’s quiet.'},
  {main:'My favorite place is the cafeteria', because:'the food is good', say:'My favorite place is the cafeteria because the food is good.'},
  {main:'I like the computer lab', because:'I can use a computer', say:'I like the computer lab because I can use a computer.'}
];
const TIAO = [
  {word:'TO', ic:'to', head:'Going to a place', ex:['I go to the library.', 'I go to the cafeteria.']},
  {word:'IN', ic:'in', head:'Inside a room', ex:['I study in the library.', 'I study in the classroom.']},
  {word:'AT', ic:'at', head:'A place for an activity', ex:['I eat at the cafeteria.', 'I play sports at the gym.']},
  {word:'ON', ic:'on', head:'Days', ex:['I go to class on Mondays.', 'I study on Fridays.']}
];
/* Verb + expression match. correct = index of the right expression. */
const VERB_MATCH = [
  {verb:'Go',    options:['to the library', 'homework', 'soccer'], correct:0},
  {verb:'Play',  options:['soccer', 'homework', 'to the library'], correct:0},
  {verb:'Do',    options:['soccer', 'homework', 'in the library'], correct:1},
  {verb:'Study', options:['in the library', 'soccer', 'to the cafeteria'], correct:0},
  {verb:'Eat',   options:['homework', 'to the library', 'at the cafeteria'], correct:2}
];

/* ===== Practice: Guided Speaking and Because Bridge ===== */
const FRAME5 = [
  {pic:'lab',       ic:'to',  frame:'I go to the ___.',          say:'I go to the computer lab.'},
  {pic:'classroom', ic:'in',  frame:'I study in the ___.',       say:'I study in the classroom.'},
  {pic:'cafeteria', ic:'at',  frame:'I eat at the ___.',         say:'I eat at the cafeteria.'},
  {pic:null,        ic:'on',  frame:'I go to class on ___.',     say:'I go to class on Mondays.'},
  {pic:'library',   ic:'bridge', frame:'My favorite place is the ___ because ___.', say:'My favorite place is the library because it’s quiet.'}
];
const DAYS = ['Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays'];
const REASONS = ['it’s quiet', 'the food is good', 'I can use a computer', 'it’s big', 'it’s fun', 'my friends are there'];
const BUILD = {
  frames: [
    {key:'go',    frame:'I go to the ___.'},
    {key:'study', frame:'I study in the ___.'},
    {key:'eat',   frame:'I eat at the ___.'},
    {key:'day',   frame:'I go to class on ___.'},
    {key:'fav',   frame:'My favorite place is the ___ because ___.'}
  ],
  opts: {
    go: PLACES.map(p => p.word),
    study: ['library', 'classroom', 'computer lab'],
    eat: ['cafeteria'],
    day: DAYS,
    fav: PLACES.map(p => p.word),
    why: REASONS
  },
  model: [
    'I go to the library.',
    'I study in the computer lab.',
    'I eat at the cafeteria.',
    'I go to class on Mondays.',
    'My favorite place is the library because it’s quiet.'
  ]
};
const BUILD_STEPS = [
  'Choose a place or a day for each frame.',
  'Choose a reason. Say your five sentences alone.',
  'Say them to a partner. Your partner says: "Me too!" or "Why?"'
];

/* ===== Practice: Listening, Two Friends on Campus ===== */
const TALKS = [
  {
    key:'campus', name:'Nok and Ben',
    lines:[
      {who:'A', text:'Hi, Ben! Where do you study?'},
      {who:'B', text:'I study in the library. I go there on Tuesdays.'},
      {who:'A', text:'Why do you like the library?'},
      {who:'B', text:'Because it’s quiet. Where do you eat lunch?'},
      {who:'A', text:'I eat at the cafeteria. The food is good.'},
      {who:'B', text:'Do you play sports?'},
      {who:'A', text:'Yes! I play sports at the gym on Fridays.'}
    ],
    tasks: [
      {q:'1. Where does Ben study?', options:['In the library', 'In the computer lab'], correct:0},
      {q:'2. When does Ben go to the library?', options:['On Tuesdays', 'On Fridays'], correct:0},
      {q:'3. Why does Ben like the library?', options:['It’s quiet.', 'It’s big.'], correct:0},
      {q:'4. Where does Nok eat lunch?', options:['At the cafeteria', 'At the gym'], correct:0}
    ]
  }
];
const VOICE = {A:{pitch:1.15}, B:{pitch:0.8}};
const SPEAKERS = {A:'Nok', B:'Ben'};

/* ===== Model It: AVOID vs DO THIS ===== */
const MODEL_IT = {
  avoid: [
    {who:'A', text:'Where do you study?'},
    {who:'B', text:'Library.'},
    {who:'A', text:'Why?'},
    {who:'B', text:'Quiet.'}
  ],
  good: [
    {who:'A', text:'Where do you study?'},
    {who:'B', text:'I study in the library on Tuesdays.'},
    {who:'A', text:'Why do you like it?'},
    {who:'B', text:'My favorite place is the library because it’s quiet. How about you?'}
  ],
  cues: [
    {head:'Place', text:'I study in the library.'},
    {head:'Day', text:'I go there on Tuesdays.'},
    {head:'Reason', text:'because it’s quiet.'},
    {head:'Ask back', text:'How about you?'}
  ],
  pick: {q:'Which talk is clearer and more interesting?', options:['Talk 1: AVOID', 'Talk 2: DO THIS'], correct:1}
};

/* ===== Communicate: Campus Tour Mingle ===== */
const MINGLE_MIN = 4;
const MINGLE = {
  mission: 'Welcome to the Campus Tour! Find out where four classmates study, eat and play.',
  questions: [
    {q:'Where do you study?', frame:'I study in the ___.'},
    {q:'Where do you eat lunch?', frame:'I eat at the ___.'},
    {q:'Where do you meet your friends?', frame:'I meet my friends at the ___.'},
    {q:'Where do you play sports?', frame:'I play sports at the ___.'},
    {q:'What is your favorite place on campus?', frame:'My favorite place is the ___.'},
    {q:'Why do you like it?', frame:'Because ___.'}
  ],
  steps: [
    {ic:'find', head:'Find', text:'A classmate. Stand up.'},
    {ic:'ask', head:'Ask', text:'Your questions. Listen.'},
    {ic:'write', head:'Write', text:'Name and key words'},
    {ic:'thanks', head:'Say', text:'"Thank you!"'},
    {ic:'move', head:'Move', text:'Talk to four or more classmates'}
  ],
  demo: [
    {who:'A', text:'Where do you study?'},
    {who:'B', text:'I study in the library.'},
    {who:'A', text:'Where do you eat lunch?'},
    {who:'B', text:'I eat at the cafeteria.'},
    {who:'A', text:'What is your favorite place?'},
    {who:'B', text:'My favorite place is the library because it’s quiet.'},
    {who:'A', text:'Thank you!'}
  ],
  columns: ['Classmate’s name', 'Studies in', 'Eats at', 'Meets friends at', 'Plays sports at', 'Favorite place and why']
};
const SAFETY_NET = [
  {ic:'ask', head:'Question', say:'Where do you study?'},
  {ic:'in', head:'Study', say:'I study in the ___.'},
  {ic:'at', head:'Eat', say:'I eat at the ___.'},
  {ic:'find', head:'Friends', say:'I meet my friends at the ___.'},
  {ic:'bridge', head:'Favorite place', say:'My favorite place is the ___ because ___.'},
  {ic:'back', head:'Ask back', say:'How about you?'}
];
const MINGLE_HELP = ['Can you say that again, please?', 'Slowly, please.', 'Me too!', 'Really?', 'Thank you!'];


/* ===== Added 2026-12-09: new class games so the lesson is not the same as other units =====
   Places: Memory Match. Grammar: Word Sort (TO, IN, AT, ON). Practice: Schedule Swap (information gap).
   Tour: Find Someone Who. Words, grammar, listening, output and exit ticket are the same as before.
   The old lesson is backed up in _deliverables/EFC-Activity-Variety-Backups-2026-12-09/unit-4-before. */
const MEMORY_STEPS = ['Turn over two cards.', 'Find a photo and its word.', 'Say the word when you find a pair.'];
/* Word Sort: the sentence without TO, IN, AT or ON. ans = the right box. */
const SORT_BUCKETS = ['TO', 'IN', 'AT', 'ON'];
const SORT_ITEMS = [
  {id:'w1', text:'I go ___ the library.', ans:'TO'},
  {id:'w2', text:'I study ___ the classroom.', ans:'IN'},
  {id:'w3', text:'I eat ___ the cafeteria.', ans:'AT'},
  {id:'w4', text:'I go to class ___ Mondays.', ans:'ON'},
  {id:'w5', text:'I go ___ the computer lab.', ans:'TO'},
  {id:'w6', text:'I study ___ the library.', ans:'IN'},
  {id:'w7', text:'I play sports ___ the gym.', ans:'AT'},
  {id:'w8', text:'I play sports ___ Fridays.', ans:'ON'}
];
/* Schedule Swap: A knows Monday and Wednesday. B knows Tuesday and Thursday. */
const SCHEDULE = [
  {day:'Mondays', place:'library', q:'Where do you go on Mondays?', a:'I go to the library on Mondays.'},
  {day:'Tuesdays', place:'computer lab', q:'Where do you go on Tuesdays?', a:'I go to the computer lab on Tuesdays.'},
  {day:'Wednesdays', place:'cafeteria', q:'Where do you go on Wednesdays?', a:'I go to the cafeteria on Wednesdays.'},
  {day:'Thursdays', place:'gym', q:'Where do you go on Thursdays?', a:'I go to the gym on Thursdays.'}
];
const SWAP = {
  steps: [
    'Partner A holds the A card. Partner B holds the B card. Do not show your partner.',
    'Ask your partner about a day you do not know.',
    'Your partner looks at the card and answers.',
    'Write the place. Then check: look at your partner’s card.',
    'Change partners. Do it again with your real schedule.'
  ],
  cards: [
    {label:'Partner A card', known:[0, 2], ask:[1, 3]},
    {label:'Partner B card', known:[1, 3], ask:[0, 2]}
  ]
};
/* Tour: Find Someone Who. One name for each square. Ask the Campus Tour questions. */
const FIND_WHO = [
  {who:'studies in the library', ask:'Where do you study?'},
  {who:'eats lunch at the cafeteria', ask:'Where do you eat lunch?'},
  {who:'plays sports at the gym', ask:'Where do you play sports?'},
  {who:'meets friends at the sports field', ask:'Where do you meet your friends?'},
  {who:'studies in the computer lab', ask:'Where do you study?'},
  {who:'likes the library best', ask:'What is your favorite place on campus?'}
];

/* ===== Reflect and Assess ===== */
const CAN_DO = [
  'I can name six campus places.',
  'I can say where I study and eat.',
  'I can use to, in, at and on.',
  'I can give a reason with because.'
];
const SCALE = [
  {v:1, label:'Not yet'},
  {v:2, label:'Almost'},
  {v:3, label:'Yes!'}
];
const EXIT_CFG = {
  outcome: 'I can talk about my school.'
};
