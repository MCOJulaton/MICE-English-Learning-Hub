/* Unit 6: Comparison and Contrast Writing (syllabus Unit 6, Weeks 12 to 13, coursebook pages 74 to 84).
   Student-facing text: American English, A1 wording, no dashes. */

const UNIT = {
  number: 6,
  title: 'Comparison and Contrast Writing',
  book: '74 to 84',
  output: 'A comparison and contrast paragraph (10 to 12 sentences) with clear organization, transition signals, and specific details.',
  can: 'compare two things and show how they are alike and different.',
  bloom: 'Remember, Understand, Apply, Analyze, Create',
  minutes: 40,
  weeks: [
    {
      "weekNo": 12,
      "title": "Comparing and Contrasting",
      "output": "Three sentences that compare and contrast two things, with the right connecting words.",
      "can": "compare and contrast two things with connecting words, and name a way to organize.",
      "bloom": "Remember, Understand, Apply, Analyze",
      "minutes": 25,
      "book": "74 to 82",
      "plan": [
        [
          10,
          "Warm-up: cats or dogs? stand on a side",
          "Remember",
          "core"
        ],
        [
          25,
          "Learn: comparison and contrast; block and point-by-point; connecting words",
          "Understand",
          "core"
        ],
        [
          20,
          "Practice together: name the pattern; find the differences",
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
          "Analyze and play: Game: Connector Rush",
          "Analyze",
          "core"
        ],
        [
          40,
          "Write: three sentences that compare two things",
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
          "Optional extras (choose any): coursebook Exercises 1 to 3; outline strips; play the game again; the optional extras on this page: more exercises, a bonus game, and a team challenge",
          "",
          "optional"
        ]
      ],
      "exit": {
        "outcome": "I can compare and contrast two things with connecting words, and name a way to organize.",
        "questions": [
          {
            "q": "Which word shows a difference?",
            "options": [
              "whereas",
              "likewise",
              "both"
            ],
            "answer": 0
          },
          {
            "q": "In point-by-point organization, you…",
            "options": [
              "talk about one point at a time for both subjects",
              "talk about all similarities, then all differences",
              "talk about only one subject"
            ],
            "answer": 0
          }
        ]
      }
    },
    {
      "weekNo": 13,
      "title": "AI as a Tool, and Your Comparison",
      "output": "A comparison and contrast paragraph (10 to 12 sentences) with clear organization and transition signals.",
      "can": "compare two things in a paragraph, and use AI as a helper in an honest way.",
      "bloom": "Apply, Analyze, Evaluate, Create",
      "minutes": 30,
      "book": "82 to 84",
      "plan": [
        [
          10,
          "Warm-up: AI quiz: true or false?",
          "Remember",
          "core"
        ],
        [
          25,
          "Learn: AI as a tool; how to use AI in a smart way; warning signs",
          "Understand",
          "core"
        ],
        [
          20,
          "Practice together: is the AI answer right?; plan your comparison",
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
          "Analyze and play: Game: Helper or Writer?",
          "Analyze",
          "core"
        ],
        [
          40,
          "Writing assignment: Studying online and studying onsite",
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
          "Optional extras (choose any): fact-check lab; warning signs; play the game again; the optional extras on this page: more exercises, a bonus game, and a team challenge",
          "",
          "optional"
        ]
      ],
      "exit": {
        "outcome": "I can compare two things in a paragraph, and use AI as a helper in an honest way.",
        "questions": [
          {
            "q": "AI gives you a fact. What do you do first?",
            "options": [
              "Check it in a good source",
              "Copy it",
              "Hand it in"
            ],
            "answer": 0
          },
          {
            "q": "Is it OK to hand in a paragraph that AI wrote?",
            "options": [
              "No, it is not your own work.",
              "Yes, if it is good.",
              "Yes, if I change two words."
            ],
            "answer": 0
          }
        ]
      },
      "assignment": "Studying online and studying onsite"
    }
  ],

  steps: [
    {
      id: 'what', week: 1, type: 'learn', title: 'What is comparison and contrast?', bloom: 'Remember',
      sub: 'Comparison shows how things are alike. Contrast shows how they are different.', does: 'Learn what comparison and contrast writing is.',
      points: [
        'Comparison: how two or more things are alike.',
        'Contrast: how two or more things are different.',
        'It helps the reader understand, or choose between two things.',
        'You often compare two subjects: two cities, two jobs, two foods.'
      ],
      models: [{
        title: 'Hotels and homestays',
        hint: 'Tap each sentence. See its job.',
        sentences: [
          { text: 'Hotels and homestays are both good places to stay in Phuket, but they are different in three ways.', kind: 'k1', tag: 'Topic sentence', note: 'It names the two subjects and tells what the paragraph will compare.' },
          { text: 'First, a hotel has many services, while a homestay is simple.', kind: 'k2', tag: 'Point 1: services', note: '“While” shows a difference.' },
          { text: 'Second, both places give guests a bed and a bathroom.', kind: 'k2', tag: 'Point 2: similarity', note: '“Both” shows something that is the same.' },
          { text: 'Third, a hotel is usually more expensive, whereas a homestay costs less.', kind: 'k2', tag: 'Point 3: price', note: '“Whereas” shows a difference.' },
          { text: 'In summary, hotels give more comfort, but homestays give a better look at local life.', kind: 'k3', tag: 'Concluding sentence', note: 'It sums up the comparison and gives a final thought.' }
        ],
        after: 'The writer talks about the same points for both subjects, in the same order.'
      }]
    },
    {
      id: 'patterns', week: 1, type: 'learn', title: 'Two ways to organize', bloom: 'Understand',
      sub: 'Block method and point-by-point method.', does: 'Learn the block and point-by-point patterns.',
      points: [
        'Point-by-point: write about one point at a time, for both subjects. Then go to the next point.',
        'Block: write all the similarities in one block, then all the differences in another block.',
        'Writing tip: use the same points, in the same order, for both subjects.'
      ],
      table: {
        title: 'Outline: hotels and homestays',
        rows: [
          ['Point-by-point', 'Point A: services (hotel, then homestay). Point B: price (hotel, then homestay). Point C: location (hotel, then homestay).'],
          ['Block', 'Block 1: similarities (a bed, a bathroom, a place for tourists). Block 2: differences (services, price, local experience).']
        ]
      }
    },
    {
      id: 'whichpattern', week: 1, type: 'choose', title: 'Which pattern is it?', bloom: 'Understand',
      sub: 'Read the outline. Name the pattern.', does: 'Name the pattern of an outline.',
      prompt: 'Choose the pattern.',
      options: ['Point-by-point', 'Block'],
      hint: 'Not this one. Block means all similarities together and all differences together.',
      items: [
        { q: 'Point A: price (cat, then dog). Point B: food (cat, then dog). Point C: time (cat, then dog).', answer: 'Point-by-point', why: 'It goes one point at a time and covers both subjects each time.' },
        { q: 'Part 1: how Bangkok and Phuket are alike. Part 2: how Bangkok and Phuket are different.', answer: 'Block', why: 'It puts all similarities together and all differences together.' },
        { q: 'First, studying online and onsite: cost. Next, studying online and onsite: time. Last, studying online and onsite: friends.', answer: 'Point-by-point', why: 'Each point covers both subjects.' },
        { q: 'Block A: all the ways two jobs are the same. Block B: all the ways two jobs are different.', answer: 'Block', why: 'It is organized in two big blocks.' }
      ]
    },
    {
      id: 'signals', week: 1, type: 'learn', title: 'Comparison and contrast words', bloom: 'Understand',
      sub: 'Use the right word to connect your ideas.', does: 'Learn comparison and contrast words.',
      points: [
        'Put a comma after a word at the start of a sentence: However, …',
        'Use a joining word in the middle of a sentence: …, while …'
      ],
      lang: {
        title: 'Comparison words (alike)',
        rows: [
          ['Start a sentence with', 'similarly, likewise, also'],
          ['Join two parts with', 'as … as, and'],
          ['Other words', 'like, just like, the same as, both … and']
        ]
      },
      table: {
        title: 'Contrast words (different)',
        rows: [
          ['Start a sentence with', 'however, in contrast, on the other hand'],
          ['Join two parts with', 'although, while, whereas'],
          ['Other words', 'but, yet, different from']
        ],
        note: 'Examples: I like swimming; however, my brother prefers soccer. Cats are independent, whereas dogs need more attention. She is as tall as her mother.'
      }
    },
    {
      id: 'diff', week: 1, type: 'pick', title: 'Find the differences', bloom: 'Analyze',
      sub: 'Tap the sentences that show a difference.', does: 'Find sentences that show a difference.',
      prompt: 'Tap every sentence that shows a DIFFERENCE. Then press Check.',
      flag: 'difference',
      sets: [
        { lead: 'Bangkok and Phuket',
          items: [
            { t: 'Bangkok is busy, but Phuket is more relaxed.', on: true },
            { t: 'Both cities are popular with tourists.', on: false },
            { t: 'Phuket has beaches, whereas Bangkok has big shopping malls.', on: true },
            { t: 'Likewise, both places have delicious street food.', on: false }
          ],
          why: '“But” and “whereas” show differences. “Both” and “likewise” show similarities.', hint: 'Look for but, whereas, however, while.' },
        { lead: 'Cats and dogs',
          items: [
            { t: 'Cats are independent animals, while dogs need more attention.', on: true },
            { t: 'Both cats and dogs make good pets.', on: false },
            { t: 'Dogs like walks, but cats like to stay home.', on: true },
            { t: 'Similarly, both animals can be playful.', on: false }
          ],
          why: '“While” and “but” show differences.', hint: 'Look for while, but, whereas.' }
      ]
    },
    {
      id: 'connectorgame', week: 1, type: 'game', title: 'Game: Connector Rush', bloom: 'Apply',
      sub: 'Choose the right connector for each sentence. Win points!', does: 'Play a game to choose comparison and contrast words.',
      intro: 'Read each sentence. Choose the connector that fits the meaning. Get a bonus for 3 right in a row!',
      rounds: [
        { lead: 'I enjoy spicy food ___ my sister likes sweet food.', q: 'Choose the connector.', options: ['whereas', 'because', 'so', 'also'], answer: 'whereas', why: '“Whereas” shows a difference between two people.', hint: 'The two people are different.' },
        { lead: 'Living in a small town is peaceful. ___, life in a big city is very busy.', q: 'Choose the connector.', options: ['In contrast', 'For example', 'In addition', 'As a result'], answer: 'In contrast', why: 'The two ideas are opposite.', hint: 'The ideas are opposite.' },
        { lead: 'I love chocolate. ___, my sister enjoys desserts.', q: 'Choose the connector.', options: ['Likewise', 'However', 'Whereas', 'On the other hand'], answer: 'Likewise', why: 'Both people like sweet things. They are alike.', hint: 'Are the two people alike or different?' },
        { lead: 'She is ___ hardworking ___ intelligent.', q: 'Choose the pair.', options: ['both … and', 'either … or', 'but … yet', 'while … so'], answer: 'both … and', why: '“Both … and” joins two qualities that are alike.', hint: 'Two good qualities together.' },
        { lead: 'This bag is ___ heavy ___ that box.', q: 'Choose the pair.', options: ['as … as', 'more … and', 'both … and', 'so … but'], answer: 'as … as', why: '“As … as” shows that two things are equal.', hint: 'The two things are equal in weight.' },
        { lead: 'He likes reading novels ___ I prefer watching movies.', q: 'Choose the connector.', options: ['while', 'because', 'also', 'so'], answer: 'while', why: '“While” shows a difference.', hint: 'The two people like different things.' },
        { lead: 'Living in the city is convenient; ___, it is noisy and crowded.', q: 'Choose the connector.', options: ['on the other hand', 'for example', 'in conclusion', 'such as'], answer: 'on the other hand', why: 'It adds an opposite side.', hint: 'The second part is a disadvantage.' },
        { lead: 'Just ___ his father, he is very good at painting.', q: 'Choose the word.', options: ['like', 'but', 'although', 'whereas'], answer: 'like', why: '“Just like” shows that two people are alike.', hint: 'Father and son are alike.' }
      ]
    },
    {
      id: 'write6', week: 1, type: 'yourturn', title: 'Your turn: compare two things', bloom: 'Create',
      sub: 'Write three sentences that compare.', does: 'Write three sentences that compare two things.',
      task: 'Choose two things. Write three sentences: one about how they are alike, one about how they are different, and one more about a difference. Use comparison and contrast words. Do the coursebook exercises on pages {range}.',
      topics: [
        'A. Phuket and Bangkok',
        'B. Tea and coffee',
        'C. Studying at home and studying at school',
        'D. Two phone apps I use'
      ],
      framesTitle: 'Useful frames',
      frames: [
        '______ and ______ are both ______.',
        '______ is ______, but ______ is ______.',
        'On the other hand, ______.'
      ],
      levels: [
        { level: 'A1', text: 'Write 3 sentences. Use both and but.' },
        { level: 'A2', text: 'Write 4 to 5 sentences. Use however or on the other hand.' },
        { level: 'B1', text: 'Write 6 sentences. Use two kinds of connectors.' }
      ],
      checklist: [
        'I wrote about two things.',
        'One sentence shows how they are alike.',
        'One sentence shows how they are different.',
        'I used a connector in every sentence.'
      ],
      selfStudy: 'Look at two things at home, such as two phones or two bags. Write two ways they are alike and two ways they are different.'
    },
    {
          id: 'x61a',
          week: 1,
          type: 'choose',
          optional: true,
          title: 'Alike or different?',
          bloom: 'Analyze',
          sub: 'Does the sentence show how things are alike or different?',
          does: 'Does the sentence show how things are alike or different?',
          prompt: 'Choose alike or different.',
          options: ['Alike', 'Different'],
          hint: 'Not this one. Read the sentence again.',
          items: [
            { q: 'Both tea and coffee have caffeine.', answer: 'Alike', why: '“Both” shows a similarity.' },
            { q: 'Bangkok is huge, but Phuket is small.', answer: 'Different', why: '“But” shows a difference.' },
            { q: 'Phuket and Krabi are both near the sea.', answer: 'Alike', why: '“Both” shows a similarity.' },
            {
              q: 'Online classes are flexible, while onsite classes have a fixed time.',
              answer: 'Different',
              why: '“While” shows a difference.'
            },
            { q: 'Similarly, both phones have a good camera.', answer: 'Alike', why: '“Similarly” shows a similarity.' },
            {
              q: 'Cats sleep all day. In contrast, dogs need a lot of exercise.',
              answer: 'Different',
              why: '“In contrast” shows a difference.'
            },
            { q: 'Like her sister, Mali loves music.', answer: 'Alike', why: '“Like” shows a similarity.' },
            {
              q: 'On the other hand, a bus is slower than a taxi.',
              answer: 'Different',
              why: '“On the other hand” shows a difference.'
            }
          ]
        },
    {
          id: 'x61b',
          week: 1,
          type: 'game',
          optional: true,
          title: 'Bonus game: Choose the connector',
          bloom: 'Apply',
          sub: 'Play for points. Try to beat your best score.',
          does: 'Play a bonus game.',
          intro: 'Choose the word that fits. 10 points for a right answer on the first try.',
          rounds: [
            {
              lead: 'Phuket is warm. ___, Chiang Mai is cooler.',
              q: 'Which connector fits?',
              options: ['However', 'Both', 'Similarly'],
              answer: 'However',
              why: 'However shows a difference.'
            },
            {
              lead: 'Cats and dogs are ___ popular pets.',
              q: 'Which connector fits?',
              options: ['both', 'but', 'however'],
              answer: 'both',
              why: 'Both shows a similarity.'
            },
            {
              lead: 'My phone is old, ___ my brother’s phone is new.',
              q: 'Which connector fits?',
              options: ['while', 'both', 'similarly'],
              answer: 'while',
              why: 'While shows a difference.'
            },
            {
              lead: 'Rice is cheap. ___, noodles are cheap too.',
              q: 'Which connector fits?',
              options: ['Similarly', 'However', 'While'],
              answer: 'Similarly',
              why: 'Similarly shows a similarity.'
            },
            {
              lead: 'Studying online saves time. ___, studying onsite helps you make friends.',
              q: 'Which connector fits?',
              options: ['On the other hand', 'Both', 'Similarly'],
              answer: 'On the other hand',
              why: 'It shows a difference.'
            },
            {
              lead: 'Both Tom ___ Ann like pizza.',
              q: 'Which connector fits?',
              options: ['and', 'but', 'while'],
              answer: 'and',
              why: '“Both ... and” shows a similarity.'
            },
            {
              lead: 'Summer is hot, ___ winter is cool.',
              q: 'Which connector fits?',
              options: ['but', 'both', 'like'],
              answer: 'but',
              why: 'But shows a difference.'
            },
            {
              lead: '___ her sister, Mali loves to swim.',
              q: 'Which connector fits?',
              options: ['Like', 'But', 'However'],
              answer: 'Like',
              why: 'Like shows a similarity.'
            }
          ]
        },
    {
          id: 'x61c',
          week: 1,
          type: 'learn',
          optional: true,
          title: 'Team challenge: Venn diagram',
          bloom: 'Analyze',
          sub: 'Work in teams of three. About 20 minutes.',
          does: 'Work with your team on paper.',
          points: [
            'Draw two big circles that overlap. Write two things to compare, for example: bus and taxi.',
            'In the overlap, write what is alike. In each circle, write what is different. Aim for four ideas in each part.',
            'Write four sentences from your diagram. Use both, and, but, however, while, or on the other hand.',
            'Show your diagram to another team. Can they say a good topic sentence for it?',
            'Choose the block method or the point-by-point method for a paragraph. Explain your choice.'
          ]
        },
    {
      id: 'aitool', week: 2, type: 'learn', title: 'AI is a tool: good and not good', bloom: 'Understand',
      sub: 'A tool helps you. It does not do your work for you.', does: 'Compare the good and not good sides of AI.',
      points: [
        'AI can help you. It can explain a word or give an example.',
        'AI can also be wrong. It can give old, false, or made-up information.',
        'You must check what AI says. You must write in your own words.'
      ],
      models: [{
        title: 'A comparison paragraph about AI',
        hint: 'Tap each sentence. See its job.',
        sentences: [
          { text: 'AI has good points and bad points.', kind: 'k1', tag: 'Topic sentence', note: 'It names the two sides: good and bad.' },
          { text: 'AI is fast, but it can be wrong.', kind: 'k2', tag: 'Point 1', note: '“But” shows a difference.' },
          { text: 'It can explain new words, while it cannot know my life.', kind: 'k2', tag: 'Point 2', note: '“While” shows a difference.' },
          { text: 'It gives ideas, but I must check them.', kind: 'k2', tag: 'Point 3', note: '“But” shows a difference.' },
          { text: 'In summary, AI is a good helper, but I must write my own work.', kind: 'k3', tag: 'Concluding sentence', note: 'It sums up the two sides.' }
        ],
        after: 'Good: fast, explains words, gives ideas. Not good: can be wrong, cannot know you, you do not learn if it writes for you.'
      }]
    },
    {
      id: 'aicheck', week: 2, type: 'order', title: 'Use AI in a smart way', bloom: 'Apply',
      sub: 'Follow these five steps.', does: 'Learn five steps to use AI in a smart way.',
      prompt: 'Tap the steps in the right order.',
      items: [
        'Ask AI a clear question.',
        'Read the answer. Do not believe it yet.',
        'Check it in a book, a good website, or with your teacher.',
        'Write in your own words.',
        'Write which tool you used.'
      ],
      why: 'Ask, read, check, write your own words, and say what you used.', hint: 'You must check before you write.'
    },
    {
      id: 'aifacts', week: 2, type: 'choose', title: 'Is the AI answer right?', bloom: 'Analyze',
      sub: 'Not all AI information is correct. You must filter it.', does: 'Decide what to do with AI answers.',
      prompt: 'What do you do?',
      hint: 'Not this one. Always check before you use AI information.',
      items: [
        { lead: 'AI says: “Phuket is the capital of Thailand.”', q: 'What do you do?', options: ['Check in a good source. The capital is Bangkok.', 'Copy it into my paragraph.', 'Believe it because AI is smart.'], answer: 0, why: 'AI can make mistakes. Check facts.' },
        { lead: 'AI gives a book name and an author. You cannot find the book.', q: 'What do you do?', options: ['Do not use it. The source may be made up.', 'Put it in my reference list.', 'Ask AI to say sorry.'], answer: 0, why: 'AI sometimes makes up books and websites.' },
        { lead: 'AI explains a new word, but you are not sure.', q: 'What do you do?', options: ['Check the word in a learner dictionary.', 'Use the word in every sentence.', 'Ignore it.'], answer: 0, why: 'A dictionary helps you check the meaning.' }
      ]
    },
    {
      id: 'aigame', week: 2, type: 'game', title: 'Game: Helper or Writer?', bloom: 'Evaluate',
      sub: 'Is it a good use of AI? Win points!', does: 'Play a game to judge how to use AI.',
      intro: 'Read each action. Is AI your helper (OK) or your writer (not OK)? Get a bonus for 3 right in a row.',
      rounds: [
        { lead: 'You ask AI: “What does controlling idea mean?”', q: 'Is it OK?', options: ['OK: AI helps me learn', 'Not OK: AI does my work'], answer: 0, noShuffle: true, why: 'You ask for help. You still write your own work.', hint: 'Who writes the paragraph?' },
        { lead: 'You ask AI to write your whole paragraph. You hand it in.', q: 'Is it OK?', options: ['OK: AI helps me learn', 'Not OK: AI does my work'], answer: 1, noShuffle: true, why: 'It is not your work. You do not learn.', hint: 'Who wrote the paragraph?' },
        { lead: 'You ask AI for three example sentences. Then you write your own sentences.', q: 'Is it OK?', options: ['OK: AI helps me learn', 'Not OK: AI does my work'], answer: 0, noShuffle: true, why: 'You use examples to learn. Then you write your own.', hint: 'Do you write your own sentences?' },
        { lead: 'You copy AI sentences and change two words.', q: 'Is it OK?', options: ['OK: AI helps me learn', 'Not OK: AI does my work'], answer: 1, noShuffle: true, why: 'This is still copying.', hint: 'Are the ideas and words yours?' },
        { lead: 'You write your own draft. Your teacher says you can use a checker. You fix the mistakes yourself.', q: 'Is it OK?', options: ['OK: AI helps me learn', 'Not OK: AI does my work'], answer: 0, noShuffle: true, why: 'It is OK only when the task says so, and you fix the mistakes yourself.', hint: 'Did you write first? Did you fix it yourself?' },
        { lead: 'You use AI facts and you do not check them.', q: 'Is it OK?', options: ['OK: AI helps me learn', 'Not OK: AI does my work'], answer: 1, noShuffle: true, why: 'AI can be wrong. You must check.', hint: 'Can AI be wrong?' },
        { lead: 'You write at the end: “Tools I used: AI for ideas.”', q: 'Is it OK?', options: ['OK: AI helps me learn', 'Not OK: AI does my work'], answer: 0, noShuffle: true, why: 'You are honest about what you used.', hint: 'Are you honest?' },
        { lead: 'You ask a friend to use AI and write your paragraph.', q: 'Is it OK?', options: ['OK: AI helps me learn', 'Not OK: AI does my work'], answer: 1, noShuffle: true, why: 'Someone else wrote it. It is not your own work.', hint: 'Who wrote it?' }
      ]
    },
    {
      id: 'aisigns', week: 2, type: 'pick', title: 'Is this text the student’s own work?', bloom: 'Evaluate',
      sub: 'Teachers look for warning signs. A sign is not proof.', does: 'Learn warning signs that a text is not your own.',
      prompt: 'Tap the WARNING SIGNS. Then press Check.',
      flag: 'warning sign',
      sets: [
        { lead: 'Which things can be a warning sign?',
          items: [
            { t: 'The text is much better than the student’s class writing.', on: true },
            { t: 'The student cannot explain the words in the text.', on: true },
            { t: 'The text has no personal details.', on: true },
            { t: 'The text has a fact that is wrong, or a book that does not exist.', on: true },
            { t: 'The student has notes, a plan, and a rough draft.', on: false },
            { t: 'The student can tell the ideas in their own words.', on: false }
          ],
          why: 'Warning signs are not proof. The best proof of your own work is your plan, your drafts, and being able to explain your writing.', hint: 'Warning signs show a text may not be the student’s own. Notes and drafts are good signs.' }
      ]
    },
    {
      id: 'plan', week: 2, type: 'plan', title: 'Plan your comparison', bloom: 'Apply',
      sub: 'A plan uses short notes. Make one in 3 small steps.', does: 'Plan a comparison paragraph before you write.',
      topic: 'Writing with AI and writing by myself',
      slots: [
        { key: 'first', mode: 'one', prompt: 'Choose the best topic sentence. It names both subjects and the controlling idea.', options: [
          { t: 'Writing with AI and writing by myself are different in speed, learning, and facts.', ok: true, why: 'It names both subjects and tells the points.' },
          { t: 'Writing is good.', ok: false, why: 'It is too general. It does not name both subjects.' },
          { t: 'I bought a new laptop.', ok: false, why: 'This is a different topic.' }
        ] },
        { key: 'points', mode: 'many', count: 3, prompt: 'Choose 3 points to compare. They must fit both subjects.',
          hint: 'Ask: can I say something about AI AND about my own writing for this point?',
          whyOk: 'These three points can be used for both subjects, in the same order.',
          options: [
            { t: 'speed', ok: true },
            { t: 'learning', ok: true },
            { t: 'checking if it is true', ok: true },
            { t: 'the color of my pen', ok: false },
            { t: 'my favorite song', ok: false },
            { t: 'the weather in Europe', ok: false }
          ] },
        { key: 'last', mode: 'one', prompt: 'Choose the best concluding sentence.', options: [
          { t: 'In summary, AI is fast, but my own writing helps me learn, so I use AI only as a helper.', ok: true, why: 'It sums up the comparison.' },
          { t: 'In summary, I like music.', ok: false, why: 'This is a different topic.' },
          { t: 'In summary, the library opens at eight.', ok: false, why: 'This does not sum up the comparison.' }
        ] }
      ],
      plannerTitle: 'Your plan',
      rows: [
        { label: 'Topic', fixed: 'Writing with AI and writing by myself' },
        { label: 'Topic sentence', slot: 'first', wait: 'Complete step 1' },
        { label: 'Point 1', slot: 'points', i: 0, wait: 'Complete step 2' },
        { label: 'Point 2', slot: 'points', i: 1, wait: 'Complete step 2' },
        { label: 'Point 3', slot: 'points', i: 2, wait: 'Complete step 2' },
        { label: 'Concluding sentence', slot: 'last', wait: 'Complete step 3' }
      ],
      afterText: 'Your plan is ready. Now plan your own two subjects. Choose block or point-by-point.'
    },
    {
      id: 'yourturn', week: 2, assignment: "Studying online and studying onsite", type: 'yourturn', title: 'Your turn', bloom: 'Create',
      sub: 'Compare two things you know well.',
      task: 'Write a comparison and contrast paragraph of 10 to 12 sentences. Use transition signals to show how the two things are alike and different. Organize your paragraph with the block method or the point-by-point method. Use specific details. Coursebook exercises are on pages {range}.',
      topics: ['A. A hotel and a homestay (good for most students)', 'B. Writing with AI and writing by myself (advantages and disadvantages of AI)', 'C. Two places to visit in Phuket', 'D. Studying online and studying onsite'],
      framesTitle: 'Useful frames',
      frames: [
        '______ and ______ are both ______, but they are different in ______.',
        'First, ______ is ______, while ______ is ______.',
        'In contrast, / However, / On the other hand, ______.',
        'In summary, ______.'
      ],
      levels: [
        { level: 'A1', text: 'Write 8 sentences. Use but and both … and.' },
        { level: 'A2', text: 'Write 10 sentences. Use three different connectors.' },
        { level: 'B1', text: 'Write 12 sentences. Use block or point-by-point clearly, with specific details.' }
      ],
      checklist: [
        'My topic sentence names both subjects.',
        'I talk about the same points for both subjects, in the same order.',
        'I used comparison words and contrast words, with the right punctuation.',
        'I used specific details.',
        'My concluding sentence sums up the comparison.',
        'I checked my paragraph with the correction symbols ({symbols}).'
      ],
      selfStudy: 'Ask AI one question about your topic. Check the answer in a book or a good website. Write three sentences in your own words with but, while, and both … and. Write which tool you used. Bring them to the next class.'
    },
    {
          id: 'x62a',
          week: 2,
          type: 'pick',
          optional: true,
          title: 'Smart AI use',
          bloom: 'Analyze',
          sub: 'Choose the smart ways to use AI as a tool.',
          does: 'Choose the smart ways to use AI as a tool.',
          prompt: 'Tap only the SMART uses of AI. Then press Check.',
          flag: 'smart use',
          sets: [
            {
              lead: 'Which uses are smart?',
              items: [
                { t: 'Ask AI to explain a new word. Then use it in my own sentence.', on: true },
                { t: 'Ask AI to write my whole paragraph.', on: false },
                { t: 'Ask AI for ideas, then choose my own ideas.', on: true },
                { t: 'Copy the AI answer and hand it in.', on: false },
                { t: 'Ask AI a question, then check the answer in a book or a good website.', on: true }
              ],
              why: 'You are the writer. AI helps you learn.',
              hint: 'Smart use means you do the thinking and the writing.'
            },
            {
              lead: 'Which uses are smart?',
              items: [
                { t: 'Write my own draft. Then ask AI which grammar to check.', on: true },
                { t: 'Hand in AI work and say it is mine.', on: false },
                { t: 'Write at the end which tool I used.', on: true },
                { t: 'Believe every AI answer without checking.', on: false }
              ],
              why: 'Be honest and check the facts.',
              hint: 'Smart use means you check and you say which tool you used.'
            }
          ]
        },
    {
          id: 'x62b',
          week: 2,
          type: 'game',
          optional: true,
          title: 'Bonus game: What do you do?',
          bloom: 'Evaluate',
          sub: 'Play for points. Try to beat your best score.',
          does: 'Play a bonus game.',
          intro: 'Choose the smart and honest answer. 10 points for a right answer on the first try.',
          rounds: [
            {
              lead: 'AI wrote a full paragraph for you.',
              q: 'Is it OK to hand it in as your own work?',
              options: ['No, you must write your own work', 'Yes, it is faster'],
              answer: 'No, you must write your own work',
              why: 'You are the writer.'
            },
            {
              lead: 'AI says: “Thailand has 90 million people.”',
              q: 'What do you do first?',
              options: [
                'Check the number in a good source',
                'Write it in my paragraph',
                'Ask AI again and trust it'
              ],
              answer: 'Check the number in a good source',
              why: 'AI can be wrong. Check facts.'
            },
            {
              lead: 'AI gives three ideas for your topic.',
              q: 'What is a smart next step?',
              options: [
                'Choose the ideas I like and write in my own words',
                'Copy all three ideas',
                'Hand in the ideas'
              ],
              answer: 'Choose the ideas I like and write in my own words',
              why: 'Use AI for ideas, then write yourself.'
            },
            {
              lead: 'You used a grammar checker for your final copy.',
              q: 'What do you write at the end?',
              options: ['Tools I used: a grammar checker', 'Nothing', 'Tools I used: none'],
              answer: 'Tools I used: a grammar checker',
              why: 'Say which tool you used.'
            },
            {
              lead: 'A text has no mistakes and no personal details, and the student cannot explain it.',
              q: 'What can this show?',
              options: [
                'It may not be the student’s own work',
                'The student is very smart',
                'The text is correct'
              ],
              answer: 'It may not be the student’s own work',
              why: 'This is a warning sign, not proof. Ask the student to explain the text.'
            },
            {
              lead: 'AI explains a hard word to you.',
              q: 'What is smart?',
              options: [
                'Write a new sentence with the word myself',
                'Copy the AI sentence',
                'Skip the word'
              ],
              answer: 'Write a new sentence with the word myself',
              why: 'You learn the word when you use it.'
            },
            {
              lead: 'Your teacher asks you to explain your paragraph.',
              q: 'What helps you most?',
              options: ['My plan and my drafts', 'Nothing', 'The AI chat only'],
              answer: 'My plan and my drafts',
              why: 'Your plan and drafts show your own work.'
            },
            {
              lead: 'AI gives a long, difficult answer.',
              q: 'What is smart?',
              options: ['Ask it to make the answer simple, then check it', 'Copy it', 'Hand it in'],
              answer: 'Ask it to make the answer simple, then check it',
              why: 'Understand it and check it before you use it.'
            }
          ]
        },
    {
          id: 'x62c',
          week: 2,
          type: 'learn',
          optional: true,
          title: 'Team challenge: Warning signs',
          bloom: 'Evaluate',
          sub: 'Work in teams of three. About 20 minutes.',
          does: 'Work with your team on paper.',
          points: [
            'Your teacher gives two short texts about the same topic. One is a student’s own writing. One is very general and has no personal details.',
            'List the differences: personal details, mistakes, voice, and how the text sounds.',
            'Remember: warning signs are not proof. The best proof is your own plan, your drafts, and being able to explain what you wrote.',
            'Practice: each student explains two sentences from the text in their own words.',
            'Write three rules for your team about using AI honestly.'
          ]
        }
  ],

  exit: {
    outcome: 'I can compare two things and show how they are alike and different.',
    questions: [
      { q: 'Which word shows a difference?', options: ['whereas', 'likewise', 'both'], answer: 0 },
      { q: 'In point-by-point organization, you…', options: ['talk about one point at a time for both subjects', 'talk about all similarities, then all differences', 'talk about only one subject'], answer: 0 },
      { q: 'AI gives you a fact. What do you do first?', options: ['Check it in a good source', 'Copy it', 'Hand it in'], answer: 0 }
    ]
  }
};
