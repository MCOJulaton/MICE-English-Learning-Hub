/* Unit 2: Process of Writing (syllabus Unit 2, Weeks 3 to 4, coursebook pages 17 to 33).
   Includes the correction symbols from the end of the coursebook.
   Student-facing text: American English, A1 wording, no dashes. */

const UNIT = {
  number: 2,
  title: 'Process of Writing',
  book: '17 to 33',
  output: 'A paragraph about a person in your family, written with all the steps of the writing process.',
  can: 'plan, draft, revise, and edit a paragraph with my classmates’ help.',
  bloom: 'Remember, Understand, Apply, Analyze, Create',
  minutes: 40,
  weeks: [
    {
      "weekNo": 3,
      "title": "Getting Ideas and Starting the Process",
      "output": "A list or mind map and an outline for a paragraph about a person in your family.",
      "can": "name the steps of the writing process and get ideas for a paragraph.",
      "bloom": "Remember, Understand, Apply, Analyze",
      "minutes": 20,
      "book": "17 to 25",
      "plan": [
        [
          10,
          "Warm-up: mind map game: your family",
          "Remember",
          "core"
        ],
        [
          25,
          "Learn: the writing process and four ways to get ideas",
          "Understand",
          "core"
        ],
        [
          20,
          "Practice together: name the way to brainstorm; put the steps in order",
          "Apply",
          "core"
        ],
        [
          10,
          "Break",
          "",
          "break"
        ],
        [
          20,
          "Analyze and play: revising or editing?",
          "Analyze",
          "core"
        ],
        [
          40,
          "Write: a list or mind map and an outline for your family paragraph",
          "Create",
          "core"
        ],
        [
          10,
          "Exit check and wrap-up",
          "Evaluate",
          "core"
        ],
        [
          45,
          "Optional extras (choose any): free writing (coursebook Exercise 1, p. 22); play the lesson games again; share your mind map; the optional extras on this page: more exercises, a bonus game, and a team challenge",
          "",
          "optional"
        ]
      ],
      "exit": {
        "outcome": "I can name the steps of the writing process and get ideas for a paragraph.",
        "questions": [
          {
            "q": "Which is a way to brainstorm?",
            "options": [
              "Mind map",
              "Final copy",
              "Edit"
            ],
            "answer": 0
          },
          {
            "q": "Which job is revising (a big change)?",
            "options": [
              "Move a sentence to a better place.",
              "Fix a spelling mistake.",
              "Add a period."
            ],
            "answer": 0
          }
        ]
      }
    },
    {
      "weekNo": 4,
      "title": "Editing, Correction Symbols, and Unity",
      "output": "A paragraph about a person in your family, written with all the steps of the writing process.",
      "can": "plan, draft, revise, and edit a paragraph with my classmates’ help.",
      "bloom": "Remember, Apply, Analyze, Create",
      "minutes": 25,
      "book": "26 to 33",
      "plan": [
        [
          10,
          "Warm-up: quick quiz: correction symbols",
          "Remember",
          "core"
        ],
        [
          25,
          "Learn: editing, correction symbols, unity and coherence",
          "Understand",
          "core"
        ],
        [
          20,
          "Practice together: peer editing with the worksheet",
          "Apply",
          "core"
        ],
        [
          10,
          "Break",
          "",
          "break"
        ],
        [
          20,
          "Analyze and play: Games: Read the Code and The Odd Sentence",
          "Analyze",
          "core"
        ],
        [
          40,
          "Writing assignment: A person in your family",
          "Create",
          "core"
        ],
        [
          10,
          "Exit check and wrap-up",
          "Evaluate",
          "core"
        ],
        [
          45,
          "Optional extras (choose any): a second peer edit; symbol bingo; play the games again; the optional extras on this page: more exercises, a bonus game, and a team challenge",
          "",
          "optional"
        ]
      ],
      "assignment": "A person in your family"
    }
  ],

  steps: [
    {
      id: 'process', week: 1, type: 'learn', title: 'The writing process', bloom: 'Remember',
      sub: 'Writing takes time. It is never one step.', does: 'Learn the steps of the writing process.',
      points: [
        'Good writers write, change, and write again until the text says what they want.',
        'There are five steps: plan, draft, revise, edit, and write a final copy. Unity and coherence help you check your writing.',
        'At the end, you write a final copy.'
      ],
      models: [{
        title: 'Five steps to a paragraph',
        hint: 'Tap each step. See what it means.',
        sentences: [
          { text: 'Plan', kind: 'k1', tag: '1', note: 'Think about your topic and your reader. Brainstorm ideas. Choose the best ones.' },
          { text: 'Draft', kind: 'k2', tag: '2', note: 'Make an outline. Then write a rough draft fast. Do not stop to fix every mistake.' },
          { text: 'Revise', kind: 'k3', tag: '3', note: 'Look at the big things first: your ideas and the order of your ideas.' },
          { text: 'Edit', kind: 'k4', tag: '4', note: 'Then look at the small things: grammar, spelling, punctuation, and capital letters.' },
          { text: 'Final copy', kind: 'k1', tag: '5', note: 'Write a clean new copy. Keep your rough draft and second draft too.' }
        ],
        after: 'Do the big things first (revise). Do the small things last (edit).'
      }]
    },
    {
      id: 'brainstorm', week: 1, type: 'learn', title: 'Four ways to get ideas', bloom: 'Understand',
      sub: 'Brainstorming means writing many ideas. Do not worry if they are not perfect.', does: 'Learn four ways to brainstorm.',
      points: [
        'Making a list: write a list. Circle your best idea. Make a new list about it.',
        'Mind map: write the topic in the middle. Draw branches with short ideas.',
        'Free writing: write for 5 to 10 minutes without stopping. Do not fix mistakes.',
        'Asking questions: What is my topic? Why am I writing? Who will read it? What are my main points?'
      ],
      table: {
        title: 'Example: a paragraph about a family member',
        rows: [
          ['List 1', 'mother, father, sister, brother, grandmother'],
          ['Choice', 'brother (circle it)'],
          ['List 2', 'speaks well, practices every day, confident, tells stories, helps me'],
          ['Main idea', 'My brother is good at speaking in front of people.']
        ]
      }
    },
    {
      id: 'ways', week: 1, type: 'choose', title: 'Which way is it?', bloom: 'Understand',
      sub: 'Match each action with a way to brainstorm.', does: 'Name the four ways to brainstorm.',
      prompt: 'Choose the way to brainstorm.',
      options: ['Making a list', 'Mind map', 'Free writing', 'Asking questions'],
      hint: 'Not this one. Think about what the writer does.',
      items: [
        { q: 'You write for 5 minutes. You do not stop and you do not fix mistakes.', answer: 'Free writing', why: 'Free writing means writing fast without stopping.' },
        { q: 'You write the topic in the middle and draw branches around it.', answer: 'Mind map', why: 'A mind map is a diagram with branches.' },
        { q: 'You write the names of your family members and circle one.', answer: 'Making a list', why: 'A list helps you choose the best idea.' },
        { q: 'You ask: Who will read this? What is my purpose?', answer: 'Asking questions', why: 'Questions help you find ideas and plan.' }
      ]
    },
    {
      id: 'stepsorder', week: 1, type: 'order', title: 'Put the steps in order', bloom: 'Apply',
      sub: 'This is the order for your family paragraph.', does: 'Put the writing process in order.',
      prompt: 'Tap the steps in the right order.',
      items: [
        'Prewrite: make a list to get ideas.',
        'Organize: make a simple outline.',
        'Write the rough draft. Write ROUGH DRAFT at the top.',
        'Polish: peer edit and self edit. Write a second draft.',
        'Write a clean final copy.'
      ],
      why: 'Ideas first, then an outline, then a rough draft, then polish, then a final copy.', hint: 'You cannot polish a draft before you write it.'
    },
    {
      id: 'revedit', week: 1, type: 'pick', title: 'Revising or editing?', bloom: 'Analyze',
      sub: 'Big changes are revising. Small changes are editing.', does: 'Tell revising and editing apart.',
      prompt: 'Tap only the EDITING jobs (small details). Then press Check.',
      flag: 'editing',
      sets: [
        { lead: 'Which jobs are editing?',
          items: [
            { t: 'Fix a spelling mistake.', on: true },
            { t: 'Move a sentence to a better place.', on: false },
            { t: 'Add a period at the end of a sentence.', on: true },
            { t: 'Delete a sentence that is off topic.', on: false },
            { t: 'Use a capital letter for January.', on: true },
            { t: 'Add a better example.', on: false }
          ],
          why: 'Spelling, periods, and capital letters are small details. Moving, deleting, and adding ideas are revising.', hint: 'Editing is about spelling, punctuation, capital letters, and grammar.' }
      ]
    },
    {
      id: 'write2', week: 1, type: 'yourturn', title: 'Your turn: plan a paragraph', bloom: 'Create',
      sub: 'Brainstorm and make an outline. You write the paragraph next lesson.', does: 'Brainstorm and make an outline.',
      task: 'Choose one person in your family. Brainstorm with a list or a mind map. Then make a simple outline: one main idea and three supporting ideas. You will write the full paragraph in the next lesson. Do the coursebook exercises on pages {range}.',
      topics: [
        'A. My mother or my father',
        'B. My brother or my sister',
        'C. My grandmother or my grandfather',
        'D. Another person in my family'
      ],
      framesTitle: 'Useful frames',
      frames: [
        'My ______ is ______.',
        'He or she is good at ______.',
        'For example, ______.'
      ],
      levels: [
        { level: 'A1', text: 'Write a list of 8 words or ideas. Write a 4-line outline.' },
        { level: 'A2', text: 'Make a mind map. Add an example to each supporting idea.' },
        { level: 'B1', text: 'Make a mind map and an outline with an example for each idea.' }
      ],
      checklist: [
        'I wrote at least 8 ideas.',
        'I circled the best ideas.',
        'My outline has a main idea and three supporting ideas.',
        'All my ideas are about one person.'
      ],
      selfStudy: 'Do free writing for 5 minutes about the same person. Write fast. Do not stop and do not fix mistakes.'
    },
    {
          id: 'x21a',
          week: 1,
          type: 'choose',
          optional: true,
          title: 'Which way to brainstorm?',
          bloom: 'Understand',
          sub: 'Match each action with a way to get ideas.',
          does: 'Match each action with a way to get ideas.',
          prompt: 'Choose the way to brainstorm.',
          options: ['Making a list', 'Mind map', 'Free writing', 'Asking questions'],
          hint: 'Not this one. Read the sentence again.',
          items: [
            {
              q: 'You write “Who? What? Where? When? Why?” and answer each one.',
              answer: 'Asking questions',
              why: 'You ask questions to find ideas.'
            },
            {
              q: 'You write one idea under another: rice, noodles, soup, fish.',
              answer: 'Making a list',
              why: 'A list puts ideas one under another.'
            },
            {
              q: 'You put “my town” in the middle and draw lines to places, food, and people.',
              answer: 'Mind map',
              why: 'A mind map has branches.'
            },
            {
              q: 'You write nonstop for 5 minutes. You do not fix mistakes.',
              answer: 'Free writing',
              why: 'Free writing means writing fast without stopping.'
            },
            {
              q: 'You ask: Who will read this? What is my purpose?',
              answer: 'Asking questions',
              why: 'These are questions about your reader and your purpose.'
            },
            {
              q: 'You draw a circle for the topic and add branches with short words.',
              answer: 'Mind map',
              why: 'Branches around a topic make a mind map.'
            },
            {
              q: 'You write all the words you know about the sea.',
              answer: 'Making a list',
              why: 'A list collects words and ideas.'
            },
            {
              q: 'Your pen does not stop. You write whatever comes to your mind.',
              answer: 'Free writing',
              why: 'You do not stop and you do not fix mistakes.'
            }
          ]
        },
    {
          id: 'x21b',
          week: 1,
          type: 'game',
          optional: true,
          title: 'Bonus game: Which step is it?',
          bloom: 'Remember',
          sub: 'Play for points. Try to beat your best score.',
          does: 'Play a bonus game.',
          intro: 'Name the step of the writing process. 10 points for a right answer on the first try.',
          rounds: [
            {
              lead: 'You brainstorm and choose the best ideas.',
              q: 'Which step is it?',
              options: ['Plan', 'Draft', 'Revise', 'Edit', 'Final copy'],
              answer: 'Plan',
              why: 'Planning is thinking and choosing ideas.'
            },
            {
              lead: 'You write a rough draft fast.',
              q: 'Which step is it?',
              options: ['Plan', 'Draft', 'Revise', 'Edit', 'Final copy'],
              answer: 'Draft',
              why: 'A draft is your first full writing.'
            },
            {
              lead: 'You move a sentence to a better place.',
              q: 'Which step is it?',
              options: ['Plan', 'Draft', 'Revise', 'Edit', 'Final copy'],
              answer: 'Revise',
              why: 'Revising is about the big things: ideas and order.'
            },
            {
              lead: 'You fix a spelling mistake.',
              q: 'Which step is it?',
              options: ['Plan', 'Draft', 'Revise', 'Edit', 'Final copy'],
              answer: 'Edit',
              why: 'Editing is about the small things.'
            },
            {
              lead: 'You write a clean new copy.',
              q: 'Which step is it?',
              options: ['Plan', 'Draft', 'Revise', 'Edit', 'Final copy'],
              answer: 'Final copy',
              why: 'The last step is a clean copy.'
            },
            {
              lead: 'You make an outline and then write quickly.',
              q: 'Which step is it?',
              options: ['Plan', 'Draft', 'Revise', 'Edit', 'Final copy'],
              answer: 'Draft',
              why: 'In this course, the outline and the rough draft are part of drafting.'
            },
            {
              lead: 'You delete a sentence that is off topic.',
              q: 'Which step is it?',
              options: ['Plan', 'Draft', 'Revise', 'Edit', 'Final copy'],
              answer: 'Revise',
              why: 'Taking out an idea is a big change.'
            },
            {
              lead: 'You add a missing period.',
              q: 'Which step is it?',
              options: ['Plan', 'Draft', 'Revise', 'Edit', 'Final copy'],
              answer: 'Edit',
              why: 'Punctuation is a small detail.'
            }
          ]
        },
    {
          id: 'x21c',
          week: 1,
          type: 'learn',
          optional: true,
          title: 'Team challenge: Brainstorm race',
          bloom: 'Apply',
          sub: 'Work in teams of four. About 20 minutes.',
          does: 'Work with your team on paper.',
          points: [
            'Your teacher gives a topic, for example: A good friend.',
            'Round 1 (3 minutes): make a list. Round 2 (3 minutes): make a mind map. Round 3 (3 minutes): do free writing.',
            'Count your ideas after each round. Which way gave your team the most good ideas?',
            'Choose the best five ideas. Put them in a simple outline: one main idea and three supporting ideas.',
            'Share your outline with another team. Say one thing you like.'
          ]
        },
    {
      id: 'symbols', week: 2, type: 'learn', title: 'Correction symbols', bloom: 'Remember',
      sub: 'Teachers and classmates use these codes to show a mistake.', does: 'Learn the correction symbols.',
      photo: { tall: true, file: 'pow-correction-symbols.jpg', alt: 'The Correction Symbols table from the coursebook, with the codes, kinds of error, and examples', caption: 'Correction Symbols, from your coursebook (the last page).' },
      points: [
        'A symbol goes near the mistake. It tells you the kind of error.',
        'You then fix the mistake yourself. This is how you learn.',
        'The full table is on {symbols}.'
      ],
      table: {
        title: 'Correction symbols',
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
      id: 'symbolgame', week: 2, type: 'game', title: 'Game: Read the Code', bloom: 'Apply',
      sub: 'Find what each mark means. Win points!', does: 'Play a game with the correction symbols.',
      intro: 'You see a mistake with a code. Choose the kind of error. Get 10 points for a first-try answer.',
      rounds: [
        { lead: 'She like swimming.   [s/v]', q: 'What kind of mistake is it?', options: ['Subject-verb agreement', 'Spelling', 'Capitalization', 'Word order'], answer: 'Subject-verb agreement', why: 'It should be “She likes swimming.”', hint: 'The subject is “she.” Look at the verb.' },
        { lead: 'My birthday is in january.   [C]', q: 'What kind of mistake is it?', options: ['Punctuation', 'Capitalization', 'Verb tense', 'Wrong word'], answer: 'Capitalization', why: 'Months start with a capital letter: January.', hint: 'Look at the first letter of the month.' },
        { lead: 'We luve chocolate.   [sp]', q: 'What kind of mistake is it?', options: ['Spelling', 'Plural', 'Word form', 'Conjunction'], answer: 'Spelling', why: 'The correct spelling is “love.”', hint: 'The letters in one word are wrong.' },
        { lead: 'Last week we have a great party.   [VT]', q: 'What kind of mistake is it?', options: ['Wrong word', 'Verb tense', 'New paragraph', 'Spelling'], answer: 'Verb tense', why: '“Last week” needs the past tense: had.', hint: 'Look at “last week.”' },
        { lead: 'I have three sister.   [pl/sg]', q: 'What kind of mistake is it?', options: ['Plural or singular', 'Capitalization', 'Word order', 'Rewrite'], answer: 'Plural or singular', why: 'It should be “three sisters.”', hint: 'Look at the word after “three.”' },
        { lead: 'Turn write at the corner.   [ww]', q: 'What kind of mistake is it?', options: ['Spelling', 'Wrong word', 'Punctuation', 'Verb tense'], answer: 'Wrong word', why: 'The writer needs “right,” not “write.”', hint: 'The word is real, but it is not the right word.' },
        { lead: 'I you see will later.   [wo]', q: 'What kind of mistake is it?', options: ['Word order', 'Spelling', 'Capitalization', 'Plural'], answer: 'Word order', why: 'It should be “I will see you later.”', hint: 'The words are right, but the order is not.' },
        { lead: 'How many money did you bring?   [#]', q: 'What kind of mistake is it?', options: ['Count or non-count', 'Spelling', 'Word order', 'Capitalization'], answer: 'Count or non-count', why: 'Money is non-count. Say “How much money”.', hint: 'Can you count money like one, two, three?' },
        { lead: 'Class is over atthree.   [ / ]', q: 'What does the mark mean?', options: ['Separate these words', 'Add something', 'Delete a word', 'New paragraph'], answer: 'Separate these words', why: 'It should be “at three”.', hint: 'The slash goes between two words.' },
        { lead: 'It’s a great movie?   [P]', q: 'What kind of mistake is it?', options: ['Punctuation', 'Wrong word', 'Spelling', 'Verb tense'], answer: 'Punctuation', why: 'A statement ends with a period, not a question mark.', hint: 'Look at the last mark.' }
      ]
    },
    {
      id: 'unity', week: 2, type: 'learn', title: 'Unity and coherence', bloom: 'Understand',
      sub: 'Two ideas make a paragraph easy to read.', does: 'Learn unity and coherence.',
      points: [
        'Unity: every sentence is about one main idea. Do not go off topic.',
        'Coherence: the sentences are connected and easy to follow.',
        'Linking words help coherence: because, also, for example, when, so.'
      ],
      models: [{
        title: 'Example: a paragraph about a brother who speaks well',
        hint: 'Tap each line. See its job.',
        sentences: [
          { text: 'My brother is very good at speaking in front of people.', kind: 'k1', tag: 'Main idea', note: 'Every other sentence will be about this idea.' },
          { text: 'He practices every day because he wants to be confident.', kind: 'k2', tag: 'Reason', note: '“Because” joins the practice and the reason.' },
          { text: 'When he is on stage, he speaks clearly and tells interesting stories.', kind: 'k2', tag: 'Detail', note: '“When” shows the time. The detail is about his speaking.' },
          { text: 'I am proud of him because he works hard.', kind: 'k3', tag: 'Ending', note: 'The ending goes back to the brother and how the writer feels.' }
        ],
        after: 'No sentence is about something else, so there is unity. The ideas are in a clear order, so there is coherence.'
      }]
    },
    {
      id: 'unitygame', week: 2, type: 'game', title: 'Game: The Odd Sentence', bloom: 'Analyze',
      sub: 'Find the sentence that does not belong.', does: 'Play a game to find sentences that are off topic.',
      intro: 'The first line is the main idea. Choose the sentence that does NOT belong.',
      rounds: [
        { lead: 'Main idea: My mother is a kind person.', q: 'Which sentence does not belong?', options: ['She helps our neighbors.', 'She cooks for sick friends.', 'My bike is red.'], answer: 'My bike is red.', why: 'The bike is not about the mother.', hint: 'Which sentence is not about the mother?' },
        { lead: 'Main idea: Phuket is a great place for a vacation.', q: 'Which sentence does not belong?', options: ['The beaches are beautiful.', 'The food is delicious.', 'I have two English books.'], answer: 'I have two English books.', why: 'The books are not about Phuket.', hint: 'Which sentence is not about Phuket?' },
        { lead: 'Main idea: Exercise is good for you.', q: 'Which sentence does not belong?', options: ['It makes your body strong.', 'It helps you feel happy.', 'My teacher lives near the market.'], answer: 'My teacher lives near the market.', why: 'This sentence is about the teacher, not exercise.', hint: 'Which sentence is not about exercise?' },
        { lead: 'Main idea: My phone is very useful.', q: 'Which sentence does not belong?', options: ['I use it to look up new words.', 'I use it to talk with my family.', 'Rice is a popular food in Thailand.'], answer: 'Rice is a popular food in Thailand.', why: 'Rice is a different topic.', hint: 'Which sentence is not about the phone?' },
        { lead: 'Main idea: My best friend is funny.', q: 'Which sentence does not belong?', options: ['She tells jokes in class.', 'She makes everyone laugh.', 'The library closes at six o’clock.'], answer: 'The library closes at six o’clock.', why: 'The library is a different topic.', hint: 'Which sentence is not about the friend?' },
        { lead: 'Main idea: Learning English takes time.', q: 'Which sentence does not belong?', options: ['You need to practice every day.', 'You will make mistakes, and that is normal.', 'Mangoes are my favorite fruit.'], answer: 'Mangoes are my favorite fruit.', why: 'Mangoes are a different topic.', hint: 'Which sentence is not about learning English?' }
      ]
    },
    {
      id: 'yourturn', week: 2, assignment: "A person in your family", type: 'yourturn', title: 'Your turn', bloom: 'Create',
      sub: 'Write about a person in your family. Use the whole writing process.',
      task: 'Choose a person in your family. Write a paragraph about this person. Follow all five steps: prewrite, organize, rough draft, polish (peer edit and self edit), final copy. Your classmate checks your rough draft with the Peer-Editing Worksheet on page 25 of your coursebook. Then you check your second draft with the Self-Editing Worksheet on page 27.',
      framesTitle: 'Ways to begin',
      frames: [
        'My older sister taught me the importance of ______.',
        'My mother inspired me to always be ______.',
        'My brother helped me feel ______ when I ______.',
        'My father showed me how to ______.'
      ],
      levels: [
        { level: 'A1', text: 'Write 5 to 8 sentences. Short sentences are fine.' },
        { level: 'A2', text: 'Write 8 to 12 sentences with some linking words.' },
        { level: 'B1', text: 'Write about 200 words with a clear main idea and linking words.' }
      ],
      checklist: [
        'I made a list or a mind map first.',
        'I made a simple outline.',
        'My first sentence names the person and the main idea.',
        'Every sentence has at least one subject and one verb.',
        'I used my classmate’s comments to write a second draft.',
        'I checked my second draft with the correction symbols.',
        'I handed in my rough draft, second draft, and final copy.'
      ],
      selfStudy: 'Make a list of your own grammar trouble spots (for example verb tense or articles). Check for one of them in every paragraph you write this semester. Symbols are on {symbols}.'
    },
    {
          id: 'x22a',
          week: 2,
          type: 'choose',
          optional: true,
          title: 'What does the code mean?',
          bloom: 'Apply',
          sub: 'Read the sentence and the code. Name the kind of mistake.',
          does: 'Read the sentence and the code. Name the kind of mistake.',
          prompt: 'Choose the kind of mistake.',
          hint: 'Not this one. Read the sentence again.',
          items: [
            {
              q: 'My brother lives in bangkok. [C]',
              options: ['Capitalization', 'Punctuation', 'Wrong word', 'Spelling'],
              answer: 'Capitalization',
              why: 'City names start with a capital letter.'
            },
            {
              q: 'Yesterday I go to the market. [VT]',
              options: ['Verb tense', 'Spelling', 'Word order', 'Plural or singular'],
              answer: 'Verb tense',
              why: 'Yesterday needs the past tense: went.'
            },
            {
              q: 'It was a beutiful day. [sp]',
              options: ['Spelling', 'Capitalization', 'Verb tense', 'Add something'],
              answer: 'Spelling',
              why: 'The word is beautiful.'
            },
            {
              q: 'He is a very happiness boy. [WF]',
              options: ['Word form', 'Wrong word', 'Add something', 'Capitalization'],
              answer: 'Word form',
              why: 'Use the adjective: happy.'
            },
            {
              q: 'I can see three bird. [pl/sg]',
              options: ['Plural or singular', 'Punctuation', 'Verb tense', 'Spelling'],
              answer: 'Plural or singular',
              why: 'Three needs a plural noun: birds.'
            },
            {
              q: 'It is ^ nice day. [^]',
              options: ['Add something', 'Delete', 'Rewrite', 'Wrong word'],
              answer: 'Add something',
              why: 'Add a: It is a nice day.'
            },
            {
              q: 'We need some informations. [#]',
              options: ['Count or non-count', 'Spelling', 'Word order', 'Punctuation'],
              answer: 'Count or non-count',
              why: 'Information has no plural form.'
            },
            {
              q: 'I tired very. [wo]',
              options: ['Word order', 'Capitalization', 'Spelling', 'Add something'],
              answer: 'Word order',
              why: 'The order is: I am very tired.'
            }
          ]
        },
    {
          id: 'x22b',
          week: 2,
          type: 'game',
          optional: true,
          title: 'Bonus game: Fix it',
          bloom: 'Apply',
          sub: 'Play for points. Try to beat your best score.',
          does: 'Play a bonus game.',
          intro: 'You see a mistake with a code. Choose the correct sentence. 10 points for a right answer on the first try.',
          rounds: [
            {
              lead: 'He go to school every day.   [s/v]',
              q: 'Which sentence is correct?',
              options: [
                'He goes to school every day.',
                'He going to school every day.',
                'He go to schools every day.'
              ],
              answer: 'He goes to school every day.',
              why: 'The subject “he” needs “goes.”'
            },
            {
              lead: 'my sister is tall.   [C]',
              q: 'Which sentence is correct?',
              options: ['My sister is tall.', 'My Sister is tall.', 'my sister Is tall.'],
              answer: 'My sister is tall.',
              why: 'A sentence starts with a capital letter.'
            },
            {
              lead: 'We played football yesterday?   [P]',
              q: 'Which sentence is correct?',
              options: [
                'We played football yesterday.',
                'We play football yesterday.',
                'We played football, yesterday?'
              ],
              answer: 'We played football yesterday.',
              why: 'A statement ends with a period.'
            },
            {
              lead: 'I buyed a new bag.   [VT]',
              q: 'Which sentence is correct?',
              options: ['I bought a new bag.', 'I buy a new bag.', 'I buys a new bag.'],
              answer: 'I bought a new bag.',
              why: 'The past tense of buy is bought.'
            },
            {
              lead: 'She is a good singger.   [sp]',
              q: 'Which sentence is correct?',
              options: ['She is a good singer.', 'She is a good singgar.', 'She is a good sinjer.'],
              answer: 'She is a good singer.',
              why: 'The word is singer.'
            },
            {
              lead: 'There are three book on the table.   [pl/sg]',
              q: 'Which sentence is correct?',
              options: [
                'There are three books on the table.',
                'There is three book on the table.',
                'There are three bookes on the table.'
              ],
              answer: 'There are three books on the table.',
              why: 'Three needs a plural noun.'
            },
            {
              lead: 'I like very much pizza.   [wo]',
              q: 'Which sentence is correct?',
              options: ['I like pizza very much.', 'I very much like pizza.', 'Pizza I like very much.'],
              answer: 'I like pizza very much.',
              why: 'Put “very much” after the object.'
            },
            {
              lead: 'He is a care person.   [WF]',
              q: 'Which sentence is correct?',
              options: [
                'He is a careful person.',
                'He is a carely person.',
                'He is a caring of person.'
              ],
              answer: 'He is a careful person.',
              why: 'Use the adjective careful.'
            }
          ]
        },
    {
          id: 'x22c',
          week: 2,
          type: 'learn',
          optional: true,
          title: 'Team challenge: Error hunt',
          bloom: 'Evaluate',
          sub: 'Work in teams of three. About 15 minutes.',
          does: 'Work with your team on paper.',
          points: [
            'Your teacher gives each team a short paragraph with 8 mistakes and one sentence that is off topic.',
            'Find the mistakes. Write the correction symbol near each one. Use the symbols from the coursebook.',
            'Cross out the sentence that is off topic. Say why it breaks unity.',
            'Swap papers with another team. Fix the marked mistakes in the correct form.',
            'Count: How many mistakes did your team find? Which symbol did you use the most?'
          ]
        }
  ],

  exit: {
    outcome: 'I can plan, draft, revise, and edit a paragraph with my classmates’ help.',
    questions: [
      { q: 'Which job is revising (a big change)?', options: ['Move a sentence to a better place.', 'Fix a spelling mistake.', 'Add a period.'], answer: 0 },
      { q: 'A teacher writes “s/v” near “She like swimming.” What does it mean?', options: ['Subject-verb agreement mistake', 'Spelling mistake', 'New paragraph'], answer: 0 }
    ]
  }
};
