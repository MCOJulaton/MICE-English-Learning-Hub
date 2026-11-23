/* Start here: Course Walk-Through (the first class meeting). Not one of the 15 lessons.
   Student-facing text: American English, A1 wording, no dashes. */

const UNIT = {
  number: 0,
  label: 'Start here',
  title: 'Course Walk-Through',
  book: '117 (the last page)',
  output: 'You know how this course works, and you know the correction symbols.',
  can: 'explain how this course works and read the correction symbols on my writing.',
  bloom: 'Remember, Understand, Apply',
  minutes: 30,

  steps: [
    {
      id: 'welcome', type: 'learn', title: 'Welcome to the course', bloom: 'Remember',
      sub: 'Principles of English Writing, course 6335126.', does: 'Meet your teachers and see when and where we meet.',
      points: [
        'You learn to write clear sentences, paragraphs, and a short essay.',
        'You also learn to use other people’s ideas in an honest way.',
        'The course has 15 lessons. Each lesson is one 3-hour class.'
      ],
      table: {
        title: 'Your teachers and your class',
        rows: [
          ['Thai teacher (Aj. Thanamwan)', 'Weeks 1 to 9'],
          ['Foreign teacher (Aj. Tina)', 'Weeks 10 to 17'],
          ['Group 1', 'Mondays, 08:30 to 11:30, room ECR3'],
          ['Group 2', 'Mondays, 13:30 to 16:30, room ECR1'],
          ['Credits', '3 credits: 3 hours in class and 6 hours of self-study each week']
        ]
      }
    },
    {
      id: 'aims', type: 'learn', title: 'Aims and goals', bloom: 'Understand',
      sub: 'What can you do at the end of the course?', does: 'See what you can do at the end of the course.',
      points: [
        'Explain the basic ideas and strategies of writing.',
        'Identify the parts of a paragraph.',
        'Choose the right words for your sentences.',
        'Write descriptive, narrative, and comparison texts, an essay, and citations.'
      ],
      models: [{
        title: 'Four words on your coursebook',
        hint: 'Tap each word. See what it means.',
        sentences: [
          { text: 'Plan', kind: 'k1', tag: '1', note: 'Think about your topic and your ideas before you write.' },
          { text: 'Organize', kind: 'k2', tag: '2', note: 'Put your ideas in a clear order.' },
          { text: 'Write', kind: 'k3', tag: '3', note: 'Write your first draft. Do not stop to fix every mistake.' },
          { text: 'Revise', kind: 'k4', tag: '4', note: 'Make your writing better. Then check the small mistakes.' }
        ],
        after: 'Good writers plan, organize, write, and revise. You will do this in every unit.'
      }]
    },
    {
      id: 'roadmap', type: 'learn', title: 'The 15 lessons', bloom: 'Remember',
      sub: 'Units 1 to 7. Each unit has two lessons (Unit 7 has three).', does: 'See the 15 lessons of the course.',
      points: [
        'Unit 1 is the first lesson of Unit 1. Unit 1.2 is the second lesson of Unit 1.',
        'You can open every lesson on your phone before and after class.'
      ],
      table: {
        title: 'Your roadmap',
        rows: [
          ['Unit 1 and 1.2', 'Why we write, word choice, tone, and style'],
          ['Unit 2 and 2.2', 'The writing process, getting ideas, editing, and the correction symbols'],
          ['Unit 3 and 3.2', 'The topic sentence, supporting sentences, and the conclusion'],
          ['Unit 4 and 4.2', 'Narrative writing: telling a story in order'],
          ['Unit 5 and 5.2', 'Descriptive writing: the five senses, spatial order, and details'],
          ['Unit 6 and 6.2', 'Comparison and contrast, and AI as a tool'],
          ['Unit 7, 7.2, and 7.3', 'Essay parts, avoiding plagiarism, and APA references']
        ]
      }
    },
    {
      id: 'rhythm', type: 'learn', title: 'How a lesson works', bloom: 'Understand',
      sub: 'Every lesson has the same rhythm.', does: 'Learn how every lesson works.',
      points: [
        'The lesson page on your phone is your helper before and after class.',
        'In class, we play games to learn. Teams win points together for accuracy and teamwork, not for speed.',
        'Every lesson ends with a writing task and a short exit check.'
      ],
      table: {
        title: 'The rhythm of a lesson',
        rows: [
          ['Warm-up', 'A short game or quiz'],
          ['Learn', 'A mini-lesson with examples'],
          ['Practice together', 'Work with a partner'],
          ['Break', 'Rest and talk'],
          ['Analyze and play', 'A team game'],
          ['Write', 'Your writing task'],
          ['Exit check', 'Two questions at the end'],
          ['Optional extras', 'More practice and sharing, when we have time']
        ]
      }
    },
    {
      id: 'think', type: 'learn', title: 'Six ways to think like a writer', bloom: 'Understand',
      sub: 'Every step on a lesson page shows a thinking level.', does: 'Learn the six thinking levels.',
      points: ['Look for the word “Thinking” at the top of each step. It shows the level you are using.'],
      table: {
        title: 'The six levels',
        rows: [
          ['Remember', 'Recall the key words and rules.'],
          ['Understand', 'Explain an idea in your own words.'],
          ['Apply', 'Use it in a sentence or a paragraph.'],
          ['Analyze', 'Find the parts and the problems.'],
          ['Evaluate', 'Decide what is good and what is not.'],
          ['Create', 'Write something new.']
        ]
      }
    },
    {
      id: 'symbols', type: 'learn', title: 'The correction symbols', bloom: 'Remember',
      sub: 'The code your teachers write on your work.', does: 'Learn the correction symbols your teachers use.',
      photo: { tall: true, file: 'pow-correction-symbols.jpg', alt: 'The Correction Symbols table from the coursebook, with the codes, kinds of error, and examples', caption: 'Correction Symbols, from your coursebook (the last page).' },
      points: [
        'Your teacher writes a code near a mistake. The code tells you the kind of mistake.',
        'You find the mistake and fix it yourself. Write the correct word above it.',
        'Then you read your writing one more time.',
        'The full table is on page 117 of your coursebook (the last page).'
      ],
      table: {
        title: 'The 18 codes',
        rows: [
          ['C', 'capitalization: My birthday is in january.'],
          ['P', 'punctuation: It’s a great movie?'],
          ['¶', 'new paragraph: (start a new paragraph)'],
          ['sp', 'spelling: We luve chocolate.'],
          ['WF', 'word form: He is a gently person.'],
          ['pl/sg', 'plural/singular mistake: I have three sister.'],
          ['s/v', 'subject-verb agreement: She like swimming.'],
          ['VT', 'verb tense mistake: Last week we have a great party.'],
          ['delete', 'delete (erase): a circle with a line: I’m going to shopping tonight. (delete “to”)'],
          ['^', 'add something: It is beautiful afternoon. (add “a”)'],
          ['ww', 'wrong word: Turn write at the corner.'],
          ['#', 'count/non-count mistake: How many money did you bring?'],
          ['conj.', 'conjunction mistake: And we studied drama.'],
          ['~', 'reverse word order: a curved line: That is a very book long.'],
          ['wo', 'word order mistake: I you see will later.'],
          ['/', 'separate these words: Class is over atthree.'],
          ['‿', 'should be one word: a curve under both words: Every body is late today.'],
          ['RW', 'rewrite (meaning unclear): I used to every often.']
        ],
        note: 'This is the Correction Symbols table from your coursebook (last page).'
      }
    },
    {
      id: 'symbolgame', type: 'game', title: 'Game: Read the Code', bloom: 'Apply',
      sub: 'Find what each code means. Win points!', does: 'Play a game with the correction symbols.',
      intro: 'You see a mistake with a code. Choose the kind of mistake. Get 10 points for a first-try answer.',
      rounds: [
        { lead: 'She like swimming.   [s/v]', q: 'What kind of mistake is it?', options: ['Subject-verb agreement', 'Spelling', 'Capitalization', 'Word order'], answer: 'Subject-verb agreement', why: 'It should be “She likes swimming.”', hint: 'The subject is “she.” Look at the verb.' },
        { lead: 'My birthday is in january.   [C]', q: 'What kind of mistake is it?', options: ['Punctuation', 'Capitalization', 'Verb tense', 'Wrong word'], answer: 'Capitalization', why: 'Months start with a capital letter: January.', hint: 'Look at the first letter of the month.' },
        { lead: 'We luve chocolate.   [sp]', q: 'What kind of mistake is it?', options: ['Spelling', 'Plural', 'Word form', 'Conjunction'], answer: 'Spelling', why: 'The correct spelling is “love.”', hint: 'The letters in one word are wrong.' },
        { lead: 'Last week we have a great party.   [VT]', q: 'What kind of mistake is it?', options: ['Wrong word', 'Verb tense', 'New paragraph', 'Spelling'], answer: 'Verb tense', why: '“Last week” needs the past tense: had.', hint: 'Look at “last week.”' },
        { lead: 'I have three sister.   [pl/sg]', q: 'What kind of mistake is it?', options: ['Plural or singular', 'Capitalization', 'Word order', 'Rewrite'], answer: 'Plural or singular', why: 'It should be “three sisters.”', hint: 'Look at the word after “three.”' },
        { lead: 'Turn write at the corner.   [ww]', q: 'What kind of mistake is it?', options: ['Spelling', 'Wrong word', 'Punctuation', 'Verb tense'], answer: 'Wrong word', why: 'The writer needs “right,” not “write.”', hint: 'The word is real, but it is not the right word.' },
        { lead: 'I you see will later.   [wo]', q: 'What kind of mistake is it?', options: ['Word order', 'Spelling', 'Capitalization', 'Plural'], answer: 'Word order', why: 'It should be “I will see you later.”', hint: 'The words are right, but the order is not.' },
        { lead: 'How many money did you bring?   [#]', q: 'What kind of mistake is it?', options: ['Count or non-count', 'Spelling', 'Word order', 'Capitalization'], answer: 'Count or non-count', why: 'Money is non-count. Say “How much money”.', hint: 'Can you count money like one, two, three?' }
      ]
    },
    {
      id: 'ai', type: 'choose', title: 'The AI rule: AI is a tool', bloom: 'Apply',
      sub: 'You are the writer. AI can help you learn.', does: 'Learn the AI rule for this course.',
      prompt: 'Ask. Check. Write in your own words. Say which tool you used. Is each action OK?',
      options: ['OK', 'Not OK'],
      hint: 'Not this one. AI can help you learn, but you write your own work.',
      items: [
        { q: 'You ask AI to explain a new word. Then you write your own sentence.', answer: 'OK', why: 'AI helps you learn. You still write.' },
        { q: 'You ask AI to write your paragraph. You hand it in.', answer: 'Not OK', why: 'It is not your own work. This is cheating.' },
        { q: 'AI gives you a fact. You check it in a book first.', answer: 'OK', why: 'AI can be wrong. Checking is smart.' },
        { q: 'You use AI and you do not tell your teacher.', answer: 'Not OK', why: 'Be honest. Write which tool you used.' }
      ]
    },
    {
      id: 'grading', type: 'learn', title: 'How your grade works: 50/50', bloom: 'Understand',
      sub: 'Two teachers. Each gives 50% of your grade.', does: 'See how your grade works.',
      points: [
        'Your grade is 50/50. The Thai teacher gives 50%. The foreign teacher gives 50%.',
        'Together, you can get 100%.',
        'Your teachers explain every assignment before you start it.'
      ],
      table: {
        title: 'Who gives which points',
        rows: [
          ['Thai teacher: 50% (Aj. Thanamwan)', 'In-class exercises 20% (Weeks 1 to 8). Attendance and participation 5%. Midterm exam 25% (Week 9).'],
          ['Foreign teacher: 50% (Aj. Tina)', 'Individual writing assignments 20% (Weeks 10 to 16: two writing assignments and the APA worksheet). Attendance and participation 5%. Final exam 25% (Week 17).'],
          ['Together', '100%']
        ],
        note: 'The five parts of the grade come from the course syllabus.'
      },
      lang: {
        title: 'Your final grade',
        rows: [
          ['A', 'Excellent: 80 to 100'],
          ['B+', 'Very good: 75 to 79'],
          ['B', 'Good: 70 to 74'],
          ['C+', 'Rather fair: 65 to 69'],
          ['C', 'Fair: 60 to 64'],
          ['D+', 'Rather poor: 55 to 59'],
          ['D', 'Poor: 50 to 54'],
          ['E', 'Unsatisfied: 0 to 49']
        ]
      }
    },
    {
      id: 'graded', type: 'learn', title: 'How your writing is graded', bloom: 'Understand',
      sub: 'Every writing task uses the same three parts.', does: 'See how a writing task is graded.',
      points: [
        'A writing task is worth 5 points.',
        'Your teacher looks at three things: grammar, word choice or connectors, and how you organize your ideas.',
        'Use the correction symbols to fix your mistakes before you hand it in.'
      ],
      table: {
        title: 'A writing task: 5 points',
        rows: [
          ['Grammar', '2 points. Are your sentences correct?'],
          ['Word choice and connectors', '2 points. Do you use good words, formal or informal words that fit, and transition words?'],
          ['Organization', '1 point. Are your ideas in a clear order? (For a story: is the story clear? For a paragraph: unity and coherence.)']
        ],
        note: 'This is the scoring in the course syllabus.'
      },
      lang: {
        title: 'Worksheets',
        rows: [
          ['Choose the Correct Word', '5 points (formal or informal words)'],
          ['Improve the Style', '5 points'],
          ['APA Referencing Worksheet', '10 points (ten references)']
        ]
      }
    },
    {
      id: 'rules', type: 'learn', title: 'Our class rules', bloom: 'Understand',
      sub: 'Simple rules to help us all learn.', does: 'Learn the class rules.',
      points: [
        'Come to class on time, every time.',
        'Bring your coursebook, a notebook, and a pen.',
        'Speak and write in English as much as you can.',
        'Listen to your classmates. Be kind and help your team.',
        'Write your own work. Say which tool you used.',
        'Use your phone for lesson activities and games.',
        'If you cannot come, tell your teacher.'
      ],
      table: {
        title: 'Good to know',
        rows: [
          ['Attendance', 'Your teachers will explain the attendance rule in class.']
        ]
      }
    },
    {
      id: 'firstwrite', type: 'yourturn', title: 'Your first writing', bloom: 'Create',
      sub: 'Write about yourself. Your teacher will read it.', does: 'Write your first short text for your teacher.',
      task: 'Write 5 to 8 sentences about yourself. Use your own words. Write on paper, in class. Your teacher reads it to see where to help you. There are no points for this. Later, your teacher marks it with the correction symbols and you fix the mistakes yourself.',
      topics: ['A. My daily life as a student', 'B. A place I like in Phuket', 'C. My favorite food and why I like it'],
      framesTitle: 'Useful frames',
      frames: [
        'My name is ______. I am ______ years old.',
        'I study ______ at PKRU.',
        'I like ______ because ______.',
        'On weekends, I ______.'
      ],
      levels: [
        { level: 'A1', text: 'Write 5 sentences. Short sentences are fine.' },
        { level: 'A2', text: 'Write 6 to 7 sentences. Use because or and.' },
        { level: 'B1', text: 'Write 8 sentences with a clear first sentence and a last sentence.' }
      ],
      checklist: [
        'I wrote complete sentences.',
        'I started every sentence with a capital letter.',
        'I put a period at the end of every sentence.',
        'My sentences are about one topic.',
        'I read my writing one more time.'
      ],
      selfStudy: 'Look at the correction symbols again. Next lesson, you get your writing back with symbols on it. Fix each mistake yourself.'
    }
  ],

  exit: {
    outcome: 'I can explain how this course works and read the correction symbols on my writing.',
    questions: [
      { q: 'What does the code “s/v” mean?', options: ['Subject-verb agreement', 'Spelling', 'New paragraph'], answer: 0 },
      { q: 'Can you hand in a paragraph that AI wrote?', options: ['No, it is not my own work.', 'Yes, if it is good.', 'Yes, if I change two words.'], answer: 0 }
    ]
  },
  doneText: 'You finished the Course Walk-Through. Now start Unit 1.',
  nextLink: ['../unit-1/index.html?week=1', 'Go to Unit 1']
};
