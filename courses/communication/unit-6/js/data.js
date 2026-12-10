/* ===================== UNIT 6 CONTENT DATA, FOOD AND EATING =====================
   English for Communication, Unit 6. A 2 hour, speaking-first lesson for A1 (some A2).
   Rebuilt 2026-12-09 as one-screen slides (same engine as Units 1 to 5 and 7 to 9) with its own class
   games so it does not look like the other units. The OUTPUT is the same as before (OBE): order a meal
   politely in a group of 3 (two customers, one waiter), say the total and say it back, then do it for real
   in the graded real-restaurant video (assignments/comm-u6-roleplay, NOT changed).
   The five success criteria below are the SAME in the cover objectives and the self-check.
   Lesson (minutes): Engage 15 (Spicy, Sweet or Healthy), Learn 20 (six dining words, Odd One Out),
   Learn 10 (polite ordering, some and any, Cafe Shelf, prices), Practice 15 (Build your order, Because
   Bridge), Practice 15 (Listening: Ordering at the Campus Cafe, Model It), Communicate 30 (Cafe Rush,
   graded in the video), Reflect and Assess 15 (Peer Feedback, Exit Ticket) = 120.
   The old page (section console, Practice Lab, Food and Culture table) is backed up in
   _deliverables/EFC-Activity-Variety-Backups-2026-12-09/unit-6-before.
   Course note for the teacher: "some and any" is in the master plan but not in the graded criteria,
   so it is taught as a short support and is not marked.
   A1 American English, no dashes. Words and sentences have recorded voices (js/efc-voice.js). */

const SECTION_META = [
  {key:'cover', label:'Cover'},
  {key:'s1', label:'Engage: Spicy, Sweet or Healthy?'},
  {key:'s2', label:'Odd One Out: Dining Words'},
  {key:'s3', label:'Grammar Support: Polite Ordering'},
  {key:'s4', label:'Build Your Order and Because Bridge'},
  {key:'s5', label:'Listening: Ordering at the Campus Cafe'},
  {key:'s5b', label:'Model It'},
  {key:'s6', label:'Cafe Rush'},
  {key:'s7', label:'Peer Feedback: 1 Star and 1 Wish'},
  {key:'s8', label:'Self-Check'},
  {key:'exit', label:'Exit Ticket'},
  {key:'complete', label:'Complete'}
];

const COURSE_META = {
  course: 'English for Communication',
  courseCode: 'communication',
  unit: 'Unit 6, Cultural Studies: Food & Eating',
  unitCode: 'unit-6'
};

/* The same five criteria are used on the cover and in Check yourself. */
const LESSON_OBJECTIVES = [
  'Say what food you like and why: "I like ___ because ___."',
  'Order food and a drink politely: "I’d like ___, please."',
  'Answer the waiter: "Anything else?" "No, thank you."',
  'Ask for the bill: "Can I have the bill, please?"',
  'Say the total and say it back: "The total is ___ baht." "___ baht. Thank you."'
];
const LESSON_GOAL = 'At the end, you order a meal in a group of 3. Then you do it in a real restaurant.';

const ART = 'efc-u6/';
const PIC = {
  hero:       {file:'u6-hero.jpg',                 alt:'A group of friends sharing a meal at a table'},
  restaurant: {file:'u6-restaurant.jpg',           alt:'A server writing down a customer’s order'},
  friedrice:  {file:'efc-u7/fried-rice.jpg',       alt:'A plate of fried rice with a lime and cucumber'},
  noodles:    {file:'u6-noodles.jpg',              alt:'A bowl of noodles with chopsticks'},
  chicken:    {file:'u6-chicken.jpg',              alt:'A roasted chicken dish on a plate'},
  spicy:      {file:'efc-u7/local-food.jpg',       alt:'A bowl of spicy shrimp soup with chili'},
  sweet:      {file:'efc-u7/mango-sticky-rice.jpg',alt:'Sweet mango and sticky rice on a plate'},
  salad:      {file:'u6-salad.jpg',                alt:'A fresh green salad with lime'},
  fastfood:   {file:ART + 'fast-food.jpg',         alt:'Pizza and burgers on a table'},
  drinks:     {file:ART + 'drinks.jpg',            alt:'Four glasses of fruit juice'},
  paybill:    {file:ART + 'pay-bill.jpg',          alt:'A customer pays a cashier with a card'},
  cafeteria:  {file:'efc-u7/mall-restaurant.jpg',  alt:'A bright food court with tables and chairs'}
};

/* ===== Engage: Spicy, Sweet or Healthy? ===== */
const CHOICE = {
  steps: [
    'Look at the three foods.',
    'Choose the food you like most. Go to that corner.',
    'Tell a partner why. Use "because".'
  ],
  foods: [
    {pic:'spicy',   label:'Spicy',   say:'I like spicy food because it’s exciting.'},
    {pic:'sweet',   label:'Sweet',   say:'I like sweet food because it’s yummy.'},
    {pic:'salad',   label:'Healthy', say:'I like healthy food because it’s good for me.'}
  ],
  prompts: ['Do you like spicy food?', 'Which food do you like?', 'Why?'],
  answers: ['I like spicy food.', 'Me too!', 'Not me.']
};

/* ===== Learn: six dining words ===== */
const WORDS = [
  {pic:'friedrice', word:'meals',     ex:'I eat three meals a day.'},
  {pic:'spicy',     word:'spicy',     ex:'This soup is spicy.'},
  {pic:'salad',     word:'healthy',   ex:'A salad is healthy.'},
  {pic:'fastfood',  word:'fast food', ex:'I like fast food.'},
  {pic:'drinks',    word:'drinks',    ex:'I’d like a drink, please.'},
  {pic:'paybill',   word:'the bill',  ex:'Can I have the bill, please?'}
];
const POINT_SAY = {
  steps: [
    'Tap a picture. Hear the word and the sentence.',
    'Say the word. Say the sentence.',
    'Tell a partner: "I like ___." or "I don’t like ___."'
  ]
};
/* Odd One Out: tap the picture that does not belong. */
const ODD_ROUNDS = [
  {items:['friedrice', 'noodles', 'chicken', 'drinks'], odd:3, say:'Juice is a drink. The others are meals.'},
  {items:['sweet', 'spicy', 'friedrice', 'noodles'], odd:0, say:'Mango sticky rice is sweet. The others are not sweet.'},
  {items:['salad', 'fastfood', 'friedrice', 'sweet'], odd:0, say:'A salad is healthy. The others are not so healthy.'},
  {items:['paybill', 'friedrice', 'noodles', 'spicy'], odd:0, say:'You use a card to pay. The others are food.'}
];
const ODD_STEPS = ['Tap the picture that is different.', 'Hear why. Say the sentence.', 'Tell a partner: "I like ___." or "I don’t like ___."'];
const ODD_WORDS = {friedrice:'fried rice', noodles:'noodles', chicken:'chicken', drinks:'juice', sweet:'mango sticky rice', spicy:'tom yum soup', salad:'salad', fastfood:'pizza and burgers', paybill:'pay with a card'};
const PIC_QUIZ = [
  {pic:'drinks',   options:['drinks', 'meals', 'spicy'], correct:0},
  {pic:'paybill',  options:['the bill', 'fast food', 'healthy'], correct:0},
  {pic:'salad',    options:['spicy', 'healthy', 'drinks'], correct:1},
  {pic:'fastfood', options:['meals', 'the bill', 'fast food'], correct:2}
];

/* ===== Learn: Grammar Support ===== */
const ORDER_FRAMES = [
  {pic:'friedrice', head:'Order', frame:'I’d like ___, please.', say:'I’d like fried rice, please.'},
  {pic:'drinks',    head:'Ask',   frame:'Can I have ___, please?', say:'Can I have orange juice, please?'},
  {pic:'paybill',   head:'Pay',   frame:'Can I have the bill, please?', say:'Can I have the bill, please?'}
];
const WAITER_SAYS = [
  {say:'What would you like?'},
  {say:'Anything else?'},
  {say:'The total is one hundred twenty-five baht.'}
];
const POLITE_RULE = {
  good: ['I’d like fried rice, please.', 'Can I have orange juice, please?'],
  bad: 'Give me fried rice.',
  note: 'Say "please". It sounds polite.'
};
const SOME_ANY = {
  yes: [{say:'We have some rice.'}, {say:'We have some juice.'}],
  no: [{say:'We don’t have any noodles.'}, {say:'We don’t have any salad.'}],
  ask: [{say:'Do you have any soup?'}, {say:'Yes, we have some soup.'}],
  note: 'Yes: some. No or a question: any.'
};
/* Cafe Shelf: tap an item to switch it between "in stock" and "sold out". */
const SHELF = [
  {pic:'friedrice', word:'rice'},
  {pic:'noodles',   word:'noodles'},
  {pic:'salad',     word:'salad'},
  {pic:'drinks',    word:'juice'},
  {pic:'chicken',   word:'chicken'},
  {pic:'spicy',     word:'soup'}
];
const SHELF_STEPS = ['Tap a picture. It is in stock or sold out.', 'Hear the sentence. Say it.', 'Tell a partner what the cafe has.'];
const PRICE_TIP = [
  {text:'thirTEEN (13)', note:'-teen: the end is strong.', say:'thirteen baht'},
  {text:'THIRty (30)', note:'-ty: the start is strong.', say:'thirty baht'}
];
const LISTEN_TOTAL = [
  {say:'That is eighty-five baht.', options:['85 baht', '58 baht', '80 baht'], correct:0},
  {say:'That is one hundred thirty baht.', options:['113 baht', '130 baht', '103 baht'], correct:1},
  {say:'The total is one hundred seventy baht.', options:['170 baht', '107 baht', '117 baht'], correct:0},
  {say:'That is forty-five baht.', options:['54 baht', '45 baht', '40 baht'], correct:1}
];
/* The Sunny Cafe menu (the same prices as before). */
const CAFE_NAME = 'Sunny Café';
const MENU = [
  {cat:'Main Dishes', items:[['Fried Rice', 80], ['Chicken Noodles', 90], ['Pad Thai', 90], ['Vegetable Rice', 75]]},
  {cat:'Side Dishes', items:[['French Fries', 50], ['Spring Rolls', 55], ['Salad', 45], ['Garlic Bread', 40]]},
  {cat:'Drinks', items:[['Water', 20], ['Orange Juice', 45], ['Lemon Tea', 40], ['Milk', 35], ['Iced Tea', 40]]},
  {cat:'Desserts', items:[['Ice Cream', 50], ['Mango Sticky Rice', 60], ['Chocolate Cake', 65], ['Fruit Salad', 50]]}
];
const MENU_MATHS = [
  {q:'Fried Rice (80) + Orange Juice (45) = ?', options:['115 baht', '125 baht', '135 baht'], correct:1},
  {q:'Pad Thai (90) + Iced Tea (40) = ?', options:['130 baht', '120 baht', '140 baht'], correct:0},
  {q:'Chicken Noodles (90) + Water (20) = ?', options:['100 baht', '120 baht', '110 baht'], correct:2}
];

/* ===== Practice: Build your order and Because Bridge ===== */
const ORDER = {
  frames: [
    {key:'main',  label:'Food',  frame:'I’d like ___, please.'},
    {key:'drink', label:'Drink', frame:'Can I have ___, please?'},
    {key:'why',   label:'Reason', frame:'I choose it because ___.'}
  ],
  main: ['fried rice', 'noodles', 'chicken', 'salad'],
  drink: ['water', 'orange juice', 'iced tea', 'milk'],
  why: ['it’s cheap', 'it’s healthy', 'it’s spicy', 'I like it'],
  model: ['I’d like fried rice, please.', 'Can I have orange juice, please?', 'I choose it because it’s cheap.']
};
const ORDER_STEPS = ['Choose one from each box.', 'Say your order.', 'Say it to a partner. Your partner is the waiter.'];

/* ===== Practice: Listening, Ordering at the Campus Cafe ===== */
const CAFE_TALK = {
  title:'Ordering at the Campus Cafe',
  lines: [
    {who:'A', text:'Hello. What would you like?'},
    {who:'B', text:'I’d like chicken noodles, please.'},
    {who:'A', text:'Spicy or not spicy?'},
    {who:'B', text:'Not spicy, please.'},
    {who:'A', text:'Anything to drink?'},
    {who:'B', text:'Can I have iced tea, please?'},
    {who:'A', text:'Anything else?'},
    {who:'B', text:'No, thank you.'},
    {who:'A', text:'That is one hundred thirty baht.'},
    {who:'B', text:'One hundred thirty baht. Thank you!'}
  ],
  tasks: [
    {q:'1. What food does the customer order?', options:['Chicken noodles', 'Fried rice', 'Pad Thai'], correct:0},
    {q:'2. Spicy or not spicy?', options:['Spicy', 'Not spicy'], correct:1},
    {q:'3. What drink does the customer order?', options:['Orange juice', 'Iced tea', 'Water'], correct:1},
    {q:'4. How much is it?', options:['103 baht', '130 baht', '30 baht'], correct:1}
  ]
};
const VOICE = {A:{pitch:1.15}, B:{pitch:0.8}};

/* ===== Model It: AVOID vs DO THIS ===== */
const MODEL_IT = {
  avoid: [
    {who:'A', text:'Hello. What would you like?'},
    {who:'B', text:'This.'},
    {who:'A', text:'Anything to drink?'},
    {who:'B', text:'That one.'}
  ],
  good: [
    {who:'A', text:'Hello. What would you like?'},
    {who:'B', text:'I’d like fried rice, please.'},
    {who:'A', text:'Anything to drink?'},
    {who:'B', text:'Can I have iced tea, please?'}
  ],
  cues: [
    {head:'Order', text:'I’d like fried rice, please.'},
    {head:'Ask', text:'Can I have iced tea, please?'},
    {head:'Finish', text:'No, thank you.'},
    {head:'Thanks', text:'Thank you!'}
  ],
  pick: {q:'Which customer is polite?', options:['Talk 1: AVOID', 'Talk 2: DO THIS'], correct:1}
};

/* ===== Communicate: Cafe Rush (Sunny Cafe, groups of 3) ===== */
const RUSH = {
  mission: 'Welcome to the Sunny Café! Groups of 3: two customers and one waiter.',
  steps: [
    'Make a group of 3. Two customers and one waiter. Sit at a table.',
    'Customers: hold your order slip to see it. Do not show it. Order with "I’d like ___, please."',
    'Waiter: ask "What would you like?" and "Anything else?" Write the order. Add up the prices on the menu.',
    'Customer: ask "Can I have the bill, please?" Waiter: say "The total is ___ baht." Customer: say it back.',
    'Change jobs. Everyone is the waiter one time.'
  ],
  cards: [
    {q:'What would you like?', frame:'I’d like ___, please.'},
    {q:'Anything else?', frame:'No, thank you.'},
    {q:'Can I have the bill, please?', frame:'The total is ___ baht.'}
  ],
  demo: [
    {who:'A', text:'Hello. Welcome to the Sunny Café. What would you like?'},
    {who:'B', text:'I’d like fried rice, please.'},
    {who:'A', text:'Anything to drink?'},
    {who:'B', text:'Can I have orange juice, please?'},
    {who:'A', text:'Anything else?'},
    {who:'B', text:'No, thank you.'},
    {who:'B', text:'Can I have the bill, please?'},
    {who:'A', text:'The total is one hundred twenty-five baht.'},
    {who:'B', text:'One hundred twenty-five baht. Thank you!'}
  ]
};
const ORDER_SLIPS = [
  {word:'Fried Rice | Orange Juice'},
  {word:'Chicken Noodles | Iced Tea'},
  {word:'Pad Thai | Water'},
  {word:'Vegetable Rice | Lemon Tea'},
  {word:'Fried Rice | Milk'},
  {word:'Pad Thai | Iced Tea'},
  {word:'Chicken Noodles | Water'},
  {word:'Vegetable Rice | Orange Juice'}
];
const SAFETY_NET = [
  {ic:'ask',   head:'Waiter asks',    say:'What would you like?'},
  {ic:'food',  head:'Order',          say:'I’d like ___, please.'},
  {ic:'cup',   head:'Drink',          say:'Can I have ___, please?'},
  {ic:'bridge',head:'Because Bridge', say:'I choose it because ___.'},
  {ic:'bill',  head:'Bill and total', say:'The total is ___ baht.'},
  {ic:'thanks',head:'Thank you',      say:'Thank you!'}
];
const RUSH_HELP = ['Can you say that again, please?', 'Slowly, please.', 'How much is it?', 'Me too!', 'Thank you!'];
const RUSH_SECS = 240;
const RUSH_ROUNDS = [
  {q:'Round 1: get your jobs.', a:'Waiter, customer, customer. Customers: hold your slip to see it.', mute:true},
  {q:'Round 2: change jobs.', a:'A new waiter. Customers: get a new order slip.', mute:true},
  {q:'Round 3: change jobs.', a:'The last waiter. Say the total. Say it back.', mute:true}
];

/* ===== Real restaurant (the graded video, not changed) ===== */
const REAL = {
  steps: [
    'Work in a group of 3 or 4. Groups of 3 are best.',
    'Go to a real restaurant, cafe or food court.',
    'Every student speaks English in the video.',
    'Order food and a drink. Ask for the bill. Say the total back.',
    'The video is about 1 to 2 minutes.'
  ],
  link: '../../../assignments/comm-u6-roleplay/index.html'
};

/* ===== Reflect and Assess ===== */
const FEEDBACK = {
  steps: [
    'Do your order again with a new partner.',
    'Your partner gives you 1 Star and 1 Wish.',
    'Then change roles.'
  ],
  star: ['You said "I’d like" and "please".', 'You said the total and said it back.'],
  wish: ['Say "Thank you!" at the end.', 'Speak a little slower.']
};
const CAN_DO = [
  'I can say what food I like and why: I like ___ because ___.',
  'I can order food and a drink: I’d like ___, please.',
  'I can answer: Anything else? No, thank you.',
  'I can ask for the bill: Can I have the bill, please?',
  'I can say the total and say it back: The total is ___ baht. ___ baht. Thank you.'
];
const SCALE = [
  {v:1, label:'Not yet'},
  {v:2, label:'Almost'},
  {v:3, label:'Yes!'}
];
const EXTRA = {
  note:'Practice more at home: order with a friend, then record your real restaurant video. Tap the button to open the unit assignment.',
  label:'Open the assignment',
  href:'../../../assignments/comm-u6-roleplay/index.html'
};
const EXIT_CFG = {
  outcome: 'I can order a meal politely in a restaurant.',
  words: ['A food', 'A drink'],
  sentence: {a:'I’d like', b:', please.'}
};
