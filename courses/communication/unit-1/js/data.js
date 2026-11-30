/* ===================== UNIT 1 CONTENT DATA, HELLO! GREETINGS & SELF-INTRODUCTIONS =====================
   English for Communication. A 2 hour, speaking-first lesson for A1 students:
   LISTEN -> LEARN -> PRACTICE -> COMMUNICATE -> DEMONSTRATE.
   Parts (minutes): 1 Warm-up (12), 2 Point & Say (15), 3 Listening (20), 4 Build
   Your Introduction (20), 5 Introduction Card Challenge (15), 6 Meet Your
   Classmates (25), 7 Self-check and Exit Ticket (10). 3 minutes spare.
   Unit output (course plan): introduce yourself to a group of 4 or 5. Try with no paper (key words are OK).
   The four success criteria (CRITERIA) are the SAME in the partner checklist, the
   self-check and the teacher's rating (Met / Almost / Not yet, formative).
   A1 American English, no dashes. Pictures: assets/images/efc-u1/ (drawn for this
   unit; the faces come from the Unit 1 mystery game). "Meet My Friend" uses a real
   recording (assets/audio/efc-u1/); other listening uses the browser's voice.
   OPTIONAL items are extra practice and never needed to reach the output. */

const SECTION_META = [
  {key:'cover', label:'Cover'},
  {key:'s1', label:'Warm-Up'},
  {key:'s2', label:'Point & Say'},
  {key:'s3', label:'Listening: Meet My Friend'},
  {key:'s4', label:'Build Your Introduction'},
  {key:'s5', label:'Introduction Card Challenge'},
  {key:'s6', label:'Speaking Task: Meet Your Classmates'},
  {key:'s7', label:'Self-Check'},
  {key:'exit', label:'Exit Ticket'},
  {key:'complete', label:'Complete'}
];

const COURSE_META = {
  course: 'English for Communication',
  courseCode: 'communication',
  unit: 'Unit 1, Hello! Greetings & Introductions',
  unitCode: 'unit-1'
};

const IMG = '../../../assets/images/';
const ART = 'efc-u1/';

const LESSON_OBJECTIVES = [
  'Say hello with a greeting.',
  'Say your name.',
  'Say where you are from.',
  'Say what you study.',
  'Say one hobby or fun fact.',
  'End with "Nice to meet you!"'
];
const LESSON_GOAL = 'At the end, you can introduce yourself in 5 or more sentences.';

const CRITERIA = [
  'I said my name, where I am from, what I study, and one hobby.',
  'I started with "Hello" and ended with "Nice to meet you!"',
  'My classmate understood me.',
  'I joined in and tried my best. It is OK to use key words or ask for help.'
];

/* ===== Part 1: Warm-Up (12 minutes). The teacher chooses ONE of two games for each class.
   Both use slides 3 to 9, so the later slide numbers never change. ===== */

/* Warm-up 1 (Option A): Find Your Conversation Match, with printed A and B cards.
   The card words are in the printed file, not here, so the slides do not give away the matches. */
const MATCH = {
  name: 'Find Your Conversation Match',
  tagline: 'Stand up. Talk. Find your partner.',
  example: [{card:'A', say:'Hello!'}, {card:'B', say:'Hi!'}],
  cardSteps: ['Your teacher gives you one card.', 'Read your card. Practice your words.', 'Do not show your card.'],
  findSteps: ['Stand up and walk. Ask: "A or B?"', 'Find a classmate with the other letter.', 'A says the words. B answers.', 'Do the words go together? Say: "Yes! We match!"', 'No match? Say: "Sorry!" Find a new classmate.', 'Stand next to your match.'],
  trio: 'Card with a star? Find 2 classmates with a star. You are a team of 3.',
  findSeconds: 180,
  practiceSteps: ['Stay with your match.', 'A says the words. B answers.', 'Say it 2 times. Then change cards and say it again.', 'Try one time with no card.', 'Team of 3: say line 1, line 2, then line 3.'],
  practiceSeconds: 90,
  showSteps: ['Some pairs come to the front.', 'Say your words with a clear voice.', 'Class: listen. Then say the words together.'],
  endSteps: ['Put your two cards together.', 'Give the cards to your teacher.']
};

/* Optional Warm-up 2 (Option B): English Feud, a team alphabet game. */
const FEUD = {
  name: 'English Feud',
  tagline: 'The Ultimate Alphabet Challenge!',
  teams: 5,
  letters: ['A','B','C','F','G','H','I','M','N','P','S','T'],
  turnSeconds: 5,
  topics: ['Greetings', 'Introductions', 'Names and personal information', 'People and family', 'Hobbies and interests', 'University life and study'],
  teamSteps: ['Make 5 teams. About 9 students are in a team.', 'Stand with your team in your team area.'],
  letterSteps: ['One student from each team comes to the box.', 'Take one letter card. Do not look in the box.', 'Show your letter to your team.'],
  thinkSteps: ['Think of words that start with your letter.', 'Work with your team. Help each other.', 'No phones. No dictionary. No translation app.'],
  battleSteps: ['One team plays at a time.', 'Say one word. You have 5 seconds.', 'Everyone says one word first. Then you can speak again.', 'Do not say the same word two times.', 'Each correct word is 1 point.'],
  example: {letter: 'H', words: ['Hello', 'Hi', 'Hometown', 'Hobby', 'Happy']}
};
const MINGLE = {
  steps: [
    'Put away your phone and notebook. Stand up.',
    'Walk to a classmate you do not know well.',
    'Say: "Hello! I’m ___." Then wave or shake hands.',
    'Say: "Nice to meet you." Your classmate says it, too.',
    'Find a new classmate. Do this 3 times.'
  ],
  helpers: ['Hello!', 'Hi!', 'I’m ___.', 'Nice to meet you.', 'Nice to meet you, too.']
};

/* ===== Part 2: Point & Say (six picture groups) ===== */
/* frame: the sentence the same picture says on the Build slides, when it differs from say. */
function pic(word, say, file, frame){ return {word, say, img:file, frame:frame || say}; }
const VOCAB = [
  {key:'greetings', title:'Greetings', items:[
    pic('Hello!', 'Hello!', ART+'hello.svg'),
    pic('Good morning!', 'Good morning!', 'efc-u1-morning.jpg'),
    pic('Good afternoon!', 'Good afternoon!', 'efc-u1-afternoon.jpg'),
    pic('Good evening!', 'Good evening!', 'efc-u1-evening.jpg')
  ]},
  /* Each picture says it a different way. The first one on each slide is the pattern students practice later. */
  {key:'names', title:'Names', items:[
    ['Mina','My name is Mina.'],['Ben','Hi! I’m Ben.'],['Fon','My nickname is Fon.'],
    ['Tom','My name is Thomas, but you can call me Tom.'],['Dao','Everyone calls me Dao.'],['Nick','Let me introduce myself. I’m Nick.']
  ].map(([n,say])=>pic(n, say, ART+`face-${n.toLowerCase()}.webp`))},
  {key:'hometowns', title:'Hometowns', items:[
    ['Phuket','phuket','I am from Phuket.'],['Krabi','krabi','I come from Krabi.'],['Trang','trang','My hometown is Trang.'],
    ['Bangkok','bangkok','I live in Bangkok.'],['Chiang Mai','chiang-mai','I was born in Chiang Mai.'],['Songkhla','songkhla','My home is in Songkhla.']
  ].map(([w,f,say])=>pic(w, say, ART+f+'.svg', `I am from ${w}.`))},
  {key:'majors', title:'University majors', items:[
    ['tourism','tourism','I study tourism.'],['business','business','I’m a business student.'],['English','english','My major is English.'],
    ['IT','it','I’m studying IT.'],['nursing','nursing','I’m in the nursing program.'],['design','design','I major in design.']
  ].map(([w,f,say])=>pic(w, say, ART+f+'.svg', `I study ${w}.`))},
  {key:'hobbies', title:'Hobbies', items:[
    ['playing soccer','football','In my free time, I like playing soccer.'],['listening to music','music','I love music.'],['cooking','cooking','My hobby is cooking.'],
    ['reading','reading','I enjoy reading.'],['swimming','swimming','I go swimming on weekends.'],['watching movies','movies','I like watching movies.']
  ].map(([w,f,say])=>pic(w, say, ART+f+'.svg', `In my free time, I like ${w}.`))},
  {key:'closing', title:'Polite endings', items:[
    pic('Nice to meet you!', 'Nice to meet you!', ART+'meet.svg'),
    pic('See you!', 'See you!', ART+'see-you.svg'),
    pic('Goodbye!', 'Goodbye!', ART+'goodbye.svg'),
    pic('Have a nice day!', 'Have a nice day!', ART+'nice-day.svg')
  ]}
];
const POINT_AND_SAY = {
  steps: [
    'Work with a partner.',
    'Student A points to a picture.',
    'Student B says the words.',
    'Change after 3 pictures.'
  ]
};
const GREETINGS_BY_TIME = [
  {say:'Good morning.', when:'Before 12:00 p.m.', img:'efc-u1-morning.jpg', alt:'A student walking to campus in the morning sunrise with a coffee'},
  {say:'Good afternoon.', when:'12:00 p.m. to 5:00 p.m.', img:'efc-u1-afternoon.jpg', alt:'A student relaxing on campus in the bright afternoon sun'},
  {say:'Good evening.', when:'After 5:00 p.m.', img:'efc-u1-evening.jpg', alt:'A student walking on campus in the evening at dusk'}
];
const TIME_QUIZ = [
  {time:'8:00 a.m.', options:['Good morning.','Good afternoon.','Good evening.'], correct:0},
  {time:'2:00 p.m.', options:['Good morning.','Good afternoon.','Good evening.'], correct:1},
  {time:'7:00 p.m.', options:['Good morning.','Good afternoon.','Good evening.'], correct:2}
];
const GREETING_TIP = '"Good night" is not a greeting. We say "Good night" when we say goodbye at night.';
const HOW_ARE_YOU = {
  ask: 'How are you?',
  answers: ['I’m fine, thank you.', 'I’m good.', 'Not bad.', 'I’m tired.'],
  back: 'And you?'
};

/* ===== Part 3: Listening ===== */
const MEET_FRIEND = {
  intro: 'Kate and Sam are university students. They meet for the first time. Listen two times.',
  audio: '../../../assets/audio/efc-u1/meet-my-friend.mp3',
  lines: [
    {who:'Kate', say:'Hello! My name is Kate. What’s your name?'},
    {who:'Sam', say:'Hi, Kate. My name is Sam. I’m from Trang. I study English. I like music. Nice to meet you!'},
    {who:'Kate', say:'Nice to meet you too, Sam.'}
  ],
  questions: [
    {q:'What is the man’s name?', options:['Tom','Sam','Ben'], correct:1},
    {q:'Where is Sam from?', options:['Trang','Phuket','Krabi'], correct:0},
    {q:'What does Sam study?', options:['tourism','business','English'], correct:2},
    {q:'What does Sam like?', options:['soccer','music','cooking'], correct:1},
    {q:'What does Kate say at the end?', options:['Good night.','See you tomorrow.','Nice to meet you too.'], correct:2}
  ],
  moreAudio: '../../../assets/audio/efc-u1/kate-questions.mp3',
  moreLines: [
    {who:'Kate', say:'Where are you from, Sam?'}, {who:'Sam', say:'I’m from Trang.'},
    {who:'Kate', say:'What do you study?'}, {who:'Sam', say:'I study English.'},
    {who:'Kate', say:'What do you like?'}, {who:'Sam', say:'I like music.'}
  ]
};
/* Who's Talking? Each person has a recorded voice (ElevenLabs); the browser voice reads
   the words only if a recording cannot play. Options differ by one detail. */
const WHO_TALKING = [
  {say:'Hello, my name is Ben. I’m from Phuket. I study tourism.', audio:'../../../assets/audio/efc-u1/whos-talking-ben.mp3',
    options:[{name:'Ben', from:'Phuket', study:'tourism'},{name:'Ben', from:'Phuket', study:'business'},{name:'Ben', from:'Krabi', study:'tourism'}], correct:0, key:['Ben','Phuket','tourism']},
  {say:'Good morning. I’m Anna. I’m from Germany. I study English.', audio:'../../../assets/audio/efc-u1/whos-talking-anna.mp3',
    options:[{name:'Anna', from:'Germany', study:'art'},{name:'Anna', from:'Germany', study:'English'},{name:'Anna', from:'Japan', study:'English'}], correct:1, key:['Anna','Germany','English']},
  {say:'Hi! I’m Tom. I have two dogs. I can play the guitar.', audio:'../../../assets/audio/efc-u1/whos-talking-tom.mp3',
    options:[{name:'Tom', from:'', study:'', fact:'two cats, guitar'},{name:'Tom', from:'', study:'', fact:'two dogs, piano'},{name:'Tom', from:'', study:'', fact:'two dogs, guitar'}], correct:2, key:['two dogs','guitar']},
  {say:'Good evening. My name is Fon. I’m from Hat Yai. I speak three languages.', audio:'../../../assets/audio/efc-u1/whos-talking-fon.mp3',
    options:[{name:'Fon', from:'Hat Yai', study:'', fact:'2 languages'},{name:'Fon', from:'Hat Yai', study:'', fact:'3 languages'},{name:'Fon', from:'Hua Hin', study:'', fact:'3 languages'}], correct:1, key:['Hat Yai','three languages']}
];

/* ===== Part 4: Build Your Introduction ===== */
const FRAMES = [
  {key:'greet', frame:'Hello! Good ___!', say:'Hello! Good morning!', choices:['morning','afternoon','evening']},
  {key:'name', frame:'My name is ___.', say:'My name is Mai.'},
  {key:'from', frame:'I am from ___.', say:'I am from Krabi.', pics:'hometowns'},
  {key:'study', frame:'I study ___.', say:'I study business.', pics:'majors'},
  {key:'like', frame:'In my free time, I like ___.', say:'In my free time, I like listening to music.', pics:'hobbies'},
  {key:'close', frame:'Nice to meet you!', say:'Nice to meet you!'}
];
const BECAUSE = {frame:'I like ___ because it is ___.', say:'I like music because it is fun.', words:['fun','relaxing','exciting','interesting']};
const MODEL_INTRO = ['Hello! Good morning!', 'My name is Mai.', 'I am from Krabi.', 'I study business.', 'In my free time, I like listening to music.', 'Nice to meet you!'];
const KEYWORDS = ['Hello', 'name', 'from', 'study', 'free time', 'Nice to meet you'];
/* Build it: tap the words in order, then say the sentence out loud. */
const BUILD_IT = [
  {words:['My','name','is','Mai.'], answer:'My name is Mai.'},
  {words:['I','am','from','Phuket.'], answer:'I am from Phuket.'},
  {words:['I','study','English.'], answer:'I study English.'},
  {words:['In','my','free','time,','I','like','listening','to','music.'], answer:'In my free time, I like listening to music.'},
  {words:['Nice','to','meet','you!'], answer:'Nice to meet you!'}
];
const SOUND_TIPS = {
  contractions: [{full:'I am', short:'I’m'},{full:'It is', short:'It’s'},{full:'What is', short:'What’s'}],
  contractionNote: 'In speaking, we often say the short form. "I’m" is one quick sound.',
  stress: {text:'My NAME is Mai.', note:'Say the important word a little louder and longer.'},
  intonation: [
    {text:'How are you?', arrow:'down', note:'The voice goes down at the end.'},
    {text:'And you?', arrow:'up', note:'The voice goes up at the end.'}
  ]
};
const ECHO_RACE = {
  steps: [
    'Make 2 teams. Each team sits in a line.',
    'Your teacher says a sentence. Team 1 says it back together.',
    'The teacher gives points: 1 point for correct words, 1 point for clear speaking.',
    'Next, Team 2 says the next sentence. Keep going.',
    'Last round: one student from each team says the sentence. Friends can help.'
  ]
};
const FUN_FACT_FRAME = 'A fun fact about me: I ___.';
const WORD_BANK = [
  {group:'I have ...', items:['a cat','a dog','two sisters','a brother','a big family']},
  {group:'I can ...', items:['swim','cook','sing','dance','draw','play the guitar','speak 2 languages']},
  {group:'I like ...', items:['coffee','music','soccer','cats','spicy food']},
  {group:'I live ...', items:['in Phuket','near the beach','with my family']}
];
const TRUE_FALSE_GAME = {
  steps: [
    'Think of 3 facts about you. Two are true. One is false.',
    'Say your 3 facts to your group.',
    'Your group says: "I think number 2 is false."',
    'You say: "Yes, you’re right!" or "No, it’s true!"',
    'Take turns. One point for each correct guess.'
  ],
  guessFrames: ['I think number 1 is false.', 'I think number 2 is false.', 'I think number 3 is false.']
};

/* ===== Part 5: Introduction Card Challenge (printed color cards) ===== */
const CARD_GAME = {
  steps: [
    'Take one card. Look at the face.',
    'Stand up. Say your sentence.',
    'Find 5 classmates with the same face.',
    'Stand in a line in the right order.',
    'Say the introduction. Each student says one sentence.',
    'Give your card to your teacher. Take a new card. Play again.'
  ],
  checker: 'No card? You are a checker. Listen to a group. Say "Correct!" or "Try again." Next game, take a card.',
  helpers: ['Who has Mina?', 'I have Mina!', 'You are number 2.', 'I am after you.'],
  /* On-screen practice before the real cards. */
  practice: {face:ART+'face-mina.webp', lines:['Hello! Good morning!','My name is Mina.','I am from Krabi.','I study tourism.','In my free time, I like playing soccer.','Nice to meet you!']}
};

/* ===== Part 6: Meet Your Classmates ===== */
const CONVERSATION = [
  {who:'A', say:'Hello! What’s your name?', key:'name?'},
  {who:'B', say:'Hi! My name is ___. What’s your name?', key:'name ___ ?'},
  {who:'A', say:'I’m ___. Where are you from?', key:'___ , from?'},
  {who:'B', say:'I’m from ___. How about you?', key:'from ___ , you?'},
  {who:'A', say:'I’m from ___. What do you study?', key:'from ___ , study?'},
  {who:'B', say:'I study ___.', key:'study ___'},
  {who:'A', say:'What’s your hobby?', key:'hobby?'},
  {who:'B', say:'I like ___.', key:'like ___'},
  {who:'A', say:'Nice! I like ___.', key:'Nice! like ___'},
  {who:'A + B', say:'Nice to meet you!', key:'Nice to meet ___'}
];
const MEET = {
  steps: [
    'Stand up. Find a classmate you do not know well.',
    'Have the conversation. Then change A and B.',
    'Write 4 short words about your classmate.',
    'Meet 4 classmates.',
    'First look at the words. Later, hide them and try alone.'
  ],
  more: [
    'Ask: "How are you?" Answer: "I’m fine, thank you. And you?"',
    'Say why: "I like ___ because it is ___."',
    'Say goodbye: "See you!"'
  ]
};
const PARTNER_FIELDS = [
  {key:'name', label:'Name'},
  {key:'from', label:'From'},
  {key:'study', label:'Studies'},
  {key:'hobby', label:'Hobby'}
];
const INTRODUCE_SELF = {
  title:'Introduce yourself to your group',
  steps:[
    'Make a group of 4 or 5. Stand or sit together.',
    'Round 1: you can look at your 4 key words.',
    'Round 2: join a new group. Try without key words. You can look if you need help.',
    'Listen. Remember one thing about one classmate.'
  ]
};
const SELF_KEYWORDS = [
  {key:'k1', label:'My name', ph:'Mai'},
  {key:'k2', label:'I am from', ph:'Krabi'},
  {key:'k3', label:'I study', ph:'business'},
  {key:'k4', label:'I like', ph:'music'}
];
const FIND_SOMEONE = {
  intro: 'Your teacher gives you a worksheet. Walk around. Ask questions. Write a name.',
  questions: [
    {q:'Do you have a pet?', yes:'Yes, I do.', no:'No, I don’t.'},
    {q:'Can you swim?', yes:'Yes, I can.', no:'No, I can’t.'},
    {q:'Do you speak 2 languages?', yes:'Yes, I do.', no:'No, I don’t.'},
    {q:'Do you like coffee?', yes:'Yes, I do.', no:'No, I don’t.'}
  ],
  rule: 'One name for each box. Ask: "Do you have a pet?" Do not just point at the paper. Say the question!'
};

/* ===== Part 7: Self-check and Exit Ticket ===== */
const SCALE = [
  {v:1, label:'Not yet'},
  {v:2, label:'Almost'},
  {v:3, label:'Yes!'}
];
const EXTRA = {
  label:'Extra practice: English Expedition, Station 1 "Meet the World"',
  note:'Hello, names, "I am / you are", and likes. About 12 minutes, on your phone.',
  href:'https://wonder-library.vercel.app/#/english'
};
/* "find" only helps the student check; the teacher reads the writing on the progress sheet. */
const EXIT_WRITE = {
  steps: 'Write your introduction. Write 5 sentences or more. Do not copy a friend.',
  parts: [
    {label:'My name', find:/\b(my name is|i am(?! from)|i[’']m(?! from))\b/i},
    {label:'Where I am from', find:/\bfrom\b/i},
    {label:'What I study', find:/\b(study|major)\b/i},
    {label:'A hobby or fun fact', find:/\b(like|love|can|have|fun fact|free time)\b/i},
    {label:'A polite ending', find:/(nice to meet you|see you|good ?bye|bye\b|have a nice day)/i}
  ],
  outcome: 'I can introduce myself in English.',
  checkNote: 'Word check: the computer only looks for key words. Your teacher reads your English.',
  minWords: 12
};
