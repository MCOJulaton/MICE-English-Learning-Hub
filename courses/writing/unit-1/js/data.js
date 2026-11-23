/* Unit 1: Principles and Strategies of Writing (syllabus Unit 1, Weeks 1 to 2, coursebook pages 1 to 16).
   All text and answers live here (the engine is ../../js/lesson.js).
   Student-facing text: American English, A1 wording, no dashes. */

const UNIT = {
  number: 1,
  title: 'Principles and Strategies of Writing',
  book: '1 to 16',
  output: 'Choose the right formal word, name the tone of a text, and rewrite weak sentences in a better style.',
  can: 'choose clear words and the right tone, and rewrite weak sentences in a better style.',
  bloom: 'Remember, Understand, Apply, Analyze, Create',
  minutes: 40,
  weeks: [
    {
      "weekNo": 1,
      "title": "Why We Write and How to Begin",
      "output": "Name why people write, find problems in sentences, and plan how to begin.",
      "can": "say why people write, find common writing problems, and plan how to begin.",
      "bloom": "Remember, Understand, Analyze",
      "minutes": 20,
      "book": "1 to 9",
      "plan": [
        [
          10,
          "Warm-up: quick quiz: why do people write?",
          "Remember",
          "core"
        ],
        [
          25,
          "Learn: five reasons to write and five common writing problems",
          "Understand",
          "core"
        ],
        [
          20,
          "Practice together: match texts with reasons; put the steps to begin in order",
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
          "Analyze and play: find the problem in sentences",
          "Analyze",
          "core"
        ],
        [
          40,
          "Write: 5 sentences with a short plan (a first step before the assignments)",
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
          "Optional extras (choose any): coursebook Exercise 1 (five questions, p. 7); play the lesson games again; share your sentences with a new partner; the optional extras on this page: more exercises, a bonus game, and a team challenge",
          "",
          "optional"
        ]
      ],
      "exit": {
        "outcome": "I can say why people write and find common writing problems.",
        "questions": [
          {
            "q": "A hotel sends an email with the check-in time. Why was it written?",
            "options": [
              "To share information",
              "To persuade",
              "To express feelings"
            ],
            "answer": 0
          },
          {
            "q": "What do you do after you understand the topic?",
            "options": [
              "Brainstorm ideas",
              "Write the final copy",
              "Hand it in"
            ],
            "answer": 0
          }
        ]
      }
    },
    {
      "weekNo": 2,
      "title": "Word Choice, Tone, and Style",
      "output": "Choose the right formal word, name the tone of a text, and rewrite weak sentences in a better style.",
      "can": "choose clear words and the right tone, and rewrite weak sentences in a better style.",
      "bloom": "Understand, Apply, Analyze, Create",
      "minutes": 25,
      "book": "9 to 16",
      "plan": [
        [
          10,
          "Warm-up: quick quiz: informal or formal?",
          "Remember",
          "core"
        ],
        [
          25,
          "Learn: word choice, tone, style, and transition words",
          "Understand",
          "core"
        ],
        [
          20,
          "Practice together: choose formal words; choose the better style",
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
          "Analyze and play: Game: Tone Check",
          "Analyze",
          "core"
        ],
        [
          40,
          "Writing assignment: Choose the Correct Word and Improve the Style",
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
          "Optional extras (choose any): coursebook Exercise 3 (identify the tone); word swap cards; play Tone Check again; the optional extras on this page: more exercises, a bonus game, and a team challenge",
          "",
          "optional"
        ]
      ],
      "assignment": "Choose the Correct Word (Formal / Informal) and Improve the Style"
    }
  ],

  steps: [
    {
      id: 'why', week: 1, type: 'learn', title: 'What is writing? Why do we write?', bloom: 'Remember',
      sub: 'Writing is how we share ideas with other people.', does: 'Learn why people write.',
      points: [
        'Writing uses letters, punctuation, and spaces to share thoughts and ideas.',
        'We write to learn, to remember, and to talk to other people.',
        'There are five main reasons to write. Tap each example to see the reason.'
      ],
      models: [{
        title: 'Five reasons to write',
        hint: 'Tap each line. See the reason.',
        sentences: [
          { text: 'The hotel is open from 8 a.m. to 10 p.m.', kind: 'k1', tag: 'Share information', note: 'We write to tell someone about something we know. A message, a report, or an email can give facts.' },
          { text: 'First, I write my ideas. Then I put them in order.', kind: 'k2', tag: 'Explain ideas', note: 'We write to make our ideas clear, step by step, so the reader can follow.' },
          { text: 'I am so excited about the trip!', kind: 'k3', tag: 'Express feelings', note: 'We write to show feelings like happy, sad, or excited. Poems, journals, and letters often do this.' },
          { text: 'Today in class, we learned about topic sentences.', kind: 'k4', tag: 'Record information', note: 'We write notes, diaries, and lists to remember what we learn or what happens.' },
          { text: 'Visit Phuket this summer. You will love it!', kind: 'k1', tag: 'Persuade', note: 'We write to make other people agree with us or do something. An advertisement or a speech does this.' }
        ],
        after: 'Before you write, ask: why am I writing? The reason changes your words and your tone.'
      }]
    },
    {
      id: 'purpose', week: 1, type: 'choose', title: 'Why was it written?', bloom: 'Understand',
      sub: 'Match each text with its reason.', does: 'Match texts with their reasons.',
      prompt: 'Choose the main reason for each text.',
      options: ['Share information', 'Explain ideas', 'Express feelings', 'Record information', 'Persuade'],
      hint: 'Not this one. Ask: what does the writer want the reader to know, feel, or do?',
      items: [
        { q: 'An email that gives the check-in time for a hotel guest.', answer: 'Share information', why: 'It tells the guest a fact.' },
        { q: 'A diary page about your day.', answer: 'Record information', why: 'A diary keeps memories and events for the future.' },
        { q: 'A poem about being very happy.', answer: 'Express feelings', why: 'A poem shows feelings.' },
        { q: 'An advertisement: Buy one coffee, get one free!', answer: 'Persuade', why: 'An advertisement wants you to do something.' },
        { q: 'A paragraph that explains how to plan an essay, step by step.', answer: 'Explain ideas', why: 'It makes ideas clear for the reader.' }
      ]
    },
    {
      id: 'problems', week: 1, type: 'learn', title: 'Common writing problems', bloom: 'Understand',
      sub: 'Many students find English writing difficult. This is normal!', does: 'Learn five common writing problems and how to fix them.',
      points: [
        'Vocabulary: using the same simple words again and again, or the wrong word.',
        'Grammar: wrong tenses, missing words, or wrong word order.',
        'Organization: many ideas, but no clear order.',
        'Spelling and punctuation: small mistakes can change the meaning.',
        'No ideas: you look at a blank page and do not know what to write. This is called writer’s block.'
      ],
      table: {
        title: 'Problem and better version',
        rows: [
          ['Vocabulary', 'I am very happy to eat this soup. → I am very glad to eat this soup.'],
          ['Grammar', 'She go to school every day. → She goes to school every day.'],
          ['Organization', 'I went to the beach. The food was delicious. I met my friend. → First, I went to the beach with my friend. After that, we ate delicious food.'],
          ['Punctuation', 'Let’s eat grandpa! → Let’s eat, grandpa!'],
          ['No ideas', 'Brainstorm. Write every idea. Ask: Who? What? Where? When? Why? How?']
        ],
        note: 'Tip: read short English texts, keep a vocabulary notebook, and make a short plan before you write.'
      }
    },
    {
      id: 'spot', week: 1, type: 'pick', title: 'Find the problem', bloom: 'Analyze',
      sub: 'Tap the sentences that have a problem.', does: 'Find problems in sentences.',
      prompt: 'Tap every sentence that has a problem. Then press Check.',
      flag: 'has a problem',
      sets: [
        { lead: 'Grammar and punctuation',
          items: [
            { t: 'She go to school every day.', on: true },
            { t: 'He doesn’t like coffee.', on: false },
            { t: 'Let’s eat grandpa!', on: true },
            { t: 'Let’s eat, grandpa!', on: false }
          ],
          why: 'The first sentence needs goes. The third sentence needs a comma.', hint: 'Look at the verb and the comma.' },
        { lead: 'Word choice and order',
          items: [
            { t: 'I am very happy to eat this soup.', on: true },
            { t: 'I am very glad to eat this soup.', on: false },
            { t: 'I like pizza. Pizza is good. I eat pizza.', on: true },
            { t: 'I like pizza because it is tasty and cheesy.', on: false }
          ],
          why: '“Happy” is too strong for soup. The pizza sentences repeat the same words.', hint: 'Look for a word that is too strong or repeated words.' }
      ]
    },
    {
      id: 'begin', week: 1, type: 'order', title: 'How can I begin my writing?', bloom: 'Apply',
      sub: 'Good writing starts with a plan.', does: 'Put the steps for starting to write in order.',
      prompt: 'Tap the steps in the best order.',
      items: [
        'Understand the topic. What is it asking?',
        'Brainstorm. Write words and short ideas.',
        'Make an outline. What comes first, next, last?',
        'Write the first draft. Do not stop to fix every mistake.',
        'Check and revise. Read it from beginning to end.'
      ],
      why: 'First think, then collect ideas, then plan, then write, then check.', hint: 'You cannot check your writing before you write it.'
    },
    {
      id: 'write1', week: 1, type: 'yourturn', title: 'Your turn: write 5 sentences', bloom: 'Create',
      sub: 'Make a short plan first. Then write.', does: 'Write 5 sentences with a short plan.',
      task: 'Write 5 sentences about writing in English. First, write your topic and three ideas in the plan box. Then write your sentences. Check your work with the coursebook exercises on pages {range}.',
      topics: [
        'A. Why I write in English (messages, school work, or work)',
        'B. A problem I have when I write in English',
        'C. Something I want to write this semester'
      ],
      framesTitle: 'Useful frames',
      frames: [
        'I write in English to ______.',
        'Sometimes it is hard to ______ because ______.',
        'This semester, I want to write ______.'
      ],
      levels: [
        { level: 'A1', text: 'Write 5 short sentences. Use one plan.' },
        { level: 'A2', text: 'Write 6 to 7 sentences. Use because two times.' },
        { level: 'B1', text: 'Write 8 sentences. Give a reason for each idea.' }
      ],
      checklist: [
        'I wrote a short plan first.',
        'Every sentence starts with a capital letter.',
        'Every sentence ends with a period.',
        'All my sentences are about one topic.',
        'I checked my work with the correction symbols ({symbols}).'
      ],
      selfStudy: 'Write 3 sentences in a notebook about your day. Check the capital letters and the periods.'
    },
    {
          id: 'x11a',
          week: 1,
          type: 'choose',
          optional: true,
          title: 'Which problem is it?',
          bloom: 'Analyze',
          sub: 'Read each sentence. Name the writing problem.',
          does: 'Read each sentence. Name the writing problem.',
          prompt: 'Choose the problem.',
          options: ['Vocabulary', 'Grammar', 'Organization', 'Spelling and punctuation'],
          hint: 'Not this one. Read the sentence again.',
          items: [
            { q: 'I go to school yesterday.', answer: 'Grammar', why: 'Yesterday needs the past tense: went.' },
            {
              q: 'I like the thing. The thing is good. I use the thing.',
              answer: 'Vocabulary',
              why: 'The same word is used again and again. Use more exact words.'
            },
            {
              q: 'my name is Pim i live in Phuket',
              answer: 'Spelling and punctuation',
              why: 'Capital letters and periods are missing.'
            },
            {
              q: 'My favorite food is noodles. My brother is tall. I like the beach. Noodles are cheap.',
              answer: 'Organization',
              why: 'The ideas jump around. Keep ideas about one topic together.'
            },
            { q: 'She have two sisters.', answer: 'Grammar', why: 'She has two sisters.' },
            { q: 'I want to buy a new fone.', answer: 'Spelling and punctuation', why: 'The word is phone.' },
            {
              q: 'The food is good. The movie is good. The weather is good.',
              answer: 'Vocabulary',
              why: 'Use exact words: delicious, exciting, sunny.'
            },
            { q: 'We goes to the market on Sunday.', answer: 'Grammar', why: 'We go to the market on Sunday.' }
          ]
        },
    {
          id: 'x11b',
          week: 1,
          type: 'game',
          optional: true,
          title: 'Bonus game: Why was it written?',
          bloom: 'Understand',
          sub: 'Play for points. Try to beat your best score.',
          does: 'Play a bonus game.',
          intro: 'Read each example. Choose the reason for writing. 10 points for a right answer on the first try.',
          rounds: [
            {
              lead: 'A text to a friend: “I am so happy today!”',
              q: 'Why was it written?',
              options: [
                'Share information',
                'Explain ideas',
                'Express feelings',
                'Record information',
                'Persuade'
              ],
              answer: 'Express feelings',
              why: 'It shows a feeling.'
            },
            {
              lead: 'A hotel notice: “Breakfast is from 7 a.m. to 10 a.m.”',
              q: 'Why was it written?',
              options: [
                'Share information',
                'Explain ideas',
                'Express feelings',
                'Record information',
                'Persuade'
              ],
              answer: 'Share information',
              why: 'It tells the reader a fact.'
            },
            {
              lead: 'A diary page: “Today I learned five new words.”',
              q: 'Why was it written?',
              options: [
                'Share information',
                'Explain ideas',
                'Express feelings',
                'Record information',
                'Persuade'
              ],
              answer: 'Record information',
              why: 'It keeps a record of what happened.'
            },
            {
              lead: 'An advertisement: “Visit Phuket this summer. You will love it!”',
              q: 'Why was it written?',
              options: [
                'Share information',
                'Explain ideas',
                'Express feelings',
                'Record information',
                'Persuade'
              ],
              answer: 'Persuade',
              why: 'It wants the reader to do something.'
            },
            {
              lead: 'A teacher’s note: “First, read the text. Then answer the questions. This helps you check the meaning.”',
              q: 'Why was it written?',
              options: [
                'Share information',
                'Explain ideas',
                'Express feelings',
                'Record information',
                'Persuade'
              ],
              answer: 'Explain ideas',
              why: 'It explains step by step.'
            },
            {
              lead: 'A poem: “The sea is calm. My heart is calm too.”',
              q: 'Why was it written?',
              options: [
                'Share information',
                'Explain ideas',
                'Express feelings',
                'Record information',
                'Persuade'
              ],
              answer: 'Express feelings',
              why: 'Poems often show feelings.'
            },
            {
              lead: 'A shopping list: eggs, rice, milk',
              q: 'Why was it written?',
              options: [
                'Share information',
                'Explain ideas',
                'Express feelings',
                'Record information',
                'Persuade'
              ],
              answer: 'Record information',
              why: 'A list helps you remember.'
            },
            {
              lead: 'A sign at the pool: “No running near the pool.”',
              q: 'Why was it written?',
              options: [
                'Share information',
                'Explain ideas',
                'Express feelings',
                'Record information',
                'Persuade'
              ],
              answer: 'Share information',
              why: 'It gives the reader a rule.'
            }
          ]
        },
    {
          id: 'x11c',
          week: 1,
          type: 'learn',
          optional: true,
          title: 'Team challenge: Our writing day',
          bloom: 'Analyze',
          sub: 'Work in teams of three. Use paper. About 15 minutes.',
          does: 'Work with your team on paper.',
          points: [
            'Each person lists five things they wrote or read in English this week: messages, notes, signs, or posts.',
            'As a team, sort the list into the five reasons to write: share information, explain ideas, express feelings, record information, and persuade.',
            'Choose the most interesting piece. Tell the class why it was written.',
            'Find one problem in a classmate’s sentence. Name the problem: vocabulary, grammar, organization, spelling, or punctuation. Help fix it.',
            'Your teacher may give your team a point for each correct sort.'
          ]
        },
    {
      id: 'wordchoice', week: 2, type: 'learn', title: 'Word choice', bloom: 'Understand',
      sub: 'Choose clear, correct, and specific words.', does: 'Learn formal and informal words, and specific words.',
      points: [
        'Use clear and simple words. Choose the right meaning.',
        'Do not repeat the same word too many times.',
        'In school and work writing, use formal words instead of slang (very casual words).',
        'Use specific words. “Mango” is clearer than “fruit.”',
        'Avoid vague words like good, bad, nice, and things.'
      ],
      table: {
        title: 'Informal and formal words',
        rows: [
          ['get', 'receive, obtain'], ['ask', 'inquire, request'], ['help', 'assist'], ['show', 'demonstrate, illustrate'],
          ['start', 'begin'], ['kids', 'children'], ['tell', 'inform'], ['buy', 'purchase'], ['check', 'verify, examine'], ['need', 'require']
        ],
        note: 'Vague word → better word: good → delicious or effective. bad → terrible or harmful. nice → friendly or helpful. things → items or activities.'
      }
    },
    {
      id: 'formal', week: 2, type: 'choose', title: 'Formal or informal word?', bloom: 'Apply',
      sub: 'Choose the better word for formal writing.', does: 'Choose formal words.',
      prompt: 'Choose the word that sounds more formal.',
      hint: 'Not this one. The formal word is longer and more exact.',
      items: [
        { q: 'The teacher ___ that the test will be on Friday.', options: ['said', 'stated'], answer: 'stated', why: '“Stated” is more formal than “said.”' },
        { q: 'We need to ___ the correct answers.', options: ['find', 'obtain'], answer: 'obtain', why: '“Obtain” is more formal than “find.”' },
        { q: 'Students should ___ a short report about their vacation.', options: ['write', 'compose'], answer: 'compose', why: '“Compose” is the formal choice here.' },
        { q: 'Please ___ your homework carefully before you submit it.', options: ['look at', 'examine'], answer: 'examine', why: '“Examine” sounds more formal than “look at.”' },
        { q: 'The chart ___ the number of students in each class.', options: ['shows', 'illustrates'], answer: 'illustrates', why: '“Illustrates” is more formal than “shows.”' },
        { q: 'The students must ___ the teacher if they are absent.', options: ['tell', 'notify'], answer: 'notify', why: '“Notify” is the formal word.' },
        { q: 'The office will ___ each student a copy of the rules.', options: ['give', 'provide'], answer: 'provide', why: '“Provide” is more formal than “give.”' }
      ]
    },
    {
      id: 'tone', week: 2, type: 'learn', title: 'Tone and style', bloom: 'Understand',
      sub: 'Tone is the feeling of your writing. Style is how you write your sentences.', does: 'Learn four tones and what good style is.',
      points: [
        'Formal tone: serious and polite. Use it in reports, essays, and official letters.',
        'Informal tone: friendly and casual. Use it in messages to friends.',
        'Friendly tone: warm and welcoming. Use it in personal stories and blogs.',
        'Serious tone: used for important or official topics.',
        'Good style: short clear sentences, no repeated words, a clear order, and transition words.'
      ],
      models: [{
        title: 'Same message, four tones',
        hint: 'Tap each line. See the tone.',
        sentences: [
          { text: 'I would like to invite you to join our school project. Your participation would be very helpful.', kind: 'k1', tag: 'Formal', note: 'Polite words and full sentences.' },
          { text: 'Hey! Do you want to join our school project? It will be fun!', kind: 'k2', tag: 'Informal', note: 'Casual words, short questions, and an exclamation mark.' },
          { text: 'Hi! I’d love it if you could join our project with me!', kind: 'k3', tag: 'Friendly', note: 'Warm words that welcome the reader.' },
          { text: 'It is important that you join the school project to help complete the work on time.', kind: 'k4', tag: 'Serious', note: 'It talks about something important.' }
        ],
        after: 'Choose the tone for your reader. A letter to a manager is not the same as a message to a friend.'
      }],
      table: {
        title: 'Transition words',
        rows: [
          ['Order', 'first, second, next, then, finally, afterward, later'],
          ['Add information', 'also, in addition, moreover, besides'],
          ['Opposite', 'but, however, on the other hand, although, yet'],
          ['Reason', 'because, since, therefore, due to'],
          ['Example', 'for example, for instance, such as'],
          ['Result', 'so, thus, as a result'],
          ['Summary', 'in conclusion, to sum up, overall']
        ]
      }
    },
    {
      id: 'tonegame', week: 2, type: 'game', title: 'Game: Tone Check', bloom: 'Analyze',
      sub: 'Read each message. Name its tone. Win points!', does: 'Play a game to name the tone of a message.',
      intro: 'Get 10 points for a right answer on the first try. Get a bonus for 3 right answers in a row.',
      rounds: [
        { lead: '“I would like to invite you to our hotel event. Your presence will be greatly appreciated.”', q: 'Which tone is it?', options: ['Formal', 'Informal', 'Friendly', 'Serious'], answer: 'Formal', noShuffle: true, why: 'Polite and official words.', hint: 'Is it polite and official, or casual?' },
        { lead: '“Hey! Want to come to the party? It’ll be fun!”', q: 'Which tone is it?', options: ['Formal', 'Informal', 'Friendly', 'Serious'], answer: 'Informal', noShuffle: true, why: 'Casual words and a short question.', hint: 'Look at the first word and the short sentences.' },
        { lead: '“Hi! I’d love it if you could join us for the project.”', q: 'Which tone is it?', options: ['Formal', 'Informal', 'Friendly', 'Serious'], answer: 'Friendly', noShuffle: true, why: 'It is warm and welcoming.', hint: 'It is warm, but not very casual.' },
        { lead: '“It is very important that everyone attends the meeting to finish the assignment on time.”', q: 'Which tone is it?', options: ['Formal', 'Informal', 'Friendly', 'Serious'], answer: 'Serious', noShuffle: true, why: 'It talks about something important.', hint: 'The words “very important” are a clue.' },
        { lead: '“Dear Mr. Johnson, I am writing to request permission to join the school club.”', q: 'Which tone is it?', options: ['Formal', 'Informal', 'Friendly', 'Serious'], answer: 'Formal', noShuffle: true, why: 'It starts like an official letter.', hint: 'Look at “Dear Mr. Johnson” and “request permission.”' },
        { lead: '“Yo! Who wants to help with the project? It’s going to be awesome!”', q: 'Which tone is it?', options: ['Formal', 'Informal', 'Friendly', 'Serious'], answer: 'Informal', noShuffle: true, why: '“Yo” and “awesome” are very casual.', hint: 'Which words are slang?' },
        { lead: '“It is crucial that all students submit their reports before the deadline.”', q: 'Which tone is it?', options: ['Formal', 'Informal', 'Friendly', 'Serious'], answer: 'Serious', noShuffle: true, why: '“Crucial” shows that the topic is very important.', hint: 'Look at the word “crucial.”' },
        { lead: '“Hey buddy! Are you coming to the group meeting later?”', q: 'Which tone is it?', options: ['Formal', 'Informal', 'Friendly', 'Serious'], answer: 'Informal', noShuffle: true, why: '“Hey buddy” is casual.', hint: 'Is this how you talk to a manager?' }
      ]
    },
    {
      id: 'style', week: 2, type: 'choose', title: 'Improve the style', bloom: 'Create',
      sub: 'Which version is better?', does: 'Choose the better style.',
      prompt: 'Choose the better version.',
      hint: 'Not this one. Better style joins ideas and does not repeat the same words.',
      items: [
        { q: 'Which is better?', lead: 'Topic: my pet', options: ['I have a dog. The dog is big. The dog is brown. I play with the dog.', 'I have a big brown dog, and I play with him every day.'], answer: 1, why: 'It joins the ideas and does not repeat “the dog.”' },
        { q: 'Which is better?', lead: 'Topic: my favorite sport', options: ['My favorite sport is soccer. Soccer is fun. I play soccer every weekend.', 'My favorite sport is soccer because it is fun, and I play it every weekend.'], answer: 1, why: '“Because” gives the reason and the sentence is shorter.' },
        { q: 'Which is better?', lead: 'Topic: a trip to the zoo', options: ['I went to the zoo. I saw lions. I saw elephants. I saw monkeys.', 'I went to the zoo and saw lions, elephants, and monkeys.'], answer: 1, why: 'One sentence with a list is clearer than four short sentences.' }
      ]
    },
    {
      id: 'yourturn', week: 2, assignment: "Choose the Correct Word (Formal / Informal) and Improve the Style", type: 'yourturn', title: 'Your turn', bloom: 'Create',
      sub: 'Open your coursebook to pages {range} and finish the exercises.',
      task: 'Do coursebook Exercise 2 (choose the correct word), Exercise 3 (identify the tone), and Exercise 4 (improve the style). In Exercise 4, rewrite each poor sentence in a better style. Write in class, and read your work one more time.',
      framesTitle: 'Useful ways to improve style',
      frames: [
        'I like ______ because ______.',
        'I have a ______ and a ______, and I ______ every day.',
        'First, ______. Then, ______. After that, ______.'
      ],
      levels: [
        { level: 'A1', text: 'Join two short sentences with and or because.' },
        { level: 'A2', text: 'Use a transition word and one specific word in each answer.' },
        { level: 'B1', text: 'Use a formal word and a transition word. Check your tone.' }
      ],
      checklist: [
        'I used a formal word when the text needed one.',
        'I did not repeat the same word again and again.',
        'I used a transition word.',
        'My ideas are in a clear order.',
        'I read my work one more time.'
      ],
      selfStudy: 'Look at the correction symbols on {symbols}. Write one sentence about your day, and check it. Bring one problem from your own writing to the next class.'
    },
    {
          id: 'x12a',
          week: 2,
          type: 'choose',
          optional: true,
          title: 'Formal or informal?',
          bloom: 'Apply',
          sub: 'Choose the word that sounds more formal.',
          does: 'Choose the word that sounds more formal.',
          prompt: 'Choose the more formal word.',
          hint: 'Not this one. Read the sentence again.',
          items: [
            {
              q: 'Please ___ the form and give it to the teacher.',
              options: ['finish', 'complete'],
              answer: 'complete',
              why: '“Complete” is more formal than “finish.”'
            },
            {
              q: 'The manager will ___ you about the problem.',
              options: ['tell', 'inform'],
              answer: 'inform',
              why: '“Inform” is more formal than “tell.”'
            },
            {
              q: 'We ___ your help with the project.',
              options: ['need', 'require'],
              answer: 'require',
              why: '“Require” is more formal than “need.”'
            },
            {
              q: 'Please ___ me if you have any questions.',
              options: ['ask', 'contact'],
              answer: 'contact',
              why: '“Contact” is more formal than “ask.”'
            },
            {
              q: 'The hotel will ___ you a free breakfast.',
              options: ['give', 'provide'],
              answer: 'provide',
              why: '“Provide” is more formal than “give.”'
            },
            {
              q: 'The answer on page 5 is ___.',
              options: ['wrong', 'incorrect'],
              answer: 'incorrect',
              why: '“Incorrect” is more formal than “wrong.”'
            },
            {
              q: 'The company wants to ___ new workers.',
              options: ['get', 'employ'],
              answer: 'employ',
              why: '“Employ” is more formal than “get.”'
            },
            {
              q: 'This room is very ___.',
              options: ['big', 'spacious'],
              answer: 'spacious',
              why: '“Spacious” is more formal than “big.”'
            }
          ]
        },
    {
          id: 'x12b',
          week: 2,
          type: 'game',
          optional: true,
          title: 'Bonus game: Which tone?',
          bloom: 'Analyze',
          sub: 'Play for points. Try to beat your best score.',
          does: 'Play a bonus game.',
          intro: 'Read each message. Choose the tone. 10 points for a right answer on the first try.',
          rounds: [
            {
              lead: 'I would like to request a room for two nights, please.',
              q: 'What is the tone?',
              options: ['Formal', 'Informal', 'Friendly', 'Serious'],
              answer: 'Formal',
              why: 'It uses polite, full words.'
            },
            {
              lead: 'Hey! Wanna come to the beach tomorrow?',
              q: 'What is the tone?',
              options: ['Formal', 'Informal', 'Friendly', 'Serious'],
              answer: 'Informal',
              why: 'It uses casual words like “Hey” and “Wanna.”'
            },
            {
              lead: 'Hi! I would love to see you at our class party!',
              q: 'What is the tone?',
              options: ['Formal', 'Informal', 'Friendly', 'Serious'],
              answer: 'Friendly',
              why: 'It is warm and welcoming.'
            },
            {
              lead: 'It is important that every student arrives on time.',
              q: 'What is the tone?',
              options: ['Formal', 'Informal', 'Friendly', 'Serious'],
              answer: 'Serious',
              why: 'It states an important rule.'
            },
            {
              lead: 'Dear Manager, I am writing to ask about the job.',
              q: 'What is the tone?',
              options: ['Formal', 'Informal', 'Friendly', 'Serious'],
              answer: 'Formal',
              why: 'It starts like a formal letter.'
            },
            {
              lead: 'Gotta go! See ya later!',
              q: 'What is the tone?',
              options: ['Formal', 'Informal', 'Friendly', 'Serious'],
              answer: 'Informal',
              why: '“Gotta” and “See ya” are casual.'
            },
            {
              lead: 'Hello! Thank you so much for helping me. You are great!',
              q: 'What is the tone?',
              options: ['Formal', 'Informal', 'Friendly', 'Serious'],
              answer: 'Friendly',
              why: 'It is warm and kind.'
            },
            {
              lead: 'You must not copy other students’ work. This is a serious rule.',
              q: 'What is the tone?',
              options: ['Formal', 'Informal', 'Friendly', 'Serious'],
              answer: 'Serious',
              why: 'It talks about an important rule.'
            }
          ]
        },
    {
          id: 'x12c',
          week: 2,
          type: 'learn',
          optional: true,
          title: 'Team challenge: Rewrite the message',
          bloom: 'Create',
          sub: 'Work in pairs. About 15 minutes.',
          does: 'Work with your team on paper.',
          points: [
            'Read this text message: “Hey! Send me the file now. I need it!”',
            'Rewrite it two ways: a formal message to a manager, and a friendly message to a classmate.',
            'Circle the words you changed. Say why you changed them.',
            'Trade with another pair. Say the tone of their messages: formal, informal, friendly, or serious.',
            'Check: Did you use clear words and correct punctuation?'
          ]
        }
  ],

  exit: {
    outcome: 'I can choose clear words and the right tone, and rewrite weak sentences in a better style.',
    questions: [
      { q: 'Which is the more formal word?', options: ['get', 'obtain', 'buddy'], answer: 1 },
      { q: 'Which sentence has the best style?', options: ['I like pizza. Pizza is good. I eat pizza.', 'I like pizza because it is tasty and cheesy.', 'Pizza good. I like.'], answer: 1 }
    ]
  }
};
