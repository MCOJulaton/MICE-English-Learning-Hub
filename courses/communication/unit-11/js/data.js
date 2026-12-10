/* ===================== UNIT 11 CONTENT DATA: DESIGN A HOME (GROUP PROJECT) =====================
   CEFR A1 to low A2, 120 minutes. Rebuilt 2026-12-10 as one-screen slides.
   Unit 10 was each student's own home. Unit 11 is the group's home:
     STYLE VOTE > WORDS > NEIGHBORHOOD > AGREE / DISAGREE > DESIGN MEETING > ROOMS AND FLOOR PLAN
     > LISTEN > HOME EXPO (final group presentation)
   The output and the 4 feedback lines are the same as before: choose a home together with
   15 coins and say its rooms and features, say where 2 or 3 rooms are, agree or disagree
   politely and give a reason, and everyone speaks (about 2 to 3 minutes).
   All student-facing English is short, American spelling, no dashes. */

const COURSE_META = {
  course: 'English for Communication',
  courseCode: 'communication',
  unit: 'Unit 11, Architecture: Design a Home',
  unitCode: 'unit-11'
};

const LESSON_OBJECTIVES = [
  'We choose our home together with 15 coins and say its rooms and features.',
  'We say where 2 or 3 rooms are.',
  'We agree or disagree politely and give a reason.',
  'Everyone speaks. Our talk is about 2 to 3 minutes.'
];
const LESSON_GOAL = 'At the end, your group shows your dream home to the class.';

const VOICE = {A:{pitch:1.15}, B:{pitch:0.8}};

const ART = 'comm-unit10/';
const PIC = {
  cover:   {file:ART + 'cover.jpg',        alt:'A modern home with warm lights'},
  modern:  {file:ART + 'modern-house.jpg', alt:'A modern house'},
  family:  {file:ART + 'family-house.jpg', alt:'A family house'},
  quiet:   {file:ART + 'quiet.jpg',        alt:'A quiet home'},
  near:    {file:ART + 'near.jpg',         alt:'A home near the city'},
  garden:  {file:ART + 'garden.jpg',       alt:'A garden'},
  balcony: {file:ART + 'balcony.jpg',      alt:'A balcony'},
  small:   {file:ART + 'small-house.jpg',  alt:'A small house'},
  beach:   {file:ART + 'beach-house.jpg',  alt:'A beach house'},
  living:  {file:ART + 'livingroom.jpg',   alt:'A living room with a sofa'},
  bed:     {file:ART + 'bedroom.jpg',      alt:'A bedroom with a bed'},
  aircon:  {file:'efc-u11/air-conditioner.jpg', alt:'An air conditioner on a wall'},
  map:     {file:ART + 'map.jpg',          alt:'A map'}
};

/* ===== Engage: Style Vote ===== */
const VOTES = [
  {id:'v1', a:{pic:'modern', name:'modern house'},   b:{pic:'family', name:'family house'}},
  {id:'v2', a:{pic:'quiet',  name:'quiet home'},     b:{pic:'near',   name:'home near the city'}},
  {id:'v3', a:{pic:'garden', name:'garden'},         b:{pic:'balcony',name:'balcony'}},
  {id:'v4', a:{pic:'small',  name:'small house'},    b:{pic:'beach',  name:'beach house'}}
];
const voteSay = name => `I like the ${name}.`;
const VOTE_STEPS = ['Look at the two pictures.', 'Your group votes. Tap a picture to count each hand.', 'Say: I like the ___ because ___.'];

/* ===== Words: design words ===== */
const DESIGN_WORDS = [
  {word:'sofa',            say:'There is a sofa.',                 pic:'living'},
  {word:'bed',             say:'There is a bed.',                  pic:'bed'},
  {word:'desk',            say:'There is a desk.',                 icon:'study'},
  {word:'air conditioner', say:'There is an air conditioner.',     pic:'aircon'},
  {word:'picture',         say:'There is a picture on the wall.',  icon:'frame'},
  {word:'floor plan',      say:'This is our floor plan.',          icon:'plan'}
];

/* ===== Words: where is it? ===== */
const PREPS = [
  {id:'in',      word:'in',          say:'The ball is in the box.'},
  {id:'on',      word:'on',          say:'The ball is on the box.'},
  {id:'next',    word:'next to',     say:'The ball is next to the box.'},
  {id:'between', word:'between',     say:'The ball is between the boxes.'},
  {id:'behind',  word:'behind',      say:'The ball is behind the box.'},
  {id:'front',   word:'in front of', say:'The ball is in front of the box.'}
];

/* Action game: students do it with their own things. prep = the picture that helps. */
const ACTIONS = [
  {say:'Put your pen on your book.',                  prep:'on'},
  {say:'Put your pen in your bag.',                   prep:'in'},
  {say:'Put your phone next to your book.',           prep:'next'},
  {say:'Put your pen between your book and your phone.', prep:'between'},
  {say:'Put your phone behind your bag.',             prep:'behind'},
  {say:'Put your book in front of your friend.',      prep:'front'},
  {say:'Put your pen next to your phone.',            prep:'next'},
  {say:'Put your book on your head.',                 prep:'on'},
  {say:'Put your phone in your book.',                prep:'in'},
  {say:'Sit between two friends.',                    prep:'between'}
];

/* ===== Neighborhood: the map ===== */
const PLACES = [
  {id:'park',        word:'park',          the:'the park'},
  {id:'coffee',      word:'coffee shop',   the:'the coffee shop'},
  {id:'bank',        word:'bank',          the:'the bank'},
  {id:'university',  word:'university',    the:'the university'},
  {id:'busstop',     word:'bus stop',      the:'the bus stop'},
  {id:'supermarket', word:'supermarket',   the:'the supermarket'},
  {id:'mall',        word:'shopping mall', the:'the shopping mall'},
  {id:'hospital',    word:'hospital',      the:'the hospital'}
];
const MAP_TOP = ['park', 'coffee', 'bank', 'university'];
const MAP_BOTTOM = ['busstop', 'supermarket', 'mall', 'hospital'];
const placeSay = p => `This is ${p.the}.`;
const MYSTERY = [
  {id:'coffee',      say:'I am between the park and the bank. Where am I?'},
  {id:'busstop',     say:'I am next to the supermarket and across from the park. Where am I?'},
  {id:'bank',        say:'I am next to the university and across from the shopping mall. Where am I?'},
  {id:'mall',        say:'I am between the supermarket and the hospital. Where am I?'},
  {id:'university',  say:'I am across from the hospital. Where am I?'},
  {id:'supermarket', say:'I am between the bus stop and the shopping mall. Where am I?'},
  {id:'park',        say:'I am next to the coffee shop and across from the bus stop. Where am I?'},
  {id:'hospital',    say:'I am next to the shopping mall and across from the university. Where am I?'}
];

/* ===== Because Bridge ===== */
const BECAUSE = [
  {pic:'garden',  say:'I want a garden because it is beautiful.'},
  {pic:'balcony', say:'I want a balcony because it is relaxing.'},
  {pic:'living',  say:'I want a living room because we watch TV together.'},
  {pic:'bed',     say:'I want one more bedroom because we want our own rooms.'}
];
const BECAUSE_STEPS = ['Tap a card. Listen.', 'Say it with a new reason.', 'Tell your group one thing you want and why.'];

/* ===== Agree and disagree ===== */
const AGREE_PHRASES = ['I agree.', 'Good idea!', 'Me too.'];
const DISAGREE_PHRASES = ['I don’t agree.', 'Sorry, I don’t think so.', 'How about a different idea?'];

/* Idea Dice. Die 1 = the idea. Die 2 = what you must do. */
const DICE_IDEAS = [
  {icon:'pool',    say:'Let us have a pool.',                      yes:'I agree. A pool is fun.',               no:'I don’t agree. A pool is expensive.',      new:'How about a garden?'},
  {icon:'garden',  say:'Let us have a garden.',                    yes:'I agree. A garden is beautiful.',       no:'I don’t agree. We do not have time.',      new:'How about a balcony?'},
  {icon:'study',   say:'Let us have a study room.',                yes:'Good idea! We study a lot.',            no:'I don’t agree. We study at the library.',  new:'How about a living room?'},
  {icon:'kitchen', say:'Let us have a big kitchen.',               yes:'Me too. I like cooking.',               no:'I don’t agree. We eat at the cafeteria.',  new:'How about a small kitchen?'},
  {icon:'balcony', say:'Let us have a balcony.',                   yes:'I agree. A balcony is relaxing.',       no:'I don’t agree. It is too hot.',            new:'How about an air conditioner?'},
  {icon:'near',    say:'Let us live near the university.',         yes:'Good idea! We can walk to class.',      no:'I don’t agree. It is expensive there.',    new:'How about a quiet home?'}
];
const DICE_DO = [
  {id:'yes', head:'Agree', text:'Say you agree. Say why.', say:'Agree and say why.'},
  {id:'no',  head:'Don’t agree', text:'Say you don’t agree. Say why.', say:'Do not agree. Say why.'},
  {id:'new', head:'New idea', text:'Give a different idea.', say:'Give a new idea.'}
];

/* ===== Design Meeting (one budget for the whole group) ===== */
const BUDGET_GROUP = 15;
const NUMBER_WORDS = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen'];
/* key = the home field it changes. max = how high a counter can go. */
const IDEAS = [
  {id:'bedroom',  icon:'bedroom',    label:'One more bedroom',  cost:1, key:'bedrooms',  max:4, reasons:['we want our own rooms', 'we are a big group']},
  {id:'bathroom', icon:'bathroom',   label:'One more bathroom', cost:1, key:'bathrooms', max:3, reasons:['we are busy in the morning', 'we have many friends']},
  {id:'kitchen',  icon:'kitchen',    label:'Big kitchen',       cost:2, key:'bigKitchen', want:'a big kitchen',          reasons:['we like cooking', 'we eat together']},
  {id:'near',     icon:'near',       label:'Near university',   cost:2, key:'near',       want:'a home near the university', reasons:['we can walk to class', 'it is easy']},
  {id:'living',   icon:'livingroom', label:'Living room',       cost:1, key:'livingroom', want:'a living room',          reasons:['we watch TV together', 'it is comfortable']},
  {id:'study',    icon:'study',      label:'Study room',        cost:1, key:'study',      want:'a study room',           reasons:['we study a lot', 'it is quiet']},
  {id:'balcony',  icon:'balcony',    label:'Balcony',           cost:1, key:'balcony',    want:'a balcony',              reasons:['we like fresh air', 'it is relaxing']},
  {id:'garden',   icon:'garden',     label:'Garden',            cost:2, key:'garden',     want:'a garden',               reasons:['it is beautiful', 'we like plants']},
  {id:'pool',     icon:'pool',       label:'Pool',              cost:3, key:'pool',       want:'a pool',                 reasons:['it is fun', 'we like swimming']}
];
const ideaWant = it => it.want || it.label.toLowerCase().replace('one more', 'one more');
const ideaSay = (it, r) => `I want ${it.want || it.label.toLowerCase()} because ${r}.`;
const NO_REASONS = [
  'I don’t agree. It costs too many coins.',
  'I don’t agree. We do not need it.',
  'I don’t agree. How about a different idea?'
];
const MEETING_RULES = [
  'Take turns. One student chooses one idea and says why.',
  'The group says: I agree, or I don’t agree. Say why.',
  'Agree: buy it. Don’t agree: do not buy it.'
];
const costSay = n => n === 1 ? 'Our home costs one coin.' : `Our home costs ${NUMBER_WORDS[n]} coins.`;

/* ===== Our four rooms (furniture). The 4-room template from the lesson plan. ===== */
const THINGS = {
  sofa:     {icon:'sofa',     one:'There is a sofa.',              two:'There are two sofas.'},
  tv:       {icon:'tv',       one:'There is a TV.',                two:'There are two TVs.'},
  table:    {icon:'table',    one:'There is a table.',             two:'There are two tables.'},
  chair:    {icon:'chair',    one:'There is a chair.',             two:'There are two chairs.'},
  lamp:     {icon:'lamp',     one:'There is a lamp.',              two:'There are two lamps.'},
  plant:    {icon:'plant',    one:'There is a plant.',             two:'There are two plants.'},
  picture:  {icon:'frame',    one:'There is a picture on the wall.', two:'There are two pictures on the wall.'},
  aircon:   {icon:'aircon',   one:'There is an air conditioner.',  two:'There are two air conditioners.'},
  bed:      {icon:'bed',      one:'There is a bed.',               two:'There are two beds.'},
  wardrobe: {icon:'wardrobe', one:'There is a wardrobe.',          two:'There are two wardrobes.'},
  mirror:   {icon:'mirror',   one:'There is a mirror.',            two:'There are two mirrors.'},
  stove:    {icon:'stove',    one:'There is a stove.',             two:'There are two stoves.'},
  fridge:   {icon:'fridge',   one:'There is a fridge.',            two:'There are two fridges.'},
  sink:     {icon:'sink',     one:'There is a sink.',              two:'There are two sinks.'},
  desk:     {icon:'study',    one:'There is a desk.',              two:'There are two desks.'}
};
const THING_NAMES = {sofa:'sofa', tv:'TV', table:'table', chair:'chair', lamp:'lamp', plant:'plant', picture:'picture', aircon:'air conditioner', bed:'bed', wardrobe:'wardrobe', mirror:'mirror', stove:'stove', fridge:'fridge', sink:'sink', desk:'desk'};
const FOUR_ROOMS = [
  {id:'livingroom', word:'living room', look:'Look at the living room.', need:'livingroom', things:['sofa','tv','table','lamp','plant','picture','aircon']},
  {id:'bedroom',    word:'bedroom',     look:'Look at the bedroom.',     things:['bed','wardrobe','mirror','lamp','aircon','picture']},
  {id:'kitchen',    word:'kitchen',     look:'Look at the kitchen.',     things:['stove','fridge','sink','table','chair']},
  {id:'study',      word:'study room',  look:'Look at the study room.',  need:'study', things:['desk','chair','lamp','plant','picture','aircon']}
];

/* ===== Floor plan: three places on top, a hall, three places below. ===== */
const PLAN_ROOMS = [
  {id:'bedroom',    word:'bedroom',     the:'the bedroom',     has:h => true},
  {id:'bathroom',   word:'bathroom',    the:'the bathroom',    has:h => true},
  {id:'kitchen',    word:'kitchen',     the:'the kitchen',     has:h => true},
  {id:'livingroom', word:'living room', the:'the living room', has:h => !!h.livingroom},
  {id:'study',      word:'study room',  the:'the study room',  has:h => !!h.study},
  {id:'balcony',    word:'balcony',     the:'the balcony',     has:h => !!h.balcony}
];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const roomThe = id => PLAN_ROOMS.find(r => r.id === id).the;
const nextSay = (a, b) => `${cap(roomThe(a))} is next to ${roomThe(b)}.`;
const acrossSay = (a, b) => `${cap(roomThe(a))} is across from ${roomThe(b)}.`;
const betweenSay = (m, a, b) => `${cap(roomThe(m))} is between ${roomThe(a)} and ${roomThe(b)}.`;

/* ===== Listening: the designer pitch ===== */
const PITCH = {
  title: 'A Designer’s Pitch',
  lines: [
    'Hello. Welcome to our home.',
    'There are two bedrooms and one bathroom.',
    'In the living room, there is a big sofa.',
    'The living room is between the bedroom and the kitchen.',
    'The study room is across from the bedroom.',
    'There is a desk and a lamp in the study room.',
    'The bathroom is next to the study room.',
    'The balcony is across from the kitchen.',
    'We want this home because it is comfortable.',
    'Thank you.'
  ],
  tasks: [
    {q:'How many bedrooms are there?',     options:['One', 'Two', 'Three'],                                   correct:1},
    {q:'Where is the big sofa?',           options:['In the bedroom', 'In the living room', 'In the study room'], correct:1},
    {q:'What is in the study room?',       options:['A bed and a TV', 'A sofa and a table', 'A desk and a lamp'], correct:2},
    {q:'Why do they want this home?',      options:['It is cheap.', 'It is comfortable.', 'It is near.'],     correct:1}
  ]
};
/* Build what you hear. test() gets a function pos(id) that returns the place 0 to 5, or -1. */
const sameRow = (a, b) => a >= 0 && b >= 0 && Math.floor(a / 3) === Math.floor(b / 3);
const isNext = (a, b) => sameRow(a, b) && Math.abs(a - b) === 1;
const isAcross = (a, b) => a >= 0 && b >= 0 && Math.abs(a - b) === 3;
const BUILD_ROOMS = ['bedroom', 'living room', 'kitchen', 'study room', 'bathroom', 'balcony'];
const BUILD_CLUES = [
  {say:'The living room is between the bedroom and the kitchen.', test:p => isNext(p('living room'), p('bedroom')) && isNext(p('living room'), p('kitchen'))},
  {say:'The study room is across from the bedroom.',              test:p => isAcross(p('study room'), p('bedroom'))},
  {say:'The bathroom is next to the study room.',                 test:p => isNext(p('bathroom'), p('study room'))},
  {say:'The balcony is across from the kitchen.',                 test:p => isAcross(p('balcony'), p('kitchen'))}
];

/* ===== Model It ===== */
const MODEL_LABELS = {A:'Student', B:'Student'};
const MODEL_IT = {
  avoid: [
    {who:'A', text:'Um. Home.'},
    {who:'A', text:'Kitchen. Sofa.'},
    {who:'A', text:'OK. Finish.'}
  ],
  good: [
    {who:'B', text:'Welcome to our home!'},
    {who:'B', text:'In the living room, there is a big sofa.'},
    {who:'B', text:'The kitchen is next to the living room.'},
    {who:'B', text:'Thank you. Any questions?'}
  ],
  cues: [
    {head:'Eyes',  text:'Look at the class.'},
    {head:'Voice', text:'Speak slowly.'},
    {head:'Hand',  text:'Point at your floor plan.'}
  ]
};

/* ===== Script ===== */
const GROUP_REASONS = ['it is comfortable', 'it is beautiful', 'it is safe', 'it is quiet'];
const reasonSay = r => `We want this home because ${r}.`;
const REHEARSAL = [
  'We say the rooms and features. We use 15 coins or less.',
  'We say where 2 or 3 rooms are.',
  'We agree or disagree politely with a reason.',
  'Everyone says 2 sentences or more.'
];
const SCALE = [{v:3, label:'Yes!'}, {v:2, label:'Almost'}, {v:1, label:'Not yet'}];

/* ===== Safety Net, Expo, Feedback ===== */
const SAFETY_NET = [
  {ic:'wave',   head:'Start',    say:'Hello. This is our dream home.'},
  {ic:'ask',    head:'Ask',      say:'Where is the kitchen?'},
  {ic:'bridge', head:'Where',    say:'The kitchen is next to the ___.', ex:'The kitchen is next to the living room.'},
  {ic:'star',   head:'Agree',    say:'I agree.'},
  {ic:'back',   head:'Don’t agree', say:'I don’t agree because ___.', ex:'I don’t agree. We do not need it.'},
  {ic:'again',  head:'Help',     say:'Can you say that again, please?'},
  {ic:'thanks', head:'End',      say:'Thank you. Any questions?'}
];
const EXPO_STEPS = [
  'Show your floor plan.',
  'Everyone speaks. Look at the class.',
  'Listen to the other groups.',
  'Ask one question: Where is the ___?'
];
const AWARDS = [
  {id:'beautiful',   head:'Most beautiful home',   say:'I like it because it is beautiful.'},
  {id:'comfortable', head:'Most comfortable home', say:'I like it because it is comfortable.'},
  {id:'idea',        head:'Best idea',             say:'I like it because it is a good idea.'}
];
const FEEDBACK = {
  steps: ['Listen to another group.', 'Say 1 Star: one good thing.', 'Say 1 Wish: one thing to practice.'],
  star: ['Your floor plan is clear.', 'You said There is and There are.', 'You gave a good reason.'],
  wish: ['Please speak more slowly.', 'Please speak louder.', 'Please look at the class.']
};

const CAN_DO = [
  'I can say the rooms and things in our home.',
  'I can say where a room is.',
  'I can agree or disagree and say why.',
  'I can speak in our group talk.'
];

/* Exit ticket: 2 questions tied to the output, a confidence rating, and an optional note. */
const EXIT_CFG = {
  outcome: 'I can plan a home with my group, say where the rooms are, and agree or disagree politely.',
  questions: [
    {q:'Which sentence tells where the kitchen is?', options:['The kitchen next living room.', 'The kitchen is in next.', 'The kitchen is next to the living room.'], correct:2},
    {q:'You disagree politely with your group. What do you say?', options:['No!', 'I don’t agree. How about a smaller kitchen?', 'That is bad.'], correct:1}
  ]
};

/* The home as short spoken sentences. */
function homeLines(h){
  const out = [];
  out.push(h.bedrooms === 1 ? 'It has one bedroom.' : `It has ${NUMBER_WORDS[h.bedrooms]} bedrooms.`);
  out.push(h.bathrooms === 1 ? 'It has one bathroom.' : `It has ${NUMBER_WORDS[h.bathrooms]} bathrooms.`);
  out.push(h.bigKitchen ? 'It has a big kitchen.' : 'It has a small kitchen.');
  if(h.livingroom) out.push('It has a living room.');
  if(h.study) out.push('It has a study room.');
  if(h.balcony) out.push('It has a balcony.');
  if(h.garden) out.push('It has a garden.');
  if(h.pool) out.push('It has a pool.');
  if(h.near) out.push('It is near our university.');
  return out;
}
