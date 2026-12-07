/* ===================== UNIT 2 CONTENT DATA, SMALL TALK =====================
   English for Communication, Unit 2. A 2 hour, speaking-first lesson for A1.
   The central pattern:  ASK -> ANSWER -> ADD -> ASK BACK  (react in between).
   Lesson (minutes): start 5, Stand Up Sit Down 8, Pattern 14, Listen 12,
   Say It and the Because Bridge 12, Open Close and Rescue 8, Spin & Talk with
   new partners 22, Meet Someone New (assessment) 27, self-check 5, exit
   ticket 5, spare 2.
   Output (course plan): meet someone new and chat for 2 to 3 minutes: greet,
   say your name, chat, say goodbye. No paper. Heard live or recorded on video.
   The four success criteria are the SAME in the cover objectives, the peer
   checklist, the self-check and the teacher's checklist.
   A1 American English, no dashes. Words and sentences have recorded voices
   (js/efc-voice.js); the browser voice is the backup. OPTIONAL items are extra practice and never needed.
   Classroom slides: present.js. Teacher notes and answer keys for marking are
   private files, not part of the website. */

const SECTION_META = [
  {key:'cover', label:'Cover'},
  {key:'s1', label:'Warm-Up: Stand Up, Sit Down'},
  {key:'s2', label:'The Small Talk Pattern'},
  {key:'s3', label:'Listen to the Chat'},
  {key:'s4', label:'Say It! and the Because Bridge'},
  {key:'s5b', label:'Open, Close and Rescue'},
  {key:'s5', label:'Spin & Talk'},
  {key:'s6', label:'Speaking Task: Meet Someone New'},
  {key:'s7', label:'Self-Check'},
  {key:'exit', label:'Exit Ticket'},
  {key:'complete', label:'Complete'}
];

const COURSE_META = {
  course: 'English for Communication',
  courseCode: 'communication',
  unit: 'Unit 2, Small Talk',
  unitCode: 'unit-2'
};

const LESSON_OBJECTIVES = [
  'Start and end a chat with a new classmate.',
  'Ask at least 2 questions.',
  'Answer with a full sentence and add one more idea.',
  'Ask back: "What about you?"'
];
const LESSON_GOAL = 'At the end, you chat for 2 to 3 minutes. No paper.';

/* ===== Section 1: Warm-Up, Stand Up, Sit Down ===== */
const STAND_UP = {
  steps: [
    'Your teacher says a sentence, like "I like coffee."',
    'If it is true for you, stand up. If not, stay seated.',
    'Look at the students who are standing. Say: "Me too!"',
    'If you stay seated and your classmate stands, ask: "Do you like coffee?"',
    'Your teacher says more sentences. Try to say something every time.'
  ],
  sentences: ['I like coffee.', 'I have a pet.', 'I can swim.', 'I don’t like rainy days.', 'I go to bed late.'],
  helpers: ['Me too!', 'Me neither.', 'Really?', 'Do you like coffee?']
};

/* ===== Section 2: The Small Talk Pattern ===== */
const PATTERN = [
  {key:'ASK', name:'Ask', ex:'Do you like music?', note:'Start with a question.'},
  {key:'ANSWER', name:'Answer', ex:'Yes, I do.', note:'Do not say only "Yes." Say "Yes, I do."'},
  {key:'ADD', name:'Add', ex:'I listen to music every day.', note:'Give one more idea. This keeps the chat alive.'},
  {key:'ASKBACK', name:'Ask back', ex:'What about you?', note:'Give the question back.'}
];
const ADD_MENU = {
  title:'Ideas for the Add',
  items:['every day', 'on weekends', 'at home', 'with my friends', 'in Phuket'],
  example:'Do you like music? Yes, I do. I listen to music every day.'
};
const MODEL_CHAT = [
  {who:'A', text:'What do you do on weekends?', role:'ASK'},
  {who:'B', text:'I play soccer with my friends.', role:'ANSWER'},
  {who:'B', text:'We play at the beach.', role:'ADD'},
  {who:'A', text:'That’s cool!', role:'REACT'},
  {who:'B', text:'What about you?', role:'ASKBACK'},
  {who:'A', text:'I watch movies at home.', role:'ANSWER'},
  {who:'A', text:'I like comedies.', role:'ADD'}
];
const ROLE_LABEL = {ASK:'Ask', ANSWER:'Answer', ADD:'Add', ASKBACK:'Ask back', REACT:'React'};
/* C is Nok in the model video: a woman's voice (see js/efc-voice.js). On screen Nok stays speaker B. */
const VOICE = {A:{pitch:1.15}, B:{pitch:0.8}, C:{pitch:1.05, as:'C'}};

const QUESTION_BANK = [
  {head:'Yes or no?', items:[
    {q:'Do you like music?', short:'Yes, I do. / No, I don’t.'},
    {q:'Do you have a pet?', short:'Yes, I do. / No, I don’t.'},
    {q:'Can you cook?', short:'Yes, I can. / No, I can’t.'}
  ]},
  {head:'What, where, why?', items:[
    {q:'What do you do on weekends?', short:'I ...'},
    {q:'Where do you live?', short:'I live in ...'},
    {q:'Why do you like it?', short:'Because ...'}
  ]}
];
const REACTIONS = [
  {say:'Really?', note:'You are surprised or interested.'},
  {say:'That’s cool!', note:'You like what you hear.'},
  {say:'Oh, I see.', note:'You understand.'},
  {say:'Me too.', note:'Same as you. Use after a "yes" sentence.'},
  {say:'Me neither.', note:'Same as you. Use after a "no" sentence.'}
];
const ME_TOO_QUIZ = [
  {line:'I like coffee.', options:['Me too.','Me neither.'], correct:0},
  {line:'I don’t like spicy food.', options:['Me too.','Me neither.'], correct:1},
  {line:'I can swim.', options:['Me too.','Me neither.'], correct:0},
  {line:'I can’t cook.', options:['Me too.','Me neither.'], correct:1}
];
const ME_TOO_TIP = '"Me too" is for sentences with yes. "Me neither" is for sentences with no (don’t, can’t).';
const PICK_QUESTION = [
  {goal:'You want to know if your partner likes music.', options:['Do you like music?','What music?','Why music?'], correct:0},
  {goal:'You want to know where your partner lives.', options:['Where do you live?','Do you live?','What live?'], correct:0},
  {goal:'You want to know the reason.', options:['Why do you like it?','Do you like why?','What like it?'], correct:0}
];

/* Safe topics for a first chat. "ok": good to start. false: be careful. */
const SAFE_TOPICS = [
  {t:'Weather', ok:true}, {t:'Money problems', ok:false}, {t:'Food', ok:true}, {t:'Politics', ok:false}, {t:'Hobbies', ok:true},
  {t:'Salary', ok:false}, {t:'Music', ok:true}, {t:'Boyfriend or girlfriend', ok:false}, {t:'University life', ok:true}, {t:'Personal problems', ok:false}
];
const SAFE_NOTE = 'Age and family can be OK. It depends on the person and the place.';

/* Two chats: students decide which one is friendly. */
const CHAT_A = [
  {who:'A', text:'Hi. How are you?'}, {who:'B', text:'Fine.'}, {who:'A', text:'What do you do on weekends?'},
  {who:'B', text:'Nothing.'}, {who:'A', text:'Oh. Okay.'}, {who:'B', text:'...'}
];
const CHAT_B = [
  {who:'A', text:'Hi! How’s your day going?', move:'Greeting'},
  {who:'B', text:'Pretty good, thanks. How about you?', move:'Ask back'},
  {who:'A', text:'I’m good! What do you like doing on weekends?', move:'Question'},
  {who:'B', text:'I like watching movies.', move:'Answer'},
  {who:'A', text:'Really? What kind of movies?', move:'Ask more'},
  {who:'B', text:'Comedy movies. They’re funny!', move:'Add'},
  {who:'A', text:'Oh, nice! It was great talking to you.', move:'Goodbye'},
  {who:'B', text:'You too!', move:'Goodbye'}
];
const BETTER = ['They say more than one word.', 'They ask more questions.', 'They say "Really?" and "Oh, nice!"', 'They say goodbye.'];

/* ===== Section 3: Listen to the Chat =====
   Part A: pattern detective. Students hear a chat, then find the lines.
   Part B: pick the best reaction to a short sentence. */
const CHATS = [
  {
    title:'Chat 1: Food',
    lines:[
      {who:'A', text:'Do you like spicy food?'},
      {who:'B', text:'Yes, I do.'},
      {who:'B', text:'I eat spicy food every day.'},
      {who:'A', text:'Really? Wow!'},
      {who:'B', text:'How about you?'}
    ],
    tasks:[
      {q:'Which line is the ADD?', correct:2},
      {q:'Which line is the ASK BACK?', correct:4},
      {q:'Which line is the REACTION?', correct:3}
    ]
  },
  {
    title:'Chat 2: Weather',
    optional:true,
    lines:[
      {who:'A', text:'I don’t like rainy days.'},
      {who:'B', text:'Me neither!'},
      {who:'B', text:'I like sunny days.'},
      {who:'A', text:'Me too. Where do you go on sunny days?'},
      {who:'B', text:'I go to the beach.'}
    ],
    tasks:[
      {q:'Which line is a QUESTION?', correct:3},
      {q:'Which line means "I am the same as you" (about rain)?', correct:1},
      {q:'Which line is the ANSWER to the question?', correct:4}
    ]
  }
];
const REACTION_LISTEN = [
  {say:'I have three sisters.', pitch:1.15, options:['Really? Wow!','Me neither.','Oh, no.'], correct:0},
  {say:'I don’t like spicy food.', pitch:0.8, options:['Me too.','Me neither.','That’s cool!'], correct:1},
  {say:'I go to the beach on Sundays.', pitch:1.15, options:['Me neither.','That’s nice!','Why not?'], correct:1}
];

/* ===== Section 4: Say It! ===== */
const SOUND_TIPS = {
  linking: [
    {full:'Do you', fast:'"D’you"', ex:'Do you like music?'},
    {full:'What do you', fast:'"Whaddaya"', ex:'What do you do on weekends?'}
  ],
  linkingNote:'In fast speech, words join together. Just listen. You do not need to say it this way.',
  intonation: [
    {text:'Do you like music?', arrow:'up', note:'Yes or no questions: the voice goes up at the end.'},
    {text:'What do you do on weekends?', arrow:'down', note:'What, where, why questions: the voice goes down at the end.'},
    {text:'Really?', arrow:'up', note:'Show interest. The voice goes up.'}
  ],
  stress:{text:'I LIKE music. I like MUSIC.', note:'Change the important word, and the meaning changes a little.'}
};
const LADDER_CHAT = [
  'Do you like music?',
  'Yes, I do.',
  'I listen to music every day.',
  'What about you?'
];
const ECHO_RACE = {
  steps: [
    'Make 2 teams. Your teacher asks a question, and Team 1 answers together.',
    'Team 1 must ANSWER and ADD one more idea.',
    'Then Team 1 asks back: "What about you?" Team 2 answers and adds.',
    'Give 1 point for a full answer, 1 point for adding an idea, and 1 point for asking back.',
    'Last round: one student from each team does the whole pattern alone.'
  ]
};

/* ===== The Because Bridge: one way to ADD. Helpful, not required. ===== */
const BECAUSE = [
  'I like music because it’s relaxing.', 'I like soccer because it’s exciting.',
  'I like rainy days because I can sleep.', 'I like traveling because I can see new places.'
];
const BRIDGE = ['I like coffee because ___.', 'I like weekends because ___.', 'I enjoy music because ___.', 'I like traveling because ___.'];
const BRIDGE_WORDS = ['it’s fun', 'it’s delicious', 'it’s relaxing', 'it’s interesting', 'I can sleep', 'I can see my friends'];

/* ===== Section 5: Games ===== */
const SPIN_TOPICS = [
  {topic:'Weekend', q:'What do you do on weekends?'},
  {topic:'Food', q:'What is your favorite food?'},
  {topic:'Music', q:'Do you like music?'},
  {topic:'Sports', q:'Do you play any sports?'},
  {topic:'Weather', q:'Do you like hot weather?'},
  {topic:'Free time', q:'What do you do in your free time?'},
  {topic:'Phones', q:'Do you like your phone?'},
  {topic:'Coffee or tea', q:'Do you like coffee or tea?'}
];
const SPIN_CHECKS = ['Ask', 'Answer', 'Add', 'Ask back', 'React'];
const SPIN_RULES = [
  'Sit with a partner. Spin to get a topic and a first question.',
  'Ask, answer, add, ask back. React!',
  'When time is up, one row moves. Meet a new partner.',
  'There are 4 rounds. Each round is a little longer.'
];
const ROUNDS = [
  {sec:60, time:'1 minute', note:'New partner. You can use the help words.', help:true},
  {sec:60, time:'1 minute', note:'New partner. Start with "Hi!", your name, and your faculty.', help:true},
  {sec:90, time:'1 and a half minutes', note:'New partner. Add one idea every time.', help:true},
  {sec:120, time:'2 minutes', note:'New partner. No help. Start, chat, say goodbye.', help:false}
];
const HELP = [
  {head:'Start', items:['Hi! I’m ___ from ___.', 'Good morning. My name is ___.']},
  {head:'Ask', items:['Do you like ___?', 'What do you do on weekends?']},
  {head:'React', items:['Really?', 'That’s cool!', 'Me too.']},
  {head:'Keep going', items:['What about you?', 'Why?', 'What kind?']},
  {head:'Need help?', items:['Sorry? Can you say that again?']},
  {head:'Finish', items:['Nice to meet you.', 'Nice talking to you. See you!']}
];
const SNAKES = {
  title:'Game: Small Talk Snakes & Ladders',
  intro:'Play in groups of 3 or 4. Your teacher gives you a printed board.',
  steps:[
    'Put one marker on Start. Roll a die. Move that many squares.',
    'Read the question on your square. Answer it with a full sentence.',
    'Add one more idea. Then ask back: "What about you?" The next player answers.',
    'A ladder takes you up. A snake takes you down. Say the number you go to!',
    'The first player to reach Finish wins. The group decides if the answers were good.'
  ]
};
const CHAT_CHAIN = {
  title:'Game: Chat Chain',
  steps:[
    'Stand in a big circle. The teacher starts with a question to one student.',
    'That student answers, adds one idea, then asks a NEW question to the next student.',
    'You cannot repeat a question. Listen to the others!',
    'If you forget the pattern, the class says: "Ask, Answer, Add, Ask back!"'
  ]
};

/* ===== Section 5b: Open, Close and Rescue =====
   The first meeting needs a beginning and an end, and a way to get help when
   you do not understand. It reuses the Unit 1 introduction. */
const OPEN_CLOSE = {
  open: [
    {say:'Hi! I’m Mai from the Faculty of Management Science.', note:'Say hello, your name, and your faculty.'},
    {say:'Good morning, my name is Nok. I’m a student here in Rajabhat.', note:'Your partner says their name and that they are a student here.'}
  ],
  close: [
    {say:'Nice to meet you.', note:'A polite ending after you introduce yourself.'},
    {say:'It was nice talking to you.', note:'Say this when the chat is finished.'},
    {say:'Nice talking to you. See you!', note:'A short way to say goodbye.'},
    {say:'See you next class!', note:'Use this with a classmate.'}
  ],
  order: ['1. Open: hello, your name, your faculty', '2. Chat: ask, answer, add, ask back', '3. Close: nice to meet you, nice talking to you, see you']
};
const RESCUE = [
  {say:'Sorry? Can you say that again?', note:'You did not hear the question.'},
  {say:'Can you speak more slowly, please?', note:'Your partner talks too fast.'},
  {say:'How do you say ___ in English?', note:'You do not know a word.'},
  {say:'What does ___ mean?', note:'You do not understand a word.'}
];
const OC_QUIZ = [
  {q:'You meet a new classmate. What do you say first?', options:['Hi! I’m Mai from the Faculty of Management Science.','See you next class!','Really? That’s cool!'], correct:0},
  {q:'The chat is finished. What do you say?', options:['Nice talking to you. See you!','Good morning, my name is Nok.','What about you?'], correct:0},
  {q:'You did not hear the question. What do you say?', options:['Sorry? Can you say that again?','Me too.','See you!'], correct:0}
];
const OC_PRACTICE = {
  steps: [
    'Sit with a partner. You have 1 minute.',
    'Open: say hello, your name, and your faculty. Your partner does the same.',
    'Ask one question. Your partner answers and asks back.',
    'Your partner says a long sentence fast. Use a rescue phrase: "Sorry? Can you say that again?"',
    'Close: say "Nice talking to you. See you!"',
    'Change roles and do it again.'
  ]
};

/* ===== Section 6: Speaking Task, Meet Someone New ===== */
const CHAT_TASK = {
  title:'Meet Someone New',
  steps:[
    'Choose one partner.',
    'Choose your own topic. Talk about anything you like.',
    'Practice together for 30 minutes.',
    'No script. No notes. Remember your words.',
    'Record one video, 2 to 3 minutes: your self-introduction, then small talk.',
    'Send the video to our OpenChat.'
  ],
  starters:['Hi! How are you today?', 'Do you like this weather?', 'What do you do on weekends?', 'Do you play any sports?'],
  how:'Send it after your 30 minutes of practice. No live speaking.'
};
/* Recording. The class sends the video to the OpenChat group. There is no privacy slide and no live speaking. */
const RECORD_STEPS = [
  'Choose one partner. Choose your own topic.',
  'Practice for 30 minutes. No script. No notes.',
  'Use your own phone. A classmate holds it. Show both faces.',
  'Find a quiet place. Record a short test. Can you hear both people?',
  'Record one video, 2 to 3 minutes. Start with your self-introduction. Then small talk.',
  'After 30 minutes, send the video to our OpenChat. Write your group, pair number, names and ID numbers.'
];
const RECORD_REMEMBER = ['Remember your words.', 'No script.', 'No notes.'];
/* Model video: Mai and Nok. Topic: music. Part 1 is the start and the first questions. Part 2 is the end. */
const MODEL_VIDEO_1 = [
  {who:'A', text:'Hi! I’m Mai from the Faculty of Management Science.', move:'Self-introduction'},
  {who:'B', text:'Good morning, my name is Nok. I’m a student here in Rajabhat.', move:'Self-introduction'},
  {who:'A', text:'What kind of music do you like?', move:'Ask'},
  {who:'B', text:'I like pop music.', move:'Answer'},
  {who:'B', text:'I listen to it on the bus.', move:'Add'},
  {who:'A', text:'Really? That’s cool!', move:'React'},
  {who:'B', text:'What about you?', move:'Ask back'}
];
const MODEL_VIDEO_2 = [
  {who:'A', text:'I like K-pop because the songs are fun.', move:'Answer + Add'},
  {who:'B', text:'Me too! Do you sing?', move:'React + Ask'},
  {who:'A', text:'Yes, I sing at home with my sister.', move:'Answer + Add'},
  {who:'B', text:'Oh, nice!', move:'React'},
  {who:'A', text:'Nice talking to you, Nok. Nice to meet you!', move:'Close'},
  {who:'B', text:'Nice to meet you, too. See you next class!', move:'Close'}
];
const TRIO = [
  'Chat for about 3 minutes.',
  'A asks B. B asks C. C asks A.',
  'Go around two times or more.',
  'Everyone says hello, asks, answers, adds, asks back and says goodbye.'
];
const MYSTERY = ['Food and drinks', 'Music', 'Weather', 'Movies', 'Hobbies', 'Weekends', 'Sports', 'Travel', 'University life'];
const PEER_CHECKLIST = [
  'Self-introduction at the start (hello, my name, my faculty). "Nice talking to you" at the end.',
  'Asked at least 2 questions.',
  'Answered with a full sentence and added an idea at least 2 times.',
  'Asked back: "What about you?" at least 1 time.'
];
const TRACKER = ['Questions I asked', 'Answers with an idea', 'Times I asked back', 'Reactions I used'];

/* ===== Section 7: Self-Check ===== */
const CAN_DO = [
  'I can start and end a chat with a new classmate.',
  'I can ask at least 2 questions.',
  'I can answer with a full sentence and add one more idea.',
  'I can ask back: What about you?'
];
const SCALE = [
  {v:1, label:'Not yet'},
  {v:2, label:'Almost'},
  {v:3, label:'Yes!'}
];

/* ===== Extra practice (take-home, separate site) ===== */
const EXTRA = {
  label:'Extra practice: Board Games, "Who Is It?"',
  note:'Ask yes or no questions to guess the secret person. Good practice for "Do you...?" and "Is he...?" About 10 minutes.',
  href:'https://wonder-library.vercel.app/#/games'
};

/* Exit ticket (shared component js/exit-ticket.js): 2 questions tied to the output, a confidence rating, and an optional note. */
const EXIT_CFG = {
  "outcome": "I can meet someone new and chat for 2 to 3 minutes.",
  "questions": [
    {
      "q": "Your classmate asks, \"Do you like coffee?\" Which answer keeps the chat going?",
      "options": [
        "Yes.",
        "Yes, I do. I drink it every morning. What about you?",
        "No."
      ],
      "correct": 1
    },
    {
      "q": "You do not understand your partner. What do you say?",
      "options": [
        "Me too.",
        "See you!",
        "Sorry? Can you say that again?"
      ],
      "correct": 2
    }
  ]
};
