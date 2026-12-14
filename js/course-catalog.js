/* ===================== COURSE CATALOG — single source of truth =====================
   Course → Unit → { practice, downloads, assignment }. The Practice Hub, Downloadables
   Hub, and Assignments Hub all read from this ONE file — each renders a different facet
   of the same data. They are not three unrelated pages; they are three doors into the
   same course/unit structure. Add a new unit's resources here once and all three hubs
   (plus their cross-links) update automatically — no hub ever needs its own hard-coded
   list again.

   Scoped to the units that currently have real content: MICE 4/5/6, Communication
   5/6/7, Wellness 3-6 (10 units total — Quiz Hub's own registry in quizzes/quiz-data.js
   still only covers the original 9; add Unit 7 there too if a quiz is ever built for
   it). Numbered-but-empty placeholder units ("Coming soon" cards on the course listing
   pages) have nothing to show in any of these three hubs, so they're intentionally
   left out of this catalog.

   ===== Unit record shape =====
   unitId        matches that unit's own COURSE_META.unitCode, e.g. 'unit-5'
   unit          full display name, e.g. 'Unit 5: Giving Directions at Events'
   short         compact label for tight layouts, e.g. 'Unit 5'
   href          root-absolute link to the unit's own index.html
   locked        true if the unit itself isn't open yet
   lockMsg       toast text shown when a locked unit/resource is clicked

   practice.activities[]   { label, icon, section? , tab? } — exactly one of section/tab.
     `section` = deep-links straight to a real SECTION_META key (unit has no separate
                 tabbed practice section: Wellness units, MICE Unit 6).
     `tab`     = unit has a dedicated tabbed "Practice Sets" section; deep-links to
                 ?section=practice&tab=<key> (MICE 4/5, Communication 5/6).

   blurb         one-sentence description shown on the course-listing card.

   unlockAt      optional ISO timestamp with explicit UTC offset, e.g.
                 '2026-08-24T07:00:00+07:00'. When set on a locked unit, the unit
                 unlocks itself automatically once that moment passes — no further
                 edits needed. Once unlocked (by this or by locked:false) a unit
                 never re-locks. See isUnitLocked() below for the actual check;
                 every page that shows lock state (course-listing cards, Practice
                 Hub, Downloads Hub) calls that one function, so setting unlockAt
                 here is the only edit a scheduled unlock ever requires.

                 Standing weekly class schedule, for computing the next unlockAt
                 when a new unit is ready (all times Asia/Bangkok, UTC+7):
                   English for Communication  — Monday    07:00
                   English for MICE           — Tuesday   07:00 (class also meets
                                                 Thursday, but Thursday isn't a
                                                 separate unlock trigger — whatever
                                                 unlocked Tuesday just stays open)
                   English for Wellness Tourism — Wednesday 06:00
                   Business Communication     — no fixed day yet; leave unlockAt
                                                 unset and unlock manually (locked:false)
                                                 until a schedule exists.

   downloads.materials[]   { title, type, file, icon } — one row per real file.

   assignment.groups   OPTIONAL list of group names the assignment is for, for example groups: ['TBM'] or
                  groups: ['WTM'] (the group names are the ones the teacher makes on the dashboard Classes screen, for
                  example TBM and WTM for MICE; write them exactly the same here). Leave it out and the assignment is for every group of that course. When two groups have
                  different assignments or different deadlines, add one assignment per group (own id, same course,
                  its own groups list); each gets its own date on the Teacher Dashboard Deadlines screen. The home
                  page "Due Now" and calendar use it for signed-in students.
   assignment   { id, title, type, requiredStatus, dueDate, dueTimeNote, submissionType,
                  description, instructions[], detailUrl } or null if the unit has no
                  assignment yet.

                  ===== HOW TO SET OR CHANGE A DEADLINE =====
                  Edit dueDate here, as 'YYYY-MM-DD' (for example '2026-11-06'), and
                  optionally dueTimeNote (for example '11:59 PM'). That is the ONLY edit
                  needed: the Assignments Hub row AND the assignment's own page both read
                  it from here (see assignmentDueText() at the bottom of this file).
                  Leave dueDate as '' and both show "Deadline to be announced".
                  LIVE EDITING: the teacher can also change any deadline during class in the
                  Teacher Dashboard (Deadlines screen). Those live values (saved in Firestore,
                  read by js/deadlines.js) override the dueDate written here, and reach
                  students' open pages within about 30 seconds. This file is only the default. detailUrl always points at a real standalone page —
                  every assignment now has one; the hub itself never shows full
                  instructions inline.
   ===================================================================================== */
const COURSE_CATALOG = [
  {
    courseId: 'mice',
    course: 'English for MICE',
    icon: '🏢',
    courseHref: '/courses/mice/index.html',
    units: [
      {
        unitId: 'unit-4',
        unit: 'Unit 4: Professional Greetings & Networking',
        short: 'Unit 4',
        href: '/courses/mice/unit-4/index.html',
        blurb: 'Professional Greetings &amp; Networking. Learn the "Because Bridge," master 8 pro networking tips, and role-play a live MICE expo simulation.',
        locked: false,
        practice: {
          activities: [
            { label:'Quick Review', tab:'review', icon:'🔤' },
            { label:'Build the Bridge', tab:'bridge', icon:'🌉' },
            { label:'Listen & Choose', tab:'listen', icon:'🎧' },
            { label:'Speak It', tab:'speak', icon:'🗣️' }
          ]
        },
        downloads: {
          materials: [
            { title:'Professional Greetings & Networking', type:'Study Guide', file:'/assets/study-guide/Unit4-Professional-Greetings-Networking-Study-Guide.jpg', icon:'📄' }
          ]
        },
        assignment: {
          id: 'a-mice-u4-expo-video',
          title: 'MICE Expo Simulation Video',
          type: 'Video',
          requiredStatus: 'required',
          dueDate: '2026-08-21',
          submissionType: 'video',
          description: 'Record a partner role-play simulating a professional networking conversation at a MICE expo, using the greeting, small talk, and card-exchange language from Unit 4.',
          instructions: [
            'Greet your partner as if meeting for the first time at the expo.',
            'Introduce yourself: name + a made-up company or role.',
            'Use at least 2 of the 8 pro tips naturally in your conversation.',
            'Use "...I like the ___ because..." at least once (the Because Bridge).',
            'Ask one icebreaker question and keep the conversation going.',
            'End by professionally offering your business card.'
          ],
          detailUrl: '/assignments/mice-u4-expo-video/index.html'
        }
      },
      {
        unitId: 'unit-5',
        unit: 'Unit 5: Giving Directions at Events',
        short: 'Unit 5',
        href: '/courses/mice/unit-5/index.html',
        blurb: 'Giving Directions at Events. Explore the venue, listen to a real delegate request, use the interactive floor plan, and role-play as MICE staff.',
        locked: false,
        practice: {
          activities: [
            { label:'Quick Review', tab:'review', icon:'🔤' },
            { label:'Follow the Route', tab:'route', icon:'🗺️' },
            { label:'Listen & Choose', tab:'listen', icon:'🎧' },
            { label:'Say It Yourself', tab:'speak', icon:'🗣️' }
          ]
        },
        downloads: {
          materials: [
            { title:'Giving Directions at Events', type:'Study Guide', file:'/assets/study-guide/Unit5-Giving-Directions-Study-Guide.jpg', icon:'📄' }
          ]
        },
        assignment: {
          id: 'a-mice-u5-staff-challenge-video',
          title: 'Final Challenge: You Are the MICE Staff',
          type: 'Video',
          requiredStatus: 'required',
          dueDate: '2026-08-20',
          dueTimeNote: '11:59 PM',
          submissionType: 'video',
          description: 'A graded pair video. You and a partner play MICE Staff and Delegate, then switch roles and do it again.',
          instructions: [
            'One video, two rounds. You switch roles between rounds.',
            'Round 1: Student A is MICE Staff, Student B is the Delegate.',
            'Round 2: switch. Student B is MICE Staff, Student A is the Delegate.',
            'Each round: greeting, short small talk, 4 directions given, polite closing.',
            'Speak naturally. Do not just read from a script.',
            'Show both students in the same video the whole time.',
            'Submit your video, or a link to it, in our OpenChat group: MICE_WTM.'
          ],
          detailUrl: '/assignments/mice-u5-final-challenge/index.html'
        }
      },
      {
        unitId: 'unit-6',
        unit: 'Unit 6: Schedules & Time',
        short: 'Unit 6',
        href: '/courses/mice/unit-6/index.html',
        blurb: 'Schedules &amp; Time. Read a run sheet, listen to an emergency team briefing, and practice calmly announcing a delay, just like a real MICE event manager.',
        locked: false,
        practice: {
          activities: [
            { label:'Key Vocabulary', section:'s2', icon:'🔤' },
            { label:'Vocabulary Activities', section:'s3', icon:'✏️' },
            { label:'Listening', section:'s6', icon:'🎧' },
            { label:'Speaking Practice', section:'s8', icon:'🗣️' }
          ]
        },
        downloads: {
          materials: [
            { title:'Schedules & Time', type:'Study Guide', file:'/assets/study-guide/Unit6-MICE-Schedules-Time-Study-Guide.jpg', icon:'📄' }
          ]
        },
        assignment: {
          id: 'a-mice-u6-blooket-schedule-time',
          title: 'Blooket Review Game: Schedules & Time',
          type: 'Game',
          requiredStatus: 'required',
          dueDate: '2026-08-22',
          dueTimeNote: '11:59 PM',
          submissionType: 'blooket',
          description: 'Play a Blooket review game covering the vocabulary and language from Unit 6: Schedules & Time. Your result is recorded automatically when you play.',
          instructions: [
            'Open the Blooket game link on the assignment page.',
            'Enter your name exactly as your teacher has asked.',
            'Answer every question in the game.',
            'Finish before the deadline.'
          ],
          detailUrl: '/assignments/mice-u6-blooket-schedule-time/index.html'
        }
      },
      {
        unitId: 'listening-challenge',
        unit: 'MICE Integrated Listening Challenge (Units 7-8)',
        short: 'Integrated Unit',
        href: '/courses/mice/listening-challenge/index.html',
        blurb: 'Client Service, Problem Solving, and Emergency Communication. A 20-minute teacher discussion followed by a group listening challenge: 6 groups, 2 real conversations each, no transcript, just careful listening.',
        locked: false,
        practice: {
          activities: [
            { label:'Teacher Discussion', section:'discuss', icon:'💬' },
            { label:'Group Check-In', section:'checkin', icon:'👥' },
            { label:'Listening 1', section:'listen1', icon:'🎧' },
            { label:'Listening 2', section:'listen2', icon:'🎧' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      },
      {
        unitId: 'unit-9',
        unit: 'Unit 9: Exhibition Booth Communication',
        short: 'Unit 9',
        href: '/courses/mice/unit-9/index.html',
        blurb: 'Exhibition Booth Communication. Greet visitors, give a confident 30-second pitch, handle a competitor comparison, and turn a visitor into a real lead.',
        locked: false,
        practice: {
          activities: [
            { label:'Vocabulary Activities', section:'s3', icon:'✏️' },
            { label:'Listening', section:'s6', icon:'🎧' },
            { label:'Speaking Practice', section:'s8', icon:'🗣️' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      },
      {
        unitId: 'unit-10',
        unit: 'Unit 10: Answering the Phone at the Information Desk',
        short: 'Unit 10',
        href: '/courses/mice/unit-10/index.html',
        blurb: 'Answering the Phone at the Information Desk. Learn the seven-step call: greet, clarify, decide whether to answer, transfer, or take a message, and close every call professionally.',
        locked: false,
        practice: {
          activities: [
            { label:'How We Answer the Phone', section:'s2', icon:'🔤' },
            { label:'Vocabulary Activities', section:'s3', icon:'✏️' },
            { label:'Listening: Good Call, Poor Call', section:'s6', icon:'🎧' },
            { label:'Delegate Information Desk Challenge', section:'s8', icon:'📞' },
            { label:'Bonus: Colleague Cross-Check', section:'s6b', icon:'📑' },
            { label:'Bonus: Handle Another Call', section:'practice', icon:'🧩' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      },
      {
        unitId: 'unit-11',
        unit: 'Unit 11: Apologizing & Saying No Professionally',
        short: 'Unit 11',
        href: '/courses/mice/unit-11/index.html',
        blurb: 'Apologizing & Saying No Professionally. Learn two simple patterns, then practice them across real Meetings, Incentives, Conferences, Exhibitions, and Wellness Tourism scenarios.',
        locked: false,
        practice: {
          activities: [
            { label:'Vocabulary', section:'s4', icon:'🔤' },
            { label:'Choose the Best Response', section:'s5', icon:'✅' },
            { label:'MICE Scenario Challenge', section:'s9', icon:'🌏' },
            { label:'Speaking Role Play', section:'s11', icon:'🎤' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      },
      {
        unitId: 'unit-12',
        unit: 'Unit 12: Choosing a Catering Vendor',
        short: 'Unit 12',
        href: '/courses/mice/unit-12/index.html',
        blurb: 'Choosing a Catering Vendor. Compare two real vendor proposals with a partner, weigh price against value, and justify a recommendation to the client.',
        locked: false,
        practice: {
          activities: [
            { label:'Key Vocabulary', section:'s2', icon:'🔤' },
            { label:'Vocabulary Activities', section:'s3', icon:'✏️' },
            { label:'Listening', section:'s6', icon:'🎧' },
            { label:'Compare and Decide', section:'s6b', icon:'⚖️' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      },
      {
        unitId: 'unit-13',
        unit: 'Unit 13: The Difficult Sponsor Request',
        short: 'Unit 13',
        href: '/courses/mice/unit-13/index.html',
        blurb: 'The Difficult Sponsor Request. Listen to a sponsor\'s request, weigh three response options against a short policy on your own, then defend your decision with a partner.',
        locked: false,
        practice: {
          activities: [
            { label:'Key Vocabulary', section:'s2', icon:'🔤' },
            { label:'Vocabulary Activities', section:'s3', icon:'✏️' },
            { label:'Listening', section:'s6', icon:'🎧' },
            { label:'Make the Decision', section:'s6b', icon:'⚖️' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      },
      {
        unitId: 'unit-14',
        unit: 'Unit 14: Event Day Crisis: The Power Outage',
        short: 'Unit 14',
        href: '/courses/mice/unit-14/index.html',
        blurb: 'Event Day Crisis. Work in a group, listen to a live crisis briefing, then craft three genuinely different messages for delegates, VIP sponsors, and the press.',
        locked: false,
        practice: {
          activities: [
            { label:'Key Vocabulary', section:'s2', icon:'🔤' },
            { label:'Vocabulary Activities', section:'s3', icon:'✏️' },
            { label:'Listening', section:'s6', icon:'🎧' },
            { label:'Three Messages, One Crisis', section:'s6b', icon:'⚡' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      },
      {
        unitId: 'unit-15',
        unit: 'Unit 15: Designing the Delegate Journey',
        short: 'Unit 15',
        href: '/courses/mice/unit-15/index.html',
        blurb: 'Designing the Delegate Journey. Bring Units 9-14 together: write your own welcome, greeting, problem-recovery, and farewell messages for one VIP guest, then perform the whole journey with a partner.',
        locked: false,
        practice: {
          activities: [
            { label:'Key Vocabulary', section:'s2', icon:'🔤' },
            { label:'Vocabulary Activities', section:'s3', icon:'✏️' },
            { label:'Listening', section:'s6', icon:'🎧' },
            { label:'Build the Journey', section:'s6b', icon:'🧭' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      },
      {
        unitId: 'integrated-email-lesson',
        unit: 'Integrated Lesson: Professional MICE Emails (Weeks 11-15)',
        short: 'Integrated Unit',
        href: '/courses/mice/integrated-email-lesson/index.html',
        blurb: 'Professional MICE Emails: Responding to a Problem. See four real email types, learn one reusable structure, and reuse apology/refusal/solution language from Weeks 11-12 to write a professional email responding to a realistic MICE problem. The final email is written by hand on the printed output worksheet.',
        locked: false,
        practice: {
          activities: [
            { label:'Warm-Up', section:'s1', icon:'💬' },
            { label:'Types of Emails', section:'s2', icon:'📧' },
            { label:'Email Structure', section:'s3', icon:'🧱' },
            { label:'Language Bank', section:'s4', icon:'🔤' },
            { label:'Self-Check', section:'s7', icon:'✅' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      }
    ]
  },
  {
    courseId: 'communication',
    course: 'English for Communication',
    icon: '💬',
    courseHref: '/courses/communication/index.html',
    units: [
      {
        unitId: 'unit-1',
        unit: 'Unit 1: Hello! Greetings & Introductions',
        short: 'Unit 1',
        href: '/courses/communication/unit-1/index.html',
        blurb: 'Hello! Greetings &amp; Introductions. Play English Feud, learn greetings, listen and build your introduction, then meet classmates and introduce yourself to a group.',
        locked: false,
        practice: {
          activities: [
            { label:'Point & Say', section:'s2', icon:'👋' },
            { label:'Meet My Friend', section:'s3', icon:'🎧' },
            { label:'Build Your Introduction', section:'s4', icon:'🗣️' },
            { label:'Card Challenge', section:'s5', icon:'⭐' },
            { label:'Meet Your Classmates', section:'s6', icon:'📋' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      },
      {
        unitId: 'unit-2',
        unit: 'Unit 2: Small Talk',
        short: 'Unit 2',
        href: '/courses/communication/unit-2/index.html',
        blurb: 'Small Talk. Learn the chat pattern: ask, answer, add, ask back. Listen to short chats, play Spin &amp; Talk, learn to open and close a chat, and meet someone new for a chat of 2 to 3 minutes.',
        locked: false,
        practice: {
          activities: [
            { label:'The Small Talk Pattern', section:'s2', icon:'💬' },
            { label:'Listen to the Chat', section:'s3', icon:'🎧' },
            { label:'Say It!', section:'s4', icon:'🗣️' },
            { label:'Open, Close and Rescue', section:'s5b', icon:'👋' },
            { label:'Spin & Talk', section:'s5', icon:'🎲' },
            { label:'Meet Someone New', section:'s6', icon:'📋' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      },
      {
        unitId: 'unit-3',
        unit: 'Unit 3: Likes and Dislikes',
        short: 'Unit 3',
        href: '/courses/communication/unit-3/index.html',
        blurb: 'Likes and Dislikes. Preference Movement, Hobby Bingo and Charades, like, love and don\'t like with verb-ing, the Because Bridge, Sentence Train, Two Truths and a Lie, two listening talks, and Speed Circles with four classmates.',
        locked: false,
        practice: {
          activities: [
            { label:'Preference Movement', section:'s1', icon:'👍' },
            { label:'Hobby Bingo and Charades', section:'s2', icon:'🎨' },
            { label:'Sentence Train', section:'s3', icon:'🛠️' },
            { label:'Two Truths and a Lie', section:'s4', icon:'🌉' },
            { label:'Listening: Mai and Tom', section:'s5', icon:'🎧' },
            { label:'Model It', section:'s5b', icon:'🗣️' },
            { label:'Speed Circles', section:'s6', icon:'🤝' },
            { label:'Check Yourself', section:'s7', icon:'✅' }
          ]
        },
        downloads: {
          materials: [
            { title:'Likes and Dislikes Student Pack', type:'Study Guide', file:'/assets/study-guide/Unit3-Likes-and-Dislikes-Student-Pack.pdf', icon:'📄' },
            { title:'Hobby Expo Mingle Worksheet and Cards', type:'Worksheet', file:'/assets/study-guide/Unit3-Hobby-Expo-Mingle-Worksheet-and-Cards.pdf', icon:'📄' }
          ]
        },
        assignment: null
      },
      {
        unitId: 'unit-4',
        unit: 'Unit 4: My School',
        short: 'Unit 4',
        href: '/courses/communication/unit-4/index.html',
        blurb: 'My School: places around campus and giving directions. Spot the difference, match eight places with their photos, ask where a place is and how to get there, go straight, turn left and turn right, follow routes on a campus map, listen to Nok and Ben, then draw a school map and guide a visitor.',
        locked: false,
        practice: {
          activities: [
            { label:'Warm-Up: Spot the Difference', section:'s1', icon:'🔍' },
            { label:'Places Around Campus', section:'s2', icon:'🏫' },
            { label:'Asking for Directions', section:'s3', icon:'❓' },
            { label:'Giving Directions', section:'s4', icon:'🧭' },
            { label:'Listening: Nok and Ben', section:'s5', icon:'🎧' },
            { label:'Model It', section:'s5b', icon:'🗣️' },
            { label:'Our School Map', section:'s6', icon:'🗺️' },
            { label:'Check Yourself', section:'s7', icon:'✅' }
          ]
        },
        downloads: {
          materials: [
            { title:'My School Student Pack', type:'Study Guide', file:'/assets/study-guide/Unit4-My-School-Student-Pack.pdf', icon:'📄' },
            { title:'School Map Template and Role Cards', type:'Worksheet', file:'/assets/study-guide/Unit4-School-Map-and-Role-Cards.pdf', icon:'📄' },
            { title:'My Ideal University Project Guide', type:'Study Guide', file:'/assets/study-guide/Unit4-My-Ideal-University-Project-Guide.pdf', icon:'📄' }
          ]
        },
        assignment: null
      },
      {
        unitId: 'unit-5',
        unit: 'Unit 5: My Daily Routine',
        short: 'Unit 5',
        href: '/courses/communication/unit-5/index.html',
        blurb: 'My Daily Routine. Say clock times, use always, usually, sometimes and never, listen to Mina\'s day, find classmates in the Daily Routine Mingle, tell your day, and make a day-in-my-life vlog.',
        locked: false,
        practice: {
          activities: [
            { label:'Stand Up Sit Down', section:'s1', icon:'🙋' },
            { label:'Point & Say', section:'s2', icon:'👆' },
            { label:'Telling the Time', section:'s3', icon:'⏰' },
            { label:'Always, Usually, Sometimes, Never', section:'s4', icon:'📊' },
            { label:'Listen: Mina\'s Day', section:'s5', icon:'🎧' },
            { label:'Because Bridge', section:'s5b', icon:'🌉' },
            { label:'Daily Routine Mingle', section:'s6', icon:'🤝' },
            { label:'Tell Your Day', section:'s7', icon:'📋' }
          ]
        },
        downloads: {
          materials: [
            { title:'My Daily Routine', type:'Study Guide', file:'/assets/study-guide/Unit5-Daily-Routine-Study-Guide.jpg', icon:'📄' }
          ]
        },
        assignment: {
          id: 'a-comm-u5-vlog',
          title: '"A Day in My Life" Vlog',
          type: 'Video',
          requiredStatus: 'required',
          dueDate: '2026-08-14',
          submissionType: 'video',
          description: 'Make a short video of your day, about 1 minute (up to 2 minutes is OK). Tell what you do, in order.',
          instructions: [
            'Length: about 1 minute. Up to 2 minutes is OK.',
            'Tell your day with 4 or 5 activities.',
            'Use at least 2 order words: First, Then, After that, Finally.',
            'Say 1 or 2 clock times with "at."'
          ],
          detailUrl: '/assignments/comm-u5-vlog/index.html'
        }
      },
      {
        unitId: 'unit-6',
        unit: 'Unit 6: Cultural Studies: Food & Eating',
        short: 'Unit 6',
        href: '/courses/communication/unit-6/index.html',
        blurb: 'Cultural Studies: Food &amp; Eating. Spicy, Sweet or Healthy? corners, Odd One Out, Cafe Shelf (some and any), price listening and Menu Maths, a Build Your Order game, a Campus Cafe listening, and Cafe Rush with secret order slips in a group of 3.',
        locked: false,
        practice: {
          activities: [
            { label:'Spicy, Sweet or Healthy?', section:'s1', icon:'🌶️' },
            { label:'Odd One Out: Food Words', section:'s2', icon:'🔍' },
            { label:'Cafe Shelf and Menu Maths', section:'s3', icon:'🧮' },
            { label:'Build Your Order', section:'s4', icon:'🍽️' },
            { label:'Listening: Ordering at the Campus Cafe', section:'s5', icon:'🎧' },
            { label:'Model It', section:'s5b', icon:'🗣️' },
            { label:'Cafe Rush', section:'s6', icon:'☕' },
            { label:'Peer Feedback: 1 Star and 1 Wish', section:'s7', icon:'⭐' }
          ]
        },
        downloads: {
          materials: [
            { title:'Food and Eating', type:'Study Guide', file:'/assets/study-guide/Unit6-Food-and-Eating-Study-Guide.jpg', icon:'📄' }
          ]
        },
        assignment: {
          id: 'a-comm-u6-roleplay',
          title: 'Real-Life English: Ordering Food at a Restaurant',
          type: 'Video',
          requiredStatus: 'required',
          dueDate: '2026-08-23',
          dueTimeNote: '11:59 PM',
          submissionType: 'video',
          description: 'Go to a real restaurant, café, or food court with your group and record a short video of yourselves ordering real food in English.',
          instructions: [
            'Work in a group of 3 or 4. Groups of 3 are preferred.',
            'Visit a real restaurant, café, or food court.',
            'Every student must speak English in the video.',
            'Order food and a drink: "I\'d like ___, please." Answer "Anything else?" with "No, thank you."',
            'Ask for the bill: "Can I have the bill, please?" Say the total back: "___ baht. Thank you."',
            'Keep the video about 1 to 2 minutes long.'
          ],
          detailUrl: '/assignments/comm-u6-roleplay/index.html'
        }
      },
      {
        unitId: 'unit-7',
        unit: 'Unit 7: Food Culture: Markets, Meals and Eating Habits',
        short: 'Unit 7',
        href: '/courses/communication/unit-7/index.html',
        blurb: 'Food Culture: Markets, Meals and Eating Habits. Night market or mall restaurant?, Zoom Guess with eight food culture words, usually and with a spoon or chopsticks (Spot the Mistake), the Because Bridge, a night market listening, Food Fair Stalls and a Thai Market role-play as customer and food seller.',
        locked: true,
        lockMsg: 'Unit 7 will open before its class session.',
        unlockAt: '2026-08-24T07:00:00+07:00', // Monday, next Communication class
        practice: {
          activities: [
            { label:'Night Market or Mall Restaurant?', section:'s1', icon:'🏮' },
            { label:'Zoom Guess: Food Culture Words', section:'s2', icon:'🥢' },
            { label:'Spot the Mistake', section:'s3', icon:'✏️' },
            { label:'Guided Speaking and Because Bridge', section:'s4', icon:'🌉' },
            { label:'Listening: At the Night Market', section:'s5', icon:'🎧' },
            { label:'Food Fair Stalls', section:'s6', icon:'🍜' },
            { label:'Thai Market Role-Play', section:'s6b', icon:'🥭' },
            { label:'Peer Feedback: 1 Star and 1 Wish', section:'s7', icon:'⭐' }
          ]
        },
        downloads: {
          materials: [
            { title:'Food Culture Student Pack', type:'Study Guide', file:'/assets/study-guide/Unit7-Food-Culture-Student-Pack.pdf', icon:'📄' },
            { title:'Food Fair Mingle Worksheet and Role-Play Cards', type:'Worksheet', file:'/assets/study-guide/Unit7-Food-Fair-Mingle-and-Role-Play-Cards.pdf', icon:'📄' }
          ]
        },
        assignment: {
          id: 'a-comm-u7-market-roleplay',
          title: 'Food Market Role-Play',
          type: 'Video',
          requiredStatus: 'required',
          dueDate: '',   // set a date here, for example '2026-11-06'
          dueTimeNote: '11:59 PM',
          submissionType: 'video',
          description: 'With a partner, act out buying food at a market: one of you is the Customer, one is the Seller. Buy 3 different foods and stay under a 200 baht budget, then switch roles.',
          instructions: [
            'One partner plays Customer, the other plays Seller.',
            'Customer: greet, say what you want, say "One bag, please.", ask the price, say thank you.',
            'Seller: greet, ask "How many?", give the price, ask "Anything else?", say thank you.',
            'Buy 3 different foods. Stay under 200 baht. Every price is for one bag.',
            'Switch roles and perform again.'
          ],
          detailUrl: '/assignments/comm-u7-market-roleplay/index.html'
        }
      },
      {
        unitId: 'unit-8',
        unit: 'Unit 8: Free Time Activities: Travel and Vacations',
        short: 'Unit 8',
        href: '/courses/communication/unit-8/index.html',
        blurb: 'Free Time Activities: Travel and Vacations. Beach or Mountain?, What’s Missing? with six travel words, visit and travel to, by plane, bus, train and car (Travel Slot Machine), the Because Bridge, a vacation booking listening, and a Travel Agency role-play with secret customer cards.',
        locked: false,
        practice: {
          activities: [
            { label:'Beach or Mountain?', section:'s1', icon:'🏖️' },
            { label:'What’s Missing? Travel Words', section:'s2', icon:'🧳' },
            { label:'Travel Slot Machine', section:'s3', icon:'✈️' },
            { label:'Guided Speaking and Because Bridge', section:'s4', icon:'🌉' },
            { label:'Listening: Booking a Vacation', section:'s5', icon:'🎧' },
            { label:'Travel Agency', section:'s6', icon:'🗺️' },
            { label:'Peer Feedback: 1 Star and 1 Wish', section:'s7', icon:'⭐' }
          ]
        },
        downloads: {
          materials: [
            { title:'Travel and Vacations Student Pack', type:'Study Guide', file:'/assets/study-guide/Unit8-Travel-and-Vacations-Student-Pack.pdf', icon:'📄' },
            { title:'Dream Vacation Mingle Worksheet and Cards', type:'Worksheet', file:'/assets/study-guide/Unit8-Dream-Vacation-Mingle-Worksheet-and-Cards.pdf', icon:'📄' }
          ]
        },
        assignment: {
          id: 'a-comm-u8-free-time-report',
          title: 'Free-Time Report Video',
          type: 'Video',
          requiredStatus: 'required',
          dueDate: '',   // set a date here, for example '2026-11-13'
          dueTimeNote: '11:59 PM',
          submissionType: 'video',
          description: 'Ask 3 classmates about their free time, then record a short video report (about 1 minute): what each one likes to do and why, and what you prefer.',
          instructions: [
            'Ask 3 classmates: "What do you do in your free time?" and "Why?"',
            'Write keywords only. Do not write full sentences.',
            'Record a video, about 1 minute (up to 2 is OK). Report on all 3 classmates, with "because."',
            'End with your own preference: "I prefer ___ because ___."'
          ],
          detailUrl: '/assignments/comm-u8-free-time-report/index.html'
        }
      },
      {
        unitId: 'unit-9',
        unit: 'Unit 9: Agree, Disagree and Discuss',
        short: 'Unit 9',
        href: '/courses/communication/unit-9/index.html',
        blurb: 'Agree, Disagree and Discuss. Opinion Corners, a Listen and Tap Race with six opinion words, Good or Fix it?, opinion chains, a class project listening, the Opinion Line and a Trend Talk with a partner.',
        locked: false,
        practice: {
          activities: [
            { label:'Opinion Corners', section:'s1', icon:'👍' },
            { label:'Listen and Tap Race', section:'s2', icon:'💡' },
            { label:'Good or Fix it?', section:'s3', icon:'✏️' },
            { label:'Opinion Chains and Because Bridge', section:'s4', icon:'🌉' },
            { label:'Listening: Planning a Class Project', section:'s5', icon:'🎧' },
            { label:'The Opinion Line', section:'s6', icon:'💬' },
            { label:'Trend Talk', section:'s6b', icon:'📱' },
            { label:'Peer Feedback: 1 Star and 1 Wish', section:'s7', icon:'⭐' }
          ]
        },
        downloads: {
          materials: [
            { title:'Agree, Disagree and Discuss Student Pack', type:'Study Guide', file:'/assets/study-guide/Unit9-Agree-Disagree-Student-Pack.pdf', icon:'📄' },
            { title:'Opinion Exchange Worksheet and Trend Talk Cards', type:'Worksheet', file:'/assets/study-guide/Unit9-Opinion-Exchange-and-Trend-Talk-Cards.pdf', icon:'📄' }
          ]
        },
        assignment: {
          id: 'a-comm-u9-agree-disagree-video',
          title: 'Agree or Disagree Video',
          type: 'Video',
          requiredStatus: 'required',
          dueDate: '',   // set a date here, or change it live in the Teacher Dashboard (Deadlines)
          dueTimeNote: '11:59 PM',
          submissionType: 'video',
          description: 'With your seatmate, record a video conversation of about 30 seconds (up to 1 minute) about a topic. One of you agrees, one disagrees, and each gives one reason.',
          instructions: [
            'Sit with your seatmate and choose one topic.',
            'Practice one or two times. One of you agrees, the other disagrees.',
            'Say your opinion: "I think ___." Agree or disagree politely: "I agree because ___." "I don\'t agree because ___."',
            'Give one reason with because. Answer your partner and keep talking.',
            'Record a video of about 30 seconds and send it.'
          ],
          detailUrl: '/assignments/comm-u9-agree-disagree-video/index.html'
        }
      },
      {
        unitId: 'unit-10',
        unit: "Unit 10: Architecture: What Makes a Good Home?",
        short: 'Unit 10',
        href: '/courses/communication/unit-10/index.html',
        blurb: 'Architecture: What Makes a Good Home? Guess My Home, Furnish the House, Match the Home, Reason Roulette, an apartment listening, the Help a Client coin game, Home Design Studio with secret client cards, then tell a partner about My Perfect Home.',
        locked: false,
        practice: {
          activities: [
            { label:'Guess My Home', section:'s1', icon:'🏠' },
            { label:'How Many? Rooms', section:'s2', icon:'🛏️' },
            { label:'Match the Home', section:'s3', icon:'🔊' },
            { label:'Reason Roulette', section:'s4', icon:'🎡' },
            { label:'Listening: Finding a New Apartment', section:'s6', icon:'🎧' },
            { label:'Model It', section:'s6b', icon:'🗣️' },
            { label:'Help a Client', section:'s5', icon:'🪙' },
            { label:'Design Your Home', section:'s7', icon:'🧱' },
            { label:'Home Design Studio', section:'s9', icon:'🎨' },
            { label:'My Perfect Home', section:'s10', icon:'🗣️' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      },
      {
        unitId: 'unit-11',
        unit: 'Unit 11: Architecture: Design a Home',
        short: 'Unit 11',
        href: '/courses/communication/unit-11/index.html',
        blurb: 'Architecture: Design a Home. A group project in simple English: vote on home styles, find places, hold a design meeting with 15 coins, build one floor plan, and show your dream home at the Home Expo.',
        locked: false,
        practice: {
          activities: [
            { label:'Style Vote', section:'s1', icon:'🏠' },
            { label:'Pen and Book', section:'s2', icon:'📍' },
            { label:'Mystery Place', section:'s3', icon:'🗺️' },
            { label:'Idea Dice', section:'s4', icon:'🤝' },
            { label:'Design Meeting', section:'s5', icon:'🪙' },
            { label:'Floor Plan', section:'s6', icon:'📐' },
            { label:'Our Script', section:'s7', icon:'🗣️' },
            { label:'Home Expo', section:'s8', icon:'🎤' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      }
    ]
  },
  {
    courseId: 'wellness',
    course: 'English for Wellness Tourism',
    icon: '🌿',
    courseHref: '/courses/wellness/index.html',
    units: [
      {
        unitId: 'unit-3',
        unit: 'Unit 3: Describing Wellness Destinations',
        short: 'Unit 3',
        href: '/courses/wellness/unit-3/index.html',
        blurb: 'Describing Wellness Destinations. Explore a real wellness resort, describe its facilities and activities, and play "Guess the Wellness Place" with a partner.',
        locked: true,
        practice: {
          activities: [
            { label:'Vocabulary', section:'s2', icon:'🔤' },
            { label:'Fill in the Blank', section:'s3', icon:'✏️' },
            { label:'Listen: Guided Tour', section:'s5', icon:'🎧' },
            { label:'Describe It', section:'s6', icon:'🗣️' }
          ]
        },
        downloads: {
          materials: [
            { title:'Wellness Services & Treatments', type:'Study Guide', file:'/assets/study-guide/Unit3-Wellness-Services-Treatments-Study-Guide.jpg', icon:'📄' }
          ]
        },
        assignment: null
      },
      {
        unitId: 'unit-4',
        unit: 'Unit 4: Customer Service',
        short: 'Unit 4',
        href: '/courses/wellness/unit-4/index.html',
        blurb: 'Customer Service. Welcome a tired or unhappy guest, listen for what they need, and respond with real empathy phrases, then run the full Guest Service Challenge role-play.',
        locked: true,
        practice: {
          activities: [
            { label:'Vocabulary', section:'s1', icon:'🔤' },
            { label:'Vocabulary In Context', section:'s2', icon:'✏️' },
            { label:'Listen: Check-In', section:'s5', icon:'🎧' },
            { label:'Guest Service Challenge', section:'s6', icon:'🛎️' }
          ]
        },
        downloads: {
          materials: [
            { title:'Customer Service in Wellness Tourism', type:'Study Guide', file:'/assets/study-guide/Unit4-Customer-Service-Study-Guide.jpg', icon:'📄' }
          ]
        },
        assignment: null
      },
      {
        unitId: 'unit-5',
        unit: 'Unit 5: Wellness Tourism Guiding',
        short: 'Unit 5',
        href: '/courses/wellness/unit-5/index.html',
        blurb: 'Wellness Tourism Guiding. Be the tour guide through a wellness destination, use real guiding phrases, and handle a guest\'s question at every stop.',
        locked: true,
        practice: {
          activities: [
            { label:'Vocabulary', section:'s1', icon:'🔤' },
            { label:'Guiding Phrases', section:'s3', icon:'🗣️' },
            { label:'Listen: The Guide At Work', section:'s5', icon:'🎧' },
            { label:'Be The Tour Guide', section:'s6', icon:'🧭' }
          ]
        },
        downloads: {
          materials: [
            { title:'Wellness Tourism Guiding Skills', type:'Study Guide', file:'/assets/study-guide/Unit5-Wellness-Tourism-Guiding-Study-Guide.jpg', icon:'📄' }
          ]
        },
        assignment: null
      },
      {
        unitId: 'unit-6',
        unit: 'Unit 6: Reservations & Appointments',
        short: 'Unit 6',
        href: '/courses/wellness/unit-6/index.html',
        blurb: 'Reservations &amp; Appointments. Take a booking by listening carefully, handle a fully-booked time slot or a cancellation, and confirm a reservation like a real front desk professional.',
        locked: true,
        practice: {
          activities: [
            { label:'Vocabulary', section:'s1', icon:'🔤' },
            { label:'Vocabulary In Context', section:'s2', icon:'✏️' },
            { label:'The Reservation Call', section:'s4', icon:'☎️' },
            { label:'Real-World Challenges', section:'s5', icon:'⚠️' }
          ]
        },
        downloads: {
          materials: [
            { title:'Reservations & Appointments', type:'Study Guide', file:'/assets/study-guide/Unit6-Reservations-Appointments-Study-Guide.jpg', icon:'📄' }
          ]
        },
        assignment: null
      },
      {
        unitId: 'guest-journey',
        unit: 'The Wellness Guest Journey',
        short: 'Integrated Unit',
        href: '/courses/wellness/guest-journey/index.html',
        blurb: 'An integrated communication challenge. Follow one guest through a complete visit to Harmony Wellness Resort: welcome them, guide them, and help them book, using the skills from Units 3 to 6 in one connected story.',
        locked: false,
        practice: {
          activities: [
            { label:'Guest Service Challenge', section:'s1game', icon:'🛎️' },
            { label:'Build the Wellness Tour', section:'s2game', icon:'🧭' },
            { label:'Spa Booking Challenge', section:'s3game', icon:'📅' },
            { label:'Final Challenge', section:'s4', icon:'🌿' }
          ]
        },
        downloads: { materials: [] },
        assignment: {
          id: 'a-wellness-guest-journey-blooket',
          title: 'Blooket Review Game: The Wellness Guest Journey',
          type: 'Game',
          requiredStatus: 'required',
          dueDate: '2026-08-24',
          dueTimeNote: '11:59 PM',
          submissionType: 'blooket',
          description: 'A take-home Blooket review game covering the full guest journey at Harmony Wellness Resort: guest service, guiding a tour, and managing a reservation. Your result is recorded automatically when you play.',
          instructions: [
            'Open the Blooket game link on the assignment page.',
            'Enter your name exactly as your teacher has asked.',
            'Answer every question in the game.',
            'Finish before the deadline.'
          ],
          detailUrl: '/assignments/wellness-guest-journey-blooket/index.html'
        }
      },
      {
        unitId: 'listening-challenge',
        unit: 'Wellness Integrated Listening Challenge (Units 7-8)',
        short: 'Integrated Unit',
        href: '/courses/wellness/listening-challenge/index.html',
        blurb: 'Spa &amp; Wellness Services + Symptoms &amp; Health Conditions. A 20-minute teacher discussion followed by a group listening challenge: 6 groups, one real consultation each, then a group wellness decision.',
        locked: false,
        practice: {
          activities: [
            { label:'Teacher Discussion', section:'discuss', icon:'💬' },
            { label:'Group Check-In', section:'checkin', icon:'👥' },
            { label:'Listening Challenge', section:'listen', icon:'🎧' },
            { label:'Group Wellness Decision', section:'analysis', icon:'📝' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      },
      {
        unitId: 'unit-9',
        unit: 'Unit 9: The Wellness Concierge Desk',
        short: 'Unit 9',
        href: '/courses/wellness/unit-9/index.html',
        blurb: 'The Wellness Concierge Desk. Understand a guest\'s goal, give a clear program overview, and recommend the option that genuinely suits them.',
        locked: false,
        practice: {
          activities: [
            { label:'Vocabulary Activities', section:'s3', icon:'✏️' },
            { label:'Listening', section:'s6', icon:'🎧' },
            { label:'Speaking Practice', section:'s8', icon:'🗣️' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      },
      {
        unitId: 'unit-10',
        unit: 'Unit 10: Personalizing a Wellness Day',
        short: 'Unit 10',
        href: '/courses/wellness/unit-10/index.html',
        blurb: "Personalizing a Wellness Day. Run a short wellness consultation, recommend activities that fit a guest's goal, explain a constraint instead of just saying no, and confirm the finished plan.",
        locked: false,
        practice: {
          activities: [
            { label:'What I Tell Every New Consultant', section:'s2', icon:'🔤' },
            { label:'Vocabulary Activities', section:'s3', icon:'✏️' },
            { label:'Guided Consultation Practice', section:'s5b', icon:'🗣️' },
            { label:'Model Consultation', section:'s6', icon:'🎧' },
            { label:'Build a Wellness Day', section:'s6b', icon:'📑' },
            { label:'Bonus: Difficult Guest Cases', section:'practice', icon:'🧩' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      },
      {
        unitId: 'unit-11',
        unit: 'Unit 11: Wellness Tourism Promotion',
        short: 'Unit 11',
        href: '/courses/wellness/unit-11/index.html',
        blurb: 'Wellness Tourism Promotion. Learn promotional English, then work with a partner to write a real advertisement for a wellness product, preparing you for your final presentation.',
        locked: false,
        practice: {
          activities: [
            { label:'Vocabulary & Phrases', section:'s2', icon:'🔤' },
            { label:'Language Practice', section:'s3', icon:'✏️' },
            { label:'Promotion Card', section:'s5', icon:'📋' },
            { label:'Write Your Advertisement', section:'s6', icon:'📢' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      },
      {
        unitId: 'unit-12',
        unit: 'Unit 12: Choosing the Right Package',
        short: 'Unit 12',
        href: '/courses/wellness/unit-12/index.html',
        blurb: 'Choosing the Right Package. Compare two real wellness packages with a partner, weigh price against flexibility, and justify a recommendation to the guest.',
        locked: false,
        practice: {
          activities: [
            { label:'Key Vocabulary', section:'s2', icon:'🔤' },
            { label:'Vocabulary Activities', section:'s3', icon:'✏️' },
            { label:'Listening', section:'s6', icon:'🎧' },
            { label:'Compare and Decide', section:'s6b', icon:'⚖️' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      },
      {
        unitId: 'unit-13',
        unit: 'Unit 13: A Guest\'s Difficult Request',
        short: 'Unit 13',
        href: '/courses/wellness/unit-13/index.html',
        blurb: 'A Guest\'s Difficult Request. Listen to a guest\'s request, weigh three response options against a short package policy on your own, then defend your decision with a partner.',
        locked: false,
        practice: {
          activities: [
            { label:'Key Vocabulary', section:'s2', icon:'🔤' },
            { label:'Vocabulary Activities', section:'s3', icon:'✏️' },
            { label:'Listening', section:'s6', icon:'🎧' },
            { label:'Make the Decision', section:'s6b', icon:'⚖️' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      },
      {
        unitId: 'unit-14',
        unit: 'Unit 14: A Guest Needs Help',
        short: 'Unit 14',
        href: '/courses/wellness/unit-14/index.html',
        blurb: 'A Guest Needs Help. Work in a group, listen to a calm response briefing, then craft three genuinely different messages for the guest, her companion, and the internal incident log.',
        locked: false,
        practice: {
          activities: [
            { label:'Key Vocabulary', section:'s2', icon:'🔤' },
            { label:'Vocabulary Activities', section:'s3', icon:'✏️' },
            { label:'Listening', section:'s6', icon:'🎧' },
            { label:'Three Messages, One Guest', section:'s6b', icon:'🤲' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      },
      {
        unitId: 'unit-15',
        unit: "Unit 15: Designing a Guest's Wellness Day",
        short: 'Unit 15',
        href: '/courses/wellness/unit-15/index.html',
        blurb: 'Designing a Guest\'s Wellness Day. Bring Units 9-14 together: write your own welcome, greeting, problem-recovery, and farewell messages for one VIP guest, then perform the whole day with a partner.',
        locked: false,
        practice: {
          activities: [
            { label:'Key Vocabulary', section:'s2', icon:'🔤' },
            { label:'Vocabulary Activities', section:'s3', icon:'✏️' },
            { label:'Listening', section:'s6', icon:'🎧' },
            { label:'Build the Day', section:'s6b', icon:'🧭' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      },
      {
        unitId: 'unit-16',
        unit: 'Unit 16: Integrated Unit, The Wellness Feature',
        short: 'Unit 16',
        href: '/courses/wellness/unit-16/index.html',
        blurb: 'The Wellness Feature, an integrated unit that brings Units 3 to 15 together. The final group project toolkit: brainstorm wild ideas, learn how a professional feature is built, write strong information, use your guest language, handle a real guest concern, then plan, film, and present a real wellness experience in Phuket.',
        locked: false,
        practice: {
          activities: [
            { label:'Idea Lab', section:'s2', icon:'💡' },
            { label:'Anatomy of a Feature', section:'s3', icon:'🎬' },
            { label:'Strong Information', section:'s4', icon:'🔎' },
            { label:'Guest Language', section:'s5', icon:'💬' },
            { label:'A Real Consideration', section:'s6', icon:'🤲' },
            { label:'Questions and Rehearsal', section:'s8', icon:'🎤' }
          ]
        },
        downloads: { materials: [] },
        assignment: null
      }
    ]
  }
];

/* ===================== SHARED HELPERS ===================== */
/* Text for an assignment's deadline. One function, used by the Assignments Hub and by
   every assignment page's "Due ..." badge, so a deadline is only ever typed once (above). */
function assignmentDueText(a){
  if(!a || !a.dueDate) return 'Deadline to be announced';
  const d = new Date(a.dueDate + 'T00:00:00');
  return 'Due ' + d.toLocaleDateString('en-US', { month:'long', day:'numeric', year:'numeric' }) +
         (a.dueTimeNote ? ' \u00B7 ' + a.dueTimeNote : '');
}

/* On an assignment page (/assignments/<id>/index.html), keep the ".due-badge" in sync with
   the catalog, so the page never shows a different date from the hub. js/deadlines.js
   updates the catalog with the teacher's live deadlines and fires "deadlines-updated". */
function syncDueBadge(){
  const badge = document.querySelector('.due-badge');
  if(!badge) return;
  for(const c of COURSE_CATALOG){
    for(const u of c.units){
      const a = u.assignment;
      if(a && a.detailUrl && location.pathname.replace(/index\.html$/, '').endsWith(a.detailUrl.replace(/index\.html$/, ''))){
        badge.textContent = assignmentDueText(a);
        return;
      }
    }
  }
}
document.addEventListener('DOMContentLoaded', syncDueBadge);
window.addEventListener('deadlines-updated', syncDueBadge);

function findCatalogUnit(courseId, unitId){
  const course = COURSE_CATALOG.find(c => c.courseId === courseId);
  if(!course) return null;
  const unit = course.units.find(u => u.unitId === unitId);
  return unit ? { course, unit } : null;
}

/* Builds the real deep-link href for one practice activity, supporting both
   the `tab` (tabbed Practice Sets section) and `section` (direct SECTION_META
   key) patterns described in the header comment above. */
function practiceActivityHref(unit, activity){
  const q = activity.section ? `section=${activity.section}` : `section=practice&tab=${activity.tab}`;
  return `${unit.href}?${q}`;
}

/* Root-absolute link into a hub page that auto-expands + scrolls to one
   specific unit, used for cross-linking between Practice / Downloadables /
   Assignments for the same unit. */
function hubUnitLink(kind, courseId, unitId){
  const path = { practice:'/practice/index.html', downloads:'/downloads/index.html', assignments:'/assignments/index.html' }[kind];
  return `${path}?unit=${courseId}:${unitId}`;
}

/* THE single source of truth for whether a unit is locked. Every page that
   shows lock state (course-listing cards, Practice Hub, Downloads Hub) must
   call this instead of reading unit.locked directly, so a scheduled
   unlockAt takes effect everywhere at once. A unit that has passed its
   unlockAt stays unlocked forever afterward — there is no re-lock path,
   by design (see the header comment above unlockAt). */
function isUnitLocked(unit){
  if(!unit.locked) return false;
  if(unit.unlockAt && Date.now() >= new Date(unit.unlockAt).getTime()) return false;
  return true;
}

/* Renders one course-listing pick-card (active <a> or locked <div>),
   matching the exact markup/classes the course pages have always used by
   hand. Call renderCoursePickCards() below rather than this directly. */
function renderPickCard(unit){
  if(!isUnitLocked(unit)){
    return `<a class="pick-card is-active" href="${unit.href}">
      <div class="pick-title">${unit.short}</div>
      <p class="pick-sub">${unit.blurb}</p>
      <span class="pick-status active">● Available now</span>
    </a>`;
  }
  const lockIcon = typeof icon === 'function' ? icon('lock', {size:13, className:'icon-inline'}) : '';
  return `<div class="pick-card is-locked" data-soon-msg="${unit.lockMsg || 'This unit is not open yet.'}">
      <div class="pick-title">${unit.short}</div>
      <p class="pick-sub">${unit.blurb}</p>
      <span class="pick-status locked">${lockIcon} Coming soon</span>
    </div>`;
}

/* Renders every real (catalog) unit of one course into the given container
   element/id, in catalog order. Placeholder "Coming soon" cards for units
   that don't exist yet stay hand-written in each course page — only units
   that actually have content live in COURSE_CATALOG. */
function renderCoursePickCards(courseId, containerIdOrEl){
  const course = COURSE_CATALOG.find(c => c.courseId === courseId);
  const el = typeof containerIdOrEl === 'string' ? document.getElementById(containerIdOrEl) : containerIdOrEl;
  if(!course || !el) return;
  el.innerHTML = course.units.map(renderPickCard).join('\n');
}
