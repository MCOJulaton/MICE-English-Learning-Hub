/* Unit 3: Elements of Paragraph (syllabus Unit 3, Weeks 5 to 6, coursebook pages 34 to 50).
   Student-facing text: American English, A1 wording, no dashes. */

const UNIT = {
  number: 3,
  title: 'Elements of Paragraph',
  book: '34 to 50',
  output: 'A paragraph with a clear topic sentence, supporting sentences with signals, and a concluding sentence.',
  can: 'name the parts of a paragraph and write a paragraph that has all three parts.',
  bloom: 'Remember, Understand, Apply, Analyze, Create',
  minutes: 40,
  weeks: [
    {
      "weekNo": 5,
      "title": "The Topic Sentence",
      "output": "Name the parts of a paragraph and write good topic sentences.",
      "can": "name the three parts of a paragraph and find the topic and the controlling idea.",
      "bloom": "Remember, Understand, Analyze",
      "minutes": 20,
      "book": "34 to 41",
      "plan": [
        [
          10,
          "Warm-up: hamburger game: build a paragraph",
          "Remember",
          "core"
        ],
        [
          25,
          "Learn: the three parts of a paragraph; topic and controlling idea",
          "Understand",
          "core"
        ],
        [
          20,
          "Practice together: name each part; find the controlling idea",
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
          "Analyze and play: is it a good topic sentence?",
          "Analyze",
          "core"
        ],
        [
          40,
          "Write: three topic sentences of your own",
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
          "Optional extras (choose any): coursebook Exercise 3 (best topic sentence, p. 41); play again; share your topic sentences; the optional extras on this page: more exercises, a bonus game, and a team challenge",
          "",
          "optional"
        ]
      ],
      "exit": {
        "outcome": "I can name the three parts of a paragraph and find the topic and the controlling idea.",
        "questions": [
          {
            "q": "Which sentence is a topic sentence?",
            "options": [
              "Online learning can be convenient for busy students.",
              "For example, I study at night.",
              "In short, I like it."
            ],
            "answer": 0
          },
          {
            "q": "In “Fast food is unhealthy when eaten too often,” what is the controlling idea?",
            "options": [
              "is unhealthy when eaten too often",
              "Fast food",
              "eaten"
            ],
            "answer": 0
          }
        ]
      }
    },
    {
      "weekNo": 6,
      "title": "Support and Conclusion",
      "output": "A paragraph with a topic sentence, supporting sentences with signals, and a concluding sentence.",
      "can": "write supporting sentences and a concluding sentence, and build a complete paragraph.",
      "bloom": "Understand, Apply, Analyze, Create",
      "minutes": 25,
      "book": "41 to 50",
      "plan": [
        [
          10,
          "Warm-up: quick quiz: topic sentences",
          "Remember",
          "core"
        ],
        [
          25,
          "Learn: supporting sentences, example signals, concluding sentences",
          "Understand",
          "core"
        ],
        [
          20,
          "Practice together: choose the best ending; build the paragraph in order",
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
          "Analyze and play: Game: Name That Detail",
          "Analyze",
          "core"
        ],
        [
          40,
          "Writing assignment: Games People Play",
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
          "Optional extras (choose any): coursebook Exercises 4 to 6; play the game again; share your paragraph; the optional extras on this page: more exercises, a bonus game, and a team challenge",
          "",
          "optional"
        ]
      ],
      "exit": {
        "outcome": "I can write supporting sentences and a concluding sentence, and build a complete paragraph.",
        "questions": [
          {
            "q": "Which is a kind of supporting detail?",
            "options": [
              "An example",
              "A title",
              "A hook"
            ],
            "answer": 0
          },
          {
            "q": "Which is a good way to start a concluding sentence?",
            "options": [
              "In summary,",
              "Also,",
              "For example,"
            ],
            "answer": 0
          }
        ]
      },
      "assignment": "Games People Play"
    }
  ],

  steps: [
    {
      id: 'parts', week: 1, type: 'learn', title: 'The three parts of a paragraph', bloom: 'Remember',
      sub: 'A paragraph is a group of sentences about one main idea.', does: 'Learn the three parts of a paragraph.',
      points: [
        'A paragraph is like a hamburger. The topic sentence and the concluding sentence are the bread.',
        'The supporting sentences are the meat in the middle.',
        'The topic sentence tells the main idea. The supporting sentences explain it. The concluding sentence ends it.'
      ],
      models: [{
        title: 'My Pet Dog',
        hint: 'Tap each sentence. See its job.',
        sentences: [
          { text: 'My favorite pet is my dog, Lucky.', kind: 'k1', tag: 'Topic sentence', note: 'It tells the main idea of the paragraph. It is usually the first sentence.' },
          { text: 'Lucky is a small brown dog with big eyes and a short tail.', kind: 'k2', tag: 'Supporting sentence', note: 'It describes Lucky.' },
          { text: 'He loves to play with a ball and run around the yard.', kind: 'k2', tag: 'Supporting sentence', note: 'It gives more details.' },
          { text: 'Every morning, he waits for me at the door when I go to school.', kind: 'k2', tag: 'Supporting sentence', note: 'It gives an example from daily life.' },
          { text: 'I love my dog very much because he is not only my pet but also my best friend.', kind: 'k3', tag: 'Concluding sentence', note: 'It ends the paragraph and goes back to the main idea.' }
        ],
        after: 'Every good paragraph has a topic sentence, supporting sentences, and a concluding sentence.'
      }]
    },
    {
      id: 'identify', week: 1, type: 'choose', title: 'Name the part', bloom: 'Understand',
      sub: 'Read a short paragraph. Name each sentence.', does: 'Name the parts of a paragraph.',
      prompt: 'Which part is each sentence?',
      options: ['Topic sentence', 'Supporting sentence', 'Concluding sentence'],
      hint: 'Not this one. The topic sentence tells the main idea. The concluding sentence ends the paragraph.',
      items: [
        { lead: 'Paragraph: Summer', q: 'My favorite season is summer.', answer: 'Topic sentence', why: 'It tells the main idea.' },
        { lead: 'Paragraph: Summer', q: 'The weather is warm and sunny almost every day.', answer: 'Supporting sentence', why: 'It gives a reason why summer is good.' },
        { lead: 'Paragraph: Summer', q: 'I like going to the beach and swimming with my friends.', answer: 'Supporting sentence', why: 'It gives an example.' },
        { lead: 'Paragraph: Summer', q: 'That is why summer is the best time of the year for me.', answer: 'Concluding sentence', why: 'It ends the paragraph and goes back to the main idea.' }
      ]
    },
    {
      id: 'topic', week: 1, type: 'learn', title: 'The topic sentence', bloom: 'Understand',
      sub: 'It has two parts: the topic and the controlling idea.', does: 'Learn the topic and the controlling idea.',
      points: [
        'The topic names the subject of the paragraph.',
        'The controlling idea is what you say about the topic. It limits the topic.',
        'A good topic sentence is not too general and not too specific.',
        'Tips: one main idea, clear words, short and simple, and it makes the reader want to read more.'
      ],
      table: {
        title: 'Too general, too specific, or good?',
        rows: [
          ['Too general', 'A job is part of life. (No controlling idea.)'],
          ['Too specific', 'More people in the United States work 50 hours a week. (This is a detail for later.)'],
          ['Good', 'Many people work fewer hours now than 30 years ago.']
        ],
        note: 'The topic sentence is usually the first or second sentence. It can also be in the middle or at the end, but the beginning is best.'
      }
    },
    {
      id: 'controlling', week: 1, type: 'pick', layout: 'tiles', title: 'Find the controlling idea', bloom: 'Analyze',
      sub: 'Tap the controlling idea in each sentence.', does: 'Find the controlling idea.',
      prompt: 'Tap the controlling idea (what the sentence says about the topic). Then press Check.',
      flag: 'controlling idea',
      sets: [
        { lead: 'Reading English books helps students improve their vocabulary.', items: [{ t: 'Reading English books', on: false }, { t: 'helps students improve their vocabulary', on: true }], why: 'The topic is reading English books. The controlling idea is the effect on vocabulary.', hint: 'Which part says something about the topic?' },
        { lead: 'Online learning can be convenient for busy students.', items: [{ t: 'Online learning', on: false }, { t: 'can be convenient for busy students', on: true }], why: 'The topic is online learning. The controlling idea is that it is convenient.', hint: 'Which part gives an opinion?' },
        { lead: 'Fast food is unhealthy when eaten too often.', items: [{ t: 'Fast food', on: false }, { t: 'is unhealthy when eaten too often', on: true }], why: 'The topic is fast food. The controlling idea is that it is unhealthy.', hint: 'Which part says something about fast food?' },
        { lead: 'A good teacher can change a student’s life.', items: [{ t: 'A good teacher', on: false }, { t: 'can change a student’s life', on: true }], why: 'The topic is a good teacher. The controlling idea is the big effect on a student.', hint: 'Which part says what the teacher can do?' }
      ]
    },
    {
      id: 'goodtopic', week: 1, type: 'choose', title: 'Is it a good topic sentence?', bloom: 'Analyze',
      sub: 'Check how general or specific it is.', does: 'Judge topic sentences.',
      prompt: 'Choose the best description.',
      options: ['Too general', 'Too specific', 'Good'],
      hint: 'Not this one. A good topic sentence has a clear controlling idea but leaves the details for later.',
      items: [
        { q: 'A job is part of life.', answer: 'Too general', why: 'There is no controlling idea. We do not know what the paragraph will say.' },
        { q: 'More people in the United States work 50 hours a week.', answer: 'Too specific', why: 'This is a detail. A detail belongs in a supporting sentence.' },
        { q: 'Many people work fewer hours now than 30 years ago.', answer: 'Good', why: 'It has a clear controlling idea: the hours have changed.' },
        { q: 'Music makes people feel happy and relaxed.', answer: 'Good', why: 'The topic is music. The controlling idea is how it makes people feel.' }
      ]
    },
    {
      id: 'write3', week: 1, type: 'yourturn', title: 'Your turn: write topic sentences', bloom: 'Create',
      sub: 'Write three topic sentences of your own.', does: 'Write three topic sentences.',
      task: 'Write three topic sentences about three different topics. Each sentence needs a topic and a controlling idea. Underline the topic. Circle the controlling idea. Do the coursebook exercises on pages {range}.',
      topics: [
        'A. A hobby that is good for students',
        'B. A place in Phuket',
        'C. What makes a good worker',
        'D. My favorite season'
      ],
      framesTitle: 'Useful frames',
      frames: [
        '______ is ______ because ______.',
        'A good ______ must ______.',
        'Phuket is a great place for ______.'
      ],
      levels: [
        { level: 'A1', text: 'Write 3 topic sentences. Underline the topic.' },
        { level: 'A2', text: 'Write 3 topic sentences. Circle the controlling idea in each one.' },
        { level: 'B1', text: 'Write 3 topic sentences and one supporting sentence for each.' }
      ],
      checklist: [
        'Each sentence has a topic and a controlling idea.',
        'No sentence is too general or too specific.',
        'I underlined each topic and circled each controlling idea.',
        'Each sentence ends with a period.'
      ],
      selfStudy: 'Find a short paragraph in a book or on a website. Copy its topic sentence. Circle the controlling idea.'
    },
    {
          id: 'x31a',
          week: 1,
          type: 'pick',
          optional: true,
          title: 'Find the topic sentence',
          bloom: 'Analyze',
          sub: 'Choose the sentence that names the topic and the controlling idea.',
          does: 'Choose the sentence that names the topic and the controlling idea.',
          prompt: 'Tap only the TOPIC SENTENCE. Then press Check.',
          flag: 'topic sentence',
          sets: [
            {
              lead: 'A paragraph about pets',
              items: [
                { t: 'Dogs are good pets for busy families.', on: true },
                { t: 'My dog is brown.', on: false },
                { t: 'For example, dogs need a walk every day.', on: false }
              ],
              why: 'The first sentence names the topic and a controlling idea.',
              hint: 'The topic sentence tells the main idea of the paragraph.'
            },
            {
              lead: 'A paragraph about Phuket',
              items: [
                { t: 'Phuket has many beautiful beaches for tourists.', on: true },
                { t: 'Last year I went to Patong.', on: false },
                { t: 'In conclusion, Phuket is nice.', on: false }
              ],
              why: 'It names the topic (Phuket) and the controlling idea (beautiful beaches).',
              hint: 'Look for the main idea, not a detail or an ending.'
            },
            {
              lead: 'A paragraph about studying',
              items: [
                { t: 'Studying with a friend can help you learn faster.', on: true },
                { t: 'My friend likes tea.', on: false },
                { t: 'In summary, study every day.', on: false }
              ],
              why: 'It names the topic and says something about it.',
              hint: 'The topic sentence is the main idea.'
            },
            {
              lead: 'A paragraph about food',
              items: [
                { t: 'Street food in Thailand is cheap and delicious.', on: true },
                { t: 'I ate noodles on Monday.', on: false },
                { t: 'Food is food.', on: false }
              ],
              why: 'It is not too general and not too specific.',
              hint: 'Choose the sentence that sets up the whole paragraph.'
            }
          ]
        },
    {
          id: 'x31b',
          week: 1,
          type: 'game',
          optional: true,
          title: 'Bonus game: Find the controlling idea',
          bloom: 'Analyze',
          sub: 'Play for points. Try to beat your best score.',
          does: 'Play a bonus game.',
          intro: 'Read the topic sentence. Choose the controlling idea. 10 points for a right answer on the first try.',
          rounds: [
            {
              lead: 'Learning English is useful for many jobs.',
              q: 'What is the controlling idea?',
              options: ['Learning English', 'useful for many jobs', 'English'],
              answer: 'useful for many jobs',
              why: 'The controlling idea tells what the writer says about the topic.'
            },
            {
              lead: 'Phuket is famous for its beautiful beaches.',
              q: 'What is the controlling idea?',
              options: ['Phuket', 'famous for its beautiful beaches', 'Phuket is'],
              answer: 'famous for its beautiful beaches',
              why: 'It limits what the paragraph is about.'
            },
            {
              lead: 'A good teacher is patient and kind.',
              q: 'What is the controlling idea?',
              options: ['A good teacher', 'patient and kind', 'A teacher'],
              answer: 'patient and kind',
              why: 'It says what kind of teacher.'
            },
            {
              lead: 'Online classes can be tiring for students.',
              q: 'What is the controlling idea?',
              options: ['Online classes', 'tiring for students', 'classes'],
              answer: 'tiring for students',
              why: 'It tells how the writer feels about the topic.'
            },
            {
              lead: 'Cooking at home saves money.',
              q: 'What is the controlling idea?',
              options: ['Cooking at home', 'saves money', 'Cooking'],
              answer: 'saves money',
              why: 'It is the point of the paragraph.'
            },
            {
              lead: 'Reading every day improves your vocabulary.',
              q: 'What is the controlling idea?',
              options: ['Reading every day', 'improves your vocabulary', 'Reading'],
              answer: 'improves your vocabulary',
              why: 'It tells what reading does.'
            },
            {
              lead: 'The night market is crowded on weekends.',
              q: 'What is the controlling idea?',
              options: ['The night market', 'crowded on weekends', 'market'],
              answer: 'crowded on weekends',
              why: 'It limits the idea to weekends.'
            },
            {
              lead: 'Swimming is a healthy hobby.',
              q: 'What is the controlling idea?',
              options: ['Swimming', 'a healthy hobby', 'Swimming is'],
              answer: 'a healthy hobby',
              why: 'It says what the writer thinks about swimming.'
            }
          ]
        },
    {
          id: 'x31c',
          week: 1,
          type: 'learn',
          optional: true,
          title: 'Team challenge: Topic sentence builder',
          bloom: 'Create',
          sub: 'Work in teams of three. About 15 minutes.',
          does: 'Work with your team on paper.',
          points: [
            'Write six topics on small pieces of paper, for example: my hometown, a hobby, a good friend.',
            'Write six controlling ideas on other pieces of paper, for example: is very exciting, is good for health, is important for students.',
            'Mix topics with controlling ideas. Make five topic sentences. Some mixes will be funny. Fix them!',
            'Check each sentence: Is it too general? Too specific? Just right?',
            'Read your best sentence to the class. The class says: the topic, the controlling idea, and good or not yet.'
          ]
        },
    {
      id: 'support', week: 2, type: 'learn', title: 'Supporting sentences', bloom: 'Understand',
      sub: 'They explain or prove the main idea.', does: 'Learn four kinds of support and the example signals.',
      points: [
        'Every supporting sentence must connect to the topic sentence.',
        'Examples: specific things the reader can “see.”',
        'Reasons: explain why something is true or important.',
        'Advantages: show the good results of an idea.',
        'Categories: group information into types.'
      ],
      table: {
        title: 'Example signals',
        rows: [
          ['For example, / For instance,', 'Use a comma. Many people enjoy outdoor activities. For example, they like hiking.'],
          ['such as', 'No comma. I like tropical fruits such as mangoes and bananas.']
        ],
        note: 'More signals to link ideas: first, next, also, because.'
      }
    },
    {
      id: 'supportgame', week: 2, type: 'game', title: 'Game: Name That Detail', bloom: 'Analyze',
      sub: 'Is it an example, a reason, an advantage, or a category?', does: 'Play a game to name kinds of support.',
      intro: 'Read each supporting sentence. Name the kind of support. Win points!',
      rounds: [
        { lead: 'Regular exercise is important because it reduces stress.', q: 'What kind of support is this?', options: ['Example', 'Reason', 'Advantage', 'Category'], answer: 'Reason', noShuffle: true, why: 'It explains why exercise is important.', hint: 'It uses “because.”' },
        { lead: 'One advantage of online learning is that students can study at their own pace.', q: 'What kind of support is this?', options: ['Example', 'Reason', 'Advantage', 'Category'], answer: 'Advantage', noShuffle: true, why: 'It shows a good result.', hint: 'Look for the word “advantage.”' },
        { lead: 'There are three main types of exercise: aerobics, strength training, and flexibility exercises.', q: 'What kind of support is this?', options: ['Example', 'Reason', 'Advantage', 'Category'], answer: 'Category', noShuffle: true, why: 'It groups exercise into types.', hint: 'It names types or groups.' },
        { lead: 'For instance, you can cook at home instead of eating out.', q: 'What kind of support is this?', options: ['Example', 'Reason', 'Advantage', 'Category'], answer: 'Example', noShuffle: true, why: 'It gives one specific thing to do.', hint: 'It starts with “For instance.”' },
        { lead: 'I like tropical fruits such as mangoes, pineapples, and bananas.', q: 'What kind of support is this?', options: ['Example', 'Reason', 'Advantage', 'Category'], answer: 'Example', noShuffle: true, why: 'It gives specific fruits.', hint: '“Such as” introduces examples.' },
        { lead: 'Many families enjoy having dogs because they are friendly and playful.', q: 'What kind of support is this?', options: ['Example', 'Reason', 'Advantage', 'Category'], answer: 'Reason', noShuffle: true, why: 'It explains why families enjoy dogs.', hint: 'It answers: why do they enjoy dogs?' }
      ]
    },
    {
      id: 'conclude', week: 2, type: 'learn', title: 'The concluding sentence', bloom: 'Understand',
      sub: 'It ends the paragraph and reminds the reader of the main idea.', does: 'Learn how to write a concluding sentence.',
      points: [
        'Begin with a conclusion signal: In summary, To conclude, In short, All in all, To sum up, Indeed.',
        'Most signals have a comma after them. “It is clear that” and “You can see that” do not.',
        'Say the controlling idea again in different words, or summarize the main points.',
        'You can add a final thought, a suggestion, or a prediction.',
        'Never end with a new, unrelated idea.'
      ],
      table: {
        title: 'Example',
        rows: [
          ['Topic sentence', 'Some hobbies are too expensive.'],
          ['Concluding sentence', 'Indeed, most people do not have enough money for some hobbies.'],
          ['Wrong ending', 'In conclusion, becoming a collector offers a great deal of enjoyment. (This is a new idea.)']
        ]
      }
    },
    {
      id: 'bestend', week: 2, type: 'choose', title: 'Choose the best ending', bloom: 'Analyze',
      sub: 'Read the paragraph. Choose the best concluding sentence.', does: 'Choose a concluding sentence.',
      prompt: 'Which concluding sentence is best?',
      hint: 'Not this one. The best ending goes back to the main idea of the paragraph.',
      items: [
        { lead: 'Paragraph: Students who join clubs and campus events get many advantages. They get a break from studying. They make new friends. They also learn new skills, such as leadership.', q: 'Which sentence is the best ending?',
          options: ['In conclusion, students who are involved in campus life get more out of school.', 'In conclusion, students can eat lunch at the cafeteria.', 'In conclusion, exams are in December.'], answer: 0, why: 'It repeats the main idea in new words.' },
        { lead: 'Paragraph: Watching children’s TV is a good way to learn a language. The actors speak slowly and repeat often. The words are easy. There is a lot of action, so you understand what happens.', q: 'Which sentence is the best ending?',
          options: ['In short, children’s TV is an easy and fun way to learn a language.', 'In short, many people like cartoons.', 'In short, TV is expensive.'], answer: 0, why: 'It sums up the reasons in the paragraph.' }
      ]
    },
    {
      id: 'games', week: 2, type: 'order', title: 'Build the paragraph: Games People Play', bloom: 'Apply',
      sub: 'Put the ten sentences in the best order.', does: 'Put paragraph sentences in order.',
      prompt: 'Tap the sentences in the right order. The topic sentence is first and the concluding sentence is last.',
      items: [
        'Playing games is a good free-time activity because games meet different needs.',
        'The first type of game lets you relax quietly and keeps your brain active.',
        'For example, sudoku makes players look for patterns with numbers.',
        'Other brain games such as crossword puzzles need language skills.',
        'Next, if you like spending time with others, there are social games.',
        'For instance, when you play chess or cards with friends, you also build friendships.',
        'The same is true of board games such as Monopoly. They bring people together for friendly fun.',
        'Finally, there are games for people who like teams and active play.',
        'The best examples are sports such as basketball and soccer. Party games such as charades are active too.',
        'Indeed, the many kinds of games offer something for almost everyone.'
      ],
      why: 'Topic sentence, then first, next, and finally with their examples, then the concluding sentence.', hint: 'Look for the signal words: first, next, finally. Each example comes after its main point.'
    },
    {
      id: 'yourturn', week: 2, assignment: "Games People Play", type: 'yourturn', title: 'Your turn', bloom: 'Create',
      sub: 'Write a paragraph with three parts. Choose your own topic.',
      task: 'Write one paragraph. Start with a topic sentence that has a topic and a controlling idea. Add three supporting sentences with examples or reasons. Use at least one example signal. End with a concluding sentence that begins with a conclusion signal. Check your work with the coursebook exercises on pages {range}.',
      topics: ['A. A good hotel or café worker (what makes a worker good?)', 'B. A hobby that is good for students', 'C. My favorite season in Phuket', 'D. A game I like to play'],
      framesTitle: 'Useful frames',
      frames: [
        '______ is ______ because ______.',
        'For example, ______. / ______ such as ______.',
        'In summary, ______.'
      ],
      levels: [
        { level: 'A1', text: 'Write 5 to 6 sentences. Use one example signal.' },
        { level: 'A2', text: 'Write 8 to 10 sentences. Use two kinds of support.' },
        { level: 'B1', text: 'Write 10 sentences. Use examples and reasons and a final thought.' }
      ],
      checklist: [
        'My topic sentence has a topic and a controlling idea.',
        'Every supporting sentence is about the controlling idea.',
        'I used an example signal with the right punctuation.',
        'My concluding sentence starts with a signal and does not add a new idea.',
        'I checked my paragraph with the correction symbols ({symbols}).'
      ],
      selfStudy: 'Find a short paragraph in a book or an article. Underline the topic sentence. Circle the controlling idea. Tell a classmate.'
    },
    {
          id: 'x32a',
          week: 2,
          type: 'order',
          optional: true,
          title: 'Build the paragraph',
          bloom: 'Apply',
          sub: 'Put the sentences in order. Look for the signal words.',
          does: 'Put the sentences in order. Look for the signal words.',
          prompt: 'Tap the sentences in the right order.',
          sets: [
            {
              lead: 'A paragraph about reading',
              items: [
                'Reading in English every day helps students in many ways.',
                'First, you learn new words from the text.',
                'Second, you see how sentences are built.',
                'For example, a short news story shows you verb tenses.',
                'In conclusion, a little reading each day makes your English stronger.'
              ],
              why: 'Topic sentence, support with signals, an example, then a conclusion.',
              hint: 'Start with the main idea. End with In conclusion.'
            },
            {
              lead: 'A paragraph about a night market',
              items: [
                'A night market is a fun place for tourists in Phuket.',
                'There is a lot of delicious food, such as grilled fish and mango sticky rice.',
                'You can also buy cheap clothes and gifts.',
                'Musicians play live music, so the place is lively.',
                'In summary, a night market has food, shopping, and music for everyone.'
              ],
              why: 'The topic sentence comes first and the concluding sentence is last.',
              hint: 'The first sentence tells the main idea.'
            }
          ]
        },
    {
          id: 'x32b',
          week: 2,
          type: 'game',
          optional: true,
          title: 'Bonus game: Support or off topic?',
          bloom: 'Analyze',
          sub: 'Play for points. Try to beat your best score.',
          does: 'Play a bonus game.',
          intro: 'Does the sentence support the topic sentence? 10 points for a right answer on the first try.',
          rounds: [
            {
              lead: 'Topic sentence: Exercise is good for students. Next sentence: Exercise gives you energy for class.',
              q: 'Does the next sentence support the topic sentence?',
              options: ['Yes, it supports it', 'No, it is off topic'],
              answer: 'Yes, it supports it',
              why: 'It gives a reason why exercise is good.'
            },
            {
              lead: 'Topic sentence: Exercise is good for students. Next sentence: My cousin has a red car.',
              q: 'Does the next sentence support the topic sentence?',
              options: ['Yes, it supports it', 'No, it is off topic'],
              answer: 'No, it is off topic',
              why: 'A car is not about exercise.'
            },
            {
              lead: 'Topic sentence: Exercise is good for students. Next sentence: Playing sports helps you make friends.',
              q: 'Does the next sentence support the topic sentence?',
              options: ['Yes, it supports it', 'No, it is off topic'],
              answer: 'Yes, it supports it',
              why: 'It gives another good thing about sports.'
            },
            {
              lead: 'Topic sentence: Exercise is good for students. Next sentence: The cafeteria sells noodles.',
              q: 'Does the next sentence support the topic sentence?',
              options: ['Yes, it supports it', 'No, it is off topic'],
              answer: 'No, it is off topic',
              why: 'Noodles are not about exercise.'
            },
            {
              lead: 'Topic sentence: Exercise is good for students. Next sentence: Exercise lowers stress before exams.',
              q: 'Does the next sentence support the topic sentence?',
              options: ['Yes, it supports it', 'No, it is off topic'],
              answer: 'Yes, it supports it',
              why: 'It explains one way exercise helps.'
            },
            {
              lead: 'Topic sentence: Exercise is good for students. Next sentence: Bangkok is the capital of Thailand.',
              q: 'Does the next sentence support the topic sentence?',
              options: ['Yes, it supports it', 'No, it is off topic'],
              answer: 'No, it is off topic',
              why: 'It is a different topic.'
            },
            {
              lead: 'Topic sentence: Exercise is good for students. Next sentence: For example, a short walk makes you feel awake.',
              q: 'Does the next sentence support the topic sentence?',
              options: ['Yes, it supports it', 'No, it is off topic'],
              answer: 'Yes, it supports it',
              why: 'It is an example.'
            },
            {
              lead: 'Topic sentence: Exercise is good for students. Next sentence: I want a new phone.',
              q: 'Does the next sentence support the topic sentence?',
              options: ['Yes, it supports it', 'No, it is off topic'],
              answer: 'No, it is off topic',
              why: 'It does not talk about exercise.'
            }
          ]
        },
    {
          id: 'x32c',
          week: 2,
          type: 'learn',
          optional: true,
          title: 'Team challenge: Finish the paragraph',
          bloom: 'Create',
          sub: 'Work in teams of three. About 20 minutes.',
          does: 'Work with your team on paper.',
          points: [
            'Your teacher writes a topic sentence on the board, for example: Games are good for students.',
            'Write three supporting sentences. Use an example signal: for example, such as, or for instance.',
            'Add a concluding sentence. Start it with In conclusion, In summary, or In short.',
            'Read your paragraph aloud. The class listens for the three parts and says: topic, support, conclusion.',
            'Peer check: Does every supporting sentence stay on the topic? Is there a comma after the signal?'
          ]
        }
  ],

  exit: {
    outcome: 'I can name the parts of a paragraph and write a paragraph that has all three parts.',
    questions: [
      { q: 'Which sentence is a topic sentence?', options: ['Online learning can be convenient for busy students.', 'For example, I study at night.', 'In short, I like it.'], answer: 0 },
      { q: 'Which is a good way to start a concluding sentence?', options: ['In summary,', 'Also,', 'For example,'], answer: 0 }
    ]
  }
};
