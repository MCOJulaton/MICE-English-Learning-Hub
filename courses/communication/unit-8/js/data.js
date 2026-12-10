/* ===================== UNIT 8 CONTENT DATA, FREE TIME ACTIVITIES: TRAVEL AND VACATIONS =====================
   English for Communication, Unit 8. A 2 hour, speaking-first lesson for A1 (some A2).
   Rebuilt 2026-12-02 as one-screen slides (same engine as Units 1, 2 and 5). The unit keeps its
   Free Time Activities title and now teaches Travel and Vacations.
   Lesson (minutes): Engage 15 (Beach or Mountain), Learn 15 (Point and Say), Learn 10 (Grammar Support),
   Practice 15 (Guided Speaking and Because Bridge), Practice 20 (Listening and Model It),
   Communicate 30 (Dream Vacation Agent Mingle), Reflect and Assess 15 (Peer Feedback, Exit Ticket) = 120.
   A1 American English, no dashes. Words and sentences have recorded voices (js/efc-voice.js). */

const SECTION_META = [
  {key:'cover', label:'Cover'},
  {key:'s1', label:'Engage: Beach or Mountain?'},
  {key:'s2', label:'Point & Say: Travel Words'},
  {key:'s3', label:'Grammar Support: Travel Plans'},
  {key:'s4', label:'Guided Speaking and Because Bridge'},
  {key:'s5', label:'Listening: Booking a Vacation'},
  {key:'s5b', label:'Model It'},
  {key:'s6', label:'Dream Vacation Agent Mingle'},
  {key:'s7', label:'Peer Feedback: 1 Star and 1 Wish'},
  {key:'s8', label:'Self-Check'},
  {key:'exit', label:'Exit Ticket'},
  {key:'complete', label:'Complete'}
];

const COURSE_META = {
  course: 'English for Communication',
  courseCode: 'communication',
  unit: 'Unit 8: Free Time Activities: Travel and Vacations',
  unitCode: 'unit-8'
};

const LESSON_OBJECTIVES = [
  'Say six travel words: plane, hotel, beach, luggage, ticket, map.',
  'Say where you want to travel.',
  'Say how you want to travel.',
  'Give a reason with because.',
  'Have a short talk about vacation plans.'
];
const LESSON_GOAL = 'At the end, you talk to four classmates about your dream vacation.';

const ART = 'efc-u8/';
const PIC = {
  beach:     {file:ART + 'beach.jpg',     alt:'A tropical beach with turquoise water and a longtail boat'},
  mountain:  {file:ART + 'mountain.jpg',  alt:'Green misty mountains at sunrise'},
  phuket:    {file:ART + 'phuket.jpg',    alt:'Limestone cliffs and a beach in Phuket'},
  chiangmai: {file:ART + 'chiangmai.jpg', alt:'A golden temple on a mountain in Chiang Mai'},
  bangkok:   {file:ART + 'bangkok.jpg',   alt:'Wat Arun and the river in Bangkok'},
  japan:     {file:ART + 'japan.jpg',     alt:'Mount Fuji, a pagoda and cherry blossoms in Japan'},
  singapore: {file:ART + 'singapore.jpg', alt:'The Singapore skyline and Gardens by the Bay'},
  korea:     {file:ART + 'korea.jpg',     alt:'A palace in Seoul, South Korea'},
  hotel:     {file:ART + 'hotel.jpg',     alt:'A hotel entrance'},
  resort:    {file:ART + 'resort.jpg',    alt:'A beach resort with a pool'},
  plane:     {file:ART + 'plane.jpg',     alt:'An airplane in the sky'},
  luggage:   {file:ART + 'luggage.jpg',   alt:'A blue suitcase'},
  ticket:    {file:ART + 'ticket.jpg',    alt:'An airplane ticket and a passport'},
  map:       {file:ART + 'map.jpg',       alt:'A travel map with a pin'},
  train:     {file:ART + 'train.svg',     alt:'A train'},
  bus:       {file:ART + 'bus.svg',       alt:'A bus'},
  car:       {file:ART + 'car.svg',       alt:'A car'}
};

/* ===== Engage: Beach or Mountain? ===== */
const CHOICE = {
  steps: [
    'Look at the two places.',
    'Choose one. Stand on the beach side or the mountain side.',
    'Tell a partner. Say why.'
  ],
  places: [
    {pic:'beach', label:'the beach', say:'I like the beach.'},
    {pic:'mountain', label:'the mountains', say:'I like the mountains.'}
  ],
  prompts: ['Do you like the beach?', 'Do you like the mountains?', 'Which place do you like?', 'Why?'],
  answers: ['I like the beach.', 'I like the mountains.', 'I like the beach because it’s beautiful.']
};

/* ===== Learn: Point & Say ===== */
const WORDS = [
  {pic:'plane', word:'plane'},
  {pic:'hotel', word:'hotel'},
  {pic:'beach', word:'beach'},
  {pic:'luggage', word:'luggage'},
  {pic:'ticket', word:'ticket'},
  {pic:'map', word:'map'}
];
const POINT_SAY = {
  steps: [
    'Work with a partner.',
    'Partner A points to a picture.',
    'Partner B says the word. Example: "plane".',
    'Switch roles. Do all six words.'
  ]
};
const PIC_QUIZ = [
  {pic:'luggage', options:['map', 'luggage', 'ticket'], correct:1},
  {pic:'hotel', options:['hotel', 'beach', 'plane'], correct:0},
  {pic:'map', options:['ticket', 'plane', 'map'], correct:2},
  {pic:'ticket', options:['ticket', 'hotel', 'luggage'], correct:0}
];

/* ===== Learn: Grammar Support ===== */
const PATTERN1 = [
  {pic:'japan', say:'I want to visit Japan.'},
  {pic:'chiangmai', say:'I want to travel to Chiang Mai.'},
  {pic:'singapore', say:'I want to go to Singapore.'}
];
const VISIT_RULE = {
  good: ['I want to visit Japan.', 'I want to travel to Japan.'],
  bad: 'I want to visit to Japan.',
  note: 'Visit has no "to." Travel needs "to."'
};
const PATTERN2 = [
  {pic:'plane', label:'plane', say:'I want to go by plane.'},
  {pic:'train', label:'train', say:'I want to go by train.'},
  {pic:'bus', label:'bus', say:'I want to travel by bus.'},
  {pic:'car', label:'car', say:'I want to travel by car.'}
];
const PATTERN3 = [
  {main:'I want to visit Japan', because:'I love Japanese food', say:'I want to visit Japan because I love Japanese food.'},
  {main:'I want to go to Phuket', because:'the beaches are beautiful', say:'I want to go to Phuket because the beaches are beautiful.'},
  {main:'I want to visit Chiang Mai', because:'I like the mountains', say:'I want to visit Chiang Mai because I like the mountains.'}
];
const FIX_FRAME = [
  {wrong:'I want to visit to Japan.', options:['I want to visit Japan.', 'I want to visiting Japan.', 'I want visit to Japan.'], correct:0},
  {wrong:'I want to go in plane.', options:['I want to go with plane.', 'I want to go by plane.', 'I want to go at plane.'], correct:1},
  {wrong:'I want to go to Phuket because beautiful.', options:['I want to go to Phuket because it’s beautiful.', 'I want to go to Phuket because of beautiful.', 'I want to go to Phuket beautiful because.'], correct:0}
];

/* ===== Practice: Guided Speaking and Because Bridge ===== */
const PLAN = {
  frames: [
    {key:'dest', label:'Destination', frame:'I want to visit ___.'},
    {key:'trans', label:'Transportation', frame:'I want to go by ___.'},
    {key:'stay', label:'Accommodation', frame:'I want to stay at a ___.'},
    {key:'why', label:'Reason', frame:'I want to go there because ___.'}
  ],
  dest: [
    {pic:'phuket', word:'Phuket'}, {pic:'chiangmai', word:'Chiang Mai'}, {pic:'bangkok', word:'Bangkok'},
    {pic:'japan', word:'Japan'}, {pic:'singapore', word:'Singapore'}, {pic:'korea', word:'South Korea'}
  ],
  trans: ['plane', 'train', 'bus', 'car'],
  stay: ['hotel', 'resort'],
  why: ['It’s beautiful.', 'I love the food.', 'I like shopping.', 'I want to relax.', 'I like nature.'],
  model: ['I want to visit Japan.', 'I want to go by plane.', 'I want to stay at a hotel because I want to explore the city.']
};
const PLAN_STEPS = ['Choose one from each box.', 'Say your plan.', 'Share it with a partner.'];
/* "It's beautiful." becomes "it's beautiful" after because. */
const becauseText = r => { const t = r.replace(/\.$/, ''); return /^I\b/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1); };

/* ===== Practice: Listening, Booking a Vacation ===== */
const BOOKING = {
  title:'Booking a Vacation',
  lines: [
    {who:'A', text:'Hello! Welcome to Sunny Travel. How can I help you?'},
    {who:'B', text:'I want to book a vacation.'},
    {who:'A', text:'Where do you want to go?'},
    {who:'B', text:'I want to visit Japan.'},
    {who:'A', text:'How do you want to travel?'},
    {who:'B', text:'I want to go by plane.'},
    {who:'A', text:'How long do you want to stay?'},
    {who:'B', text:'Seven days.'},
    {who:'A', text:'Great! Have a nice trip!'}
  ],
  tasks: [
    {q:'1. Where does the customer want to go?', options:['Japan', 'Chiang Mai'], correct:0},
    {q:'2. How will the customer travel?', options:['Plane', 'Bus'], correct:0},
    {q:'3. How many days will the customer stay?', options:['Three days', 'Seven days'], correct:1}
  ]
};
const VOICE = {A:{pitch:1.15}, B:{pitch:0.8}};

/* ===== Model It: AVOID vs DO THIS ===== */
const MODEL_IT = {
  avoid: [
    {who:'A', text:'Where do you want to go?'},
    {who:'B', text:'Japan.'},
    {who:'A', text:'How do you want to travel?'},
    {who:'B', text:'Plane.'}
  ],
  good: [
    {who:'A', text:'Where do you want to go?'},
    {who:'B', text:'I want to visit Japan because I love the food.'},
    {who:'A', text:'How do you want to travel?'},
    {who:'B', text:'I want to go by plane. How about you?'}
  ],
  cues: [
    {head:'Place', text:'I want to visit Japan.'},
    {head:'Travel', text:'I want to go by plane.'},
    {head:'Reason', text:'because I love the food.'},
    {head:'Ask back', text:'How about you?'}
  ],
  pick: {q:'Which talk is clearer and more interesting?', options:['Talk 1: AVOID', 'Talk 2: DO THIS'], correct:1}
};

/* ===== Communicate: Dream Vacation Agent Mingle ===== */
const MINGLE = {
  mission: 'You are a travel agent. Find the dream vacations of four classmates.',
  questions: [
    {q:'Where do you want to go?', frame:'I want to visit ___.'},
    {q:'How do you want to travel?', frame:'I want to go by ___.'},
    {q:'Why do you want to go there?', frame:'I want to go there because ___.'}
  ],
  steps: [
    {ic:'find', head:'Find', text:'A classmate. Stand up.'},
    {ic:'ask', head:'Ask', text:'Three questions. Listen.'},
    {ic:'write', head:'Write', text:'Name, place, travel, reason'},
    {ic:'thanks', head:'Say', text:'"Have a great trip!"'},
    {ic:'move', head:'Move', text:'Find a new classmate'}
  ],
  demo: [
    {who:'A', text:'Where do you want to go?'},
    {who:'B', text:'I want to visit Japan.'},
    {who:'A', text:'How do you want to travel?'},
    {who:'B', text:'I want to go by plane.'},
    {who:'A', text:'Why do you want to go there?'},
    {who:'B', text:'I want to go there because I love the food.'},
    {who:'A', text:'Have a great trip!'}
  ],
  columns: ['Classmate’s name', 'Destination', 'Transportation', 'Reason']
};
const SAFETY_NET = [
  {ic:'ask', head:'Question', say:'Where do you want to travel for vacation?'},
  {ic:'plane', head:'Answer', say:'I want to visit ___.'},
  {ic:'bus', head:'Transportation', say:'I want to go by ___.'},
  {ic:'bridge', head:'Because Bridge', say:'I want to go there because ___.'},
  {ic:'back', head:'Return', say:'Where do you want to go?'},
  {ic:'thanks', head:'Close', say:'Have a great trip!'}
];
const MINGLE_HELP = ['Can you say that again, please?', 'Slowly, please.', 'Me too!', 'Really?', 'Thank you!'];


/* ===== Added 2026-12-09: new class games so the lesson is not the same as other units =====
   Words: What's Missing? Grammar: Travel Slot Machine. Communicate: Travel Agency (agents and customers
   with secret customer cards, timed rounds). The Beach or Mountain choice, Because Bridge, travel plan
   builder, booking listening and Model It are the same as before.
   The old lesson is backed up in _deliverables/EFC-Activity-Variety-Backups-2026-12-09/unit-8-before. */
const SLOT_REELS = [
  {label:'Where', opts: PLAN.dest.map(d => d.word), line:'I want to visit {v}.'},
  {label:'How', opts: PLAN.trans, line:'I want to go by {v}.'},
  {label:'Why', opts: PLAN.why.map(becauseText), line:'I want to go there because {v}.'}
];
const SLOT_STEPS = ['Spin the machine.', 'Say the three sentences. Say them again with your own words.', 'Is it true for you? Tell your partner: "Me too!" or "Not me."'];
const WISH_CARDS = [
  {pic:'japan', word:'Japan | by plane | because I love the food'},
  {pic:'phuket', word:'Phuket | by bus | because I want to relax'},
  {pic:'chiangmai', word:'Chiang Mai | by car | because I like nature'},
  {pic:'bangkok', word:'Bangkok | by train | because I like shopping'},
  {pic:'singapore', word:'Singapore | by plane | because it’s beautiful'},
  {pic:'korea', word:'South Korea | by plane | because I love the food'}
];
const AGENCY = {
  mission: 'Welcome to Sunny Travel! Agents book dream vacations for customers.',
  steps: [
    'Half of the class are travel agents. Sit at your desk.',
    'The other half are customers. Get a secret customer card. Hold the card to see it.',
    'Agent: ask the three questions. Write the booking.',
    'Customer: answer with your card. Do not read the card out loud.',
    'Agent: say "Have a great trip!" Customers move to a new agent. Then switch jobs.'
  ]
};
const AGENCY_SECS = 150;
const AGENCY_ROUNDS = [
  {q:'Group B: you are customers.', a:'Get your card. Group A: you are agents. Ask three questions.', mute:true},
  {q:'Customers: find a new agent.', a:'Agents: ask the same three questions. Write the booking.', mute:true},
  {q:'Switch jobs! Group A: you are customers.', a:'Get a new card. Group B: you are agents.', mute:true},
  {q:'Customers: find a new agent.', a:'Agents: say "Have a great trip!"', mute:true}
];

/* ===== Reflect and Assess ===== */
const FEEDBACK = {
  steps: [
    'Tell your partner your dream vacation. Use your four sentences.',
    'Your partner gives you 1 Star and 1 Wish.',
    'Then change roles.'
  ],
  star: ['You clearly said your destination.', 'You gave a reason using because.'],
  wish: ['Try to speak more clearly.']
};
const CAN_DO = [
  'I can name six travel words.',
  'I can say where I want to travel.',
  'I can say how I want to travel.',
  'I can give a reason with because.',
  'I can talk about vacation plans.'
];
const SCALE = [
  {v:1, label:'Not yet'},
  {v:2, label:'Almost'},
  {v:3, label:'Yes!'}
];
const EXTRA = {
  note:'Practice more at home: say your dream vacation to a friend. Tap the button to open the unit assignment.',
  label:'Open the assignment',
  href:'../../../assignments/comm-u8-free-time-report/index.html'
};
const EXIT_CFG = {
  outcome: 'I can talk about my dream vacation.',
  words: ['Travel word 1', 'Travel word 2'],
  sentence: {a:'I want to travel to', b:'because'}
};
