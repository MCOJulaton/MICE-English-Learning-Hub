/* ===================== UNIT 9 CONTENT DATA, AGREE, DISAGREE AND DISCUSS =====================
   English for Communication, Unit 9. A 2 hour, speaking-first lesson for A1 (some A2).
   Rebuilt 2026-12-04 as one-screen slides (same engine as Units 1 to 5, 7 and 8) from the NotebookLM
   master plan and the user's revision prompt. The NotebookLM activities stay in their order; the
   only new piece is the Trend Talk at the end (the output the course presentation promises: a short
   conversation about a trend with a partner). The old page (Q Skills audio, pronouns) is backed up in
   _deliverables/EFC-Unit9-old-page-backup-2026-12-04. The licensed audio files stay on disk.
   Lesson (minutes): Engage 10 (Opinion Corners), Learn 15 (Point & Say, 6 opinion icons),
   Learn 10 (Grammar and Sentence Review), Practice 15 (Guided Speaking: Opinion Chains and Because
   Bridge), Practice 15 (Listening: Planning a Class Project, Model It), Communicate 25 (The Great
   Opinion Exchange), Communicate 15 (Trend Talk), Reflect and Assess 15 (Peer Feedback, Exit Ticket) = 120.
   The graded video (assignments/comm-u9-agree-disagree-video) is NOT changed. Round 2 of the Trend
   Talk is the practice for it. Its lines use "I don't agree because ___", the same as "I disagree because ___".
   A1 American English, no dashes. New sentences use the browser voice until they are recorded. */

const SECTION_META = [
  {key:'cover', label:'Cover'},
  {key:'s1', label:'Engage: Opinion Corners'},
  {key:'s2', label:'Point & Say: Opinion Words'},
  {key:'s3', label:'Grammar and Sentence Review'},
  {key:'s4', label:'Guided Speaking: Opinion Chains'},
  {key:'s5', label:'Listening: Planning a Class Project'},
  {key:'s5b', label:'Model It'},
  {key:'s6', label:'The Great Opinion Exchange'},
  {key:'s6b', label:'Trend Talk'},
  {key:'s7', label:'Peer Feedback: 1 Star and 1 Wish'},
  {key:'s8', label:'Self-Check'},
  {key:'exit', label:'Exit Ticket'},
  {key:'complete', label:'Complete'}
];

const COURSE_META = {
  course: 'English for Communication',
  courseCode: 'communication',
  unit: 'Unit 9: Agree, Disagree and Discuss',
  unitCode: 'unit-9'
};

const LESSON_OBJECTIVES = [
  'Say six opinion words.',
  'Say your opinion: "I think ___ is good because ___."',
  'Agree or disagree politely: "I agree because ___." "I disagree because ___."',
  'Talk with a partner about a trend, like online shopping.'
];
const LESSON_GOAL = 'At the end, you talk about a trend with a partner. You agree or disagree politely.';

const ART = 'efc-u9/';
const PIC = {
  hero:     {file:'comm-u9-hero.jpg',          alt:'Two students smiling at each other, one holding a green AGREE card, the other holding an orange DISAGREE card'},
  shop:     {file:ART + 'online-shopping.jpg', alt:'A young woman on a sofa shops online on her phone, with a delivery box beside her'},
  social:   {file:ART + 'social-media.jpg',    alt:'Three university students laugh as they look at social media on their phones'},
  online:   {file:ART + 'online-class.jpg',    alt:'A student with headphones in an online class on a laptop at home'},
  delivery: {file:ART + 'food-delivery.jpg',   alt:'A food delivery rider hands a bag of food to a young man at his door'},
  project:  {file:ART + 'class-project.jpg',   alt:'Two students plan a class project with a big poster and colored pens'},
  team:     {file:ART + 'teamwork.jpg',        alt:'Four students work together as a team around one table'},
  alone:    {file:ART + 'working-alone.jpg',   alt:'A student works alone and quietly in a library'},
  polite:   {file:ART + 'polite-talk.jpg',     alt:'Two students talk face to face in a hallway, friendly and respectful'}
};

/* ===== Engage: Opinion Corners ===== */
const CORNERS = {
  steps: [
    'Listen to the sentence.',
    'Stand up. Walk to the AGREE wall or the DISAGREE wall.',
    'Tell a classmate on your wall: "I agree because ___." or "I disagree because ___."'
  ],
  statements: [
    'Coffee is better than tea.',
    'Dogs are better than cats.',
    'Food delivery apps are great.',
    'Studying in the morning is better than at night.'
  ],
  answers: ['I agree because it is easy.', 'I disagree because it is expensive.', 'Me too!']
};

/* ===== Learn: Point & Say (6 opinion icons) ===== */
const WORDS = [
  {ic:'opinion',  word:'opinion',  ex:'My opinion: I think tea is good.'},
  {ic:'agree',    word:'agree',    ex:'I agree with you.'},
  {ic:'disagree', word:'disagree', ex:'I disagree with you.'},
  {ic:'discuss',  word:'discuss',  ex:'Let’s discuss it.'},
  {ic:'idea',     word:'idea',     ex:'Good idea!'},
  {ic:'respect',  word:'respect',  ex:'I respect your opinion.'}
];
const POINT_SAY = {
  steps: [
    'Work with a partner.',
    'Partner A points to a picture.',
    'Partner B says the word. Example: "agree".',
    'Switch roles. Do all six words. Then say the sentences.'
  ]
};
const PIC_QUIZ = [
  {ic:'agree',    options:['disagree', 'agree', 'idea'], correct:1},
  {ic:'idea',     options:['idea', 'respect', 'opinion'], correct:0},
  {ic:'discuss',  options:['agree', 'opinion', 'discuss'], correct:2},
  {ic:'respect',  options:['respect', 'disagree', 'discuss'], correct:0}
];

/* ===== Learn: Grammar and Sentence Review ===== */
const FRAMES = [
  {key:'think',    head:'My opinion', frame:'I think ___ is good because ___.', say:'I think teamwork is good because we share ideas.'},
  {key:'agree',    head:'Agree',      frame:'I agree because ___.',             say:'I agree because it is fun.'},
  {key:'disagree', head:'Disagree',   frame:'I disagree because ___.',          say:'I disagree because it is hard.'}
];
/* Optional: more polite. Students do not need to remember it. */
const POLITE = {frame:'I see your point, but I disagree because ___.', say:'I see your point, but I disagree because I like to work alone.'};
const THINK_RULE = {
  parts: ['I think', 'teamwork', 'is', 'good.'],
  labels: ['opinion', 'topic', 'verb', 'how is it?'],
  note: 'Say "is" before good.',
  more: ['I think online shopping is easy.', 'I think social media is fun.'],
  agree: 'Agree is a verb. Say "I agree." Do not say "I am agree."'
};
const FIX_FRAME = [
  {wrong:'I am agree with you.', options:['I agree with you.', 'I am agree you.', 'I agreeing with you.'], correct:0, why:'Agree is a verb. Do not say "am" before it.'},
  {wrong:'You are wrong because I dislike it.', options:['You are wrong! No!', 'I disagree because I have a different opinion.', 'You wrong because I dislike it.'], correct:1, why:'"You are wrong" is not polite. Say "I disagree" and give a reason.'},
  {wrong:'I think teamwork good.', options:['I think teamwork is good.', 'I think is teamwork good.', 'I teamwork think good.'], correct:0, why:'Say "is" before good.'}
];

/* ===== Practice: Guided Speaking, Opinion Chains and Because Bridge ===== */
const OPINION = {
  frames: [
    {key:'topic', frame:'I think ___'},
    {key:'adj', frame:'is ___'},
    {key:'why', frame:'because ___.'}
  ],
  topic: ['teamwork', 'the library', 'group work', 'the canteen food', 'online learning'],
  adj: ['good', 'fun', 'useful', 'easy', 'boring'],
  why: ['we share ideas', 'it is quiet', 'it is cheap', 'we learn a lot', 'I can study at home']
};
const CHAIN = {
  steps: [
    'Work in groups of three: A, B and C.',
    'A says an opinion: "I think ___ is ___ because ___."',
    'B agrees or disagrees: "I agree because ___." or "I disagree because ___."',
    'C answers B. Then C says a new opinion. Keep the chain going.'
  ],
  model: [
    {who:'A', text:'I think group work is fun because we share ideas.'},
    {who:'B', text:'I agree because I like to talk with my friends.'},
    {who:'A', text:'I think the library is good because it is quiet.'},
    {who:'B', text:'I disagree because it is far from my class.'}
  ]
};

/* ===== Practice: Listening, Planning a Class Project ===== */
const PROJECT_TALK = {
  title:'Planning a Class Project',
  who: {A:'Mai', B:'Ken'},
  lines: [
    {who:'A', text:'Ken, we need an idea for our class project.'},
    {who:'B', text:'Yes. What do you think?'},
    {who:'A', text:'I think a video is good because it is fun.'},
    {who:'B', text:'I agree because everyone likes videos.'},
    {who:'A', text:'Great. I think we can work alone. Each person makes one part.'},
    {who:'B', text:'I see your point, but I disagree because teamwork is better. We can share ideas.'},
    {who:'A', text:'Hmm. That’s true. Okay, let’s work as a team.'},
    {who:'B', text:'Good. Let’s make the video on Friday.'},
    {who:'A', text:'I disagree because I have a class on Friday. How about Saturday?'},
    {who:'B', text:'Saturday is good. I agree.'},
    {who:'A', text:'Great! A team video on Saturday.'}
  ],
  tasks: [
    {q:'1. What is the project?', options:['A poster', 'A video', 'A report'], correct:1},
    {q:'2. Why does Mai like the idea?', options:['It is fun.', 'It is cheap.', 'It is easy.'], correct:0},
    {q:'3. Ken says, "I see your point, but I disagree." What does he want?', options:['Work alone', 'No project', 'Teamwork'], correct:2},
    {q:'4. When do they make the video?', options:['Friday', 'Saturday', 'Sunday'], correct:1}
  ]
};
const VOICE = {A:{pitch:1.15}, B:{pitch:0.8}};

/* ===== Model It: AVOID vs DO THIS ===== */
const MODEL_IT = {
  avoid: [
    {who:'A', text:'I think working alone is good because it is quiet.'},
    {who:'B', text:'You are wrong! Teamwork!'},
    {who:'A', text:'Oh...'}
  ],
  good: [
    {who:'A', text:'I think working alone is good because it is quiet.'},
    {who:'B', text:'I see your point, but I think teamwork is better because we share ideas.'},
    {who:'A', text:'Okay. I respect your opinion. Good idea!'}
  ],
  cues: [
    {head:'Opinion', text:'I think ___ is good because ___.'},
    {head:'Polite', text:'I see your point, but ___.'},
    {head:'Reason', text:'because we share ideas'},
    {head:'Respect', text:'I respect your opinion.'}
  ],
  pick: {q:'Which talk is polite?', options:['Talk 1: AVOID', 'Talk 2: DO THIS'], correct:1}
};

/* ===== Communicate: The Great Opinion Exchange ===== */
const EXCHANGE = {
  mission: 'Talk to four classmates. Say "I agree" one time and "I disagree" one time.',
  topics: [
    {t:'Coffee or tea?', s:'Coffee is better than tea.'},
    {t:'Dogs or cats?', s:'Dogs are better than cats.'},
    {t:'Online or in class?', s:'Studying in class is better than studying online.'},
    {t:'Teamwork or alone?', s:'Teamwork is better than working alone.'},
    {t:'Travel or stay home?', s:'Traveling is better than staying at home.'},
    {t:'Online shopping', s:'Online shopping is good.'},
    {t:'Social media', s:'Social media is good for students.'},
    {t:'Food delivery apps', s:'Food delivery apps are great.'}
  ],
  steps: [
    {ic:'find', head:'Find', text:'A classmate. Stand up.'},
    {ic:'ask', head:'Ask', text:'"What do you think?"'},
    {ic:'agreeup', head:'Answer', text:'Agree or disagree + because'},
    {ic:'write', head:'Write', text:'Name, topic, agree or disagree, why'},
    {ic:'move', head:'Move', text:'Say "Thank you!" Find a new classmate.'}
  ],
  demo: [
    {who:'A', text:'Let’s talk about social media. What do you think?'},
    {who:'B', text:'I think social media is good because I can talk to my friends.'},
    {who:'A', text:'I agree because it is fun.'},
    {who:'B', text:'What do you think about food delivery apps?'},
    {who:'A', text:'I think food delivery apps are great because they are fast.'},
    {who:'B', text:'I see your point, but I disagree because they are expensive.'},
    {who:'A', text:'Okay. I respect your opinion. Thank you!'}
  ],
  columns: ['Name', 'Topic', 'Agree or disagree?', 'Why']
};
const SAFETY_NET = [
  {ic:'ask',      head:'Ask',        say:'What do you think about ___?'},
  {ic:'opinion',  head:'Opinion',    say:'I think ___ is ___ because ___.'},
  {ic:'agree',    head:'Agree',      say:'I agree because ___.'},
  {ic:'disagree', head:'Disagree',   say:'I disagree because ___.'},
  {ic:'polite',   head:'More polite', say:'I see your point, but ___.'},
  {ic:'respect',  head:'Respect',    say:'I respect your opinion.'}
];
const EXCHANGE_HELP = ['Can you say that again, please?', 'Slowly, please.', 'Me too!', 'Really?', 'Good idea!'];

/* ===== Communicate: Trend Talk ===== */
const TRENDS = [
  {pic:'shop', trend:'online shopping', adj:'convenient'},
  {pic:'social', trend:'social media', adj:'fun'},
  {pic:'online', trend:'online learning', adj:'useful'},
  {pic:'delivery', trend:'food delivery apps', adj:'fast'}
];
const TREND_STEPS = [
  {head:'Topic',    who:'A', text:'Let’s talk about online shopping.'},
  {head:'Ask',      who:'A', text:'What do you think about online shopping?'},
  {head:'Opinion',  who:'B', text:'I think online shopping is convenient because it is easy.'},
  {head:'Agree',    who:'A', text:'I agree because we can shop at home.'},
  {head:'Or disagree', who:'A', text:'I see your point, but I disagree because I like shopping in stores.'}
];
const TREND_MODEL_AGREE = [
  {who:'A', text:'Let’s talk about online shopping. What do you think about online shopping?'},
  {who:'B', text:'I think online shopping is convenient because it is easy.'},
  {who:'A', text:'I agree because we can shop at home.'}
];
const TREND_MODEL_DISAGREE = [
  {who:'A', text:'Let’s talk about online shopping. What do you think about online shopping?'},
  {who:'B', text:'I think online shopping is convenient because it is easy.'},
  {who:'A', text:'I see your point, but I disagree because I like shopping in stores.'}
];
const TREND_WORDS = ['convenient = easy to use', 'fast', 'cheap', 'expensive', 'fun', 'useful', 'dangerous', 'bad for your eyes'];
const TREND_TIME = [
  'Sit with a partner. Choose one trend.',
  'A asks. B gives an opinion with because.',
  'A agrees or disagrees politely with because.',
  'Switch roles. Choose a new trend. Talk about all four.'
];
/* Round 2 is the practice for the graded video (same task, not changed). */
const ROUND2 = {
  steps: [
    'Sit with your seatmate. Choose one topic from the video list.',
    'One of you agrees. The other disagrees. Each of you gives one reason.',
    'Say: "I think ___." "I agree because ___." "I don’t agree because ___." "I’m not sure about that."',
    'Talk for about 30 seconds. This is the same as your video.'
  ],
  note: '"I don’t agree" means the same as "I disagree."',
  link: '../../../assignments/comm-u9-agree-disagree-video/index.html'
};


/* ===== Added 2026-12-09: new class games so the lesson is not the same as other units =====
   Words: Listen and Tap Race. Grammar: Good or Fix it? Communicate: Opinion Line (stand on a line from
   "I strongly agree" to "I strongly disagree", fold the line, talk with someone who thinks differently).
   Opinion Corners, opinion chains, listening, Model It, Trend Talk and the graded video practice are
   the same as before. The old lesson is backed up in
   _deliverables/EFC-Activity-Variety-Backups-2026-12-09/unit-9-before. */
const RACE_STEPS = ['Tap Start. Listen to the word and the sentence.', 'Tap the picture. Finish all six fast.'];
/* Good or Fix it?: put each sentence in a box. Fix it = something is wrong or not polite. */
const GOOD_BUCKETS = ['GOOD', 'FIX IT'];
const GOOD_ITEMS = [
  {id:'g1', text:'I agree because it is fun.', ans:'GOOD'},
  {id:'g2', text:'I am agree with you.', ans:'FIX IT', fix:'I agree with you.', mute:true},
  {id:'g3', text:'I see your point, but I disagree because I like to work alone.', ans:'GOOD'},
  {id:'g4', text:'You are wrong! No!', ans:'FIX IT', fix:'I disagree because I have a different opinion.', mute:true},
  {id:'g5', text:'I disagree because it is hard.', ans:'GOOD'},
  {id:'g6', text:'I think teamwork good.', ans:'FIX IT', fix:'I think teamwork is good.', mute:true}
];
const LINE_LABELS = ['I strongly agree', 'I agree', 'I’m not sure', 'I disagree', 'I strongly disagree'];
const LINE = {
  steps: [
    'Read the topic. Think about it. Where do you stand?',
    'Stand on the line. Left = agree. Right = disagree. The middle = not sure.',
    'Fold the line. Face the person across from you.',
    'Say your opinion with because. Listen. Say "I agree because ___." or "I disagree because ___."',
    'Say "Thank you!" Then a new topic. Find a new partner.'
  ],
  mission: 'Stand on the Opinion Line. Talk with someone who thinks differently.'
};
const LINE_SECS = 180;
const LINE_ROUNDS = EXCHANGE.topics.filter(t => ['Coffee or tea?', 'Teamwork or alone?', 'Online shopping', 'Food delivery apps'].includes(t.t)).map(t => ({q:t.s, a:'Stand on the line. Fold the line. Ask: What do you think?', say:`${t.s} What do you think?`}));
const TOPIC_DECK = EXCHANGE.topics.map(t => ({title:t.t, text:t.s, say:`${t.s} What do you think?`}));

/* ===== Reflect and Assess ===== */
const FEEDBACK = {
  steps: [
    'Do your trend talk again with a new partner.',
    'Your partner gives you 1 Star and 1 Wish.',
    'Then change roles.'
  ],
  star: ['You disagreed politely: "I see your point, but ___."', 'You gave a reason with because.'],
  wish: ['Next time, give a stronger reason.', 'Try to look at your partner.']
};
const CAN_DO = [
  'I can say six opinion words.',
  'I can say my opinion with because.',
  'I can agree and disagree politely.',
  'I can talk about a trend with a partner.'
];
const SCALE = [
  {v:1, label:'Not yet'},
  {v:2, label:'Almost'},
  {v:3, label:'Yes!'}
];
const EXTRA = {
  note:'Practice more at home: choose a topic with your seatmate and record your video. Tap the button to open the unit assignment.',
  label:'Open the assignment',
  href:'../../../assignments/comm-u9-agree-disagree-video/index.html'
};
const EXIT_CFG = {
  outcome: 'I can give my opinion and agree or disagree politely.',
  agree: {label:'A sentence to agree', ph:'I agree because ...'},
  disagree: {label:'A sentence to disagree', ph:'I disagree because ...'},
  sentence: {a:'I think', b:'is', c:'because'}
};
