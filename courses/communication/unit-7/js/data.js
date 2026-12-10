/* ===================== UNIT 7 CONTENT DATA, FOOD CULTURE: MARKETS, MEALS AND EATING HABITS =====================
   English for Communication, Unit 7. A 2 hour, speaking-first lesson for A1 (some A2).
   Rebuilt 2026-12-04 as one-screen slides (same engine as Units 1 to 5 and 8) from the NotebookLM
   master plan and the user's revision prompt. The NotebookLM activities stay in their order; the
   only new piece is the Thai Market Role-Play at the end (the output the course presentation
   promises: buy food at a market). The old page is backed up in
   _deliverables/EFC-Unit7-old-page-backup-2026-12-04.
   Lesson (minutes): Engage 10 (Night Market or Mall Restaurant?), Learn 15 (Point & Say, 8 words),
   Learn 10 (Grammar and Sentence Review), Practice 15 (Guided Speaking and Because Bridge),
   Practice 15 (Listening: At the Night Market, Model It), Communicate 25 (International Food Fair
   Mingle), Communicate 15 (Thai Market Role-Play), Reflect and Assess 15 (Peer Feedback, Exit Ticket) = 120.
   The graded video (assignments/comm-u7-market-roleplay: buy 3 foods, under 200 baht, every price
   is for one bag) is NOT changed. Round 2 of the role-play is the practice for it.
   A1 American English, no dashes. New sentences use the browser voice until they are recorded. */

const SECTION_META = [
  {key:'cover', label:'Cover'},
  {key:'s1', label:'Engage: Night Market or Mall Restaurant?'},
  {key:'s2', label:'Point & Say: Food Culture Words'},
  {key:'s3', label:'Grammar and Sentence Review'},
  {key:'s4', label:'Guided Speaking and Because Bridge'},
  {key:'s5', label:'Listening: At the Night Market'},
  {key:'s5b', label:'Model It'},
  {key:'s6', label:'International Food Fair Mingle'},
  {key:'s6b', label:'Thai Market Role-Play'},
  {key:'s7', label:'Peer Feedback: 1 Star and 1 Wish'},
  {key:'s8', label:'Self-Check'},
  {key:'exit', label:'Exit Ticket'},
  {key:'complete', label:'Complete'}
];

const COURSE_META = {
  course: 'English for Communication',
  courseCode: 'communication',
  unit: 'Unit 7: Food Culture: Markets, Meals and Eating Habits',
  unitCode: 'unit-7'
};

const LESSON_OBJECTIVES = [
  'Say eight food culture words.',
  'Say how we eat: "We usually share food." "We eat noodles with chopsticks."',
  'Talk about a famous food from your hometown and say why with because.',
  'Buy food at a market. Play the customer and the food seller.'
];
const LESSON_GOAL = 'At the end, you buy food at a Thai market. You play the customer and the food seller.';

const ART = 'efc-u7/';
const PIC = {
  market:   {file:ART + 'night-market.jpg',      alt:'A busy Thai night market with food stalls and lights'},
  mall:     {file:ART + 'mall-restaurant.jpg',   alt:'A modern restaurant inside a shopping mall'},
  stall:    {file:ART + 'food-stall.jpg',        alt:'A street food stall with pans and food'},
  seller:   {file:ART + 'food-seller.jpg',       alt:'A smiling food seller hands a bag of food to a customer'},
  share:    {file:ART + 'sharing-food.jpg',      alt:'A Thai family sharing dishes at the table'},
  spoon:    {file:ART + 'spoon-fork.jpg',        alt:'A plate of rice and chicken with a spoon and fork'},
  chop:     {file:ART + 'chopsticks.jpg',        alt:'Chopsticks lift noodles from a bowl of noodle soup'},
  local:    {file:ART + 'local-food.jpg',        alt:'A bowl of tom yum goong soup with shrimp'},
  habits:   {file:ART + 'eating-habits.jpg',     alt:'A student eats a healthy lunch with vegetables, fish, fruit and water'},
  mango:    {file:ART + 'mango-sticky-rice.jpg', alt:'Mango sticky rice on a plate'},
  rice:     {file:ART + 'fried-rice.jpg',        alt:'A plate of Thai fried rice with egg'},
  chicken:  {file:ART + 'grilled-chicken.jpg',   alt:'Grilled chicken on sticks at a street stall'}
};

/* ===== Engage: Night Market or Mall Restaurant? ===== */
const CHOICE = {
  steps: [
    'Look at the two places.',
    'Choose one. Stand on the night market side or the mall side.',
    'Tell a partner. Say why.'
  ],
  places: [
    {pic:'market', label:'Night market', say:'I like the night market.'},
    {pic:'mall', label:'Mall restaurant', say:'I like the mall restaurant.'}
  ],
  prompts: ['Do you like night markets?', 'Where do you like to eat?', 'Why?'],
  answers: ['I like the night market because the food is cheap.', 'I like the mall restaurant because it is cool.', 'Me too!']
};

/* ===== Learn: Point & Say (8 core words) ===== */
const WORDS = [
  {pic:'market', word:'night market'},
  {pic:'stall', word:'food stall'},
  {pic:'seller', word:'food seller'},
  {pic:'share', word:'sharing food'},
  {pic:'spoon', word:'spoon and fork'},
  {pic:'chop', word:'chopsticks'},
  {pic:'local', word:'famous local food'},
  {pic:'habits', word:'good eating habits'}
];
/* More words: students can hear them, but they do not need to remember them. */
const MORE_WORDS = ['utensils', 'traditional food', 'local specialty', 'table manners'];
const POINT_SAY = {
  steps: [
    'Work with a partner.',
    'Partner A points to a picture.',
    'Partner B says the word. Example: "night market".',
    'Switch roles. Do all eight words.'
  ]
};
const PIC_QUIZ = [
  {pic:'chop', options:['spoon and fork', 'chopsticks', 'food stall'], correct:1},
  {pic:'seller', options:['food seller', 'night market', 'sharing food'], correct:0},
  {pic:'share', options:['good eating habits', 'food stall', 'sharing food'], correct:2},
  {pic:'local', options:['famous local food', 'chopsticks', 'food seller'], correct:0}
];

/* ===== Learn: Grammar and Sentence Review ===== */
const GRAMMAR = [
  {pic:'share', head:'Sharing habits', say:'We usually share food with our family.'},
  {pic:'spoon', head:'How we eat', say:'We eat rice with a spoon and fork.'},
  {pic:'chop', head:'How we eat', say:'We eat noodles with chopsticks.'},
  {pic:'market', head:'Because Bridge', say:'I prefer night markets because the food is fresh and cheap.'}
];
const USUALLY_RULE = {
  parts: ['We', 'usually', 'share food.'],
  labels: ['Subject', 'usually', 'verb'],
  note: 'Usually goes before the verb.',
  more: ['I usually eat at home.', 'We usually eat with our family.']
};
const FIX_FRAME = [
  {wrong:'We share usually food.', options:['We usually share food.', 'Usually we food share.', 'We usually food share.'], correct:0, why:'Usually goes before the verb.'},
  {wrong:'I eat rice with spoon.', options:['I eat rice a spoon with.', 'I eat rice with a spoon.', 'I eat with spoon rice.'], correct:1, why:'Say "a" before one thing: a spoon, a fork.'},
  {wrong:'I prefer night markets because cheap.', options:['I prefer night markets because of cheap.', 'I prefer night markets cheap because.', 'I prefer night markets because the food is cheap.'], correct:2, why:'After because, say a full idea: the food is cheap.'}
];

/* ===== Practice: Guided Speaking and Because Bridge (my hometown food) ===== */
const HOMETOWN = {
  frames: [
    {key:'food', frame:'A famous food in my hometown is ___.'},
    {key:'where', frame:'I usually eat it at ___.'},
    {key:'who', frame:'I usually eat it with ___.'},
    {key:'why', frame:'I like it because ___.'}
  ],
  food: ['Hokkien noodles', 'tom yum goong', 'mango sticky rice', 'chicken rice', 'papaya salad'],
  where: ['a night market', 'a food stall', 'home', 'a restaurant'],
  who: ['my family', 'my friends'],
  why: ['it is delicious', 'it is cheap', 'it is spicy', 'it is sweet', 'it is healthy'],
  model: [
    'A famous food in my hometown is Hokkien noodles.',
    'I usually eat it at a food stall.',
    'I usually eat it with my family.',
    'I like it because it is delicious.'
  ]
};

/* ===== Practice: Listening, At the Night Market ===== */
const MARKET_TALK = {
  title:'At the Night Market',
  who: {A:'Food seller', B:'Visitor'},
  lines: [
    {who:'A', text:'Hello! Welcome!'},
    {who:'B', text:'Hello! What food do you have?'},
    {who:'A', text:'We have fried rice, grilled chicken and mango sticky rice.'},
    {who:'B', text:'What do you recommend?'},
    {who:'A', text:'Mango sticky rice. It’s very famous. It’s sweet and delicious.'},
    {who:'B', text:'How much is it?'},
    {who:'A', text:'It’s sixty baht.'},
    {who:'B', text:'Can I have one, please?'},
    {who:'A', text:'Sure! Here you are. Anything else?'},
    {who:'B', text:'Yes. Grilled chicken, please. How much is it?'},
    {who:'A', text:'It’s forty baht. That’s one hundred baht in all.'},
    {who:'B', text:'Here you are. Thank you!'},
    {who:'A', text:'Thank you. Have a nice day!'}
  ],
  tasks: [
    {q:'1. What does the seller recommend?', options:['Fried rice', 'Mango sticky rice', 'Grilled chicken'], correct:1},
    {q:'2. Why is it good?', options:['It’s sweet and delicious.', 'It’s spicy.', 'It’s cheap.'], correct:0},
    {q:'3. How much is the mango sticky rice?', options:['16 baht', '60 baht', '40 baht'], correct:1},
    {q:'4. How much is it in all?', options:['100 baht', '60 baht', '140 baht'], correct:0}
  ]
};
const VOICE = {A:{pitch:1.15}, B:{pitch:0.8}};

/* ===== Model It: AVOID vs DO THIS (food fair talk) ===== */
const MODEL_IT = {
  avoid: [
    {who:'A', text:'What is a famous food in your hometown?'},
    {who:'B', text:'Noodles.'},
    {who:'A', text:'Why do you like it?'},
    {who:'B', text:'Good.'}
  ],
  good: [
    {who:'A', text:'What is a famous food in your hometown?'},
    {who:'B', text:'A famous food in my hometown is Hokkien noodles.'},
    {who:'A', text:'Why do you like it?'},
    {who:'B', text:'I like it because it is delicious. Would you like to try some?'},
    {who:'A', text:'Yes, please! Thank you!'}
  ],
  cues: [
    {head:'Full sentence', text:'A famous food in my hometown is ___.'},
    {head:'Reason', text:'I like it because ___.'},
    {head:'Share', text:'Would you like to try some?'},
    {head:'Thank', text:'Yes, please! Thank you!'}
  ],
  pick: {q:'Which talk is clearer and friendlier?', options:['Talk 1: AVOID', 'Talk 2: DO THIS'], correct:1}
};

/* ===== Communicate: International Food Fair Mingle ===== */
const MINGLE = {
  mission: 'Welcome to the Food Fair! Find out about the hometown food of four classmates.',
  questions: [
    {q:'What is a famous food in your hometown?', frame:'A famous food in my hometown is ___.'},
    {q:'Where do you usually eat it?', frame:'I usually eat it at ___.'},
    {q:'Who do you usually eat with?', frame:'I usually eat with ___.'},
    {q:'Why do you like it?', frame:'I like it because ___.'}
  ],
  steps: [
    {ic:'find', head:'Find', text:'A classmate. Stand up.'},
    {ic:'ask', head:'Ask', text:'Four questions. Listen.'},
    {ic:'write', head:'Write', text:'Name, food, where, who, why'},
    {ic:'thanks', head:'Say', text:'"Thank you!"'},
    {ic:'move', head:'Move', text:'Find a new classmate'}
  ],
  demo: [
    {who:'A', text:'What is a famous food in your hometown?'},
    {who:'B', text:'A famous food in my hometown is tom yum goong.'},
    {who:'A', text:'Where do you usually eat it?'},
    {who:'B', text:'I usually eat it at home.'},
    {who:'A', text:'Who do you usually eat with?'},
    {who:'B', text:'I usually eat with my family.'},
    {who:'A', text:'Why do you like it?'},
    {who:'B', text:'I like it because it is spicy. Would you like to try some?'},
    {who:'A', text:'Yes, please! Thank you!'}
  ],
  columns: ['Name', 'Food', 'Where', 'Who with', 'Why']
};
const SAFETY_NET = [
  {ic:'ask', head:'Question', say:'What is a famous food in your hometown?'},
  {ic:'bowl', head:'Answer', say:'A famous food in my hometown is ___.'},
  {ic:'pin', head:'Where', say:'I usually eat it at ___.'},
  {ic:'people', head:'Who', say:'I usually eat with ___.'},
  {ic:'bridge', head:'Because Bridge', say:'I like it because ___.'},
  {ic:'thanks', head:'Share', say:'Would you like to try some?'}
];
const MINGLE_HELP = ['Can you say that again, please?', 'Slowly, please.', 'Me too!', 'Really?', 'Thank you!'];

/* ===== Communicate: Thai Market Role-Play ===== */
const PRICE_BOARD = [
  {pic:'rice', food:'fried rice', price:50},
  {pic:'chicken', food:'grilled chicken', price:40},
  {pic:'mango', food:'mango sticky rice', price:60},
  {pic:'chop', food:'noodles', price:50}
];
const PRICE_RULE = 'Every price is for one bag.';
const ROLES = {
  customer: ['Hello! What food do you have?', 'How much is it?', 'Can I have one, please?', 'Thank you!'],
  seller: ['We have fried rice and mango sticky rice.', 'It’s sixty baht.', 'Sure! Here you are.', 'Thank you. Have a nice day!']
};
const ROLEPLAY_MODEL = [
  {who:'B', text:'Hello! What food do you have?'},
  {who:'A', text:'We have fried rice and mango sticky rice.'},
  {who:'B', text:'How much is the mango sticky rice?'},
  {who:'A', text:'It’s sixty baht.'},
  {who:'B', text:'Can I have one, please?'},
  {who:'A', text:'Sure! Here you are.'},
  {who:'B', text:'Thank you!'},
  {who:'A', text:'Thank you. Have a nice day!'}
];
const ROLEPLAY_STEPS = [
  'Work with a partner. A is the food seller. B is the customer.',
  'Look at the price board. Do not read from paper.',
  'Round 1: buy one food. Use the four sentences.',
  'Switch roles. Both of you play the customer and the seller.'
];
/* Round 2 is the practice for the graded video (same task, not changed). */
const ROUND2 = {
  steps: [
    'Buy 3 different foods. Stay under 200 baht.',
    'Customer: "I’d like ___, please." "One bag, please." "How much is it?" "No, thank you."',
    'Seller: "How many?" "Anything else?" "That’s ___ baht in all."',
    'Switch roles. This is the same as your video.'
  ],
  link: '../../../assignments/comm-u7-market-roleplay/index.html'
};


/* ===== Added 2026-12-09: new class games so the lesson is not the same as other units =====
   Words: Zoom Guess. Grammar: Spot the Mistake. Communicate: Food Fair Stalls (stall owners and visitors,
   timed rounds). The Night Market vs Mall choice, hometown food, listening, Model It, Thai Market Role-Play
   and the graded video practice are the same as before.
   The old lesson is backed up in _deliverables/EFC-Activity-Variety-Backups-2026-12-09/unit-7-before. */
const SPOT = [
  {id:'sp1', text:'We share usually food.', bad:2, fix:'We usually share food.'},
  {id:'sp2', text:'I eat rice with spoon.', bad:4, fix:'I eat rice with a spoon.'},
  {id:'sp3', text:'We usually eat noodles with chopsticks.', bad:-1, fix:'We usually eat noodles with chopsticks.'},
  {id:'sp4', text:'I prefer night markets because cheap.', bad:5, fix:'I prefer night markets because the food is cheap.'},
  {id:'sp5', text:'I usually eat it at home.', bad:-1, fix:'I usually eat it at home.'}
];
const ZOOM_STEPS = ['Look at the close-up photo.', 'Guess with your partner. Say: "I think it is ___."', 'Zoom out. Were you right?'];
const STALLS = {
  steps: [
    'Half of the class are stall owners. Stand at your stall. Your food is your hometown food.',
    'The other half are visitors. Walk to a stall. Ask the four questions. Write the answers.',
    'When you hear "Time to change partners!", visitors go to a new stall.',
    'Then switch jobs. Owners become visitors.'
  ],
  mission: 'Welcome to the Food Fair! Visit four stalls and find out about hometown food.'
};
const STALL_SECS = 180;
const STALL_ROUNDS = [
  {q:'Group B: visit the stalls.', a:'Group A: stay at your stall. Ask four questions, then say thank you.', mute:true},
  {q:'Visit a new stall.', a:'Ask: What is a famous food in your hometown?', mute:true},
  {q:'Switch jobs! Group B has the stalls.', a:'Group A: visit the stalls. Ask four questions.', mute:true},
  {q:'Visit a new stall.', a:'Ask: Why do you like it?', mute:true}
];

/* ===== Reflect and Assess ===== */
const FEEDBACK = {
  steps: [
    'Tell your partner about your hometown food. Use your four sentences.',
    'Your partner gives you 1 Star and 1 Wish.',
    'Then change roles.'
  ],
  star: ['You named a local food clearly.', 'You used usually: I usually eat it at ___.'],
  wish: ['Next time, add a reason with because.', 'Try to speak more loudly.']
};
const CAN_DO = [
  'I can say eight food culture words.',
  'I can say how we eat: We usually share food.',
  'I can talk about a famous food from my hometown with because.',
  'I can buy food at a market as a customer and a food seller.'
];
const SCALE = [
  {v:1, label:'Not yet'},
  {v:2, label:'Almost'},
  {v:3, label:'Yes!'}
];
const EXTRA = {
  note:'Practice more at home: buy 3 foods with a partner and record your video. Tap the button to open the unit assignment.',
  label:'Open the assignment',
  href:'../../../assignments/comm-u7-market-roleplay/index.html'
};
const EXIT_CFG = {
  outcome: 'I can talk about food culture and buy food at a market.',
  words: ['Food culture word 1', 'Food culture word 2'],
  sentence: {a:'I like eating at', b:'because'}
};
