/* Unit 4: Narrative Writing (syllabus Unit 4, Weeks 7 to 8, coursebook pages 51 to 62).
   Student-facing text: American English, A1 wording, no dashes. */

const UNIT = {
  number: 4,
  title: 'Narrative Writing',
  book: '51 to 62',
  output: 'A narrative paragraph (about 10 sentences) in time order, with signal words and past tense verbs.',
  can: 'tell a short true story in time order, with signal words and past tense verbs.',
  bloom: 'Remember, Understand, Apply, Analyze, Create',
  minutes: 40,
  weeks: [
    {
      "weekNo": 7,
      "title": "Telling a Story in Order",
      "output": "Five sentences about last weekend in time order, with signal words and past tense verbs.",
      "can": "tell what happened in time order, with signal words and past tense verbs.",
      "bloom": "Remember, Understand, Apply",
      "minutes": 20,
      "book": "51 to 55",
      "plan": [
        [
          10,
          "Warm-up: tell a partner what you did this morning",
          "Remember",
          "core"
        ],
        [
          25,
          "Learn: narrative writing, time-order signals, past tense",
          "Understand",
          "core"
        ],
        [
          20,
          "Practice together: put a story in order; choose past tense verbs",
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
          "Analyze and play: story order challenge",
          "Analyze",
          "core"
        ],
        [
          40,
          "Write: 5 sentences about yesterday with signal words",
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
          "Optional extras (choose any): irregular verb match; tell your story to a new partner; play the lesson games again; the optional extras on this page: more exercises, a bonus game, and a team challenge",
          "",
          "optional"
        ]
      ],
      "exit": {
        "outcome": "I can tell what happened in time order, with signal words and past tense verbs.",
        "questions": [
          {
            "q": "Which word shows the order of events?",
            "options": [
              "Then",
              "Because",
              "But"
            ],
            "answer": 0
          },
          {
            "q": "Which sentence uses the past tense correctly?",
            "options": [
              "Last week I went to the market.",
              "Last week I go to the market.",
              "Last week I goed to the market."
            ],
            "answer": 0
          }
        ]
      }
    },
    {
      "weekNo": 8,
      "title": "Narrative Styles and Your Story",
      "output": "A narrative paragraph (about 10 sentences) in time order, with signal words and past tense verbs.",
      "can": "tell a short true story in time order, in a style I choose.",
      "bloom": "Understand, Apply, Analyze, Create",
      "minutes": 25,
      "book": "56 to 62",
      "plan": [
        [
          10,
          "Warm-up: story chain game",
          "Remember",
          "core"
        ],
        [
          25,
          "Learn: four narrative styles",
          "Understand",
          "core"
        ],
        [
          20,
          "Practice together: true or false about narrative styles; plan your story",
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
          "Analyze and play: Game: Which Style Is It?",
          "Analyze",
          "core"
        ],
        [
          40,
          "Writing assignment: What did you do last weekend?",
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
          "Optional extras (choose any): story chain; coursebook Exercises 4 and 5; play the game again; the optional extras on this page: more exercises, a bonus game, and a team challenge",
          "",
          "optional"
        ]
      ],
      "exit": {
        "outcome": "I can tell a short true story in time order, in a style I choose.",
        "questions": [
          {
            "q": "Which narrative style goes back in time?",
            "options": [
              "Nonlinear",
              "Linear",
              "Descriptive"
            ],
            "answer": 0
          },
          {
            "q": "Which sentence is in the first person?",
            "options": [
              "I opened the letter and my hands began to shake.",
              "He opened the letter.",
              "They opened the letter."
            ],
            "answer": 0
          }
        ]
      },
      "assignment": "What did you do last weekend?"
    }
  ],

  steps: [
    {
      id: 'what', week: 1, type: 'learn', title: 'What is narrative writing?', bloom: 'Remember',
      sub: 'A narrative tells a story.', does: 'Learn what a narrative is.',
      points: [
        'A narrative tells what happened, who was there, and how it ended.',
        'It usually has characters (who), a setting (where and when), and events (what happened).',
        'Writers usually tell the events in the order they happened. They use time signals.',
        'A narrative can be real (your weekend) or imaginary (a story).'
      ],
      models: [{
        title: 'A short narrative',
        hint: 'Tap each sentence. See its job.',
        sentences: [
          { text: 'Last Saturday, I went to the market with my mother.', kind: 'k1', tag: 'Setting and characters', note: 'It tells when, where, and who.' },
          { text: 'First, we bought fresh fruit.', kind: 'k2', tag: 'Event 1', note: '“First” starts the story in order.' },
          { text: 'Then, we ate noodles at a small restaurant.', kind: 'k2', tag: 'Event 2', note: '“Then” shows the next event. The verb “ate” is past tense.' },
          { text: 'After that, we walked home in the rain.', kind: 'k2', tag: 'Event 3', note: '“After that” links to the event before.' },
          { text: 'It was a tiring day, but I was very happy.', kind: 'k3', tag: 'Ending', note: 'The ending says how the story finished and how the writer felt.' }
        ],
        after: 'A good narrative has a setting, events in order, and an ending.'
      }]
    },
    {
      id: 'signals', week: 1, type: 'learn', title: 'Time-order signals', bloom: 'Understand',
      sub: 'These words show the order of events.', does: 'Learn the time-order signals.',
      points: [
        'Put a comma after a signal at the start of a sentence: First, we …',
        'Use more than one kind of signal so your story is not boring.'
      ],
      table: {
        title: 'Time-order signals',
        rows: [
          ['Start', 'first, first of all, to begin with'],
          ['Next', 'then, next, after that, later, soon'],
          ['At the same time', 'meanwhile, while, when, as'],
          ['Before and after', 'before, after, by the time'],
          ['End', 'finally, at last, in the end']
        ],
        note: 'Remember: a narrative about the past uses past tense verbs (went, ate, saw, bought, met, had).'
      }
    },
    {
      id: 'signalorder', week: 1, type: 'order', title: 'Put the story in order', bloom: 'Apply',
      sub: 'Use the signal words to find the order.', does: 'Put a story in order.',
      prompt: 'Tap the sentences in the right order.',
      items: [
        'First, I woke up late on Saturday.',
        'Then, I ate breakfast with my family.',
        'After that, we went to the beach.',
        'Later, I met my friends at a café.',
        'Finally, I went home and slept early.'
      ],
      why: 'The signal words show the order: first, then, after that, later, finally.', hint: 'Start with “First” and end with “Finally.”'
    },
    {
      id: 'past', week: 1, type: 'choose', title: 'Past tense verbs', bloom: 'Apply',
      sub: 'A story about last weekend uses the past tense.', does: 'Choose past tense verbs.',
      prompt: 'Choose the correct verb.',
      hint: 'Not this one. Many common verbs are irregular. Learn them.',
      items: [
        { q: 'Last weekend, I ___ to the beach.', options: ['go', 'went', 'goed'], answer: 'went', why: 'The past of “go” is “went.”' },
        { q: 'We ___ noodles for lunch.', options: ['ate', 'eated', 'eat'], answer: 'ate', why: 'The past of “eat” is “ate.”' },
        { q: 'I ___ my friend at the mall.', options: ['meet', 'meeted', 'met'], answer: 'met', why: 'The past of “meet” is “met.”' },
        { q: 'She ___ a new bag yesterday.', options: ['bought', 'buyed', 'buy'], answer: 'bought', why: 'The past of “buy” is “bought.”' },
        { q: 'They ___ a great movie.', options: ['see', 'saw', 'seed'], answer: 'saw', why: 'The past of “see” is “saw.”' },
        { q: 'He ___ a lot of fun at the party.', options: ['had', 'haved', 'has'], answer: 'had', why: 'The past of “have” is “had.”' }
      ]
    },
    {
      id: 'write4', week: 1, type: 'yourturn', title: 'Your turn: write a short story', bloom: 'Create',
      sub: 'Use time-order signals and the past tense.', does: 'Write 5 sentences with signal words.',
      task: 'Write 5 sentences that tell what happened. Put the events in time order. Use at least three signal words and the past tense. Do the coursebook exercises on pages {range}.',
      topics: [
        'A. What I did yesterday',
        'B. A trip I took with my family or friends',
        'C. A day at school I remember'
      ],
      framesTitle: 'Useful frames',
      frames: [
        'First, I ______. Then, I ______.',
        'After that, we ______.',
        'Finally, ______.'
      ],
      levels: [
        { level: 'A1', text: 'Write 5 sentences. Use first, then, and finally.' },
        { level: 'A2', text: 'Write 6 to 8 sentences. Use four signal words.' },
        { level: 'B1', text: 'Write 8 to 10 sentences. Use five signal words and a good ending.' }
      ],
      checklist: [
        'My events are in time order.',
        'I used at least three signal words and put a comma after them.',
        'I used the past tense (went, ate, saw).',
        'My story has a beginning and an ending.'
      ],
      selfStudy: 'Tell your story to a friend. Then write one more sentence about how you felt.'
    },
    {
          id: 'x41a',
          week: 1,
          type: 'order',
          optional: true,
          title: 'Put the story in order',
          bloom: 'Apply',
          sub: 'Use the time signals to find the order.',
          does: 'Use the time signals to find the order.',
          prompt: 'Tap the sentences in the right order.',
          sets: [
            {
              lead: 'A day at the beach',
              items: [
                'Last Sunday, my family went to the beach.',
                'First, we put our bags under a tree.',
                'Then, we swam in the sea.',
                'After that, we ate grilled fish for lunch.',
                'Finally, we went home and slept early.'
              ],
              why: 'The story goes from the beginning to the end with time signals.',
              hint: 'Look for “Last Sunday,” “First,” and “Finally.”'
            },
            {
              lead: 'A birthday',
              items: [
                'Yesterday was my friend’s birthday.',
                'First, we bought a cake.',
                'Next, we sang a birthday song.',
                'Then, we ate the cake and took photos.',
                'At last, we said “Happy birthday!” and went home.'
              ],
              why: 'The signals show the order of events.',
              hint: 'The story starts with when it happened.'
            }
          ]
        },
    {
          id: 'x41b',
          week: 1,
          type: 'game',
          optional: true,
          title: 'Bonus game: Past tense',
          bloom: 'Apply',
          sub: 'Play for points. Try to beat your best score.',
          does: 'Play a bonus game.',
          intro: 'Choose the right past tense verb. 10 points for a right answer on the first try.',
          rounds: [
            {
              lead: 'Yesterday, I ___ to the market.',
              q: 'Which word fits?',
              options: ['go', 'went', 'gone'],
              answer: 'went',
              why: 'The past tense of go is went.'
            },
            {
              lead: 'Last night, we ___ noodles.',
              q: 'Which word fits?',
              options: ['ate', 'eat', 'eaten'],
              answer: 'ate',
              why: 'The past tense of eat is ate.'
            },
            {
              lead: 'On Sunday, she ___ a beautiful bird.',
              q: 'Which word fits?',
              options: ['see', 'saw', 'seen'],
              answer: 'saw',
              why: 'The past tense of see is saw.'
            },
            {
              lead: 'They ___ new shoes last week.',
              q: 'Which word fits?',
              options: ['buy', 'bought', 'buyed'],
              answer: 'bought',
              why: 'The past tense of buy is bought.'
            },
            {
              lead: 'I ___ my teacher at the mall.',
              q: 'Which word fits?',
              options: ['meet', 'met', 'meeted'],
              answer: 'met',
              why: 'The past tense of meet is met.'
            },
            {
              lead: 'We ___ a great time on the trip.',
              q: 'Which word fits?',
              options: ['have', 'had', 'haved'],
              answer: 'had',
              why: 'The past tense of have is had.'
            },
            {
              lead: 'He ___ a photo of the sunset.',
              q: 'Which word fits?',
              options: ['take', 'took', 'taked'],
              answer: 'took',
              why: 'The past tense of take is took.'
            },
            {
              lead: 'My mother ___ a cake for my birthday.',
              q: 'Which word fits?',
              options: ['make', 'made', 'maked'],
              answer: 'made',
              why: 'The past tense of make is made.'
            }
          ]
        },
    {
          id: 'x41c',
          week: 1,
          type: 'learn',
          optional: true,
          title: 'Team challenge: Story chain',
          bloom: 'Create',
          sub: 'Work in a circle of four or five students. About 15 minutes.',
          does: 'Work with your team on paper.',
          points: [
            'The first student says a first sentence about a trip or a day. Start with a time signal: One day, ...',
            'The next student adds one sentence with a new signal: then, after that, meanwhile. Use the past tense.',
            'Go around two times. One student writes the sentences.',
            'Read the story. Check: Are the events in order? Is the past tense correct? Is there a comma after each signal?',
            'Give your story a title. Share it with the class.'
          ]
        },
    {
      id: 'styles', week: 2, type: 'learn', title: 'Four narrative styles', bloom: 'Understand',
      sub: 'Writers can tell a story in different ways.', does: 'Learn four narrative styles.',
      points: [
        'Descriptive: it uses the senses (what you see, hear, smell, feel) to make a picture. It often compares things (the rain was like music).',
        'Linear: the events are told in the order they happened, from beginning to end.',
        'Nonlinear: the story does not start at the beginning. It may start in the middle, then go back (a flashback).',
        'Viewpoint: the story shows the narrator’s thoughts and feelings. First person uses I, me, and we. Third person uses he, she, and they.'
      ],
      table: {
        title: 'Examples',
        rows: [
          ['Descriptive', 'The rain tapped on the roof, and the air smelled like wet earth.'],
          ['Linear', 'I woke up, ate breakfast, and then I went to class.'],
          ['Nonlinear', 'The story starts at the end of a race. Then it goes back to the first day of training.'],
          ['Viewpoint (first person)', 'I opened the letter and my hands began to shake.']
        ]
      }
    },
    {
      id: 'stylegame', week: 2, type: 'game', title: 'Game: Which Style Is It?', bloom: 'Analyze',
      sub: 'Read the story. Name the style. Win points!', does: 'Play a game to name narrative styles.',
      intro: 'Choose the narrative style. Get 10 points for a first-try answer.',
      rounds: [
        { lead: 'The story begins with the hero fighting the villain. Then it goes back to show how their conflict started.', q: 'Which style is it?', options: ['Descriptive', 'Linear', 'Nonlinear', 'Viewpoint'], answer: 'Nonlinear', noShuffle: true, why: 'It does not start at the beginning. It goes back in time.', hint: 'Does the story start at the beginning?' },
        { lead: 'The writer describes the sound of the rain, the smell of wet earth, and the cold wind on a face.', q: 'Which style is it?', options: ['Descriptive', 'Linear', 'Nonlinear', 'Viewpoint'], answer: 'Descriptive', noShuffle: true, why: 'It uses the senses to make a picture.', hint: 'It uses sound, smell, and touch.' },
        { lead: 'The narrator says, “I opened the letter and my hands began to shake.”', q: 'Which style is it?', options: ['Descriptive', 'Linear', 'Nonlinear', 'Viewpoint'], answer: 'Viewpoint', noShuffle: true, why: 'We see the story through the narrator’s feelings, with “I.”', hint: 'Who is telling the story, and what do they feel?' },
        { lead: 'The story follows the main character’s life from childhood to adulthood, in the order that things happened.', q: 'Which style is it?', options: ['Descriptive', 'Linear', 'Nonlinear', 'Viewpoint'], answer: 'Linear', noShuffle: true, why: 'The events are in the order they happened.', hint: 'Are the events in order?' },
        { lead: 'The first chapter starts at the most exciting moment. The second chapter goes back to a year earlier.', q: 'Which style is it?', options: ['Descriptive', 'Linear', 'Nonlinear', 'Viewpoint'], answer: 'Nonlinear', noShuffle: true, why: 'It goes back in time, like a flashback.', hint: 'Look at “goes back.”' },
        { lead: 'We laughed so hard that my stomach hurt, and I knew I would never forget that night.', q: 'Which style is it?', options: ['Descriptive', 'Linear', 'Nonlinear', 'Viewpoint'], answer: 'Viewpoint', noShuffle: true, why: 'It shows what the narrator feels and thinks, using “we” and “I.”', hint: 'It shares feelings and thoughts.' }
      ]
    },
    {
      id: 'truefalse', week: 2, type: 'choose', title: 'True or false?', bloom: 'Understand',
      sub: 'Check what you learned about narrative styles.', does: 'Check what you know about narrative styles.',
      prompt: 'Choose True or False.',
      options: ['True', 'False'],
      hint: 'Not this one. Read the statement again.',
      items: [
        { q: 'A descriptive narrative helps readers imagine the setting and mood.', answer: 'True', why: 'Descriptive writing makes a picture with the senses.' },
        { q: 'In a linear narrative, the events are told in random order.', answer: 'False', why: 'Linear means in the order they happened.' },
        { q: 'Nonlinear stories often use flashbacks.', answer: 'True', why: 'A flashback goes back to an earlier time.' },
        { q: 'A viewpoint narrative focuses on what the narrator thinks and feels.', answer: 'True', why: 'It shows the narrator’s view.' },
        { q: 'In a nonlinear story, the writer always starts at the beginning.', answer: 'False', why: 'Nonlinear stories do not always start at the beginning.' }
      ]
    },
    {
      id: 'plan', week: 2, type: 'plan', title: 'Plan your story', bloom: 'Apply',
      sub: 'A plan uses short notes. Make one in 3 small steps.', does: 'Plan a narrative paragraph before you write.',
      topic: 'What I did last weekend',
      slots: [
        { key: 'first', mode: 'one', prompt: 'Choose the best first sentence. It tells when, where, and who.', options: [
          { t: 'Last Saturday, I went to the beach with my family.', ok: true, why: 'It tells when, where, and who.' },
          { t: 'Beaches are nice.', ok: false, why: 'This is a general idea. It does not start a story.' },
          { t: 'My phone is new.', ok: false, why: 'This is a different topic.' }
        ] },
        { key: 'events', mode: 'many', count: 4, prompt: 'Choose 4 events that fit the story.',
          hint: 'Ask: did it happen at the beach last Saturday?',
          whyOk: 'These four events tell a story in time order.',
          options: [
            { t: 'we swam in the sea', ok: true },
            { t: 'my teacher gave homework', ok: false },
            { t: 'we ate grilled fish for lunch', ok: true },
            { t: 'it will rain next week', ok: false },
            { t: 'I took photos of the sunset', ok: true },
            { t: 'we drove home at night', ok: true }
          ] },
        { key: 'last', mode: 'one', prompt: 'Choose the best last sentence.', options: [
          { t: 'It was a tiring day, but I was very happy.', ok: true, why: 'It ends the story and shows how the writer felt.' },
          { t: 'I need to buy new shoes.', ok: false, why: 'This is a new idea, not an ending.' },
          { t: 'Tomorrow is Monday.', ok: false, why: 'This does not end the story about the weekend.' }
        ] }
      ],
      plannerTitle: 'Your plan',
      rows: [
        { label: 'Topic', fixed: 'What I did last weekend' },
        { label: 'First sentence', slot: 'first', wait: 'Complete step 1' },
        { label: 'Event 1', slot: 'events', i: 0, wait: 'Complete step 2' },
        { label: 'Event 2', slot: 'events', i: 1, wait: 'Complete step 2' },
        { label: 'Event 3', slot: 'events', i: 2, wait: 'Complete step 2' },
        { label: 'Event 4', slot: 'events', i: 3, wait: 'Complete step 2' },
        { label: 'Last sentence', slot: 'last', wait: 'Complete step 3' }
      ],
      afterText: 'Your plan is ready. Now plan your own story on paper. Choose your own events and put signal words in front.'
    },
    {
      id: 'yourturn', week: 2, assignment: "What did you do last weekend?", type: 'yourturn', title: 'Your turn', bloom: 'Create',
      sub: 'Write about your last weekend, or about another real day you remember.',
      task: 'Write a narrative paragraph of about 10 sentences. Tell your story in time order. Use signal words like first, then, next, after that, and finally. Use past tense verbs. Make your paragraph clear and interesting.',
      topics: ['A. My last weekend', 'B. A time I helped a visitor or a customer', 'C. A trip with my family or friends', 'D. My first day at university'],
      framesTitle: 'Useful frames',
      frames: [
        'Last ______, I went to ______ with ______.',
        'First, ______. Then, ______. After that, ______. Finally, ______.',
        'It was a ______ day, and I felt ______.'
      ],
      levels: [
        { level: 'A1', text: 'Write 6 to 8 sentences with first, then, and finally.' },
        { level: 'A2', text: 'Write about 10 sentences with four different signal words.' },
        { level: 'B1', text: 'Write 10 to 12 sentences. Add details about what you saw, heard, or felt.' }
      ],
      checklist: [
        'My first sentence tells when, where, and who.',
        'My events are in time order.',
        'I used at least four different signal words.',
        'I used past tense verbs, and I checked the irregular verbs.',
        'My last sentence ends the story.',
        'I checked my paragraph with the correction symbols ({symbols}).'
      ],
      selfStudy: 'Tell a classmate what you did this morning, step by step, in English. Then write it in 5 sentences with signal words.'
    },
    {
          id: 'x42a',
          week: 2,
          type: 'choose',
          optional: true,
          title: 'Who is telling the story?',
          bloom: 'Understand',
          sub: 'Read each sentence. Is the writer using first person or third person?',
          does: 'Read each sentence. Is the writer using first person or third person?',
          prompt: 'Choose the point of view.',
          options: ['First person (I, we)', 'Third person (he, she, they)'],
          hint: 'Not this one. Read the sentence again.',
          items: [
            { q: 'I opened the door and saw a small cat.', answer: 'First person (I, we)', why: 'The writer says “I.”' },
            {
              q: 'She opened the door and saw a small cat.',
              answer: 'Third person (he, she, they)',
              why: 'The writer says “she.”'
            },
            {
              q: 'We walked along the beach and felt the warm sand.',
              answer: 'First person (I, we)',
              why: 'The writer says “we.”'
            },
            {
              q: 'The boys ran to the sea. They jumped into the water.',
              answer: 'Third person (he, she, they)',
              why: 'The writer says “the boys” and “they.”'
            },
            { q: 'My friend and I laughed all night.', answer: 'First person (I, we)', why: 'The writer is in the story: “I.”' },
            {
              q: 'The old man sat down. He looked at the sky.',
              answer: 'Third person (he, she, they)',
              why: 'The writer says “he.”'
            },
            { q: 'I was nervous, but I walked into the room.', answer: 'First person (I, we)', why: 'The writer says “I.”' },
            {
              q: 'Mali picked up her bag and went home.',
              answer: 'Third person (he, she, they)',
              why: 'The writer says “Mali” and “her.”'
            }
          ]
        },
    {
          id: 'x42b',
          week: 2,
          type: 'game',
          optional: true,
          title: 'Bonus game: Pick the signal word',
          bloom: 'Apply',
          sub: 'Play for points. Try to beat your best score.',
          does: 'Play a bonus game.',
          intro: 'Choose the best time signal. 10 points for a right answer on the first try.',
          rounds: [
            {
              lead: '___ I went to the market, I ate breakfast.',
              q: 'Which signal fits?',
              options: ['Before', 'Finally', 'Meanwhile'],
              answer: 'Before',
              why: 'Before shows what happened first.'
            },
            {
              lead: 'I cooked dinner. ___, my brother set the table.',
              q: 'Which signal fits?',
              options: ['Meanwhile', 'Before', 'Finally'],
              answer: 'Meanwhile',
              why: 'Meanwhile shows two things at the same time.'
            },
            {
              lead: '___, we cleaned the room. Then we cooked.',
              q: 'Which signal fits?',
              options: ['First', 'Finally', 'At last'],
              answer: 'First',
              why: 'First starts a list of events.'
            },
            {
              lead: 'We walked for three hours. ___, we arrived at the hotel.',
              q: 'Which signal fits?',
              options: ['At last', 'First', 'Meanwhile'],
              answer: 'At last',
              why: 'At last shows the end of a long wait.'
            },
            {
              lead: '___ the test started, I felt ready.',
              q: 'Which signal fits?',
              options: ['By the time', 'Finally', 'Then'],
              answer: 'By the time',
              why: 'By the time shows when something was already done.'
            },
            {
              lead: 'We took photos. ___ that, we ate dinner.',
              q: 'Which signal fits?',
              options: ['After', 'Meanwhile', 'First'],
              answer: 'After',
              why: 'After that shows the next event.'
            },
            {
              lead: 'We waited for the bus. ___, it came.',
              q: 'Which signal fits?',
              options: ['Soon', 'Before', 'First'],
              answer: 'Soon',
              why: 'Soon shows a short time later.'
            },
            {
              lead: 'I called my mother ___ I got home.',
              q: 'Which signal fits?',
              options: ['when', 'finally', 'meanwhile'],
              answer: 'when',
              why: 'When joins two events in time.'
            }
          ]
        },
    {
          id: 'x42c',
          week: 2,
          type: 'learn',
          optional: true,
          title: 'Team challenge: Change the story',
          bloom: 'Create',
          sub: 'Work in pairs. About 15 minutes.',
          does: 'Work with your team on paper.',
          points: [
            'Read this short story: “I went to the market with my mother. We bought fresh fruit. Then we ate lunch near the sea.”',
            'Rewrite it in the third person. Change I to she or he and my to his or her. Check the verbs.',
            'Now write the same story in a descriptive style: add what you see, hear, and smell.',
            'Share both versions with another pair. Say which one you like more and why.',
            'Add one new sentence at the end that tells how the writer felt.'
          ]
        }
  ],

  exit: {
    outcome: 'I can tell a short true story in time order, with signal words and past tense verbs.',
    questions: [
      { q: 'Which word shows the order of events?', options: ['Then', 'Because', 'But'], answer: 0 },
      { q: 'Which sentence uses the past tense correctly?', options: ['Last week I go to the market.', 'Last week I went to the market.', 'Last week I goed to the market.'], answer: 1 }
    ]
  }
};
