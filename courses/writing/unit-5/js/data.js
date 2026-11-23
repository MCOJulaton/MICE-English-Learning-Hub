/* Unit 5: Descriptive Writing (syllabus Unit 5, Weeks 10 to 11, coursebook pages 63 to 73).
   Student-facing text: American English, A1 wording, no dashes. */

const UNIT = {
  number: 5,
  title: 'Descriptive Writing',
  book: '63 to 73',
  output: 'A descriptive paragraph (about 10 sentences) about a place, with adjectives, adverbs, senses, spatial order, and specific details.',
  can: 'describe a place so that the reader can see, hear, and feel it.',
  bloom: 'Remember, Understand, Apply, Analyze, Create',
  minutes: 40,
  weeks: [
    {
      "weekNo": 10,
      "title": "Adjectives, Adverbs, and the Five Senses",
      "output": "Five sentences about a place that use adjectives, adverbs, and three senses.",
      "can": "use adjectives, adverbs, and the five senses to describe a place.",
      "bloom": "Remember, Understand, Apply, Analyze",
      "minutes": 25,
      "book": "63 to 69",
      "plan": [
        [
          10,
          "Warm-up: describe it: guess the object",
          "Remember",
          "core"
        ],
        [
          25,
          "Learn: descriptive writing, adjectives and adverbs, the five senses",
          "Understand",
          "core"
        ],
        [
          20,
          "Practice together: find the adverbs; choose the best word",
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
          "Analyze and play: Game: Which Sense?",
          "Analyze",
          "core"
        ],
        [
          40,
          "Write: 5 sentences about a place with three senses",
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
          "Optional extras (choose any): coursebook Exercises 1 and 2; five senses stations; play the game again; the optional extras on this page: more exercises, a bonus game, and a team challenge",
          "",
          "optional"
        ]
      ],
      "exit": {
        "outcome": "I can use adjectives, adverbs, and the five senses to describe a place.",
        "questions": [
          {
            "q": "Which word is an adverb?",
            "options": [
              "politely",
              "polite",
              "politeness"
            ],
            "answer": 0
          },
          {
            "q": "Which sentence uses the sense of smell?",
            "options": [
              "The smell of fresh bread filled the kitchen.",
              "The birds sang softly.",
              "The sand felt warm."
            ],
            "answer": 0
          }
        ]
      }
    },
    {
      "weekNo": 11,
      "title": "Spatial Order, Specific Details, and Your Description",
      "output": "A descriptive paragraph (about 10 sentences) about a place, with spatial order and specific details.",
      "can": "describe a place so that the reader can see, hear, and feel it.",
      "bloom": "Understand, Apply, Analyze, Create",
      "minutes": 25,
      "book": "70 to 73",
      "plan": [
        [
          10,
          "Warm-up: draw and describe",
          "Remember",
          "core"
        ],
        [
          25,
          "Learn: spatial order; general and specific details",
          "Understand",
          "core"
        ],
        [
          20,
          "Practice together: put a description in order; choose specific sentences",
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
          "Analyze and play: plan your place",
          "Analyze",
          "core"
        ],
        [
          40,
          "Writing assignment: Describing your favorite place",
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
          "Optional extras (choose any): coursebook Exercises 3 and 5; specific sentence showdown; share your paragraph; the optional extras on this page: more exercises, a bonus game, and a team challenge",
          "",
          "optional"
        ]
      ],
      "assignment": "Describing your favorite place"
    }
  ],

  steps: [
    {
      id: 'what', week: 1, type: 'learn', title: 'What is descriptive writing?', bloom: 'Remember',
      sub: 'It helps the reader see, hear, feel, smell, or taste.', does: 'Learn what descriptive writing is.',
      points: [
        'Descriptive writing describes a person, a place, an object, or an event.',
        'The purpose is to make a clear picture in the reader’s mind.',
        'Writers use vivid language: words that help the reader imagine the scene.',
        'Key features: adjectives and adverbs, details and images, and the five senses.'
      ],
      models: [{
        title: 'My Grandmother’s Garden',
        hint: 'Tap each sentence. See what it describes.',
        sentences: [
          { text: 'Every morning, my grandmother’s garden is full of color and life.', kind: 'k1', tag: 'Topic sentence', note: 'It names the place and the main feeling.' },
          { text: 'Bright orange flowers grow along the narrow stone path, and they move gently in the wind.', kind: 'k2', tag: 'Sight', note: 'Colors and movement. “Bright,” “narrow,” “orange.”' },
          { text: 'The air smells like fresh earth and sweet jasmine.', kind: 'k2', tag: 'Smell', note: 'The writer uses the sense of smell.' },
          { text: 'In the corner, a small pond shows the clear blue sky, and golden fish swim quietly under the water lilies.', kind: 'k2', tag: 'Sight and sound', note: '“In the corner” is spatial order. “Quietly” is an adverb.' },
          { text: 'When I walk in the garden, I feel peaceful.', kind: 'k3', tag: 'Concluding sentence', note: 'It goes back to the feeling in the topic sentence.' }
        ],
        after: 'A good description uses specific words, the senses, and a clear order.'
      }]
    },
    {
      id: 'adj', week: 1, type: 'learn', title: 'Adjectives and adverbs', bloom: 'Understand',
      sub: 'They make your sentences more interesting.', does: 'Learn adjectives and adverbs.',
      points: [
        'Adjectives describe nouns (people, places, things). They come before a noun or after “be.”',
        'Adverbs describe verbs, adjectives, or other adverbs. Many end in -ly. They tell how, when, where, or how often.',
        'Use both together: adjective + noun + verb + adverb.'
      ],
      table: {
        title: 'Examples',
        rows: [
          ['Adjective before a noun', 'The tall man is my teacher. She has a beautiful smile.'],
          ['Adjective after “be” or a verb', 'My teacher is tall. The soup tastes delicious.'],
          ['Adverb with a verb', 'She runs quickly. He speaks politely.'],
          ['Adverb with an adjective', 'The exam was very difficult.'],
          ['Both together', 'The soft music played gently in the background.']
        ]
      }
    },
    {
      id: 'findadv', week: 1, type: 'pick', layout: 'tiles', title: 'Find the adverbs', bloom: 'Analyze',
      sub: 'Tap the adverbs in each sentence.', does: 'Find the adverbs.',
      prompt: 'Tap every adverb. Then press Check.',
      flag: 'adverb',
      sets: [
        { lead: 'The movie was incredibly long but very interesting.', items: [{ t: 'movie', on: false }, { t: 'incredibly', on: true }, { t: 'long', on: false }, { t: 'very', on: true }, { t: 'interesting', on: false }], why: '“Incredibly” and “very” describe the adjectives.', hint: 'Adverbs often end in -ly or tell “how much.”' },
        { lead: 'She wore a beautiful dress and smiled confidently at everyone.', items: [{ t: 'beautiful', on: false }, { t: 'dress', on: false }, { t: 'smiled', on: false }, { t: 'confidently', on: true }], why: '“Confidently” tells how she smiled.', hint: 'Which word tells how she smiled?' },
        { lead: 'The manager spoke politely to the new employees.', items: [{ t: 'manager', on: false }, { t: 'spoke', on: false }, { t: 'politely', on: true }, { t: 'new', on: false }], why: '“Politely” tells how the manager spoke.', hint: 'Which word tells how he spoke?' },
        { lead: 'He solved the hard problem quickly and carefully.', items: [{ t: 'hard', on: false }, { t: 'problem', on: false }, { t: 'quickly', on: true }, { t: 'carefully', on: true }], why: '“Quickly” and “carefully” tell how he solved it.', hint: 'Two words tell how he solved it.' }
      ]
    },
    {
      id: 'senses', week: 1, type: 'learn', title: 'The five senses', bloom: 'Understand',
      sub: 'Help your reader see, hear, smell, taste, and feel.', does: 'Learn how to use the five senses in writing.',
      points: [
        'Sight: color, size, shape, light, movement.',
        'Sound: voices, music, animals, weather, noise.',
        'Smell: fresh air, flowers, food.',
        'Taste: sweet, salty, sour, bitter, spicy.',
        'Touch: soft, rough, smooth, hot, cold, wet, dry.'
      ],
      table: {
        title: 'Examples',
        rows: [
          ['Sight', 'The bright sun painted the sky with orange and pink colors.'],
          ['Sound', 'The birds sang softly in the trees.'],
          ['Smell', 'The smell of freshly baked bread filled the kitchen.'],
          ['Taste', 'The soup tasted rich and spicy.'],
          ['Touch', 'The sand felt warm between my toes.']
        ]
      }
    },
    {
      id: 'sensegame', week: 1, type: 'game', title: 'Game: Which Sense?', bloom: 'Apply',
      sub: 'Read each sentence. Name the main sense. Win points!', does: 'Play a game to name the five senses.',
      intro: 'Choose the main sense in each sentence. Get 10 points for a first-try answer.',
      rounds: [
        { lead: 'The bright sun painted the sky with orange and pink colors.', q: 'Which sense is it?', options: ['Sight', 'Sound', 'Smell', 'Taste', 'Touch'], answer: 'Sight', noShuffle: true, why: 'Colors are sight.', hint: 'You see colors.' },
        { lead: 'The birds sang softly in the trees.', q: 'Which sense is it?', options: ['Sight', 'Sound', 'Smell', 'Taste', 'Touch'], answer: 'Sound', noShuffle: true, why: 'Singing is sound.', hint: 'You hear singing.' },
        { lead: 'The smell of freshly baked bread filled the kitchen.', q: 'Which sense is it?', options: ['Sight', 'Sound', 'Smell', 'Taste', 'Touch'], answer: 'Smell', noShuffle: true, why: 'The word “smell” is a clue.', hint: 'Look at the first noun.' },
        { lead: 'The soup tasted rich and spicy.', q: 'Which sense is it?', options: ['Sight', 'Sound', 'Smell', 'Taste', 'Touch'], answer: 'Taste', noShuffle: true, why: 'The word “tasted” is a clue.', hint: 'Look at the verb.' },
        { lead: 'The sand felt warm between my toes.', q: 'Which sense is it?', options: ['Sight', 'Sound', 'Smell', 'Taste', 'Touch'], answer: 'Touch', noShuffle: true, why: 'Warm sand is touch.', hint: 'You feel warm sand with your skin.' },
        { lead: 'The coffee smelled strong, and the cup was hot in my hands.', q: 'Which two senses are in the sentence?', options: ['Smell and touch', 'Sight and sound', 'Taste and sound', 'Sight and smell'], answer: 'Smell and touch', noShuffle: true, why: '“Smelled” is smell. “Hot in my hands” is touch.', hint: 'Look at both verbs.' },
        { lead: 'The music was loud, and the lights were bright.', q: 'Which two senses are in the sentence?', options: ['Sound and sight', 'Taste and touch', 'Smell and taste', 'Touch and sound'], answer: 'Sound and sight', noShuffle: true, why: '“Loud” is sound. “Bright lights” is sight.', hint: 'One word is about hearing and one is about seeing.' }
      ]
    },
    {
      id: 'fill', week: 1, type: 'choose', title: 'Choose the best word', bloom: 'Apply',
      sub: 'Use a sense word to finish each sentence.', does: 'Choose adjectives and adverbs.',
      prompt: 'Choose the word that fits.',
      hint: 'Not this one. Think about the meaning of the sentence.',
      items: [
        { q: 'The sky looked ___ after the rain stopped.', options: ['bright', 'salty', 'rough'], answer: 'bright', why: 'We say the sky looks bright.' },
        { q: 'The baby cried ___ when he was hungry.', options: ['loudly', 'smooth', 'sweet'], answer: 'loudly', why: '“Loudly” tells how he cried.' },
        { q: 'The soup tasted a little ___ but very delicious.', options: ['salty', 'rough', 'colorful'], answer: 'salty', why: 'Salty is a taste word.' },
        { q: 'The blanket felt ___ and warm on a cold night.', options: ['soft', 'sweet', 'loudly'], answer: 'soft', why: 'Soft is a touch word.' },
        { q: 'The garden was full of ___ flowers in every corner.', options: ['colorful', 'rough', 'salty'], answer: 'colorful', why: 'Colorful describes the flowers.' },
        { q: 'The perfume smelled ___ and made the room fresh.', options: ['fragrant', 'cold', 'smooth'], answer: 'fragrant', why: 'Fragrant is a smell word.' }
      ]
    },
    {
      id: 'write5', week: 1, type: 'yourturn', title: 'Your turn: describe a place', bloom: 'Create',
      sub: 'Use three of the five senses.', does: 'Write 5 sentences about a place with three senses.',
      task: 'Write 5 sentences about a place. Use at least three of the five senses: see, hear, smell, taste, and touch. Use adjectives and adverbs. Do the coursebook exercises on pages {range}.',
      topics: [
        'A. A night market',
        'B. A beach in Phuket',
        'C. A café or restaurant',
        'D. My bedroom'
      ],
      framesTitle: 'Useful frames',
      frames: [
        'I can see ______.',
        'I can hear ______ and smell ______.',
        'It feels ______.'
      ],
      levels: [
        { level: 'A1', text: 'Write 5 sentences. Use three senses.' },
        { level: 'A2', text: 'Write 6 to 8 sentences. Use three senses and four adjectives.' },
        { level: 'B1', text: 'Write 8 to 10 sentences. Use four senses, adjectives, and adverbs.' }
      ],
      checklist: [
        'I used at least three senses.',
        'I used adjectives to give details.',
        'I wrote about one place.',
        'Each sentence ends with a period.'
      ],
      selfStudy: 'Go to a place you like. Stop for one minute. Write down what you see, hear, and smell.'
    },
    {
          id: 'x51a',
          week: 1,
          type: 'choose',
          optional: true,
          title: 'Which sense?',
          bloom: 'Understand',
          sub: 'Read each sentence. Which sense does it use?',
          does: 'Read each sentence. Which sense does it use?',
          prompt: 'Choose the sense.',
          options: ['See', 'Hear', 'Smell', 'Taste', 'Touch'],
          hint: 'Not this one. Read the sentence again.',
          items: [
            { q: 'The soup is spicy and sweet.', answer: 'Taste', why: 'Spicy and sweet are tastes.' },
            { q: 'The market is noisy with loud music.', answer: 'Hear', why: 'Noisy and loud are sounds.' },
            { q: 'The flowers smell fresh.', answer: 'Smell', why: 'Smell tells you the sense.' },
            { q: 'The sand is hot and soft.', answer: 'Touch', why: 'Hot and soft are things you feel.' },
            { q: 'The sea is bright blue.', answer: 'See', why: 'Bright and blue are things you see.' },
            { q: 'The fish is salty and crispy.', answer: 'Taste', why: 'Salty is a taste.' },
            { q: 'I can hear soft rain on the roof.', answer: 'Hear', why: 'Hear is the sense.' },
            { q: 'The smoke from the grill smells strong.', answer: 'Smell', why: 'Smells strong is about smell.' }
          ]
        },
    {
          id: 'x51b',
          week: 1,
          type: 'game',
          optional: true,
          title: 'Bonus game: Adjective or adverb?',
          bloom: 'Understand',
          sub: 'Play for points. Try to beat your best score.',
          does: 'Play a bonus game.',
          intro: 'Look at the word in capital letters. 10 points for a right answer on the first try.',
          rounds: [
            {
              lead: 'She walked SLOWLY.',
              q: 'What kind of word is SLOWLY?',
              options: ['Adjective', 'Adverb'],
              answer: 'Adverb',
              why: 'It tells how she walked.'
            },
            {
              lead: 'The cake is DELICIOUS.',
              q: 'What kind of word is DELICIOUS?',
              options: ['Adjective', 'Adverb'],
              answer: 'Adjective',
              why: 'It describes the cake.'
            },
            {
              lead: 'He spoke QUIETLY.',
              q: 'What kind of word is QUIETLY?',
              options: ['Adjective', 'Adverb'],
              answer: 'Adverb',
              why: 'It tells how he spoke.'
            },
            {
              lead: 'It is a BEAUTIFUL beach.',
              q: 'What kind of word is BEAUTIFUL?',
              options: ['Adjective', 'Adverb'],
              answer: 'Adjective',
              why: 'It describes the beach.'
            },
            {
              lead: 'The children played HAPPILY.',
              q: 'What kind of word is HAPPILY?',
              options: ['Adjective', 'Adverb'],
              answer: 'Adverb',
              why: 'It tells how they played.'
            },
            {
              lead: 'The coffee is HOT.',
              q: 'What kind of word is HOT?',
              options: ['Adjective', 'Adverb'],
              answer: 'Adjective',
              why: 'It describes the coffee.'
            },
            {
              lead: 'The waiter smiled POLITELY.',
              q: 'What kind of word is POLITELY?',
              options: ['Adjective', 'Adverb'],
              answer: 'Adverb',
              why: 'It tells how he smiled.'
            },
            {
              lead: 'I live in a QUIET town.',
              q: 'What kind of word is QUIET?',
              options: ['Adjective', 'Adverb'],
              answer: 'Adjective',
              why: 'It describes the town.'
            }
          ]
        },
    {
          id: 'x51c',
          week: 1,
          type: 'learn',
          optional: true,
          title: 'Team challenge: Five senses walk',
          bloom: 'Apply',
          sub: 'Work in pairs. About 20 minutes.',
          does: 'Work with your team on paper.',
          points: [
            'Walk around the classroom or the school for five minutes. Stand still in three places.',
            'In each place, write one thing you see, hear, smell, or feel. Try to use all five senses in your notes.',
            'Back in class, write five sentences. Use an adjective and an adverb if you can.',
            'Read your sentences without the name of the place. The class guesses the place.',
            'Choose your best sentence and write it on the board.'
          ]
        },
    {
      id: 'spatial', week: 2, type: 'learn', title: 'Spatial order', bloom: 'Understand',
      sub: 'Describe where things are.', does: 'Learn spatial order.',
      points: [
        'Spatial order describes things by their position. It does not tell what happens first or last.',
        'Left to right, top to bottom, or near to far.',
        'Use position words: on the left, in the middle, on the right, on the top shelf, behind, farther away.'
      ],
      table: {
        title: 'Examples',
        rows: [
          ['Left to right', 'On my desk, a pencil case is on the left. In the middle, there is a notebook. On the right, my water bottle stands.'],
          ['Top to bottom', 'On the top shelf, there are old storybooks. The middle shelves hold notebooks, and the bottom shelf has boxes of pencils.'],
          ['Near to far', 'A small cat sits near the gate. Behind the cat, there is a row of yellow flowers. Farther away, tall trees move in the wind.']
        ]
      }
    },
    {
      id: 'spatialorder', week: 2, type: 'order', title: 'Describe from left to right', bloom: 'Apply',
      sub: 'Put the sentences in spatial order.', does: 'Put a description in spatial order.',
      prompt: 'Tap the sentences in order from left to right.',
      items: [
        'On the left side of my desk, there is a pencil case.',
        'In the middle, there is an open notebook.',
        'Next to the notebook, there is a small lamp.',
        'On the right side, my water bottle stands.'
      ],
      why: 'The description moves from the left side to the right side.', hint: 'Start with “on the left” and end with “on the right.”'
    },
    {
      id: 'specific', week: 2, type: 'choose', title: 'General or specific?', bloom: 'Analyze',
      sub: 'Specific details make a clear picture.', does: 'Choose specific details.',
      prompt: 'Choose the more specific sentence.',
      hint: 'Not this one. The specific sentence gives exact, clear information.',
      items: [
        { q: 'Which is more specific?', options: ['The food was good.', 'The noodles were hot and full of fresh basil.'], answer: 1, why: 'It gives exact details.' },
        { q: 'Which is more specific?', options: ['The room is big.', 'The room has three large windows and a wooden floor.'], answer: 1, why: 'It gives exact details.' },
        { q: 'Which is more specific?', options: ['My school is interesting.', 'My school has a bright library with hundreds of books and a small garden.'], answer: 1, why: 'It shows what makes the school interesting.' },
        { q: 'Which is more specific?', options: ['The garden is beautiful.', 'The garden is full of red roses, yellow tulips, and purple lavender.'], answer: 1, why: 'It names colors and flowers.' }
      ]
    },
    {
      id: 'plan', week: 2, type: 'plan', title: 'Plan your description', bloom: 'Apply',
      sub: 'A plan uses short notes. Make one in 3 small steps.', does: 'Plan a descriptive paragraph before you write.',
      topic: 'A beach in the morning',
      slots: [
        { key: 'first', mode: 'one', prompt: 'Choose the best first sentence.', options: [
          { t: 'Every morning, the beach near my home is quiet and full of color.', ok: true, why: 'It names the place and gives a main feeling.' },
          { t: 'Beaches exist.', ok: false, why: 'This is too general. It gives no controlling idea.' },
          { t: 'I like to watch TV.', ok: false, why: 'This is a different topic.' }
        ] },
        { key: 'details', mode: 'many', count: 4, prompt: 'Choose 4 details that fit the beach in the morning.',
          hint: 'Ask: can I see, hear, smell, or feel it at the beach in the morning?',
          whyOk: 'These four details use the senses and fit the place.',
          options: [
            { t: 'pink and orange sky', ok: true },
            { t: 'soft waves on the sand', ok: true },
            { t: 'my math homework', ok: false },
            { t: 'cool, damp sand under my feet', ok: true },
            { t: 'a crowded shopping mall', ok: false },
            { t: 'salty, fresh sea air', ok: true }
          ] },
        { key: 'last', mode: 'one', prompt: 'Choose the best last sentence.', options: [
          { t: 'When I stand there, I feel calm and happy.', ok: true, why: 'It goes back to the feeling and ends the paragraph.' },
          { t: 'Next week I will buy a hat.', ok: false, why: 'This is a new idea.' },
          { t: 'Bangkok has many buses.', ok: false, why: 'This is a different topic.' }
        ] }
      ],
      plannerTitle: 'Your plan',
      rows: [
        { label: 'Topic', fixed: 'A beach in the morning' },
        { label: 'First sentence', slot: 'first', wait: 'Complete step 1' },
        { label: 'Detail 1', slot: 'details', i: 0, wait: 'Complete step 2' },
        { label: 'Detail 2', slot: 'details', i: 1, wait: 'Complete step 2' },
        { label: 'Detail 3', slot: 'details', i: 2, wait: 'Complete step 2' },
        { label: 'Detail 4', slot: 'details', i: 3, wait: 'Complete step 2' },
        { label: 'Last sentence', slot: 'last', wait: 'Complete step 3' }
      ],
      afterText: 'Your plan is ready. Now plan your own place. Choose one order (left to right, top to bottom, or near to far).'
    },
    {
      id: 'yourturn', week: 2, assignment: "Describing your favorite place", type: 'yourturn', title: 'Your turn', bloom: 'Create',
      sub: 'Describe a place you know well.',
      task: 'Write about 10 sentences describing a place. Use adjectives and adverbs. Use details from the five senses. Organize your ideas in spatial order. Use both general and specific details. You do not have to use everything. Choose what fits best. Coursebook exercises are on pages {range}.',
      topics: ['A. A place in Phuket that tourists love (a beach, a café, or a market)', 'B. A hotel lobby or café I like', 'C. The place where I would like to work', 'D. My favorite place (your own idea)'],
      framesTitle: 'Useful frames',
      frames: [
        'Every ______, ______ is ______.',
        'On the left, there is ______. In the middle, ______. On the right, ______.',
        'You can see ______, hear ______, and smell ______.',
        'When I am there, I feel ______.'
      ],
      levels: [
        { level: 'A1', text: 'Write 6 to 8 sentences. Use 3 adjectives and 1 sense.' },
        { level: 'A2', text: 'Write about 10 sentences. Use 3 senses and one adverb.' },
        { level: 'B1', text: 'Write 10 to 12 sentences with a clear spatial order and specific details.' }
      ],
      checklist: [
        'My first sentence names the place and the main feeling.',
        'I used adjectives and at least one adverb.',
        'I used at least two senses.',
        'My description follows one order (left to right, top to bottom, or near to far).',
        'I used specific details, not only “nice” or “good.”',
        'I checked my paragraph with the correction symbols ({symbols}).'
      ],
      selfStudy: 'Find 10 describing words for your place. Write them in your notebook. Then revise your paragraph after you read your teacher’s and classmates’ comments.'
    },
    {
          id: 'x52a',
          week: 2,
          type: 'order',
          optional: true,
          title: 'Describe in order',
          bloom: 'Apply',
          sub: 'Put the sentences in spatial order.',
          does: 'Put the sentences in spatial order.',
          prompt: 'Tap the sentences in the right order.',
          sets: [
            {
              lead: 'My classroom, from left to right',
              items: [
                'My classroom is bright and clean.',
                'On the left, there is a big whiteboard.',
                'In the middle, there are twenty brown desks.',
                'On the right, there is a tall green plant.',
                'Overall, it is a nice place to study.'
              ],
              why: 'The description moves from left to right, then ends with a conclusion.',
              hint: 'Look for left, middle, and right.'
            },
            {
              lead: 'A café, from the door to the back',
              items: [
                'The café near my school is small and cozy.',
                'Near the door, there is a shelf with books.',
                'Behind the shelf, there are four round tables.',
                'At the back, a friendly barista makes coffee.',
                'I love to relax there after class.'
              ],
              why: 'The description moves from the door to the back.',
              hint: 'Start at the door and move to the back.'
            }
          ]
        },
    {
          id: 'x52b',
          week: 2,
          type: 'game',
          optional: true,
          title: 'Bonus game: General or specific?',
          bloom: 'Analyze',
          sub: 'Play for points. Try to beat your best score.',
          does: 'Play a bonus game.',
          intro: 'Is the sentence general or specific? 10 points for a right answer on the first try.',
          rounds: [
            {
              lead: 'The beach is nice.',
              q: 'Is this sentence general or specific?',
              options: ['General', 'Specific'],
              answer: 'General',
              why: 'It does not give details.'
            },
            {
              lead: 'The white sand is warm, and the water is clear and blue.',
              q: 'Is this sentence general or specific?',
              options: ['General', 'Specific'],
              answer: 'Specific',
              why: 'It gives colors and feelings.'
            },
            {
              lead: 'My room is good.',
              q: 'Is this sentence general or specific?',
              options: ['General', 'Specific'],
              answer: 'General',
              why: '“Good” is a general word.'
            },
            {
              lead: 'My room has a small blue desk next to a wide window.',
              q: 'Is this sentence general or specific?',
              options: ['General', 'Specific'],
              answer: 'Specific',
              why: 'It names things and where they are.'
            },
            {
              lead: 'The food was great.',
              q: 'Is this sentence general or specific?',
              options: ['General', 'Specific'],
              answer: 'General',
              why: '“Great” does not say why.'
            },
            {
              lead: 'The grilled shrimp tasted sweet and a little smoky.',
              q: 'Is this sentence general or specific?',
              options: ['General', 'Specific'],
              answer: 'Specific',
              why: 'It tells the taste exactly.'
            },
            {
              lead: 'There are many things in the market.',
              q: 'Is this sentence general or specific?',
              options: ['General', 'Specific'],
              answer: 'General',
              why: '“Things” is a general word.'
            },
            {
              lead: 'Fresh mangoes, red chili peppers, and silk scarves fill the stalls.',
              q: 'Is this sentence general or specific?',
              options: ['General', 'Specific'],
              answer: 'Specific',
              why: 'It names exact things.'
            }
          ]
        },
    {
          id: 'x52c',
          week: 2,
          type: 'learn',
          optional: true,
          title: 'Team challenge: Describe and draw',
          bloom: 'Create',
          sub: 'Work in pairs, A and B. About 20 minutes.',
          does: 'Work with your team on paper.',
          points: [
            'Student A chooses a picture or a place and describes it. Use spatial words: on the left, in the middle, next to, behind.',
            'Student B listens and draws. B cannot see the picture.',
            'Compare the drawing with the picture. What was easy to draw? What was missing?',
            'Swap roles. Add one more specific detail each time.',
            'Write three sentences that describe your partner’s drawing.'
          ]
        }
  ],

  exit: {
    outcome: 'I can describe a place so that the reader can see, hear, and feel it.',
    questions: [
      { q: 'Which sentence is more specific?', options: ['The garden is beautiful.', 'The garden is full of red roses and purple lavender.'], answer: 1 },
      { q: 'Which phrase shows spatial order?', options: ['On the left … in the middle … on the right', 'First … then … finally', 'Because … so … but'], answer: 0 }
    ]
  }
};
