/* Unit 7: Essay Writing and Referencing (three weeks: Weeks 14 to 16, coursebook pages 85 to 105).
   Student-facing text: American English, A1 wording, no dashes. */

const UNIT = {
  number: 7,
  title: 'Essay Writing and Referencing',
  book: '85 to 105',
  output: 'The parts of an essay (hook, thesis statement, topic sentences, conclusion) and ten correct APA 7th edition references.',
  can: 'name and write the parts of an essay, avoid plagiarism, and write APA references.',
  bloom: 'Remember, Understand, Apply, Analyze, Evaluate, Create',
  minutes: 50,
  weeks: [
    {
      "weekNo": 14,
      "title": "The Parts of an Essay",
      "output": "A hook and a thesis statement, and topic sentences for three body paragraphs.",
      "can": "name the parts of an essay and write a hook, a thesis statement, and topic sentences.",
      "bloom": "Remember, Understand, Apply, Analyze",
      "minutes": 30,
      "book": "85 to 96",
      "plan": [
        [
          10,
          "Warm-up: paragraph to essay: build a hamburger essay",
          "Remember",
          "core"
        ],
        [
          25,
          "Learn: essay parts, funnel introduction, body paragraphs, conclusion",
          "Understand",
          "core"
        ],
        [
          20,
          "Practice together: find the thesis statement; choose topic sentences",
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
          "Analyze and play: essay parts game",
          "Analyze",
          "core"
        ],
        [
          40,
          "Write: a hook and a thesis statement",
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
          "Optional extras (choose any): coursebook Exercises 1 to 3; funnel builder; share your hook; the optional extras on this page: more exercises, a bonus game, and a team challenge",
          "",
          "optional"
        ]
      ],
      "exit": {
        "outcome": "I can name the parts of an essay and write a hook, a thesis statement, and topic sentences.",
        "questions": [
          {
            "q": "Where is the thesis statement usually?",
            "options": [
              "The last sentence of the introduction",
              "The first sentence of the conclusion",
              "The middle of a body paragraph"
            ],
            "answer": 0
          },
          {
            "q": "What does a hook do?",
            "options": [
              "Catches the reader’s attention",
              "Ends the essay",
              "Lists the references"
            ],
            "answer": 0
          }
        ]
      }
    },
    {
      "weekNo": 15,
      "title": "Avoiding Plagiarism and Referencing Basics",
      "output": "Two paraphrased sentences with the source named.",
      "can": "say what plagiarism is, avoid it, and name the parts of a reference.",
      "bloom": "Understand, Apply, Evaluate",
      "minutes": 25,
      "book": "97 to 100",
      "plan": [
        [
          10,
          "Warm-up: quick quiz: is it plagiarism?",
          "Remember",
          "core"
        ],
        [
          25,
          "Learn: avoiding plagiarism; paraphrase and quote; referencing basics",
          "Understand",
          "core"
        ],
        [
          20,
          "Practice together: plagiarism or OK?; read APA examples",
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
          "Analyze and play: paraphrase challenge",
          "Analyze",
          "core"
        ],
        [
          40,
          "Write: paraphrase two sentences and name the source",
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
          "Optional extras (choose any): citation matching; play again; share your paraphrase; the optional extras on this page: more exercises, a bonus game, and a team challenge",
          "",
          "optional"
        ]
      ],
      "exit": {
        "outcome": "I can say what plagiarism is, avoid it, and name the parts of a reference.",
        "questions": [
          {
            "q": "Which action is plagiarism?",
            "options": [
              "Copying sentences from a website without a citation",
              "Paraphrasing and giving the author and year",
              "Quoting with quotation marks and a citation"
            ],
            "answer": 0
          },
          {
            "q": "Where does the year go in an APA reference?",
            "options": [
              "In parentheses after the author",
              "At the end after the link",
              "Before the author"
            ],
            "answer": 0
          }
        ]
      }
    },
    {
      "weekNo": 16,
      "title": "APA References",
      "output": "Ten correct APA 7th edition references.",
      "can": "write APA references for books, websites, videos, and articles.",
      "bloom": "Apply, Evaluate, Create",
      "minutes": 30,
      "book": "101 to 105",
      "plan": [
        [
          10,
          "Warm-up: reference race",
          "Remember",
          "core"
        ],
        [
          25,
          "Learn: APA 7th edition for books, websites, videos, and articles",
          "Understand",
          "core"
        ],
        [
          20,
          "Practice together: build a reference in order",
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
          "Analyze and play: Game: Fix the Reference",
          "Analyze",
          "core"
        ],
        [
          40,
          "Writing assignment: APA Referencing Worksheet",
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
          "Optional extras (choose any): APA error hunt; reference race; play the game again; the optional extras on this page: more exercises, a bonus game, and a team challenge",
          "",
          "optional"
        ]
      ],
      "exit": {
        "outcome": "I can write APA references for books, websites, videos, and articles.",
        "questions": [
          {
            "q": "What comes first in an APA book reference?",
            "options": [
              "The author",
              "The publisher",
              "The link"
            ],
            "answer": 0
          },
          {
            "q": "How do you write an in-text citation?",
            "options": [
              "The author and the year in parentheses",
              "Only the title",
              "Only the link"
            ],
            "answer": 0
          }
        ]
      },
      "assignment": "APA Referencing Worksheet"
    }
  ],

  steps: [
    {
      id: 'essay', week: 1, type: 'learn', title: 'From paragraph to essay', bloom: 'Remember',
      sub: 'The three parts of a paragraph match the three parts of an essay.', does: 'Learn the parts of an essay.',
      points: [
        'An essay has an introduction, a body, and a conclusion.',
        'The thesis statement (in the introduction) is like a topic sentence. It names the topic and your controlling idea.',
        'Each body paragraph develops one part of the topic.',
        'The conclusion is like a concluding sentence. It says the main idea again, sums up the points, or gives a final thought.',
        'An essay needs unity (one topic) and coherence (a logical order). Transition signals link the paragraphs.'
      ],
      table: {
        title: 'Paragraph and essay',
        rows: [
          ['Topic sentence', 'Introduction with a thesis statement'],
          ['Supporting sentences', 'Body paragraphs, each with its own topic sentence'],
          ['Concluding sentence', 'Conclusion paragraph: summary and final thought']
        ]
      }
    },
    {
      id: 'intro', week: 1, type: 'learn', title: 'The introduction: hook and thesis', bloom: 'Understand',
      sub: 'A funnel introduction goes from general to specific.', does: 'Learn the funnel introduction.',
      points: [
        'The first sentence is the hook. It catches the reader’s attention.',
        'Each next sentence gives background and becomes more specific, like a funnel.',
        'The last sentence is the thesis statement. It names the topic, says what you want to say, and may list the main points.',
        'Tip: three to seven sentences are enough for an introduction.'
      ],
      models: [{
        title: 'A funnel introduction',
        hint: 'Tap each sentence. See how it narrows.',
        sentences: [
          { text: 'Have you ever visited a place where everyone smiles?', kind: 'k1', tag: 'Hook', note: 'A question catches the reader’s attention.' },
          { text: 'Phuket is famous for beaches, food, and friendly people.', kind: 'k2', tag: 'General background', note: 'It names the general topic.' },
          { text: 'Many tourists come every year to enjoy the island.', kind: 'k2', tag: 'Narrowing', note: 'It moves from the place to the visitors.' },
          { text: 'There are three reasons why Phuket is a great place for a vacation: its beaches, its food, and its people.', kind: 'k3', tag: 'Thesis statement', note: 'It names the topic, the controlling idea, and the three main points.' }
        ],
        after: 'The thesis statement is usually the last sentence of the introduction.'
      }]
    },
    {
      id: 'thesis', week: 1, type: 'pick', title: 'Find the thesis statement', bloom: 'Analyze',
      sub: 'Tap the thesis statement in each pair.', does: 'Tell a hook from a thesis statement.',
      prompt: 'Tap the THESIS STATEMENT. Then press Check.',
      flag: 'thesis statement',
      sets: [
        { lead: 'Topic: The importance of exercise',
          items: [
            { t: 'Exercise is important because it keeps the body strong, reduces stress, and helps people live longer.', on: true },
            { t: 'Have you ever felt tired after sitting all day?', on: false }
          ],
          why: 'The first sentence names the topic and gives three reasons. The second is a hook.', hint: 'The thesis names the topic and the main points.' },
        { lead: 'Topic: Why we should save the environment',
          items: [
            { t: 'People around the world are becoming more concerned about environmental problems.', on: false },
            { t: 'We should protect the environment by recycling, planting trees, and reducing plastic waste.', on: true }
          ],
          why: 'The second sentence tells the writer’s main point and the three ways.', hint: 'Which one says what the writer thinks and lists the points?' },
        { lead: 'Topic: The importance of healthy eating',
          items: [
            { t: 'Eating healthy foods helps our bodies grow strong and stay energetic.', on: true },
            { t: 'Have you ever felt tired after eating too much junk food?', on: false }
          ],
          why: 'The first sentence is the writer’s main idea. The second is a hook.', hint: 'The hook is a question to catch attention.' }
      ]
    },
    {
      id: 'body', week: 1, type: 'learn', title: 'The body and the conclusion', bloom: 'Understand',
      sub: 'Each body paragraph develops one part of your thesis.', does: 'Learn body paragraphs and conclusions.',
      points: [
        'A body paragraph has a topic sentence and supporting sentences.',
        'The topic sentence of each body paragraph tells one of the points from the thesis statement.',
        'A conclusion signals the end (for example, In short,), reminds the reader of your message, and gives a final comment.',
        'The final comment must fit the essay. Never add a new idea that is not about your topic.'
      ],
      table: {
        title: 'Thesis and topic sentences',
        rows: [
          ['Thesis', 'There are three reasons why Phuket is a great place for a vacation: its beaches, its food, and its people.'],
          ['Body 1', 'First, the beaches in Phuket are clean and beautiful.'],
          ['Body 2', 'Second, the food is cheap, fresh, and delicious.'],
          ['Body 3', 'Finally, the people are warm and helpful to visitors.'],
          ['Conclusion', 'In short, Phuket has everything a visitor needs. You should visit once, and you will want to come back.']
        ]
      }
    },
    {
      id: 'topicsent', week: 1, type: 'choose', title: 'Choose the topic sentence', bloom: 'Apply',
      sub: 'Match a body paragraph to the thesis statement.', does: 'Choose topic sentences for body paragraphs.',
      prompt: 'Choose the best topic sentence for the next body paragraph.',
      hint: 'Not this one. The topic sentence must match one point of the thesis.',
      items: [
        { lead: 'Thesis: There are three types of movies that I especially enjoy watching. Body 1: I love watching fast-paced action movies.', q: 'Which is the best topic sentence for Body 2?',
          options: ['I also enjoy romantic comedies because they make me laugh.', 'Movies are made in many countries.', 'I eat popcorn at the movie theater.'], answer: 0, why: 'It gives the second type of movie.' },
        { lead: 'Thesis: My city has several interesting places to visit.', q: 'Which is the best topic sentence for Body 1?',
          options: ['The old town has colorful buildings and small shops.', 'Cities are big.', 'I take a bus to school.'], answer: 0, why: 'It presents one interesting place.' },
        { lead: 'Thesis: There are three types of computer software that all students must have.', q: 'Which is the best topic sentence for Body 1?',
          options: ['Students need a word processor to write reports.', 'Computers are expensive.', 'My laptop is silver.'], answer: 0, why: 'It presents one type of software.' }
      ]
    },
    {
      id: 'write7', week: 1, type: 'yourturn', title: 'Your turn: write a hook and a thesis', bloom: 'Create',
      sub: 'Start an essay with an introduction.', does: 'Write a hook and a thesis statement.',
      task: 'Write the start of an essay. First, write a hook. Then write one or two sentences of general background. Last, write a thesis statement that names your topic and three points. Do the coursebook exercises on pages {range}.',
      topics: [
        'A. Why exercise is important',
        'B. Why Phuket is a great place for a vacation',
        'C. Why students should sleep more'
      ],
      framesTitle: 'Useful frames',
      frames: [
        'Have you ever ______?',
        '______ is famous for ______.',
        'There are three reasons why ______: ______, ______, and ______.'
      ],
      levels: [
        { level: 'A1', text: 'Write a hook and a thesis statement.' },
        { level: 'A2', text: 'Write a hook, one background sentence, and a thesis statement.' },
        { level: 'B1', text: 'Write a funnel introduction with a hook, background, and a thesis statement.' }
      ],
      checklist: [
        'My hook makes the reader want to read.',
        'My background sentences go from general to specific.',
        'My thesis statement is the last sentence of the introduction.',
        'My thesis names the topic and three points.'
      ],
      selfStudy: 'Read the first paragraph of a short article. Find the hook and the thesis statement.'
    },
    {
          id: 'x71a',
          week: 1,
          type: 'choose',
          optional: true,
          title: 'Which part is it?',
          bloom: 'Analyze',
          sub: 'Read each sentence from an essay. Name the part.',
          does: 'Read each sentence from an essay. Name the part.',
          prompt: 'Choose the part of the essay.',
          options: ['Hook', 'Background', 'Thesis statement', 'Topic sentence', 'Conclusion'],
          hint: 'Not this one. Read the sentence again.',
          items: [
            {
              q: 'Have you ever seen a sunset at Promthep Cape?',
              answer: 'Hook',
              why: 'A question that catches the reader’s attention.'
            },
            {
              q: 'Phuket is the largest island in Thailand, and many tourists visit every year.',
              answer: 'Background',
              why: 'It gives general information about the topic.'
            },
            {
              q: 'There are three reasons why Phuket is great: the beaches, the food, and the people.',
              answer: 'Thesis statement',
              why: 'It names the topic and three points.'
            },
            {
              q: 'First, Phuket has some of the best beaches in Asia.',
              answer: 'Topic sentence',
              why: 'It starts a body paragraph.'
            },
            {
              q: 'In conclusion, Phuket is a great vacation place because of its beaches, food, and people.',
              answer: 'Conclusion',
              why: 'It sums up the essay.'
            },
            {
              q: 'Do you know why students should sleep more?',
              answer: 'Hook',
              why: 'A question that catches the reader’s attention.'
            },
            {
              q: 'Many students stay up late, and they feel tired in class.',
              answer: 'Background',
              why: 'It gives general information before the thesis.'
            },
            {
              q: 'Second, the food in Phuket is delicious and cheap.',
              answer: 'Topic sentence',
              why: 'It starts the second body paragraph.'
            }
          ]
        },
    {
          id: 'x71b',
          week: 1,
          type: 'game',
          optional: true,
          title: 'Bonus game: Hook or thesis?',
          bloom: 'Analyze',
          sub: 'Play for points. Try to beat your best score.',
          does: 'Play a bonus game.',
          intro: 'Is it a hook or a thesis statement? 10 points for a right answer on the first try.',
          rounds: [
            {
              lead: 'Imagine waking up to the sound of the sea.',
              q: 'Is it a hook or a thesis statement?',
              options: ['Hook', 'Thesis statement'],
              answer: 'Hook',
              why: 'It catches the reader’s attention.'
            },
            {
              lead: 'There are three reasons why exercise is important: it keeps you strong, it reduces stress, and it helps you sleep.',
              q: 'Is it a hook or a thesis statement?',
              options: ['Hook', 'Thesis statement'],
              answer: 'Thesis statement',
              why: 'It names the topic and three points.'
            },
            {
              lead: 'What is the best way to learn English?',
              q: 'Is it a hook or a thesis statement?',
              options: ['Hook', 'Thesis statement'],
              answer: 'Hook',
              why: 'It is a question for the reader.'
            },
            {
              lead: 'Students should read every day because it builds vocabulary, improves grammar, and is fun.',
              q: 'Is it a hook or a thesis statement?',
              options: ['Hook', 'Thesis statement'],
              answer: 'Thesis statement',
              why: 'It gives the main idea and three reasons.'
            },
            {
              lead: 'Did you know that smiling can make you feel happier?',
              q: 'Is it a hook or a thesis statement?',
              options: ['Hook', 'Thesis statement'],
              answer: 'Hook',
              why: 'It makes the reader curious.'
            },
            {
              lead: 'Online classes are better for three reasons: they save time, they save money, and they are flexible.',
              q: 'Is it a hook or a thesis statement?',
              options: ['Hook', 'Thesis statement'],
              answer: 'Thesis statement',
              why: 'It tells the reader the three points.'
            },
            {
              lead: 'Think of the last time you were really hungry.',
              q: 'Is it a hook or a thesis statement?',
              options: ['Hook', 'Thesis statement'],
              answer: 'Hook',
              why: 'It asks the reader to imagine.'
            },
            {
              lead: 'A good teacher is kind, patient, and organized.',
              q: 'Is it a hook or a thesis statement?',
              options: ['Hook', 'Thesis statement'],
              answer: 'Thesis statement',
              why: 'It states the main idea with three points.'
            }
          ]
        },
    {
          id: 'x71c',
          week: 1,
          type: 'learn',
          optional: true,
          title: 'Team challenge: Outline race',
          bloom: 'Create',
          sub: 'Work in teams of four. About 20 minutes.',
          does: 'Work with your team on paper.',
          points: [
            'Choose a topic: Why students should learn English.',
            'Write a thesis statement with three points. Write it as the last sentence of the introduction.',
            'Write one topic sentence for each of the three body paragraphs. Use First, Second, and Third.',
            'Write one idea for the conclusion.',
            'Race: the first team with a complete outline raises hands. Check: Does each topic sentence match a point in the thesis?'
          ]
        },
    {
      id: 'plag', week: 2, type: 'learn', title: 'Avoiding plagiarism', bloom: 'Understand',
      sub: 'Use other people’s ideas honestly.', does: 'Learn what plagiarism is and how to avoid it.',
      points: [
        'Plagiarism is using someone else’s words, ideas, or work without giving credit.',
        'This is cheating. You can fail the assignment or get in trouble at the university.',
        'Use your own words (paraphrase).',
        'Use quotation marks for exact words, and cite the source.',
        'Cite every source. This means you name where it came from: books, websites, articles, videos, and pictures.',
        'End your paper with a reference list. Keep track of authors, titles, and links while you research.'
      ],
      table: {
        title: 'Paraphrase and quote',
        rows: [
          ['Original', '“Effective study habits improve students’ learning outcomes.”'],
          ['Paraphrase', 'Students learn better when they use good study routines. (Smith, 2020)'],
          ['Quote', '“Effective study habits improve students’ learning outcomes” (Smith, 2020, p. 12).']
        ]
      }
    },
    {
      id: 'plagcheck', week: 2, type: 'choose', title: 'Plagiarism or OK?', bloom: 'Evaluate',
      sub: 'Judge each action.', does: 'Judge actions as plagiarism or honest writing.',
      prompt: 'Is each action plagiarism or OK?',
      options: ['Plagiarism', 'OK'],
      hint: 'Not this one. Ask: did the writer give credit?',
      items: [
        { q: 'You copy three sentences from a website and paste them into your essay without a citation.', answer: 'Plagiarism', why: 'You used someone’s words without credit.' },
        { q: 'You rewrite an idea in your own words and add the author and year.', answer: 'OK', why: 'You paraphrased and gave credit.' },
        { q: 'You use exact words in quotation marks and add (Smith, 2020, p. 12).', answer: 'OK', why: 'You quoted properly.' },
        { q: 'You hand in your classmate’s paragraph as your own.', answer: 'Plagiarism', why: 'It is not your work.' },
        { q: 'You paraphrase an article but do not write the source.', answer: 'Plagiarism', why: 'Even in your own words, an idea from another person needs a citation.' },
        { q: 'You keep a list of every source while you research.', answer: 'OK', why: 'This makes referencing easier.' }
      ]
    },
    {
      id: 'apa', week: 2, type: 'learn', title: 'APA 7th edition references', bloom: 'Understand',
      sub: 'APA is a common way to cite and list sources.', does: 'Learn the APA 7th edition format.',
      points: [
        'A reference has two parts: an in-text citation (author and year) and a reference list at the end.',
        'In-text: Students learn better through active practice (Brown, 2020). Or: Brown (2020) states that students learn better through active practice.',
        'The reference list gives full information so readers can find the source.',
        'List entries in alphabetical order by the author’s last name. Titles of books and videos are in italics when you type.'
      ],
      table: {
        title: 'Reference list examples',
        rows: [
          ['Book', 'Patel, R. (2019). Understanding language learning. Oxford University Press.'],
          ['Book, two authors', 'Brown, T., & Patel, R. (2020). Learning strategies for students. EduPress.'],
          ['Website with an author', 'Johnson, L. (2022). Tips for effective writing. Academic Skills Center. https://www.acskills.org/writing-tips'],
          ['Website, no author', 'Healthy eating tips. (2021). Global Health Center. https://www.globalhealth.org/healthy-eating'],
          ['Video', 'Bright Study. (2022). How to cite sources in APA 7 [Video]. YouTube. https://www.youtube.com/apa7guide'],
          ['Journal article with DOI', 'Kim, S. (2021). Reading strategies for ESL learners. Journal of Language Studies, 15(2), 45–60. https://doi.org/10.1234/jls.2021.5678']
        ]
      }
    },
    {
      id: 'write72', week: 2, type: 'yourturn', title: 'Your turn: paraphrase and name the source', bloom: 'Create',
      sub: 'Say it in your own words. Give credit.', does: 'Paraphrase two sentences and name the source.',
      task: 'Read the two sentences below. Paraphrase each one in your own words. Then name the source with the author and the year. Sentence 1: Students who sleep eight hours remember more than students who sleep five hours. (Lee, 2021). Sentence 2: Regular exercise lowers stress and improves school results. (Santos, 2020). Do the coursebook exercises on pages {range}.',
      topics: [
        'Paraphrase sentence 1 and name the source',
        'Paraphrase sentence 2 and name the source'
      ],
      framesTitle: 'Useful frames',
      frames: [
        'Lee (2021) says that ______.',
        'According to Santos (2020), ______.',
        'Students ______ (Lee, 2021).'
      ],
      levels: [
        { level: 'A1', text: 'Paraphrase both sentences. Use one frame for the source.' },
        { level: 'A2', text: 'Paraphrase both sentences. Use a different frame for each source.' },
        { level: 'B1', text: 'Combine both ideas in one short paragraph with both sources.' }
      ],
      checklist: [
        'I used my own words and did not copy.',
        'I kept the same meaning.',
        'I named the author and the year.',
        'I put the year in parentheses.'
      ],
      selfStudy: 'Find one sentence in a book or website. Paraphrase it. Write the author and the year.'
    },
    {
          id: 'x72a',
          week: 2,
          type: 'choose',
          optional: true,
          title: 'Plagiarism or OK?',
          bloom: 'Evaluate',
          sub: 'Read each action. Is it plagiarism or OK?',
          does: 'Read each action. Is it plagiarism or OK?',
          prompt: 'Choose plagiarism or OK.',
          options: ['Plagiarism', 'OK'],
          hint: 'Not this one. Read the sentence again.',
          items: [
            {
              q: 'You copy a paragraph from a website and do not say where it is from.',
              answer: 'Plagiarism',
              why: 'You must name the source.'
            },
            {
              q: 'You write an idea in your own words and name the author.',
              answer: 'OK',
              why: 'You used your own words and gave credit.'
            },
            {
              q: 'You use exact words from a book inside quotation marks and write (Smith, 2020, p. 5).',
              answer: 'OK',
              why: 'Quotation marks and a citation show the source.'
            },
            {
              q: 'You change two words in a copied sentence and hand it in without a source.',
              answer: 'Plagiarism',
              why: 'Changing two words is not paraphrasing.'
            },
            { q: 'You hand in your friend’s paragraph with your name on it.', answer: 'Plagiarism', why: 'It is not your work.' },
            { q: 'You paraphrase an article and add (Lee, 2021).', answer: 'OK', why: 'Your own words plus a citation.' },
            {
              q: 'You use a photo from the internet in your essay and do not say where you got it.',
              answer: 'Plagiarism',
              why: 'Name the source of photos too.'
            },
            { q: 'You keep a list of the books and websites you used.', answer: 'OK', why: 'A source list helps you give credit.' }
          ]
        },
    {
          id: 'x72b',
          week: 2,
          type: 'game',
          optional: true,
          title: 'Bonus game: Good paraphrase?',
          bloom: 'Evaluate',
          sub: 'Play for points. Try to beat your best score.',
          does: 'Play a bonus game.',
          intro: 'Choose the best answer. 10 points for a right answer on the first try.',
          rounds: [
            {
              lead: 'Original: Exercise lowers stress and improves school results.',
              q: 'Which is the best paraphrase?',
              options: [
                'Being active can reduce stress and help students do better in school.',
                'Exercise lowers stress and improves school results.',
                'Exercise is good.'
              ],
              answer: 'Being active can reduce stress and help students do better in school.',
              why: 'It uses your own words and keeps the meaning.'
            },
            {
              lead: 'Original: Students who sleep eight hours remember more.',
              q: 'Which is the best paraphrase?',
              options: [
                'Students who sleep eight hours remember more.',
                'Sleeping about eight hours helps students remember more things.',
                'Sleep is nice.'
              ],
              answer: 'Sleeping about eight hours helps students remember more things.',
              why: 'It uses your own words and keeps the meaning.'
            },
            {
              lead: 'Original: Many tourists visit Phuket because of its beaches.',
              q: 'Which is the best paraphrase?',
              options: [
                'Phuket’s beaches bring many visitors to the island.',
                'Many tourists visit Phuket because of its beaches.',
                'Phuket has tourists.'
              ],
              answer: 'Phuket’s beaches bring many visitors to the island.',
              why: 'It changes the words and keeps the idea.'
            },
            {
              lead: 'Original: Reading every day builds a large vocabulary.',
              q: 'Which is the best paraphrase?',
              options: [
                'Reading every day builds a large vocabulary.',
                'If you read daily, you learn many new words.',
                'Books are good.'
              ],
              answer: 'If you read daily, you learn many new words.',
              why: 'It uses new words and keeps the meaning.'
            },
            {
              lead: 'Original: Online classes save travel time for students.',
              q: 'Which is the best paraphrase?',
              options: [
                'Students do not need to travel when they study online.',
                'Online classes save travel time for students.',
                'Online is fast.'
              ],
              answer: 'Students do not need to travel when they study online.',
              why: 'It says the same idea in a new way.'
            },
            {
              lead: 'Original: A balanced diet keeps the body healthy.',
              q: 'Which is the best paraphrase?',
              options: [
                'Eating different kinds of food helps people stay healthy.',
                'A balanced diet keeps the body healthy.',
                'Food is food.'
              ],
              answer: 'Eating different kinds of food helps people stay healthy.',
              why: 'It uses your own words.'
            },
            {
              lead: 'You paraphrase an idea from Lee, published in 2021.',
              q: 'Which in-text citation is correct?',
              options: ['(Lee, 2021)', 'Lee 2021', '(2021, Lee)'],
              answer: '(Lee, 2021)',
              why: 'APA uses the author and the year in parentheses.'
            },
            {
              lead: 'You use exact words from page 12 of a book by Smith (2020).',
              q: 'What do you write?',
              options: [
                'Put the words in quotation marks and add (Smith, 2020, p. 12)',
                'Change one word and add nothing',
                'Add (Smith) only'
              ],
              answer: 'Put the words in quotation marks and add (Smith, 2020, p. 12)',
              why: 'Exact words need quotation marks and a page number.'
            }
          ]
        },
    {
          id: 'x72c',
          week: 2,
          type: 'learn',
          optional: true,
          title: 'Team challenge: Source detective',
          bloom: 'Evaluate',
          sub: 'Work in pairs. About 20 minutes.',
          does: 'Work with your team on paper.',
          points: [
            'Your teacher gives a short paragraph that has facts but no sources.',
            'Underline each fact that needs a source. Write a question mark above it.',
            'Rewrite two sentences in your own words. Add an in-text citation: (Author, year).',
            'Make a mini reference list with two entries. Put them in alphabetical order.',
            'Swap with another pair. Check: own words, citation, and reference list.'
          ]
        },
    {
      id: 'apabuild', week: 3, type: 'order', title: 'Build a reference', bloom: 'Apply',
      sub: 'Put the parts of an APA book reference in order.', does: 'Put the parts of an APA reference in order.',
      sets: [
        { lead: 'Book: Somchai Jaidee wrote Basic Psychology for Everyday Life in 2021. The publisher is Pattanakarn Education.',
          items: ['Jaidee, S.', '(2021).', 'Basic psychology for everyday life.', 'Pattanakarn Education.'],
          why: 'APA book order: author, year, title, publisher.', hint: 'Author first, then the year in parentheses.' },
        { lead: 'Website with an author: Rungroj Pande wrote “Effective time management” on March 12, 2023, on the website LifeSkillThai.',
          items: ['Pande, R.', '(2023, March 12).', 'Effective time management.', 'LifeSkillThai.', 'https://www.lifeskillthai.com/time-management'],
          why: 'APA website order: author, date, title, website name, link.', hint: 'The link goes last.' }
      ]
    },
    {
      id: 'apagame', week: 3, type: 'game', title: 'Game: Fix the Reference', bloom: 'Evaluate',
      sub: 'Find the correct APA reference. Win points!', does: 'Play a game to find correct APA references.',
      intro: 'Each round has one correct APA 7th edition reference. Choose it. Get a bonus for 3 right in a row.',
      rounds: [
        { q: 'Which book reference is correct?', options: ['Patel, R. (2019). Understanding language learning. Oxford University Press.', 'Patel, R. 2019. Understanding language learning, Oxford University Press', 'Understanding language learning. Patel (2019) Oxford University Press'], answer: 0, why: 'Author, (year). Title. Publisher.', hint: 'Check the order, the parentheses, and the periods.' },
        { q: 'Which reference for two authors is correct?', options: ['Brown, T., & Patel, R. (2020). Learning strategies for students. EduPress.', 'Brown T and Patel R (2020) Learning strategies for students EduPress', 'Brown & Patel, T. R. 2020 Learning strategies for students. EduPress.'], answer: 0, why: 'Use commas, the & sign, and periods in the right places.', hint: 'Look for commas and the & sign.' },
        { q: 'Which in-text citation is correct?', options: ['Students learn better through active practice (Brown, 2020).', 'Students learn better through active practice (Brown 2020 states).', 'Students learn better through active practice, Brown.'], answer: 0, why: 'The author and the year go in parentheses.', hint: 'It needs the author and the year.' },
        { q: 'Which website reference is correct?', options: ['Johnson, L. (2022). Tips for effective writing. Academic Skills Center. https://www.acskills.org/writing-tips', 'Johnson L, tips for effective writing, 2022, https://www.acskills.org/writing-tips', 'https://www.acskills.org/writing-tips. Johnson 2022. Tips for effective writing.'], answer: 0, why: 'Author, (year). Title. Website. Link.', hint: 'The link goes last.' },
        { q: 'Which reference for a webpage with NO author is correct?', options: ['Healthy eating tips. (2021). Global Health Center. https://www.globalhealth.org/healthy-eating', 'Anonymous. Healthy eating tips 2021 Global Health Center.', 'Global Health Center, 2021, healthy eating tips.'], answer: 0, why: 'With no author, the title comes first, then the year in parentheses.', hint: 'With no author, start with the title.' },
        { q: 'Which video reference is correct?', options: ['Bright Study. (2022). How to cite sources in APA 7 [Video]. YouTube. https://www.youtube.com/apa7guide', 'Bright Study 2022 How to cite sources in APA 7 video from YouTube', 'YouTube. How to cite sources in APA 7. (Bright Study, 2022).'], answer: 0, why: 'Channel, (year). Title [Video]. Site. Link.', hint: 'Look for [Video].' }
      ]
    },
    {
      id: 'yourturn', week: 3, assignment: "APA Referencing Worksheet", type: 'yourturn', title: 'Your turn', bloom: 'Create',
      sub: 'Practice essay parts and write ten APA references.',
      task: 'Do coursebook Exercise 1 (hook and thesis), Exercise 2 (topic sentences, with a partner), and Exercise 3 (concluding paragraphs). Then do Exercise 4, the APA Referencing Worksheet. Write a complete APA 7th edition reference for each of the ten sources. Coursebook pages: {range}.',
      framesTitle: 'APA patterns',
      frames: [
        'Book: Author, A. A. (Year). Title of the book. Publisher.',
        'Website: Author, A. A. (Year, Month Day). Title of the page. Website Name. URL',
        'Journal: Author, A. A. (Year). Title of the article. Journal Name, volume(issue), pages. DOI link',
        'No author: Title of the work. (Year). Publisher or Website. URL'
      ],
      levels: [
        { level: 'A1', text: 'Start with the book and website references. Use the patterns above.' },
        { level: 'A2', text: 'Write all ten references. Check commas, parentheses, and periods.' },
        { level: 'B1', text: 'Write all ten references in alphabetical order, and write one in-text citation for each.' }
      ],
      checklist: [
        'I wrote the author with the last name first and initials.',
        'The year is in parentheses and followed by a period.',
        'I wrote the title, the publisher or website, and the link when I needed it.',
        'I checked every comma, parenthesis, and period.',
        'I wrote my own work and did not copy from a classmate.'
      ],
      selfStudy: 'Choose one source you know (a book, a website, or a video). Write its APA reference. Then write one sentence about it with an in-text citation.'
    },
    {
          id: 'x73a',
          week: 3,
          type: 'order',
          optional: true,
          title: 'Build the reference',
          bloom: 'Apply',
          sub: 'Put the parts of the reference in the right APA order.',
          does: 'Put the parts of the reference in the right APA order.',
          prompt: 'Tap the sentences in the right order.',
          sets: [
            {
              lead: 'Book: Mali Chai wrote Learning Through Games in 2022. The publisher is Sunrise Books.',
              items: ['Chai, M.', '(2022).', 'Learning through games.', 'Sunrise Books.'],
              why: 'APA book order: author, year, title, publisher.',
              hint: 'Author first, then the year in parentheses.'
            },
            {
              lead: 'Website with an author: Pim Rattana wrote “Easy ways to save money” on May 3, 2023, on the website MoneyThai.',
              items: [
                'Rattana, P.',
                '(2023, May 3).',
                'Easy ways to save money.',
                'MoneyThai.',
                'https://www.moneythai.example/save-money'
              ],
              why: 'APA web page order: author, date, title, website name, link.',
              hint: 'The link is the last part.'
            },
            {
              lead: 'Journal article: Tom Lee wrote “Games in class” in 2021. It is in Language Learning Today, volume 8, issue 2, pages 10 to 18.',
              items: ['Lee, T.', '(2021).', 'Games in class.', 'Language Learning Today,', '8(2), 10-18.'],
              why: 'APA journal order: author, year, title, journal, volume(issue), pages.',
              hint: 'The pages come at the end.'
            }
          ]
        },
    {
          id: 'x73b',
          week: 3,
          type: 'game',
          optional: true,
          title: 'Bonus game: Fix the reference',
          bloom: 'Evaluate',
          sub: 'Play for points. Try to beat your best score.',
          does: 'Play a bonus game.',
          intro: 'Choose the correct APA answer. 10 points for a right answer on the first try.',
          rounds: [
            {
              lead: 'Mali Chai wrote Learning Through Games in 2022. The publisher is Sunrise Books.',
              q: 'Which reference is correct?',
              options: [
                'Chai, M. (2022). Learning through games. Sunrise Books.',
                'M. Chai (2022) Learning through games, Sunrise Books',
                'Learning through games. Chai, M. Sunrise Books (2022).'
              ],
              answer: 'Chai, M. (2022). Learning through games. Sunrise Books.',
              why: 'Author, year, title, publisher.'
            },
            {
              lead: 'Pim Rattana wrote a web page on May 3, 2023 on MoneyThai.',
              q: 'Which reference is correct?',
              options: [
                'Rattana, P. (2023, May 3). Easy ways to save money. MoneyThai. https://www.moneythai.example/save-money',
                'Rattana P, May 3 2023, MoneyThai, Easy ways to save money.',
                'Easy ways to save money (Rattana). 2023.'
              ],
              answer: 'Rattana, P. (2023, May 3). Easy ways to save money. MoneyThai. https://www.moneythai.example/save-money',
              why: 'Author, date, title, website, link.'
            },
            {
              lead: 'Tom Lee wrote a journal article in 2021.',
              q: 'Which reference is correct?',
              options: [
                'Lee, T. (2021). Games in class. Language Learning Today, 8(2), 10-18.',
                'Lee T. 2021 Games in class Language Learning Today 8 2 10-18',
                'Games in class by Lee, T. (2021) in Language Learning Today.'
              ],
              answer: 'Lee, T. (2021). Games in class. Language Learning Today, 8(2), 10-18.',
              why: 'Use the patterns with commas, periods, and parentheses.'
            },
            {
              lead: 'You have three references by Chai, Lee, and Rattana.',
              q: 'Which list is in the right order?',
              options: ['Chai, Lee, Rattana', 'Rattana, Chai, Lee', 'Lee, Rattana, Chai'],
              answer: 'Chai, Lee, Rattana',
              why: 'Put the list in alphabetical order by the author’s last name.'
            },
            {
              lead: 'Look at an APA reference.',
              q: 'Where does the year go?',
              options: [
                'In parentheses after the author’s name',
                'At the end of the reference',
                'Before the author’s name'
              ],
              answer: 'In parentheses after the author’s name',
              why: 'The year comes right after the author.'
            },
            {
              lead: 'A web page has no author.',
              q: 'How do you start the reference?',
              options: ['Start with the title of the page', 'Write “Anonymous”', 'Skip the reference'],
              answer: 'Start with the title of the page',
              why: 'With no author, the title comes first.'
            },
            {
              lead: 'You use an idea from Smith, published in 2020.',
              q: 'Which in-text citation is correct?',
              options: ['(Smith, 2020)', '(2020) Smith', 'Smith - 2020'],
              answer: '(Smith, 2020)',
              why: 'Use the author and the year in parentheses.'
            },
            {
              lead: 'Think about the reference list at the end of your essay.',
              q: 'Why do we write a reference list?',
              options: [
                'So readers can find the sources',
                'To make the paper longer',
                'Because teachers like lists'
              ],
              answer: 'So readers can find the sources',
              why: 'Readers can check your sources.'
            }
          ]
        },
    {
          id: 'x73c',
          week: 3,
          type: 'learn',
          optional: true,
          title: 'Team challenge: Our reference list',
          bloom: 'Create',
          sub: 'Work in teams of four. About 20 minutes.',
          does: 'Work with your team on paper.',
          points: [
            'Each student brings one source: a book, a website, or an article from class.',
            'Write the APA reference for your source. Use the patterns in your coursebook.',
            'In your team, put all references in alphabetical order by the first word.',
            'Swap lists with another team. Check commas, periods, parentheses, and the year.',
            'Fix any mistakes and read your list to the class. Your teacher chooses one list as a class model.'
          ]
        }
  ],

  exit: {
    outcome: 'I can name and write the parts of an essay, avoid plagiarism, and write APA references.',
    questions: [
      { q: 'Where is the thesis statement usually?', options: ['The last sentence of the introduction', 'The first sentence of the conclusion', 'The middle of a body paragraph'], answer: 0 },
      { q: 'Which action is plagiarism?', options: ['Copying sentences from a website without a citation', 'Paraphrasing and giving the author and year', 'Quoting with quotation marks and a citation'], answer: 0 }
    ]
  }
};
