/* ===================== UNIT 4 CONTENT DATA, MY SCHOOL =====================
   English for Communication, Unit 4. A 2 hour, speaking-first lesson for A1 and A2.
   Rebuilt 2026-12-13: "Places Around Campus and Giving Directions". One-screen slides, same engine
   as the other units. The version before this (to, in, at, on and the Campus Tour) is backed up in
   _deliverables/EFC-Unit4-backup-2026-12-13-before-directions/.
   Reordered the same day: one story (Nok is new, you help Nok), one step at a time, and nothing is
   used before it is taught. Lesson (minutes): Start 10, Places 15, Where 14, How 14, Listen 8,
   Practice 30, Our Map (final group task) 24, Reflect 5 = 120.
   The campus on the slides is an imaginary school, so every route is always correct. Students draw
   PKRU or their own imaginary school for the final task.
   American English, A1 wording, no dashes. */

const SECTION_META = [
  {key:'cover', label:'Cover'},
  {key:'s1', label:'Warm-Up: Spot the Difference'},
  {key:'s2', label:'Places Around Campus'},
  {key:'s3', label:'Asking for Directions'},
  {key:'s4', label:'Giving Directions'},
  {key:'s5', label:'Listening: Nok and Ben'},
  {key:'s5b', label:'Model It'},
  {key:'s6', label:'Our School Map'},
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

/* The five learning outcomes. The same five are on the self-check. */
const LESSON_OBJECTIVES = [
  'Name six or more places on campus.',
  'Ask where a place is.',
  'Understand direction words.',
  'Give simple directions.',
  'Make a school map and use it to help a visitor.'
];
const LESSON_GOAL = 'At the end, your group draws a school map and guides a visitor.';

const PIC = {
  library:   {file:'efc-u4-library.jpg',  alt:'Students reading in a library with many books'},
  cafeteria: {file:'efc-u4-canteen.jpg',  alt:'Students eating lunch at tables in a cafeteria'},
  classroom: {file:'efc-u4-classes.jpg',  alt:'A classroom building with open walkways'},
  main:      {file:'efc-u4-mgmt.jpg',     alt:'A tall main building with a glass front'},
  office:    {file:'efc-u4-office-desk.jpg', alt:'A student talks to a staff member at the desk of a university office'},
  parking:   {file:'efc-u4-parking.jpg',  alt:'A parking lot with cars and motorcycles'},
  field:     {file:'efc-u4-field.jpg',    alt:'A sports field and running track'},
  restroom:  {file:'efc-u4-restroom.jpg', alt:'A restroom sign next to the doors and sinks of a restroom'},
  cover:     {file:'efc-u4-cover.jpg',    alt:'Students walking on campus'}
};

/* ===================== THE STORY AND WARM UP ===================== */
const PATH_STEPS = [
  {n:'1', word:'Places',    ask:'What places are here?'},
  {n:'2', word:'Where?',    ask:'Where is it?'},
  {n:'3', word:'How?',      ask:'How can I get there?'},
  {n:'4', word:'Practice',  ask:'Now you help me.'},
  {n:'5', word:'Your map',  ask:'Show your school.'}
];
/* The talk students can do at the end. Everything in the lesson builds it, one step at a time. */
const GOAL_TALK = [
  {who:'A', text:'Excuse me, where is the library?'},
  {who:'B', text:'It’s opposite the cafeteria.'},
  {who:'A', text:'How can I get there?'},
  {who:'B', text:'Go straight. Cross the road. It’s on your left.'},
  {who:'A', text:'Thank you!'},
  {who:'B', text:'You’re welcome.'}
];
/* After each step the class adds it to what they can already say. */
const LADDER = [
  {step:'1', word:'Places', lines:[{who:'N', text:'library, cafeteria, classroom, office'}], try:'Point at the map. Your partner says the place.'},
  {step:'2', word:'Where?', lines:[{who:'A', text:'Excuse me, where is the library?'}, {who:'B', text:'It’s opposite the cafeteria.'}], try:'Ask your partner about two places.'},
  {step:'3', word:'How?',   lines:[{who:'A', text:'How can I get there?'}, {who:'B', text:'Go straight. Cross the road. It’s on your left.'}], try:'Choose one place. Ask the way. Your partner says it.'}
];
/* Spot the difference: two pictures of the campus. Picture B has six changes (map-art.js).
   x and y are on the 900 x 640 board. */
const SPOT = [
  /* place + dx/dy: where the change is, from the top middle of that building */
  {key:'flag',     place:'main',      dx:12, dy:7,  say:'Look at the main building. The flag is not there.'},
  {key:'sign',     place:'library',   dx:0,  dy:30, say:'Look at the library. The book sign is not there.'},
  {key:'awning',   place:'cafeteria', dx:0,  dy:54, say:'Look at the cafeteria. It is blue now.'},
  {key:'roof',     place:'office',    dx:0,  dy:20, say:'Look at the office. The roof is red now.'},
  {key:'car',      place:'parking',   dx:46, dy:28, say:'Look at the parking lot. One car is not there.'},
  {key:'fountain', x:72, y:545,                     say:'The fountain is not there.'}
];

/* ===================== PLACES ===================== */
const PLACES = [
  {key:'library',   word:'library',       clue:'You read books here.'},
  {key:'classroom', word:'classroom',     clue:'You study with your class here.'},
  {key:'cafeteria', word:'cafeteria',     clue:'You eat lunch here.'},
  {key:'main',      word:'main building', clue:'It is the big building at our school.'},
  {key:'office',    word:'office',        clue:'You ask for help with papers here.'},
  {key:'parking',   word:'parking lot',   clue:'You park your motorcycle here.'},
  {key:'field',     word:'sports field',  clue:'You play soccer here.'},
  {key:'restroom',  word:'restroom',      clue:'You wash your hands here.'}
];
const place = k => PLACES.find(p => p.key === k);

/* ===================== THE CAMPUS MAP (imaginary school) =====================
   Units are on a 900 x 640 board. The Main Gate is at the bottom. You walk up. */
const MAP = {
  w:900, h:640,
  roads:[
    {x:40,  y:180, w:820, h:55},   /* second road */
    {x:40,  y:410, w:820, h:55},   /* first road */
    {x:420, y:235, w:60,  h:405}   /* main road from the gate */
  ],
  places:{
    main:      {x:110, y:25,  w:255, h:140},
    classroom: {x:375, y:25,  w:150, h:140},
    field:     {x:545, y:25,  w:305, h:140},
    library:   {x:130, y:255, w:270, h:140},
    cafeteria: {x:500, y:255, w:180, h:140},
    restroom:  {x:695, y:255, w:155, h:140},
    parking:   {x:130, y:478, w:270, h:130},
    office:    {x:500, y:478, w:270, h:130}
  },
  start:{x:450, y:600, turn:0}
};
/* More schools, for variety. Same roads and Main Gate, so the directions work the same way.
   Each school only says which spot every place moves to (place: spot). */
const SCHOOLS = {
  beach:{name:'Beach School', at:{library:'main', cafeteria:'classroom', main:'field', field:'library', restroom:'cafeteria', classroom:'restroom', office:'parking', parking:'office'}},
  hill: {name:'Hill School',  at:{office:'main', restroom:'classroom', parking:'field', main:'library', classroom:'cafeteria', cafeteria:'restroom', library:'parking', field:'office'}}
};
const placesAt = school => school ? Object.fromEntries(Object.entries(SCHOOLS[school].at).map(([k, spot]) => [k, MAP.places[spot]])) : MAP.places;

/* Routes from the Main Gate. Each step: [sentence, x, y, turn]. turn 0 = up, 90 = right, 270 = left. */
const ROUTES = {
  parking:   [['Go straight.', 450, 545, 0], ['The parking lot is on your left.', 450, 545, 0]],
  office:    [['Go straight.', 450, 545, 0], ['The office is on your right.', 450, 545, 0]],
  library:   [['Go straight.', 450, 500, 0], ['Cross the road.', 450, 360, 0], ['The library is on your left.', 450, 325, 0]],
  cafeteria: [['Go straight.', 450, 500, 0], ['Cross the road.', 450, 360, 0], ['The cafeteria is on your right.', 450, 325, 0]],
  restroom:  [['Go straight.', 450, 437, 0], ['Turn right.', 450, 437, 90], ['Walk past the cafeteria.', 772, 437, 90], ['The restroom is on your left.', 772, 437, 90]],
  classroom: [['Go straight.', 450, 500, 0], ['Cross the road.', 450, 385, 0], ['Walk past the library.', 450, 262, 0], ['Cross the road.', 450, 185, 0], ['The classroom is in front of you.', 450, 185, 0]],
  main:      [['Go straight.', 450, 500, 0], ['Cross the road.', 450, 385, 0], ['Walk past the library.', 450, 207, 0], ['Turn left.', 450, 207, 270], ['The main building is on your right.', 240, 207, 270]],
  field:     [['Go straight.', 450, 500, 0], ['Cross the road.', 450, 385, 0], ['Walk past the cafeteria.', 450, 207, 0], ['Turn right.', 450, 207, 90], ['The sports field is on your left.', 695, 207, 90]]
};

/* ===================== ASK ===================== */
const TWO_QUESTIONS = [
  {head:'WHERE IS IT?', ask:'Excuse me, where is the library?', answer:'It’s opposite the cafeteria.', note:'You want the place.', mode:'spot'},
  {head:'HOW DO I GET THERE?', ask:'How can I get to the library?', answer:'Go straight and cross the road.', note:'You want the way.', mode:'path'}
];
/* Only "where" questions here. "How can I get to ...?" comes after this part. */
const ASK_LINES = [
  {q:'Excuse me, where is the library?',      a:'It’s opposite the cafeteria.'},
  {q:'Excuse me, where is the restroom?',     a:'It’s next to the cafeteria.'},
  {q:'Where is the main building?',           a:'It’s opposite the library.'},
  {q:'Is it far from here?',                  a:'No, it’s not far.'}
];
const POLITE = ['Excuse me.', 'Thank you!', 'You’re welcome.'];
/* show: which places light up on the map */
const LOCATION = [
  {say:'The restroom is next to the cafeteria.',                     word:'next to',     show:['restroom','cafeteria']},
  {say:'The library is opposite the cafeteria.',                     word:'opposite',    show:['library','cafeteria']},
  {say:'The main building is opposite the library.',                 word:'opposite',    show:['main','library']},
  {say:'The cafeteria is between the library and the restroom.',     word:'between',     show:['cafeteria','library','restroom'], extra:true},
  {say:'The office is across from the parking lot.',                 word:'across from', show:['office','parking'], extra:true}
];
const WHERE_QUIZ = [
  {q:'Where is the restroom?',      options:['It’s next to the cafeteria.', 'It’s next to the library.'], correct:0},
  {q:'Where is the main building?', options:['It’s opposite the office.', 'It’s opposite the library.'], correct:1},
  {q:'Where is the classroom?',     options:['It’s next to the main building.', 'It’s next to the office.'], correct:0},
  {q:'Where is the parking lot?',   options:['It’s next to the sports field.', 'It’s opposite the office.'], correct:1}
];
const SORT_BUCKETS = ['Where is it?', 'How can I get there?'];
const SORT_ITEMS = [
  {id:'k1', text:'It’s next to the cafeteria.',              ans:'Where is it?'},
  {id:'k2', text:'Go straight and turn left.',               ans:'How can I get there?'},
  {id:'k3', text:'It’s opposite the library.',               ans:'Where is it?'},
  {id:'k4', text:'Cross the road. Walk past the library.',   ans:'How can I get there?'},
  {id:'k5', text:'It’s between the library and the restroom.', ans:'Where is it?'},
  {id:'k6', text:'Turn right. Walk past the cafeteria.',     ans:'How can I get there?'}
];

/* ===================== GIVE DIRECTIONS ===================== */
const WORDS = [
  {ic:'up',    say:'Go straight.'},
  {ic:'left',  say:'Turn left.'},
  {ic:'right', say:'Turn right.'},
  {ic:'past',  say:'Walk past the library.'},
  {ic:'cross', say:'Cross the road.'},
  {ic:'onl',   say:'It’s on your left.'},
  {ic:'onr',   say:'It’s on your right.'},
  {ic:'front', say:'It’s in front of you.'}
];
/* Listen and show: students stay in their seats and show each command with a hand. */
const COMMANDS = [
  {ic:'up',    say:'Go straight.'},
  {ic:'left',  say:'Turn left.'},
  {ic:'right', say:'Turn right.'},
  {ic:'stop',  say:'Stop.'}
];
const SHOW_STEPS = [
  'Stay in your seat.',
  'Listen.',
  'Show the way with your hand.',
  'Look at the arrow. Were you right?'
];
const SAY_WAY = [
  {key:'classroom', frame:['Go ___.', '___ the road.', 'Walk past the ___.', 'Cross the road.', 'The classroom is in ___ of you.']},
  {key:'field',     frame:['Go straight and cross the road.', 'Walk past the ___.', 'Turn ___.', 'Go straight.', 'The sports field is on your ___.']}
];
const FIND_ROUNDS = 5;

/* ===================== LISTENING: NOK (visitor) AND BEN (guide) ===================== */
const TALKS = [
  {
    key:'campus', name:'Nok and Ben',
    lines:[
      {who:'A', text:'Excuse me. How can I get to the main building?'},
      {who:'B', text:'Go straight and cross the road.'},
      {who:'B', text:'Walk past the library. Then turn left.'},
      {who:'B', text:'The main building is on your right.'},
      {who:'A', text:'Is it far from here?'},
      {who:'B', text:'No, it’s not far.'},
      {who:'A', text:'Thank you!'},
      {who:'B', text:'You’re welcome.'}
    ],
    tasks: [
      {q:'1. Where does Nok want to go?', options:['The library', 'The main building'], correct:1},
      {q:'2. What does Nok walk past?', options:['The library', 'The cafeteria'], correct:0},
      {q:'3. Which way does Nok turn?', options:['Right', 'Left'], correct:1},
      {q:'4. Is it far?', options:['No, it’s not far.', 'Yes, it’s very far.'], correct:0}
    ]
  }
];
const VOICE = {A:{pitch:1.15}, B:{pitch:0.8}};

const MODEL_IT = {
  avoid: [
    {who:'A', text:'Library?'},
    {who:'B', text:'There.'},
    {who:'A', text:'Where?'},
    {who:'B', text:'Go. Go.'}
  ],
  good: [
    {who:'A', text:'Excuse me, where is the library?'},
    {who:'B', text:'Go straight and cross the road. The library is on your left.'},
    {who:'A', text:'Is it far from here?'},
    {who:'B', text:'No, it’s not far.'}
  ]
};

/* ===================== PARTNERS: SECRET PLACE (practice for the final task) ===================== */
const SECRET_CARDS = [
  {label:'Partner A', places:['office','restroom','cafeteria']},
  {label:'Partner B', places:['main','classroom','parking']}
];
const SECRET_STEPS = [
  'Hold your button. Choose one secret place.',
  'Start at the Main Gate. Say the way.',
  'Do not say the name. Say: "It’s on your left."',
  'Your partner follows with a finger and says the place.',
  'Change roles.'
];
const SAFETY_NET = [
  'Can you say that again, please?',
  'Slowly, please.',
  'Do you mean the library?',
  'Sorry, I don’t know.'
];

/* ===================== FINAL GROUP TASK ===================== */
const TASK_STEPS = [
  'Work in a group of three or four.',
  'Draw a map of PKRU or your own school.',
  'Make one route for each person. Three routes or more.',
  'Visit another group. Then they visit you.'
];
const MAP_CHECK = [
  'A start: "You are here."',
  'Six places or more, with names',
  'Two roads or more',
  'Three routes or more'
];
const ROUTE_FRAMES = ['Go straight.', 'Turn left.  /  Turn right.', 'Walk past the ___.', 'Cross the road.', 'The ___ is on your ___.'];
const VISITOR_LINES = ['Excuse me, where is the ___?', 'How can I get to the ___?', 'Is it far from here?', 'Thank you!'];
const GUIDE_LINES = ['It’s next to the ___.', 'Go straight. Turn ___.', 'No, it’s not far.', 'You’re welcome.'];
const VISIT_STEPS = [
  'One guide, one visitor. The others listen and check.',
  'The visitor asks. The guide answers and does not point.',
  'The visitor follows with a finger and says the place.',
  'Next person. Everyone is a guide one time and a visitor one time.'
];
/* The same four points are on the peer checklist and on the teacher rubric. */
const PEER_CHECKLIST = [
  'The visitor asked a clear question.',
  'The guide used direction words correctly.',
  'The guide said where the place is.',
  'The visitor found the place.'
];

const SCALE = [
  {v:1, label:'Not yet'},
  {v:2, label:'Almost'},
  {v:3, label:'Yes!'}
];
const CAN_DO = [
  'I can name six or more places on campus.',
  'I can ask where a place is.',
  'I can understand direction words.',
  'I can give simple directions.',
  'I can use a map to help a visitor.'
];
const EXIT_CFG = {
  outcome:'I can ask for a place and give directions.'
};
