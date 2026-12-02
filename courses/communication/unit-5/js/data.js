/* ===================== UNIT 5 CONTENT DATA, MY DAILY ROUTINE =====================
   English for Communication, Unit 5. A 2 hour, speaking-first lesson for A1 (some A2).
   Rebuilt 2026-12-02 as one-screen slides (same engine as Units 1 and 2) and revised:
   telling the time with clocks, always / usually / sometimes / never with the position
   rule, Fix the Frame, and a Daily Routine Mingle with four goals.
   Output (unchanged, matches the vlog assignment): Tell Your Day. 4 or 5 activities,
   at least 2 order words, 1 or 2 clock times with "at", one answer to a partner question.
   Lesson (minutes): start 5, Stand Up Sit Down 8, Point and Say 10, Telling the Time 18,
   Always Never 15, Listen 10, Because Bridge and Safety Net 8, Mingle 20, Tell Your Day 18,
   self-check and exit ticket 8 = 120.
   A1 American English, no dashes. Words and sentences have recorded voices
   (js/efc-voice.js); the browser voice is the backup. OPTIONAL items are extra practice. */

const SECTION_META = [
  {key:'cover', label:'Cover'},
  {key:'s1', label:'Warm-Up: Stand Up, Sit Down'},
  {key:'s2', label:'Point & Say: My Day'},
  {key:'s3', label:'Telling the Time'},
  {key:'s4', label:'Always, Usually, Sometimes, Never'},
  {key:'s5', label:'Listen: Mina’s Day'},
  {key:'s5b', label:'Because Bridge and Safety Net'},
  {key:'s6', label:'Daily Routine Mingle'},
  {key:'s7', label:'Speaking Task: Tell Your Day'},
  {key:'s8', label:'Self-Check'},
  {key:'exit', label:'Exit Ticket'},
  {key:'complete', label:'Complete'}
];

const COURSE_META = {
  course: 'English for Communication',
  courseCode: 'communication',
  unit: 'Unit 5: My Daily Routine',
  unitCode: 'unit-5'
};

const LESSON_OBJECTIVES = [
  'Say the time: six o’clock, seven thirty, eight fifteen.',
  'Say what you do with always, usually, sometimes and never.',
  'Ask classmates about their day and write their answers.',
  'Tell a partner about your day.'
];
const LESSON_GOAL = 'At the end, you tell your day to a partner. Pictures only, no paper.';

const ART = 'efc-u5/';
const PIC = {
  wake:      {file:'dr-wake.jpg',      alt:'A young man stretching and waking up in bed'},
  ready:     {file:'dr-ready.jpg',     alt:'A young man getting ready, putting on a shirt'},
  breakfast: {file:'dr-breakfast.jpg', alt:'A young man eating breakfast'},
  class:     {file:'dr-class.jpg',     alt:'A university student with a backpack outside a classroom'},
  lunch:     {file:'dr-lunch.jpg',     alt:'A young man eating lunch'},
  notes:     {file:'dr-notes.jpg',     alt:'A student reviewing notes at a desk'},
  exercise:  {file:'dr-exercise.jpg',  alt:'A young man exercising'},
  bed:       {file:'dr-bed.jpg',       alt:'A young man turning off an alarm clock and going to bed'}
};

/* ===== Section 1: Warm-Up, Stand Up, Sit Down ===== */
const STAND_UP = {
  steps: [
    'Your teacher says a sentence, like "I always eat breakfast."',
    'If it is true for you, stand up. If not, stay seated.',
    'Look at the students who are standing. Say: "Me too!"',
    'If you stay seated and your classmate stands, ask: "What time do you wake up?"',
    'Your teacher says more sentences. Try to say something every time.'
  ],
  sentences: ['I always eat breakfast.', 'I usually wake up before seven.', 'I sometimes exercise.', 'I never drink coffee.', 'I go to bed after eleven.'],
  helpers: ['Me too!', 'Me neither.', 'Really?', 'What time do you wake up?']
};

/* ===== Section 2: Point & Say, my day ===== */
const WORDS = [
  {pic:'wake', word:'wake up'},
  {pic:'ready', word:'get ready'},
  {pic:'breakfast', word:'eat breakfast'},
  {pic:'class', word:'go to class'},
  {pic:'lunch', word:'have lunch'},
  {pic:'notes', word:'review notes'},
  {pic:'exercise', word:'exercise'},
  {pic:'bed', word:'go to bed'}
];
const POINT_SAY = {
  steps: [
    'Work with a partner. Look at the pictures.',
    'Partner A points to a picture. Partner B says the words.',
    'Then Partner B says a sentence: "I wake up at six thirty."',
    'Switch roles. Do all eight pictures.'
  ]
};
const PIC_QUIZ = [
  {pic:'breakfast', options:['have lunch', 'eat breakfast', 'go to class'], correct:1},
  {pic:'exercise', options:['exercise', 'review notes', 'get ready'], correct:0},
  {pic:'notes', options:['wake up', 'go to bed', 'review notes'], correct:2},
  {pic:'lunch', options:['eat breakfast', 'have lunch', 'go to class'], correct:1}
];

/* ===== Section 3: Telling the time ===== */
const CORE_TIMES = [
  {clock:'clock-600.svg', digital:'6:00', ap:'AM', say:'six o’clock', ex:'I wake up at six o’clock.', note:'o’clock'},
  {clock:'clock-730.svg', digital:'7:30', ap:'AM', say:'seven thirty', ex:'I get ready at seven thirty.', note:'thirty'},
  {clock:'clock-815.svg', digital:'8:15', ap:'AM', say:'eight fifteen', ex:'I go to class at eight fifteen.', note:'fifteen'},
  {clock:'clock-1045.svg', digital:'10:45', ap:'PM', say:'ten forty-five', ex:'I go to bed at ten forty-five.', note:'forty-five'}
];
const TIME_RULES = [
  {digits:':00', say:'o’clock', ex:'6:00 six o’clock'},
  {digits:':15', say:'fifteen', ex:'8:15 eight fifteen'},
  {digits:':30', say:'thirty', ex:'7:30 seven thirty'},
  {digits:':45', say:'forty-five', ex:'10:45 ten forty-five'}
];
const AT_RULE = 'Use "at" with a time: I wake up at six o’clock.';
const AMPM_RULE = ['AM is the morning.', 'PM is the afternoon and the night.'];
const CLOCK_SET_A = [
  {clock:'clock-900.svg', say:'nine o’clock', digital:'9:00'},
  {clock:'clock-530.svg', say:'five thirty', digital:'5:30'},
  {clock:'clock-1215.svg', say:'twelve fifteen', digital:'12:15'},
  {clock:'clock-445.svg', say:'four forty-five', digital:'4:45'},
  {clock:'clock-700.svg', say:'seven o’clock', digital:'7:00'},
  {clock:'clock-130.svg', say:'one thirty', digital:'1:30'}
];
const CLOCK_SET_B = [
  {clock:'clock-930.svg', say:'nine thirty', digital:'9:30'},
  {clock:'clock-315.svg', say:'three fifteen', digital:'3:15'},
  {clock:'clock-1100.svg', say:'eleven o’clock', digital:'11:00'},
  {clock:'clock-630.svg', say:'six thirty', digital:'6:30'},
  {clock:'clock-800.svg', say:'eight o’clock', digital:'8:00'},
  {clock:'clock-1030.svg', say:'ten thirty', digital:'10:30'}
];
const TIME_QUIZ = [
  {clock:'clock-900.svg', options:['9:00', '9:30', '3:00'], correct:0},
  {clock:'clock-530.svg', options:['5:15', '5:30', '6:30'], correct:1},
  {clock:'clock-1215.svg', options:['12:15', '12:45', '3:12'], correct:0},
  {clock:'clock-445.svg', options:['4:15', '9:20', '4:45'], correct:2}
];
const TIME_PAIR = [
  'Work with a partner.',
  'Partner A points to a clock. Partner B says the time.',
  'Switch roles. Say all six times.'
];

/* ===== Section 4: Always, usually, sometimes, never ===== */
const FREQ = [
  {word:'always', days:7, ex:'I always eat breakfast.', note:'every day'},
  {word:'usually', days:5, ex:'I usually wake up at six o’clock.', note:'most days'},
  {word:'sometimes', days:2, ex:'I sometimes exercise.', note:'some days'},
  {word:'never', days:0, ex:'I never drink coffee.', note:'no days'}
];
const FREQ_RULE = {parts:['Subject', 'adverb', 'verb'], examples:[['I', 'always', 'eat breakfast.'], ['I', 'usually', 'wake up early.'], ['I', 'sometimes', 'exercise.'], ['I', 'never', 'drink coffee.']]};
const BUILD_ADV = ['always', 'usually', 'sometimes', 'never'];
const BUILD_VERB = ['eat breakfast', 'exercise', 'drink coffee', 'go to bed late'];
const FIX_FRAME = [
  {wrong:'I sleep always late.', options:['I always sleep late.', 'Always I sleep late.', 'I sleep late always.'], correct:0},
  {wrong:'I eat usually breakfast.', options:['Usually I eat breakfast.', 'I usually eat breakfast.', 'I eat breakfast usually.'], correct:1},
  {wrong:'I drink never coffee.', options:['I never drink coffee.', 'Never I drink coffee.', 'I drink coffee never.'], correct:0}
];
const FREQ_SAY = {
  steps: [
    'Look at the picture. Tell your partner one true sentence.',
    'Use always, usually, sometimes or never.',
    'Your partner says "Me too!" or "Really?"',
    'Switch roles.'
  ],
  pics:['breakfast', 'exercise', 'wake', 'lunch']
};

/* ===== Section 5: Listen ===== */
const LISTEN_TIMES = [
  {say:'I wake up at seven thirty.', pitch:1.15, options:['clock-730.svg', 'clock-700.svg', 'clock-630.svg'], correct:0},
  {say:'I go to class at eight fifteen.', pitch:0.8, options:['clock-815.svg', 'clock-800.svg', 'clock-445.svg'], correct:0},
  {say:'I go to bed at ten forty-five.', pitch:1.15, options:['clock-1030.svg', 'clock-1045.svg', 'clock-1100.svg'], correct:1}
];
const MINA = {
  name:'Mina',
  lines:['Hi, I’m Mina.', 'I always wake up at six thirty.', 'I usually eat breakfast at seven.', 'I go to class at eight fifteen.', 'I sometimes exercise after class.', 'I never drink coffee.', 'I go to bed at ten forty-five.'],
  tasks:[
    {q:'What time does Mina wake up?', options:['6:30', '7:30', '6:00'], correct:0},
    {q:'What time does Mina go to class?', options:['8:45', '8:15', '9:15'], correct:1},
    {q:'Mina ___ exercises after class.', options:['always', 'sometimes', 'never'], correct:1},
    {q:'Does Mina drink coffee?', options:['Yes, always.', 'Yes, sometimes.', 'No, never.'], correct:2}
  ]
};
const VOICE = {A:{pitch:1.15}, B:{pitch:0.8}};

/* ===== Section 5b: Because Bridge and Safety Net ===== */
const BECAUSE = [
  'I wake up early because I have class at eight.',
  'I always eat breakfast because I am hungry.',
  'I sometimes exercise because it is fun.',
  'I go to bed late because I study at night.'
];
const BRIDGE = ['I wake up early because ___.', 'I always eat breakfast because ___.', 'I sometimes exercise because ___.', 'I go to bed late because ___.'];
const BRIDGE_WORDS = ['I have class', 'I am hungry', 'I am tired', 'it is fun', 'I study at night', 'it is healthy'];
const SAFETY_NET = [
  {say:'Can you say that again, please?', note:'You did not hear.'},
  {say:'Slowly, please.', note:'It is too fast.'},
  {say:'What does earlier mean?', note:'You do not know a word.'},
  {say:'How do you say this in English?', note:'You need a word.'},
  {say:'I don’t know. Can you help me?', note:'You are stuck.'}
];

/* ===== Section 6: Daily Routine Mingle ===== */
const EARLIER_LATER = {
  me:{clock:'clock-700.svg', say:'I wake up at seven o’clock.'},
  earlier:{clock:'clock-600.svg', say:'Mai wakes up at six o’clock. She wakes up earlier.'},
  later:{clock:'clock-800.svg', say:'Ben wakes up at eight o’clock. He wakes up later.'}
};
const MINGLE_GOALS = [
  {pic:'wake', goal:'Wakes up earlier than you', q:'What time do you wake up?', writes:'name and time'},
  {pic:'bed', goal:'Goes to bed later than you', q:'What time do you go to bed?', writes:'name and time'},
  {pic:'exercise', goal:'Exercises every week', q:'Do you exercise every week?', writes:'name'},
  {pic:'breakfast', goal:'Eats breakfast every day', q:'Do you eat breakfast every day?', writes:'name'}
];
const MINGLE_STEPS = [
  'Write your wake-up time and bed time on your sheet.',
  'Stand up. Find a classmate.',
  'Ask one question. Listen to the answer.',
  'Write the name (and the time) on your sheet.',
  'Say "Thank you!" Find a new classmate.'
];
const MINGLE_REPORT = ['Mai wakes up earlier than me.', 'Ben goes to bed later than me.', 'Ann exercises every week.', 'Tom eats breakfast every day.'];
const MINGLE_HELP = ['I wake up at ___.', 'I go to bed at ___.', 'Yes, I do.', 'No, I don’t.', 'Me too!', 'Really?'];

/* ===== Section 7: Speaking Task, Tell Your Day ===== */
const TELL_DAY = {
  title:'Tell Your Day',
  steps:[
    'Find a partner. Look at your picture cards, not at paper with sentences.',
    'Tell your day. Say 4 or 5 activities. About 1 minute is a good goal.',
    'Use at least 2 order words: First, Then, After that, Finally.',
    'Say 1 or 2 clock times with "at." Example: "I wake up at six thirty."',
    'Your partner asks you one question. Answer it. Then change roles.',
    'Round 2 (optional): find a new partner and say it again with no cards.'
  ],
  model:[
    'First, I wake up at six thirty.',
    'Then, I always eat breakfast.',
    'After that, I go to class at eight fifteen.',
    'I sometimes exercise after class.',
    'Finally, I go to bed at ten forty-five.'
  ],
  order:['First,', 'Then,', 'After that,', 'Finally,'],
  cards:['wake', 'breakfast', 'class', 'exercise', 'bed'],
  questions:['What time do you wake up?', 'What do you do after class?', 'Do you exercise every week?', 'What time do you go to bed?']
};
const PEER_CHECKLIST = [
  'Told my day with 4 or 5 activities.',
  'Used at least 2 order words (First, Then, After that, Finally).',
  'Said 1 or 2 clock times with "at."',
  'Answered one question from my partner.'
];
const VLOG_HOME = {
  title:'A Day in My Life',
  steps:['Make a short video of your day. About 1 minute.', 'Use the same four things: 4 or 5 activities, order words, clock times with "at".', 'Your teacher gives the date and where to send it.'],
  href:'../../../assignments/comm-u5-vlog/index.html'
};
const VLOG_HELP = {
  hook:['Hi, everyone! This is my day.', 'Come with me for a day.'],
  moves:['First, I...', 'Then, I...', 'After that, I...', 'Finally, I...'],
  outro:['That is my day. See you!', 'Thanks for watching!']
};

/* ===== Self-check and exit ticket ===== */
const CAN_DO = [
  'I can say the time.',
  'I can use always, usually, sometimes and never.',
  'I can ask and answer questions about my day.',
  'I can tell my day with order words and clock times.'
];
const SCALE = [
  {v:1, label:'Not yet'},
  {v:2, label:'Almost'},
  {v:3, label:'Yes!'}
];
const EXTRA = {
  note:'Practice more at home: say the clock times and your own routine sentences. Tap the button to open the practice.',
  label:'Practice at home',
  href:'../../../assignments/comm-u5-vlog/index.html'
};
const EXIT_CFG = {
  outcome: 'I can say the time and tell my daily routine.',
  questions: [
    {q:'Which sentence is correct?', options:['I sleep always late.', 'I always sleep late.', 'Always I sleep late.'], correct:1},
    {q:'How do we say 8:15?', options:['eight fifteen', 'eighty fifteen', 'eight five'], correct:0}
  ]
};
