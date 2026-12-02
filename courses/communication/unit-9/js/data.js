/* ===================== UNIT 9 CONTENT DATA — SOCIOLOGY: AGREE, DISAGREE & DISCUSS =====================
   Sociology Day 2 (Speaking Day) — continues Unit 8, paired with the same
   real Q: Skills for Success Unit 4 recordings (licensed audio, see
   /assets/audio/comm-unit9/). Comprehension questions, grammar practice,
   and speaking prompts below are ORIGINAL, written for this site — not
   copied from the textbook. Correct answers for the "Consider the Ideas"
   checklist are grounded in the real Teacher's Book answer key.

   Redesigned to be practice-heavy with minimal explanation, A1-A2 language
   throughout. The two comprehension checks with a real, objective answer key
   (the reduced-pronoun dialogue and the Consider the Ideas checklist) are no
   longer scattered mid-unit — they're combined into one Listening Quiz at
   the end (Section 6). Section 3's "listen and decide" exchanges stay where
   they are: the real recording has no single correct answer there, so it
   remains an open discussion prompt, not a quiz item. The old free-time
   group discussion assignment is replaced with a pair video speaking task
   on a current, simple trend statement (Section 5) — same target language
   (pronouns, agree/disagree expressions, reduced pronunciation), same real
   Teacher's Book rubric skills, updated to a video-submission format. The
   topic list lives directly in Section 5, right under "How to do it,"
   there is no separate topic-picking section. Students write their own
   script from the topic themselves, the site does not template it for
   them. The rubric criteria are reproduced from the real Teacher's Book
   rubric for the instructor's own grading use, adapted for the video
   format. */

const SECTION_META = [
  {key:'cover', label:'Cover'},
  {key:'s0', label:'Quick Start: Do You Agree?'},
  {key:'s1', label:'Grammar: Pronouns (optional)'},
  {key:'s2', label:"Let's Discuss It"},
  {key:'s3', label:'Speaking Skill: Agree & Disagree'},
  {key:'s6', label:'Listening Quiz (optional)'},
  {key:'s4', label:'Practice: Agree or Disagree Chats'},
  {key:'s5', label:'Speaking Task: Agree or Disagree Video'},
  {key:'exit', label:'Exit Ticket'},
  {key:'complete', label:'Complete'}
];

const COURSE_META = {
  course: 'English for Communication',
  courseCode: 'communication',
  unit: 'Unit 9, Sociology: Agree, Disagree & Discuss',
  unitCode: 'unit-9'
};

/* ===== Assets ===== */
const SECTION_PHOTOS = {
  hero: { src:'../../../assets/images/comm-u9-hero.jpg', alt:'Two students smiling at each other, one holding a green AGREE card, the other holding an orange DISAGREE card' }
};

/* ===== Lesson Objectives (ADDIE Design: state objectives before instruction) =====
   Shown on the cover and repeated briefly at the top of Section 1, so the
   lesson opens with a clear "what you will be able to do," not straight
   into a grammar table. Ordered to match the unit's actual Bloom's arc:
   Remember/Understand pronouns (S1-S2) -> Understand/Apply agree-disagree
   language (S3) -> Analyze/Evaluate an opinion (S4) -> Create a real,
   graded spoken output (S5) -> Remember/Understand review quiz (S6). */
const LESSON_OBJECTIVES = [
  'Say your opinion: "I think ___."',
  'Agree or disagree politely: "I agree." "I don\'t agree." "I\'m not sure about that."',
  'Give one reason with "because."',
  'Answer your partner and keep talking for about 30 seconds.'
];


/* ===== Section 0: Quick Start — Do You Agree? =====
   A true topic intro, not an explanation: students just react to a few
   simple, everyday opinions before any teaching happens. This introduces
   "agreeing and disagreeing" as a real thing people do, in Section 1 (not
   buried later in Section 3), and gives the lesson a genuine hook (ADDIE
   Design / Gagné "gain attention") before the grammar starts. Ungraded on
   purpose — there is no right answer, only a reaction. */
const QUICK_START_STATEMENTS = [
  'Coffee is better than tea.',
  'Weekends should be three days long.',
  'It is better to study at night than in the morning.'
];

/* ===== Audio tracks (real licensed recordings) ===== */
const AUDIO = {
  pronExamples: '../../../assets/audio/comm-unit9/04-pronunciation-examples.mp3',
  pronActivity: '../../../assets/audio/comm-unit9/05-pronunciation-activity.mp3',
  speakExamples: '../../../assets/audio/comm-unit9/06-speaking-skill-examples.mp3',
  speakActivity: '../../../assets/audio/comm-unit9/07-speaking-skill-activity.mp3',
  considerIdeas: '../../../assets/audio/comm-unit9/08-consider-the-ideas.mp3'
};

/* ===== Section 1: Grammar — Subject and Object Pronouns =====
   Opens with a short "why this matters" hook (ADDIE Design: connect the
   grammar point to the unit's real communicative function before drilling
   forms) — people constantly use pronouns while agreeing or disagreeing. */
const PRONOUN_HOOK = {
  line1: 'A: I really don\'t like fast food.',
  line2: 'B: I don\'t either! It has too much sugar.',
  note: 'Notice how B agreed there, and used a pronoun to do it. That is exactly what you are about to practice: agreeing or disagreeing, in a full, correct sentence.'
};
/* ===== Sentence practice: build an agree/disagree sentence with the right pronoun =====
   Replaces the old standalone pronoun drills (circle-the-pronoun, replace-the-noun),
   which had no connection to the rest of the unit. Every item here is a statement
   plus two full-sentence replies, same pronoun, only the case changes, so this is
   the exact grammar point (subject vs object pronouns) practiced inside the unit's
   real skill: reacting to a statement. Deliberately mixes agree and disagree, and
   varies the opening phrase each time ("That's true," "I don't think so," "Not
   really," and so on) instead of repeating plain "I agree" / "I disagree" ten
   times, so students see there are many natural ways to react, before Section 4
   teaches the specific set phrases. First 5 test the subject slot (before the
   verb), next 5 test the object slot (after the verb or a preposition), covering
   I/me, he/him, she/her, we/us, they/them once each, in order, in both halves. */
const PRONOUN_SENTENCE_PRACTICE = [
  {statement:'Coffee is better than tea.', a:'I think so too. I drink it every morning.', b:'I think so too. Me drink it every morning.', correct:'a'},
  {statement:'Anan is a hardworking student.', a:'That\'s true. Him studies every day.', b:'That\'s true. He studies every day.', correct:'b'},
  {statement:'Nok is a talented singer.', a:'Yes, that\'s right. She has a beautiful voice.', b:'Yes, that\'s right. Her has a beautiful voice.', correct:'a'},
  {statement:'Working alone is better than group work.', a:'I don\'t think so. Us learn more from working together.', b:'I don\'t think so. We learn more from working together.', correct:'b'},
  {statement:'Somchai and Pim are good dancers.', a:'I agree. They practice every weekend.', b:'I agree. Them practice every weekend.', correct:'a'},
  {statement:'Fast food is good for you.', a:'I disagree. Doctors always warn I about it.', b:'I disagree. Doctors always warn me about it.', correct:'b'},
  {statement:'Teachers should give more homework.', a:'I don\'t agree. Teachers shouldn\'t give we more work.', b:'I don\'t agree. Teachers shouldn\'t give us more work.', correct:'b'},
  {statement:'Somchai is a great soccer player.', a:'Definitely. Everyone respects him.', b:'Definitely. Everyone respects he.', correct:'a'},
  {statement:'My classmates are unfriendly.', a:'Not really. I enjoy talking to they.', b:'Not really. I enjoy talking to them.', correct:'b'},
  {statement:'Nok is difficult to work with.', a:'I don\'t think that\'s true. Everyone likes her.', b:'I don\'t think that\'s true. Everyone likes she.', correct:'a'}
];

/* ===== Section 2, main activity: Let's Discuss It =====
   A real discussion, not a quiz: a statement, students decide agree or disagree
   with a partner and say why out loud, in a full sentence, using what Section 1
   just built. No on-screen right answer, this is spoken practice, one step
   closer to the real graded video in Section 4. A model sentence appears after
   they click, for comparison, not correction. */
const DISCUSS_STATEMENTS = [
  {id:'uniform', text:'Students should wear school uniforms.', model:'"I agree because uniforms look nice."'},
  {id:'cook', text:'Everyone should learn how to cook.', model:'"I agree because cooking is useful."'},
  {id:'reading', text:'Reading books is more useful than watching videos.', model:'"I don\'t agree because videos are fun."'},
  {id:'city', text:'Living in a big city is better than living in a small town.', model:'"I don\'t agree because a small town is quiet."'},
  {id:'translator', text:'It is okay to use a translator app during an English test.', model:'"I don\'t agree because we do not learn English."'}
];
const DISCUSS_REQUIRED = 3;


/* ===== Section 2, bonus activity: Pronunciation — Reduced Pronouns (real audio) =====
   Demoted to optional practice, not required to move on. Kept because Section 6's
   Listening Quiz, Part A, reuses this exact same dialogue with blanks. */
const REDUCED_TIP = [
  'In fast speech, he, him, her, and them often lose their first sound.',
  'This does not happen at the start of a sentence.'
];
const REDUCED_DIALOGUE = [
  {line:'A: Did you invite Anan to the game night?', blank:false},
  {line:'B: Yes, I invited ___. He said ___ will come after work.', answers:['him','he']},
  {line:'A: What about Pim? Did you ask ___?', answers:['her']},
  {line:'B: Not yet. I will call ___ tonight.', answers:['her']}
];

/* ===== Section 3: Speaking Skill — Agreeing and Disagreeing =====
   Each phrase has a real generated audio file (British female voice, not
   browser text-to-speech, which sounded robotic on many devices) instead of
   a live speak() call. */
const AGREE_FRAMES = [
  {ex:'I think ___ because ___.', say:'I think English is useful because we can talk to many people.'},
  {ex:'I agree because ___.', say:'I agree because it is fun.'},
  {ex:"I don't agree because ___.", say:"I don't agree because it is too expensive."},
  {ex:"I'm not sure about that.", say:"I'm not sure about that."}
];
const AGREE_PHRASES = [
  {type:'Agreeing', ex:'I do too.', audio:'../../../assets/audio/comm-unit9/phrase-i-do-too.mp3'},
  {type:'Agreeing', ex:'Me too.', audio:'../../../assets/audio/comm-unit9/phrase-me-too.mp3'},
  {type:'Agreeing', ex:"I don't either.", audio:'../../../assets/audio/comm-unit9/phrase-i-dont-either.mp3'},
  {type:'Agreeing', ex:'Me neither.', audio:'../../../assets/audio/comm-unit9/phrase-me-neither.mp3'},
  {type:'Disagreeing (politely)', ex:"Oh, I don't know.", audio:'../../../assets/audio/comm-unit9/phrase-oh-i-dont-know.mp3'},
  {type:'Disagreeing (politely)', ex:"I'm not sure about that.", audio:'../../../assets/audio/comm-unit9/phrase-not-sure.mp3'}
];
const AGREE_LISTEN_PROMPTS = [
  'Exchange 1: A talks about a free-time activity. Does B agree or disagree?',
  'Exchange 2: A shares an opinion about board games. Does B agree or disagree?',
  'Exchange 3: A says an activity is relaxing. Does B agree or disagree?',
  'Exchange 4: A talks about spending time with friends. Does B agree or disagree?',
  'Exchange 5: A shares a strong opinion. Does B agree or disagree?',
  'Exchange 6: A asks a question about free time. Does B agree or disagree?'
];
const AGREE_CREATE_PROMPTS = [
  'My favorite free-time activity is ___ because ___.',
  'I think ___ is a good hobby because ___.',
  'On weekends, I like ___ because ___.',
  'I don\'t like ___ because ___.'
];


/* ===== Section 4: Consider the Ideas (real audio, checklist) ===== */
const CONSIDER_ACTIVITIES = [
  {id:'hiking', label:'Hiking', mentioned:true},
  {id:'tennis', label:'Playing tennis', mentioned:true},
  {id:'soccer', label:'Playing soccer', mentioned:false},
  {id:'gym', label:'Going to the gym', mentioned:false},
  {id:'reading', label:'Reading books', mentioned:true},
  {id:'plays', label:'Going to plays', mentioned:true},
  {id:'museum', label:'Going to a museum', mentioned:true},
  {id:'concerts', label:'Going to concerts', mentioned:true},
  {id:'dance', label:'Taking dance classes', mentioned:true},
  {id:'computer', label:'Taking computer classes', mentioned:true},
  {id:'beach', label:'Lying on the beach', mentioned:true},
  {id:'videogames', label:'Playing video games', mentioned:false}
];

/* ===== Section 5: Speaking Task — Agree or Disagree (graded, real video) =====
   Replaces the old "Have a Group Discussion" assignment (free-time
   activities) with a real, graded pair video speaking task. The topics
   below are given right on this same section, right under "How to do
   it" — there is no separate topic-picking page. Students write their
   own script from the topic themselves, off-screen; the site only gives
   the situation, not a script template. Same target language (pronouns,
   agree/disagree expressions, reduced pronunciation), same real Teacher's
   Book rubric skills, updated for a pair-video format instead of a group
   discussion. This is its own graded speaking task, not the site's other
   "Unit Assignment." */
const TREND_STATEMENTS = [
  {id:'socialmedia', text:'Social media is good for students.'},
  {id:'online', text:'Online classes are better than classroom classes.'},
  {id:'phones', text:'Students should use their phones in class.'},
  {id:'kpop', text:'K-pop is the best music right now.'},
  {id:'fastfood', text:'Fast food is bad for your health.'},
  {id:'pets', text:'Cats are better pets than dogs.'},
  {id:'shortvideo', text:'Short videos, like TikTok, are better than long videos.'}
];

/* ===== Model dialogue for the Speaking Task =====
   A worked example, shown before students write their own script, so they see
   the format once (short back-and-forth, correct pronouns, a phrase from
   Section 4, one simple reason) instead of guessing what "a script" means.
   Deliberately uses a topic from Section 1's warm-up, not one of the 8 real
   graded topics below, so it never doubles as a ready-made answer. */
const MODEL_DIALOGUE = {
  topic: 'Weekends should be three days long.',
  lines: [
    'A: I think weekends should be three days long because we can rest.',
    'B: I\'m not sure about that. I don\'t agree because we will have more homework.',
    'A: Maybe. But I need more rest.',
    'B: OK, I understand. I like two days because I see my friends.',
    'A: Me too! Two days is good for friends.'
  ]
};

const ASSIGNMENT = {
  title: 'Speaking Task: Agree or Disagree',
  prompt: 'Record a short video with your seatmate about a topic below.',
  steps: [
    'Sit with your seatmate.',
    'Choose one topic from the list below.',
    'Talk together. One of you agrees. The other disagrees. You can use notes, but do not read every word.',
    'Say your opinion: "I think ___."',
    'Agree or disagree politely: "I agree because ___." "I don\'t agree because ___." "I\'m not sure about that."',
    'Give one reason with "because".',
    'Answer your partner and keep talking.',
    'Practice 1 or 2 times. Then record your conversation. About 30 seconds is enough (up to 1 minute is OK).',
    'Send the video to your teacher.'
  ]
};

const RUBRIC_ROWS = [
  {lbl:'I said my opinion: "I think ___."', sub:'It was clear what I think.'},
  {lbl:'I agreed or disagreed politely.', sub:'"I agree." "I don\'t agree." "I\'m not sure about that."'},
  {lbl:'I gave one reason with "because."', sub:'A short reason is enough.'},
  {lbl:'I answered my partner and kept talking.', sub:'About 30 seconds.'}
];

const RUBRIC_SCALE = [
  {pts:3, label:'Yes!', note:'I did this.'},
  {pts:2, label:'Almost', note:'I did part of this.'},
  {pts:1, label:'Not yet', note:'I need more practice.'}
];


/* ===================== OBE REVISION (2026-10-23) =====================
   Built backward from the output: a 30 to 60 second pair video, one agrees and one
   disagrees, each with one reason, with pronouns right. Changes: the Listening Quiz
   now comes BEFORE the task (it is input, not an ending); a new live, unscripted
   practice section (Section 6) comes before the video, so the video does not turn
   into reading; the pronoun sentences can be heard and said; the graded video has its
   own assignment page and a live deadline. The existing 5-row, 20-point rubric stays. */
const PRACTICE_CHAT = {
  steps: [
    'Sit with a partner. Student A reads a statement. Student B says an opinion with ONE reason.',
    'Use a frame: I think ___ because ___. I agree because ___. I don’t agree because ___. I’m not sure about that.',
    'Do 3 statements. Try not to read. Say it.',
    'Change partners and do it again. Then you are ready to record.'
  ],
  statements: [
    'Coffee is better than tea.',
    'Students should use their phones in class.',
    'Cats are better pets than dogs.',
    'Short videos are better than long videos.',
    'Fast food is bad for your health.'
  ],
  starters: [
    'I think ___ because ___.',
    'I agree because ___.',
    'I don’t agree because ___.',
    'I’m not sure about that.',
    'Why do you think so?'
  ]
};

const PRACTICE_CHECKLIST = [
  'Said an opinion: "I think ___."',
  'Agreed or disagreed politely.',
  'Gave one reason with "because."',
  'Answered my partner and kept talking.'
];


/* Exit ticket (shared component js/exit-ticket.js): 2 questions tied to the output, a confidence rating, and an optional note. */
const EXIT_CFG = {
  "outcome": "I can say my opinion, agree or disagree politely, and give one reason.",
  "questions": [
    {
      "q": "Which sentence agrees and gives a reason?",
      "options": [
        "I agree because it is fun.",
        "I agree.",
        "Because it is fun."
      ],
      "correct": 0
    },
    {
      "q": "Which phrase disagrees politely?",
      "options": [
        "That is wrong.",
        "I’m not sure about that.",
        "Me too."
      ],
      "correct": 1
    }
  ]
};
