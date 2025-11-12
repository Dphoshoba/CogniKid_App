// We use Exercise type from exercises.ts for the course content
import type { Course } from '../types/courses';

export const courses: Course[] = [
  {
    id: 'early-sensory-development',
    title: 'Early Sensory Development',
    description: 'A comprehensive program designed to stimulate all five senses through carefully crafted activities and guided exploration. Perfect for developing crucial sensory processing skills. Features interactive exercises with sounds, textures, and visual elements.',
    ageGroup: 'infant-toddler',
    duration: '30 minutes',
    difficulty: 'advanced',
    requiredScore: 50,
    prerequisites: [],
    skills: [
      {
        id: 'visual-tracking',
        name: 'Visual Tracking',
        description: 'Follow moving objects with eyes and recognize patterns.',
        level: 1,
        category: 'sensory'
      },
      {
        id: 'auditory-discrimination',
        name: 'Auditory Discrimination',
        description: 'Distinguish between different sounds and recognize patterns.',
        level: 1,
        category: 'sensory'
      },
      {
        id: 'tactile-exploration',
        name: 'Tactile Exploration',
        description: 'Explore and recognize different textures and materials.',
        level: 1,
        category: 'sensory'
      }
    ],
    modules: [
      {
        id: 'visual-exploration',
        title: 'Visual Exploration',
        type: 'interactive',
        content: {
          theory: 'Visual stimulation helps develop neural pathways essential for learning. Through engaging with colors, patterns, and movement, babies build crucial visual processing skills.',
          lesson: {
            title: 'Visual Exploration',
            description: 'Discover colors, patterns, and movements through interactive visual activities',
            steps: [
              {
                id: 'color-matching-intro',
                title: 'Color Matching',
                content: 'Colors are all around us! Look at this picture - see the red apple and the red square? They match because they have the same color! Learning to match colors helps us recognize patterns and understand our world better.',
                type: 'interactive',
                interactiveElement: 'color-matching-demo',
                visualAid: '/assets/images/infant-toddler/exercises/color-matching.svg',
                examples: [
                  'Red like an apple',
                  'Blue like the sky',
                  'Yellow like the sun',
                  'Green like grass'
                ]
              },
              {
                id: 'pattern-recognition-intro',
                title: 'Pattern Recognition',
                content: 'Patterns are everywhere! Look at these shapes - see how they go Big, Small, Big, Small? That\'s a pattern! Patterns help us predict what comes next and understand how things are organized.',
                type: 'interactive',
                interactiveElement: 'pattern-demo',
                visualAid: '/assets/images/infant-toddler/exercises/pattern-sequence.svg',
                examples: [
                  'Big, Small, Big, Small',
                  'Circle, Square, Circle, Square',
                  'Red, Blue, Red, Blue'
                ]
              },
              {
                id: 'movement-tracking-intro',
                title: 'Movement Tracking',
                content: 'Watch the butterfly fly! See how it moves up and down? Following moving objects with our eyes helps us develop important visual skills and focus our attention.',
                type: 'interactive',
                interactiveElement: 'movement-tracking-demo',
                visualAid: '/assets/images/infant-toddler/exercises/butterfly-movement.svg',
                examples: [
                  'Follow the butterfly with your eyes',
                  'Watch how it moves',
                  'Try to predict where it goes next'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'color-matching',
              question: 'Match the color with the correct object. Which object is RED like an apple?',
              options: ['Red square', 'Blue square', 'Yellow square'],
              correctAnswer: 'Red square',
              feedback: {
                correct: 'Excellent! The apple is red, just like the red square!',
                incorrect: ['Look at the apple\'s color and find the matching square.']
              },
              explanation: 'Matching colors helps develop color recognition and association skills.',
              images: ['/assets/images/infant-toddler/exercises/color-matching.svg'],
              imageAlt: 'Color matching exercise with red, blue, and yellow shapes'
            },
            {
              id: 'pattern-recognition',
              question: 'Can you find the pattern that repeats? Tap the pattern that goes: Big, Small, Big, Small',
              options: ['Big-Small pattern', 'All Big pattern', 'Random pattern'],
              correctAnswer: 'Big-Small pattern',
              feedback: {
                correct: 'Great job! You found the pattern that repeats: Big, Small!',
                incorrect: ['Watch how the sizes change: Big, Small, Big, Small...']
              },
              explanation: 'Recognizing patterns helps develop visual processing and prediction skills.',
              images: ['/assets/images/infant-toddler/exercises/pattern-sequence.svg'],
              imageAlt: 'Visual pattern sequence showing alternating big and small shapes'
            },
            {
              id: 'movement-tracking',
              question: 'Follow the butterfly with your eyes. Which way did it fly?',
              options: ['Up and down', 'Side to side', 'In circles'],
              correctAnswer: 'Up and down',
              feedback: {
                correct: 'Perfect! The butterfly flew up and down!',
                incorrect: ['Watch the butterfly\'s path again carefully.']
              },
              explanation: 'Tracking moving objects helps develop eye movement control and visual attention.',
              images: ['/assets/images/infant-toddler/exercises/butterfly-movement.svg'],
              imageAlt: 'Animated butterfly moving in a vertical pattern',
              animations: {
                type: 'path',
                duration: 3000,
                repeat: true
              }
            }
          ]
        }
      },
      {
        id: 'sound-discovery',
        title: 'Sound Discovery',
        type: 'interactive',
        content: {
          theory: 'Different sounds help babies develop auditory processing skills. Through listening to and identifying various sounds, children build crucial auditory discrimination and memory skills.',
          lesson: {
            title: 'Sound Discovery',
            description: 'Explore different sounds and learn to identify them',
            steps: [
              {
                id: 'animal-sounds-intro',
                title: 'Animal Sounds',
                content: 'Animals make wonderful sounds! Look at these friendly animals - a cat, a dog, and a bird. Each animal has its own special sound. Listen carefully and see if you can match the sound to the right animal!',
                type: 'interactive',
                interactiveElement: 'sound-discovery-demo',
                visualAid: '/assets/images/infant-toddler/exercises/animal-choices.svg',
                examples: [
                  'Cats say "Meow"',
                  'Dogs say "Woof"',
                  'Birds say "Tweet"',
                  'Cows say "Moo"'
                ]
              },
              {
                id: 'sound-patterns-intro',
                title: 'Sound Patterns',
                content: 'Sounds can make patterns too! Listen: Beep, Boop, Beep, Boop... Can you hear the pattern? Sound patterns help us learn about rhythm and sequences in music and everyday sounds.',
                type: 'interactive',
                interactiveElement: 'sound-pattern-demo',
                visualAid: '/assets/images/infant-toddler/exercises/sound-pattern.svg',
                examples: [
                  'Beep, Boop, Beep, Boop',
                  'Clap, Snap, Clap, Snap',
                  'Tap, Tap, Tap, Tap'
                ]
              },
              {
                id: 'instrument-sounds',
                title: 'Musical Instruments',
                content: 'Musical instruments make beautiful sounds! Look at all these different instruments. Each one has a unique sound - drums make loud beats, bells make gentle rings. Let\'s explore how each instrument sounds!',
                type: 'interactive',
                interactiveElement: 'instrument-sounds-demo',
                visualAid: '/assets/images/infant-toddler/exercises/instruments.svg',
                examples: [
                  'Drums make loud sounds',
                  'Bells make gentle sounds',
                  'Guitars make strumming sounds',
                  'Each instrument is special'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'animal-sounds',
              question: 'Listen carefully! Which animal makes this sound?',
              options: ['Cat', 'Dog', 'Bird'],
              correctAnswer: 'Cat',
              feedback: {
                correct: 'Yes! That\'s the sound a cat makes - Meow!',
                incorrect: ['Listen to the sound again. Think about which animal says "Meow"!']
              },
              explanation: 'Recognizing animal sounds helps develop auditory memory and language skills.',
              sounds: [
                {
                  url: '/assets/sounds/infant-toddler/exercises/cat-meow.mp3',
                  description: 'Listen to the animal sound'
                }
              ],
              images: ['/assets/images/infant-toddler/exercises/animal-choices.svg'],
              imageAlt: 'Three friendly animals: a cat, a dog, and a bird'
            },
            {
              id: 'volume-comparison',
              question: 'Listen to both sounds. Which one is LOUDER?',
              options: ['Drum', 'Bell'],
              correctAnswer: 'Drum',
              feedback: {
                correct: 'Great job! The drum makes a much louder sound!',
                incorrect: ['Listen again. Which sound would wake up a sleeping baby?']
              },
              explanation: 'Understanding different volumes helps develop auditory discrimination.',
              sounds: [
                {
                  url: '/assets/sounds/infant-toddler/exercises/loud-drum.mp3',
                  description: 'Listen to the drum'
                },
                {
                  url: '/assets/sounds/infant-toddler/exercises/soft-bell.mp3',
                  description: 'Listen to the bell'
                }
              ],
              images: ['/assets/images/infant-toddler/exercises/instruments.svg'],
              imageAlt: 'A drum and a small bell'
            },
            {
              id: 'sound-patterns',
              question: 'Listen to the pattern. What comes next: Beep-Boop-Beep-???',
              options: ['Boop', 'Beep', 'Boing'],
              correctAnswer: 'Boop',
              feedback: {
                correct: 'Perfect! You found the pattern: Beep, Boop, Beep, Boop!',
                incorrect: ['Listen to the pattern again: Beep, Boop, Beep...what comes next?']
              },
              explanation: 'Recognizing sound patterns helps develop sequential memory and prediction skills.',
              sounds: [
                {
                  url: '/assets/sounds/infant-toddler/exercises/beep-boop-pattern.mp3',
                  description: 'Listen to the sound pattern'
                }
              ],
              images: ['/assets/images/infant-toddler/exercises/sound-pattern.svg'],
              imageAlt: 'Visual representation of the sound pattern with colorful shapes'
            }
          ]
        }
      },
      {
        id: 'texture-exploration',
        title: 'Texture Exploration',
        type: 'interactive',
        content: {
          theory: 'Exploring different textures develops fine motor skills and sensory processing. Through touching and comparing various surfaces, children learn to distinguish between different tactile sensations and develop vocabulary to describe their sensory experiences.',
          lesson: {
            title: 'Texture Exploration',
            description: 'Discover different textures through touch and visual exploration',
            steps: [
              {
                id: 'texture-samples-intro',
                title: 'Texture Samples',
                content: 'Textures feel different! Look at these three samples - one is rough like tree bark, one is smooth like glass, and one is soft like cotton. Each texture feels unique when we touch it!',
                type: 'interactive',
                interactiveElement: 'texture-exploration-demo',
                visualAid: '/assets/images/infant-toddler/exercises/texture-samples.svg',
                examples: [
                  'Rough textures like bark or sandpaper',
                  'Smooth textures like glass or silk',
                  'Soft textures like cotton or fur',
                  'Bumpy textures like a lemon peel'
                ]
              },
              {
                id: 'texture-cards',
                title: 'Texture Cards',
                content: 'Texture cards help us learn! Look at these cards showing different textures - smooth and rough. By comparing textures, we learn to describe how things feel.',
                type: 'visual',
                visualAid: '/assets/images/infant-toddler/exercises/texture-cards.svg',
                examples: [
                  'Touch different cards',
                  'Compare how they feel',
                  'Describe the differences',
                  'Match textures to objects'
                ]
              },
              {
                id: 'texture-comparison',
                title: 'Comparing Textures',
                content: 'Let\'s compare textures! Look at these different materials - fabric, plastic, and wood. Each one feels different. Can you tell which one is soft, which is smooth, and which is rough?',
                type: 'visual',
                visualAid: '/assets/images/infant-toddler/exercises/texture-comparison.svg',
                examples: [
                  'Compare soft vs hard',
                  'Compare smooth vs rough',
                  'Compare bumpy vs flat',
                  'Use words to describe each'
                ]
              },
              {
                id: 'temperature-sensing',
                title: 'Temperature Sensations',
                content: 'Different materials feel different temperatures! Look at these two spoons - one is made of metal and one is made of wood. The metal spoon feels cold, while the wood spoon feels warm. This helps us learn about temperature!',
                type: 'visual',
                visualAid: '/assets/images/infant-toddler/exercises/temperature-sensing.svg',
                examples: [
                  'Metal feels cold',
                  'Wood feels warm',
                  'Ice feels very cold',
                  'A blanket feels warm'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'texture-discovery',
              question: 'Touch these different materials. Which one feels bumpy like a tree bark?',
              options: ['Rough bark texture', 'Smooth glass texture', 'Soft cotton texture'],
              correctAnswer: 'Rough bark texture',
              feedback: {
                correct: 'Yes! Tree bark feels rough and bumpy. Can you find other bumpy textures around you?',
                incorrect: ['Feel each texture carefully. Which one has little bumps like tree bark?']
              },
              explanation: 'Different textures help us learn about the world through touch.',
              images: ['/assets/images/infant-toddler/exercises/texture-samples.svg'],
              imageAlt: 'Three texture samples showing rough bark, smooth glass, and soft cotton',
              animations: {
                type: 'zoom',
                duration: 2000,
                repeat: true
              }
            },
            {
              id: 'texture-matching',
              question: 'Look at these surfaces. Which one feels SMOOTH like glass?',
              options: ['Smooth surface', 'Rough surface'],
              correctAnswer: 'Smooth surface',
              feedback: {
                correct: 'Yes! The glass is smooth, just like this surface!',
                incorrect: ['Think about how glass feels. Which surface feels the same?']
              },
              explanation: 'Learning to distinguish textures helps develop tactile sensitivity and vocabulary.',
              images: ['/assets/images/infant-toddler/exercises/texture-cards.svg'],
              imageAlt: 'Two texture cards showing smooth and rough surfaces'
            },
            {
              id: 'texture-comparison',
              question: 'Find the SOFT texture. Which one feels soft like a teddy bear?',
              options: ['Soft fabric', 'Hard plastic', 'Rough wood'],
              correctAnswer: 'Soft fabric',
              feedback: {
                correct: 'Perfect! The fabric is soft and cuddly like a teddy bear!',
                incorrect: ['Feel each texture. Which one is nice to cuddle with?']
              },
              explanation: 'Comparing textures helps develop tactile discrimination and memory.',
              images: ['/assets/images/infant-toddler/exercises/texture-comparison.svg'],
              imageAlt: 'Three different textures: fabric, plastic, and wood'
            },
            {
              id: 'temperature-sensing',
              question: 'Touch both items. Which one feels COLD?',
              options: ['Metal spoon', 'Wooden spoon'],
              correctAnswer: 'Metal spoon',
              feedback: {
                correct: 'Great job! The metal spoon feels cold to touch!',
                incorrect: ['Touch both spoons again. Which one feels cooler?']
              },
              explanation: 'Understanding temperature differences helps develop thermal sensitivity.',
              images: ['/assets/images/infant-toddler/exercises/temperature-sensing.svg'],
              imageAlt: 'A metal spoon and a wooden spoon'
            }
          ]
        }
      },
      {
        id: 'musical-instruments',
        title: 'Musical Instruments',
        type: 'interactive',
        content: {
          theory: 'Musical instruments are magical tools that help us create beautiful sounds! Through exploring different instrument families and learning how to play them, children develop auditory skills, creativity, and musical appreciation.',
          lesson: {
            title: 'Musical Discovery',
            description: 'Explore different musical instruments and learn how to play them',
            steps: [
              {
                id: 'concept-intro',
                title: 'What are Musical Instruments?',
                content: 'Musical instruments are special tools that help us make beautiful sounds! Each instrument has its own unique voice and way of playing. Let\'s discover the amazing world of instruments!',
                type: 'concept',
                examples: [
                  'Great! Instruments help us make music!',
                  'Yes! Each instrument has its own special sound!',
                  'Perfect! Playing instruments is fun and creative!',
                  'Amazing! Instruments help us express our feelings!'
                ]
              },
              {
                id: 'instrument-families',
                title: 'Instrument Families',
                content: 'Instruments are grouped into families based on how they make sound. Let\'s meet the different families!',
                type: 'interactive',
                interactiveElement: 'instrument-families-demo',
                examples: [
                  'String family: Guitar, violin, harp - they have strings!',
                  'Wind family: Flute, trumpet, saxophone - you blow into them!',
                  'Percussion family: Drums, bells, xylophone - you hit or shake them!',
                  'Keyboard family: Piano, organ - you press keys!'
                ]
              },
              {
                id: 'explore-instruments',
                title: 'Explore Instruments',
                content: 'Let\'s learn about different instruments and how to play them!',
                type: 'interactive',
                interactiveElement: 'instrument-exploration-demo',
                examples: [
                  'Drums: Hit with sticks or hands to make rhythm',
                  'Piano: Press keys to make different notes',
                  'Guitar: Strum or pluck strings to make music',
                  'Flute: Blow across the hole to make smooth sounds'
                ]
              },
              {
                id: 'sound-recognition',
                title: 'Sound Recognition',
                content: 'Can you guess which instrument is playing? Let\'s practice recognizing different instrument sounds!',
                type: 'interactive',
                interactiveElement: 'sound-recognition-demo',
                examples: [
                  'Listen carefully to each sound',
                  'Try to match the sound to the instrument',
                  'Practice with different instruments',
                  'Have fun exploring new sounds!'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'instrument-family-matching',
              question: 'Which family does the guitar belong to?',
              options: ['String family', 'Wind family', 'Percussion family'],
              correctAnswer: 'String family',
              feedback: {
                correct: 'Excellent! The guitar has strings, so it belongs to the string family!',
                incorrect: ['Look at the guitar - what do you see that helps it make sound?']
              },
              explanation: 'String instruments make sound by vibrating strings when you pluck, strum, or bow them.',
              images: ['/assets/images/infant-toddler/exercises/guitar.svg'],
              imageAlt: 'Guitar showing strings',
              sounds: [
                {
                  url: '/assets/sounds/infant-toddler/exercises/guitar-strum.mp3',
                  description: 'Guitar strumming sound'
                }
              ]
            },
            {
              id: 'playing-method',
              question: 'How do you play a drum?',
              options: ['Blow into it', 'Hit it with sticks or hands', 'Press keys'],
              correctAnswer: 'Hit it with sticks or hands',
              feedback: {
                correct: 'Perfect! Drums are played by hitting them to make rhythm!',
                incorrect: ['Think about how drums make sound - what do you do with your hands?']
              },
              explanation: 'Percussion instruments like drums are played by striking, hitting, or shaking them.',
              images: ['/assets/images/infant-toddler/exercises/drum-playing.svg'],
              imageAlt: 'Child playing drums with sticks',
              sounds: [
                {
                  url: '/assets/sounds/infant-toddler/exercises/drum-beat.mp3',
                  description: 'Drum beat sound'
                }
              ]
            },
            {
              id: 'sound-identification',
              question: 'Listen to this sound. Which instrument is playing?',
              options: ['Piano', 'Flute', 'Drum'],
              correctAnswer: 'Piano',
              feedback: {
                correct: 'Great! You recognized the piano sound!',
                incorrect: ['Listen again - is it a smooth, flowing sound or a percussive sound?']
              },
              explanation: 'The piano makes smooth, flowing sounds when you press the keys.',
              sounds: [
                {
                  url: '/assets/sounds/infant-toddler/exercises/piano-melody.mp3',
                  description: 'Piano melody'
                }
              ]
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'basic-sensory',
          title: 'Basic Sensory Exploration',
          description: 'Introduction to different sensory experiences.',
          modules: ['visual-exploration', 'sound-discovery', 'musical-instruments'],
          requiredScore: 50
        },
        {
          id: 'advanced-sensory',
          title: 'Advanced Sensory Integration',
          description: 'Complex sensory activities combining multiple senses.',
          modules: ['texture-exploration'],
          requiredScore: 60
        }
      ],
      finalProject: {
        title: 'Sensory Discovery Box',
        description: 'Create a personalized box of sensory items.',
        requirements: [
          'Include items with different textures',
          'Add items that make various sounds',
          'Include items with contrasting colors'
        ]
      }
    }
  },
  {
    id: 'early-childhood-premium-nature',
    title: 'Premium: Nature Discovering',
    description: 'Explore plants, weather, and living things through hands-on observation, simple experiments, and creative activities.',
    ageGroup: 'early-childhood',
    duration: '40 minutes',
    difficulty: 'advanced',
    requiredScore: 65,
    prerequisites: [],
    skills: [
      { id: 'observe', name: 'Observation', description: 'Notice patterns in nature (colors, shapes, changes).', level: 1, category: 'science' },
      { id: 'record', name: 'Record & Explain', description: 'Draw or tell what you see and why it happens.', level: 1, category: 'science' }
    ],
    modules: [
      {
        id: 'nature-shapes',
        title: 'Shapes in Nature',
        type: 'interactive',
        content: {
          theory: 'Nature is full of circles, spirals, stars, and patterns. Finding shapes builds observation skills.',
          lesson: {
            title: 'Find Shapes Outdoors',
            description: 'Spot shapes in leaves, flowers, and the sky.',
            steps: [
              { id: 'look', title: 'Look Closely', content: 'Can you find circles, triangles, or stars?', type: 'interactive', interactiveElement: 'shapes-real-world-demo' }
            ]
          },
          exercises: [
            {
              id: 'nature-shapes-quiz',
              question: 'Which shape do you spot in the tree rings shown here?',
              options: ['Circle', 'Triangle', 'Rectangle', 'Star'],
              correctAnswer: 'Circle',
              feedback: {
                correct: 'Great observation! Tree rings form round circles as the tree grows outward.',
                incorrect: [
                  'Look at how the rings go all the way around without corners—that makes a circle.'
                ]
              },
              explanation: 'Many natural patterns, like tree rings or puddles, create circular shapes.',
              images: ['/assets/images/early-childhood/exercises/shapes-real-world-diagram.svg'],
              imageAlt: 'Tree stump showing circular rings'
            }
          ]
        }
      },
      {
        id: 'mini-experiments',
        title: 'Mini Experiments',
        type: 'interactive',
        content: {
          theory: 'We can ask questions and test ideas safely using simple, guided activities.',
          lesson: {
            title: 'Ask & Test',
            description: 'Make a simple prediction and see what happens.',
            steps: [
              { id: 'hypothesis', title: 'Make a Prediction', content: 'What do you think will happen?', type: 'interactive', interactiveElement: 'hypothesis-demo' }
            ]
          },
          exercises: [
            {
              id: 'mini-experiments-quiz',
              question: 'What should you do before you start your mini experiment?',
              options: [
                'Make a prediction about what will happen',
                'Skip straight to the results',
                'Change many things at once'
              ],
              correctAnswer: 'Make a prediction about what will happen',
              feedback: {
                correct: 'Exactly! A hypothesis helps you know what you are testing.',
                incorrect: [
                  'Try again—good scientists predict what will happen before they begin.'
                ]
              },
              explanation: 'Experiments begin with a simple prediction so you can see if your idea was correct.'
            }
          ]
        }
      },
      {
        id: 'nature-journal',
        title: 'Nature Journal',
        type: 'interactive',
        content: {
          theory: 'Drawing and simple charts help us remember and explain what we see outside.',
          lesson: {
            title: 'Record Your Findings',
            description: 'Draw what you saw and make a tiny chart.',
            steps: [
              { id: 'draw', title: 'Draw It', content: 'Sketch your leaf, cloud, or bug!', type: 'interactive', interactiveElement: 'drawing-demo' },
              { id: 'chart', title: 'Make a Simple Chart', content: 'Show how many you saw with a small bar chart.', type: 'interactive', interactiveElement: 'data-analysis-demo' }
            ]
          },
          exercises: [
            {
              id: 'nature-journal-quiz',
              question: 'You counted 3 butterflies, 2 ladybugs, and 1 snail. Which chart would show that best?',
              options: [
                'A simple bar chart with one bar for each creature',
                'A paragraph of words with no chart',
                'A random picture that is not labeled'
              ],
              correctAnswer: 'A simple bar chart with one bar for each creature',
              feedback: {
                correct: 'Yes! A bar chart helps you compare how many of each creature you saw.',
                incorrect: [
                  'Try the bar chart—it lets others quickly see your counts.'
                ]
              },
              explanation: 'Bar charts are great for comparing how many of each thing you observed.'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        { id: 'stage-n1', title: 'Look for Shapes', description: 'Find patterns outdoors.', modules: ['nature-shapes'], requiredScore: 65 },
        { id: 'stage-n2', title: 'Test a Question', description: 'Try a simple experiment.', modules: ['mini-experiments'], requiredScore: 65 },
        { id: 'stage-n3', title: 'Share What You Saw', description: 'Record with drawings and a tiny chart.', modules: ['nature-journal'], requiredScore: 65 }
      ],
      finalProject: { title: 'Nature Explorer Page', description: 'Create a one-page nature journal entry to present.', requirements: ['One drawing', 'One simple chart', 'One sentence explaining your idea'] }
    }
  },
  {
    id: 'infant-toddler-premium-music',
    title: 'Premium: Music & Movement Plus',
    description: 'Enhanced premium track for infants and toddlers featuring richer rhythm play, guided movement, and instrument exploration.',
    ageGroup: 'infant-toddler',
    duration: '35 minutes',
    difficulty: 'advanced',
    requiredScore: 60,
    prerequisites: [],
    skills: [
      { id: 'steady-beat', name: 'Steady Beat Control', description: 'Maintain a steady beat with body or instrument.', level: 1, category: 'music' },
      { id: 'tempo-matching', name: 'Tempo Matching', description: 'Match movements and claps to different tempos.', level: 1, category: 'music' }
    ],
    modules: [
      {
        id: 'premium-rhythm-lab',
        title: 'Rhythm Lab',
        type: 'interactive',
        content: {
          theory: 'Premium rhythm play with steady beat and simple patterns at multiple tempos.',
          lesson: {
            title: 'Rhythm Lab',
            description: 'Play steady beats and short patterns with guidance.',
            steps: [
              { id: 'beat', title: 'Steady Beat', content: 'Clap or stomp with a steady metronome.', type: 'interactive', interactiveElement: 'rhythm-steady-beat-demo' },
              { id: 'patterns', title: 'Call-and-Response', content: 'Copy short patterns back.', type: 'interactive', interactiveElement: 'rhythm-patterns-demo' },
              { id: 'tempo', title: 'Tempo Switch', content: 'Practice slow to fast changes.', type: 'interactive', interactiveElement: 'rhythm-tempo-demo' }
            ]
          },
          exercises: [
            { id: 'beat-quiz', question: 'What should a steady beat do?', options: ['Change a lot', 'Stay the same'], correctAnswer: 'Stay the same', feedback: { correct: 'Exactly! Keep it steady.', incorrect: ['Try again: steady = same speed.'] }, explanation: 'A steady beat does not speed up or slow down.' }
          ]
        }
      },
      {
        id: 'premium-instrument-play',
        title: 'Instrument Play',
        type: 'interactive',
        content: {
          theory: 'Explore more instruments and the families they belong to.',
          lesson: {
            title: 'Instrument Play',
            description: 'Try different instruments and guess their sounds.',
            steps: [
              { id: 'families', title: 'Instrument Families', content: 'Meet strings, winds, percussion, and keyboards.', type: 'interactive', interactiveElement: 'instrument-families-demo' },
              { id: 'explore', title: 'Hands-On Exploration', content: 'Tap to hear and learn how to play.', type: 'interactive', interactiveElement: 'instrument-exploration-demo' },
              { id: 'guess', title: 'Guess the Sound', content: 'Listen and choose the right instrument.', type: 'interactive', interactiveElement: 'sound-recognition-demo' }
            ]
          },
          exercises: [
            { id: 'family-quiz', question: 'A drum belongs to which family?', options: ['Percussion', 'String'], correctAnswer: 'Percussion', feedback: { correct: 'Yes! Drums are percussion.', incorrect: ['Think about how we play a drum.'] }, explanation: 'Percussion instruments are hit or shaken.' }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        { id: 'stage-1', title: 'Premium Rhythm', description: 'Steady beat and patterns with guidance.', modules: ['premium-rhythm-lab'], requiredScore: 60 },
        { id: 'stage-2', title: 'Premium Instruments', description: 'Explore and identify instruments.', modules: ['premium-instrument-play'], requiredScore: 60 }
      ],
      finalProject: { title: 'Premium Mini Show', description: 'Perform a short rhythm-and-sound routine.', requirements: ['Steady beat segment', 'Two instrument sounds', 'Simple movement pattern'] }
    }
  },
  {
    id: 'early-childhood-premium-creative',
    title: 'Premium: Creative Music & Movement',
    description: 'Premium creative movement and music pack for early childhood with choreography building and ensemble play.',
    ageGroup: 'early-childhood',
    duration: '40 minutes',
    difficulty: 'advanced',
    requiredScore: 65,
    prerequisites: [],
    skills: [
      { id: 'ensemble', name: 'Ensemble Skills', description: 'Start-and-stop with cues; take turns.', level: 1, category: 'music' },
      { id: 'choreo', name: 'Choreography', description: 'Build a short sequence of moves.', level: 1, category: 'movement' }
    ],
    modules: [
      { id: 'premium-choreo', title: 'Build a Dance', type: 'interactive', content: { theory: 'Combine three simple moves to make a routine.', lesson: { title: 'Build a Dance', description: 'Select moves and practice the order.', steps: [ { id: 'choose', title: 'Choose Moves', content: 'Pick three moves to include.', type: 'interactive', interactiveElement: 'creative-dance-demo' }, { id: 'order', title: 'Arrange Moves', content: 'Decide the order and repeat counts.', type: 'interactive', interactiveElement: 'movement-demo' } ] }, exercises: [ { id: 'order-quiz', question: 'What helps remember a routine?', options: ['Random order', 'A simple repeated order'], correctAnswer: 'A simple repeated order', feedback: { correct: 'Correct—repeat helps!', incorrect: ['Try the repeated order.'] }, explanation: 'Repetition supports memory and timing.' } ] } },
      { id: 'premium-ensemble', title: 'Play Together', type: 'interactive', content: { theory: 'Learn to start/stop on a cue and take turns.', lesson: { title: 'Play Together', description: 'Practice cues with sound and movement.', steps: [ { id: 'cue', title: 'Start/Stop Cues', content: 'Move on start, freeze on stop.', type: 'interactive', interactiveElement: 'rhythm-steady-beat-demo' }, { id: 'turns', title: 'Taking Turns', content: 'One leads, others follow.', type: 'interactive', interactiveElement: 'rhythm-patterns-demo' } ] }, exercises: [ { id: 'ensemble-cue-quiz', question: 'When the leader gives the stop cue, what should you do?', options: ['Keep playing loudly', 'Freeze and wait for the next cue', 'Run around the room'], correctAnswer: 'Freeze and wait for the next cue', feedback: { correct: 'Yes! Freezing shows you are listening to the leader.', incorrect: ['Try again—ensembles listen and freeze on the stop signal.'] }, explanation: 'Performers follow cues together so the group starts and stops at the same time.' } ] } }
    ],
    learningPath: { stages: [ { id: 'stage-a', title: 'Choreo', description: 'Create a short routine.', modules: ['premium-choreo'], requiredScore: 65 }, { id: 'stage-b', title: 'Ensemble', description: 'Practice cues and turns.', modules: ['premium-ensemble'], requiredScore: 65 } ], finalProject: { title: 'Class Showcase', description: 'Perform your routine with cues.', requirements: ['3 moves', 'Freeze on cue', 'Ending pose'] } }
  },
  {
    id: 'pre-teen-premium-music-tech',
    title: 'Premium: Music & Sound Tech',
    description: 'Premium pathway for pre-teens: rhythm precision, layered patterns, and basic sound design concepts.',
    ageGroup: 'pre-teen',
    duration: '45 minutes',
    difficulty: 'advanced',
    requiredScore: 70,
    prerequisites: [],
    skills: [ { id: 'precision', name: 'Rhythm Precision', description: 'Keep time across tempo changes.', level: 2, category: 'music' } ],
    modules: [
      { id: 'layered-patterns', title: 'Layered Patterns', type: 'interactive', content: { theory: 'Build two-part rhythms for hand and foot.', lesson: { title: 'Layered Patterns', description: 'Practice hand/foot independence.', steps: [ { id: 'hands', title: 'Hands Pattern', content: 'Practice a hand pattern first.', type: 'interactive', interactiveElement: 'rhythm-patterns-demo' }, { id: 'feet', title: 'Feet Pattern', content: 'Add a steady foot beat.', type: 'interactive', interactiveElement: 'rhythm-steady-beat-demo' } ] }, exercises: [ { id: 'layered-patterns-quiz', question: 'Why do we keep a steady foot beat while our hands play a syncopated rhythm?', options: ['It keeps the groove anchored while the hands can explore patterns', 'It makes the rhythm randomly change', 'It is just for decoration'], correctAnswer: 'It keeps the groove anchored while the hands can explore patterns', feedback: { correct: 'Exactly—your foot beat is the anchor that keeps the timing solid.', incorrect: ['Try again—think about how the foot keeps everyone locked in.'] }, explanation: 'A steady beat in one limb helps you stay in time while the other performs more complex rhythms.' } ] } },
      { id: 'sound-lab', title: 'Sound Lab', type: 'interactive', content: { theory: 'Explore timbre and simple filtering ideas.', lesson: { title: 'Sound Lab', description: 'Experiment with instrument sounds.', steps: [ { id: 'explore', title: 'Explore Timbres', content: 'Try bright vs mellow sounds.', type: 'interactive', interactiveElement: 'instrument-exploration-demo' }, { id: 'identify', title: 'Identify Sounds', content: 'Guess instruments by sound.', type: 'interactive', interactiveElement: 'sound-recognition-demo' } ] }, exercises: [ { id: 'sound-lab-quiz', question: 'If a sound is described as “bright,” what does that usually mean?', options: ['It has more high frequencies and sparkly overtones', 'It is completely silent', 'It only uses low boomy tones'], correctAnswer: 'It has more high frequencies and sparkly overtones', feedback: { correct: 'Right! Bright sounds shimmer with higher frequencies.', incorrect: ['Listen again—bright sounds sparkle with higher tones.'] }, explanation: 'A bright timbre is created by stronger high-frequency content, while mellow sounds emphasize lower frequencies.' } ] } }
    ],
    learningPath: { stages: [ { id: 'stage-1', title: 'Layered Rhythm', description: 'Independence and precision.', modules: ['layered-patterns'], requiredScore: 70 }, { id: 'stage-2', title: 'Sound Lab', description: 'Explore timbre and identification.', modules: ['sound-lab'], requiredScore: 70 } ], finalProject: { title: 'Rhythm & Sound Demo', description: 'Perform a two-part rhythm with sound choices.', requirements: ['Two-part rhythm', 'Two instrument timbres'] } }
  },
  {
    id: 'pre-teen-premium-coding-fundamentals',
    title: 'Premium: Coding Foundamentals',
    description: 'Hands-on introduction to core programming ideas: sequencing, loops, conditions, and decomposition with interactive visual coding.',
    ageGroup: 'pre-teen',
    duration: '45 minutes',
    difficulty: 'advanced',
    requiredScore: 70,
    prerequisites: [],
    skills: [
      { id: 'sequence', name: 'Sequencing', description: 'Order instructions to achieve a goal.', level: 2, category: 'coding' },
      { id: 'loops', name: 'Loops', description: 'Repeat actions efficiently.', level: 2, category: 'coding' },
      { id: 'conditions', name: 'Conditions', description: 'Make decisions with if/else.', level: 2, category: 'coding' }
    ],
    modules: [
      {
        id: 'visual-programming',
        title: 'Visual Programming Basics',
        type: 'interactive',
        content: {
          theory: 'Programs are step-by-step instructions. Sequencing is placing steps in the right order.',
          lesson: {
            title: 'Sequencing & Commands',
            description: 'Arrange commands to move a character to the goal.',
            steps: [
              { id: 'concept', title: 'What is a Program?', content: 'A set of steps a computer follows.', type: 'concept' },
              { id: 'demo', title: 'Try Sequencing', content: 'Order blocks correctly to reach the star.', type: 'interactive', interactiveElement: 'visual-programming-demo' }
            ]
          },
          exercises: [
            { id: 'seq-quiz', question: 'Which comes first to move forward 3 steps?', options: ['Turn Left', 'Move Forward'], correctAnswer: 'Move Forward', feedback: { correct: 'Right—move before turn here.', incorrect: ['Check the target path first.'] }, explanation: 'Order matters in sequencing.' }
          ]
        }
      },
      {
        id: 'loops-conditions',
        title: 'Loops and Conditions',
        type: 'interactive',
        content: {
          theory: 'Loops repeat actions. Conditions choose between actions.',
          lesson: {
            title: 'Repeat and Decide',
            description: 'Use loops to repeat and if/else to react.',
            steps: [
              { 
                id: 'loop-demo', 
                title: 'Make a Loop', 
                content: 'Look at this robot - see how it follows a pattern and repeats the same actions? That\'s called a loop! Loops help us repeat steps efficiently. Instead of writing "move forward" 10 times, we can use a loop to repeat it automatically!',
                type: 'interactive', 
                interactiveElement: 'basic-game-loop-demo',
                visualAid: '/assets/images/pre-teen/exercises/robot-loop.svg'
              },
              { 
                id: 'cond-demo', 
                title: 'If/Else Decisions', 
                content: 'Programs can make decisions too! Look at this robot navigating a maze - it checks conditions like "if there\'s a wall, turn right, else keep going forward." Conditions help programs react to different situations!',
                type: 'interactive', 
                interactiveElement: 'programming-demo',
                visualAid: '/assets/images/pre-teen/exercises/robot-maze.svg'
              },
              {
                id: 'while-loop',
                title: 'While Loops',
                content: 'While loops repeat as long as a condition is true! Look at this robot - it keeps moving while there\'s a clear path ahead. When it hits a wall, the loop stops. While loops are perfect for keeping going until something changes!',
                type: 'interactive',
                interactiveElement: 'programming-demo',
                visualAid: '/assets/images/pre-teen/exercises/robot-while-loop.svg'
              }
            ]
          },
          exercises: [
            { id: 'loop-quiz', question: 'What is best to repeat an action 10 times?', options: ['Loop', 'Condition', 'Variable'], correctAnswer: 'Loop', feedback: { correct: 'Exactly—use a loop!', incorrect: ['Conditions are for choices.'] }, explanation: 'Loops are for repetition.' }
          ]
        }
      },
      {
        id: 'decomposition',
        title: 'Decompose the Problem',
        type: 'interactive',
        content: {
          theory: 'Break big problems into smaller parts to solve them step by step.',
          lesson: {
            title: 'Plan First',
            description: 'Split a mini-game into input, update, and render tasks.',
            steps: [
              { 
                id: 'plan', 
                title: 'Create a Plan', 
                content: 'Programming is like solving a puzzle! Look at this robot making decisions - it has to think about what to do in different situations. When we break a big problem into smaller steps, it becomes much easier to solve! List subproblems, then solve them one by one.',
                type: 'interactive', 
                interactiveElement: 'problem-decomposition-demo',
                visualAid: '/assets/images/pre-teen/exercises/robot-decision.svg'
              }
            ]
          },
          exercises: [
            {
              id: 'decomposition-quiz',
              question: 'Why do programmers break a big project into smaller parts?',
              options: [
                'Smaller parts are easier to solve and test',
                'It makes the code random',
                'So they can ignore the goal'
              ],
              correctAnswer: 'Smaller parts are easier to solve and test',
              feedback: {
                correct: 'Exactly—solving bite-sized problems keeps the plan organized.',
                incorrect: [
                  'Try again—think about how smaller steps make complex tasks manageable.'
                ]
              },
              explanation: 'Decomposition helps you focus on one task at a time and combine the solutions.'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        { id: 'stage-1', title: 'Sequencing', description: 'Order commands correctly.', modules: ['visual-programming'], requiredScore: 70 },
        { id: 'stage-2', title: 'Loops & Conditions', description: 'Repeat and decide.', modules: ['loops-conditions'], requiredScore: 70 },
        { id: 'stage-3', title: 'Decomposition', description: 'Break problems into parts.', modules: ['decomposition'], requiredScore: 70 }
      ],
      finalProject: { title: 'Mini Coding Challenge', description: 'Build a simple character routine with loops and conditions.', requirements: ['Use a loop', 'Include an if/else', 'Follow a written plan'] }
    }
  },
  {
    id: 'pre-teen-premium-science-explorer',
    title: 'Premium: Science Explorer',
    description: 'Discover scientific thinking with hands-on experiments: hypotheses, data collection, and visualization.',
    ageGroup: 'pre-teen',
    duration: '45 minutes',
    difficulty: 'advanced',
    requiredScore: 70,
    prerequisites: [],
    skills: [ { id: 'hypothesis', name: 'Hypothesis Skills', description: 'Form testable predictions.', level: 2, category: 'science' }, { id: 'data-visualization', name: 'Data Visualization', description: 'Read and create simple charts.', level: 2, category: 'science' } ],
    modules: [
      { id: 'hypothesis-lab', title: 'Hypothesis Lab', type: 'interactive', content: { theory: 'A hypothesis is a testable prediction you can verify.', lesson: { title: 'Make a Prediction', description: 'Practice cause/effect predictions.', steps: [ { id: 'predict', title: 'Predict & Test', content: 'Change one variable at a time.', type: 'interactive', interactiveElement: 'hypothesis-demo' } ] }, exercises: [ { id: 'hypothesis-quiz', question: 'Which statement is a good hypothesis to test?', options: ['If I water the plant daily, it will grow taller', 'Plants are interesting', 'Flowers smell nice'], correctAnswer: 'If I water the plant daily, it will grow taller', feedback: { correct: 'Yes! It makes a clear prediction you can measure.', incorrect: ['Try again—pick the prediction you can measure.'] }, explanation: 'A hypothesis predicts what will happen when you change one thing.' } ] } },
      { id: 'data-lab', title: 'Data Lab', type: 'interactive', content: { theory: 'Collect data and visualize to find patterns.', lesson: { title: 'Collect and Chart', description: 'Create a small dataset and chart it.', steps: [ { id: 'collect', title: 'Collect Data', content: 'Record simple measurements.', type: 'interactive', interactiveElement: 'data-analysis-demo' } ] }, exercises: [ { id: 'data-collection-quiz', question: 'When collecting data, what should you do each time?', options: ['Measure the same way for every trial', 'Change the tool every time', 'Guess the numbers'], correctAnswer: 'Measure the same way for every trial', feedback: { correct: 'Exactly—consistent measuring keeps the data fair.', incorrect: ['Try again—data must be measured the same way each time.'] }, explanation: 'Fair tests use the same tools and method for every measurement.' } ] } },
      { id: 'viz-lab', title: 'Visualization Techniques', type: 'interactive', content: { theory: 'Bar, line, and pie charts communicate different stories.', lesson: { title: 'Choose the Right Chart', description: 'Match chart type to data.', steps: [ { id: 'choose-chart', title: 'Pick a Chart', content: 'Line for trends, bar for comparisons.', type: 'interactive', interactiveElement: 'data-visualization-demo' } ] }, exercises: [ { id: 'viz-quiz', question: 'You want to show how a plant grew taller each week. Which chart is best?', options: ['Line chart', 'Pie chart', 'Scatter chart with no labels'], correctAnswer: 'Line chart', feedback: { correct: 'Right! A line chart shows change over time clearly.', incorrect: ['Think about which chart best shows change week by week.'] }, explanation: 'Line charts display trends across time points.' } ] } }
    ],
    learningPath: { stages: [ { id: 'stage-a', title: 'Hypothesize', description: 'Form and test predictions.', modules: ['hypothesis-lab'], requiredScore: 70 }, { id: 'stage-b', title: 'Collect Data', description: 'Record and analyze.', modules: ['data-lab'], requiredScore: 70 }, { id: 'stage-c', title: 'Visualize', description: 'Communicate results.', modules: ['viz-lab'], requiredScore: 70 } ], finalProject: { title: 'Mini Investigation', description: 'Run a small experiment and present your findings.', requirements: ['State a hypothesis', 'Collect data', 'Show a chart'] } }
  },
  {
    id: 'music-and-movement',
    title: 'Music & Movement',
    description: 'A joyful journey through rhythm, melody, and creative movement designed specifically for little ones. Children learn to recognize musical patterns, develop motor skills, and express themselves through music and dance.',
    ageGroup: 'infant-toddler',
    duration: '30 minutes',
    difficulty: 'beginner',
    requiredScore: 50,
    prerequisites: [],
    skills: [
      {
        id: 'rhythm-recognition',
        name: 'Rhythm Recognition',
        description: 'Identify and follow basic musical rhythms and patterns.',
        level: 1,
        category: 'music'
      },
      {
        id: 'gross-motor',
        name: 'Gross Motor Skills',
        description: 'Develop coordination and body awareness through movement.',
        level: 1,
        category: 'physical'
      },
      {
        id: 'musical-expression',
        name: 'Musical Expression',
        description: 'Express emotions and ideas through music and movement.',
        level: 1,
        category: 'creative'
      }
    ],
    modules: [
      {
        id: 'rhythm-foundations',
        title: 'Rhythm Foundations',
        type: 'interactive',
        content: {
          theory: 'Rhythm is the heartbeat of music! Learning basic rhythm patterns helps children develop timing, coordination, and musical awareness. Through clapping, stomping, and simple movements, children learn to feel and create steady beats.',
          lesson: {
            title: 'Rhythm Foundations',
            description: 'Learn the basics of rhythm through fun, interactive activities',
            steps: [
              {
                id: 'concept-intro',
                title: 'What is Rhythm?',
                content: 'Rhythm is like the heartbeat of music! It\'s the steady beat that makes us want to clap, dance, and move. Every song has rhythm, and we can feel it in our bodies!',
                type: 'concept',
                examples: [
                  'Great! Rhythm is like a musical heartbeat!',
                  'Yes! We can feel rhythm in our bodies!',
                  'Perfect! Rhythm makes music fun and exciting!',
                  'Amazing! We can create rhythm with our hands and feet!',
                  'Wonderful! Rhythm helps us dance and move together!'
                ]
              },
              {
                id: 'steady-beat',
                title: 'Steady Beat - The Foundation',
                content: 'A steady beat is like your heartbeat - it stays the same speed. Let\'s practice keeping a steady beat!',
                type: 'interactive',
                interactiveElement: 'rhythm-steady-beat-demo',
                examples: [
                  'Clap your hands: Keep the same speed',
                  'Stomp your feet: Make steady sounds',
                  'Pat your legs: Feel the rhythm',
                  'Nod your head: Move with the beat'
                ]
              },
              {
                id: 'rhythm-patterns',
                title: 'Simple Rhythm Patterns',
                content: 'Now let\'s create simple patterns! We can make different sounds in a special order.',
                type: 'interactive',
                interactiveElement: 'rhythm-patterns-demo',
                examples: [
                  'Clap, clap, rest: Two claps, then pause',
                  'Stomp, clap, stomp: Mix different sounds',
                  'Pat, pat, clap, clap: Repeat patterns',
                  'Slow, slow, fast, fast: Change the speed'
                ]
              },
              {
                id: 'tempo-fun',
                title: 'Tempo - Fast and Slow',
                content: 'Tempo means how fast or slow the music is. Let\'s practice moving to different tempos!',
                type: 'interactive',
                interactiveElement: 'rhythm-tempo-demo',
                examples: [
                  'Slow tempo: Move like a turtle',
                  'Medium tempo: Walk normally',
                  'Fast tempo: Move like a bunny',
                  'Very fast: Move like a hummingbird!'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'steady-beat-quiz',
              question: 'What is a steady beat?',
              options: ['A beat that changes speed', 'A beat that stays the same', 'A beat that stops'],
              correctAnswer: 'A beat that stays the same',
              feedback: {
                correct: 'Yes! A steady beat stays the same speed, just like your heartbeat!',
                incorrect: ['Think about your heartbeat - it stays steady!']
              },
              explanation: 'A steady beat helps us keep time and makes music feel organized.'
            },
            {
              id: 'tempo-matching',
              question: 'When music is slow, how should you move?',
              options: ['Very quickly', 'Slowly and gently', 'Stop moving'],
              correctAnswer: 'Slowly and gently',
              feedback: {
                correct: 'Perfect! Slow music means slow, gentle movements!',
                incorrect: ['Match your movement speed to the music tempo.']
              },
              explanation: 'Matching your movement to the music tempo helps develop rhythm awareness.'
            }
          ]
        }
      },
      {
        id: 'movement-exploration',
        title: 'Movement Exploration',
        type: 'interactive',
        content: {
          theory: 'Creative movement helps develop body awareness, spatial understanding, and motor coordination. Through playful movement activities, children learn to control their bodies and express themselves physically.',
          lesson: {
            title: 'Movement Exploration',
            description: 'Learn to move your body in creative ways through animal movements and dance',
            steps: [
              {
                id: 'concept-intro',
                title: 'What is Movement?',
                content: 'Movement is how we use our bodies to get around and express ourselves. It helps us learn about space and coordination.',
                type: 'concept',
                examples: [
                  'Great moving! Your body can do so many things!',
                  'Yes! Movement helps us learn about space and balance!',
                  'Perfect! Dancing and moving is fun and healthy!'
                ]
              },
              {
                id: 'bunny-hop',
                title: 'Bunny Hop Movement',
                content: 'Animals move in special ways! Look at this bunny - see how it jumps with both feet together? We can copy this movement! Bunnies are great at hopping, and we can learn to hop like them by jumping with both feet at the same time.',
                type: 'example',
                visualAid: '/assets/images/infant-toddler/exercises/bunny-hop.svg',
                examples: [
                  'Bunny hop: Jump with both feet together',
                  'Bird fly: Flap your arms like wings',
                  'Elephant walk: Take big, slow steps',
                  'Frog jump: Squat down and jump forward',
                  'Snake slither: Wiggle your whole body'
                ]
              },
              {
                id: 'butterfly-movement',
                title: 'Butterfly Wing Movement',
                content: 'Look at the butterfly! See how gently it moves its wings up and down? We can move our arms just like butterfly wings. Butterfly movements are soft and graceful, helping us learn gentle, controlled movements.',
                type: 'example',
                visualAid: '/assets/images/infant-toddler/exercises/butterfly-wings.svg',
                examples: [
                  'Move arms like butterfly wings',
                  'Gentle up and down movements',
                  'Feel the grace and control',
                  'Create beautiful flying patterns'
                ]
              },
              {
                id: 'interactive-demo',
                title: 'Try It Out',
                content: 'Let\'s practice moving like different animals!',
                type: 'interactive',
                interactiveElement: 'music-demo'
              },
              {
                id: 'dance-moves',
                title: 'Dance Moves',
                content: 'Dancing is a fun way to move your body to music. You can create your own dance moves!',
                type: 'visual',
                examples: [
                  'Spin around: Turn in a circle',
                  'Jump up and down: Bounce to the beat',
                  'Wave your arms: Move them in big circles',
                  'Stomp your feet: Make loud sounds with your feet',
                  'Wiggle and shake: Move your whole body'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'animal-movements',
              question: 'Watch how the bunny moves. How should you hop like a bunny?',
              options: ['Jump with both feet', 'Walk slowly', 'Run fast'],
              correctAnswer: 'Jump with both feet',
              feedback: {
                correct: 'That\'s right! Bunnies hop with both feet! Can you feel how your legs work together?',
                incorrect: ['Watch the bunny again. Notice how it uses both feet at the same time.']
              },
              explanation: 'Imitating animal movements helps develop gross motor skills and coordination.',
              images: ['/assets/images/infant-toddler/exercises/bunny-hop.svg'],
              imageAlt: 'Animated bunny demonstrating hopping movement',
              animations: {
                type: 'bounce',
                duration: 2000,
                repeat: true
              }
            },
            {
              id: 'butterfly-dance',
              question: 'How do butterflies fly? Move your arms like butterfly wings!',
              options: ['Gentle up and down', 'Fast circles', 'Straight out'],
              correctAnswer: 'Gentle up and down',
              feedback: {
                correct: 'Beautiful butterfly wings! Your gentle movements are just like a real butterfly!',
                incorrect: ['Watch the butterfly again. Notice how softly it moves its wings.']
              },
              explanation: 'Gentle movements help develop control and grace.',
              images: ['/assets/images/infant-toddler/exercises/butterfly-wings.svg'],
              imageAlt: 'Animated butterfly with gently moving wings',
              animations: {
                type: 'wave',
                duration: 3000,
                repeat: true
              }
            },
            {
              id: 'dance-moves',
              question: 'When the music is fast, we should...',
              options: ['Move quickly', 'Move slowly', 'Stand still'],
              correctAnswer: 'Move quickly',
              feedback: {
                correct: 'Yes! Fast music means quick movements!',
                incorrect: ['Match your movement speed to the music.']
              },
              explanation: 'Matching movement to music helps develop rhythm and coordination.'
            }
          ]
        }
      },
      {
        id: 'musical-instruments',
        title: 'Musical Instruments',
        type: 'interactive',
        content: {
          theory: 'Exploring different instruments helps develop auditory discrimination, fine motor skills, and musical creativity. Through hands-on exploration and guided activities, children learn to recognize, create, and appreciate various musical sounds. Musical instruments are categorized by how they produce sound, teaching children about cause and effect, physics, and cultural diversity.',
          lesson: {
            title: 'Musical Instruments',
            description: 'Learn about different musical instruments and the sounds they make',
            steps: [
              {
                id: 'concept-intro',
                title: 'What are Musical Instruments?',
                content: 'Musical instruments are special tools that help us create beautiful sounds and music! Each instrument has its own unique voice and personality. They can be made from wood, metal, strings, or even our own bodies. Instruments help us express feelings, tell stories, and make people happy!',
                type: 'concept',
                examples: [
                  'Great! Instruments help us make music!',
                  'Yes! Each instrument sounds different!',
                  'Perfect! We can make music with instruments!',
                  'Amazing! Instruments can be big or small, loud or soft!',
                  'Wonderful! Some instruments are very old and special!',
                  'Fantastic! Instruments help us share our feelings!'
                ]
              },
              {
                id: 'instrument-families',
                title: 'Instrument Families - How They Work',
                content: 'Instruments are grouped into families based on how they make sound. Understanding these families helps us learn how music works!',
                type: 'interactive',
                interactiveElement: 'instrument-families-demo',
                examples: [
                  'String Family: Instruments with strings you pluck or bow',
                  'Wind Family: Instruments you blow into to make sound',
                  'Percussion Family: Instruments you hit, shake, or strike',
                  'Keyboard Family: Instruments with keys you press',
                  'Electronic Family: Modern instruments that use electricity'
                ]
              },
              {
                id: 'drum-types',
                title: 'Drums - The Rhythm Makers',
                content: 'Drums are amazing rhythm instruments! Look at these different drums - there are so many types! You can hit drums with sticks or your hands, and they make exciting sounds. Drums help us feel the beat and keep rhythm in music. Each drum has its own special sound!',
                type: 'interactive',
                interactiveElement: 'instrument-exploration-demo',
                visualAid: '/assets/images/infant-toddler/exercises/drum-types.svg',
                examples: [
                  'Big drums make deep sounds',
                  'Small drums make high sounds',
                  'You can hit with sticks or hands',
                  'Drums help us feel the rhythm'
                ]
              },
              {
                id: 'bell-types',
                title: 'Bells - Gentle Ringing Sounds',
                content: 'Bells are beautiful instruments! Look at these different bells - big bells make deep sounds, and small bells make gentle tinkling sounds. You can shake or hit bells to make them ring. Bells add sparkle and magic to music!',
                type: 'example',
                visualAid: '/assets/images/infant-toddler/exercises/bell-types.svg',
                examples: [
                  'Small bells make gentle sounds',
                  'Big bells make deep sounds',
                  'You can shake or hit them',
                  'Bells add sparkle to music'
                ]
              },
              {
                id: 'instrument-types',
                title: 'Types of Instruments - Hands-On Learning',
                content: 'Let\'s explore different types of instruments and learn how to play them! Each type teaches us something special about music.',
                type: 'interactive',
                interactiveElement: 'instrument-exploration-demo',
                examples: [
                  'Shakers: You shake them to make rhythm - fun and easy!',
                  'Whistles: You blow into them - make high sounds!',
                  'Guitars: You pluck the strings - create melodies!',
                  'Piano: You press keys - play many notes at once!',
                  'Flute: You blow across the hole - make smooth sounds!',
                  'Xylophone: You hit bars with mallets - make different pitches!'
                ]
              },
              {
                id: 'sound-recognition',
                title: 'Sound Recognition - Train Your Ears',
                content: 'Learn to recognize different instruments by their unique sounds! This helps develop listening skills and musical memory.',
                type: 'interactive',
                interactiveElement: 'sound-recognition-demo',
                examples: [
                  'Listen carefully to each instrument',
                  'Try to guess which instrument is playing',
                  'Notice the differences in sound',
                  'Practice identifying instruments in songs'
                ]
              },
              {
                id: 'making-music',
                title: 'Making Music - Your Body as an Instrument',
                content: 'You can make music with your body too! Body percussion is a fun way to create rhythm and learn about music without any instruments.',
                type: 'interactive',
                interactiveElement: 'body-percussion-demo',
                examples: [
                  'Clap your hands: Make rhythm sounds with your palms',
                  'Stomp your feet: Make beat sounds with your feet',
                  'Sing: Use your voice as the most natural instrument',
                  'Snap your fingers: Make quick, sharp sounds',
                  'Hum: Make gentle, smooth sounds',
                  'Pat your chest: Make deep, drum-like sounds',
                  'Click your tongue: Make quick, percussive sounds',
                  'Whistle: Make high, clear sounds'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'instrument-sounds',
              question: 'Listen carefully! Which instrument makes this sound?',
              options: ['Drum', 'Bell', 'Shaker'],
              correctAnswer: 'Drum',
              feedback: {
                correct: 'Yes! That\'s the sound of a drum! Can you pat your legs to make a drum sound?',
                incorrect: ['Listen to the type of sound it makes.']
              },
              explanation: 'Learning to identify instrument sounds develops auditory discrimination.',
              images: ['/assets/images/infant-toddler/exercises/drum-types.svg'],
              imageAlt: 'Different types of drums showing how they make sound',
              sounds: [
                {
                  url: '/assets/sounds/infant-toddler/exercises/drum-beat.mp3',
                  description: 'Sound of a drum being played'
                }
              ],
              animations: {
                type: 'bounce',
                duration: 1000,
                repeat: true
              }
            },
            {
              id: 'sound-matching',
              question: 'Match the sound with the correct instrument! What makes this gentle tinkling sound?',
              options: ['Small Bell', 'Big Drum', 'Loud Horn'],
              correctAnswer: 'Small Bell',
              feedback: {
                correct: 'Wonderful! The small bell makes a sweet, tinkling sound. Can you make your voice sound like a bell?',
                incorrect: ['Think about what a bell sounds like. Is it loud and deep, or light and tinkly?']
              },
              explanation: 'Bells make high, tinkling sounds that can be soft or loud depending on their size.',
              images: ['/assets/images/infant-toddler/exercises/bell-types.svg'],
              imageAlt: 'Different types of bells showing their sizes',
              sounds: [
                {
                  url: '/assets/sounds/infant-toddler/exercises/bell-ring.mp3',
                  description: 'Sound of a small bell ringing'
                }
              ],
              animations: {
                type: 'shake',
                duration: 800,
                repeat: true
              }
            },
            {
              id: 'make-music',
              question: 'Let\'s make music! What should we use to make a soft, gentle sound?',
              options: ['Soft Bell', 'Loud Drum', 'Big Horn'],
              correctAnswer: 'Soft Bell',
              feedback: {
                correct: 'Perfect choice! The soft bell makes gentle music. Try moving your hands like you\'re playing a bell!',
                incorrect: ['Think about which instrument would make the quietest, gentlest sound.']
              },
              explanation: 'Different instruments can make loud or soft sounds, helping us create different types of music.',
              images: ['/assets/images/infant-toddler/exercises/instrument-volume.svg'],
              imageAlt: 'Comparison of loud and soft instruments',
              sounds: [
                {
                  url: '/assets/sounds/infant-toddler/exercises/soft-bell.mp3',
                  description: 'Sound of a soft bell being played gently'
                },
                {
                  url: '/assets/sounds/infant-toddler/exercises/loud-drum.mp3',
                  description: 'Sound of a loud drum being played'
                }
              ],
              animations: {
                type: 'fade',
                duration: 1500,
                repeat: true
              }
            }
          ]
        }
      },
        {
        id: 'rhythm-basics',
          title: 'Rhythm Foundations',
        type: 'interactive',
        content: {
          theory: 'Rhythm is the heartbeat of music! Through clapping, tapping, and moving to beats, children develop timing, coordination, and musical awareness. These activities help build the foundation for all musical learning.',
          lesson: {
            title: 'Rhythm Foundations',
            description: 'Learn the basics of rhythm through fun, interactive activities',
            steps: [
              {
                id: 'concept-intro',
                title: 'What is Rhythm?',
                content: 'Rhythm is like the heartbeat of music! It\'s the pattern of sounds and silences that make music feel alive. When we clap, tap, or move to rhythm, we\'re following the beat!',
                type: 'concept',
                examples: [
                  'Great! Rhythm is the pattern of beats in music!',
                  'Yes! Clapping helps us feel the rhythm!',
                  'Perfect! Moving to rhythm makes music more fun!',
                  'Amazing! Rhythm helps us stay together when we play!'
                ]
              },
              {
                id: 'steady-beat',
                title: 'Steady Beat',
                content: 'A steady beat is like a clock ticking - it stays the same speed. Let\'s practice keeping a steady beat!',
                type: 'interactive',
                interactiveElement: 'rhythm-steady-beat-demo',
                examples: [
                  'Clap on every beat: CLAP, CLAP, CLAP, CLAP',
                  'Stomp your feet: STOMP, STOMP, STOMP, STOMP',
                  'Tap your knees: TAP, TAP, TAP, TAP',
                  'Nod your head: NOD, NOD, NOD, NOD'
                ]
              },
              {
                id: 'rhythm-patterns',
                title: 'Rhythm Patterns',
                content: 'Rhythm patterns are like musical sentences! They combine different sounds and silences to create interesting music.',
                type: 'interactive',
                interactiveElement: 'rhythm-patterns-demo',
                examples: [
                  'Long-short pattern: CLAP (long), clap (short)',
                  'Short-long pattern: clap (short), CLAP (long)',
                  'Rest pattern: CLAP, rest, CLAP, rest',
                  'Fast pattern: clap-clap-clap-clap'
                ]
              },
              {
                id: 'tempo-games',
                title: 'Tempo Games',
                content: 'Tempo is how fast or slow the music is. Let\'s play games with different tempos!',
        type: 'interactive',
                interactiveElement: 'rhythm-tempo-demo',
                examples: [
                  'Slow tempo: Move like a turtle',
                  'Medium tempo: Walk normally',
                  'Fast tempo: Run like a cheetah',
                  'Very fast tempo: Move like a hummingbird!'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'steady-beat-clap',
              question: 'Listen to the music and clap along. What helps you keep the steady beat?',
              options: ['Listening carefully', 'Moving your whole body', 'Both listening and moving'],
              correctAnswer: 'Both listening and moving',
              feedback: {
                correct: 'Excellent! Listening and moving together helps you feel the rhythm!',
                incorrect: ['Try listening to the music and moving your body at the same time.']
              },
              explanation: 'Using both your ears and your body helps you feel and follow the rhythm.',
              sounds: [
                {
                  url: '/assets/sounds/infant-toddler/exercises/steady-beat.mp3',
                  description: 'Steady beat pattern for clapping along'
                }
              ]
            },
            {
              id: 'rhythm-pattern-recognition',
              question: 'Which pattern sounds like "ta-ta-ti-ti-ta"?',
              options: ['Long-short-short-short-long', 'Short-short-long-short-short', 'Long-long-short-short-long'],
              correctAnswer: 'Long-short-short-short-long',
              feedback: {
                correct: 'Perfect! You heard the rhythm pattern correctly!',
                incorrect: ['Listen again and try to match the sounds to the pattern.']
              },
              explanation: 'Recognizing rhythm patterns helps develop musical listening skills.',
              sounds: [
                {
                  url: '/assets/sounds/infant-toddler/exercises/rhythm-pattern.mp3',
                  description: 'Rhythm pattern: ta-ta-ti-ti-ta'
                }
              ]
            },
            {
              id: 'tempo-matching',
              question: 'The music is getting faster. How should you move?',
              options: ['Move faster too', 'Move slower', 'Stop moving'],
              correctAnswer: 'Move faster too',
              feedback: {
                correct: 'Great! Matching your movement to the tempo helps you feel the music!',
                incorrect: ['Try to match your movement speed to the music speed.']
              },
              explanation: 'Matching movement to tempo helps develop musical awareness and coordination.'
            }
          ]
        }
      },
      {
        id: 'musical-instruments',
        title: 'Musical Discovery',
        type: 'interactive',
        content: {
          theory: 'Musical instruments are magical tools that help us create beautiful sounds! Through exploring different instrument families and learning how to play them, children develop auditory skills, creativity, and musical appreciation.',
          lesson: {
            title: 'Musical Discovery',
            description: 'Explore different musical instruments and learn how to play them',
            steps: [
              {
                id: 'concept-intro',
                title: 'What are Musical Instruments?',
                content: 'Musical instruments are special tools that help us make beautiful sounds! Each instrument has its own unique voice and way of playing. Let\'s discover the amazing world of instruments!',
                type: 'concept',
                examples: [
                  'Great! Instruments help us make music!',
                  'Yes! Each instrument has its own special sound!',
                  'Perfect! Playing instruments is fun and creative!',
                  'Amazing! Instruments help us express our feelings!'
                ]
              },
              {
                id: 'instrument-families',
                title: 'Instrument Families',
                content: 'Instruments are grouped into families based on how they make sound. Let\'s meet the different families!',
                type: 'interactive',
                interactiveElement: 'instrument-families-demo',
                examples: [
                  'String family: Guitar, violin, harp - they have strings!',
                  'Wind family: Flute, trumpet, saxophone - you blow into them!',
                  'Percussion family: Drums, bells, xylophone - you hit or shake them!',
                  'Keyboard family: Piano, organ - you press keys!'
                ]
              },
              {
                id: 'explore-instruments',
                title: 'Explore Instruments',
                content: 'Let\'s learn about different instruments and how to play them!',
                type: 'interactive',
                interactiveElement: 'instrument-exploration-demo',
                examples: [
                  'Drums: Hit with sticks or hands to make rhythm',
                  'Piano: Press keys to make different notes',
                  'Guitar: Strum or pluck strings to make music',
                  'Flute: Blow across the hole to make smooth sounds'
                ]
              },
              {
                id: 'sound-recognition',
                title: 'Sound Recognition',
                content: 'Can you guess which instrument is playing? Let\'s practice recognizing different instrument sounds!',
                type: 'interactive',
                interactiveElement: 'sound-recognition-demo',
                examples: [
                  'Listen carefully to each sound',
                  'Try to match the sound to the instrument',
                  'Practice with different instruments',
                  'Have fun exploring new sounds!'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'instrument-family-matching',
              question: 'Which family does the guitar belong to?',
              options: ['String family', 'Wind family', 'Percussion family'],
              correctAnswer: 'String family',
              feedback: {
                correct: 'Excellent! The guitar has strings, so it belongs to the string family!',
                incorrect: ['Look at the guitar - what do you see that helps it make sound?']
              },
              explanation: 'String instruments make sound by vibrating strings when you pluck, strum, or bow them.',
              images: ['/assets/images/infant-toddler/exercises/guitar.svg'],
              imageAlt: 'Guitar showing strings',
              sounds: [
                {
                  url: '/assets/sounds/infant-toddler/exercises/guitar-strum.mp3',
                  description: 'Guitar strumming sound'
                }
              ]
            },
            {
              id: 'playing-method',
              question: 'How do you play a drum?',
              options: ['Blow into it', 'Hit it with sticks or hands', 'Press keys'],
              correctAnswer: 'Hit it with sticks or hands',
              feedback: {
                correct: 'Perfect! Drums are played by hitting them to make rhythm!',
                incorrect: ['Think about how drums make sound - what do you do with your hands?']
              },
              explanation: 'Percussion instruments like drums are played by striking, hitting, or shaking them.',
              images: ['/assets/images/infant-toddler/exercises/drum-playing.svg'],
              imageAlt: 'Child playing drums with sticks',
              sounds: [
                {
                  url: '/assets/sounds/infant-toddler/exercises/drum-beat.mp3',
                  description: 'Drum beat sound'
                }
              ]
            },
            {
              id: 'sound-identification',
              question: 'Listen to this sound. Which instrument is playing?',
              options: ['Piano', 'Flute', 'Drum'],
              correctAnswer: 'Piano',
              feedback: {
                correct: 'Great! You recognized the piano sound!',
                incorrect: ['Listen again - is it a smooth, flowing sound or a percussive sound?']
              },
              explanation: 'The piano makes smooth, flowing sounds when you press the keys.',
              sounds: [
                {
                  url: '/assets/sounds/infant-toddler/exercises/piano-melody.mp3',
                  description: 'Piano melody'
                }
              ]
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'rhythm-foundations',
          title: 'Rhythm Foundations',
          description: 'Basic rhythm and movement activities.',
          modules: ['rhythm-basics', 'movement-exploration'],
          requiredScore: 50
        },
        {
          id: 'musical-discovery',
          title: 'Musical Discovery',
          description: 'Exploration of instruments and complex movements.',
          modules: ['musical-instruments'],
          requiredScore: 60
        }
      ],
      finalProject: {
        title: 'Mini Music Show',
        description: 'Create and perform a simple musical routine.',
        requirements: [
          'Choose favorite songs and movements',
          'Practice with different instruments',
          'Perform a short musical sequence'
        ]
      }
    }
  },
  {
    id: 'early-mathematics',
    title: 'Early Mathematics Discovery',
    description: 'An engaging introduction to numbers, counting, shapes, and basic mathematical concepts through interactive games and activities.',
    ageGroup: 'early-childhood',
    duration: '45 minutes',
    difficulty: 'beginner',
    requiredScore: 70,
    prerequisites: [],
    skills: [
      {
        id: 'number-recognition',
        name: 'Number Recognition',
        description: 'Identify and understand numbers 1-20.',
        level: 1,
        category: 'mathematics'
      },
      {
        id: 'counting-skills',
        name: 'Counting Skills',
        description: 'Count objects and understand one-to-one correspondence.',
        level: 1,
        category: 'mathematics'
      },
      {
        id: 'shape-recognition',
        name: 'Shape Recognition',
        description: 'Identify and describe basic geometric shapes.',
        level: 1,
        category: 'mathematics'
      }
    ],
    modules: [
      {
        id: 'number-basics',
        title: 'Number Basics',
        type: 'interactive',
        content: {
          theory: 'Understanding numbers is the foundation of mathematics. Through counting, comparing, and recognizing numbers, children build essential mathematical skills.',
          lesson: {
            title: 'Number Recognition and Counting',
            description: 'Learn to count, recognize numbers, and understand basic math concepts',
            steps: [
              {
                id: 'concept-intro',
                title: 'What are Numbers?',
                content: 'Numbers help us count, compare, and understand quantities. They are the building blocks of mathematics. Look at these beautiful red apples - we can count them to see how many we have!',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/counting-apples.svg',
                examples: [
                  'Great counting! There are 4 apples. You\'re getting good at counting!',
                  'Numbers help us count objects and people',
                  'We use numbers to tell how many things we have',
                  'Counting helps us understand quantities',
                  'Numbers come in order: 1, 2, 3, 4, 5...',
                  'Practice counting with everyday objects'
                ]
              },
              {
                id: 'counting-apples',
                title: 'Counting Apples',
                content: 'Let\'s practice counting with apples! Look at this picture - see the red apples arranged in a row? Each apple is special, and we count them one by one: one apple, two apples, three apples, four apples! Counting helps us know exactly how many we have.',
                type: 'interactive',
                interactiveElement: 'counting-demo',
                visualAid: '/assets/images/early-childhood/counting-apples.svg',
                examples: [
                  'Point to each apple as you count',
                  'Say the number out loud',
                  'Match each apple with a number',
                  'Practice counting slowly and carefully'
                ]
              },
              {
                id: 'star-counting',
                title: 'Counting Stars',
                content: 'Stars are magical! Look at these bright yellow stars shining in the picture. Can you count how many stars you see? Counting stars helps us learn to recognize numbers and understand quantities. Each star is unique and beautiful!',
                type: 'example',
                visualAid: '/assets/images/early-childhood/exercises/star-counting.svg',
                examples: [
                  'Count your fingers: 1, 2, 3, 4, 5',
                  'Count your toes: 1, 2, 3, 4, 5',
                  'Count toys in your room',
                  'Count snacks on your plate',
                  'Count family members at dinner',
                  'Count steps when walking'
                ]
              },
              {
                id: 'real-world-example',
                title: 'Count with Me',
                content: 'Use counting in everyday situations like counting toys, snacks, or family members.',
                type: 'example',
                examples: [
                  'Count your fingers: 1, 2, 3, 4, 5',
                  'Count your toes: 1, 2, 3, 4, 5',
                  'Count toys in your room',
                  'Count snacks on your plate',
                  'Count family members at dinner',
                  'Count steps when walking'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'counting-objects',
              question: 'Count the apples carefully. How many are there?',
              options: ['3 apples', '4 apples', '5 apples'],
              correctAnswer: '4 apples',
              feedback: {
                correct: 'Great counting! There are 4 apples. You\'re getting good at counting!',
                incorrect: ['Let\'s count together: point to each apple and count one at a time.']
              },
              explanation: 'Counting objects helps understand number quantities and develops one-to-one correspondence.',
              images: ['/assets/images/early-childhood/counting-apples.svg'],
              imageAlt: 'Four red apples arranged in a row with numbers underneath',
              sounds: [
                {
                  url: '/assets/sounds/early-childhood/exercises/count-with-me.mp3',
                  description: 'Let\'s count together: one, two, three, four, five!'
                }
              ]
            },
            {
              id: 'number-recognition',
              question: 'Find the number that shows how many stars you see.',
              options: ['3', '5', '4'],
              correctAnswer: '5',
              feedback: {
                correct: 'Perfect! You matched 5 stars with the number 5!',
                incorrect: ['Count the stars again and find that number.']
              },
              explanation: 'Matching quantities with their number symbols helps develop number recognition.',
              images: ['/assets/images/early-childhood/exercises/star-counting.svg'],
              imageAlt: 'Five yellow stars with number options below',
              sounds: [
                {
                  url: '/assets/sounds/early-childhood/exercises/count-stars.mp3',
                  description: 'Count along with the stars lighting up'
                }
              ],
              animations: {
                type: 'sequential-highlight',
                duration: 3000,
                repeat: true
              }
            },
            {
              id: 'number-sequence',
              question: 'What number comes after 5?',
              options: ['6', '7', '4'],
              correctAnswer: '6',
              feedback: {
                correct: 'Yes! 6 comes after 5!',
                incorrect: ['Think about counting up from 5.']
              },
              explanation: 'Understanding number sequence helps with counting.'
            }
          ]
        }
      },
      {
        id: 'shape-exploration',
        title: 'Shape Exploration',
        type: 'interactive',
        content: {
          theory: 'Shapes are all around us and help us understand our world. By exploring different shapes and their properties, we learn to recognize patterns and develop spatial awareness.',
          lesson: {
            title: 'Shape Exploration',
            description: 'Learn to recognize and understand different shapes in the world around us',
            steps: [
              {
                id: 'exercise-1-shape-recognition',
                type: 'interactive',
                title: '🔍 Exercise 1: Shape Recognition',
                content: 'Discover the amazing world of shapes! Learn to identify and recognize different shapes through interactive exploration.',
                interactiveElement: 'shape-recognition-demo',
                visualAid: '/assets/images/early-childhood/exercises/shape-recognition-diagram.svg'
              },
              {
                id: 'exercise-2-basic-shapes',
                type: 'interactive',
                title: '⭐ Exercise 2: Basic Shapes Explorer',
                content: 'Master the fundamental shapes! Look at these three important shapes: a square with 4 equal sides, a rectangle with 4 sides (2 longer and 2 shorter), and a triangle with 3 sides. Each shape is unique and special!',
                interactiveElement: 'basic-shapes-demo',
                visualAid: '/assets/images/early-childhood/exercises/basic-shapes.svg'
              },
              {
                id: 'shapes-in-objects',
                title: 'Shapes in Real Objects',
                content: 'Shapes are everywhere! Look at this picture - can you see how a pizza is a circle, a box is a square, and a sandwich might look like a triangle? Finding shapes in everyday objects helps us understand our world better!',
                type: 'example',
                visualAid: '/assets/images/early-childhood/exercises/shape-objects.svg',
                examples: [
                  'Pizza slices are triangles',
                  'Clocks are circles',
                  'Books are rectangles',
                  'Windows are often squares'
                ]
              },
              {
                id: 'shape-patterns',
                title: 'Shape Patterns',
                content: 'Patterns with shapes are fun! Look at how these shapes repeat in a pattern: Circle, Square, Triangle, then Circle, Square, Triangle again. Patterns help us predict what comes next!',
                type: 'example',
                visualAid: '/assets/images/early-childhood/exercises/shape-pattern.svg',
                examples: [
                  'Look for the repeating pattern',
                  'Count how many shapes are in the pattern',
                  'Predict what comes next',
                  'Create your own shape pattern'
                ]
              },
              {
                id: 'exercise-3-shape-properties',
                type: 'interactive',
                title: '📐 Exercise 3: Shape Properties',
                content: 'Learn what makes each shape unique! Count sides, corners, and discover the special features of each shape.',
                interactiveElement: 'shape-properties-demo',
                visualAid: '/assets/images/early-childhood/exercises/shape-properties-diagram.svg'
              },
              {
                id: 'exercise-4-shapes-in-real-world',
                type: 'interactive',
                title: '🌍 Challenge: Shapes in the Real World',
                content: 'Find shapes everywhere! Connect shapes to real objects and discover how shapes help us understand our world.',
                interactiveElement: 'shapes-real-world-demo',
                visualAid: '/assets/images/early-childhood/exercises/shapes-real-world-diagram.svg'
              },
              {
                id: 'shapes-real-world-diagram',
                title: 'Shapes in Real World Diagram',
                content: 'This detailed diagram shows how shapes appear in the real world! From buildings to nature, shapes are everywhere around us.',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/shapes-real-world-diagram.svg',
                examples: ['Buildings use rectangles and squares', 'Nature has circles and curves', 'Transportation uses many shapes', 'Everyday objects are made of shapes']
              }
            ]
          },
          exercises: [
            {
              id: 'basic-shapes',
              question: 'Look at these shapes. Which one has 4 equal sides?',
              options: ['Square', 'Rectangle', 'Triangle'],
              correctAnswer: 'Square',
              feedback: {
                correct: 'Yes! A square has 4 equal sides! Can you find squares around you?',
                incorrect: ['Look carefully at each shape. Count the sides and check if they\'re the same length.']
              },
              explanation: 'Understanding shape properties helps develop spatial awareness and geometry skills.',
              images: ['/assets/images/early-childhood/exercises/basic-shapes.svg'],
              imageAlt: 'Three shapes: a square, rectangle, and triangle',
              animations: {
                type: 'highlight',
                duration: 1000,
                repeat: true
              }
            },
            {
              id: 'shape-matching',
              question: 'Match the shape to the real object. What shape is a pizza?',
              options: ['Circle', 'Square', 'Triangle'],
              correctAnswer: 'Circle',
              feedback: {
                correct: 'Perfect! A pizza is round like a circle!',
                incorrect: ['Think about the shape of a whole pizza. It\'s round with no corners.']
              },
              explanation: 'Finding shapes in everyday objects helps us understand geometry in the real world.',
              images: ['/assets/images/early-childhood/exercises/shape-objects.svg'],
              imageAlt: 'Common objects with different shapes: pizza (circle), box (square), sandwich (triangle)',
              animations: {
                type: 'rotate',
                duration: 2000,
                repeat: true
              }
            },
            {
              id: 'shape-patterns',
              question: 'What shape comes next in the pattern: Circle, Square, Triangle, Circle, Square, ???',
              options: ['Triangle', 'Circle', 'Square'],
              correctAnswer: 'Triangle',
              feedback: {
                correct: 'Excellent! You found the pattern: Circle, Square, Triangle!',
                incorrect: ['Look at how the shapes repeat: Circle, Square, Triangle, Circle, Square...']
              },
              explanation: 'Shape patterns help develop pattern recognition and prediction skills.',
              images: ['/assets/images/early-childhood/exercises/shape-pattern.svg'],
              imageAlt: 'Pattern of alternating shapes: circle, square, triangle',
              animations: {
                type: 'sequential-highlight',
                duration: 3000,
                repeat: true
              }
            }
          ]
        }
      },
      {
        id: 'simple-patterns',
        title: 'Simple Patterns',
        type: 'interactive',
        content: {
          theory: 'Patterns help us predict what comes next and understand sequences. By recognizing and creating patterns, we develop important mathematical and logical thinking skills.',
          lesson: {
            title: 'Simple Patterns',
            description: 'Learn to recognize and create simple patterns with colors, shapes, and objects',
            steps: [
              {
                id: 'concept-intro',
                title: 'What are Patterns?',
                content: 'Patterns are things that repeat in a predictable way. They help us know what comes next!',
                type: 'concept',
                examples: [
                  'Great! Patterns help us predict what comes next!',
                  'Yes! When we see a pattern, we can guess what comes after!',
                  'Perfect! Patterns are everywhere around us!'
                ]
              },
              {
                id: 'color-patterns',
                title: 'Color Patterns',
                content: 'Color patterns are beautiful! Look at this pattern - see how red and blue circles take turns? Red, Blue, Red, Blue... When we see this pattern, we know what color comes next! Patterns help us make smart guesses.',
                type: 'example',
                visualAid: '/assets/images/early-childhood/exercises/color-sequence.svg',
                examples: [
                  'Color patterns: Red, Blue, Red, Blue...',
                  'Shape patterns: Circle, Square, Circle, Square...',
                  'Size patterns: Big, Small, Big, Small...',
                  'Number patterns: 1, 2, 3, 1, 2, 3...',
                  'Sound patterns: Clap, Snap, Clap, Snap...'
                ]
              },
              {
                id: 'size-patterns',
                title: 'Size Patterns',
                content: 'Size patterns are fun! Look at these stars - see how they alternate between big and small? Big star, Small star, Big star, Small star... Patterns with sizes help us learn about comparisons and sequences!',
                type: 'example',
                visualAid: '/assets/images/early-childhood/exercises/size-pattern.svg',
                examples: [
                  'Big objects, then small objects',
                  'Tall, Short, Tall, Short',
                  'Large, Tiny, Large, Tiny',
                  'Wide, Narrow, Wide, Narrow'
                ]
              },
              {
                id: 'sound-patterns',
                title: 'Sound Patterns',
                content: 'Sounds can make patterns too! Look at this visualization of sound - see how the waves show the pattern? Sound patterns help us recognize rhythms and sequences in music and everyday sounds.',
                type: 'visual',
                visualAid: '/assets/images/early-childhood/exercises/sound-visualization.svg',
                examples: [
                  'Listen to beep-boop patterns',
                  'Clap in patterns',
                  'Sing patterns with notes',
                  'Make patterns with drum beats'
                ]
              },
              {
                id: 'creating-patterns',
                title: 'Creating Patterns',
                content: 'You can create your own patterns! Use colors, shapes, or sounds to make repeating patterns. Patterns are like a special code that repeats over and over!',
                type: 'visual',
                examples: [
                  'Make a color pattern with blocks',
                  'Create a shape pattern with stickers',
                  'Make a sound pattern by clapping',
                  'Draw a pattern with crayons',
                  'Use toys to make a pattern'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'color-pattern',
              question: 'Look at the pattern. What color comes next: Red, Blue, Red, Blue, ___?',
              options: ['Red', 'Blue', 'Green'],
              correctAnswer: 'Red',
              feedback: {
                correct: 'Perfect! You found the pattern! Red and Blue keep taking turns.',
                incorrect: ['Watch how the colors take turns. First Red, then Blue, then Red again...']
              },
              explanation: 'Patterns repeat in a predictable way, helping us make predictions.',
              images: ['/assets/images/early-childhood/exercises/color-sequence.svg'],
              imageAlt: 'Pattern of alternating red and blue circles',
              animations: {
                type: 'pulse',
                duration: 1000,
                repeat: true
              }
            },
            {
              id: 'size-pattern',
              question: 'What comes next: Big star, Small star, Big star, Small star, ___?',
              options: ['Big star', 'Small star', 'Medium star'],
              correctAnswer: 'Big star',
              feedback: {
                correct: 'Great job! The stars alternate between big and small!',
                incorrect: ['Look at how the star sizes change. Big, Small, Big, Small...']
              },
              explanation: 'Patterns can use different sizes to create sequences.',
              images: ['/assets/images/early-childhood/exercises/size-pattern.svg'],
              imageAlt: 'Pattern of alternating big and small stars',
              animations: {
                type: 'scale',
                duration: 2000,
                repeat: true
              }
            },
            {
              id: 'sound-pattern',
              question: 'Listen to the pattern. What comes next: Beep, Boop, Beep, Boop, ___?',
              options: ['Beep', 'Boop', 'Bang'],
              correctAnswer: 'Beep',
              feedback: {
                correct: 'Excellent! You heard the pattern: Beep, Boop, Beep, Boop!',
                incorrect: ['Listen to the sounds again. They take turns: Beep, Boop, Beep, Boop...']
              },
              explanation: 'Patterns can be found in sounds as well as visual elements.',
              sounds: [
                {
                  url: '/assets/sounds/early-childhood/exercises/beep-boop-pattern.mp3',
                  description: 'Pattern of alternating beep and boop sounds'
                }
              ],
              images: ['/assets/images/early-childhood/exercises/sound-visualization.svg'],
              imageAlt: 'Visual representation of sound pattern with waveforms',
              animations: {
                type: 'wave',
                duration: 1500,
                repeat: true
              }
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'number-foundations',
          title: 'Number Foundations',
          description: 'Learn basic number concepts and counting.',
          modules: ['number-basics'],
          requiredScore: 70
        },
        {
          id: 'shapes-patterns',
          title: 'Shapes and Patterns',
          description: 'Explore geometric shapes and simple patterns.',
          modules: ['shape-exploration', 'simple-patterns'],
          requiredScore: 75
        }
      ],
      finalProject: {
        title: 'Number and Shape Book',
        description: 'Create a simple book showing numbers and shapes in everyday life.',
        requirements: [
          'Find and count objects up to 10',
          'Identify shapes in your environment',
          'Create a simple pattern'
        ]
      }
    }
  },
  {
    id: 'alphabet-adventure',
    title: 'Alphabet Adventure',
    description: 'An exciting journey through the alphabet with interactive activities, phonics, and early reading skills.',
    ageGroup: 'early-childhood',
    duration: '45 minutes',
    difficulty: 'beginner',
    requiredScore: 70,
    prerequisites: [],
    skills: [
      {
        id: 'letter-recognition',
        name: 'Letter Recognition',
        description: 'Identify and name all 26 letters of the alphabet.',
        level: 1,
        category: 'literacy'
      },
      {
        id: 'phonics',
        name: 'Phonics',
        description: 'Understand the sounds that letters make.',
        level: 1,
        category: 'literacy'
      }
    ],
    modules: [
      {
        id: 'a-to-e',
        title: 'Letters A to E',
        type: 'interactive',
        content: {
          theory: 'Let\'s explore the first five letters of the alphabet! Each letter has its own special sound and shape. We\'ll learn to recognize them and find them in words we know.',
          lesson: {
            title: 'Letters A to E',
            description: 'Learn the first five letters of the alphabet with their sounds and shapes',
            steps: [
              {
                id: 'concept-intro',
                title: 'What are Letters?',
                content: 'Letters are the building blocks of words. Each letter has its own special sound and shape!',
                type: 'concept',
                examples: [
                  'Great! Letters help us make words!',
                  'Yes! Each letter has its own sound!',
                  'Perfect! Letters are everywhere!'
                ]
              },
              {
                id: 'letter-a',
                title: 'Learn Letter A!',
                content: 'A is the first letter of the alphabet. It makes the "ay" sound like in "apple"!',
                type: 'interactive',
                interactiveElement: 'letter-a-demo',
                visualAid: '/assets/images/early-childhood/letter-a.svg'
              },
              {
                id: 'letter-b',
                title: 'Learn Letter B!',
                content: 'B is the second letter of the alphabet. It makes the "buh" sound like in "ball"!',
                type: 'interactive',
                interactiveElement: 'letter-b-demo',
                visualAid: '/assets/images/early-childhood/letter-b.svg'
              },
              {
                id: 'letter-c',
                title: 'Learn Letter C!',
                content: 'C is the third letter of the alphabet. It makes the "kuh" sound like in "cat"!',
                type: 'interactive',
                interactiveElement: 'letter-c-demo',
                visualAid: '/assets/images/early-childhood/letter-c.svg'
              },
              {
                id: 'letter-d',
                title: 'Learn Letter D!',
                content: 'D is the fourth letter of the alphabet. It makes the "duh" sound like in "dog"!',
                type: 'interactive',
                interactiveElement: 'letter-d-demo',
                visualAid: '/assets/images/early-childhood/letter-d.svg'
              },
              {
                id: 'letter-e',
                title: 'Learn Letter E!',
                content: 'E is the fifth letter of the alphabet. It makes the "eh" sound like in "egg"!',
                type: 'interactive',
                interactiveElement: 'letter-e-demo',
                visualAid: '/assets/images/early-childhood/letter-e.svg'
              },
              {
                id: 'interactive-demo',
                title: 'Find the Letters',
                content: 'Let\'s practice finding and saying the letters A, B, C, D, and E!',
                type: 'interactive',
                interactiveElement: 'counting-demo'
              },
              {
                id: 'letter-sounds',
                title: 'Letter Sounds',
                content: 'Each letter has its own special sound. Let\'s learn them together!',
                type: 'visual',
                examples: [
                  'A says "ah" like in apple',
                  'B says "buh" like in ball',
                  'C says "kuh" like in cat',
                  'D says "duh" like in dog',
                  'E says "eh" like in egg'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'find-the-a',
              question: 'Listen to the sound and find the letter A. Which one is it?',
              options: ['A', 'B', 'C', 'D'],
              correctAnswer: 'A',
              feedback: {
                correct: 'Great job! You found the letter A! It makes the "ah" sound like in "apple"!',
                incorrect: ['Try again! Look for the letter that looks like a pointy mountain and makes the "ah" sound.']
              },
              explanation: 'The letter A is the first letter of the alphabet. It appears in many words like "apple", "ant", and "alligator".',
              images: ['/assets/images/early-childhood/letter-a.svg'],
              imageAlt: 'The letter A with an apple',
              sounds: [
                {
                  url: '/assets/sounds/early-childhood/letter-a.mp3',
                  description: 'Listen to the letter A sound'
                },
                {
                  url: '/assets/sounds/early-childhood/a-words.mp3',
                  description: 'Words that start with A: apple, ant, alligator'
                }
              ],
              animations: {
                type: 'trace',
                duration: 2000,
                repeat: true
              }
            },
            {
              id: 'letter-b-discovery',
              question: 'Find the letter that makes the "buh" sound like in "ball".',
              options: ['D', 'B', 'P', 'R'],
              correctAnswer: 'B',
              feedback: {
                correct: 'Excellent! B makes the "buh" sound! Can you think of more words that start with B?',
                incorrect: ['Listen to the sound again. Which letter makes the "buh" sound like in "ball" and "bear"?']
              },
              explanation: 'The letter B is the second letter of the alphabet. It starts words like "ball", "bear", and "butterfly".',
              images: ['/assets/images/early-childhood/letter-b.svg'],
              imageAlt: 'The letter B with a ball',
              sounds: [
                {
                  url: '/assets/sounds/early-childhood/letter-b.mp3',
                  description: 'Listen to the letter B sound'
                },
                {
                  url: '/assets/sounds/early-childhood/b-words.mp3',
                  description: 'Words that start with B: ball, bear, butterfly'
                }
              ],
              animations: {
                type: 'trace',
                duration: 2000,
                repeat: true
              }
            },
            {
              id: 'what-starts-with-b',
              question: 'What object starts with the letter B?',
              options: ['Ball', 'Cat', 'Dog', 'Sun'],
              correctAnswer: 'Ball',
              feedback: {
                correct: 'You got it! Ball starts with B.',
                incorrect: ['Listen to the sound of the word. B-b-ball.']
              },
              explanation: 'The letter B makes a "buh" sound.',
              images: ['/assets/images/early-childhood/letter-b.svg'],
              imageAlt: 'The letter B with a ball'
            }
          ]
        }
      },
      {
        id: 'f-to-j',
        title: 'Letters F to J',
        type: 'interactive',
        content: {
          theory: 'Let\'s learn the next five letters! F, G, H, I, and J each have their own special sounds and appear in many words we use every day.',
          lesson: {
            title: 'Letters F to J',
            description: 'Learn the next five letters of the alphabet with their sounds and shapes',
            steps: [
              {
                id: 'concept-intro',
                title: 'More Letters!',
                content: 'Now we\'ll learn the next five letters: F, G, H, I, and J! Each one has its own special sound!',
                type: 'concept',
                examples: [
                  'Great! We\'re learning more letters!',
                  'Yes! Each letter has its own sound!',
                  'Perfect! Letters help us read and write!'
                ]
              },
              {
                id: 'letter-f',
                title: 'The Letter F',
                content: 'F is the sixth letter of the alphabet. It makes the "fff" sound like in "fish"!',
                type: 'example',
                examples: [
                  'F looks like a flag on a pole',
                  'F makes the "fff" sound',
                  'Words with F: fish, fire, flower',
                  'F is at the beginning of "fun"'
                ],
                visualAid: '/images/firefighter.png'
              },
              {
                id: 'interactive-demo',
                title: 'Find the Letters',
                content: 'Let\'s practice finding and saying the letters F, G, H, I, and J!',
                type: 'interactive',
                interactiveElement: 'counting-demo'
              },
              {
                id: 'letter-sounds',
                title: 'Letter Sounds',
                content: 'Each letter has its own special sound. Let\'s learn them together!',
                type: 'visual',
                examples: [
                  'F says "fff" like in fish',
                  'G says "guh" like in goat',
                  'H says "huh" like in hat',
                  'I says "ih" like in igloo',
                  'J says "juh" like in jump'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'find-the-f',
              question: 'Which of these is the letter F?',
              options: ['E', 'F', 'G', 'H'],
              correctAnswer: 'F',
              feedback: {
                correct: 'Fantastic! You found the letter F!',
                incorrect: ['Look for the letter with two horizontal lines.']
              },
              explanation: 'The letter F makes a "fff" sound, like a quiet fire.',
              images: ['/images/firefighter.png']
            },
            {
              id: 'letter-g-sound',
              question: 'The letter G makes what sound?',
              options: ['"guh" like in goat', '"juh" like in jump', '"kuh" like in cat'],
              correctAnswer: '"guh" like in goat',
              feedback: {
                correct: 'Great! G says "guh" - goat, garden, game!',
                incorrect: ['Listen to the sound. G is like "guh" in goat!']
              },
              explanation: 'The letter G can make different sounds, but usually it sounds like "guh".'
            },
            {
              id: 'h-words',
              question: 'Which word starts with the letter H?',
              options: ['House', 'Apple', 'Car'],
              correctAnswer: 'House',
              feedback: {
                correct: 'Hooray! House starts with H! H says "huh"!',
                incorrect: ['Listen for the "huh" sound at the start of the word!']
              },
              explanation: 'H makes a breathy "huh" sound - happy, house, horse!'
            },
            {
              id: 'letter-i',
              question: 'What sound does the letter I make?',
              options: ['"eye" like in ice cream', '"ee" like in bee', '"uh" like in up'],
              correctAnswer: '"eye" like in ice cream',
              feedback: {
                correct: 'I scream, you scream, we all scream for ice cream!',
                incorrect: ['I says its name: "eye" - ice, island, iron!']
              },
              explanation: 'The letter I often says its own name "eye"!'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'alphabet-basics',
          title: 'Alphabet Basics',
          description: 'Learn the first 10 letters of the alphabet.',
          modules: ['a-to-e', 'f-to-j'],
          requiredScore: 70
        }
      ],
      finalProject: {
        title: 'Alphabet Book',
        description: 'Create your own alphabet book with pictures.',
        requirements: [
          'Draw a picture for each letter from A to J.',
          'Label each picture with the correct letter.'
        ]
      }
    }
  },
  {
    id: 'sensory-exploration',
    title: 'Sensory Exploration',
    description: 'Engage the senses with a variety of textures, sounds, and sights.',
    ageGroup: 'infant-toddler',
    duration: '15 minutes',
    difficulty: 'beginner',
    requiredScore: 50,
    prerequisites: [],
    skills: [
      {
        id: 'sensory-integration',
        name: 'Sensory Integration',
        description: 'Process and respond to sensory information.',
        level: 1,
        category: 'sensory'
      },
      {
        id: 'object-permanence',
        name: 'Object Permanence',
        description: 'Understand that objects exist even when they cannot be seen.',
        level: 1,
        category: 'cognitive'
      }
    ],
    modules: [
      {
        id: 'touch-and-feel',
        title: 'Touch and Feel',
        type: 'interactive',
        content: {
          theory: 'Feeling different textures helps babies learn about their world. Touch is one of the most important senses for early development.',
          exercises: [
            {
              id: 'soft-and-hard',
              question: 'Which one is soft?',
              options: ['A fluffy teddy bear', 'A wooden block'],
              correctAnswer: 'A fluffy teddy bear',
              feedback: {
                correct: 'Yes, the teddy bear is soft and cuddly!',
                incorrect: ['Think about which one you would like to hug.']
              },
              explanation: 'Soft things are gentle to the touch.',
              images: ['/images/cat.png', '/images/block.png']
            },
            {
              id: 'smooth-vs-rough',
              question: 'Which feels smooth?',
              options: ['Glass window', 'Tree bark', 'Sandpaper'],
              correctAnswer: 'Glass window',
              feedback: {
                correct: 'Perfect! Glass is smooth and slippery!',
                incorrect: ['Smooth means no bumps - your hand slides easily!']
              },
              explanation: 'Smooth surfaces feel nice to slide your hand across.',
              images: ['/assets/images/infant-toddler/exercises/texture-comparison.svg']
            },
            {
              id: 'warm-vs-cold',
              question: 'Which feels cold when you touch it?',
              options: ['Ice cube', 'Warm blanket', 'Mommy\'s hug'],
              correctAnswer: 'Ice cube',
              feedback: {
                correct: 'Brr! Yes, ice is very cold!',
                incorrect: ['Which one would make you shiver?']
              },
              explanation: 'Feeling temperature helps us stay safe and comfortable.',
              images: ['/assets/images/infant-toddler/exercises/temperature-sensing.svg']
            }
          ]
        }
      },
      {
        id: 'peek-a-boo',
        title: 'Peek-a-Boo!',
        type: 'interactive',
        content: {
          theory: 'Peek-a-boo is a fun game that teaches object permanence - the understanding that things still exist even when we can\'t see them. Through playful hiding and revealing activities, children develop important cognitive skills and learn to trust that people and objects continue to exist.',
          lesson: {
            title: 'Peek-a-Boo Game',
            description: 'Play peek-a-boo and learn that things don\'t disappear!',
            steps: [
              {
                id: 'peek-a-boo-face',
                title: 'Peek-a-Boo with Faces',
                content: 'Peek-a-boo is a magical game! Look at this picture - see how the face hides behind the hands and then pops back out? When someone covers their face, they don\'t really disappear! They\'re just hiding and will come back. This fun game teaches us that people and things still exist even when we can\'t see them.',
                type: 'interactive',
                interactiveElement: 'peek-a-boo-demo',
                visualAid: '/assets/images/infant-toddler/exercises/peek-a-boo-sequence.svg',
                examples: [
                  'Cover your face with your hands',
                  'Say "Peek-a-boo!" when you reveal',
                  'The face is still there, just hidden',
                  'Objects don\'t disappear forever'
                ]
              },
              {
                id: 'peek-a-boo-toys',
                title: 'Peek-a-Boo with Toys',
                content: 'We can play peek-a-boo with toys too! Look at these toys being hidden and revealed. When the blanket covers the toy, the toy is still there! It\'s just out of sight. Playing peek-a-boo with different objects helps us learn that things continue to exist even when we can\'t see them.',
                type: 'example',
                visualAid: '/assets/images/infant-toddler/exercises/peek-a-boo-toys.svg',
                examples: [
                  'Cover toys with a blanket',
                  'Reveal them with "Peek-a-boo!"',
                  'All objects come back',
                  'Nothing truly disappears'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'find-the-face',
              question: 'Where did the face go?',
              options: ['It disappeared forever', 'It is hiding behind the hands'],
              correctAnswer: 'It is hiding behind the hands',
              feedback: {
                correct: 'You found it! The face was just hiding. Let\'s play peek-a-boo again!',
                incorrect: ['Watch carefully! When hands cover the face, it\'s still there, just hidden.']
              },
              explanation: 'Object permanence is the understanding that things still exist even when we can\'t see them. This is an important skill that babies learn through games like peek-a-boo.',
              images: ['/assets/images/infant-toddler/exercises/peek-a-boo-sequence.svg'],
              imageAlt: 'Animated sequence showing a smiling face being covered by hands and then revealed',
              animations: {
                type: 'peek-a-boo',
                duration: 2000,
                repeat: true
              },
              sounds: [
                {
                  url: '/assets/sounds/infant-toddler/exercises/peek-a-boo-hide.mp3',
                  description: 'Playful "hiding" sound'
                },
                {
                  url: '/assets/sounds/infant-toddler/exercises/peek-a-boo-reveal.mp3',
                  description: 'Happy "peek-a-boo!" reveal sound'
                }
              ]
            },
            {
              id: 'peek-a-boo-variations',
              question: 'What happens when we play peek-a-boo with different objects?',
              options: [
                'They stay hidden forever',
                'They come back when we remove the cover'
              ],
              correctAnswer: 'They come back when we remove the cover',
              feedback: {
                correct: 'Exactly! Just like faces, toys and other objects are still there even when covered.',
                incorrect: ['Think about what happens when you uncover a hidden toy.']
              },
              explanation: 'Playing peek-a-boo with different objects helps reinforce that things continue to exist even when we can\'t see them.',
              images: ['/assets/images/infant-toddler/exercises/peek-a-boo-toys.svg'],
              imageAlt: 'Sequence showing various toys being hidden and revealed with a blanket',
              animations: {
                type: 'hide-reveal',
                duration: 2500,
                repeat: true
              },
              sounds: [
                {
                  url: '/assets/sounds/infant-toddler/exercises/toy-hide.mp3',
                  description: 'Soft swoosh sound of covering'
                },
                {
                  url: '/assets/sounds/infant-toddler/exercises/toy-reveal.mp3',
                  description: 'Playful reveal sound with gentle chime'
                }
              ]
            },
            {
              id: 'where-is-mommy',
              question: 'Mommy walks behind the door. Where is mommy?',
              options: ['Still there, behind the door', 'Gone forever', 'In the closet'],
              correctAnswer: 'Still there, behind the door',
              feedback: {
                correct: 'Yes! Mommy is still there, just hiding! Peek-a-boo!',
                incorrect: ['People and things don\'t disappear - they\'re just out of sight!']
              },
              explanation: 'This game helps babies learn that people and objects continue to exist even when hidden. This builds trust and security!'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'sensory-play',
          title: 'Sensory Play',
          description: 'Engage in sensory activities.',
          modules: ['touch-and-feel', 'peek-a-boo'],
          requiredScore: 50
        }
      ],
      finalProject: {
        title: 'My Sensory Box',
        description: 'Create a box with different objects for your baby to explore.',
        requirements: [
          'Find safe objects with different textures, sounds, and colors.',
          'Place them in a box for your baby to discover.'
        ]
      }
    }
  },
  {
    id: 'creative-writing-workshop',
    title: 'Creative Writing Workshop',
    description: 'A comprehensive creative writing program that develops storytelling skills, character development, and narrative techniques. Through interactive exercises and guided practice, students learn to craft engaging stories, develop unique voices, and create immersive worlds that captivate readers.',
    ageGroup: 'pre-teen',
    duration: '1 hour',
    difficulty: 'intermediate',
    requiredScore: 80,
    prerequisites: [],
    skills: [
      {
        id: 'narrative-development',
        name: 'Narrative Development',
        description: 'Learn to create engaging plots and characters.',
        level: 2,
        category: 'literacy'
      },
      {
        id: 'descriptive-writing',
        name: 'Descriptive Writing',
        description: 'Use vivid language to create detailed descriptions.',
        level: 2,
        category: 'literacy'
      }
    ],
    modules: [
      {
        id: 'character-creation',
        title: 'Character Creation',
        type: 'lesson',
        content: {
          theory: 'Great characters are the heart of great stories.',
          tutorial: {
            steps: [
              { id: 'c1', title: 'Brainstorm Character Ideas', content: 'Think about your character\'s personality, appearance, and background.' },
              { id: 'c2', title: 'Develop a Character Profile', content: 'Write a detailed profile for your main character.' },
              { id: 'c3', title: 'Show, Don\'t Tell', content: 'Use actions and dialogue to reveal your character\'s personality.' }
            ],
            checkpoints: [
              { id: 'cc1', title: 'Creates a character profile', content: 'Learner can create a detailed character profile.' }
            ]
          }
        }
      },
      {
        id: 'plot-twists',
        title: 'Plot Twists',
        type: 'interactive',
        content: {
          theory: 'A good plot twist can make a story unforgettable. Learn to surprise your readers while keeping twists logical and satisfying.',
          lesson: {
            title: 'Mastering Plot Twists',
            description: 'Learn to create unforgettable plot twists that surprise readers while keeping them logical and satisfying',
            steps: [
              {
                id: 'concept-intro',
                title: 'What Makes a Great Plot Twist?',
                content: 'A good plot twist can make a story unforgettable. Learn to surprise your readers while keeping twists logical and satisfying.',
                type: 'concept',
                examples: [
                  'Perfect! A great twist surprises but makes sense when you look back!',
                  'Exactly! Foreshadowing makes twists feel earned, not random!',
                  'Yes! The best twists change how you see everything that came before!'
                ]
              },
              {
                id: 'twist-types',
                title: 'Types of Plot Twists',
                content: 'There are many ways to surprise your readers. Understanding different types of twists helps you choose the right one for your story.',
                type: 'example',
                examples: [
                  'Identity Twist: Character is not who they seem to be',
                  'Revelation Twist: New information changes everything',
                  'Reversal Twist: The opposite of what you expected happens',
                  'Hidden Connection: Two separate things are actually connected',
                  'False Assumption: What everyone believed was wrong'
                ]
              },
              {
                id: 'interactive-demo',
                title: 'See It in Action',
                content: 'Let\'s explore how famous stories use plot twists to surprise and delight readers.',
                type: 'interactive',
                interactiveElement: 'content-creation-demo'
              },
              {
                id: 'foreshadowing',
                title: 'The Art of Foreshadowing',
                content: 'Great plot twists are surprising but make sense when you look back. Foreshadowing plants clues that make the twist feel earned.',
                type: 'visual',
                examples: [
                  'Plant Clues Early: Drop hints throughout the story',
                  'Misdirection: Lead readers to wrong conclusions',
                  'Character Reactions: Show how characters respond to the twist',
                  'Logical Progression: Make sure the twist follows from the story',
                  'Emotional Impact: Ensure the twist serves the story\'s theme'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'predict-the-twist',
              question: 'In a mystery story, the detective discovers the main suspect has an identical twin. What is this an example of?',
              options: ['Foreshadowing', 'A red herring', 'A plot twist', 'A cliffhanger'],
              correctAnswer: 'A plot twist',
              feedback: {
                correct: 'Exactly! A plot twist is an unexpected development in a story.',
                incorrect: ['A plot twist is a radical change in the expected direction or outcome of the plot.']
              },
              explanation: 'Plot twists are used to surprise the reader and add excitement to the story.'
            },
            {
              id: 'foreshadowing-clues',
              question: 'What makes a plot twist work well?',
              options: [
                'Hidden clues earlier in the story',
                'Completely random surprise',
                'Confusing the reader',
                'Making it obvious'
              ],
              correctAnswer: 'Hidden clues earlier in the story',
              feedback: {
                correct: 'Perfect! Great twists are surprising but make sense when you look back!',
                incorrect: ['The best twists have subtle hints that readers miss the first time!']
              },
              explanation: 'Good plot twists are surprising yet inevitable - clues were there all along!'
            },
            {
              id: 'twist-types',
              question: 'In a story, the hero\'s trusted friend is revealed to be working for the villain. What type of twist is this?',
              options: ['Betrayal twist', 'Dream sequence', 'Time loop', 'Happy ending'],
              correctAnswer: 'Betrayal twist',
              feedback: {
                correct: 'Yes! Betrayal twists are powerful because they subvert trust!',
                incorrect: ['When someone you trust turns out to be deceptive, that\'s a betrayal twist!']
              },
              explanation: 'Betrayal twists work because readers invest emotionally in relationships.'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'writing-fundamentals',
          title: 'Writing Fundamentals',
          description: 'Learn the basics of creative writing.',
          modules: ['character-creation', 'plot-twists'],
          requiredScore: 80
        }
      ],
      finalProject: {
        title: 'Write a Short Story',
        description: 'Write a short story of at least 500 words.',
        requirements: [
          'Create a memorable main character.',
          'Include at least one plot twist.',
          'Use descriptive language to bring your story to life.'
        ]
      }
    }
  },
  {
    id: 'science-explorer',
    title: 'Science Explorer',
    description: 'An exciting journey into scientific concepts through hands-on experiments and interactive simulations.',
    ageGroup: 'pre-teen',
    duration: '1 hour',
    difficulty: 'intermediate',
    requiredScore: 75,
    prerequisites: [],
    skills: [
      {
        id: 'scientific-method',
        name: 'Scientific Method',
        description: 'Understand and apply the steps of scientific inquiry.',
        level: 2,
        category: 'science'
      },
      {
        id: 'data-analysis',
        name: 'Data Analysis',
        description: 'Collect, record, and interpret scientific data.',
        level: 2,
        category: 'science'
      },
      {
        id: 'critical-thinking',
        name: 'Critical Thinking',
        description: 'Form hypotheses and draw conclusions from observations.',
        level: 2,
        category: 'science'
      }
    ],
    modules: [
      {
        id: 'scientific-method-basics',
        title: 'Scientific Method Basics',
        type: 'interactive',
        content: {
          theory: 'The scientific method helps us understand the world through systematic observation and experimentation.',
          lesson: {
            title: 'Scientific Method Basics',
            description: 'Learn the systematic approach scientists use to understand the world through observation and experimentation',
            steps: [
              {
                id: 'concept-intro',
                title: 'What is the Scientific Method?',
                content: 'The scientific method helps us understand the world through systematic observation and experimentation. It\'s a step-by-step process that scientists use to answer questions.',
                type: 'concept',
                examples: [
                  'Perfect! The scientific method helps us find reliable answers!',
                  'Exactly! Following the steps ensures our results are trustworthy!',
                  'Yes! Anyone can use the scientific method to investigate questions!'
                ]
              },
              {
                id: 'method-steps',
                title: 'The Steps of Scientific Method',
                content: 'The scientific method follows a clear sequence: Question → Hypothesis → Experiment → Analysis → Conclusion.',
                type: 'example',
                examples: [
                  '1. Ask a Question: What do you want to know?',
                  '2. Form a Hypothesis: Make an educated guess',
                  '3. Design an Experiment: Test your hypothesis',
                  '4. Collect Data: Record your observations',
                  '5. Analyze Results: What do the data show?',
                  '6. Draw Conclusions: Was your hypothesis correct?'
                ],
                visualAid: '/images/scientific-method-steps.png'
              },
              {
                id: 'interactive-demo',
                title: 'See It in Action',
                content: 'Let\'s explore how scientists use the scientific method to solve real-world problems.',
                type: 'interactive',
                interactiveElement: 'problem-solving-demo'
              },
              {
                id: 'variables',
                title: 'Controlling Variables',
                content: 'Good experiments only change one thing at a time. This helps us understand what causes what.',
                type: 'visual',
                visualAid: '/assets/images/pre-teen/exercises/scientific-method.svg',
                examples: [
                  'Independent Variable: What you change (amount of light)',
                  'Dependent Variable: What you measure (plant growth)',
                  'Control Variables: What you keep the same (water, soil, temperature)',
                  'Control Group: The group that doesn\'t get the treatment',
                  'Experimental Group: The group that gets the treatment'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'hypothesis-formation',
              question: 'What is the best hypothesis for why plants grow towards light?',
              options: [
                'Plants need light for photosynthesis',
                'Plants like bright colors',
                'Light makes plants happy'
              ],
              correctAnswer: 'Plants need light for photosynthesis',
              feedback: {
                correct: 'Excellent! This hypothesis is based on scientific knowledge.',
                incorrect: ['Think about the scientific reason plants need light.']
              },
              explanation: 'A good hypothesis is based on observable facts and scientific principles.'
            },
            {
              id: 'experiment-design',
              question: 'Which variable should we change to test how light affects plant growth?',
              options: [
                'Amount of light',
                'Type of plant and amount of light',
                'Type of plant, amount of water, and amount of light'
              ],
              correctAnswer: 'Amount of light',
              feedback: {
                correct: 'Correct! We should only change one variable at a time.',
                incorrect: ['Remember to change only one variable when conducting an experiment.']
              },
              explanation: 'Controlling variables helps us understand cause and effect relationships.'
            },
            {
              id: 'scientific-observation',
              question: 'What is the first step in the scientific method?',
              options: [
                'Make an observation or ask a question',
                'Do an experiment',
                'Draw a conclusion',
                'Tell everyone your idea'
              ],
              correctAnswer: 'Make an observation or ask a question',
              feedback: {
                correct: 'Perfect! Science starts with curiosity - observing the world and asking "why?"',
                incorrect: ['Before testing, you need to observe and ask questions!']
              },
              explanation: 'The scientific method: Observe → Question → Hypothesis → Experiment → Analyze → Conclude'
            }
          ]
        }
      },
      {
        id: 'data-collection',
        title: 'Data Collection and Analysis',
        type: 'interactive',
        content: {
          theory: 'Accurate data collection and analysis are essential for scientific discovery. Learn to measure precisely, record carefully, and draw valid conclusions.',
          exercises: [
            {
              id: 'measurement-accuracy',
              question: 'Which tool would give the most accurate measurement of liquid volume?',
              options: [
                'Graduated cylinder',
                'Regular drinking glass',
                'Plastic bottle'
              ],
              correctAnswer: 'Graduated cylinder',
              feedback: {
                correct: 'Yes! Graduated cylinders are designed for accurate volume measurement.',
                incorrect: ['Think about which tool has precise measurement markings.']
              },
              explanation: 'Using the right tools helps ensure accurate measurements.'
            },
            {
              id: 'control-variables',
              question: 'In an experiment testing how sunlight affects plant growth, what should you keep the same?',
              options: [
                'Water amount, soil type, and pot size',
                'Everything including sunlight',
                'Nothing - change everything',
                'Only the water'
              ],
              correctAnswer: 'Water amount, soil type, and pot size',
              feedback: {
                correct: 'Perfect! Control variables so you know sunlight caused any differences!',
                incorrect: ['Change ONE thing (sunlight), keep everything else the same!']
              },
              explanation: 'Controlling variables ensures fair, accurate experiments.'
            },
            {
              id: 'data-recording',
              question: 'Why write down your observations during an experiment?',
              options: [
                'Memory is unreliable - written data is accurate',
                'Makes it look more scientific',
                'Required by teachers',
                'Takes up time'
              ],
              correctAnswer: 'Memory is unreliable - written data is accurate',
              feedback: {
                correct: 'Yes! Scientific data must be recorded immediately and accurately!',
                incorrect: ['Write it down or forget important details!']
              },
              explanation: 'Careful record-keeping is the foundation of good science.'
            }
          ]
        }
      },
      {
        id: 'virtual-experiments',
        title: 'Virtual Experiments',
        type: 'interactive',
        content: {
          theory: 'Virtual experiments allow us to explore scientific concepts safely and efficiently. Through simulation and observation, we can understand complex scientific phenomena and conduct experiments that might be difficult or dangerous in real life.',
          exercises: [
            {
              id: 'chemical-reactions',
              question: 'Watch the reaction between baking soda and vinegar. What gas is produced?',
              options: [
                'Carbon dioxide (CO2)',
                'Oxygen (O2)',
                'Nitrogen (N2)'
              ],
              correctAnswer: 'Carbon dioxide (CO2)',
              feedback: {
                correct: 'Excellent! The bubbles you see are carbon dioxide gas being released. This is why the mixture fizzes! Notice how quickly the reaction happens.',
                incorrect: ['Watch the reaction again. Notice how the bubbles form when the vinegar meets the baking soda. What do you think these bubbles are made of?']
              },
              explanation: 'When baking soda (sodium bicarbonate) reacts with vinegar (acetic acid), they produce carbon dioxide gas, water, and sodium acetate. This is an example of an acid-base reaction.',
              images: ['/assets/images/pre-teen/exercises/baking-soda-vinegar.svg'],
              imageAlt: 'Animation showing baking soda and vinegar reaction with bubbles forming',
              animations: {
                type: 'bubble',
                duration: 3000,
                repeat: true
              }
            },
            {
              id: 'pendulum-motion',
              question: 'What affects how fast a pendulum swings back and forth?',
              options: [
                'Length of the string',
                'Weight of the bob',
                'Color of the string'
              ],
              correctAnswer: 'Length of the string',
              feedback: {
                correct: 'Perfect! A longer string makes the pendulum swing slower, while a shorter string makes it swing faster.',
                incorrect: ['Try changing different parts of the pendulum in the simulation. What makes it swing faster or slower?']
              },
              explanation: 'The time it takes for a pendulum to complete one swing (its period) depends mainly on the length of the string, not the weight or other factors.',
              images: ['/assets/images/pre-teen/exercises/pendulum-motion.svg'],
              imageAlt: 'Interactive pendulum simulation showing motion with different string lengths',
              animations: {
                type: 'swing',
                duration: 4000,
                repeat: true
              }
            },
            {
              id: 'circuit-building',
              question: 'Build a circuit to light the bulb. What do you need to complete the circuit?',
              options: [
                'Battery and wires connected in a loop',
                'Just wires',
                'Battery only'
              ],
              correctAnswer: 'Battery and wires connected in a loop',
              feedback: {
                correct: 'Great job! You\'ve created a complete circuit that allows electricity to flow and light the bulb.',
                incorrect: ['Think about what electricity needs to flow. It needs a power source (battery) and a complete path (loop of wires).']
              },
              explanation: 'A circuit needs a power source and a complete path for electricity to flow. This is called a closed circuit.',
              images: ['/assets/images/pre-teen/exercises/simple-circuit.svg'],
              imageAlt: 'Interactive circuit diagram with battery, wires, and light bulb',
              animations: {
                type: 'electricity-flow',
                duration: 2000,
                repeat: true
              }
            },
            {
              id: 'plant-growth',
              question: 'In our virtual greenhouse experiment, which factor most affects plant growth?',
              options: [
                'Amount of sunlight',
                'Color of the pot',
                'Name of the plant'
              ],
              correctAnswer: 'Amount of sunlight',
              feedback: {
                correct: 'Yes! Plants need sunlight for photosynthesis, which helps them grow. Notice how the plant with more light grows taller!',
                incorrect: ['Think about what plants use to make their food. Watch how different amounts of light affect growth.']
              },
              explanation: 'Plants convert sunlight into energy through photosynthesis. This is why they grow towards light sources and grow better with adequate light.',
              images: ['/assets/images/pre-teen/exercises/plant-growth-experiment.svg'],
              imageAlt: 'Side-by-side comparison of plants grown with different amounts of light',
              animations: {
                type: 'growth',
                duration: 5000,
                repeat: true
              }
            },
            {
              id: 'density-experiment',
              question: 'Watch what happens when we put different objects in water. Why does the wooden block float while the metal cube sinks?',
              options: [
                'The wooden block is less dense than water',
                'The wooden block is lighter in color',
                'The wooden block is bigger'
              ],
              correctAnswer: 'The wooden block is less dense than water',
              feedback: {
                correct: 'Excellent! Objects that are less dense than water float, while denser objects sink.',
                incorrect: ['Think about density - it\'s about how much mass is packed into the space an object takes up.']
              },
              explanation: 'Density determines whether objects float or sink in liquids. This principle helps us understand buoyancy.',
              images: ['/assets/images/pre-teen/exercises/density-experiment.svg'],
              imageAlt: 'Animation showing various objects floating or sinking in water',
              animations: {
                type: 'float-sink',
                duration: 3000,
                repeat: true
              }
            },
            {
              id: 'sound-waves',
              question: 'Use the virtual tuning fork. What happens to the sound waves when you hit it harder?',
              options: [
                'The waves get taller (higher amplitude)',
                'The waves get longer',
                'The waves disappear'
              ],
              correctAnswer: 'The waves get taller (higher amplitude)',
              feedback: {
                correct: 'Perfect! Hitting the tuning fork harder creates louder sound, shown by taller waves.',
                incorrect: ['Watch the wave pattern. When the sound is louder, the waves show bigger up-and-down movements.']
              },
              explanation: 'Sound wave amplitude (height) determines volume, while wavelength determines pitch.',
              images: ['/assets/images/pre-teen/exercises/sound-waves.svg'],
              imageAlt: 'Interactive tuning fork showing sound wave patterns',
              animations: {
                type: 'wave',
                duration: 2000,
                repeat: true
              },
              sounds: [
                {
                  url: '/assets/sounds/pre-teen/exercises/tuning-fork-soft.mp3',
                  description: 'Soft tuning fork sound'
                },
                {
                  url: '/assets/sounds/pre-teen/exercises/tuning-fork-loud.mp3',
                  description: 'Loud tuning fork sound'
                }
              ]
            },
            {
              id: 'magnetic-fields',
              question: 'Place virtual magnets near each other. What happens when you bring the same poles together?',
              options: [
                'They push away from each other',
                'They stick together',
                'Nothing happens'
              ],
              correctAnswer: 'They push away from each other',
              feedback: {
                correct: 'Yes! Like poles repel each other - they push away. Try bringing opposite poles together!',
                incorrect: ['Remember: like poles (N-N or S-S) repel, while opposite poles (N-S) attract.']
              },
              explanation: 'Magnetic fields create forces of attraction and repulsion between magnets.',
              images: ['/assets/images/pre-teen/exercises/magnetic-fields.svg'],
              imageAlt: 'Interactive magnets showing magnetic field lines',
              animations: {
                type: 'magnetic-field',
                duration: 2500,
                repeat: true
              }
            },
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'method-mastery',
          title: 'Scientific Method Mastery',
          description: 'Learn to think and work like a scientist.',
          modules: ['scientific-method-basics', 'data-collection'],
          requiredScore: 75
        },
        {
          id: 'practical-application',
          title: 'Practical Application',
          description: 'Apply scientific principles through virtual experiments.',
          modules: ['virtual-experiments'],
          requiredScore: 80
        }
      ],
      finalProject: {
        title: 'Design Your Own Experiment',
        description: 'Plan and conduct a scientific experiment.',
        requirements: [
          'Form a testable hypothesis',
          'Design an experimental procedure',
          'Collect and analyze data',
          'Draw conclusions from your results'
        ]
      }
    }
  },
  {
    id: 'coding-fundamentals',
    title: 'Coding Fundamentals',
    description: 'An introduction to programming concepts through interactive coding exercises and creative projects.',
    ageGroup: 'pre-teen',
    duration: '1 hour',
    difficulty: 'intermediate',
    requiredScore: 75,
    prerequisites: [],
    skills: [
      {
        id: 'logical-thinking',
        name: 'Logical Thinking',
        description: 'Break down problems into smaller steps.',
        level: 2,
        category: 'programming'
      },
      {
        id: 'basic-coding',
        name: 'Basic Coding',
        description: 'Understand fundamental programming concepts.',
        level: 2,
        category: 'programming'
      },
      {
        id: 'problem-solving',
        name: 'Problem Solving',
        description: 'Find creative solutions using code.',
        level: 2,
        category: 'programming'
      }
    ],
    modules: [
      {
        id: 'coding-basics',
        title: 'Coding Basics',
        type: 'interactive',
        content: {
          theory: 'Programming is about giving clear, precise instructions to computers. Just like following a recipe or building with blocks, coding requires careful planning and step-by-step thinking.',
          lesson: {
            title: 'Programming Fundamentals',
            description: 'Learn the basics of programming through step-by-step thinking',
            steps: [
              {
                id: 'concept-intro',
                title: 'What is Programming?',
                content: 'Programming is giving clear, precise instructions to computers. Just like following a recipe or building with blocks, coding requires careful planning and step-by-step thinking.',
                type: 'concept',
                examples: [
                  'Programming is like giving instructions to a robot',
                  'Each step must be clear and in the right order',
                  'Perfect! Just like in coding, the order of instructions matters!',
                  'You can\'t add peanut butter before you have the bread!',
                  'Programs need instructions in the correct sequence',
                  'This is called sequential execution'
                ]
              },
              {
                id: 'interactive-demo',
                title: 'Try Programming Logic',
                content: 'Practice thinking like a programmer with step-by-step challenges.',
                type: 'interactive',
                interactiveElement: 'programming-demo'
              },
              {
                id: 'real-world-example',
                title: 'Real Programming Example',
                content: 'See how programmers solve problems step by step.',
                type: 'example',
                examples: [
                  'Start with the problem: What do we want to achieve?',
                  'Break it down into smaller steps',
                  'Write each step clearly',
                  'Test each step to make sure it works',
                  'Put all steps together in the right order',
                  'Debug and fix any problems'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'sequence-instructions',
              question: 'What is the correct sequence of steps to make a peanut butter sandwich?',
              options: [
                'Get bread, add peanut butter, close sandwich',
                'Add peanut butter, get bread, close sandwich',
                'Close sandwich, get bread, add peanut butter'
              ],
              correctAnswer: 'Get bread, add peanut butter, close sandwich',
              feedback: {
                correct: 'Perfect! Just like in coding, the order of instructions matters. You can\'t add peanut butter before you have the bread!',
                incorrect: ['Think about what you need first. Can you add peanut butter without bread? Can you close a sandwich that doesn\'t exist yet?']
              },
              explanation: 'Programs need instructions in the correct sequence to work properly. This is called sequential execution.',
              images: ['/assets/images/pre-teen/exercises/sandwich-steps.svg'],
              imageAlt: 'Three steps showing sandwich making process: bread, spreading peanut butter, closing sandwich'
            },
            {
              id: 'simple-algorithm',
              question: 'Help the robot reach the star! Which sequence of moves is correct?',
              options: [
                'Forward, Right, Forward, Forward',
                'Forward, Left, Forward, Right',
                'Right, Forward, Left, Forward'
              ],
              correctAnswer: 'Forward, Right, Forward, Forward',
              feedback: {
                correct: 'Great job! Your instructions helped the robot reach the star efficiently!',
                incorrect: ['Look at the path carefully. Try planning each step the robot needs to take.']
              },
              explanation: 'Algorithms are step-by-step instructions to solve a problem. Planning the shortest path is like optimizing code.',
              images: ['/assets/images/pre-teen/exercises/robot-maze.svg'],
              imageAlt: 'Simple maze with robot and star, showing grid-based movement options',
              animations: {
                type: 'path',
                duration: 4000,
                repeat: true
              }
            },
            {
              id: 'debugging-basics',
              question: 'The robot should go to the star but keeps hitting the wall. Which instruction is wrong?',
              options: [
                'Forward, Forward, Right should be Forward, Right, Forward',
                'The robot is broken',
                'The maze is wrong',
                'Need a faster robot'
              ],
              correctAnswer: 'Forward, Forward, Right should be Forward, Right, Forward',
              feedback: {
                correct: 'Excellent debugging! You found the error in the sequence!',
                incorrect: ['Look at the path step by step. Where does the robot go wrong?']
              },
              explanation: 'Debugging means finding and fixing errors in code. Even professional programmers debug constantly!',
              images: ['/assets/images/pre-teen/exercises/robot-maze.svg'],
              imageAlt: 'Robot maze showing incorrect path that needs debugging'
            }
          ]
        }
      },
      {
        id: 'loops-conditions',
        title: 'Loops and Conditions',
        type: 'interactive',
        content: {
          theory: 'Loops and conditions are powerful programming concepts that help us make decisions and repeat tasks efficiently. Through visual examples and interactive exercises, we\'ll learn how to use these tools to solve problems.',
          lesson: {
            title: 'Understanding Loops',
            description: 'Learn how loops repeat actions efficiently through visual examples',
            steps: [
              {
                id: 'loop-demo',
                title: 'Watch the Animation',
                content: 'Watch the animation again. Count how many times the robot moves when we say "repeat 3 times".',
                type: 'interactive',
                interactiveElement: 'basic-game-loop-demo',
                visualAid: '/assets/images/pre-teen/exercises/robot-loop.svg',
                examples: [
                  'The loop repeats the action 3 times',
                  'Each time the loop runs, the robot moves forward once',
                  'After 3 moves, the loop is complete'
                ]
              },
              {
                id: 'loop-concept',
                title: 'What Are Loops?',
                content: 'Loops help us repeat actions a specific number of times without writing the same instruction over and over. Instead of writing "move forward" three times, we can use a loop!',
                type: 'concept',
                examples: [
                  'Loops save time by repeating instructions',
                  'They make code shorter and easier to read',
                  'Loops can repeat any number of times'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'simple-loop',
              question: 'Watch the animation. How many times will the robot move forward in this loop: repeat 3 times { move forward }',
              options: ['3 times', '2 times', '4 times'],
              correctAnswer: '3 times',
              feedback: {
                correct: 'Perfect! The robot moves forward exactly 3 times because that\'s what we told it to repeat!',
                incorrect: ['Watch the animation again. Count how many times the robot moves when we say "repeat 3 times".']
              },
              explanation: 'Loops help us repeat actions a specific number of times without writing the same instruction over and over.',
              images: ['/assets/images/pre-teen/exercises/robot-loop.svg'],
              imageAlt: 'Animation of a robot moving forward three times in a loop',
              animations: {
                type: 'sequence',
                duration: 3000,
                repeat: true
              }
            },
            {
              id: 'conditional-path',
              question: 'The robot finds a wall. Which code helps it choose the right path? if (wall_ahead) { turn_right } else { move_forward }',
              options: [
                'Check for wall, then turn right or go forward',
                'Always turn right',
                'Always go forward'
              ],
              correctAnswer: 'Check for wall, then turn right or go forward',
              feedback: {
                correct: 'Great! The robot checks if there\'s a wall, then decides what to do!',
                incorrect: ['Think about what "if" means - the robot needs to check something before deciding.']
              },
              explanation: 'Conditions (if statements) help programs make decisions based on what\'s happening.',
              images: ['/assets/images/pre-teen/exercises/robot-decision.svg'],
              imageAlt: 'Robot at an intersection with a wall, showing two possible paths',
              animations: {
                type: 'branch',
                duration: 2000,
                repeat: true
              }
            },
            {
              id: 'loop-with-condition',
              question: 'What will this code do? while (not at_goal) { move_forward }',
              options: [
                'Keep moving until reaching the goal',
                'Move forward once',
                'Never move'
              ],
              correctAnswer: 'Keep moving until reaching the goal',
              feedback: {
                correct: 'Excellent! The robot will keep moving forward until it reaches its goal!',
                incorrect: ['The "while" loop continues as long as the condition (not at_goal) is true.']
              },
              explanation: 'While loops keep repeating as long as a condition is true, making programs more flexible.',
              images: ['/assets/images/pre-teen/exercises/robot-while-loop.svg'],
              imageAlt: 'Robot moving along a path towards a goal star',
              animations: {
                type: 'progress',
                duration: 4000,
                repeat: true
              }
            },
            {
              id: 'nested-loops',
              question: 'What pattern will this code draw? repeat 4 times { move_forward repeat 3 times { place_dot } turn_right }',
              options: [
                'Square with 3 dots on each side',
                'Triangle with 4 dots',
                'Line of 12 dots'
              ],
              correctAnswer: 'Square with 3 dots on each side',
              feedback: {
                correct: 'Perfect! The outer loop creates the square, while the inner loop places dots!',
                incorrect: ['Break it down: the outer loop runs 4 times (making a square), and for each side, we place 3 dots.']
              },
              explanation: 'Nested loops (loops inside loops) help us create complex patterns efficiently.',
              images: ['/assets/images/pre-teen/exercises/nested-loop-pattern.svg'],
              imageAlt: 'Square pattern with dots being drawn by a robot',
              animations: {
                type: 'draw',
                duration: 5000,
                repeat: true
              }
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'programming-basics',
          title: 'Programming Basics',
          description: 'Learn fundamental programming concepts.',
          modules: ['coding-basics'],
          requiredScore: 75
        },
        {
          id: 'advanced-concepts',
          title: 'Advanced Concepts',
          description: 'Explore loops, conditions, and problem-solving.',
          modules: ['loops-conditions'],
          requiredScore: 80
        }
      ],
      finalProject: {
        title: 'Create a Simple Game',
        description: 'Design and code a basic computer game.',
        requirements: [
          'Plan your game logic',
          'Write the basic code structure',
          'Add user interaction',
          'Test and debug your game'
        ]
      }
    }
  },
  {
    id: 'advanced-problem-solving',
    title: 'Advanced Problem Solving',
    description: 'Master advanced problem-solving techniques through complex puzzles, strategic games, and real-world challenges.',
    ageGroup: 'teen-adult',
    duration: '2 hours',
    difficulty: 'advanced',
    requiredScore: 90,
    prerequisites: [],
    skills: [
      {
        id: 'critical-thinking',
        name: 'Critical Thinking',
        description: 'Analyze information objectively and make a reasoned judgment.',
        level: 3,
        category: 'cognitive'
      },
      {
        id: 'algorithmic-thinking',
        name: 'Algorithmic Thinking',
        description: 'Develop a sequence of steps to solve a problem.',
        level: 3,
        category: 'cognitive'
      }
    ],
    modules: [
      {
        id: 'logic-puzzles',
        title: 'Logic Puzzles',
        type: 'interactive',
        content: {
          theory: 'Logic puzzles are a great way to sharpen your critical thinking skills. They teach you to think systematically, consider constraints, and find creative solutions.',
          lesson: {
            title: 'Advanced Problem Solving Techniques',
            description: 'Master complex problem-solving through logic puzzles and strategic thinking',
            steps: [
              {
                id: 'concept-intro',
                title: 'What is Advanced Problem Solving?',
                content: 'Logic puzzles are a great way to sharpen your critical thinking skills. They teach you to think systematically, consider constraints, and find creative solutions.',
                type: 'concept',
                examples: [
                  'Excellent! You solved the classic river crossing puzzle.',
                  'Brilliant! This forces both to point you to the wrong path, so you choose the opposite!',
                  'Perfect! The pattern is adding consecutive even numbers: +4, +6, +8, +10, +12!',
                  'Think systematically about constraints and possibilities',
                  'Use logical reasoning to handle uncertainty',
                  'Look for patterns and relationships in data'
                ]
              },
              {
                id: 'interactive-demo',
                title: 'Solve Logic Puzzles',
                content: 'Practice solving complex logic puzzles and strategic problems.',
                type: 'interactive',
                interactiveElement: 'problem-solving-demo'
              },
              {
                id: 'real-world-example',
                title: 'Apply Problem-Solving Strategies',
                content: 'See how advanced problem-solving techniques apply to real-world challenges.',
                type: 'example',
                examples: [
                  'River crossing puzzle: Plan carefully to avoid conflicts',
                  'Truthteller/liar puzzle: Use logical reasoning to handle uncertainty',
                  'Sequence patterns: Find mathematical relationships',
                  'Break complex problems into smaller steps',
                  'Consider all constraints and possibilities',
                  'Use systematic approaches to find solutions'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'river-crossing-puzzle',
              question: 'A farmer wants to cross a river with a wolf, a goat, and a cabbage. He has a boat that can only carry himself and one other item. How can he cross the river without anything being eaten?',
              options: [
                'Take the goat, return, take the wolf, return with the goat, take the cabbage, return, take the goat.',
                'Take the wolf, return, take the cabbage, return with the wolf, take the goat, return, take the wolf.',
                'Take the cabbage, return, take the goat, return with the cabbage, take the wolf, return, take the cabbage.'
              ],
              correctAnswer: 'Take the goat, return, take the wolf, return with the goat, take the cabbage, return, take the goat.',
              feedback: {
                correct: 'Excellent! You solved the classic river crossing puzzle.',
                incorrect: ['Think about which items cannot be left alone together.']
              },
              explanation: 'This puzzle requires careful planning to ensure the wolf and goat, and the goat and cabbage, are never left alone.'
            },
            {
              id: 'truthteller-liar',
              question: 'You meet two people. One always tells the truth, one always lies. You can ask ONE question to ONE person to find the right path. What do you ask?',
              options: [
                '"What would the other person say is the right path?" then choose opposite',
                '"Are you the truthteller?"',
                '"Which path is correct?"',
                '"Is the other person a liar?"'
              ],
              correctAnswer: '"What would the other person say is the right path?" then choose opposite',
              feedback: {
                correct: 'Brilliant! This forces both to point you to the wrong path, so you choose the opposite!',
                incorrect: ['Think about how to use one question to outsmart both the liar and truthteller!']
              },
              explanation: 'This classic puzzle uses logical reasoning to handle uncertainty.'
            },
            {
              id: 'sequence-pattern',
              question: 'What comes next in this sequence? 2, 6, 12, 20, 30, ___',
              options: ['42', '40', '36', '38'],
              correctAnswer: '42',
              feedback: {
                correct: 'Perfect! The pattern is adding consecutive even numbers: +4, +6, +8, +10, +12!',
                incorrect: ['Look at the differences between numbers. Do you see a pattern?']
              },
              explanation: 'Finding patterns in sequences develops analytical and mathematical thinking.'
            }
          ]
        }
      },
      {
        id: 'game-theory',
        title: 'Game Theory',
        type: 'lesson',
        content: {
          theory: 'Game theory is the study of mathematical models of strategic interaction among rational decision-makers.',
          tutorial: {
            steps: [
              { id: 'gt1', title: 'The Prisoner\'s Dilemma', content: 'Explore a classic example of a game analyzed in game theory that shows why two completely rational individuals might not cooperate, even if it appears that it is in their best interests to do so.' },
              { id: 'gt2', title: 'Nash Equilibrium', content: 'Learn about a proposed solution of a non-cooperative game involving two or more players in which each player is assumed to know the equilibrium strategies of the other players, and no player has anything to gain by changing only their own strategy.' }
            ],
            checkpoints: [
              { id: 'gtc1', title: 'Explains the Prisoner\'s Dilemma', content: 'Learner can explain the Prisoner\'s Dilemma in their own words.' }
            ]
          }
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'problem-solving-strategies',
          title: 'Problem-Solving Strategies',
          description: 'Learn advanced problem-solving techniques.',
          modules: ['logic-puzzles', 'game-theory'],
          requiredScore: 90
        }
      ],
      finalProject: {
        title: 'Design a Strategy Game',
        description: 'Design a simple two-player strategy game.',
        requirements: [
          'Define the rules of the game.',
          'Explain the optimal strategy for winning the game.',
          'Create a simple prototype of the game.'
        ]
      }
    }
  }
,
  {
    id: 'data-science-fundamentals',
    title: 'Data Science Fundamentals',
    description: 'Learn the basics of data analysis, visualization, and interpretation through practical examples and real-world datasets.',
    ageGroup: 'teen-adult',
    duration: '2 hours',
    difficulty: 'advanced',
    requiredScore: 85,
    prerequisites: [],
    skills: [
      {
        id: 'data-analysis',
        name: 'Data Analysis',
        description: 'Process and analyze complex datasets.',
        level: 3,
        category: 'data-science'
      },
      {
        id: 'data-visualization',
        name: 'Data Visualization',
        description: 'Create effective visual representations of data.',
        level: 3,
        category: 'data-science'
      },
      {
        id: 'statistical-thinking',
        name: 'Statistical Thinking',
        description: 'Apply statistical concepts to interpret data.',
        level: 3,
        category: 'data-science'
      }
    ],
    modules: [
      {
        id: 'intro-statistics',
        title: 'Introduction to Statistics',
        type: 'interactive',
        content: {
          theory: 'Statistics helps us understand patterns and make predictions from data. Learn to describe data sets, identify trends, and make informed decisions based on numbers.',
          lesson: {
            title: 'Understanding Statistical Measures',
            description: 'Learn about different ways to describe and analyze data',
            steps: [
              {
                id: 'concept-intro',
                title: 'What is Statistics?',
                content: 'Statistics is the science of collecting, analyzing, and interpreting data. It helps us make sense of numbers and find patterns in the world around us.',
                type: 'concept',
                examples: [
                  'Average temperature in your city',
                  'Test scores in a class',
                  'Sales data for a business'
                ]
              },
              {
                id: 'central-tendency',
                title: 'Measures of Central Tendency',
                content: 'Central tendency measures help us find the "typical" or "average" value in a dataset. The three main measures are mean, median, and mode, each with different strengths and weaknesses.',
                type: 'concept',
                examples: [
                  'Mean (Average): Sum of all values divided by count - sensitive to outliers',
                  'Median (Middle): Middle value when data is sorted - resistant to outliers',
                  'Mode (Most Common): Most frequently occurring value - unaffected by outliers',
                  'Example: Test scores [85, 90, 88, 92, 95, 89, 150] - Mean=98.4, Median=90, Mode=None'
                ]
              },
              {
                id: 'central-tendency-demo',
                title: 'Central Tendency Calculator',
                content: 'Let\'s explore how outliers affect different measures of central tendency.',
                type: 'interactive',
                interactiveElement: 'central-tendency-demo'
              },
              {
                id: 'interactive-demo',
                title: 'Explore Data Visualization',
                content: 'Let\'s see how data can be visualized and analyzed interactively.',
                type: 'interactive',
                interactiveElement: 'data-visualization-demo'
              },
              {
                id: 'practical-example',
                title: 'Real-World Application',
                content: 'See how statistical measures are used in real scenarios to make decisions.',
                type: 'example',
                examples: [
                  'Business Analytics: Companies use statistics to predict sales trends and customer behavior',
                  'Medical Research: Doctors analyze patient data to determine treatment effectiveness',
                  'Sports Analytics: Teams use player statistics to make strategic decisions',
                  'Market Research: Understanding consumer preferences through survey data',
                  'Quality Control: Manufacturing companies use statistics to ensure product quality',
                  'Weather Forecasting: Meteorologists use historical data to predict weather patterns'
                ],
                visualAid: '/assets/images/teen-adult/exercises/statistics-chart.svg'
              }
            ]
          },
          exercises: [
            {
              id: 'mean-median-mode',
              question: 'Which measure of central tendency is most affected by outliers?',
              options: ['Mean', 'Median', 'Mode'],
              correctAnswer: 'Mean',
              feedback: {
                correct: 'Correct! The mean is sensitive to extreme values.',
                incorrect: ['Think about how each measure is calculated.']
              },
              explanation: 'Understanding different statistical measures helps choose the right one for analysis.'
            },
            {
              id: 'data-distribution',
              question: 'What does a bell curve (normal distribution) tell you?',
              options: [
                'Most values cluster around the average',
                'All values are the same',
                'Data is random',
                'Errors in measurement'
              ],
              correctAnswer: 'Most values cluster around the average',
              feedback: {
                correct: 'Perfect! Normal distributions show most data points near the mean, with fewer extreme values!',
                incorrect: ['Think about test scores - most students score near the average!']
              },
              explanation: 'Normal distributions appear everywhere in nature and society.'
            },
            {
              id: 'correlation-causation',
              question: 'Ice cream sales and shark attacks both increase in summer. Does ice cream cause shark attacks?',
              options: [
                'No - warm weather causes both (correlation ≠ causation)',
                'Yes - ice cream attracts sharks',
                'Yes - people swim more after eating ice cream',
                'Maybe - need more data'
              ],
              correctAnswer: 'No - warm weather causes both (correlation ≠ causation)',
              feedback: {
                correct: 'Excellent! This is a classic example of correlation without causation!',
                incorrect: ['Correlation doesn\'t mean one causes the other - look for hidden variables!']
              },
              explanation: 'Confusing correlation with causation is one of the most common statistical mistakes.'
            }
          ]
        }
      },
      {
        id: 'data-visualization-techniques',
        title: 'Data Visualization Techniques',
        type: 'interactive',
        content: {
          theory: 'Effective visualization helps communicate insights from data. A well-designed chart can reveal patterns that tables of numbers hide.',
          lesson: {
            title: 'Mastering Data Visualization',
            description: 'Learn to choose the right chart type for different data scenarios',
            steps: [
              {
                id: 'chart-types-intro',
                title: 'Understanding Chart Types',
                content: 'Different chart types serve different purposes in data visualization. Choosing the right chart helps your audience understand your data quickly and accurately.',
                type: 'concept',
                examples: [
                  'Line charts: Perfect for showing trends over time',
                  'Bar charts: Great for comparing categories',
                  'Pie charts: Best for showing parts of a whole',
                  'Scatter plots: Ideal for showing relationships between variables'
                ]
              },
              {
                id: 'chart-selection-demo',
                title: 'Chart Selection Guide',
                content: 'Let\'s explore how to choose the right chart type for different scenarios.',
                type: 'interactive',
                interactiveElement: 'data-visualization-demo'
              },
              {
                id: 'real-world-examples',
                title: 'Real-World Applications',
                content: 'See how different chart types are used in real business and research scenarios.',
                type: 'example',
                examples: [
                  'Stock Market: Line charts show price trends over time',
                  'Sales Reports: Bar charts compare product performance',
                  'Budget Analysis: Pie charts show spending breakdown',
                  'Scientific Research: Scatter plots reveal correlations',
                  'Website Analytics: Area charts show user engagement over time',
                  'Survey Results: Donut charts display response percentages'
                ],
                visualAid: '/assets/images/teen-adult/exercises/chart-types-guide.svg'
              }
            ]
          },
          exercises: [
            {
              id: 'chart-selection',
              question: 'Which chart type is best for showing trends over time?',
              options: ['Line chart', 'Pie chart', 'Bar chart'],
              correctAnswer: 'Line chart',
              feedback: {
                correct: 'Yes! Line charts are excellent for showing temporal trends.',
                incorrect: ['Consider which chart type shows continuous change best.']
              },
              explanation: 'Different chart types serve different purposes in data visualization.'
            },
            {
              id: 'pie-chart-usage',
              question: 'When should you use a pie chart?',
              options: [
                'To show parts of a whole (percentages)',
                'To show change over time',
                'To compare many categories',
                'For all data'
              ],
              correctAnswer: 'To show parts of a whole (percentages)',
              feedback: {
                correct: 'Perfect! Pie charts show how a total breaks down into parts!',
                incorrect: ['Pie charts are best for showing proportions - like budget breakdown!']
              },
              explanation: 'Pie charts work best with 3-6 categories that add up to 100%.'
            },
            {
              id: 'misleading-charts',
              question: 'How can charts be misleading?',
              options: [
                'Manipulated axis scales or cherry-picked data',
                'Using colors',
                'Including too much information',
                'Being too accurate'
              ],
              correctAnswer: 'Manipulated axis scales or cherry-picked data',
              feedback: {
                correct: 'Yes! Always check the axes and ask "What data is missing?"',
                incorrect: ['Charts can lie through scale manipulation and selective data!']
              },
              explanation: 'Critical thinking about data visualization prevents being misled by statistics.'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'statistical-foundations',
          title: 'Statistical Foundations',
          description: 'Learn basic statistical concepts and analysis.',
          modules: ['intro-statistics'],
          requiredScore: 85
        },
        {
          id: 'visualization-mastery',
          title: 'Visualization Mastery',
          description: 'Master data visualization techniques.',
          modules: ['data-visualization-techniques'],
          requiredScore: 90
        }
      ],
      finalProject: {
        title: 'Data Analysis Project',
        description: 'Analyze a real-world dataset and present findings.',
        requirements: [
          'Clean and process raw data',
          'Perform statistical analysis',
          'Create meaningful visualizations',
          'Present insights and conclusions'
        ]
      }
    }
  },
  {
    id: 'artificial-intelligence-intro',
    title: 'Introduction to Artificial Intelligence',
    description: 'Explore the fundamentals of AI, machine learning, and their applications in solving real-world problems.',
    ageGroup: 'teen-adult',
    duration: '2 hours',
    difficulty: 'advanced',
    requiredScore: 85,
    prerequisites: [],
    skills: [
      {
        id: 'ai-concepts',
        name: 'AI Concepts',
        description: 'Understand core AI principles and applications.',
        level: 3,
        category: 'artificial-intelligence'
      },
      {
        id: 'machine-learning',
        name: 'Machine Learning',
        description: 'Grasp basic machine learning concepts.',
        level: 3,
        category: 'artificial-intelligence'
      },
      {
        id: 'ethical-ai',
        name: 'Ethical AI',
        description: 'Consider ethical implications of AI technology.',
        level: 3,
        category: 'artificial-intelligence'
      }
    ],
    modules: [
      {
        id: 'ai-foundations',
        title: 'AI Foundations',
        type: 'interactive',
        content: {
          theory: 'AI systems learn from data to make decisions or predictions. Understand the different types of machine learning and how AI is transforming the world.',
          lesson: {
            title: 'AI Foundations and Applications',
            description: 'Explore the fundamentals of AI, machine learning, and their real-world applications',
            steps: [
              {
                id: 'concept-intro',
                title: 'What is Artificial Intelligence?',
                content: 'AI systems learn from data to make decisions or predictions. Understand the different types of machine learning and how AI is transforming the world.',
                type: 'concept',
                examples: [
                  'Correct! Spam detection uses labeled examples to learn.',
                  'Exactly! AI can identify patterns humans might miss.',
                  'Perfect! AI systems need diverse, unbiased data to work well.',
                  'AI learns from data to make predictions and decisions',
                  'Machine learning is a subset of artificial intelligence',
                  'AI is transforming healthcare, transportation, and many other fields'
                ]
              },
              {
                id: 'interactive-demo',
                title: 'Explore AI Applications',
                content: 'See how AI and machine learning work in practice.',
                type: 'interactive',
                interactiveElement: 'ai-demo'
              },
              {
                id: 'real-world-example',
                title: 'AI in Action',
                content: 'Discover how AI is being used to solve real-world problems.',
                type: 'example',
                examples: [
                  'Supervised learning: Spam detection, image recognition',
                  'Unsupervised learning: Customer segmentation, anomaly detection',
                  'Reinforcement learning: Game playing, autonomous vehicles',
                  'AI in healthcare: Medical diagnosis and drug discovery',
                  'AI in transportation: Self-driving cars and traffic optimization',
                  'AI in business: Recommendation systems and fraud detection'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'ml-types',
              question: 'Which type of machine learning is used for spam detection?',
              options: [
                'Supervised learning',
                'Unsupervised learning',
                'Reinforcement learning'
              ],
              correctAnswer: 'Supervised learning',
              feedback: {
                correct: 'Correct! Spam detection uses labeled examples to learn.',
                incorrect: ['Think about whether the system needs labeled examples to learn.']
              },
              explanation: 'Different types of machine learning suit different problems.'
            },
            {
              id: 'supervised-vs-unsupervised',
              question: 'What\'s the difference between supervised and unsupervised learning?',
              options: [
                'Supervised uses labeled data, unsupervised finds patterns on its own',
                'Supervised is better than unsupervised',
                'Unsupervised needs a teacher, supervised doesn\'t',
                'They are the same'
              ],
              correctAnswer: 'Supervised uses labeled data, unsupervised finds patterns on its own',
              feedback: {
                correct: 'Perfect! Supervised learning needs examples with answers, unsupervised discovers patterns independently!',
                incorrect: ['Supervised = teacher provides answers. Unsupervised = discover patterns alone!']
              },
              explanation: 'Both types are powerful for different use cases.'
            },
            {
              id: 'ai-applications',
              question: 'Which of these is NOT a real AI application today?',
              options: [
                'Reading your thoughts directly',
                'Recognizing faces in photos',
                'Translating languages',
                'Playing chess better than humans'
              ],
              correctAnswer: 'Reading your thoughts directly',
              feedback: {
                correct: 'Right! AI can\'t read minds (yet!), but it can do many amazing things!',
                incorrect: ['AI is powerful, but brain-reading is still science fiction!']
              },
              explanation: 'AI has made incredible progress, but still has limitations.'
            }
          ]
        }
      },
      {
        id: 'neural-networks',
        title: 'Neural Networks',
        type: 'interactive',
        content: {
          theory: 'Neural networks are inspired by how human brains process information. Through layers of interconnected nodes, they can learn patterns and make predictions.\n\n**How Your Brain Works:**\nYour brain has ~86 billion neurons connected in complex networks. When you learn to recognize a cat, neurons fire in patterns. Artificial neural networks mimic this!\n\n**Neural Network Basics:**\n\n1. **Input Layer**: Receives data (like pixels from an image)\n2. **Hidden Layers**: Process and transform data\n3. **Output Layer**: Makes the final prediction\n\n**How Learning Happens:**\n```\nStep 1: Feed data through network → Get prediction\nStep 2: Compare prediction to correct answer\nStep 3: Adjust weights to reduce error\nStep 4: Repeat millions of times\n```\n\n**Real-World Applications:**\n• **Image Recognition**: Facebook auto-tags your friends\n• **Voice Assistants**: Siri/Alexa understand speech\n• **Recommendations**: Netflix suggests shows you\'ll love\n• **Translation**: Google Translate between 100+ languages\n• **Medical Diagnosis**: Detect diseases from X-rays\n• **Self-Driving Cars**: Recognize roads, pedestrians, signs\n\n**Deep Learning:**\nDeep neural networks (many hidden layers) power modern AI breakthroughs. In 2012, AlexNet revolutionized computer vision. Today, GPT models write like humans!\n\n**Math Behind It:**\nAt its core, it\'s matrix multiplication and calculus (backpropagation). But you don\'t need to be a math genius - frameworks like TensorFlow handle the complex parts!\n\n**Why This Matters:**\nAI is transforming every industry. Understanding neural networks gives you superpowers in the modern world!',
          exercises: [
            {
              id: 'network-layers',
              question: 'Examine the neural network diagram. What is the purpose of hidden layers?',
              options: [
                'Process complex patterns',
                'Store final results',
                'Display output'
              ],
              correctAnswer: 'Process complex patterns',
              feedback: {
                correct: 'Excellent! Hidden layers are where the magic happens - they process and transform data to find complex patterns.',
                incorrect: ['Look at how information flows through the network. Hidden layers sit between input and output, transforming data along the way.']
              },
              explanation: 'Neural networks use multiple layers to learn hierarchical features. Each layer processes the data in increasingly complex ways.',
              images: ['/assets/images/teen-adult/exercises/neural-network-layers.svg'],
              imageAlt: 'Diagram showing input layer, hidden layers, and output layer of a neural network with connections',
              animations: {
                type: 'flow',
                duration: 4000,
                repeat: true
              }
            },
            {
              id: 'image-recognition',
              question: 'In this image recognition task, why does the network need multiple layers to identify a cat?',
              options: [
                'Each layer detects different features (edges, shapes, patterns)',
                'More layers means faster processing',
                'Layers are just for backup'
              ],
              correctAnswer: 'Each layer detects different features (edges, shapes, patterns)',
              feedback: {
                correct: 'Perfect! Early layers might detect edges, middle layers might find shapes like ears or whiskers, and later layers combine these to recognize a cat.',
                incorrect: ['Think about how humans recognize objects - we process visual information in stages, from simple features to complex patterns.']
              },
              explanation: 'Deep neural networks process information hierarchically, with each layer building on the features detected by previous layers.',
              images: ['/assets/images/teen-adult/exercises/cnn-visualization.svg'],
              imageAlt: 'Visualization of how a convolutional neural network processes an image of a cat through different layers',
              animations: {
                type: 'sequential-highlight',
                duration: 5000,
                repeat: true
              }
            },
            {
              id: 'natural-language',
              question: 'How does a neural network process the sentence "The movie was great"?',
              options: [
                'Words → Context → Sentiment',
                'Directly determines sentiment',
                'Counts positive words'
              ],
              correctAnswer: 'Words → Context → Sentiment',
              feedback: {
                correct: 'Excellent! The network first understands individual words, then their relationships, and finally the overall sentiment.',
                incorrect: ['Consider how humans understand meaning - we don\'t just look at individual words, but how they work together.']
              },
              explanation: 'Natural Language Processing networks analyze text in layers, from words to context to meaning.',
              images: ['/assets/images/teen-adult/exercises/nlp-layers.svg'],
              imageAlt: 'Diagram showing how text is processed through neural network layers',
              animations: {
                type: 'flow',
                duration: 3000,
                repeat: true
              }
            },
            {
              id: 'reinforcement-learning',
              question: 'In this game-playing AI, why does the agent try different moves instead of always using the best known move?',
              options: [
                'To explore and find better strategies',
                'Because it\'s random',
                'To make the game easier'
              ],
              correctAnswer: 'To explore and find better strategies',
              feedback: {
                correct: 'Yes! This is called exploration vs. exploitation - sometimes trying new things leads to better solutions.',
                incorrect: ['Think about learning a new game - do you immediately know the best strategy, or do you need to try different approaches?']
              },
              explanation: 'Reinforcement learning balances exploring new strategies with exploiting known good ones.',
              images: ['/assets/images/teen-adult/exercises/rl-game.svg'],
              imageAlt: 'Animation of AI agent exploring different game strategies',
              animations: {
                type: 'path-finding',
                duration: 4000,
                repeat: true
              }
            },
            {
              id: 'ai-ethics',
              question: 'A facial recognition system works better for some groups than others. What might be the cause?',
              options: [
                'Training data bias',
                'System malfunction',
                'User error'
              ],
              correctAnswer: 'Training data bias',
              feedback: {
                correct: 'Correct! AI systems can reflect biases in their training data, making them less accurate for underrepresented groups.',
                incorrect: ['Think about what the AI learns from - if the training data isn\'t diverse, the system won\'t work well for everyone.']
              },
              explanation: 'AI ethics includes ensuring systems are fair and work well for all users through diverse, representative training data.',
              images: ['/assets/images/teen-adult/exercises/ai-bias.svg'],
              imageAlt: 'Illustration showing how training data diversity affects AI system performance',
              animations: {
                type: 'comparison',
                duration: 3500,
                repeat: true
              }
            },
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'ai-basics',
          title: 'AI Basics',
          description: 'Learn fundamental AI concepts.',
          modules: ['ai-foundations'],
          requiredScore: 85
        },
        {
          id: 'deep-learning',
          title: 'Deep Learning',
          description: 'Explore neural networks and deep learning.',
          modules: ['neural-networks'],
          requiredScore: 90
        }
      ],
      finalProject: {
        title: 'AI Application Project',
        description: 'Design an AI solution for a real problem.',
        requirements: [
          'Identify a suitable problem for AI',
          'Choose appropriate AI techniques',
          'Consider ethical implications',
          'Present your solution design'
        ]
      }
    }
  }
,
  {
    id: 'emotional-intelligence',
    title: 'Emotional Intelligence & Social Skills',
    description: 'Develop emotional awareness and social interaction skills through engaging activities and guided practice.',
    ageGroup: 'infant-toddler',
    duration: '30 minutes',
    difficulty: 'beginner',
    requiredScore: 50,
    prerequisites: [],
    skills: [
      {
        id: 'emotion-recognition',
        name: 'Emotion Recognition',
        description: 'Identify and understand basic emotions.',
        level: 1,
        category: 'social-emotional'
      },
      {
        id: 'empathy',
        name: 'Empathy Development',
        description: 'Understand and respond to others\' feelings.',
        level: 1,
        category: 'social-emotional'
      }
    ],
    modules: [
      {
        id: 'emotion-basics',
        title: 'Understanding Emotions',
        type: 'interactive',
        content: {
          theory: 'Learning to recognize and understand emotions helps us connect with others and express our own feelings. Through exploring different emotional expressions and scenarios, children develop emotional intelligence and empathy.',
          lesson: {
            title: 'Understanding Emotions',
            description: 'Learn to recognize and express different emotions',
            steps: [
              {
                id: 'happy-face',
                title: 'Happy Feelings',
                content: 'Happiness is a wonderful feeling! Look at this happy face - see the big smile and bright eyes? When we feel happy, our face shows it with a smile! Happiness makes us feel good and warm inside.',
                type: 'concept',
                visualAid: '/assets/images/infant-toddler/exercises/happy-face.svg',
                examples: [
                  'Happy faces have big smiles',
                  'Happy people might laugh or giggle',
                  'Happiness makes us feel good',
                  'We can share happiness with others'
                ]
              },
              {
                id: 'sad-feelings',
                title: 'Sad Feelings',
                content: 'Sometimes we feel sad, and that\'s okay! Look at this picture - see how the child looks for a lost toy? When we lose something important or when something doesn\'t go our way, we might feel sad. It\'s normal to feel sad sometimes, and talking about it helps.',
                type: 'concept',
                visualAid: '/assets/images/infant-toddler/exercises/lost-toy.svg',
                examples: [
                  'Sad feelings are normal',
                  'We might cry when we\'re sad',
                  'Talking helps us feel better',
                  'Sad feelings don\'t last forever'
                ]
              },
              {
                id: 'mixed-emotions',
                title: 'Mixed Feelings',
                content: 'Sometimes we can feel two emotions at once! Look at this picture - the child is waving goodbye but also has a tablet for video chat. They might feel sad about saying goodbye but also happy that they can still talk! Mixed feelings are normal and okay.',
                type: 'concept',
                visualAid: '/assets/images/infant-toddler/exercises/mixed-emotions.svg',
                examples: [
                  'We can feel happy and sad together',
                  'Excited and nervous at the same time',
                  'Proud and a little scared',
                  'All feelings are valid'
                ]
              },
              {
                id: 'excited-feelings',
                title: 'Excited Feelings',
                content: 'Excitement is full of energy! Look at this child - see how they\'re laughing and clapping? When we\'re excited, our whole body shows it! We might laugh, jump, or clap our hands. Excitement is contagious and fun to share!',
                type: 'concept',
                visualAid: '/assets/images/infant-toddler/exercises/excited-child.svg',
                examples: [
                  'Excitement makes us feel energetic',
                  'We might laugh or clap when excited',
                  'Our whole body shows excitement',
                  'Excitement is fun to share with others'
                ]
              },
              {
                id: 'anger-feelings',
                title: 'Anger Feelings',
                content: 'Sometimes we feel angry, and that\'s okay! Anger is a normal emotion. Look at this picture showing anger - when we feel angry, we might have a frown or feel hot. It\'s important to express anger in healthy ways like talking about it or taking deep breaths.',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/emotion-anger.svg',
                examples: [
                  'Anger is a normal feeling',
                  'We can express anger in healthy ways',
                  'Talking about anger helps',
                  'Taking deep breaths can calm us down'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'happy-sad',
              question: 'Look at this face. How does this person feel?',
              options: ['Happy', 'Sad', 'Sleepy'],
              correctAnswer: 'Happy',
              feedback: {
                correct: 'Yes! A big smile means happy! Can you make a happy face too?',
                incorrect: ['Look at the mouth - when people are happy, their mouth curves up into a smile!']
              },
              explanation: 'Facial expressions, especially smiles, help us understand when someone is feeling happy.',
              images: ['/assets/images/infant-toddler/exercises/happy-face.svg'],
              imageAlt: 'A happy face with a big smile and bright eyes',
              animations: {
                type: 'smile',
                duration: 1500,
                repeat: true
              }
            },
            {
              id: 'emotion-scenarios',
              question: 'How would you feel if you lost your favorite toy?',
              options: ['Sad', 'Happy', 'Excited'],
              correctAnswer: 'Sad',
              feedback: {
                correct: 'That\'s right! Losing something we love can make us feel sad. It\'s okay to feel sad sometimes.',
                incorrect: ['Think about how you feel when you can\'t find something special to you.']
              },
              explanation: 'Different situations can cause different emotions. Understanding this helps us empathize with others.',
              images: ['/assets/images/infant-toddler/exercises/lost-toy.svg'],
              imageAlt: 'Child looking for a lost toy with a sad expression',
              animations: {
                type: 'search',
                duration: 2000,
                repeat: true
              }
            },
            {
              id: 'mixed-emotions',
              question: 'Your friend is moving away but promises to video chat. How might you feel?',
              options: ['Both sad and happy', 'Just happy', 'Just sad'],
              correctAnswer: 'Both sad and happy',
              feedback: {
                correct: 'Yes! We can feel sad about missing our friend but happy that we can still talk to them.',
                incorrect: ['Sometimes we can feel two emotions at the same time. Think about both the good and sad parts.']
              },
              explanation: 'We can experience multiple emotions at once. This helps us understand complex feelings.',
              images: ['/assets/images/infant-toddler/exercises/mixed-emotions.svg'],
              imageAlt: 'Child waving goodbye to friend while holding a tablet for video chat',
              animations: {
                type: 'transition',
                duration: 3000,
                repeat: true
              }
            },
            {
              id: 'emotion-sounds',
              question: 'Listen to this sound. How does it show feeling excited?',
              options: ['Laughing and clapping', 'Quiet humming', 'Slow walking'],
              correctAnswer: 'Laughing and clapping',
              feedback: {
                correct: 'Perfect! When we\'re excited, we might laugh and clap to show our happiness!',
                incorrect: ['Listen to the energy in the sound. Excited feelings often have lots of energy!']
              },
              explanation: 'Emotions can be expressed through sounds and actions, not just facial expressions.',
              sounds: [
                {
                  url: '/assets/sounds/infant-toddler/exercises/excited-laugh.mp3',
                  description: 'Sound of excited laughter and clapping'
                }
              ],
              images: ['/assets/images/infant-toddler/exercises/excited-child.svg'],
              imageAlt: 'Child laughing and clapping with excitement',
              animations: {
                type: 'bounce',
                duration: 1000,
                repeat: true
              }
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'emotion-discovery',
          title: 'Emotion Discovery',
          description: 'Learn to recognize basic emotions.',
          modules: ['emotion-basics'],
          requiredScore: 50
        }
      ],
      finalProject: {
        title: 'Emotion Book',
        description: 'Create a simple book of emotions.',
        requirements: [
          'Identify different emotions',
          'Match emotions to situations',
          'Practice showing emotions'
        ]
      }
    }
  },
  {
    id: 'nature-discovery',
    title: 'Nature Discovery',
    description: 'Explore the natural world through interactive lessons about plants, animals, and weather.',
    ageGroup: 'early-childhood',
    duration: '45 minutes',
    difficulty: 'beginner',
    requiredScore: 70,
    prerequisites: [],
    skills: [
      {
        id: 'nature-awareness',
        name: 'Nature Awareness',
        description: 'Observe and understand natural phenomena.',
        level: 1,
        category: 'science'
      },
      {
        id: 'environmental-care',
        name: 'Environmental Care',
        description: 'Learn basic environmental stewardship.',
        level: 1,
        category: 'science'
      }
    ],
    modules: [
      {
        id: 'plant-life',
        title: 'Plant Life',
        type: 'interactive',
        content: {
          theory: 'Plants are living things that need water, light, and care to grow. They start as tiny seeds and grow into beautiful flowers, strong trees, and delicious fruits!',
          lesson: {
            title: 'How Plants Grow',
            description: 'Discover the amazing journey of a plant from seed to full growth!',
            steps: [
              {
                id: 'plants-overview',
                title: 'Plants',
                content: 'Look at this chart showing different types of plants! Plants come in many shapes and sizes - from tall trees to tiny flowers. Each plant is special and helps make our world beautiful and healthy!',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/plants.svg',
                examples: ['Trees: tall and strong', 'Flowers: colorful and pretty', 'Grass: covers the ground', 'Vegetables: we can eat them']
              },
              {
                id: 'plant-growth-stages',
                title: 'Plant Growth Stages',
                content: 'Watch how a plant grows! Look at this picture - see how it starts as a tiny seed in the ground? Then with water and sunlight, it sprouts roots and a stem. As it grows, leaves appear and the plant gets bigger and stronger! Plants are amazing at growing!',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/plant-growth.svg',
                examples: [
                  'Seeds start in the ground',
                  'Roots grow down into the soil',
                  'Stems grow up toward the sun',
                  'Leaves appear and make food',
                  'The plant grows taller and stronger'
                ]
              },
              {
                id: 'plant-needs',
                title: 'What Plants Need',
                content: 'Plants need three important things to grow: water from the rain or watering, sunlight from the sun, and good soil to anchor their roots. Without these, plants cannot grow!',
                type: 'concept',
                examples: [
                  'Water helps plants drink nutrients',
                  'Sunlight gives energy for growth',
                  'Soil provides a place to grow',
                  'Air helps with breathing'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'plant-needs',
              question: 'What do plants need to grow?',
              options: ['Water and sunlight', 'Cookies and milk', 'Television'],
              correctAnswer: 'Water and sunlight',
              feedback: {
                correct: 'Yes! Plants need water and sunlight to grow!',
                incorrect: ['Think about what plants use for food.']
              },
              explanation: 'Plants make their own food using water and sunlight.',
              images: ['/assets/images/early-childhood/plant-growth.svg'],
              imageAlt: 'A plant growing from seed with sun and water'
            },
            {
              id: 'plant-parts',
              question: 'Which part of the plant drinks water from the ground?',
              options: ['Roots', 'Leaves', 'Flowers', 'Stem'],
              correctAnswer: 'Roots',
              feedback: {
                correct: 'Perfect! Roots are like straws underground!',
                incorrect: ['Think about what part is underground drinking water!']
              },
              explanation: 'Roots anchor the plant and drink water from the soil.'
            },
            {
              id: 'photosynthesis-simple',
              question: 'What do leaves do for the plant?',
              options: [
                'Make food from sunlight',
                'Drink water',
                'Look pretty',
                'Make flowers'
              ],
              correctAnswer: 'Make food from sunlight',
              feedback: {
                correct: 'Amazing! Leaves are like tiny food factories powered by the sun!',
                incorrect: ['Leaves catch sunlight and turn it into food for the plant!']
              },
              explanation: 'This process is called photosynthesis - plants make their own food!'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'nature-basics',
          title: 'Nature Basics',
          description: 'Learn about plants and their needs.',
          modules: ['plant-life'],
          requiredScore: 70
        }
      ],
      finalProject: {
        title: 'Mini Garden',
        description: 'Create and care for a small plant.',
        requirements: [
          'Plant a seed',
          'Water regularly',
          'Observe growth'
        ]
      }
    }
  },
  {
    id: 'digital-art',
    title: 'Digital Art & Design',
    description: 'Learn digital art fundamentals using age-appropriate tools and creative projects.',
    ageGroup: 'pre-teen',
    duration: '1 hour',
    difficulty: 'intermediate',
    requiredScore: 75,
    prerequisites: [],
    skills: [
      {
        id: 'digital-tools',
        name: 'Digital Tools',
        description: 'Use basic digital art tools and software.',
        level: 2,
        category: 'art'
      },
      {
        id: 'design-principles',
        name: 'Design Principles',
        description: 'Understand color, layout, and composition.',
        level: 2,
        category: 'art'
      }
    ],
    modules: [
      {
        id: 'color-theory',
        title: 'Color Theory',
        type: 'interactive',
        content: {
          theory: 'Colors can create different moods and effects in artwork. Understanding how colors work together helps create beautiful, balanced designs.',
          lesson: {
            title: 'Color Theory Fundamentals',
            description: 'Learn how colors work together to create beautiful, balanced designs and convey different moods',
            steps: [
              {
                id: 'concept-intro',
                title: 'Understanding Color',
                content: 'Colors can create different moods and effects in artwork. Understanding how colors work together helps create beautiful, balanced designs.',
                type: 'concept',
                examples: [
                  'Perfect! Colors can make us feel happy, calm, or excited!',
                  'Exactly! The right color combination creates harmony!',
                  'Yes! Colors help tell the story in your artwork!'
                ]
              },
              {
                id: 'color-wheel',
                title: 'The Color Wheel',
                content: 'The color wheel shows how colors relate to each other. Primary colors are the foundation, secondary colors are made by mixing primaries, and complementary colors are opposites.',
                type: 'example',
                examples: [
                  'Primary Colors: Red, Yellow, Blue (can\'t be made by mixing)',
                  'Secondary Colors: Orange, Green, Purple (made by mixing primaries)',
                  'Complementary Colors: Opposite on the wheel (Red & Green, Blue & Orange)',
                  'Warm Colors: Red, Orange, Yellow (like fire and sun)',
                  'Cool Colors: Blue, Green, Purple (like water and sky)'
                ],
                visualAid: '/assets/images/pre-teen/exercises/color-wheel.svg'
              },
              {
                id: 'interactive-demo',
                title: 'See It in Action',
                content: 'Let\'s explore how different color combinations create different moods and effects.',
                type: 'interactive',
                interactiveElement: 'content-creation-demo'
              },
              {
                id: 'color-moods',
                title: 'Colors and Moods',
                content: 'Put your color knowledge to the test! Match each color to the feeling it creates.',
                type: 'interactive',
                interactiveElement: 'color-mood-quiz'
              }
            ]
          },
          exercises: [
            {
              id: 'color-wheel',
              question: 'Which colors are complementary?',
              options: ['Blue and Orange', 'Blue and Green', 'Blue and Purple'],
              correctAnswer: 'Blue and Orange',
              feedback: {
                correct: 'Yes! Blue and Orange are opposite on the color wheel!',
                incorrect: ['Look at the color wheel for opposite colors.']
              },
              explanation: 'Complementary colors are opposite each other on the color wheel.'
            },
            {
              id: 'primary-colors',
              question: 'What are the three primary colors in painting?',
              options: ['Red, Yellow, Blue', 'Red, Green, Blue', 'Orange, Purple, Green'],
              correctAnswer: 'Red, Yellow, Blue',
              feedback: {
                correct: 'Correct! Red, yellow, and blue can\'t be made by mixing other colors!',
                incorrect: ['Primary colors can\'t be created by mixing - they\'re the starting colors!']
              },
              explanation: 'Primary colors are the foundation - all other colors can be mixed from these!'
            },
            {
              id: 'warm-cool-colors',
              question: 'Which are warm colors?',
              options: [
                'Red, Orange, Yellow',
                'Blue, Green, Purple',
                'Black, White, Gray',
                'All bright colors'
              ],
              correctAnswer: 'Red, Orange, Yellow',
              feedback: {
                correct: 'Yes! Warm colors remind us of fire and sunshine!',
                incorrect: ['Think about fire, sun, and heat - what colors do you see?']
              },
              explanation: 'Warm colors create energy and excitement. Cool colors (blue, green) are calming.'
            },
            {
              id: 'color-moods',
              question: 'What mood does the color blue typically create?',
              options: [
                'Calm and peaceful',
                'Excited and energetic',
                'Angry and aggressive',
                'Confused and lost'
              ],
              correctAnswer: 'Calm and peaceful',
              feedback: {
                correct: 'Perfect! Blue creates a calm, peaceful feeling like the sky and ocean!',
                incorrect: ['Think about how you feel when you look at the sky or ocean - that\'s the mood blue creates!']
              },
              explanation: 'Blue is associated with calmness, trust, and peace. It\'s often used in healthcare and technology.'
            },
            {
              id: 'secondary-colors',
              question: 'How do you make the color green?',
              options: [
                'Mix blue and yellow',
                'Mix red and blue',
                'Mix red and yellow',
                'You can\'t make green'
              ],
              correctAnswer: 'Mix blue and yellow',
              feedback: {
                correct: 'Excellent! Blue + Yellow = Green! Just like mixing paint!',
                incorrect: ['Think about what colors you\'d mix to get the color of grass or leaves!']
              },
              explanation: 'Green is a secondary color made by mixing the primary colors blue and yellow.'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'design-basics',
          title: 'Design Basics',
          description: 'Learn fundamental design principles.',
          modules: ['color-theory'],
          requiredScore: 75
        }
      ],
      finalProject: {
        title: 'Digital Poster',
        description: 'Create a digital poster using learned techniques.',
        requirements: [
          'Plan your design',
          'Use complementary colors',
          'Apply basic layout principles'
        ]
      }
    }
  },
  {
    id: 'cybersecurity-basics',
    title: 'Cybersecurity Fundamentals',
    description: 'Learn essential cybersecurity concepts and practices for the digital age.',
    ageGroup: 'teen-adult',
    duration: '2 hours',
    difficulty: 'advanced',
    requiredScore: 85,
    prerequisites: [],
    skills: [
      {
        id: 'security-awareness',
        name: 'Security Awareness',
        description: 'Identify and prevent common security threats.',
        level: 3,
        category: 'technology'
      },
      {
        id: 'privacy-protection',
        name: 'Privacy Protection',
        description: 'Protect personal information online.',
        level: 3,
        category: 'technology'
      }
    ],
    modules: [
      {
        id: 'online-safety',
        title: 'Online Safety',
        type: 'interactive',
        content: {
          theory: 'Understanding digital threats helps protect personal information. In our connected world, cybersecurity awareness is essential for everyone.',
          lesson: {
            title: 'Online Safety Fundamentals',
            description: 'Learn essential cybersecurity practices to protect yourself and your data online',
            steps: [
              {
                id: 'concept-intro',
                title: 'What is Cybersecurity?',
                content: 'Understanding digital threats helps protect personal information. In our connected world, cybersecurity awareness is essential for everyone.',
                type: 'concept',
                examples: [
                  'Correct! Strong passwords use mixed characters!',
                  'Smart! Phishing emails create urgency to make you act without thinking!',
                  'Exactly! Public WiFi is like shouting your password across a room!',
                  'Use strong, unique passwords for each account',
                  'Never click suspicious links in emails',
                  'Avoid sensitive activities on public WiFi'
                ]
              },
              {
                id: 'interactive-demo',
                title: 'Security Check',
                content: 'Practice identifying security threats and protecting your data.',
                type: 'interactive',
                interactiveElement: 'security-demo'
              },
              {
                id: 'real-world-example',
                title: 'Protect Your Accounts',
                content: 'Learn practical steps to secure your online accounts and personal information.',
                type: 'example',
                examples: [
                  'Enable two-factor authentication on all accounts',
                  'Use a password manager to generate strong passwords',
                  'Keep software and apps updated regularly',
                  'Be cautious with email attachments and links',
                  'Use VPN on public WiFi networks',
                  'Regularly review privacy settings on social media'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'password-strength',
              question: 'Which password is strongest?',
              options: [
                'P@ssw0rd!2023',
                'password123',
                'mybirthday'
              ],
              correctAnswer: 'P@ssw0rd!2023',
              feedback: {
                correct: 'Correct! Strong passwords use mixed characters!',
                incorrect: ['Consider using numbers, symbols, and mixed case.']
              },
              explanation: 'Strong passwords combine letters, numbers, and symbols.'
            },
            {
              id: 'phishing-awareness',
              question: 'You get an email saying "Your account will be closed! Click here NOW!" What should you do?',
              options: [
                'Ignore it and check the official website directly',
                'Click the link immediately',
                'Reply with your password',
                'Forward to all friends'
              ],
              correctAnswer: 'Ignore it and check the official website directly',
              feedback: {
                correct: 'Smart! Phishing emails create urgency to make you act without thinking!',
                incorrect: ['Never click suspicious links! Go directly to the official website instead!']
              },
              explanation: 'Phishing attacks use fear and urgency to trick you. Always verify independently.'
            },
            {
              id: 'public-wifi-safety',
              question: 'What should you avoid doing on public WiFi?',
              options: [
                'Online banking or entering passwords',
                'Reading news',
                'Watching videos',
                'Browsing social media'
              ],
              correctAnswer: 'Online banking or entering passwords',
              feedback: {
                correct: 'Exactly! Public WiFi is like shouting your password across a room!',
                incorrect: ['Hackers can intercept sensitive data on public networks!']
              },
              explanation: 'Use VPNs or mobile data for sensitive activities on public networks.'
            },
            {
              id: 'two-factor-auth',
              question: 'What is two-factor authentication (2FA)?',
              options: [
                'Password + another verification (like phone code)',
                'Having two different passwords',
                'Logging in from two devices',
                'A stronger single password'
              ],
              correctAnswer: 'Password + another verification (like phone code)',
              feedback: {
                correct: 'Perfect! 2FA adds a second layer of security!',
                incorrect: ['2FA requires something you know (password) + something you have (phone)!']
              },
              explanation: '2FA makes accounts much harder to hack - enable it everywhere!'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'security-basics',
          title: 'Security Basics',
          description: 'Learn fundamental security practices.',
          modules: ['online-safety'],
          requiredScore: 85
        }
      ],
      finalProject: {
        title: 'Security Audit',
        description: 'Conduct a basic security assessment.',
        requirements: [
          'Evaluate password strength',
          'Check privacy settings',
          'Create security guidelines'
        ]
      }
    }
  },
  {
    id: 'web-development-basics',
    title: 'Web Development Fundamentals',
    description: 'Build your first website! Learn HTML, CSS, and JavaScript through hands-on projects. Create responsive, interactive web pages and launch your portfolio online.',
    ageGroup: 'teen-adult',
    duration: '3 hours',
    difficulty: 'intermediate',
    requiredScore: 80,
    prerequisites: [],
    skills: [
      {
        id: 'html-basics',
        name: 'HTML Fundamentals',
        description: 'Structure web pages with HTML5',
        level: 2,
        category: 'web-development'
      },
      {
        id: 'css-styling',
        name: 'CSS Styling',
        description: 'Design beautiful, responsive layouts',
        level: 2,
        category: 'web-development'
      },
      {
        id: 'javascript-intro',
        name: 'JavaScript Basics',
        description: 'Add interactivity to your websites',
        level: 2,
        category: 'web-development'
      }
    ],
    modules: [
      {
        id: 'html-structure',
        title: 'HTML: Building Blocks of the Web',
        type: 'interactive',
        content: {
          theory: 'HTML (HyperText Markup Language) is the foundation of every website. It provides the structure and content, like the skeleton of a building.\n\n**What is HTML?**\nHTML uses "tags" to mark up content. Tags are like labels that tell browsers "this is a heading", "this is a paragraph", "this is a link", etc.\n\n**Basic Structure:**\n```html\n<!DOCTYPE html>\n<html>\n  <head>\n    <title>My First Web Page</title>\n  </head>\n  <body>\n    <h1>Welcome!</h1>\n    <p>This is my first paragraph.</p>\n    <a href="https://example.com">Click me!</a>\n  </body>\n</html>\n```\n\n**Key Concepts:**\n• **Tags**: Most come in pairs like <p>content</p>\n• **Attributes**: Add extra info like href="url" or class="button"\n• **Nesting**: Tags inside tags create structure\n• **Semantic HTML**: Use meaningful tags (<nav>, <article>) instead of generic <div>\n\n**Why It Matters:**\nEvery website you\'ve ever visited - Google, YouTube, Instagram - all built with HTML! It\'s the universal language of the web, and once you know it, you can build anything.',
          lesson: {
            title: 'HTML Fundamentals',
            description: 'Master the foundation of web development with comprehensive HTML knowledge',
            steps: [
              {
                id: 'html-basics',
                title: 'Understanding HTML Structure',
                content: 'HTML (HyperText Markup Language) is the backbone of every website. It provides the semantic structure that browsers, search engines, and assistive technologies use to understand and display content.',
                type: 'concept',
                examples: [
                  'Document Structure: Every HTML page needs <!DOCTYPE html>, <html>, <head>, and <body>',
                  'Semantic Elements: Use <header>, <nav>, <main>, <section>, <article>, <footer> for meaning',
                  'Content Elements: <h1>-<h6> for headings, <p> for paragraphs, <ul>/<ol> for lists',
                  'Interactive Elements: <a> for links, <button> for actions, <form> for user input',
                  'Media Elements: <img> for images, <video> for videos, <audio> for sound',
                  'Attributes: class, id, src, href, alt, title provide additional information',
                  'Accessibility: alt text, ARIA labels, semantic structure help all users',
                  'SEO Benefits: Proper HTML structure improves search engine rankings'
                ]
              },
              {
                id: 'html-semantics',
                title: 'Semantic HTML & Accessibility',
                content: 'Semantic HTML uses meaningful tags that describe the purpose of content, making websites more accessible and SEO-friendly.',
                type: 'concept',
                examples: [
                  'Semantic Tags: <header>, <nav>, <main>, <section>, <article>, <aside>, <footer>',
                  'Text Semantics: <strong> for importance, <em> for emphasis, <mark> for highlighting',
                  'Lists: <ul> for unordered, <ol> for ordered, <li> for list items',
                  'Tables: <table>, <thead>, <tbody>, <tr>, <th>, <td> for structured data',
                  'Forms: <form>, <input>, <label>, <textarea>, <select> for user interaction',
                  'Accessibility: alt attributes, ARIA labels, proper heading hierarchy',
                  'Screen Readers: Semantic HTML helps assistive technologies understand content',
                  'SEO: Search engines use semantic structure to understand page content'
                ]
              },
              {
                id: 'html-forms',
                title: 'HTML Forms & User Input',
                content: 'Forms are essential for user interaction. Learn to create accessible, functional forms that collect and validate user data.',
                type: 'concept',
                examples: [
                  'Form Structure: <form> with action and method attributes',
                  'Input Types: text, email, password, number, date, checkbox, radio, file',
                  'Labels: <label> elements connect text to form controls',
                  'Validation: required, pattern, min, max attributes for client-side validation',
                  'Grouping: <fieldset> and <legend> for related form controls',
                  'Accessibility: Proper labeling, error messages, keyboard navigation',
                  'Security: CSRF protection, input sanitization, HTTPS for sensitive data',
                  'User Experience: Clear instructions, helpful error messages, logical flow'
                ]
              },
              {
                id: 'html-demo',
                title: 'Interactive HTML Playground',
                content: 'Practice writing HTML code and see the results in real-time. Experiment with different elements and attributes.',
                type: 'interactive',
                interactiveElement: 'html-demo'
              },
              {
                id: 'html-best-practices',
                title: 'HTML Best Practices & Standards',
                content: 'Follow industry standards and best practices to write clean, maintainable, and accessible HTML code.',
                type: 'concept',
                examples: [
                  'Document Structure: Always include DOCTYPE, proper nesting, valid syntax',
                  'Semantic Markup: Use appropriate tags for content meaning, not appearance',
                  'Accessibility: Alt text for images, proper heading hierarchy, keyboard navigation',
                  'Performance: Optimize images, minimize HTML size, use efficient selectors',
                  'SEO: Meta tags, structured data, semantic markup for search engines',
                  'Maintainability: Consistent indentation, meaningful class names, comments',
                  'Validation: Use W3C validator to check for errors and warnings',
                  'Future-Proofing: Use modern HTML5 features, progressive enhancement'
                ]
              },
              {
                id: 'html-project',
                title: 'Build Your First Website',
                content: 'Apply everything you\'ve learned by creating a complete webpage with proper structure, content, and accessibility.',
                type: 'example',
                examples: [
                  'Project Structure: Create index.html with proper document structure',
                  'Content Planning: Plan headings, paragraphs, lists, and media',
                  'Semantic Layout: Use header, nav, main, section, article, footer',
                  'Interactive Elements: Add navigation links, contact form, social media links',
                  'Media Integration: Include images with proper alt text and responsive sizing',
                  'Accessibility: Test with screen reader, ensure keyboard navigation',
                  'Validation: Check HTML validity and fix any errors',
                  'Testing: Test in multiple browsers and devices'
                ],
                visualAid: '/assets/images/teen-adult/exercises/html-structure-guide.svg'
              }
            ]
          },
          exercises: [
            {
              id: 'html-tags',
              question: 'Which HTML tag is used to create a clickable link?',
              options: ['<a href="url">Link</a>', '<link>URL</link>', '<url>Link</url>', '<button>Link</button>'],
              correctAnswer: '<a href="url">Link</a>',
              feedback: {
                correct: 'Perfect! The <a> tag with href attribute creates hyperlinks!',
                incorrect: ['Think about "anchor" - the <a> tag anchors text to a URL!']
              },
              explanation: 'The <a> (anchor) tag is fundamental to the web, enabling navigation between pages.'
            },
            {
              id: 'semantic-html',
              question: 'Why use <header>, <nav>, <main>, <footer> instead of just <div>?',
              options: [
                'Better SEO and accessibility',
                'They look prettier',
                'Required by all browsers',
                'They load faster'
              ],
              correctAnswer: 'Better SEO and accessibility',
              feedback: {
                correct: 'Exactly! Semantic HTML helps search engines and screen readers understand your content!',
                incorrect: ['Consider how search engines and assistive technologies read your site.']
              },
              explanation: 'Semantic HTML makes your site more accessible and helps search engines index your content properly.'
            },
            {
              id: 'html-forms',
              question: 'What attribute makes a form field required?',
              options: ['required', 'mandatory', 'must-fill', 'necessary'],
              correctAnswer: 'required',
              feedback: {
                correct: 'Yes! The "required" attribute prevents form submission if empty!',
                incorrect: ['The attribute name is straightforward - it says what it does!']
              },
              explanation: 'Form validation attributes help ensure users provide necessary information.'
            }
          ]
        }
      },
      {
        id: 'css-design',
        title: 'CSS: Styling & Design',
        type: 'interactive',
        content: {
          theory: 'CSS (Cascading Style Sheets) transforms plain HTML into beautiful, responsive designs. Master selectors, layouts, and modern design techniques.\n\n**The Power of CSS:**\nCSS controls EVERYTHING about how a website looks - colors, layouts, animations, responsiveness. The same HTML can look completely different with different CSS!\n\n**Basic Syntax:**\n```css\nselector {\n  property: value;\n}\n\n/* Example */\n.button {\n  background-color: #2196F3;\n  color: white;\n  padding: 12px 24px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n```\n\n**Key Concepts:**\n• **Selectors**: Target elements (.class, #id, element)\n• **Box Model**: margin, border, padding, content\n• **Flexbox**: Modern layout system for responsive design\n• **Grid**: 2D layout system for complex designs\n• **Media Queries**: Different styles for different screen sizes\n• **Transitions**: Smooth animations between states\n\n**Modern CSS is Powerful:**\nWith CSS you can create: animations, 3D effects, complex responsive layouts, dark mode, and beautiful user interfaces - all without JavaScript!\n\n**Pro Tip:**\nUse browser DevTools (F12) to experiment with CSS live. Change values and see results instantly!',
          lesson: {
            title: 'CSS Styling Fundamentals',
            description: 'Master the art of web design with comprehensive CSS knowledge and modern techniques',
            steps: [
              {
                id: 'css-basics',
                title: 'CSS Fundamentals & Selectors',
                content: 'CSS (Cascading Style Sheets) is the language that transforms plain HTML into beautiful, responsive designs. Understanding selectors and the cascade is fundamental to CSS mastery.',
                type: 'concept',
                examples: [
                  'CSS Syntax: selector { property: value; } - the building block of all styles',
                  'Selectors: element, .class, #id, [attribute], :pseudo-class for targeting elements',
                  'Specificity: How browsers determine which styles to apply when rules conflict',
                  'Cascade: The order and inheritance of styles from parent to child elements',
                  'Box Model: margin, border, padding, content - understanding element spacing',
                  'Units: px, em, rem, %, vw, vh for different measurement needs',
                  'Colors: hex (#ff0000), rgb(), hsl(), named colors for visual design',
                  'Typography: font-family, font-size, font-weight, line-height for text styling'
                ]
              },
              {
                id: 'css-layouts',
                title: 'Modern Layout Systems',
                content: 'Master Flexbox and CSS Grid to create responsive, professional layouts that work across all devices and screen sizes.',
                type: 'concept',
                examples: [
                  'Flexbox: One-dimensional layout for flexible, responsive components',
                  'Flex Properties: display: flex, flex-direction, justify-content, align-items',
                  'CSS Grid: Two-dimensional layout system for complex page structures',
                  'Grid Properties: grid-template-columns, grid-template-rows, grid-gap',
                  'Responsive Design: Media queries for different screen sizes and devices',
                  'Container Queries: Modern approach to component-based responsive design',
                  'Layout Patterns: Holy Grail, Sidebar, Card Grid, Masonry layouts',
                  'Browser Support: Progressive enhancement and fallback strategies'
                ]
              },
              {
                id: 'css-animations',
                title: 'CSS Animations & Transitions',
                content: 'Bring your designs to life with smooth animations and transitions that enhance user experience and create engaging interfaces.',
                type: 'concept',
                examples: [
                  'Transitions: Smooth property changes with transition: property duration timing-function',
                  'Keyframe Animations: @keyframes for complex, multi-step animations',
                  'Transform Properties: translate, rotate, scale, skew for element manipulation',
                  'Animation Properties: animation-name, duration, timing-function, iteration-count',
                  'Easing Functions: ease, ease-in, ease-out, cubic-bezier for natural motion',
                  'Performance: GPU acceleration, will-change property for smooth animations',
                  'Accessibility: Respect prefers-reduced-motion for users with motion sensitivity',
                  'Best Practices: Subtle animations, meaningful motion, performance optimization'
                ]
              },
              {
                id: 'css-demo',
                title: 'Interactive CSS Playground',
                content: 'Practice writing CSS code and see the results in real-time. Experiment with layouts, colors, and animations.',
                type: 'interactive',
                interactiveElement: 'css-demo'
              },
              {
                id: 'css-responsive',
                title: 'Responsive Design & Mobile-First',
                content: 'Create websites that look great on all devices using responsive design principles and mobile-first development approach.',
                type: 'concept',
                examples: [
                  'Mobile-First: Design for mobile devices first, then enhance for larger screens',
                  'Breakpoints: Common screen sizes (320px, 768px, 1024px, 1440px) for media queries',
                  'Fluid Typography: Responsive text sizing with clamp(), vw units, and fluid scales',
                  'Flexible Images: max-width: 100%, object-fit for responsive image handling',
                  'Touch Targets: Minimum 44px touch targets for mobile usability',
                  'Viewport Meta Tag: Proper viewport configuration for mobile rendering',
                  'Progressive Enhancement: Start with basic functionality, add enhancements',
                  'Testing: Cross-device testing, browser dev tools, responsive design tools'
                ]
              },
              {
                id: 'css-architecture',
                title: 'CSS Architecture & Best Practices',
                content: 'Write maintainable, scalable CSS using modern methodologies and best practices for professional development.',
                type: 'concept',
                examples: [
                  'CSS Methodologies: BEM, SMACSS, OOCSS for organized, maintainable code',
                  'CSS Preprocessors: Sass, Less, Stylus for variables, mixins, and functions',
                  'CSS-in-JS: Styled-components, emotion for component-scoped styles',
                  'CSS Custom Properties: CSS variables for dynamic theming and consistency',
                  'Component Architecture: Modular CSS for reusable, maintainable components',
                  'Performance: Critical CSS, code splitting, unused CSS removal',
                  'Browser Compatibility: Autoprefixer, caniuse.com for cross-browser support',
                  'Code Organization: File structure, naming conventions, documentation'
                ]
              },
              {
                id: 'css-project',
                title: 'Build a Responsive Website',
                content: 'Apply all your CSS knowledge by creating a complete, responsive website with modern design principles.',
                type: 'example',
                examples: [
                  'Project Setup: Create CSS file structure, link stylesheets to HTML',
                  'Design System: Define colors, typography, spacing, and component styles',
                  'Layout Implementation: Use Flexbox and Grid for responsive layouts',
                  'Component Styling: Style navigation, cards, buttons, forms, and media',
                  'Responsive Design: Implement mobile-first responsive breakpoints',
                  'Animations: Add subtle transitions and hover effects for interactivity',
                  'Performance: Optimize CSS, minimize file size, use efficient selectors',
                  'Testing: Cross-browser testing, responsive testing, accessibility audit'
                ],
                visualAid: '/assets/images/teen-adult/exercises/css-layout-guide.svg'
              }
            ]
          },
          exercises: [
            {
              id: 'css-selectors',
              question: 'How do you select all elements with class="button"?',
              options: ['.button', '#button', 'button', '*button'],
              correctAnswer: '.button',
              feedback: {
                correct: 'Correct! The dot (.) targets classes!',
                incorrect: ['Remember: dot (.) for classes, hash (#) for IDs!']
              },
              explanation: 'CSS selectors let you target specific elements for styling.'
            },
            {
              id: 'flexbox-layout',
              question: 'What CSS property makes elements arrange horizontally?',
              options: ['display: flex', 'layout: horizontal', 'direction: row', 'align: horizontal'],
              correctAnswer: 'display: flex',
              feedback: {
                correct: 'Perfect! Flexbox is the modern way to create layouts!',
                incorrect: ['Flexbox revolutionized CSS layouts - learn it!']
              },
              explanation: 'Flexbox makes responsive layouts simple and powerful.'
            },
            {
              id: 'responsive-design',
              question: 'What makes a website look good on all devices?',
              options: [
                'Media queries and relative units',
                'Fixed pixel widths',
                'Multiple separate websites',
                'Larger font sizes'
              ],
              correctAnswer: 'Media queries and relative units',
              feedback: {
                correct: 'Yes! Responsive design adapts to different screen sizes!',
                incorrect: ['Think about how mobile and desktop screens differ!']
              },
              explanation: 'Responsive design ensures great user experience on any device.'
            },
            {
              id: 'css-animations',
              question: 'Which CSS property creates smooth transitions?',
              options: ['transition', 'animate', 'smooth', 'effect'],
              correctAnswer: 'transition',
              feedback: {
                correct: 'Excellent! Transitions make changes smooth and professional!',
                incorrect: ['The property name describes what it does!']
              },
              explanation: 'CSS transitions add polish and improve user experience.'
            }
          ]
        }
      },
      {
        id: 'javascript-basics',
        title: 'JavaScript: Adding Interactivity',
        type: 'interactive',
        content: {
          theory: 'JavaScript brings websites to life! Add interactivity, handle user input, and create dynamic experiences.\n\n**JavaScript Powers the Web:**\nEvery time you click "Like", submit a form, or see content update without page reload - that\'s JavaScript! It\'s the programming language of the web.\n\n**Core Concepts:**\n```javascript\n// Variables - store data\nlet name = "Alex";\nconst age = 16;\n\n// Functions - reusable code blocks\nfunction greet(person) {\n  return "Hello, " + person + "!";\n}\n\n// Events - respond to user actions\nbutton.addEventListener("click", () => {\n  alert("Button clicked!");\n});\n\n// DOM Manipulation - change the page\ndocument.getElementById("title").textContent = "New Title";\n```\n\n**What You Can Build:**\n• Interactive forms with validation\n• Image sliders and galleries\n• Real-time chat applications\n• Games (yes, full games!)\n• Data visualizations\n• Single Page Applications (SPAs)\n• And literally anything interactive online\n\n**JavaScript Everywhere:**\nJS runs in browsers (frontend), servers (Node.js backend), mobile apps (React Native), desktop apps (Electron), and even robots and IoT devices!\n\n**Learning Path:**\nMaster JavaScript and you can build web apps, mobile apps, games, and more. It\'s the most versatile programming language!',
          lesson: {
            title: 'JavaScript Fundamentals',
            description: 'Master the programming language that powers the modern web with comprehensive JavaScript knowledge',
            steps: [
              {
                id: 'js-basics',
                title: 'JavaScript Fundamentals & Syntax',
                content: 'JavaScript is the programming language that makes websites interactive and dynamic. Understanding variables, functions, and control structures is essential for web development.',
                type: 'concept',
                examples: [
                  '**Variables & Data Storage:**\n• let: Block-scoped, reassignable variables\n• const: Block-scoped, constant values (cannot be reassigned)\n• var: Function-scoped, legacy variable declaration\n• Best Practice: Use const by default, let when reassignment is needed\n\n**Practical Example:**\n```javascript\nconst userName = "Alex"; // Cannot be changed\nlet userAge = 16;        // Can be updated\nvar isStudent = true;    // Legacy, avoid in new code\n\n// Update age when user has birthday\nuserAge = 17; // ✅ Works with let\n// userName = "Alexandra"; // ❌ Error with const\n```',
                  
                  '**Data Types & Type System:**\n• Primitive Types: string, number, boolean, null, undefined, symbol, bigint\n• Reference Types: object, array, function, date\n• Type Coercion: Automatic type conversion (be careful with == vs ===)\n• Type Checking: typeof operator and instanceof for type validation\n\n**Practical Example:**\n```javascript\n// Primitive types\nconst name = "Alex";           // string\nconst age = 16;               // number\nconst isStudent = true;       // boolean\nconst data = null;            // null\nlet value;                    // undefined\n\n// Reference types\nconst person = {name, age};   // object\nconst scores = [85, 92, 78];  // array\nconst greet = () => "Hello";  // function\n\n// Type checking\nconsole.log(typeof name);     // "string"\nconsole.log(Array.isArray(scores)); // true\n```',
                  
                  '**Functions & Code Reusability:**\n• Function Declarations: function name() { } - hoisted\n• Function Expressions: const name = function() { } - not hoisted\n• Arrow Functions: const name = () => { } - concise syntax, lexical this\n• Parameters: Default values, rest parameters (...args), destructuring\n\n**Practical Example:**\n```javascript\n// Function declaration (hoisted)\nfunction calculateTotal(price, tax = 0.1) {\n  return price + (price * tax);\n}\n\n// Arrow function (not hoisted)\nconst calculateDiscount = (price, discount) => {\n  return price - (price * discount);\n};\n\n// Function with rest parameters\nconst sum = (...numbers) => {\n  return numbers.reduce((total, num) => total + num, 0);\n};\n\n// Usage\nconsole.log(calculateTotal(100));        // 110\nconsole.log(calculateDiscount(100, 0.2)); // 80\nconsole.log(sum(1, 2, 3, 4));            // 10\n```',
                  
                  '**Control Flow & Logic:**\n• Conditional Statements: if/else, ternary operator, switch statements\n• Loops: for, while, do-while, for...in, for...of\n• Break and Continue: Control loop execution\n• Error Handling: try/catch/finally blocks for exception management\n\n**Practical Example:**\n```javascript\n// Conditional statements\nconst grade = 85;\nif (grade >= 90) {\n  console.log("A");\n} else if (grade >= 80) {\n  console.log("B");\n} else {\n  console.log("C or below");\n}\n\n// Ternary operator\nconst status = grade >= 70 ? "Pass" : "Fail";\n\n// Loops\nconst numbers = [1, 2, 3, 4, 5];\nfor (let i = 0; i < numbers.length; i++) {\n  console.log(numbers[i]);\n}\n\n// for...of loop (modern)\nfor (const number of numbers) {\n  console.log(number);\n}\n\n// Error handling\ntry {\n  const result = riskyOperation();\n  console.log(result);\n} catch (error) {\n  console.error("Something went wrong:", error);\n} finally {\n  console.log("Cleanup code here");\n}\n```',
                  
                  '**Operators & Expressions:**\n• Arithmetic: +, -, *, /, %, ** (exponentiation)\n• Comparison: ==, ===, !=, !==, <, >, <=, >= (use === for strict equality)\n• Logical: && (AND), || (OR), ! (NOT) with short-circuit evaluation\n• Assignment: =, +=, -=, *=, /=, %=, **=\n\n**Practical Example:**\n```javascript\n// Arithmetic operators\nlet a = 10, b = 3;\nconsole.log(a + b);   // 13\nconsole.log(a - b);   // 7\nconsole.log(a * b);   // 30\nconsole.log(a / b);   // 3.33\nconsole.log(a % b);   // 1 (remainder)\nconsole.log(a ** b);  // 1000 (exponentiation)\n\n// Comparison operators (use === for strict equality)\nconsole.log(5 == "5");   // true (loose equality)\nconsole.log(5 === "5");  // false (strict equality)\nconsole.log(5 !== "5");  // true\n\n// Logical operators\nconst isLoggedIn = true;\nconst hasPermission = false;\nconsole.log(isLoggedIn && hasPermission); // false\nconsole.log(isLoggedIn || hasPermission); // true\nconsole.log(!isLoggedIn);                 // false\n\n// Assignment operators\nlet count = 5;\ncount += 3;  // count = count + 3 (8)\ncount *= 2;  // count = count * 2 (16)\n```',
                  
                  '**Scope & Variable Access:**\n• Global Scope: Variables accessible everywhere\n• Function Scope: Variables accessible within function\n• Block Scope: Variables accessible within {} blocks (let, const)\n• Lexical Scoping: Inner functions access outer function variables\n\n**Practical Example:**\n```javascript\n// Global scope\nconst globalVar = "I\'m global";\n\nfunction outerFunction() {\n  // Function scope\n  const outerVar = "I\'m in outer function";\n  \n  function innerFunction() {\n    // Inner function can access outer variables\n    console.log(globalVar); // "I\'m global"\n    console.log(outerVar);  // "I\'m in outer function"\n    \n    // Block scope\n    if (true) {\n      let blockVar = "I\'m in block";\n      const blockConst = "I\'m also in block";\n      console.log(blockVar);   // Works here\n    }\n    // console.log(blockVar); // ❌ Error - blockVar not accessible\n  }\n  \n  innerFunction();\n}\n\nouterFunction();\n```',
                  
                  '**Hoisting & Execution Context:**\n• Variable Hoisting: var declarations are hoisted, let/const are not\n• Function Hoisting: Function declarations are fully hoisted\n• Temporal Dead Zone: Cannot access let/const before declaration\n• Execution Context: How JavaScript processes code line by line\n\n**Practical Example:**\n```javascript\n// Function declarations are hoisted\nconsole.log(hoistedFunction()); // "Hello!" - works!\n\nfunction hoistedFunction() {\n  return "Hello!";\n}\n\n// var declarations are hoisted (but not their values)\nconsole.log(hoistedVar); // undefined (not error)\nvar hoistedVar = "I\'m hoisted";\n\n// let/const are NOT hoisted (Temporal Dead Zone)\n// console.log(notHoisted); // ❌ ReferenceError\nlet notHoisted = "I\'m not hoisted";\n\n// This is how JavaScript "sees" the code:\n// 1. function hoistedFunction() { return "Hello!"; }\n// 2. var hoistedVar = undefined;\n// 3. console.log(hoistedFunction()); // "Hello!"\n// 4. console.log(hoistedVar); // undefined\n// 5. hoistedVar = "I\'m hoisted";\n// 6. let notHoisted = "I\'m not hoisted";\n```',
                  
                  '**Modern JavaScript Features:**\n• Template Literals: `Hello ${name}` for string interpolation\n• Destructuring: const {name, age} = person for extracting values\n• Spread Operator: ...array for copying and merging\n• Strict Mode: "use strict" for safer, more predictable code\n\n**Practical Example:**\n```javascript\n// Template literals\nconst name = "Alex";\nconst age = 16;\nconst message = `Hello, my name is ${name} and I\'m ${age} years old.`;\n// "Hello, my name is Alex and I\'m 16 years old."\n\n// Destructuring\nconst person = {name: "Alex", age: 16, city: "NYC"};\nconst {name, age, city} = person;\nconsole.log(name); // "Alex"\n\nconst numbers = [1, 2, 3, 4, 5];\nconst [first, second, ...rest] = numbers;\nconsole.log(first);  // 1\nconsole.log(rest);   // [3, 4, 5]\n\n// Spread operator\nconst arr1 = [1, 2, 3];\nconst arr2 = [4, 5, 6];\nconst combined = [...arr1, ...arr2]; // [1, 2, 3, 4, 5, 6]\n\nconst obj1 = {a: 1, b: 2};\nconst obj2 = {c: 3, d: 4};\nconst merged = {...obj1, ...obj2}; // {a: 1, b: 2, c: 3, d: 4}\n```'
                ],
                visualAid: '/assets/images/teen-adult/exercises/javascript-fundamentals-guide.svg'
              },
              {
                id: 'js-dom',
                title: 'DOM Manipulation & Events',
                content: 'The Document Object Model (DOM) is how JavaScript interacts with HTML elements. Learn to select, modify, and respond to user interactions.',
                type: 'concept',
                examples: [
                  '**Element Selection & Traversal:**\n• getElementById: Select single element by ID (fastest method)\n• querySelector: Select first matching element with CSS selector\n• querySelectorAll: Select all matching elements (returns NodeList)\n• getElementsByClassName: Select elements by class name\n• getElementsByTagName: Select elements by tag name\n• Parent/Child Traversal: parentElement, children, nextElementSibling\n\n**Practical Example:**\n```javascript\n// HTML: <div id="container"><h1 class="title">Hello</h1><p>World</p></div>\n\n// Select elements\nconst container = document.getElementById("container");\nconst title = document.querySelector(".title");\nconst paragraphs = document.querySelectorAll("p");\nconst allDivs = document.getElementsByTagName("div");\n\n// Traverse DOM\nconst parent = title.parentElement;        // container div\nconst children = container.children;       // [h1, p]\nconst nextSibling = title.nextElementSibling; // p element\n\nconsole.log(title.textContent); // "Hello"\nconsole.log(paragraphs.length); // 1\n```',
                  
                  '**Content & Attribute Manipulation:**\n• textContent: Get/set text content (safer than innerHTML)\n• innerHTML: Get/set HTML content (use carefully to avoid XSS)\n• innerText: Get/set visible text content\n• setAttribute/getAttribute: Manage element attributes\n• classList: add(), remove(), toggle(), contains() for CSS classes\n• style: Direct CSS property manipulation\n\n**Practical Example:**\n```javascript\nconst element = document.querySelector(".my-element");\n\n// Content manipulation\nelement.textContent = "New text content";\nelement.innerHTML = "<strong>Bold text</strong>";\n\n// Attribute manipulation\nelement.setAttribute("data-id", "123");\nconst id = element.getAttribute("data-id"); // "123"\n\n// CSS class manipulation\nelement.classList.add("active");\nelement.classList.remove("inactive");\nelement.classList.toggle("highlight");\nconst hasClass = element.classList.contains("active"); // true\n\n// Style manipulation\nelement.style.color = "red";\nelement.style.backgroundColor = "yellow";\nelement.style.fontSize = "18px";\n\n// Multiple styles at once\nelement.style.cssText = "color: blue; font-size: 20px; margin: 10px";\n```',
                  
                  '**Event Handling & User Interaction:**\n• addEventListener: Modern event handling (preferred over onclick)\n• Event Types: click, submit, change, input, keydown, mouseover\n• Event Object: target, preventDefault(), stopPropagation()\n• Event Delegation: Handle events on parent for dynamic content\n• removeEventListener: Clean up event listeners to prevent memory leaks\n\n**Practical Example:**\n```javascript\n// Basic event handling\nconst button = document.querySelector("#myButton");\n\nbutton.addEventListener("click", function(event) {\n  console.log("Button clicked!");\n  console.log("Event target:", event.target);\n  console.log("Event type:", event.type);\n});\n\n// Event delegation (handle events on parent)\nconst list = document.querySelector("#myList");\nlist.addEventListener("click", function(event) {\n  if (event.target.tagName === "LI") {\n    event.target.style.backgroundColor = "yellow";\n  }\n});\n\n// Form submission with preventDefault\nconst form = document.querySelector("#myForm");\nform.addEventListener("submit", function(event) {\n  event.preventDefault(); // Prevent page reload\n  const formData = new FormData(form);\n  console.log("Form data:", Object.fromEntries(formData));\n});\n\n// Keyboard events\ndocument.addEventListener("keydown", function(event) {\n  if (event.key === "Escape") {\n    console.log("Escape key pressed");\n  }\n});\n```',
                  
                  '**Form Handling & Validation:**\n• Form Events: submit, reset, change, input for form interactions\n• Input Validation: Check values, show error messages\n• FormData API: Extract form data programmatically\n• File Uploads: Handle file input and FileReader API\n• Form Submission: Prevent default, validate, then submit via AJAX\n\n**Practical Example:**\n```javascript\n// HTML: <form id="userForm"><input name="email" type="email"><input name="age" type="number"></form>\n\nconst form = document.querySelector("#userForm");\nconst emailInput = form.querySelector("[name=email]");\nconst ageInput = form.querySelector("[name=age]");\n\n// Real-time validation\nemailInput.addEventListener("input", function() {\n  const email = this.value;\n  const isValid = email.includes("@") && email.includes(".");\n  this.style.borderColor = isValid ? "green" : "red";\n});\n\n// Form submission\nform.addEventListener("submit", function(event) {\n  event.preventDefault();\n  \n  // Get form data\n  const formData = new FormData(form);\n  const data = Object.fromEntries(formData);\n  \n  // Validate\n  if (!data.email || !data.age) {\n    alert("Please fill in all fields");\n    return;\n  }\n  \n  // Submit via fetch\n  fetch("/api/users", {\n    method: "POST",\n    headers: {"Content-Type": "application/json"},\n    body: JSON.stringify(data)\n  })\n  .then(response => response.json())\n  .then(result => console.log("Success:", result))\n  .catch(error => console.error("Error:", error));\n});\n```',
                  
                  '**Dynamic DOM Manipulation:**\n• createElement: Create new HTML elements\n• appendChild/insertBefore: Add elements to DOM\n• removeChild: Remove elements from DOM\n• cloneNode: Duplicate existing elements\n• DocumentFragment: Efficient batch DOM operations\n• replaceChild: Replace existing elements\n\n**Practical Example:**\n```javascript\n// Create new elements\nconst newDiv = document.createElement("div");\nnewDiv.textContent = "New content";\nnewDiv.className = "new-element";\n\n// Add to DOM\nconst container = document.querySelector("#container");\ncontainer.appendChild(newDiv);\n\n// Insert before existing element\nconst existingElement = document.querySelector(".existing");\ncontainer.insertBefore(newDiv, existingElement);\n\n// Clone element\nconst clonedDiv = newDiv.cloneNode(true); // true = deep clone\ncontainer.appendChild(clonedDiv);\n\n// Remove element\ncontainer.removeChild(newDiv);\n// Or modern way:\n// newDiv.remove();\n\n// Batch operations with DocumentFragment\nconst fragment = document.createDocumentFragment();\nfor (let i = 0; i < 100; i++) {\n  const li = document.createElement("li");\n  li.textContent = `Item ${i}`;\n  fragment.appendChild(li);\n}\n// Add all at once (more efficient)\ndocument.querySelector("#list").appendChild(fragment);\n```',
                  
                  '**Advanced DOM Techniques:**\n• Event Delegation: Handle events efficiently for dynamic content\n• MutationObserver: Watch for DOM changes\n• IntersectionObserver: Detect when elements enter/leave viewport\n• Custom Events: Create and dispatch custom events\n• Shadow DOM: Encapsulated DOM trees (Web Components)\n\n**Practical Example:**\n```javascript\n// MutationObserver - watch for DOM changes\nconst observer = new MutationObserver(function(mutations) {\n  mutations.forEach(function(mutation) {\n    if (mutation.type === "childList") {\n      console.log("DOM structure changed");\n    }\n  });\n});\n\nobserver.observe(document.body, {\n  childList: true,\n  subtree: true\n});\n\n// IntersectionObserver - detect when element is visible\nconst intersectionObserver = new IntersectionObserver(function(entries) {\n  entries.forEach(function(entry) {\n    if (entry.isIntersecting) {\n      entry.target.style.opacity = "1";\n      console.log("Element is visible");\n    } else {\n      entry.target.style.opacity = "0.5";\n    }\n  });\n});\n\nconst targetElement = document.querySelector(".fade-in");\nintersectionObserver.observe(targetElement);\n\n// Custom events\nconst customEvent = new CustomEvent("myCustomEvent", {\n  detail: { message: "Hello from custom event!" }\n});\n\ndocument.addEventListener("myCustomEvent", function(event) {\n  console.log(event.detail.message);\n});\n\ndocument.dispatchEvent(customEvent);\n```',
                  
                  '**Performance Optimization:**\n• Minimize DOM Queries: Cache selected elements\n• Batch DOM Updates: Use DocumentFragment for multiple changes\n• Virtual Scrolling: Handle large lists efficiently\n• Debouncing/Throttling: Limit event handler execution\n• RequestAnimationFrame: Smooth animations and updates\n\n**Practical Example:**\n```javascript\n// Cache DOM elements (don\'t query repeatedly)\nconst elements = {\n  button: document.querySelector("#myButton"),\n  input: document.querySelector("#myInput"),\n  output: document.querySelector("#output")\n};\n\n// Debouncing - limit function calls\nfunction debounce(func, wait) {\n  let timeout;\n  return function executedFunction(...args) {\n    const later = () => {\n      clearTimeout(timeout);\n      func(...args);\n    };\n    clearTimeout(timeout);\n    timeout = setTimeout(later, wait);\n  };\n}\n\n// Use debounced function for search\nconst debouncedSearch = debounce(function(query) {\n  console.log("Searching for:", query);\n  // Perform search...\n}, 300);\n\nelements.input.addEventListener("input", function() {\n  debouncedSearch(this.value);\n});\n\n// Smooth animations with requestAnimationFrame\nfunction animateElement(element, start, end, duration) {\n  const startTime = performance.now();\n  \n  function animate(currentTime) {\n    const elapsed = currentTime - startTime;\n    const progress = Math.min(elapsed / duration, 1);\n    \n    const current = start + (end - start) * progress;\n    element.style.left = current + "px";\n    \n    if (progress < 1) {\n      requestAnimationFrame(animate);\n    }\n  }\n  \n  requestAnimationFrame(animate);\n}\n```',
                  
                  '**Accessibility & Best Practices:**\n• ARIA Attributes: Enhance accessibility for screen readers\n• Keyboard Navigation: Ensure all interactions work with keyboard\n• Focus Management: Proper focus handling for dynamic content\n• Semantic HTML: Use appropriate HTML elements\n• Error Handling: Graceful degradation when DOM methods fail\n\n**Practical Example:**\n```javascript\n// Add ARIA attributes for accessibility\nconst button = document.querySelector("#myButton");\nbutton.setAttribute("aria-label", "Close dialog");\nbutton.setAttribute("aria-expanded", "false");\n\n// Keyboard navigation\nbutton.addEventListener("keydown", function(event) {\n  if (event.key === "Enter" || event.key === " ") {\n    event.preventDefault();\n    this.click(); // Trigger click event\n  }\n});\n\n// Focus management\nfunction showModal() {\n  const modal = document.querySelector("#modal");\n  modal.style.display = "block";\n  modal.setAttribute("aria-hidden", "false");\n  \n  // Focus first focusable element\n  const firstFocusable = modal.querySelector("button, input, select, textarea");\n  if (firstFocusable) {\n    firstFocusable.focus();\n  }\n  \n  // Trap focus within modal\n  modal.addEventListener("keydown", trapFocus);\n}\n\nfunction trapFocus(event) {\n  if (event.key === "Tab") {\n    const focusableElements = this.querySelectorAll(\n      \'button, input, select, textarea, [tabindex]:not([tabindex="-1"])\'\n    );\n    const firstElement = focusableElements[0];\n    const lastElement = focusableElements[focusableElements.length - 1];\n    \n    if (event.shiftKey) {\n      if (document.activeElement === firstElement) {\n        lastElement.focus();\n        event.preventDefault();\n      }\n    } else {\n      if (document.activeElement === lastElement) {\n        firstElement.focus();\n        event.preventDefault();\n      }\n    }\n  }\n}\n```'
                ],
                visualAid: '/assets/images/teen-adult/exercises/dom-manipulation-guide.svg'
              },
              {
                id: 'js-async',
                title: 'Asynchronous JavaScript',
                content: 'Modern web applications rely heavily on asynchronous operations. Master promises, async/await, and handling data from APIs.',
                type: 'concept',
                examples: [
                  '**Understanding Asynchronous Programming:**\n• Synchronous vs Asynchronous: Blocking vs non-blocking operations\n• Call Stack: How JavaScript executes code line by line\n• Event Loop: How JavaScript handles async operations\n• Callback Hell: Problems with nested callbacks and solutions\n• Why Async Matters: Network requests, file operations, timers\n\n**Practical Example:**\n```javascript\n// Synchronous (blocking)\nconsole.log("1");\nconsole.log("2");\nconsole.log("3");\n// Output: 1, 2, 3 (in order)\n\n// Asynchronous (non-blocking)\nconsole.log("1");\nsetTimeout(() => console.log("2"), 0);\nconsole.log("3");\n// Output: 1, 3, 2 (2 comes last because it\'s async)\n\n// Callback Hell (avoid this!)\ngetData(function(data) {\n  processData(data, function(result) {\n    saveData(result, function() {\n      console.log("Done!");\n    });\n  });\n});\n```',
                  
                  '**Promises & Modern Async Patterns:**\n• Promise States: pending, fulfilled, rejected\n• Promise Methods: .then(), .catch(), .finally()\n• Promise Chaining: Sequential async operations\n• Promise.all(): Handle multiple promises simultaneously\n• Promise.race(): Get first resolved promise\n• Promise.allSettled(): Wait for all promises to complete\n\n**Practical Example:**\n```javascript\n// Basic Promise\nconst fetchUserData = () => {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => {\n      const success = Math.random() > 0.3;\n      if (success) {\n        resolve({ name: "Alex", age: 16 });\n      } else {\n        reject(new Error("Failed to fetch user data"));\n      }\n    }, 1000);\n  });\n};\n\n// Using Promises\nfetchUserData()\n  .then(user => {\n    console.log("User:", user);\n    return user.name;\n  })\n  .then(name => console.log("Name:", name))\n  .catch(error => console.error("Error:", error))\n  .finally(() => console.log("Request completed"));\n\n// Promise.all() - wait for all\nPromise.all([\n  fetchUserData(),\n  fetchUserData(),\n  fetchUserData()\n])\n.then(users => console.log("All users:", users))\n.catch(error => console.error("One failed:", error));\n\n// Promise.race() - first to complete\nPromise.race([\n  fetchUserData(),\n  new Promise((_, reject) => setTimeout(() => reject("Timeout"), 500))\n])\n.then(result => console.log("First result:", result))\n.catch(error => console.error("Race failed:", error));\n```',
                  
                  '**Async/Await Syntax:**\n• async Functions: Functions that return promises\n• await Keyword: Pause execution until promise resolves\n• Error Handling: try/catch blocks with async/await\n• Sequential vs Parallel: When to use await vs Promise.all()\n• Top-level await: Using await outside functions (ES2022)\n• Async Iteration: for await...of loops\n\n**Practical Example:**\n```javascript\n// Async function\nasync function getUserData() {\n  try {\n    const response = await fetch("/api/user");\n    const user = await response.json();\n    return user;\n  } catch (error) {\n    console.error("Error fetching user:", error);\n    throw error;\n  }\n}\n\n// Sequential async operations\nasync function processUserData() {\n  try {\n    const user = await getUserData();\n    const profile = await getUserProfile(user.id);\n    const settings = await getUserSettings(user.id);\n    \n    return { user, profile, settings };\n  } catch (error) {\n    console.error("Processing failed:", error);\n  }\n}\n\n// Parallel async operations (faster!)\nasync function processUserDataParallel() {\n  try {\n    const user = await getUserData();\n    \n    // Run these in parallel\n    const [profile, settings] = await Promise.all([\n      getUserProfile(user.id),\n      getUserSettings(user.id)\n    ]);\n    \n    return { user, profile, settings };\n  } catch (error) {\n    console.error("Processing failed:", error);\n  }\n}\n\n// Top-level await (ES2022)\nconst data = await fetch("/api/data").then(r => r.json());\nconsole.log(data);\n```',
                  
                  '**Fetch API & HTTP Requests:**\n• fetch(): Modern replacement for XMLHttpRequest\n• Request Options: method, headers, body, credentials\n• Response Handling: .json(), .text(), .blob() methods\n• HTTP Methods: GET, POST, PUT, DELETE, PATCH\n• Request Headers: Content-Type, Authorization, custom headers\n• CORS: Cross-Origin Resource Sharing and solutions\n\n**Practical Example:**\n```javascript\n// GET request\nasync function getUsers() {\n  try {\n    const response = await fetch("/api/users");\n    \n    if (!response.ok) {\n      throw new Error(`HTTP error! status: ${response.status}`);\n    }\n    \n    const users = await response.json();\n    return users;\n  } catch (error) {\n    console.error("Error fetching users:", error);\n  }\n}\n\n// POST request with data\nasync function createUser(userData) {\n  try {\n    const response = await fetch("/api/users", {\n      method: "POST",\n      headers: {\n        "Content-Type": "application/json",\n        "Authorization": "Bearer " + token\n      },\n      body: JSON.stringify(userData)\n    });\n    \n    if (!response.ok) {\n      throw new Error(`HTTP error! status: ${response.status}`);\n    }\n    \n    const newUser = await response.json();\n    return newUser;\n  } catch (error) {\n    console.error("Error creating user:", error);\n  }\n}\n\n// File upload\nasync function uploadFile(file) {\n  const formData = new FormData();\n  formData.append("file", file);\n  \n  try {\n    const response = await fetch("/api/upload", {\n      method: "POST",\n      body: formData\n    });\n    \n    const result = await response.json();\n    return result;\n  } catch (error) {\n    console.error("Upload failed:", error);\n  }\n}\n```',
                  
                  '**Error Handling & Resilience:**\n• Network Errors: Handle connection failures gracefully\n• HTTP Status Codes: 200, 404, 500, and error handling\n• Timeout Handling: AbortController for request timeouts\n• Retry Logic: Implementing exponential backoff\n• Fallback Strategies: Default values when requests fail\n• User Feedback: Loading states, error messages, success notifications\n\n**Practical Example:**\n```javascript\n// Retry logic with exponential backoff\nasync function fetchWithRetry(url, maxRetries = 3) {\n  for (let attempt = 1; attempt <= maxRetries; attempt++) {\n    try {\n      const response = await fetch(url);\n      if (response.ok) {\n        return await response.json();\n      }\n      throw new Error(`HTTP ${response.status}`);\n    } catch (error) {\n      if (attempt === maxRetries) {\n        throw error;\n      }\n      \n      // Exponential backoff: 1s, 2s, 4s\n      const delay = Math.pow(2, attempt) * 1000;\n      console.log(`Attempt ${attempt} failed, retrying in ${delay}ms...`);\n      await new Promise(resolve => setTimeout(resolve, delay));\n    }\n  }\n}\n\n// Timeout handling\nasync function fetchWithTimeout(url, timeoutMs = 5000) {\n  const controller = new AbortController();\n  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);\n  \n  try {\n    const response = await fetch(url, {\n      signal: controller.signal\n    });\n    clearTimeout(timeoutId);\n    return await response.json();\n  } catch (error) {\n    clearTimeout(timeoutId);\n    if (error.name === "AbortError") {\n      throw new Error("Request timed out");\n    }\n    throw error;\n  }\n}\n\n// Fallback strategy\nasync function getDataWithFallback() {\n  try {\n    return await fetch("/api/primary").then(r => r.json());\n  } catch (error) {\n    console.warn("Primary API failed, trying fallback...");\n    try {\n      return await fetch("/api/fallback").then(r => r.json());\n    } catch (fallbackError) {\n      console.error("All APIs failed, using default data");\n      return { message: "Service temporarily unavailable" };\n    }\n  }\n}\n```',
                  
                  '**API Integration Patterns:**\n• RESTful APIs: Working with REST endpoints\n• JSON Data: Parsing and stringifying JSON\n• Authentication: Bearer tokens, API keys, OAuth\n• Pagination: Handling large datasets\n• Caching: Store API responses for better performance\n• Rate Limiting: Respect API limits and handle 429 errors\n\n**Practical Example:**\n```javascript\n// API client with authentication\nclass ApiClient {\n  constructor(baseURL, apiKey) {\n    this.baseURL = baseURL;\n    this.apiKey = apiKey;\n    this.cache = new Map();\n  }\n  \n  async request(endpoint, options = {}) {\n    const url = `${this.baseURL}${endpoint}`;\n    const cacheKey = `${endpoint}-${JSON.stringify(options)}`;\n    \n    // Check cache first\n    if (this.cache.has(cacheKey)) {\n      return this.cache.get(cacheKey);\n    }\n    \n    const response = await fetch(url, {\n      ...options,\n      headers: {\n        "Authorization": `Bearer ${this.apiKey}`,\n        "Content-Type": "application/json",\n        ...options.headers\n      }\n    });\n    \n    if (response.status === 429) {\n      // Rate limited - wait and retry\n      const retryAfter = response.headers.get("Retry-After") || 1;\n      await new Promise(resolve => setTimeout(resolve, retryAfter * 1000));\n      return this.request(endpoint, options);\n    }\n    \n    const data = await response.json();\n    this.cache.set(cacheKey, data); // Cache the result\n    return data;\n  }\n  \n  // Pagination helper\n  async getAllPages(endpoint) {\n    let page = 1;\n    let allData = [];\n    let hasMore = true;\n    \n    while (hasMore) {\n      const response = await this.request(`${endpoint}?page=${page}`);\n      allData = allData.concat(response.data);\n      hasMore = response.hasMore;\n      page++;\n    }\n    \n    return allData;\n  }\n}\n\n// Usage\nconst api = new ApiClient("https://api.example.com", "your-api-key");\nconst users = await api.getAllPages("/users");\n```',
                  
                  '**Advanced Async Patterns:**\n• WebSockets: Real-time bidirectional communication\n• Server-Sent Events: One-way real-time updates\n• Web Workers: Background processing without blocking UI\n• Service Workers: Offline functionality and caching\n• Streams: Processing large datasets efficiently\n• Generators: Custom async iterators\n\n**Practical Example:**\n```javascript\n// WebSocket connection\nclass WebSocketClient {\n  constructor(url) {\n    this.url = url;\n    this.socket = null;\n    this.reconnectAttempts = 0;\n    this.maxReconnectAttempts = 5;\n  }\n  \n  connect() {\n    this.socket = new WebSocket(this.url);\n    \n    this.socket.onopen = () => {\n      console.log("Connected to WebSocket");\n      this.reconnectAttempts = 0;\n    };\n    \n    this.socket.onmessage = (event) => {\n      const data = JSON.parse(event.data);\n      this.handleMessage(data);\n    };\n    \n    this.socket.onclose = () => {\n      console.log("WebSocket disconnected");\n      this.attemptReconnect();\n    };\n    \n    this.socket.onerror = (error) => {\n      console.error("WebSocket error:", error);\n    };\n  }\n  \n  send(data) {\n    if (this.socket && this.socket.readyState === WebSocket.OPEN) {\n      this.socket.send(JSON.stringify(data));\n    }\n  }\n  \n  attemptReconnect() {\n    if (this.reconnectAttempts < this.maxReconnectAttempts) {\n      this.reconnectAttempts++;\n      const delay = Math.pow(2, this.reconnectAttempts) * 1000;\n      setTimeout(() => this.connect(), delay);\n    }\n  }\n  \n  handleMessage(data) {\n    // Handle incoming messages\n    console.log("Received:", data);\n  }\n}\n\n// Web Worker for heavy computation\n// worker.js\nself.onmessage = function(e) {\n  const { data } = e;\n  \n  // Heavy computation\n  const result = data.map(item => {\n    // Some expensive operation\n    return item * 2;\n  });\n  \n  self.postMessage(result);\n};\n\n// Main thread\nconst worker = new Worker("worker.js");\nworker.postMessage([1, 2, 3, 4, 5]);\nworker.onmessage = function(e) {\n  console.log("Worker result:", e.data); // [2, 4, 6, 8, 10]\n};\n```',
                  
                  '**Performance & Best Practices:**\n• Debouncing: Limit function calls (search, resize events)\n• Throttling: Limit function execution rate\n• Request Deduplication: Avoid duplicate API calls\n• Lazy Loading: Load data only when needed\n• Memory Management: Clean up event listeners and timers\n• Monitoring: Track async operation performance\n\n**Practical Example:**\n```javascript\n// Debouncing utility\nfunction debounce(func, wait) {\n  let timeout;\n  return function executedFunction(...args) {\n    const later = () => {\n      clearTimeout(timeout);\n      func(...args);\n    };\n    clearTimeout(timeout);\n    timeout = setTimeout(later, wait);\n  };\n}\n\n// Throttling utility\nfunction throttle(func, limit) {\n  let inThrottle;\n  return function executedFunction(...args) {\n    if (!inThrottle) {\n      func.apply(this, args);\n      inThrottle = true;\n      setTimeout(() => inThrottle = false, limit);\n    }\n  };\n}\n\n// Request deduplication\nclass RequestDeduplicator {\n  constructor() {\n    this.pendingRequests = new Map();\n  }\n  \n  async request(key, requestFn) {\n    if (this.pendingRequests.has(key)) {\n      return this.pendingRequests.get(key);\n    }\n    \n    const promise = requestFn().finally(() => {\n      this.pendingRequests.delete(key);\n    });\n    \n    this.pendingRequests.set(key, promise);\n    return promise;\n  }\n}\n\n// Lazy loading\nclass LazyLoader {\n  constructor() {\n    this.observer = new IntersectionObserver(this.handleIntersection.bind(this));\n  }\n  \n  observe(element, loadFn) {\n    element.dataset.loadFn = loadFn.toString();\n    this.observer.observe(element);\n  }\n  \n  handleIntersection(entries) {\n    entries.forEach(entry => {\n      if (entry.isIntersecting) {\n        const loadFn = entry.target.dataset.loadFn;\n        if (loadFn) {\n          eval(loadFn)(); // In real app, use proper function reference\n          this.observer.unobserve(entry.target);\n        }\n      }\n    });\n  }\n}\n\n// Usage\nconst searchInput = document.querySelector("#search");\nconst debouncedSearch = debounce(async (query) => {\n  const results = await fetch(`/api/search?q=${query}`).then(r => r.json());\n  displayResults(results);\n}, 300);\n\nsearchInput.addEventListener("input", (e) => {\n  debouncedSearch(e.target.value);\n});\n```'
                ],
                visualAid: '/assets/images/teen-adult/exercises/async-javascript-guide.svg'
              },
              {
                id: 'javascript-demo',
                title: 'Interactive JavaScript Playground',
                content: 'Practice writing JavaScript code and see the results in real-time. Experiment with variables, functions, and DOM manipulation.',
                type: 'interactive',
                interactiveElement: 'javascript-demo'
              },
              {
                id: 'js-modern',
                title: 'Modern JavaScript Features',
                content: 'Learn ES6+ features that make JavaScript more powerful and easier to write, including modules, destructuring, and modern syntax.',
                type: 'concept',
                examples: [
                  '**ES6+ Syntax & Features:**\n• Arrow Functions: () => {} for concise function syntax\n• Template Literals: `Hello ${name}` for string interpolation\n• Destructuring: const {name, age} = person for extracting values\n• Spread Operator: ...array for copying and merging\n• Rest Parameters: function(...args) for variable arguments\n• Default Parameters: function(name = "Guest") for default values',
                  
                  '**Modules & Code Organization:**\n• ES6 Modules: import/export for modular code\n• Named Exports: export const name = "value"\n• Default Exports: export default function\n• Import Syntax: import {name} from "./module"\n• Dynamic Imports: import() for code splitting\n• Module Bundlers: Webpack, Rollup, Vite for building',
                  
                  '**Classes & Object-Oriented Programming:**\n• Class Syntax: class Person { constructor() {} }\n• Inheritance: extends keyword for class inheritance\n• Static Methods: static methods belong to class, not instances\n• Private Fields: #privateField for encapsulation\n• Getters/Setters: get name() and set name() for property access\n• Super Keyword: super() for calling parent class methods',
                  
                  '**Functional Programming with Arrays:**\n• map(): Transform each element in array\n• filter(): Create new array with filtered elements\n• reduce(): Reduce array to single value\n• forEach(): Execute function for each element\n• find()/findIndex(): Find first matching element\n• some()/every(): Test if elements meet condition\n• flat()/flatMap(): Flatten nested arrays',
                  
                  '**Object Manipulation & Utilities:**\n• Object.keys(): Get array of object property names\n• Object.values(): Get array of object property values\n• Object.entries(): Get array of [key, value] pairs\n• Object.assign(): Copy properties between objects\n• Object.freeze(): Prevent object modification\n• Object.seal(): Prevent adding/removing properties',
                  
                  '**Advanced Async Features:**\n• for-await-of: Iterate over async iterables\n• Async Generators: function* async generator functions\n• Top-level await: await outside functions (ES2022)\n• Promise.allSettled(): Wait for all promises to settle\n• AbortController: Cancel async operations\n• WeakRef: Weak references to objects',
                  
                  '**Modern Operators & Syntax:**\n• Optional Chaining: obj?.prop?.method() for safe access\n• Nullish Coalescing: value ?? defaultValue for null/undefined\n• Logical Assignment: ||=, &&=, ??= for conditional assignment\n• BigInt: Large integer support with n suffix\n• Private Class Fields: #privateField for encapsulation\n• Static Class Fields: static field = value',
                  
                  '**Performance & Optimization:**\n• Tree Shaking: Remove unused code during bundling\n• Code Splitting: Load code only when needed\n• Lazy Loading: Load modules on demand\n• Memoization: Cache function results for performance\n• WeakMap/WeakSet: Memory-efficient collections\n• Proxy: Intercept and customize object operations'
                ],
                visualAid: '/assets/images/teen-adult/exercises/modern-javascript-features.svg'
              },
              {
                id: 'js-architecture',
                title: 'JavaScript Architecture & Best Practices',
                content: 'Write maintainable, scalable JavaScript code using modern development practices and architectural patterns.',
                type: 'concept',
                examples: [
                  '**Code Organization & Structure:**\n• Modular Architecture: Separate concerns into focused modules\n• File Structure: Organize code by feature, not file type\n• Namespace Pattern: Avoid global namespace pollution\n• Barrel Exports: index.js files for clean imports\n• Configuration Management: Environment-specific settings\n• Constants: Centralized configuration and magic numbers',
                  
                  '**Design Patterns & Architecture:**\n• Module Pattern: Encapsulate code in self-contained modules\n• Observer Pattern: Event-driven communication between components\n• MVC/MVP/MVVM: Separate data, presentation, and logic\n• Factory Pattern: Create objects without specifying exact classes\n• Singleton Pattern: Ensure single instance of important objects\n• Strategy Pattern: Interchangeable algorithms and behaviors',
                  
                  '**Error Handling & Resilience:**\n• Error Boundaries: Catch and handle errors gracefully\n• Custom Error Types: Create specific error classes\n• Logging: Comprehensive error logging and monitoring\n• User Feedback: Clear error messages and recovery options\n• Fallback Strategies: Graceful degradation when features fail\n• Error Reporting: Track errors in production environments',
                  
                  '**Performance Optimization:**\n• Code Splitting: Load only necessary code for each page\n• Lazy Loading: Load resources only when needed\n• Memoization: Cache expensive function results\n• Debouncing/Throttling: Optimize event handler performance\n• Virtual Scrolling: Handle large datasets efficiently\n• Bundle Analysis: Identify and reduce bundle size',
                  
                  '**Testing & Quality Assurance:**\n• Unit Testing: Test individual functions and components\n• Integration Testing: Test component interactions\n• End-to-End Testing: Test complete user workflows\n• Test-Driven Development: Write tests before implementation\n• Mocking: Simulate dependencies for isolated testing\n• Coverage Reports: Ensure comprehensive test coverage',
                  
                  '**Build Tools & Development Workflow:**\n• Webpack/Vite: Module bundling and asset optimization\n• Babel: Transpile modern JavaScript for browser compatibility\n• ESLint/Prettier: Code linting and formatting\n• TypeScript: Static typing for better code quality\n• Hot Module Replacement: Fast development feedback\n• Source Maps: Debug original code in production',
                  
                  '**Security & Best Practices:**\n• XSS Prevention: Sanitize user input and escape output\n• CSRF Protection: Prevent cross-site request forgery\n• Input Validation: Validate and sanitize all user inputs\n• Content Security Policy: Restrict resource loading\n• Secure Dependencies: Keep packages updated and audited\n• Authentication: Implement secure user authentication',
                  
                  '**Documentation & Maintainability:**\n• JSDoc Comments: Document functions, classes, and modules\n• README Files: Project setup and usage instructions\n• API Documentation: Document public interfaces\n• Code Comments: Explain complex logic and business rules\n• Version Control: Use Git effectively with clear commit messages\n• Code Reviews: Peer review process for quality assurance'
                ]
              },
              {
                id: 'js-project',
                title: 'Build an Interactive Web Application',
                content: 'Apply all your JavaScript knowledge by creating a complete web application with modern features and best practices. This comprehensive project will demonstrate real-world development skills.',
                type: 'example',
                examples: [
                  '**Project Planning & Requirements:**\n• Define core features and user stories\n• Create wireframes and user flow diagrams\n• Choose technology stack (Vanilla JS, React, Vue, etc.)\n• Set up project timeline and milestones\n• Define success metrics and testing criteria',
                  
                  '**Architecture & File Structure:**\n• Organize code into logical modules and components\n• Implement separation of concerns (MVC, MVVM patterns)\n• Set up build tools (Webpack, Vite, or Parcel)\n• Configure development environment and linting\n• Create reusable utility functions and helpers',
                  
                  '**Core Feature Development:**\n• Implement user authentication and authorization\n• Build CRUD operations for data management\n• Add form validation and error handling\n• Create interactive UI components and animations\n• Implement routing and navigation between pages',
                  
                  '**API Integration & Data Management:**\n• Connect to REST APIs or GraphQL endpoints\n• Handle asynchronous data fetching with proper error handling\n• Implement caching strategies for better performance\n• Add loading states and user feedback\n• Manage application state with Redux, Context API, or similar',
                  
                  '**User Interface & Experience:**\n• Design responsive layouts that work on all devices\n• Implement accessibility features (ARIA labels, keyboard navigation)\n• Add smooth animations and micro-interactions\n• Create intuitive navigation and user flows\n• Optimize for performance and loading times',
                  
                  '**Advanced JavaScript Features:**\n• Use ES6+ features (async/await, destructuring, modules)\n• Implement design patterns (Observer, Factory, Singleton)\n• Add real-time features with WebSockets or Server-Sent Events\n• Create custom hooks or composables for reusable logic\n• Implement progressive web app (PWA) features',
                  
                  '**Testing & Quality Assurance:**\n• Write unit tests for individual functions and components\n• Create integration tests for user workflows\n• Implement end-to-end testing with tools like Cypress\n• Set up continuous integration and automated testing\n• Perform code reviews and refactoring for maintainability',
                  
                  '**Deployment & Production:**\n• Optimize code for production (minification, tree shaking)\n• Set up hosting on platforms like Netlify, Vercel, or AWS\n• Configure environment variables and secrets management\n• Implement monitoring and error tracking (Sentry, LogRocket)\n• Set up CI/CD pipeline for automated deployments'
                ],
                visualAid: '/assets/images/teen-adult/exercises/javascript-architecture-guide.svg'
              }
            ]
          },
          exercises: [
            {
              id: 'variables',
              question: 'How do you declare a variable that can change?',
              options: ['let name = "value"', 'const name = "value"', 'var name = "value"', 'variable name = "value"'],
              correctAnswer: 'let name = "value"',
              feedback: {
                correct: 'Right! "let" creates variables that can be reassigned!',
                incorrect: ['"let" for variables that change, "const" for constants!']
              },
              explanation: 'Modern JavaScript uses let and const for variable declaration.'
            },
            {
              id: 'functions',
              question: 'What makes code reusable in JavaScript?',
              options: ['Functions', 'Variables', 'Loops', 'Comments'],
              correctAnswer: 'Functions',
              feedback: {
                correct: 'Perfect! Functions let you reuse code throughout your program!',
                incorrect: ['Functions package code for reuse!']
              },
              explanation: 'Functions are fundamental building blocks of any program.'
            },
            {
              id: 'dom-manipulation',
              question: 'How do you select an element by ID "myButton"?',
              options: [
                'document.getElementById("myButton")',
                'document.getElement("myButton")',
                'getElementById("myButton")',
                'select("#myButton")'
              ],
              correctAnswer: 'document.getElementById("myButton")',
              feedback: {
                correct: 'Yes! The DOM API lets you interact with HTML elements!',
                incorrect: ['The document object provides methods to access HTML!']
              },
              explanation: 'DOM manipulation is how JavaScript interacts with web pages.'
            },
            {
              id: 'event-listeners',
              question: 'How do you run code when a button is clicked?',
              options: [
                'button.addEventListener("click", function)',
                'button.onClick(function)',
                'button.onPress(function)',
                'button.run(function)'
              ],
              correctAnswer: 'button.addEventListener("click", function)',
              feedback: {
                correct: 'Correct! Event listeners respond to user interactions!',
                incorrect: ['addEventListener is the modern way to handle events!']
              },
              explanation: 'Event-driven programming makes websites interactive.'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'html-mastery',
          title: 'HTML Foundations',
          description: 'Master HTML structure and semantics',
          modules: ['html-structure'],
          requiredScore: 80
        },
        {
          id: 'css-mastery',
          title: 'CSS Design',
          description: 'Create beautiful, responsive layouts',
          modules: ['css-design'],
          requiredScore: 80
        },
        {
          id: 'js-mastery',
          title: 'JavaScript Interactivity',
          description: 'Add dynamic features to your sites',
          modules: ['javascript-basics'],
          requiredScore: 85
        }
      ],
      finalProject: {
        title: 'Build Your Portfolio Website',
        description: 'Create a professional portfolio to showcase your projects',
        requirements: [
          'Responsive design that works on mobile and desktop',
          'Navigation menu with smooth scrolling',
          'Projects section with image gallery',
          'Contact form with validation',
          'Deploy to GitHub Pages or Netlify'
        ]
      }
    }
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    description: 'Design and build your first mobile app! Learn app design principles, user experience, and how to create apps that millions use daily.',
    ageGroup: 'teen-adult',
    duration: '3 hours',
    difficulty: 'intermediate',
    requiredScore: 80,
    prerequisites: ['web-development-basics'],
    skills: [
      {
        id: 'mobile-ui-design',
        name: 'Mobile UI Design',
        description: 'Create intuitive mobile interfaces',
        level: 3,
        category: 'mobile-development'
      },
      {
        id: 'app-architecture',
        name: 'App Architecture',
        description: 'Structure scalable mobile applications',
        level: 3,
        category: 'mobile-development'
      },
      {
        id: 'user-experience',
        name: 'User Experience',
        description: 'Design delightful user experiences',
        level: 3,
        category: 'mobile-development'
      }
    ],
    modules: [
      {
        id: 'mobile-design-principles',
        title: 'Mobile Design Principles',
        type: 'interactive',
        content: {
          theory: 'Mobile apps require different design thinking than websites. Learn principles that make apps feel native, intuitive, and delightful to use.\n\n**Mobile vs Web: Key Differences**\n\n**Screen Size:**\n• Mobile: 375-430px wide (tiny!)\n• Desktop: 1200-1920px wide\n• Design for thumbs, not mice!\n\n**The Thumb Zone:**\n```\nEasy to reach: Bottom 1/3 of screen\nOK to reach: Middle 1/3\nHard to reach: Top 1/3\n```\nPut important actions where thumbs naturally rest!\n\n**iOS vs Android Design:**\n• iOS: Back button top-left, tab bar bottom\n• Android: Back button bottom (system), nav drawer left\n• Design for BOTH or pick one platform first\n\n**Mobile-First Design Principles:**\n\n1. **Simplicity Wins**: Less is more on small screens\n2. **Touch Targets**: 44x44px minimum (fingertip size)\n3. **Clear Hierarchy**: Make important things obvious\n4. **Fast Loading**: 3 seconds or users leave\n5. **Offline Support**: Work without internet when possible\n\n**Common Patterns:**\n• **Tab Bar**: 3-5 main sections (Instagram, Twitter)\n• **Feed**: Infinite scroll (TikTok, Pinterest)\n• **Stories**: Full-screen swipe (Snapchat, Instagram)\n• **Pull to Refresh**: Update content (every app!)\n• **Swipe Actions**: Quick actions (Tinder, Gmail)\n\n**Micro-interactions:**\nSmall details that delight:\n• Button springs when tapped\n• Like animation (heart grows)\n• Loading skeleton screens\n• Smooth transitions between screens\n\n**Real Example:**\nInstagram\'s success secrets:\n• Fast load (shows cached content instantly)\n• Double-tap to like (so satisfying!)\n• Infinite scroll (addictive)\n• Stories at top (prime thumb zone)\n• Simple, focused interface\n\n**Your Assignment:**\nAnalyze 3 apps you use daily. What makes them feel good to use? Steal patterns shamelessly - good designers copy, great designers steal!',
          lesson: {
            title: 'Mobile Design Principles',
            description: 'Learn how to design mobile apps that feel native and intuitive',
            steps: [
              {
                id: 'concept-intro',
                title: 'Mobile vs Web Design',
                content: 'Mobile apps require different design thinking than websites. Learn principles that make apps feel native, intuitive, and delightful to use.',
                type: 'concept',
                examples: [
                  '**Screen Size & Constraints:**\n• Mobile: 375-430px wide (tiny compared to desktop!)\n• Desktop: 1200-1920px wide\n• Design for thumbs, not mice!\n• Every pixel counts - prioritize ruthlessly\n\n**Practical Example:**\n```css\n/* Mobile-first responsive design */\n.button {\n  min-height: 44px;  /* Touch target size */\n  min-width: 44px;\n  padding: 12px 16px;\n  font-size: 16px;   /* Prevents zoom on iOS */\n}\n\n@media (min-width: 768px) {\n  .button {\n    min-height: 36px;  /* Smaller on desktop */\n    padding: 8px 12px;\n  }\n}\n```',
                  
                  '**The Thumb Zone - Where Users Can Reach:**\n• Easy to reach: Bottom 1/3 of screen (prime real estate!)\n• OK to reach: Middle 1/3 (secondary actions)\n• Hard to reach: Top 1/3 (avoid important actions here)\n• One-handed usage is the norm, not exception\n\n**Practical Example:**\n```javascript\n// Position important actions in thumb zone\nconst importantActions = [\n  { name: "Send", position: "bottom-right" },    // Easy reach\n  { name: "Save", position: "bottom-left" },     // Easy reach\n  { name: "Settings", position: "top-right" },   // Hard reach\n  { name: "Help", position: "top-left" }         // Hard reach\n];\n\n// Instagram\'s success: Stories at top (thumb zone)\n// WhatsApp\'s success: Send button bottom-right\n// Uber\'s success: Request ride button bottom-center\n```',
                  
                  '**iOS vs Android Design Systems:**\n• iOS (Human Interface Guidelines): Clean, minimal, tab bar bottom\n• Android (Material Design): Colorful, elevation, navigation drawer\n• Design for BOTH or pick one platform first\n• Cross-platform frameworks: React Native, Flutter, Xamarin\n\n**Practical Example:**\n```javascript\n// Platform-specific navigation\nconst Navigation = {\n  iOS: {\n    type: "tab-bar",\n    position: "bottom",\n    style: "minimal",\n    maxTabs: 5\n  },\n  Android: {\n    type: "navigation-drawer",\n    position: "left",\n    style: "material",\n    elevation: 4\n  }\n};\n\n// React Native example\nimport { Platform } from \'react-native\';\n\nconst TabBar = Platform.select({\n  ios: () => <IOSTabBar />,\n  android: () => <AndroidTabBar />\n});\n```',
                  
                  '**Touch Targets & Accessibility:**\n• Minimum 44x44px for touch targets (Apple guidelines)\n• Minimum 48x48px for Android (Material Design)\n• Add padding between interactive elements\n• Consider users with motor disabilities\n• Test with actual fingers, not mouse cursors\n\n**Practical Example:**\n```css\n/* Proper touch target sizing */\n.touch-target {\n  min-height: 44px;\n  min-width: 44px;\n  padding: 8px;\n  margin: 4px;\n  border-radius: 8px;\n  background: #007AFF;\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n/* Avoid this - too small! */\n.bad-target {\n  height: 20px;\n  width: 20px;\n  /* Users will miss this! */\n}\n\n/* Good - includes visual feedback */\n.touch-target:active {\n  transform: scale(0.95);\n  opacity: 0.8;\n}\n```',
                  
                  '**Performance & Loading:**\n• 1 second: Users feel the system is responding\n• 3 seconds: Users start to lose focus\n• 5 seconds: Users abandon the app\n• Show loading states, skeleton screens\n• Cache content for offline use\n\n**Practical Example:**\n```javascript\n// Loading states and performance\nconst AppLoading = {\n  // Show skeleton while loading\n  renderSkeleton: () => (\n    <div className="skeleton">\n      <div className="skeleton-header" />\n      <div className="skeleton-content" />\n      <div className="skeleton-content" />\n    </div>\n  ),\n  \n  // Progressive loading\n  loadContent: async () => {\n    // Show cached content immediately\n    showCachedContent();\n    \n    // Load fresh content in background\n    const freshData = await fetchLatestData();\n    updateContent(freshData);\n  },\n  \n  // Offline support\n  handleOffline: () => {\n    showOfflineMessage();\n    enableOfflineFeatures();\n  }\n};\n```',
                  
                  '**Common Mobile Patterns:**\n• Tab Bar: 3-5 main sections (Instagram, Twitter)\n• Feed: Infinite scroll (TikTok, Pinterest)\n• Stories: Full-screen swipe (Snapchat, Instagram)\n• Pull to Refresh: Update content (every app!)\n• Swipe Actions: Quick actions (Tinder, Gmail)\n• Bottom Sheets: Modal content from bottom\n\n**Practical Example:**\n```javascript\n// Common mobile patterns implementation\nconst MobilePatterns = {\n  // Tab Bar Navigation\n  tabBar: {\n    tabs: [\'Home\', \'Search\', \'Create\', \'Activity\', \'Profile\'],\n    activeTab: \'Home\',\n    position: \'bottom\'\n  },\n  \n  // Infinite Scroll\n  infiniteScroll: {\n    loadMore: () => fetchNextPage(),\n    threshold: 200, // pixels from bottom\n    loading: false\n  },\n  \n  // Pull to Refresh\n  pullToRefresh: {\n    onRefresh: () => fetchLatestData(),\n    refreshing: false,\n    threshold: 60 // pixels to trigger\n  },\n  \n  // Swipe Actions\n  swipeActions: {\n    left: { action: \'delete\', color: \'red\' },\n    right: { action: \'archive\', color: \'blue\' }\n  }\n};\n```'
                ],
                visualAid: '/assets/images/teen-adult/exercises/mobile-design-principles.svg'
              },
              {
                id: 'interactive-demo',
                title: 'Design Your App',
                content: 'Practice creating mobile app interfaces and user flows. Experiment with different layouts, navigation patterns, and touch interactions.',
                type: 'interactive',
                interactiveElement: 'mobile-design-demo'
              },
              {
                id: 'gestures-interactions',
                title: 'Gestures & Interactions',
                content: 'Master the art of natural touch interactions. Learn how to implement gestures that feel intuitive and responsive.',
                type: 'concept',
                examples: [
                  '**Essential Touch Gestures:**\n• **Tap**: Single touch for selection and activation\n• **Double Tap**: Quick double touch for zoom or special actions\n• **Long Press**: Hold for 0.5+ seconds for context menus\n• **Swipe**: Drag finger across screen for navigation\n• **Pinch**: Two-finger gesture for zoom in/out\n• **Pull to Refresh**: Pull down to update content\n\n**Implementation Examples:**\n```javascript\n// Touch gesture handling\nconst GestureHandler = {\n  // Single tap\n  onTap: (element, callback) => {\n    element.addEventListener(\'click\', callback);\n  },\n  \n  // Double tap\n  onDoubleTap: (element, callback) => {\n    let lastTap = 0;\n    element.addEventListener(\'click\', (e) => {\n      const currentTime = Date.now();\n      if (currentTime - lastTap < 300) {\n        callback(e);\n      }\n      lastTap = currentTime;\n    });\n  },\n  \n  // Long press\n  onLongPress: (element, callback) => {\n    let pressTimer;\n    element.addEventListener(\'touchstart\', () => {\n      pressTimer = setTimeout(callback, 500);\n    });\n    element.addEventListener(\'touchend\', () => {\n      clearTimeout(pressTimer);\n    });\n  }\n};\n```',
                  
                  '**Swipe Gestures for Navigation:**\n• **Swipe Left/Right**: Navigate between pages or items\n• **Swipe Up/Down**: Scroll content or reveal actions\n• **Edge Swipes**: System gestures (back, home, recent apps)\n• **Multi-directional**: Complex gestures for advanced interactions\n\n**Swipe Implementation:**\n```javascript\n// Swipe gesture detection\nclass SwipeDetector {\n  constructor(element) {\n    this.element = element;\n    this.startX = 0;\n    this.startY = 0;\n    this.endX = 0;\n    this.endY = 0;\n    this.threshold = 50; // minimum distance for swipe\n    \n    this.init();\n  }\n  \n  init() {\n    this.element.addEventListener(\'touchstart\', (e) => {\n      this.startX = e.touches[0].clientX;\n      this.startY = e.touches[0].clientY;\n    });\n    \n    this.element.addEventListener(\'touchend\', (e) => {\n      this.endX = e.changedTouches[0].clientX;\n      this.endY = e.changedTouches[0].clientY;\n      this.handleSwipe();\n    });\n  }\n  \n  handleSwipe() {\n    const deltaX = this.endX - this.startX;\n    const deltaY = this.endY - this.startY;\n    \n    if (Math.abs(deltaX) > Math.abs(deltaY)) {\n      // Horizontal swipe\n      if (Math.abs(deltaX) > this.threshold) {\n        if (deltaX > 0) {\n          this.onSwipeRight();\n        } else {\n          this.onSwipeLeft();\n        }\n      }\n    } else {\n      // Vertical swipe\n      if (Math.abs(deltaY) > this.threshold) {\n        if (deltaY > 0) {\n          this.onSwipeDown();\n        } else {\n          this.onSwipeUp();\n        }\n      }\n    }\n  }\n  \n  onSwipeLeft() { console.log(\'Swipe Left\'); }\n  onSwipeRight() { console.log(\'Swipe Right\'); }\n  onSwipeUp() { console.log(\'Swipe Up\'); }\n  onSwipeDown() { console.log(\'Swipe Down\'); }\n}\n```',
                  
                  '**Pull to Refresh Pattern:**\n• **Visual Feedback**: Show loading indicator when pulling\n• **Threshold**: Require minimum pull distance to trigger\n• **Haptic Feedback**: Vibration when refresh is triggered\n• **Smooth Animation**: Elastic pull-back animation\n\n**Pull to Refresh Implementation:**\n```javascript\n// Pull to refresh functionality\nclass PullToRefresh {\n  constructor(container, onRefresh) {\n    this.container = container;\n    this.onRefresh = onRefresh;\n    this.startY = 0;\n    this.currentY = 0;\n    this.isRefreshing = false;\n    this.threshold = 60;\n    \n    this.init();\n  }\n  \n  init() {\n    this.container.addEventListener(\'touchstart\', (e) => {\n      if (this.container.scrollTop === 0) {\n        this.startY = e.touches[0].clientY;\n      }\n    });\n    \n    this.container.addEventListener(\'touchmove\', (e) => {\n      if (this.container.scrollTop === 0 && !this.isRefreshing) {\n        this.currentY = e.touches[0].clientY;\n        const pullDistance = this.currentY - this.startY;\n        \n        if (pullDistance > 0) {\n          e.preventDefault();\n          this.updatePullIndicator(pullDistance);\n        }\n      }\n    });\n    \n    this.container.addEventListener(\'touchend\', () => {\n      const pullDistance = this.currentY - this.startY;\n      if (pullDistance > this.threshold && !this.isRefreshing) {\n        this.triggerRefresh();\n      } else {\n        this.resetPullIndicator();\n      }\n    });\n  }\n  \n  updatePullIndicator(distance) {\n    // Update visual indicator based on pull distance\n    const progress = Math.min(distance / this.threshold, 1);\n    this.container.style.transform = `translateY(${distance * 0.5}px)`;\n  }\n  \n  triggerRefresh() {\n    this.isRefreshing = true;\n    this.container.style.transform = \'translateY(60px)\';\n    \n    // Haptic feedback\n    if (navigator.vibrate) {\n      navigator.vibrate(50);\n    }\n    \n    this.onRefresh().finally(() => {\n      this.resetPullIndicator();\n      this.isRefreshing = false;\n    });\n  }\n  \n  resetPullIndicator() {\n    this.container.style.transform = \'translateY(0)\';\n  }\n}\n```',
                  
                  '**Advanced Gesture Patterns:**\n• **Multi-touch**: Pinch, rotate, multi-finger gestures\n• **Gesture Sequences**: Complex combinations of gestures\n• **Contextual Gestures**: Different gestures for different states\n• **Accessibility**: Alternative input methods for gestures\n\n**Advanced Gesture Implementation:**\n```javascript\n// Multi-touch gesture handling\nclass MultiTouchHandler {\n  constructor(element) {\n    this.element = element;\n    this.touches = new Map();\n    this.init();\n  }\n  \n  init() {\n    this.element.addEventListener(\'touchstart\', (e) => {\n      Array.from(e.touches).forEach(touch => {\n        this.touches.set(touch.identifier, {\n          startX: touch.clientX,\n          startY: touch.clientY,\n          currentX: touch.clientX,\n          currentY: touch.clientY\n        });\n      });\n      \n      if (this.touches.size === 2) {\n        this.onPinchStart();\n      }\n    });\n    \n    this.element.addEventListener(\'touchmove\', (e) => {\n      Array.from(e.touches).forEach(touch => {\n        const touchData = this.touches.get(touch.identifier);\n        if (touchData) {\n          touchData.currentX = touch.clientX;\n          touchData.currentY = touch.clientY;\n        }\n      });\n      \n      if (this.touches.size === 2) {\n        this.onPinchMove();\n      }\n    });\n    \n    this.element.addEventListener(\'touchend\', (e) => {\n      Array.from(e.changedTouches).forEach(touch => {\n        this.touches.delete(touch.identifier);\n      });\n      \n      if (this.touches.size < 2) {\n        this.onPinchEnd();\n      }\n    });\n  }\n  \n  onPinchStart() {\n    const touches = Array.from(this.touches.values());\n    this.initialDistance = this.getDistance(touches[0], touches[1]);\n    this.initialScale = 1;\n  }\n  \n  onPinchMove() {\n    const touches = Array.from(this.touches.values());\n    const currentDistance = this.getDistance(touches[0], touches[1]);\n    const scale = currentDistance / this.initialDistance;\n    \n    this.onScale(scale);\n  }\n  \n  onPinchEnd() {\n    // Handle pinch end\n  }\n  \n  getDistance(touch1, touch2) {\n    const dx = touch1.currentX - touch2.currentX;\n    const dy = touch1.currentY - touch2.currentY;\n    return Math.sqrt(dx * dx + dy * dy);\n  }\n  \n  onScale(scale) {\n    // Handle scale change\n    console.log(\'Scale:\', scale);\n  }\n}\n```'
                ],
                visualAid: '/assets/images/teen-adult/exercises/mobile-gestures-interactions.svg'
              },
              {
                id: 'real-world-example',
                title: 'Analyze Popular Apps',
                content: 'See how successful apps use these principles to create great user experiences. Learn from the best and apply their patterns to your own designs.',
                type: 'example',
                examples: [
                  '**Instagram - Master of Mobile UX:**\n• **Bottom Tab Navigation**: 5 main sections easily accessible\n• **Stories at Top**: Prime thumb zone for daily engagement\n• **Double-tap to Like**: Intuitive gesture, no button needed\n• **Infinite Scroll**: Addictive content consumption\n• **Swipe Navigation**: Stories, DMs, camera access\n• **Fast Loading**: Cached content shows instantly\n\n**Key Success Factors:**\n```javascript\n// Instagram\'s navigation structure\nconst instagramNavigation = {\n  tabs: [\'Home\', \'Search\', \'Reels\', \'Shop\', \'Profile\'],\n  stories: { position: \'top\', swipeable: true },\n  gestures: {\n    doubleTap: \'like\',\n    swipeUp: \'stories\',\n    swipeLeft: \'next_post\'\n  },\n  performance: {\n    cacheImages: true,\n    lazyLoad: true,\n    preloadNext: true\n  }\n};\n```',
                  
                  '**WhatsApp - Communication Excellence:**\n• **Large Touch Targets**: Easy to tap while walking\n• **Send Button Bottom-Right**: Perfect thumb zone placement\n• **Voice Messages**: Hold to record, release to send\n• **Status Updates**: Stories-like feature for engagement\n• **Group Management**: Simple, intuitive controls\n• **Offline Support**: Messages sync when reconnected\n\n**Design Patterns:**\n```javascript\n// WhatsApp\'s interaction patterns\nconst whatsappPatterns = {\n  messaging: {\n    sendButton: { position: \'bottom-right\', size: \'44px\' },\n    voiceMessage: { gesture: \'long-press\', feedback: \'haptic\' },\n    typing: { indicator: \'real-time\', animation: \'dots\' }\n  },\n  navigation: {\n    primary: \'chat-list\',\n    secondary: \'calls\',\n    tertiary: \'status\',\n    settings: \'hamburger-menu\'\n  },\n  accessibility: {\n    largeText: true,\n    voiceOver: true,\n    highContrast: true\n  }\n};\n```',
                  
                  '**Uber - Task-Oriented Design:**\n• **Clear Hierarchy**: "Where to?" is the main action\n• **Map-First Interface**: Location context is primary\n• **One-Tap Actions**: Request ride, cancel, rate\n• **Real-time Updates**: Driver location, ETA, pricing\n• **Safety Features**: Share trip, emergency button\n• **Offline Maps**: Works without internet\n\n**UX Principles:**\n```javascript\n// Uber\'s task-oriented design\nconst uberDesign = {\n  primaryAction: {\n    text: "Where to?",\n    position: "center-top",\n    size: "large",\n    color: "primary"\n  },\n  secondaryActions: [\n    { name: "Home", position: "bottom-left" },\n    { name: "Work", position: "bottom-center" },\n    { name: "Menu", position: "top-left" }\n  ],\n  realTimeFeatures: {\n    driverLocation: true,\n    eta: true,\n    pricing: true,\n    notifications: true\n  }\n};\n```',
                  
                  '**TikTok - Engagement Mastery:**\n• **Full-Screen Content**: Immersive experience\n• **Swipe Navigation**: Up for next, down for comments\n• **Auto-Play**: No user action required\n• **Thumb-Friendly**: All controls in easy reach\n• **Algorithm-Driven**: Personalized content feed\n• **Creator Tools**: Easy content creation\n\n**Engagement Patterns:**\n```javascript\n// TikTok\'s engagement design\nconst tiktokEngagement = {\n  navigation: {\n    swipeUp: \'next_video\',\n    swipeDown: \'comments\',\n    tap: \'pause/play\',\n    doubleTap: \'like\'\n  },\n  controls: {\n    like: { position: \'right-center\', size: \'large\' },\n    comment: { position: \'right-bottom\', size: \'medium\' },\n    share: { position: \'right-bottom\', size: \'medium\' }\n  },\n  content: {\n    autoplay: true,\n    loop: true,\n    sound: \'on-by-default\'\n  }\n};\n```',
                  
                  '**Spotify - Music Discovery:**\n• **Bottom Tab Navigation**: Home, Search, Library, Premium\n• **Card-Based Design**: Easy to browse and discover\n• **Gesture Controls**: Swipe to like, long-press for options\n• **Offline Mode**: Download for offline listening\n• **Social Features**: Share, follow, collaborative playlists\n• **Personalization**: Daily mixes, recommendations\n\n**Music App Patterns:**\n```javascript\n// Spotify\'s music interface design\nconst spotifyDesign = {\n  navigation: {\n    tabs: [\'Home\', \'Search\', \'Your Library\'],\n    player: { position: \'bottom\', persistent: true }\n  },\n  discovery: {\n    cards: { layout: \'grid\', swipeable: true },\n    recommendations: { algorithm: \'collaborative-filtering\' },\n    playlists: { curated: true, user-generated: true }\n  },\n  playback: {\n    controls: [\'previous\', \'play/pause\', \'next\'],\n    gestures: {\n      swipeLeft: \'next\',\n      swipeRight: \'previous\',\n      doubleTap: \'like\'\n    }\n  }\n};\n```',
                  
                  '**Common Patterns Across All Apps:**\n• **Tab Bar Navigation**: 3-5 main sections at bottom\n• **Pull to Refresh**: Universal gesture for updating content\n• **Swipe Actions**: Quick actions without opening menus\n• **Loading States**: Skeleton screens, progress indicators\n• **Offline Support**: Cached content, offline modes\n• **Accessibility**: VoiceOver, large text, high contrast\n\n**Implementation Guide:**\n```javascript\n// Universal mobile patterns\nconst universalPatterns = {\n  navigation: {\n    tabBar: {\n      maxTabs: 5,\n      position: \'bottom\',\n      icons: \'system-icons\',\n      labels: \'short-and-clear\'\n    },\n    hamburger: {\n      position: \'top-left\',\n      use: \'secondary-navigation\',\n      avoid: \'primary-actions\'\n    }\n  },\n  gestures: {\n    pullToRefresh: { threshold: 60, feedback: \'haptic\' },\n    swipeActions: { threshold: 100, reveal: \'smooth\' },\n    longPress: { duration: 500, feedback: \'visual+haptic\' }\n  },\n  performance: {\n    loading: { skeleton: true, progressive: true },\n    caching: { images: true, data: true },\n    offline: { graceful: true, indicators: true }\n  }\n};\n```'
                ],
                visualAid: '/assets/images/teen-adult/exercises/mobile-navigation-patterns.svg'
              }
            ]
          },
          exercises: [
            {
              id: 'touch-targets',
              question: 'What is the minimum recommended touch target size for mobile buttons?',
              options: ['44x44 pixels', '20x20 pixels', '100x100 pixels', '10x10 pixels'],
              correctAnswer: '44x44 pixels',
              feedback: {
                correct: 'Perfect! 44x44 pixels ensures buttons are easy to tap with fingers!',
                incorrect: ['Think about the size of a fingertip - buttons need to be large enough!']
              },
              explanation: 'Apple and Google both recommend at least 44x44 pixels for touch targets to prevent mis-taps.'
            },
            {
              id: 'navigation-patterns',
              question: 'Which navigation pattern is best for apps with 5+ main sections?',
              options: ['Tab bar at bottom', 'Hamburger menu', 'Top navigation', 'Gesture only'],
              correctAnswer: 'Tab bar at bottom',
              feedback: {
                correct: 'Yes! Tab bars make primary navigation instantly accessible!',
                incorrect: ['Consider what users can reach easily with their thumbs!']
              },
              explanation: 'Bottom tab bars are most ergonomic and keep key features one tap away.'
            },
            {
              id: 'mobile-first',
              question: 'Why design for mobile first?',
              options: [
                'Forces focus on essential features',
                'Mobile is easier to design',
                'Desktops are outdated',
                'Apps load faster'
              ],
              correctAnswer: 'Forces focus on essential features',
              feedback: {
                correct: 'Exactly! Mobile constraints force you to prioritize what matters most!',
                incorrect: ['Mobile-first design makes you think carefully about priorities!']
              },
              explanation: 'Designing for the smallest screen first ensures a focused, essential experience.'
            },
            {
              id: 'loading-states',
              question: 'What should users see while content is loading?',
              options: [
                'Skeleton screens or progress indicators',
                'Blank white screen',
                'Error message',
                'Spinning wheel only'
              ],
              correctAnswer: 'Skeleton screens or progress indicators',
              feedback: {
                correct: 'Perfect! Skeleton screens make apps feel faster and more responsive!',
                incorrect: ['Users need feedback that something is happening!']
              },
              explanation: 'Good loading states reduce perceived wait time and keep users engaged.'
            }
          ]
        }
      },
      {
        id: 'app-development-basics',
        title: 'Building Your First App',
        type: 'interactive',
        content: {
          theory: 'Modern app development uses frameworks like React Native or Flutter to build for both iOS and Android simultaneously.',
          lesson: {
            title: 'Building Your First App',
            description: 'Learn the fundamentals of mobile app development from concept to deployment',
            steps: [
              {
                id: 'concept-intro',
                title: 'What is App Development?',
                content: 'Mobile app development is the process of creating software applications that run on mobile devices like smartphones and tablets. Modern development uses frameworks that let you build once and deploy everywhere.',
                type: 'concept',
                examples: [
                  '**Mobile App Development Overview:**\n• **Native Apps**: Built specifically for iOS (Swift) or Android (Kotlin)\n• **Cross-Platform**: One codebase for multiple platforms (React Native, Flutter)\n• **Hybrid Apps**: Web technologies wrapped in native containers\n• **Progressive Web Apps (PWAs)**: Web apps that behave like native apps\n\n**Development Approaches:**\n```javascript\n// Native iOS (Swift)\nimport UIKit\n\nclass ViewController: UIViewController {\n    override func viewDidLoad() {\n        super.viewDidLoad()\n        // iOS-specific code\n    }\n}\n\n// Native Android (Kotlin)\nclass MainActivity : AppCompatActivity() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        // Android-specific code\n    }\n}\n\n// Cross-Platform (React Native)\nimport React from \'react\';\nimport { View, Text } from \'react-native\';\n\nexport default function App() {\n    return (\n        <View>\n            <Text>Hello World!</Text>\n        </View>\n    );\n}\n```',
                  
                  '**Cross-Platform Frameworks Comparison:**\n• **React Native**: JavaScript, large community, Facebook backing\n• **Flutter**: Dart language, excellent performance, Google backing\n• **Xamarin**: C# language, enterprise-focused, Microsoft backing\n• **Ionic**: Web technologies, hybrid approach, extensive plugins\n\n**Framework Selection Guide:**\n```javascript\n// Choose React Native if:\nconst reactNativeGoodFor = {\n    team: \'JavaScript developers\',\n    budget: \'Limited\',\n    timeline: \'Fast development\',\n    features: \'Standard mobile features\',\n    community: \'Large ecosystem needed\'\n};\n\n// Choose Flutter if:\nconst flutterGoodFor = {\n    team: \'Willing to learn Dart\',\n    budget: \'Medium\',\n    timeline: \'Performance critical\',\n    features: \'Custom UI designs\',\n    community: \'Growing ecosystem OK\'\n};\n\n// Choose Native if:\nconst nativeGoodFor = {\n    team: \'Platform specialists\',\n    budget: \'High\',\n    timeline: \'Performance critical\',\n    features: \'Platform-specific features\',\n    community: \'Full platform access needed\'\n};\n```',
                  
                  '**App Development Lifecycle:**\n• **Planning**: Define requirements, target audience, features\n• **Design**: Wireframes, mockups, user experience design\n• **Development**: Code implementation, feature building\n• **Testing**: Unit tests, integration tests, user testing\n• **Deployment**: App store submission, release management\n• **Maintenance**: Bug fixes, updates, feature additions\n\n**Development Process Example:**\n```javascript\n// 1. Project Setup\nnpx react-native init MyApp\ncd MyApp\n\n// 2. Install Dependencies\nnpm install @react-navigation/native\nnpm install react-native-screens\n\n// 3. Create Components\n// components/Button.js\nimport React from \'react\';\nimport { TouchableOpacity, Text, StyleSheet } from \'react-native\';\n\nexport default function Button({ title, onPress }) {\n    return (\n        <TouchableOpacity style={styles.button} onPress={onPress}>\n            <Text style={styles.text}>{title}</Text>\n        </TouchableOpacity>\n    );\n}\n\nconst styles = StyleSheet.create({\n    button: {\n        backgroundColor: \'#007AFF\',\n        padding: 12,\n        borderRadius: 8,\n        alignItems: \'center\'\n    },\n    text: {\n        color: \'white\',\n        fontSize: 16,\n        fontWeight: \'bold\'\n    }\n});\n\n// 4. Build and Test\nnpx react-native run-ios\nnpx react-native run-android\n```',
                  
                  '**Key Development Concepts:**\n• **Components**: Reusable UI building blocks\n• **State Management**: Handling data that changes over time\n• **Navigation**: Moving between different screens\n• **APIs**: Connecting to backend services\n• **Storage**: Saving data locally on device\n• **Performance**: Optimizing for smooth user experience\n\n**Essential App Features:**\n```javascript\n// State Management Example\nimport React, { useState, useEffect } from \'react\';\nimport { View, Text, FlatList } from \'react-native\';\n\nexport default function TodoApp() {\n    const [todos, setTodos] = useState([]);\n    const [loading, setLoading] = useState(true);\n    \n    useEffect(() => {\n        // Load todos from API\n        fetchTodos();\n    }, []);\n    \n    const fetchTodos = async () => {\n        try {\n            const response = await fetch(\'https://api.example.com/todos\');\n            const data = await response.json();\n            setTodos(data);\n        } catch (error) {\n            console.error(\'Error fetching todos:\', error);\n        } finally {\n            setLoading(false);\n        }\n    };\n    \n    return (\n        <View>\n            {loading ? (\n                <Text>Loading...</Text>\n            ) : (\n                <FlatList\n                    data={todos}\n                    keyExtractor={(item) => item.id.toString()}\n                    renderItem={({ item }) => (\n                        <Text>{item.title}</Text>\n                    )}\n                />\n            )}\n        </View>\n    );\n}\n```'
                ],
                visualAid: '/assets/images/teen-adult/exercises/app-development-process.svg'
              },
              {
                id: 'components-demo',
                title: 'Understanding Components',
                content: 'Components are the building blocks of modern apps. Think of them like LEGO pieces - reusable, modular, and easy to combine.',
                type: 'example',
                examples: [
                  '**Component Architecture:**\n• **Atomic Design**: Atoms → Molecules → Organisms → Templates → Pages\n• **Reusability**: Write once, use everywhere\n• **Props**: Data passed down from parent components\n• **State**: Internal data that can change\n• **Lifecycle**: Mount, update, unmount phases\n\n**Component Examples:**\n```javascript\n// 1. Button Component (Atom)\nimport React from \'react\';\nimport { TouchableOpacity, Text, StyleSheet } from \'react-native\';\n\nexport default function Button({ title, onPress, variant = \'primary\' }) {\n    return (\n        <TouchableOpacity \n            style={[styles.button, styles[variant]]} \n            onPress={onPress}\n        >\n            <Text style={[styles.text, styles[`${variant}Text`]]}>\n                {title}\n            </Text>\n        </TouchableOpacity>\n    );\n}\n\nconst styles = StyleSheet.create({\n    button: {\n        padding: 12,\n        borderRadius: 8,\n        alignItems: \'center\',\n        minWidth: 100\n    },\n    primary: {\n        backgroundColor: \'#007AFF\'\n    },\n    secondary: {\n        backgroundColor: \'#F2F2F7\',\n        borderWidth: 1,\n        borderColor: \'#007AFF\'\n    },\n    text: {\n        fontSize: 16,\n        fontWeight: \'600\'\n    },\n    primaryText: {\n        color: \'white\'\n    },\n    secondaryText: {\n        color: \'#007AFF\'\n    }\n});\n```',
                  
                  '**Card Component (Molecule):**\n```javascript\n// 2. Card Component\nimport React from \'react\';\nimport { View, Text, Image, StyleSheet } from \'react-native\';\n\nexport default function Card({ title, subtitle, image, onPress }) {\n    return (\n        <TouchableOpacity style={styles.card} onPress={onPress}>\n            {image && (\n                <Image source={{ uri: image }} style={styles.image} />\n            )}\n            <View style={styles.content}>\n                <Text style={styles.title}>{title}</Text>\n                {subtitle && (\n                    <Text style={styles.subtitle}>{subtitle}</Text>\n                )}\n            </View>\n        </TouchableOpacity>\n    );\n}\n\nconst styles = StyleSheet.create({\n    card: {\n        backgroundColor: \'white\',\n        borderRadius: 12,\n        margin: 8,\n        shadowColor: \'#000\',\n        shadowOffset: { width: 0, height: 2 },\n        shadowOpacity: 0.1,\n        shadowRadius: 4,\n        elevation: 3\n    },\n    image: {\n        width: \'100%\',\n        height: 200,\n        borderTopLeftRadius: 12,\n        borderTopRightRadius: 12\n    },\n    content: {\n        padding: 16\n    },\n    title: {\n        fontSize: 18,\n        fontWeight: \'bold\',\n        marginBottom: 4\n    },\n    subtitle: {\n        fontSize: 14,\n        color: \'#666\'\n    }\n});\n```',
                  
                  '**List Component (Organism):**\n```javascript\n// 3. List Component with State Management\nimport React, { useState, useEffect } from \'react\';\nimport { View, FlatList, StyleSheet, RefreshControl } from \'react-native\';\nimport Card from \'./Card\';\n\nexport default function ProductList() {\n    const [products, setProducts] = useState([]);\n    const [loading, setLoading] = useState(true);\n    const [refreshing, setRefreshing] = useState(false);\n    \n    useEffect(() => {\n        loadProducts();\n    }, []);\n    \n    const loadProducts = async () => {\n        try {\n            const response = await fetch(\'https://api.example.com/products\');\n            const data = await response.json();\n            setProducts(data);\n        } catch (error) {\n            console.error(\'Error loading products:\', error);\n        } finally {\n            setLoading(false);\n        }\n    };\n    \n    const onRefresh = async () => {\n        setRefreshing(true);\n        await loadProducts();\n        setRefreshing(false);\n    };\n    \n    const renderProduct = ({ item }) => (\n        <Card\n            title={item.name}\n            subtitle={item.price}\n            image={item.image}\n            onPress={() => console.log(\'Product selected:\', item.id)}\n        />\n    );\n    \n    return (\n        <View style={styles.container}>\n            <FlatList\n                data={products}\n                renderItem={renderProduct}\n                keyExtractor={(item) => item.id.toString()}\n                refreshControl={\n                    <RefreshControl\n                        refreshing={refreshing}\n                        onRefresh={onRefresh}\n                    />\n                }\n                numColumns={2}\n                contentContainerStyle={styles.list}\n            />\n        </View>\n    );\n}\n\nconst styles = StyleSheet.create({\n    container: {\n        flex: 1,\n        backgroundColor: \'#F2F2F7\'\n    },\n    list: {\n        padding: 8\n    }\n});\n```',
                  
                  '**Component Best Practices:**\n• **Single Responsibility**: Each component should do one thing well\n• **Props Validation**: Use PropTypes or TypeScript for type safety\n• **Performance**: Use React.memo() for expensive components\n• **Accessibility**: Add proper labels and roles\n• **Testing**: Write unit tests for component behavior\n\n**Component Composition Example:**\n```javascript\n// 4. Screen Component (Template)\nimport React from \'react\';\nimport { View, StyleSheet, SafeAreaView } from \'react-native\';\nimport Header from \'./Header\';\nimport ProductList from \'./ProductList\';\nimport Button from \'./Button\';\n\nexport default function HomeScreen({ navigation }) {\n    const handleAddProduct = () => {\n        navigation.navigate(\'AddProduct\');\n    };\n    \n    return (\n        <SafeAreaView style={styles.container}>\n            <Header title="My Store" />\n            <ProductList />\n            <View style={styles.footer}>\n                <Button\n                    title="Add Product"\n                    onPress={handleAddProduct}\n                    variant="primary"\n                />\n            </View>\n        </SafeAreaView>\n    );\n}\n\nconst styles = StyleSheet.create({\n    container: {\n        flex: 1,\n        backgroundColor: \'white\'\n    },\n    footer: {\n        padding: 16,\n        borderTopWidth: 1,\n        borderTopColor: \'#E5E5EA\'\n    }\n});\n```'
                ],
                visualAid: '/assets/images/teen-adult/exercises/mobile-app-architecture.svg'
              },
              {
                id: 'interactive-demo',
                title: 'See It in Action',
                content: 'Let\'s explore how components work together to create a functional app.',
                type: 'interactive',
                interactiveElement: 'mobile-design-demo'
              },
              {
                id: 'development-process',
                title: 'The Development Process',
                content: 'Building an app follows a structured process: Design → Code → Test → Deploy. Each step is crucial for success.',
                type: 'visual',
                examples: [
                  '**1. Planning & Design Phase:**\n• **Requirements Gathering**: Define features, target audience, platforms\n• **User Research**: Understand user needs and pain points\n• **Wireframing**: Create low-fidelity layouts and user flows\n• **Prototyping**: Build interactive mockups for testing\n• **UI/UX Design**: Create high-fidelity designs with branding\n\n**Design Tools & Process:**\n```javascript\n// Design System Example\nconst designSystem = {\n    colors: {\n        primary: \'#007AFF\',\n        secondary: \'#F2F2F7\',\n        success: \'#34C759\',\n        warning: \'#FF9500\',\n        error: \'#FF3B30\'\n    },\n    typography: {\n        h1: { fontSize: 32, fontWeight: \'bold\' },\n        h2: { fontSize: 24, fontWeight: \'bold\' },\n        body: { fontSize: 16, fontWeight: \'normal\' },\n        caption: { fontSize: 12, fontWeight: \'normal\' }\n    },\n    spacing: {\n        xs: 4, sm: 8, md: 16, lg: 24, xl: 32\n    },\n    borderRadius: {\n        sm: 4, md: 8, lg: 12, xl: 16\n    }\n};\n\n// Popular Design Tools:\n// - Figma: Collaborative design\n// - Sketch: Mac-only design tool\n// - Adobe XD: Cross-platform design\n// - InVision: Prototyping and collaboration\n```',
                  
                  '**2. Development Phase:**\n• **Environment Setup**: Install SDKs, development tools, emulators\n• **Project Structure**: Organize code, assets, and configurations\n• **Component Development**: Build reusable UI components\n• **Feature Implementation**: Add functionality and business logic\n• **API Integration**: Connect to backend services and databases\n\n**Development Setup Example:**\n```bash\n# React Native Project Setup\nnpx react-native init MyApp\ncd MyApp\n\n# Install essential dependencies\nnpm install @react-navigation/native @react-navigation/stack\nnpm install react-native-screens react-native-safe-area-context\nnpm install @react-native-async-storage/async-storage\nnpm install react-native-vector-icons\n\n# iOS setup (macOS only)\ncd ios && pod install && cd ..\n\n# Run the app\nnpx react-native run-ios\nnpx react-native run-android\n\n# Development tools\nnpm install --save-dev @types/react @types/react-native\nnpm install --save-dev eslint prettier\n```',
                  
                  '**3. Testing Phase:**\n• **Unit Testing**: Test individual components and functions\n• **Integration Testing**: Test component interactions\n• **End-to-End Testing**: Test complete user workflows\n• **Device Testing**: Test on real devices and different screen sizes\n• **Performance Testing**: Optimize for speed and memory usage\n\n**Testing Implementation:**\n```javascript\n// Unit Test Example (Jest + React Native Testing Library)\nimport React from \'react\';\nimport { render, fireEvent } from \'@testing-library/react-native\';\nimport Button from \'../Button\';\n\ndescribe(\'Button Component\', () => {\n    it(\'renders correctly\', () => {\n        const { getByText } = render(\n            <Button title="Test Button" onPress={() => {}} />\n        );\n        expect(getByText(\'Test Button\')).toBeTruthy();\n    });\n    \n    it(\'calls onPress when pressed\', () => {\n        const mockOnPress = jest.fn();\n        const { getByText } = render(\n            <Button title="Test Button" onPress={mockOnPress} />\n        );\n        \n        fireEvent.press(getByText(\'Test Button\'));\n        expect(mockOnPress).toHaveBeenCalledTimes(1);\n    });\n});\n\n// Integration Test Example\nimport React from \'react\';\nimport { render, fireEvent, waitFor } from \'@testing-library/react-native\';\nimport TodoApp from \'../TodoApp\';\n\ndescribe(\'TodoApp Integration\', () => {\n    it(\'adds a new todo\', async () => {\n        const { getByPlaceholderText, getByText } = render(<TodoApp />);\n        \n        const input = getByPlaceholderText(\'Enter todo...\');\n        const addButton = getByText(\'Add\');\n        \n        fireEvent.changeText(input, \'New Todo\');\n        fireEvent.press(addButton);\n        \n        await waitFor(() => {\n            expect(getByText(\'New Todo\')).toBeTruthy();\n        });\n    });\n});\n```',
                  
                  '**4. Deployment Phase:**\n• **Build Configuration**: Set up production builds and signing\n• **App Store Preparation**: Create store listings, screenshots, descriptions\n• **Beta Testing**: Distribute to testers via TestFlight (iOS) or Play Console (Android)\n• **Store Submission**: Submit for review and approval\n• **Release Management**: Monitor performance and handle updates\n\n**Deployment Process:**\n```bash\n# iOS Deployment\n# 1. Configure signing in Xcode\n# 2. Archive the app\n# 3. Upload to App Store Connect\n\n# Android Deployment\n# 1. Generate signed APK/AAB\nkeytool -genkey -v -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000\n\n# 2. Configure build.gradle\nandroid {\n    signingConfigs {\n        release {\n            storeFile file(\'my-release-key.keystore\')\n            storePassword \'password\'\n            keyAlias \'my-key-alias\'\n            keyPassword \'password\'\n        }\n    }\n    buildTypes {\n        release {\n            signingConfig signingConfigs.release\n            minifyEnabled true\n            proguardFiles getDefaultProguardFile(\'proguard-android.txt\'), \'proguard-rules.pro\'\n        }\n    }\n}\n\n# 3. Build release version\n./gradlew assembleRelease\n\n# 4. Upload to Google Play Console\n```',
                  
                  '**5. Maintenance & Updates:**\n• **Bug Monitoring**: Use crash reporting tools (Crashlytics, Sentry)\n• **Analytics**: Track user behavior and app performance\n• **Feature Updates**: Add new functionality based on user feedback\n• **Security Updates**: Keep dependencies and SDKs updated\n• **Performance Optimization**: Monitor and improve app performance\n\n**Maintenance Tools:**\n```javascript\n// Analytics Integration (Firebase)\nimport analytics from \'@react-native-firebase/analytics\';\n\n// Track user events\nconst trackEvent = async (eventName, parameters) => {\n    await analytics().logEvent(eventName, parameters);\n};\n\n// Usage example\ntrackEvent(\'button_clicked\', {\n    button_name: \'add_product\',\n    screen_name: \'home\'\n});\n\n// Crash Reporting (Crashlytics)\nimport crashlytics from \'@react-native-firebase/crashlytics\';\n\n// Log custom events\ncrashlytics().log(\'User added a new product\');\n\n// Set user properties\ncrashlytics().setAttributes({\n    user_id: \'12345\',\n    user_type: \'premium\'\n});\n\n// Performance Monitoring\nimport perf from \'@react-native-firebase/perf\';\n\nconst trace = perf().newTrace(\'product_load_time\');\ntrace.start();\n\n// ... load product data ...\n\ntrace.stop();\n```'
                ],
                visualAid: '/assets/images/teen-adult/exercises/app-development-process.svg'
              },
              {
                id: 'frameworks-comparison',
                title: 'Choosing the Right Framework',
                content: 'Learn about different mobile development frameworks and when to use each one. Make informed decisions for your projects.',
                type: 'concept',
                examples: [
                  '**Framework Comparison Matrix:**\n\n| Framework | Language | Performance | Learning Curve | Community | Best For |\n|-----------|----------|-------------|----------------|-----------|----------|\n| React Native | JavaScript | Good | Easy | Large | Web developers |\n| Flutter | Dart | Excellent | Medium | Growing | Custom UI |\n| Xamarin | C# | Excellent | Hard | Medium | Enterprise |\n| Native iOS | Swift | Best | Hard | Large | iOS-only |\n| Native Android | Kotlin | Best | Hard | Large | Android-only |\n\n**Decision Framework:**\n```javascript\n// Framework Selection Algorithm\nfunction chooseFramework(requirements) {\n    const { team, budget, timeline, features, platforms } = requirements;\n    \n    if (team.includes(\'JavaScript\') && budget === \'limited\') {\n        return \'React Native\';\n    }\n    \n    if (features.includes(\'custom_ui\') && performance === \'critical\') {\n        return \'Flutter\';\n    }\n    \n    if (team.includes(\'C#\') && platforms.includes(\'enterprise\')) {\n        return \'Xamarin\';\n    }\n    \n    if (platforms.length === 1 && performance === \'critical\') {\n        return platforms[0] === \'iOS\' ? \'Native iOS\' : \'Native Android\';\n    }\n    \n    return \'React Native\'; // Default recommendation\n}\n\n// Example usage\nconst myRequirements = {\n    team: [\'JavaScript\', \'React\'],\n    budget: \'limited\',\n    timeline: \'fast\',\n    features: [\'standard_mobile\', \'api_integration\'],\n    platforms: [\'iOS\', \'Android\']\n};\n\nconst recommendedFramework = chooseFramework(myRequirements);\nconsole.log(`Recommended: ${recommendedFramework}`);\n```',
                  
                  '**React Native Deep Dive:**\n• **Pros**: Large ecosystem, hot reload, JavaScript knowledge transfer\n• **Cons**: Performance limitations, platform-specific code needed\n• **Use Cases**: Social apps, e-commerce, content apps\n• **Companies Using**: Facebook, Instagram, Airbnb, Tesla\n\n**React Native Example:**\n```javascript\n// React Native App Structure\nimport React from \'react\';\nimport { NavigationContainer } from \'@react-navigation/native\';\nimport { createStackNavigator } from \'@react-navigation/stack\';\nimport HomeScreen from \'./screens/HomeScreen\';\nimport ProductScreen from \'./screens/ProductScreen\';\n\nconst Stack = createStackNavigator();\n\nexport default function App() {\n    return (\n        <NavigationContainer>\n            <Stack.Navigator initialRouteName="Home">\n                <Stack.Screen \n                    name="Home" \n                    component={HomeScreen}\n                    options={{ title: \'My Store\' }}\n                />\n                <Stack.Screen \n                    name="Product" \n                    component={ProductScreen}\n                    options={{ title: \'Product Details\' }}\n                />\n            </Stack.Navigator>\n        </NavigationContainer>\n    );\n}\n\n// Platform-specific code example\nimport { Platform } from \'react-native\';\n\nconst styles = StyleSheet.create({\n    container: {\n        paddingTop: Platform.OS === \'ios\' ? 44 : 24, // Status bar height\n        backgroundColor: Platform.OS === \'ios\' ? \'#F2F2F7\' : \'#FFFFFF\'\n    }\n});\n```',
                  
                  '**Flutter Deep Dive:**\n• **Pros**: Excellent performance, beautiful UI, single codebase\n• **Cons**: Dart language learning curve, smaller ecosystem\n• **Use Cases**: Gaming apps, fintech, custom UI requirements\n• **Companies Using**: Google, Alibaba, BMW, eBay\n\n**Flutter Example:**\n```dart\n// Flutter App Structure\nimport \'package:flutter/material.dart\';\n\nvoid main() {\n    runApp(MyApp());\n}\n\nclass MyApp extends StatelessWidget {\n    @override\n    Widget build(BuildContext context) {\n        return MaterialApp(\n            title: \'My Store\',\n            theme: ThemeData(\n                primarySwatch: Colors.blue,\n                visualDensity: VisualDensity.adaptivePlatformDensity,\n            ),\n            home: HomeScreen(),\n        );\n    }\n}\n\nclass HomeScreen extends StatefulWidget {\n    @override\n    _HomeScreenState createState() => _HomeScreenState();\n}\n\nclass _HomeScreenState extends State<HomeScreen> {\n    List<Product> products = [];\n    \n    @override\n    Widget build(BuildContext context) {\n        return Scaffold(\n            appBar: AppBar(\n                title: Text(\'My Store\'),\n                backgroundColor: Colors.blue,\n            ),\n            body: GridView.builder(\n                gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(\n                    crossAxisCount: 2,\n                    childAspectRatio: 0.8,\n                ),\n                itemCount: products.length,\n                itemBuilder: (context, index) {\n                    return ProductCard(product: products[index]);\n                },\n            ),\n            floatingActionButton: FloatingActionButton(\n                onPressed: () {\n                    Navigator.push(\n                        context,\n                        MaterialPageRoute(builder: (context) => AddProductScreen()),\n                    );\n                },\n                child: Icon(Icons.add),\n            ),\n        );\n    }\n}\n```',
                  
                  '**Native Development Deep Dive:**\n• **iOS (Swift)**: Best performance, full platform access, Apple ecosystem\n• **Android (Kotlin)**: Best performance, full platform access, Google services\n• **Use Cases**: Games, AR/VR, complex animations, platform-specific features\n• **Companies Using**: Most major apps use native for core features\n\n**Native iOS Example (Swift):**\n```swift\n// iOS ViewController\nimport UIKit\n\nclass ProductListViewController: UIViewController {\n    @IBOutlet weak var collectionView: UICollectionView!\n    \n    var products: [Product] = []\n    \n    override func viewDidLoad() {\n        super.viewDidLoad()\n        setupCollectionView()\n        loadProducts()\n    }\n    \n    private func setupCollectionView() {\n        collectionView.delegate = self\n        collectionView.dataSource = self\n        collectionView.register(ProductCell.self, forCellWithReuseIdentifier: "ProductCell")\n    }\n    \n    private func loadProducts() {\n        // API call to load products\n        ProductService.shared.fetchProducts { [weak self] result in\n            DispatchQueue.main.async {\n                switch result {\n                case .success(let products):\n                    self?.products = products\n                    self?.collectionView.reloadData()\n                case .failure(let error):\n                    self?.showError(error)\n                }\n            }\n        }\n    }\n}\n\n// Collection View Data Source\nextension ProductListViewController: UICollectionViewDataSource {\n    func collectionView(_ collectionView: UICollectionView, numberOfItemsInSection section: Int) -> Int {\n        return products.count\n    }\n    \n    func collectionView(_ collectionView: UICollectionView, cellForItemAt indexPath: IndexPath) -> UICollectionViewCell {\n        let cell = collectionView.dequeueReusableCell(withReuseIdentifier: "ProductCell", for: indexPath) as! ProductCell\n        cell.configure(with: products[indexPath.item])\n        return cell\n    }\n}\n```'
                ],
                visualAid: '/assets/images/teen-adult/exercises/cross-platform-frameworks.svg'
              }
            ]
          },
          exercises: [
            {
              id: 'components',
              question: 'What are components in app development?',
              options: [
                'Reusable pieces of UI',
                'Different app screens',
                'User accounts',
                'App icons'
              ],
              correctAnswer: 'Reusable pieces of UI',
              feedback: {
                correct: 'Yes! Components are the building blocks of modern apps!',
                incorrect: ['Think of components like LEGO blocks - reusable pieces!']
              },
              explanation: 'Component-based architecture makes apps easier to build and maintain.'
            },
            {
              id: 'state-management',
              question: 'What is "state" in an app?',
              options: [
                'Data that can change over time',
                'The app location',
                'User preferences',
                'App version'
              ],
              correctAnswer: 'Data that can change over time',
              feedback: {
                correct: 'Correct! State represents dynamic data like user input or API responses!',
                incorrect: ['State is data that changes as users interact with your app!']
              },
              explanation: 'Managing state properly is key to building responsive, interactive apps.'
            },
            {
              id: 'api-integration',
              question: 'Why do apps use APIs?',
              options: [
                'To fetch data from servers',
                'To make apps colorful',
                'To save battery',
                'To show images'
              ],
              correctAnswer: 'To fetch data from servers',
              feedback: {
                correct: 'Perfect! APIs connect your app to backend services and data!',
                incorrect: ['APIs are how apps communicate with servers!']
              },
              explanation: 'Most modern apps use APIs to get real-time data from servers.'
            },
            {
              id: 'app-testing',
              question: 'When should you test your app?',
              options: [
                'Throughout development',
                'Only at the end',
                'Never',
                'After launch'
              ],
              correctAnswer: 'Throughout development',
              feedback: {
                correct: 'Yes! Continuous testing catches bugs early and saves time!',
                incorrect: ['Testing early and often prevents major issues later!']
              },
              explanation: 'Regular testing ensures quality and catches issues before users do.'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'design-thinking',
          title: 'Mobile Design Mastery',
          description: 'Master mobile-specific design patterns',
          modules: ['mobile-design-principles'],
          requiredScore: 80
        },
        {
          id: 'app-building',
          title: 'App Development',
          description: 'Build functional mobile applications',
          modules: ['app-development-basics'],
          requiredScore: 85
        }
      ],
      finalProject: {
        title: 'Build a Social App',
        description: 'Create a mobile app with user accounts and real-time features',
        requirements: [
          'User authentication (sign up/login)',
          'Profile pages with user data',
          'Feed or list view with posts/items',
          'Like/comment functionality',
          'Push notifications',
          'Test on both iOS and Android'
        ]
      }
    }
  },
  {
    id: 'digital-content-creation',
    title: 'Digital Content Creation',
    description: 'Master video editing, graphic design, and social media content! Learn to create viral content, grow your audience, and turn creativity into a career.',
    ageGroup: 'teen-adult',
    duration: '2.5 hours',
    difficulty: 'intermediate',
    requiredScore: 75,
    prerequisites: [],
    skills: [
      {
        id: 'video-editing',
        name: 'Video Editing',
        description: 'Create professional video content',
        level: 2,
        category: 'content-creation'
      },
      {
        id: 'graphic-design',
        name: 'Graphic Design',
        description: 'Design eye-catching visuals',
        level: 2,
        category: 'content-creation'
      },
      {
        id: 'social-media-strategy',
        name: 'Social Media Strategy',
        description: 'Grow and engage your audience',
        level: 2,
        category: 'content-creation'
      }
    ],
    modules: [
      {
        id: 'visual-storytelling',
        title: 'Visual Storytelling',
        type: 'interactive',
        content: {
          theory: 'Great content tells a story. Learn to hook viewers in the first 3 seconds, maintain interest, and create memorable experiences.\n\n**The Content Creation Reality:**\n• YouTube: 500 hours uploaded EVERY MINUTE\n• TikTok: 1 billion active users scrolling\n• Instagram: 95 million photos posted DAILY\n\nHow do YOU stand out?\n\n**The 3-Second Rule:**\nYou have 3 seconds before viewers scroll. Start with:\n• Bold statement: "I made $10,000 in one month"\n• Visual hook: Stunning shot or surprising action\n• Question: "Want to know the secret?"\n• Pattern interrupt: Something unexpected\n\n**Story Structure (Every Viral Video):**\n```\nHook (0-3 sec): Grab attention\nContext (3-15 sec): Set up the story\nContent (15-90 sec): Deliver value\nPayoff (last 10 sec): Satisfying conclusion + CTA\n```\n\n**Visual Techniques:**\n• Jump cuts (cut out pauses - keep it FAST)\n• B-roll (show what you\'re talking about)\n• Text overlays (90% watch without sound!)\n• Color grading (sets mood and brand)\n• Music (emotion drives shares)\n\n**Editing Like a Pro:**\nMrBeast: Cuts every 2-3 seconds\nVSCO aesthetic: Slow, moody, artistic\nCasey Neistat: Dynamic camera work\n\nFind YOUR style!\n\n**The Thumbnail Formula:**\n• High contrast (bright vs. dark)\n• Faces with emotion (shocked/excited/curious)\n• 3-6 words MAX in large text\n• Consistent style (brand recognition)\n\n**Analytics That Matter:**\n• Click-Through Rate (CTR): % who click thumbnail\n• Audience Retention: Where do people drop off?\n• Average View Duration: Longer = better algorithm boost\n\n**Pro Secret:**\nCreate 10 videos. Analyze which ONE performs best. Make 10 MORE like that one. Repeat. Data beats guesswork!',
          lesson: {
            title: 'Visual Storytelling Fundamentals',
            description: 'Master the art of creating compelling visual narratives that captivate audiences and drive engagement',
            steps: [
              {
                id: 'storytelling-psychology',
                title: 'The Psychology of Visual Storytelling',
                content: 'Understanding why stories work is the foundation of great content creation. Our brains are wired to respond to narratives, making storytelling the most powerful tool for engagement.',
                type: 'concept',
                examples: [
                  'Neuroscience: Stories activate 7 different brain regions simultaneously',
                  'Emotional Connection: Viewers remember stories 22x better than facts alone',
                  'Mirror Neurons: We physically experience what we see in stories',
                  'Dopamine Release: Anticipation and resolution create addictive content',
                  'Social Proof: Stories make abstract concepts relatable and shareable',
                  'Memory Formation: Narrative structure helps information stick'
                ]
              },
              {
                id: 'hook-mastery',
                title: 'Mastering the 3-Second Hook',
                content: 'The first 3 seconds determine everything. Learn proven techniques to stop the scroll and capture attention immediately.',
                type: 'concept',
                examples: [
                  'Pattern Interrupt: "I just lost $50,000 in 30 seconds" (MrBeast style)',
                  'Visual Surprise: Unexpected action or stunning visual',
                  'Bold Statement: "This changed my life forever"',
                  'Question Hook: "What if I told you..."',
                  'Controversy: "Everyone says X, but here\'s why they\'re wrong"',
                  'Behind-the-Scenes: "You\'ve never seen this before"',
                  'Time Pressure: "In the next 60 seconds..."',
                  'Personal Story: "I used to be broke, then I discovered..."'
                ]
              },
              {
                id: 'story-structure',
                title: 'The Viral Story Structure',
                content: 'Every viral video follows a specific structure. Master this framework to create consistently engaging content.',
                type: 'concept',
                examples: [
                  'Hook (0-3 sec): Attention-grabbing opening',
                  'Context (3-15 sec): Set up the problem or situation',
                  'Content (15-90 sec): Deliver value, show process, or tell story',
                  'Payoff (last 10 sec): Satisfying conclusion with clear next step',
                  'CTA (Call-to-Action): Guide viewers to subscribe, like, or comment',
                  'Example: "I made $10K in one month" → "Here\'s how" → "Step-by-step process" → "Try it yourself"'
                ]
              },
              {
                id: 'visual-techniques',
                title: 'Advanced Visual Techniques',
                content: 'Professional creators use specific visual techniques to maintain engagement and create memorable content.',
                type: 'concept',
                examples: [
                  'Jump Cuts: Cut every 2-3 seconds to maintain pace',
                  'B-Roll: Show what you\'re talking about, don\'t just tell',
                  'Text Overlays: 90% watch without sound - make it visual',
                  'Color Psychology: Warm colors = energy, cool colors = trust',
                  'Camera Movement: Dynamic shots create energy',
                  'Lighting: Good lighting = professional quality',
                  'Composition: Rule of thirds, leading lines, framing',
                  'Transitions: Smooth cuts vs. jarring jumps for different moods'
                ]
              },
              {
                id: 'thumbnail-psychology',
                title: 'Thumbnail Psychology & Design',
                content: 'Thumbnails are your content\'s first impression. Learn the psychology behind what makes people click.',
                type: 'concept',
                examples: [
                  'High Contrast: Bright vs. dark elements pop in feeds',
                  'Faces with Emotion: Shocked, excited, or curious expressions',
                  'Text Overlay: 3-6 words maximum in large, bold font',
                  'Color Theory: Red = urgency, yellow = curiosity, blue = trust',
                  'Consistency: Same style builds brand recognition',
                  'Curiosity Gap: Show enough to intrigue, hide enough to compel clicks',
                  'A/B Testing: Test different versions to find what works',
                  'Platform Optimization: Different sizes for YouTube vs. TikTok vs. Instagram'
                ]
              },
              {
                id: 'content-creation-demo',
                title: 'Interactive Content Creation Lab',
                content: 'Practice creating hooks, thumbnails, and story structures that grab attention and drive engagement.',
                type: 'interactive',
                interactiveElement: 'content-creation-demo'
              },
              {
                id: 'viral-analysis',
                title: 'Viral Content Analysis & Case Studies',
                content: 'Study real examples of viral content to understand what works and why. Learn from the masters.',
                type: 'example',
                examples: [
                  'MrBeast: "I Gave $1,000,000 To Random People" - Pattern interrupt + extreme generosity',
                  'Charli D\'Amelio: Dance trends - Simple, repeatable, community-driven',
                  'Gary Vaynerchuk: "Document, don\'t create" - Authentic behind-the-scenes content',
                  'Casey Neistat: Cinematic storytelling - High production value + personal narrative',
                  'Liza Koshy: Relatable comedy - Exaggerated reactions + everyday situations',
                  'David Dobrik: Fast-paced vlogs - Quick cuts + friend group dynamics',
                  'Emma Chamberlain: Authentic personality - Raw, unfiltered, relatable',
                  'PewDiePie: Gaming commentary - Genuine reactions + consistent personality'
                ],
                visualAid: '/assets/images/teen-adult/exercises/viral-content-analysis.svg'
              },
              {
                id: 'engagement-strategies',
                title: 'Building Community & Engagement',
                content: 'Creating content is only half the battle. Learn how to build a loyal community that actively engages with your content.',
                type: 'concept',
                examples: [
                  'Comment Strategy: Respond to comments within first hour for algorithm boost',
                  'Community Posts: Ask questions, polls, and behind-the-scenes content',
                  'User-Generated Content: Encourage followers to create content with your brand',
                  'Collaboration: Partner with other creators for cross-promotion',
                  'Consistency: Post at optimal times when your audience is most active',
                  'Value-First: Always provide value before asking for engagement',
                  'Authenticity: Be genuine and relatable, not just promotional',
                  'Long-term Thinking: Build relationships, not just follower counts'
                ]
              },
              {
                id: 'analytics-mastery',
                title: 'Analytics & Optimization',
                content: 'Data-driven content creation is the key to sustainable growth. Learn which metrics matter and how to optimize for them.',
                type: 'concept',
                examples: [
                  'Click-Through Rate (CTR): Percentage who click your thumbnail',
                  'Audience Retention: Where viewers drop off in your videos',
                  'Average View Duration: Longer views = better algorithm ranking',
                  'Engagement Rate: Likes, comments, shares relative to views',
                  'Watch Time: Total minutes watched across all your content',
                  'Subscriber Growth: Quality over quantity - engaged subscribers matter more',
                  'Revenue Metrics: RPM (Revenue Per Mille) and conversion rates',
                  'A/B Testing: Test thumbnails, titles, and content formats systematically'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'hook-attention',
              question: 'What should you do in the first 3 seconds of a video?',
              options: [
                'Hook viewers with the main value',
                'Show your logo',
                'Introduce yourself slowly',
                'Add background music'
              ],
              correctAnswer: 'Hook viewers with the main value',
              feedback: {
                correct: 'Perfect! You have 3 seconds before viewers scroll away!',
                incorrect: ['Attention spans are short - grab viewers immediately!']
              },
              explanation: 'The "hook" is crucial in short-form content. Show value instantly.'
            },
            {
              id: 'video-pacing',
              question: 'What makes videos feel engaging and not boring?',
              options: [
                'Frequent cuts and visual variety',
                'Long static shots',
                'Slow transitions',
                'No music'
              ],
              correctAnswer: 'Frequent cuts and visual variety',
              feedback: {
                correct: 'Yes! Dynamic editing keeps viewers engaged!',
                incorrect: ['Think about popular content - it moves quickly!']
              },
              explanation: 'Modern audiences expect fast-paced, visually interesting content.'
            },
            {
              id: 'thumbnail-design',
              question: 'What makes a good thumbnail?',
              options: [
                'High contrast, clear subject, intriguing text',
                'Low contrast, subtle design',
                'No text, minimal elements',
                'Random screenshot'
              ],
              correctAnswer: 'High contrast, clear subject, intriguing text',
              feedback: {
                correct: 'Exactly! Thumbnails need to pop and create curiosity!',
                incorrect: ['Thumbnails are like movie posters - they sell the click!']
              },
              explanation: 'Thumbnails often determine whether someone watches your content.'
            },
            {
              id: 'call-to-action',
              question: 'Where should you include a call-to-action?',
              options: [
                'Throughout and especially at the end',
                'Only at the start',
                'Never - it is annoying',
                'Once in the middle'
              ],
              correctAnswer: 'Throughout and especially at the end',
              feedback: {
                correct: 'Right! CTAs guide viewers on what to do next!',
                incorrect: ['Guide your audience - tell them what action to take!']
              },
              explanation: 'Effective CTAs help grow your channel and engage your audience.'
            }
          ]
        }
      },
      {
        id: 'content-strategy',
        title: 'Growing Your Audience',
        type: 'interactive',
        content: {
          theory: 'Creating great content is just the start. Learn how to understand your audience, optimize for discovery, and build a loyal community.',
          lesson: {
            title: 'Growing Your Audience',
            description: 'Master the art of building a loyal, engaged community that grows organically and drives long-term success',
            steps: [
              {
                id: 'audience-psychology',
                title: 'Understanding Your Audience Psychology',
                content: 'The foundation of audience growth is deep understanding of who your audience is, what motivates them, and how they consume content. This goes beyond demographics to psychographics and behavioral patterns.',
                type: 'concept',
                examples: [
                  'Demographics: Age, gender, location, income level, education',
                  'Psychographics: Values, interests, lifestyle, personality traits',
                  'Behavioral Patterns: When they consume content, how they discover it, what they share',
                  'Pain Points: Problems they need solved, challenges they face daily',
                  'Goals & Aspirations: What they want to achieve, dreams they have',
                  'Content Preferences: Video length, style, tone, format preferences',
                  'Platform Behavior: Where they spend time, how they engage, sharing habits',
                  'Purchase Behavior: What they buy, when they buy, how they research'
                ]
              },
              {
                id: 'niche-mastery',
                title: 'Finding & Mastering Your Content Niche',
                content: 'A successful niche is where your unique expertise intersects with audience demand. It should be specific enough to establish authority but broad enough to sustain long-term growth.',
                type: 'concept',
                examples: [
                  'The Sweet Spot Formula: Passion + Expertise + Market Demand + Differentiation',
                  'Micro-Niches: "Fitness for Busy Moms" vs. "Fitness" - more specific, less competition',
                  'Niche Validation: Use Google Trends, Reddit, Quora to test demand',
                  'Competitor Analysis: Study successful creators in your space',
                  'Content Gap Analysis: Find underserved topics within your niche',
                  'Audience Overlap: Identify related niches for cross-pollination',
                  'Trending Sub-niches: Stay ahead of emerging topics in your field',
                  'Long-term Viability: Ensure your niche can grow with you over years'
                ],
                visualAid: '/assets/images/teen-adult/exercises/niche-selection-framework.svg'
              },
              {
                id: 'discovery-optimization',
                title: 'Optimizing for Discovery & Algorithm Success',
                content: 'Understanding how algorithms work and optimizing your content for discovery is crucial for organic growth. Each platform has its own algorithm, but the principles remain consistent.',
                type: 'concept',
                examples: [
                  'Algorithm Signals: Watch time, engagement rate, click-through rate, shares',
                  'SEO Optimization: Keywords, hashtags, descriptions, titles',
                  'Timing Strategy: Post when your audience is most active',
                  'Consistency: Regular posting schedule builds algorithm trust',
                  'Engagement Bait: Ask questions, create polls, encourage comments',
                  'Cross-Platform Strategy: Repurpose content across multiple platforms',
                  'Trending Topics: Leverage current events and viral trends',
                  'Collaboration: Partner with other creators for mutual growth'
                ]
              },
              {
                id: 'content-creation-demo',
                title: 'Interactive Content Creation Lab',
                content: 'Practice creating hooks, thumbnails, and content that drives engagement and builds your audience.',
                type: 'interactive',
                interactiveElement: 'content-creation-demo'
              },
              {
                id: 'community-building',
                title: 'Building a Loyal Community',
                content: 'True audience growth comes from building a community, not just accumulating followers. Focus on creating meaningful connections and providing ongoing value.',
                type: 'concept',
                examples: [
                  'Community Guidelines: Set clear expectations for behavior and interaction',
                  'Regular Engagement: Respond to comments, DMs, and mentions promptly',
                  'User-Generated Content: Encourage followers to create content with your brand',
                  'Live Streaming: Real-time interaction builds stronger connections',
                  'Behind-the-Scenes: Show your authentic self, not just polished content',
                  'Exclusive Content: Offer special content for your most engaged followers',
                  'Community Challenges: Create activities that bring people together',
                  'Feedback Loop: Ask for input and implement suggestions from your audience'
                ]
              },
              {
                id: 'growth-strategies',
                title: 'Proven Growth Strategies',
                content: 'Successful creators use specific, data-driven strategies to grow their audience consistently. Learn the tactics that actually work.',
                type: 'concept',
                examples: [
                  'The 80/20 Rule: 80% value content, 20% promotional content',
                  'Content Series: Create recurring content that builds anticipation',
                  'Cross-Promotion: Partner with creators in related niches',
                  'Email List Building: Convert social media followers to email subscribers',
                  'Retention Focus: Keep existing audience engaged rather than just acquiring new',
                  'Platform Diversification: Don\'t rely on a single platform for growth',
                  'Data-Driven Decisions: Use analytics to guide content strategy',
                  'Long-term Thinking: Build for sustainable growth, not quick wins'
                ]
              },
              {
                id: 'audience-growth-demo',
                title: 'Audience Growth Simulator',
                content: 'Interactive tool to practice audience growth strategies and see how different approaches affect your reach and engagement.',
                type: 'interactive',
                interactiveElement: 'audience-growth-demo'
              },
              {
                id: 'monetization-foundation',
                title: 'Building for Monetization',
                content: 'Growing an audience is the first step toward monetization. Learn how to build your community with monetization in mind from the start.',
                type: 'concept',
                examples: [
                  'Trust Building: Establish credibility before promoting products',
                  'Value-First Approach: Always provide value before asking for anything',
                  'Multiple Revenue Streams: Diversify income sources (sponsorships, products, courses)',
                  'Audience Quality: Focus on engaged followers, not just follower count',
                  'Email Marketing: Build an email list for direct communication',
                  'Product Development: Create products that solve your audience\'s problems',
                  'Partnership Strategy: Build relationships with brands in your niche',
                  'Transparency: Be honest about sponsored content and partnerships'
                ]
              },
              {
                id: 'analytics-mastery',
                title: 'Analytics & Performance Tracking',
                content: 'Data-driven audience growth requires understanding which metrics matter and how to track your progress effectively.',
                type: 'concept',
                examples: [
                  'Key Metrics: Follower growth rate, engagement rate, reach, impressions',
                  'Audience Insights: Demographics, interests, behavior patterns',
                  'Content Performance: Which posts perform best and why',
                  'Optimal Posting Times: When your audience is most active',
                  'Hashtag Performance: Which hashtags drive the most engagement',
                  'Cross-Platform Analytics: Track performance across all platforms',
                  'ROI Tracking: Measure return on investment for different strategies',
                  'Goal Setting: Set specific, measurable growth targets'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'niche-selection',
              question: 'What makes a good content niche?',
              options: [
                'Passionate audience + your expertise',
                'Whatever is trending right now',
                'Copying popular creators',
                'Random topics'
              ],
              correctAnswer: 'Passionate audience + your expertise',
              feedback: {
                correct: 'Perfect! The sweet spot is where your passion meets audience demand!',
                incorrect: ['Find where your interests align with what people want to watch!']
              },
              explanation: 'Sustainable growth comes from authentic expertise in an engaged niche.'
            },
            {
              id: 'content-calendar',
              question: 'Why maintain a consistent posting schedule?',
              options: [
                'Builds audience expectations and trust',
                'Algorithms favor it',
                'Easier to get verified',
                'Makes editing faster'
              ],
              correctAnswer: 'Builds audience expectations and trust',
              feedback: {
                correct: 'Yes! Consistency builds habits and keeps your audience engaged!',
                incorrect: ['Regular content keeps your audience coming back!']
              },
              explanation: 'Consistency is more important than perfection for long-term growth.'
            },
            {
              id: 'engagement-tactics',
              question: 'What increases engagement on social media?',
              options: [
                'Asking questions and responding to comments',
                'Posting and never checking back',
                'Ignoring feedback',
                'Only promoting products'
              ],
              correctAnswer: 'Asking questions and responding to comments',
              feedback: {
                correct: 'Exactly! Social media is about being social - interact with your community!',
                incorrect: ['Engagement is a two-way street - participate actively!']
              },
              explanation: 'Building genuine connections with your audience drives long-term success.'
            },
            {
              id: 'analytics',
              question: 'What should you track to improve your content?',
              options: [
                'Watch time, retention, and click-through rate',
                'Only view counts',
                'Subscriber count alone',
                'Number of likes'
              ],
              correctAnswer: 'Watch time, retention, and click-through rate',
              feedback: {
                correct: 'Perfect! These metrics show what actually engages your audience!',
                incorrect: ['Deep metrics reveal what content resonates most!']
              },
              explanation: 'Understanding what works helps you create more of what your audience loves.'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'content-creation-basics',
          title: 'Content Creation Fundamentals',
          description: 'Master storytelling and visual design',
          modules: ['visual-storytelling'],
          requiredScore: 75
        },
        {
          id: 'audience-growth',
          title: 'Building Your Audience',
          description: 'Grow and monetize your content',
          modules: ['content-strategy'],
          requiredScore: 80
        }
      ],
      finalProject: {
        title: 'Launch Your Content Channel',
        description: 'Create and publish your first content series',
        requirements: [
          'Create channel/profile with professional branding',
          'Produce 5-video series on your chosen topic',
          'Design custom thumbnails for each video',
          'Write engaging titles and descriptions',
          'Track analytics and adjust strategy',
          'Reach 100 views and 10 engaged followers'
        ]
      }
    }
  },
  {
    id: 'entrepreneurship-basics',
    title: 'Entrepreneurship: Start Your Business',
    description: 'Turn your ideas into reality! Learn how to identify opportunities, validate business ideas, create a business plan, and launch your first venture.',
    ageGroup: 'teen-adult',
    duration: '3 hours',
    difficulty: 'intermediate',
    requiredScore: 75,
    prerequisites: [],
    skills: [
      {
        id: 'business-ideation',
        name: 'Business Ideation',
        description: 'Generate and validate business ideas',
        level: 2,
        category: 'entrepreneurship'
      },
      {
        id: 'market-research',
        name: 'Market Research',
        description: 'Understand customers and competition',
        level: 2,
        category: 'entrepreneurship'
      },
      {
        id: 'business-planning',
        name: 'Business Planning',
        description: 'Create actionable business strategies',
        level: 3,
        category: 'entrepreneurship'
      }
    ],
    modules: [
      {
        id: 'finding-opportunities',
        title: 'Finding Business Opportunities',
        type: 'interactive',
        content: {
          theory: 'The best businesses solve real problems for real people. Learn to spot opportunities where others see obstacles.\n\n**The Entrepreneurial Mindset:**\nSuccessful entrepreneurs see problems as opportunities. When you complain "Why isn\'t there a better way to...?" - that\'s a potential business!\n\n**How to Find Opportunities:**\n\n1. **Your Own Pain Points**: What frustrates you daily?\n   Example: Airbnb started because founders couldn\'t afford rent\n\n2. **Observe Others**: What do people complain about?\n   Example: Uber solved "can\'t get a taxi" problem\n\n3. **Industry Trends**: What\'s changing in technology/society?\n   Example: TikTok rode the short-video trend\n\n4. **Underserved Markets**: Who\'s being ignored?\n   Example: Glossier focused on real women vs. supermodels\n\n**Validate Before Building:**\n❌ DON\'T: Spend months building without talking to customers\n✅ DO: Talk to 10-50 potential customers FIRST\n\n**The Mom Test:**\nDon\'t ask "Would you use this?" (everyone says yes)\nASK: "Tell me about the last time you had this problem"\n\n**Real Example:**\nA teen noticed classmates struggling to find study groups. Instead of building an app immediately, he:\n1. Asked 30 students about study habits\n2. Created a simple WhatsApp group\n3. Saw engagement and THEN built the app\n4. Now has 5,000 users!\n\n**Key Insight:**\nFall in love with the PROBLEM, not your solution. Be willing to pivot based on what customers actually want.',
          lesson: {
            title: 'Finding Business Opportunities',
            description: 'Learn to spot opportunities where others see obstacles and validate them before building',
            steps: [
              {
                id: 'concept-intro',
                title: 'The Entrepreneurial Mindset',
                content: 'Successful entrepreneurs see problems as opportunities. When you complain "Why isn\'t there a better way to...?" - that\'s a potential business!',
                type: 'concept',
                examples: [
                  'Perfect! Every problem is a potential business opportunity!',
                  'Exactly! The best businesses solve real problems for real people!',
                  'Yes! Look for pain points that people are willing to pay to solve!'
                ]
              },
              {
                id: 'opportunity-sources',
                title: 'Where to Find Opportunities',
                content: 'Great business ideas come from four main sources: your own pain points, observing others, industry trends, and underserved markets.',
                type: 'example',
                examples: [
                  'Your Own Pain Points: Airbnb started because founders couldn\'t afford rent',
                  'Observe Others: Uber solved the "can\'t get a taxi" problem',
                  'Industry Trends: TikTok rode the short-video trend',
                  'Underserved Markets: Glossier focused on real women vs. supermodels'
                ],
                visualAid: '/images/opportunity-sources.png'
              },
              {
                id: 'interactive-demo',
                title: 'See It in Action',
                content: 'Let\'s explore how successful entrepreneurs identified and validated their business opportunities.',
                type: 'interactive',
                interactiveElement: 'problem-solving-demo'
              },
              {
                id: 'validation-process',
                title: 'Validate Before Building',
                content: 'The biggest mistake is spending months building without talking to customers. Use the Mom Test to validate your ideas.',
                type: 'visual',
                examples: [
                  'Don\'t ask: "Would you use this?" (everyone says yes)',
                  'Ask: "Tell me about the last time you had this problem"',
                  'Talk to 10-50 potential customers FIRST',
                  'Fall in love with the PROBLEM, not your solution'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'problem-identification',
              question: 'What makes a good business opportunity?',
              options: [
                'A problem many people want solved',
                'Something you think is cool',
                'Whatever is trending',
                'Copying successful businesses'
              ],
              correctAnswer: 'A problem many people want solved',
              feedback: {
                correct: 'Exactly! Successful businesses solve painful problems for paying customers!',
                incorrect: ['Focus on customer pain points, not your personal preferences!']
              },
              explanation: 'The most successful businesses emerge from solving genuine customer problems.'
            },
            {
              id: 'target-market',
              question: 'Why define a specific target market?',
              options: [
                'Focused marketing is more effective and cheaper',
                'You can charge higher prices',
                'Limits your potential',
                'Makes business simpler'
              ],
              correctAnswer: 'Focused marketing is more effective and cheaper',
              feedback: {
                correct: 'Perfect! Trying to serve everyone means serving no one well!',
                incorrect: ['Riches are in the niches - focus beats broad appeal!']
              },
              explanation: 'Narrow targeting allows you to dominate a specific market segment.'
            },
            {
              id: 'mvp-concept',
              question: 'What is an MVP (Minimum Viable Product)?',
              options: [
                'Simplest version to test your idea',
                'Most valuable product',
                'Perfect first product',
                'Cheapest possible version'
              ],
              correctAnswer: 'Simplest version to test your idea',
              feedback: {
                correct: 'Yes! MVPs let you learn fast without wasting time and money!',
                incorrect: ['Build minimum features to test if customers actually want it!']
              },
              explanation: 'MVPs help validate ideas quickly before investing heavily.'
            },
            {
              id: 'customer-validation',
              question: 'How do you validate a business idea?',
              options: [
                'Talk to potential customers and test sales',
                'Ask friends and family',
                'Just build it and hope',
                'Survey random people'
              ],
              correctAnswer: 'Talk to potential customers and test sales',
              feedback: {
                correct: 'Correct! Real validation comes from people willing to pay!',
                incorrect: ['Friends lie, customers buy - test with real prospects!']
              },
              explanation: 'The best validation is when customers open their wallets.'
            }
          ]
        }
      },
      {
        id: 'business-models',
        title: 'Business Models & Revenue',
        type: 'interactive',
        content: {
          theory: 'Understanding how to make money is crucial. Explore different business models and choose the right revenue strategy.',
          lesson: {
            title: 'Business Models & Revenue',
            description: 'Learn different ways to make money and choose the right revenue strategy for your business',
            steps: [
              {
                id: 'concept-intro',
                title: 'Understanding Revenue Models',
                content: 'Every business needs a way to make money. Understanding different revenue models helps you choose the right strategy for your business.',
                type: 'concept',
                examples: [
                  'Perfect! Revenue is the lifeblood of any business!',
                  'Exactly! Choose a model that fits your product and customers!',
                  'Yes! Different models work better for different types of businesses!'
                ]
              },
              {
                id: 'revenue-types',
                title: 'Types of Revenue Models',
                content: 'There are many ways to make money in business. Each has different advantages and challenges.',
                type: 'example',
                examples: [
                  'Subscription: Netflix, Spotify (predictable recurring revenue)',
                  'One-time Sales: Physical products, courses (immediate revenue)',
                  'Freemium: Free basic version, paid premium features',
                  'Marketplace: Take a percentage of transactions (Uber, Airbnb)',
                  'Advertising: Free service, make money from ads (Google, Facebook)'
                ],
                visualAid: '/images/revenue-models.png'
              },
              {
                id: 'interactive-demo',
                title: 'See It in Action',
                content: 'Let\'s explore how different businesses make money and which model might work for your idea.',
                type: 'interactive',
                interactiveElement: 'investment-demo'
              },
              {
                id: 'pricing-strategy',
                title: 'Pricing Your Product',
                content: 'Pricing is about value, not just costs. Price based on the value you provide to customers.',
                type: 'visual',
                examples: [
                  'Value-Based Pricing: Price based on value to customer',
                  'Cost-Plus Pricing: Add profit margin to costs',
                  'Competitive Pricing: Match or beat competitors',
                  'Psychological Pricing: $9.99 instead of $10.00',
                  'Test Different Prices: A/B test to find optimal price'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'revenue-models',
              question: 'What is a subscription business model?',
              options: [
                'Customers pay regularly for ongoing access',
                'One-time product sales',
                'Free forever',
                'Pay per click'
              ],
              correctAnswer: 'Customers pay regularly for ongoing access',
              feedback: {
                correct: 'Perfect! Subscriptions create predictable recurring revenue!',
                incorrect: ['Think Netflix, Spotify - monthly payments for continuous service!']
              },
              explanation: 'Subscription models provide stable, predictable income.'
            },
            {
              id: 'pricing-strategy',
              question: 'How should you price your product?',
              options: [
                'Based on value to customers, not just costs',
                'As cheap as possible',
                'Whatever competitors charge',
                'Random guess'
              ],
              correctAnswer: 'Based on value to customers, not just costs',
              feedback: {
                correct: 'Yes! Price reflects the value you create, not just your expenses!',
                incorrect: ['Price on value, not cost - what is it worth to customers?']
              },
              explanation: 'Value-based pricing maximizes profitability and customer satisfaction.'
            },
            {
              id: 'scalability',
              question: 'What makes a business scalable?',
              options: [
                'Revenue grows faster than costs',
                'Working longer hours',
                'Hiring more people',
                'Multiple locations'
              ],
              correctAnswer: 'Revenue grows faster than costs',
              feedback: {
                correct: 'Exactly! Scalable businesses grow profits without proportional cost increases!',
                incorrect: ['Scalability means growing revenue without growing costs equally!']
              },
              explanation: 'Scalable businesses achieve exponential growth potential.'
            },
            {
              id: 'unit-economics',
              question: 'What are unit economics?',
              options: [
                'Profit/loss per customer or transaction',
                'Total business revenue',
                'Number of customers',
                'Product features'
              ],
              correctAnswer: 'Profit/loss per customer or transaction',
              feedback: {
                correct: 'Right! Know if each sale makes or loses money!',
                incorrect: ['Unit economics show profitability at the individual sale level!']
              },
              explanation: 'Understanding unit economics is fundamental to sustainable growth.'
            }
          ]
        }
      },
      {
        id: 'launching-your-business',
        title: 'Launching & Growing',
        type: 'interactive',
        content: {
          theory: 'Learn the essentials of launching your business, acquiring customers, and scaling sustainably.',
          lesson: {
            title: 'Launching & Growing',
            description: 'Learn the essentials of launching your business, acquiring customers, and scaling sustainably',
            steps: [
              {
                id: 'concept-intro',
                title: 'The Launch Process',
                content: 'Launching a business is about getting your first customers and proving your idea works. It\'s the moment when your business idea becomes real.',
                type: 'concept',
                examples: [
                  '**The 4-Phase Launch Process:**\n• **Pre-Launch**: MVP development, market research, brand identity, legal setup\n• **Soft Launch**: Beta testing, first customers, feedback loop, iteration\n• **Public Launch**: Marketing push, PR campaign, sales funnel, customer acquisition\n• **Growth**: Scale systems, team building, market expansion, optimization\n\n**Launch Timeline Example:**\n```javascript\n// 12-Week Launch Timeline\nconst launchTimeline = {\n    weeks1to3: {\n        phase: "Pre-Launch",\n        tasks: [\n            "Finalize MVP features",\n            "Complete market research",\n            "Design brand identity",\n            "Set up legal structure",\n            "Create landing page"\n        ]\n    },\n    weeks4to6: {\n        phase: "Soft Launch",\n        tasks: [\n            "Beta test with 10-20 users",\n            "Collect feedback and iterate",\n            "Refine product-market fit",\n            "Build initial customer base",\n            "Create customer testimonials"\n        ]\n    },\n    weeks7to9: {\n        phase: "Public Launch",\n        tasks: [\n            "Launch marketing campaign",\n            "Press release and PR",\n            "Social media blitz",\n            "Email marketing sequence",\n            "Partnership announcements"\n        ]\n    },\n    weeks10to12: {\n        phase: "Growth",\n        tasks: [\n            "Scale customer acquisition",\n            "Optimize conversion funnels",\n            "Build operational systems",\n            "Plan next product features",\n            "Analyze metrics and iterate"\n        ]\n    }\n};\n```',
                  
                  '**Launch Success Metrics:**\n• **Customer Metrics**: Customer Acquisition Cost (CAC), Customer Lifetime Value (CLV)\n• **Product Metrics**: Product-Market Fit score, User engagement, Retention rate\n• **Business Metrics**: Monthly Recurring Revenue (MRR), Growth rate, Profit margins\n• **Operational Metrics**: Support ticket volume, Delivery time, Quality scores\n\n**Key Performance Indicators (KPIs):**\n```javascript\n// Launch KPIs Dashboard\nconst launchKPIs = {\n    customerAcquisition: {\n        cac: 50, // Customer Acquisition Cost\n        clv: 500, // Customer Lifetime Value\n        ltvCacRatio: 10, // Should be 3:1 or higher\n        conversionRate: 0.05 // 5% conversion rate\n    },\n    productMarketFit: {\n        npsScore: 50, // Net Promoter Score (0-100)\n        retentionRate: 0.8, // 80% monthly retention\n        referralRate: 0.3, // 30% of customers refer others\n        churnRate: 0.05 // 5% monthly churn\n    },\n    businessMetrics: {\n        mrr: 10000, // Monthly Recurring Revenue\n        growthRate: 0.2, // 20% month-over-month growth\n        grossMargin: 0.7, // 70% gross margin\n        burnRate: 5000 // Monthly burn rate\n    },\n    operationalMetrics: {\n        supportTickets: 20, // Per 100 customers\n        avgResponseTime: 2, // Hours\n        deliveryTime: 24, // Hours\n        qualityScore: 4.5 // Out of 5\n    }\n};\n```',
                  
                  '**Launch Strategy Framework:**\n• **Target Audience**: Define your ideal customer profile (ICP)\n• **Value Proposition**: Clear, compelling message about your unique value\n• **Go-to-Market**: Channel strategy, pricing, positioning\n• **Launch Sequence**: Coordinated marketing and sales activities\n• **Success Criteria**: Measurable goals and milestones\n\n**Launch Strategy Template:**\n```javascript\n// Comprehensive Launch Strategy\nconst launchStrategy = {\n    targetAudience: {\n        demographics: "25-45 year old professionals",\n        psychographics: "Tech-savvy, time-conscious, value convenience",\n        painPoints: ["Inefficient processes", "High costs", "Poor customer service"],\n        size: "10,000 potential customers in target market"\n    },\n    valueProposition: {\n        headline: "Save 10 hours per week with our automated solution",\n        benefits: [\n            "Reduce manual work by 80%",\n            "Cut operational costs by 30%",\n            "Improve customer satisfaction scores"\n        ],\n        differentiation: "Only solution that integrates with all major platforms"\n    },\n    goToMarket: {\n        channels: ["Direct sales", "Content marketing", "Partnerships", "Referrals"],\n        pricing: {\n            model: "Subscription",\n            tiers: ["Basic: $29/month", "Pro: $99/month", "Enterprise: $299/month"]\n        },\n        positioning: "The premium solution for growing businesses"\n    },\n    launchSequence: {\n        week1: "Soft launch to beta users",\n        week2: "Collect testimonials and case studies",\n        week3: "Press release and media outreach",\n        week4: "Social media campaign launch",\n        week5: "Email marketing to prospect list",\n        week6: "Partnership announcements",\n        week7: "Paid advertising campaign",\n        week8: "Webinar series launch"\n    },\n    successCriteria: {\n        month1: "100 paying customers, $10K MRR",\n        month3: "500 customers, $50K MRR, 4.5+ NPS",\n        month6: "1000 customers, $100K MRR, profitable unit economics"\n    }\n};\n```',
                  
                  '**Common Launch Mistakes to Avoid:**\n• **Launching Too Early**: Not enough market validation or product development\n• **Launching Too Late**: Missing market opportunity or competitive advantage\n• **Poor Timing**: Launching during holidays, major events, or economic downturns\n• **Insufficient Preparation**: Not having systems, processes, or team ready\n• **Weak Messaging**: Unclear value proposition or confusing marketing\n• **No Launch Plan**: Ad-hoc approach without coordinated strategy\n\n**Launch Checklist:**\n```javascript\n// Pre-Launch Checklist\nconst launchChecklist = {\n    product: [\n        "✓ MVP fully functional and tested",\n        "✓ Core features working perfectly",\n        "✓ User onboarding flow optimized",\n        "✓ Mobile-responsive design",\n        "✓ Performance optimized"\n    ],\n    marketing: [\n        "✓ Website and landing pages ready",\n        "✓ Social media accounts set up",\n        "✓ Email marketing system configured",\n        "✓ Content calendar planned",\n        "✓ Press kit and media materials ready"\n    ],\n    operations: [\n        "✓ Customer support system in place",\n        "✓ Payment processing configured",\n        "✓ Analytics and tracking set up",\n        "✓ Legal terms and privacy policy",\n        "✓ Team roles and responsibilities defined"\n    ],\n    sales: [\n        "✓ Sales process documented",\n        "✓ CRM system configured",\n        "✓ Pricing strategy finalized",\n        "✓ Sales materials created",\n        "✓ Demo and trial process ready"\n    ]\n};\n```'
                ],
                visualAid: '/assets/images/teen-adult/exercises/business-launch-process.svg'
              },
              {
                id: 'first-customers',
                title: 'Getting Your First Customers',
                content: 'Your first customers are the most important. They validate your idea and provide feedback to improve your product.',
                type: 'example',
                examples: [
                  '**The First Customer Strategy:**\n• **Start Small**: Focus on 10-20 ideal customers first\n• **Personal Touch**: Direct, one-on-one outreach and relationship building\n• **Value First**: Provide value before asking for anything in return\n• **Feedback Loop**: Actively seek and implement customer feedback\n• **Referral Engine**: Turn first customers into advocates and referrers\n\n**Customer Acquisition Channels:**\n```javascript\n// First Customer Acquisition Strategy\nconst firstCustomerStrategy = {\n    personalNetwork: {\n        approach: "Friends, family, colleagues, former clients",\n        message: "I\'m building something that solves [problem]. Would you be interested in trying it?",\n        goal: "Get 5-10 initial users for feedback",\n        timeline: "Week 1-2"\n    },\n    directOutreach: {\n        approach: "LinkedIn, email, cold calls to target audience",\n        message: "I noticed you [specific pain point]. I built a solution that [benefit].",\n        goal: "Get 10-15 qualified prospects",\n        timeline: "Week 2-4"\n    },\n    contentMarketing: {\n        approach: "Blog posts, social media, webinars, podcasts",\n        message: "Share valuable insights and establish expertise",\n        goal: "Build audience and attract inbound leads",\n        timeline: "Week 3-8"\n    },\n    partnerships: {\n        approach: "Complementary businesses, influencers, communities",\n        message: "Let\'s collaborate to serve our mutual customers better",\n        goal: "Access to partner\'s customer base",\n        timeline: "Week 4-12"\n    },\n    events: {\n        approach: "Meetups, conferences, trade shows, networking events",\n        message: "Face-to-face relationship building and demos",\n        goal: "Build relationships and get direct feedback",\n        timeline: "Ongoing"\n    }\n};\n```',
                  
                  '**Customer Validation Framework:**\n• **Problem Validation**: Do they have the problem you\'re solving?\n• **Solution Validation**: Does your solution actually solve their problem?\n• **Market Validation**: Are they willing to pay for your solution?\n• **Product-Market Fit**: Do they love your product and tell others?\n\n**Validation Questions & Metrics:**\n```javascript\n// Customer Validation Framework\nconst validationFramework = {\n    problemValidation: {\n        questions: [\n            "What\'s your biggest challenge with [problem area]?",\n            "How much time/money does this problem cost you?",\n            "What solutions have you tried before?",\n            "How important is solving this problem to you?"\n        ],\n        metrics: {\n            problemSeverity: "Scale 1-10",\n            currentSpend: "Dollars per month/year",\n            timeWasted: "Hours per week",\n            priority: "High/Medium/Low"\n        }\n    },\n    solutionValidation: {\n        questions: [\n            "Does this solution address your main problem?",\n            "What would you change about this solution?",\n            "How does this compare to your current approach?",\n            "What features are most important to you?"\n        ],\n        metrics: {\n            solutionFit: "Scale 1-10",\n            featurePriority: "Ranked list",\n            improvementSuggestions: "Qualitative feedback",\n            comparisonScore: "vs current solution"\n        }\n    },\n    marketValidation: {\n        questions: [\n            "Would you pay $X for this solution?",\n            "What\'s your budget for this type of solution?",\n            "Who else in your organization would use this?",\n            "When would you need this solution?"\n        ],\n        metrics: {\n            willingnessToPay: "Yes/No + amount",\n            budgetRange: "Dollar range",\n            decisionTimeline: "Days/weeks/months",\n            buyingProcess: "Who\'s involved in decisions"\n        }\n    },\n    productMarketFit: {\n        questions: [\n            "How disappointed would you be if this product disappeared?",\n            "Would you recommend this to a colleague?",\n            "What\'s the main benefit you get from this product?",\n            "How has this improved your work/life?"\n        ],\n        metrics: {\n            npsScore: "Net Promoter Score",\n            retentionRate: "Monthly retention %",\n            referralRate: "% who refer others",\n            usageFrequency: "Times per week/month"\n        }\n    }\n};\n```',
                  
                  '**First Customer Outreach Templates:**\n• **Email Template**: Professional, personalized, value-focused\n• **LinkedIn Message**: Brief, relevant, clear call-to-action\n• **Cold Call Script**: Problem-focused, benefit-driven, next steps\n• **Demo Presentation**: Customer-centric, interactive, outcome-focused\n\n**Outreach Templates:**\n```javascript\n// First Customer Outreach Templates\nconst outreachTemplates = {\n    emailTemplate: {\n        subject: "Quick question about [specific problem]",\n        body: `Hi [Name],\n\nI noticed you [specific observation about their work/company].\n\nI\'m working on a solution that helps [target audience] [specific benefit].\n\nWould you be open to a 15-minute call to share your thoughts on [specific problem]?\n\nI\'d love to learn from your experience and see if there\'s a way I can help.\n\nBest regards,\n[Your Name]`,\n        followUp: "If no response in 3 days, send a brief follow-up"\n    },\n    linkedinMessage: {\n        message: `Hi [Name], I saw your post about [relevant topic]. I\'m building a solution for [problem] and would love to get your perspective. Would you be open to a quick 10-minute call?`,\n        maxLength: 300,\n        personalization: "Reference their recent posts or company updates"\n    },\n    coldCallScript: {\n        opening: "Hi [Name], this is [Your Name] from [Company]. I\'m calling because I noticed [specific observation] and I think I can help with [specific problem]."\n        valueProposition: "We help [target audience] [specific benefit] by [how you do it]."\n        qualification: "Are you the right person to talk to about [problem area]?"\n        nextSteps: "I\'d love to show you a quick demo. When would be a good time for a 15-minute call?"\n    },\n    demoPresentation: {\n        structure: [\n            "Agenda (2 minutes)",\n            "Problem validation (3 minutes)",\n            "Solution demo (8 minutes)",\n            "Q&A and next steps (2 minutes)"\n        ],\n        keyPoints: [\n            "Focus on their specific pain points",\n            "Show, don\'t just tell",\n            "Ask for feedback throughout",\n            "End with clear next steps"\n        ]\n    }\n};\n```',
                  
                  '**Converting First Customers to Advocates:**\n• **Exceptional Experience**: Over-deliver on your promises\n• **Regular Communication**: Check in frequently, ask for feedback\n• **Quick Response**: Address issues and requests immediately\n• **Value Addition**: Provide extra value beyond what they paid for\n• **Recognition**: Acknowledge and thank them publicly\n\n**Advocate Development Process:**\n```javascript\n// Converting Customers to Advocates\nconst advocateDevelopment = {\n    onboarding: {\n        goal: "Ensure successful first experience",\n        activities: [\n            "Personal welcome call",\n            "Custom setup assistance",\n            "Training session",\n            "Success metrics definition"\n        ],\n        timeline: "First 2 weeks"\n    },\n    relationshipBuilding: {\n        goal: "Build strong personal connection",\n        activities: [\n            "Weekly check-in calls",\n            "Feature request prioritization",\n            "Early access to new features",\n            "Exclusive content and insights"\n        ],\n        timeline: "Ongoing"\n    },\n    valueMaximization: {\n        goal: "Help them achieve maximum value",\n        activities: [\n            "ROI analysis and reporting",\n            "Best practices sharing",\n            "Integration assistance",\n            "Performance optimization"\n        ],\n        timeline: "Monthly"\n    },\n    advocacyActivation: {\n        goal: "Turn them into active promoters",\n        activities: [\n            "Case study development",\n            "Referral program introduction",\n            "Testimonial collection",\n            "Speaking opportunities"\n        ],\n        timeline: "After 3 months"\n    },\n    rewards: {\n        goal: "Recognize and reward advocacy",\n        activities: [\n            "Referral bonuses",\n            "Public recognition",\n            "Exclusive events",\n            "Premium features access"\n        ],\n        timeline: "Ongoing"\n    }\n};\n```'
                ],
                visualAid: '/assets/images/teen-adult/exercises/customer-acquisition-funnel.svg'
              },
              {
                id: 'interactive-demo',
                title: 'See It in Action',
                content: 'Let\'s explore how successful entrepreneurs launched their businesses and acquired their first customers.',
                type: 'interactive',
                interactiveElement: 'marketing-demo'
              },
              {
                id: 'growth-strategies',
                title: 'Scaling Your Business',
                content: 'Once you have your first customers, focus on growth. This means finding more customers and improving your product.',
                type: 'visual',
                examples: [
                  '**The 4 Pillars of Sustainable Growth:**\n• **Organic Growth**: Word of mouth, content marketing, SEO, referrals\n• **Paid Growth**: Digital advertising, influencer marketing, sponsored content\n• **Strategic Growth**: Partnerships, market expansion, joint ventures\n• **Product Growth**: Feature development, customer experience, upselling\n\n**Growth Strategy Framework:**\n```javascript\n// Comprehensive Growth Strategy\nconst growthStrategy = {\n    organicGrowth: {\n        wordOfMouth: {\n            tactics: ["Referral programs", "Customer testimonials", "Case studies", "User-generated content"],\n            metrics: ["Referral rate", "NPS score", "Customer satisfaction", "Social mentions"],\n            timeline: "Ongoing",\n            cost: "Low",\n            scalability: "High"\n        },\n        contentMarketing: {\n            tactics: ["Blog posts", "Video content", "Podcasts", "Webinars", "E-books"],\n            metrics: ["Website traffic", "Lead generation", "Engagement rate", "Conversion rate"],\n            timeline: "3-6 months to see results",\n            cost: "Medium",\n            scalability: "High"\n        },\n        seo: {\n            tactics: ["Keyword optimization", "Link building", "Local SEO", "Technical SEO"],\n            metrics: ["Search rankings", "Organic traffic", "Click-through rate", "Domain authority"],\n            timeline: "6-12 months to see results",\n            cost: "Medium",\n            scalability: "Very High"\n        }\n    },\n    paidGrowth: {\n        digitalAdvertising: {\n            platforms: ["Google Ads", "Facebook", "Instagram", "LinkedIn", "Twitter"],\n            metrics: ["Cost per click", "Conversion rate", "ROAS", "Customer acquisition cost"],\n            timeline: "Immediate results",\n            cost: "High",\n            scalability: "Very High"\n        },\n        influencerMarketing: {\n            tactics: ["Micro-influencers", "Macro-influencers", "Celebrity endorsements", "User-generated content"],\n            metrics: ["Reach", "Engagement", "Conversions", "Brand awareness"],\n            timeline: "1-3 months",\n            cost: "High",\n            scalability: "Medium"\n        }\n    },\n    strategicGrowth: {\n        partnerships: {\n            types: ["Channel partnerships", "Technology integrations", "Co-marketing", "Distribution deals"],\n            metrics: ["Partner revenue", "New customer acquisition", "Market expansion", "Brand reach"],\n            timeline: "3-12 months",\n            cost: "Medium",\n            scalability: "High"\n        },\n        marketExpansion: {\n            approaches: ["Geographic expansion", "New customer segments", "Product line extension", "Channel expansion"],\n            metrics: ["Market penetration", "Revenue growth", "Customer acquisition", "Market share"],\n            timeline: "6-18 months",\n            cost: "High",\n            scalability: "Very High"\n        }\n    },\n    productGrowth: {\n        featureDevelopment: {\n            focus: ["Customer-requested features", "Competitive advantages", "Market gaps", "Technology trends"],\n            metrics: ["Feature adoption", "User engagement", "Customer satisfaction", "Retention rate"],\n            timeline: "1-6 months per feature",\n            cost: "Medium",\n            scalability: "High"\n        },\n        customerExperience: {\n            improvements: ["Onboarding optimization", "Support automation", "User interface", "Performance"],\n            metrics: ["Customer satisfaction", "Support ticket volume", "User retention", "Time to value"],\n            timeline: "Ongoing",\n            cost: "Medium",\n            scalability: "High"\n        }\n    }\n};\n```',
                  
                  '**Growth Metrics & KPIs:**\n• **Customer Metrics**: CAC, CLV, LTV:CAC ratio, churn rate, retention rate\n• **Revenue Metrics**: MRR, ARR, growth rate, revenue per customer, gross margin\n• **Product Metrics**: DAU/MAU, feature adoption, user engagement, time to value\n• **Marketing Metrics**: Conversion rates, cost per acquisition, ROI, attribution\n\n**Growth Dashboard:**\n```javascript\n// Growth Metrics Dashboard\nconst growthDashboard = {\n    customerMetrics: {\n        cac: 75, // Customer Acquisition Cost\n        clv: 1200, // Customer Lifetime Value\n        ltvCacRatio: 16, // Should be 3:1 or higher\n        churnRate: 0.05, // 5% monthly churn\n        retentionRate: 0.95, // 95% monthly retention\n        npsScore: 65, // Net Promoter Score\n        referralRate: 0.25 // 25% of customers refer others\n    },\n    revenueMetrics: {\n        mrr: 50000, // Monthly Recurring Revenue\n        arr: 600000, // Annual Recurring Revenue\n        growthRate: 0.15, // 15% month-over-month growth\n        revenuePerCustomer: 200, // Average revenue per customer\n        grossMargin: 0.75, // 75% gross margin\n        burnRate: 15000, // Monthly burn rate\n        runway: 24 // Months of runway remaining\n    },\n    productMetrics: {\n        dau: 2500, // Daily Active Users\n        mau: 15000, // Monthly Active Users\n        stickiness: 0.17, // DAU/MAU ratio\n        timeToValue: 7, // Days to first value\n        featureAdoption: 0.6, // 60% feature adoption rate\n        userEngagement: 0.8, // 80% weekly active users\n        supportTickets: 50 // Per 1000 customers\n    },\n    marketingMetrics: {\n        conversionRate: 0.08, // 8% conversion rate\n        costPerLead: 25, // Cost per qualified lead\n        leadToCustomerRate: 0.15, // 15% lead to customer conversion\n        marketingROI: 3.5, // 3.5x return on marketing investment\n        organicTraffic: 10000, // Monthly organic visitors\n        paidTraffic: 5000, // Monthly paid visitors\n        socialEngagement: 0.05 // 5% social media engagement rate\n    }\n};\n```',
                  
                  '**Scaling Operations:**\n• **Systems & Processes**: Automate repetitive tasks, standardize workflows\n• **Team Building**: Hire the right people, create clear roles and responsibilities\n• **Technology Stack**: Invest in tools that scale with your business\n• **Customer Support**: Build scalable support systems and processes\n• **Financial Management**: Implement proper accounting, budgeting, and forecasting\n\n**Operational Scaling Framework:**\n```javascript\n// Operational Scaling Strategy\nconst operationalScaling = {\n    systemsAndProcesses: {\n        automation: {\n            areas: ["Lead qualification", "Customer onboarding", "Support tickets", "Reporting"],\n            tools: ["CRM automation", "Email sequences", "Chatbots", "Analytics dashboards"],\n            benefits: ["Reduced manual work", "Consistent quality", "24/7 availability", "Scalable operations"]\n        },\n        standardization: {\n            areas: ["Sales process", "Customer support", "Product development", "Quality assurance"],\n            documentation: ["Process maps", "Standard operating procedures", "Training materials", "Best practices"],\n            benefits: ["Consistent results", "Easier training", "Quality control", "Knowledge retention"]\n        }\n    },\n    teamBuilding: {\n        hiring: {\n            priorities: ["Culture fit", "Skills and experience", "Growth potential", "Diversity"],\n            process: ["Job descriptions", "Interview process", "Reference checks", "Onboarding"],\n            roles: ["Sales", "Marketing", "Product", "Engineering", "Customer Success"]\n        },\n        management: {\n            structure: ["Clear reporting lines", "Regular 1:1s", "Performance reviews", "Career development"],\n            culture: ["Values alignment", "Open communication", "Recognition programs", "Team building"],\n            retention: ["Competitive compensation", "Growth opportunities", "Work-life balance", "Meaningful work"]\n        }\n    },\n    technologyStack: {\n        core: ["CRM", "Marketing automation", "Analytics", "Customer support", "Project management"],\n        integrations: ["API connections", "Data synchronization", "Workflow automation", "Reporting"],\n        scalability: ["Cloud infrastructure", "Database optimization", "Performance monitoring", "Security"]\n    },\n    customerSupport: {\n        channels: ["Email", "Chat", "Phone", "Self-service", "Community forums"],\n        automation: ["FAQ bots", "Ticket routing", "Response templates", "Escalation rules"],\n        metrics: ["Response time", "Resolution time", "Customer satisfaction", "First contact resolution"]\n    },\n    financialManagement: {\n        accounting: ["Bookkeeping", "Financial reporting", "Tax compliance", "Audit preparation"],\n        budgeting: ["Monthly budgets", "Forecasting", "Variance analysis", "Cash flow management"],\n        metrics: ["Revenue recognition", "Cost tracking", "Profitability analysis", "Unit economics"]\n    }\n};\n```',
                  
                  '**Common Growth Challenges & Solutions:**\n• **Hiring Challenges**: Finding the right talent, competing for top candidates\n• **Cash Flow Management**: Balancing growth investment with profitability\n• **Quality Control**: Maintaining quality while scaling operations\n• **Market Saturation**: Finding new growth opportunities\n• **Competition**: Staying ahead of competitors and market changes\n\n**Growth Challenge Solutions:**\n```javascript\n// Growth Challenge Solutions\nconst growthChallenges = {\n    hiringChallenges: {\n        problem: "Difficulty finding and retaining top talent",\n        solutions: [\n            "Build strong employer brand and culture",\n            "Offer competitive compensation and benefits",\n            "Provide growth opportunities and career development",\n            "Use employee referrals and networking",\n            "Partner with universities and bootcamps"\n        ],\n        metrics: ["Time to hire", "Employee retention", "Employee satisfaction", "Referral rate"]\n    },\n    cashFlowManagement: {\n        problem: "Balancing growth investment with cash flow",\n        solutions: [\n            "Implement accurate forecasting and budgeting",\n            "Optimize pricing and payment terms",\n            "Diversify revenue streams",\n            "Secure appropriate funding",\n            "Monitor key financial metrics closely"\n        ],\n        metrics: ["Cash runway", "Burn rate", "Revenue growth", "Profit margins"]\n    },\n    qualityControl: {\n        problem: "Maintaining quality while scaling",\n        solutions: [\n            "Implement quality assurance processes",\n            "Invest in training and development",\n            "Use technology to maintain consistency",\n            "Regular customer feedback collection",\n            "Continuous improvement culture"\n        ],\n        metrics: ["Customer satisfaction", "Quality scores", "Error rates", "Customer complaints"]\n    },\n    marketSaturation: {\n        problem: "Finding new growth opportunities",\n        solutions: [\n            "Expand to new geographic markets",\n            "Target new customer segments",\n            "Develop new products or services",\n            "Explore adjacent markets",\n            "Consider acquisitions or partnerships"\n        ],\n        metrics: ["Market penetration", "New customer acquisition", "Revenue diversification", "Market share"]\n    },\n    competition: {\n        problem: "Staying competitive in changing market",\n        solutions: [\n            "Focus on unique value proposition",\n            "Invest in innovation and R&D",\n            "Build strong customer relationships",\n            "Monitor competitive landscape",\n            "Differentiate through superior service"\n        ],\n        metrics: ["Market share", "Customer retention", "Competitive win rate", "Brand awareness"]\n    }\n};\n```'
                ],
                visualAid: '/assets/images/teen-adult/exercises/business-growth-strategies.svg'
              }
            ]
          },
          exercises: [
            {
              id: 'first-customers',
              question: 'How do you get your first customers?',
              options: [
                'Direct outreach to target audience',
                'Wait for them to find you',
                'Mass advertising',
                'Hope word spreads'
              ],
              correctAnswer: 'Direct outreach to target audience',
              feedback: {
                correct: 'Perfect! Early customers come from proactive, personal outreach!',
                incorrect: ['Don\'t wait - actively reach out to ideal customers!']
              },
              explanation: 'Successful founders hustle to find their first customers directly.'
            },
            {
              id: 'product-market-fit',
              question: 'What is product-market fit?',
              options: [
                'When customers love your product and tell others',
                'When you have a working product',
                'When you make your first sale',
                'When you get funding'
              ],
              correctAnswer: 'When customers love your product and tell others',
              feedback: {
                correct: 'Yes! Product-market fit means organic growth from happy customers!',
                incorrect: ['True PMF creates word-of-mouth growth!']
              },
              explanation: 'Product-market fit is the holy grail of startups.'
            },
            {
              id: 'growth-strategies',
              question: 'What is the most cost-effective growth strategy?',
              options: [
                'Word of mouth from happy customers',
                'Paid advertising',
                'Hiring salespeople',
                'Discounts and promotions'
              ],
              correctAnswer: 'Word of mouth from happy customers',
              feedback: {
                correct: 'Exactly! Happy customers are your best marketers!',
                incorrect: ['The best marketing is a product people love!']
              },
              explanation: 'Word of mouth is free and converts at the highest rate.'
            },
            {
              id: 'pivot-or-persevere',
              question: 'When should you pivot your business?',
              options: [
                'When data shows customers don\'t want what you\'re selling',
                'After the first month',
                'Never - stay committed',
                'When competitors appear'
              ],
              correctAnswer: 'When data shows customers don\'t want what you\'re selling',
              feedback: {
                correct: 'Right! Let data, not ego, guide your decisions!',
                incorrect: ['Be stubborn on vision, flexible on details!']
              },
              explanation: 'Successful entrepreneurs adapt based on customer feedback.'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'opportunity-discovery',
          title: 'Finding Your Opportunity',
          description: 'Identify and validate business ideas',
          modules: ['finding-opportunities'],
          requiredScore: 75
        },
        {
          id: 'business-strategy',
          title: 'Business Strategy',
          description: 'Design your business model',
          modules: ['business-models'],
          requiredScore: 80
        },
        {
          id: 'launch-execution',
          title: 'Launch & Grow',
          description: 'Execute and scale your business',
          modules: ['launching-your-business'],
          requiredScore: 80
        }
      ],
      finalProject: {
        title: 'Launch Your First Business',
        description: 'Take an idea from concept to first paying customers',
        requirements: [
          'Identify a problem and validate with 10 potential customers',
          'Create a lean business plan (1 page)',
          'Build MVP or test offering',
          'Acquire 5 paying customers',
          'Document lessons learned and next steps'
        ]
      }
    }
  },
  {
    id: 'personal-finance',
    title: 'Personal Finance Mastery',
    description: 'Take control of your financial future! Learn budgeting, saving, investing, and building wealth from an early age.',
    ageGroup: 'teen-adult',
    duration: '2.5 hours',
    difficulty: 'beginner',
    requiredScore: 75,
    prerequisites: [],
    skills: [
      {
        id: 'budgeting',
        name: 'Budgeting',
        description: 'Track and manage your money effectively',
        level: 2,
        category: 'finance'
      },
      {
        id: 'investing',
        name: 'Investing',
        description: 'Grow wealth through smart investments',
        level: 2,
        category: 'finance'
      },
      {
        id: 'financial-planning',
        name: 'Financial Planning',
        description: 'Plan for long-term financial goals',
        level: 2,
        category: 'finance'
      }
    ],
    modules: [
      {
        id: 'money-basics',
        title: 'Money Management Fundamentals',
        type: 'interactive',
        content: {
          theory: 'Financial literacy is a life skill that schools rarely teach. Master the basics of earning, spending, saving, and growing money.\n\n**Why Financial Literacy Matters:**\nMost schools don\'t teach you about money. Yet it affects EVERYTHING - your stress levels, opportunities, freedom, and life choices.\n\n**The Golden Rules of Money:**\n\n1. **Pay Yourself First**: Save 20% before spending on anything else\n2. **Live Below Your Means**: Spend less than you earn\n3. **Start Early**: Time is your biggest wealth-building advantage\n4. **Avoid Consumer Debt**: Credit cards at 20% APR destroy wealth\n\n**The 50/30/20 Budget:**\n• 50% = NEEDS (rent, food, utilities, transportation)\n• 30% = WANTS (entertainment, dining out, hobbies)\n• 20% = SAVINGS & INVESTING (future you will thank you!)\n\n**Emergency Fund:**\nBuild 3-6 months of expenses in savings BEFORE investing. This is your financial safety net.\n\n**Real Teen Example:**\nMaria, 17:\n• Side hustle: $500/month\n• Saves $100/month (20%)\n• At 18: Has $1,200 emergency fund\n• Starts investing $100/month in index funds\n• By 30: Has $50,000+ (thanks to compound interest!)\n• By 65: Millionaire (without increasing contributions!)\n\n**The Compound Interest Secret:**\n$100/month invested from age 18 → $1.1 MILLION by 65\n$100/month invested from age 35 → $185,000 by 65\nStarting 17 years earlier = 6X more money!\n\n**Take Action:**\nTrack every dollar for one month. You\'ll be shocked where money goes. Small leaks sink big ships!',
          lesson: {
            title: 'Understanding the 50/30/20 Budgeting Rule',
            description: 'Learn how to allocate your income effectively using the proven 50/30/20 rule',
            steps: [
              {
                id: 'concept-intro',
                title: 'What is the 50/30/20 Rule?',
                content: 'The 50/30/20 rule is a simple budgeting framework that helps you allocate your income into three categories: 50% for needs, 30% for wants, and 20% for savings and debt repayment.',
                type: 'concept',
                examples: [
                  'Needs: Rent, groceries, utilities, insurance',
                  'Wants: Entertainment, dining out, hobbies',
                  'Savings: Emergency fund, retirement, investments',
                  'Correct! Stocks make you an owner, bonds make you a lender!',
                  'Emergency fund: 3-6 months of expenses',
                  'Start investing early for compound interest benefits'
                ]
              },
              {
                id: 'interactive-demo',
                title: 'Try the 50/30/20 Calculator',
                content: 'Use this interactive calculator to see how the 50/30/20 rule applies to your income. Enter your monthly income and watch the magic happen!',
                type: 'interactive',
                interactiveElement: 'budgeting-calculator'
              },
              {
                id: 'real-world-example',
                title: 'Real-World Application',
                content: 'See how Maria, a 17-year-old with a $500/month side hustle, applies the 50/30/20 rule to build her financial future.',
                type: 'example',
                visualAid: '/assets/images/teen-adult/exercises/budgeting-example.svg',
                examples: [
                  'Maria earns $500/month from her side hustle',
                  '50% ($250) goes to needs: school supplies, transportation, phone bill',
                  '30% ($150) goes to wants: entertainment, dining out, hobbies',
                  '20% ($100) goes to savings: emergency fund and future investments',
                  'By age 18: She has $1,200 emergency fund',
                  'Starts investing $100/month in index funds',
                  'By age 30: Has $50,000+ (thanks to compound interest!)',
                  'By age 65: Millionaire (without increasing contributions!)'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'budgeting-rule',
              question: 'What is the 50/30/20 budgeting rule?',
              options: [
                '50% needs, 30% wants, 20% savings',
                '50% savings, 30% needs, 20% wants',
                '50% wants, 30% needs, 20% bills',
                '50% income, 30% taxes, 20% expenses'
              ],
              correctAnswer: '50% needs, 30% wants, 20% savings',
              feedback: {
                correct: 'Perfect! This simple rule helps balance life today with security tomorrow!',
                incorrect: ['Needs first, wants second, savings always!']
              },
              explanation: 'The 50/30/20 rule provides a simple framework for balanced finances.'
            },
            {
              id: 'emergency-fund',
              question: 'How much should you have in an emergency fund?',
              options: [
                '3-6 months of expenses',
                'One month of income',
                'As much as possible',
                '$100'
              ],
              correctAnswer: '3-6 months of expenses',
              feedback: {
                correct: 'Yes! This cushion protects you from unexpected financial shocks!',
                incorrect: ['Aim for 3-6 months of expenses to handle emergencies!']
              },
              explanation: 'Emergency funds provide financial security and peace of mind.'
            },
            {
              id: 'good-vs-bad-debt',
              question: 'What is "good debt"?',
              options: [
                'Debt that increases your earning potential or net worth',
                'Any debt with low interest',
                'Credit card debt',
                'There is no such thing'
              ],
              correctAnswer: 'Debt that increases your earning potential or net worth',
              feedback: {
                correct: 'Exactly! Education or business debt can be investments in your future!',
                incorrect: ['Good debt helps you earn more or build wealth!']
              },
              explanation: 'Strategic debt can accelerate wealth building when used wisely.'
            },
            {
              id: 'compound-interest',
              question: 'Why start investing early?',
              options: [
                'Compound interest multiplies growth over time',
                'Markets always go up',
                'You have more money when young',
                'It is easier when young'
              ],
              correctAnswer: 'Compound interest multiplies growth over time',
              feedback: {
                correct: 'Perfect! Time is your biggest advantage in wealth building!',
                incorrect: ['Compound interest makes time your most valuable asset!']
              },
              explanation: 'Starting early allows compound interest to work its magic.'
            }
          ]
        }
      },
      {
        id: 'investing-basics',
        title: 'Introduction to Investing',
        type: 'interactive',
        content: {
          theory: 'Investing isn\'t gambling - it\'s strategic wealth building. Learn the fundamentals of stocks, bonds, index funds, and building a diversified portfolio.',
          lesson: {
            title: 'Understanding Investment Fundamentals',
            description: 'Learn the basics of stocks, bonds, and building a diversified portfolio',
            steps: [
              {
                id: 'concept-intro',
                title: 'What is Investing?',
                content: 'Investing is putting your money to work to earn more money over time. It\'s not gambling - it\'s strategic wealth building through ownership and lending.',
                type: 'concept',
                examples: [
                  '**The Foundation of Wealth Building:**\n• **Investing vs. Saving**: Saving preserves money, investing grows it\n• **Compound Growth**: Your money earns money, which earns more money\n• **Time Value of Money**: $1 today is worth more than $1 tomorrow\n• **Risk vs. Return**: Higher potential returns come with higher risk\n• **Diversification**: Don\'t put all your eggs in one basket\n\n**Investment Asset Classes:**\n```javascript\n// Investment Asset Classes Explained\nconst assetClasses = {\n    stocks: {\n        type: "Equity (Ownership)",\n        description: "You own a piece of a company",\n        returns: "Dividends + Price Appreciation",\n        risk: "High",\n        liquidity: "High",\n        example: "Buy Apple stock = own part of Apple Inc."\n    },\n    bonds: {\n        type: "Fixed Income (Lending)",\n        description: "You lend money to companies/governments",\n        returns: "Regular Interest + Principal Return",\n        risk: "Low to Medium",\n        liquidity: "Medium",\n        example: "Buy Treasury bond = lend money to US government"\n    },\n    indexFunds: {\n        type: "Diversified Collection",\n        description: "One fund holds hundreds of stocks/bonds",\n        returns: "Market Average (8-10% historically)",\n        risk: "Medium",\n        liquidity: "High",\n        example: "S&P 500 index fund = owns 500 largest US companies"\n    },\n    realEstate: {\n        type: "Physical Property",\n        description: "Own property, collect rent + appreciation",\n        returns: "Rental Income + Property Value Growth",\n        risk: "Medium",\n        liquidity: "Low",\n        example: "Buy rental property = monthly income + value growth"\n    },\n    commodities: {\n        type: "Physical Goods",\n        description: "Gold, silver, oil, agricultural products",\n        returns: "Price appreciation based on supply/demand",\n        risk: "High",\n        liquidity: "Medium",\n        example: "Buy gold ETF = exposure to gold prices"\n    }\n};\n```',
                  
                  '**The Power of Compound Growth:**\n• **Rule of 72**: Divide 72 by your annual return to see how long it takes to double your money\n• **Time is Your Greatest Asset**: Starting early gives compound growth more time to work\n• **Consistency Beats Perfection**: Regular investing beats trying to time the market\n• **Reinvest Dividends**: Let your earnings work for you\n\n**Compound Growth Examples:**\n```javascript\n// Compound Growth Calculator\nconst compoundGrowth = {\n    ruleOf72: {\n        description: "Time to double your money",\n        formula: "72 ÷ annual return % = years to double",\n        examples: [\n            "8% return = 9 years to double",\n            "10% return = 7.2 years to double",\n            "12% return = 6 years to double"\n        ]\n    },\n    monthlyInvesting: {\n        amount: 200, // $200 per month\n        annualReturn: 0.08, // 8% annual return\n        scenarios: [\n            { years: 10, total: 36000, final: 35000, growth: 0.97 },\n            { years: 20, total: 72000, final: 110000, growth: 1.53 },\n            { years: 30, total: 108000, final: 300000, growth: 2.78 },\n            { years: 40, total: 144000, final: 700000, growth: 4.86 }\n        ]\n    },\n    lumpSum: {\n        amount: 10000, // $10,000 initial investment\n        annualReturn: 0.08, // 8% annual return\n        scenarios: [\n            { years: 10, final: 21600, growth: 2.16 },\n            { years: 20, final: 46600, growth: 4.66 },\n            { years: 30, final: 100600, growth: 10.06 },\n            { years: 40, final: 217200, growth: 21.72 }\n        ]\n    }\n};\n```',
                  
                  '**Investment Principles:**\n• **Diversification**: Spread risk across different assets, sectors, and geographies\n• **Dollar-Cost Averaging**: Invest regularly regardless of market conditions\n• **Long-Term Thinking**: Focus on 10+ year time horizons\n• **Risk Management**: Only invest what you can afford to lose\n• **Tax Efficiency**: Use retirement accounts and tax-advantaged investments\n\n**Risk Tolerance Assessment:**\n```javascript\n// Risk Tolerance Framework\nconst riskTolerance = {\n    conservative: {\n        profile: "Preserve capital, steady income",\n        allocation: "70% bonds, 20% stocks, 10% cash",\n        expectedReturn: "4-6% annually",\n        volatility: "Low",\n        timeHorizon: "1-5 years",\n        suitableFor: "Near retirement, risk-averse investors"\n    },\n    moderate: {\n        profile: "Balance growth and stability",\n        allocation: "50% stocks, 40% bonds, 10% alternatives",\n        expectedReturn: "6-8% annually",\n        volatility: "Medium",\n        timeHorizon: "5-15 years",\n        suitableFor: "Mid-career, balanced approach"\n    },\n    aggressive: {\n        profile: "Maximum growth potential",\n        allocation: "80% stocks, 15% bonds, 5% alternatives",\n        expectedReturn: "8-12% annually",\n        volatility: "High",\n        timeHorizon: "15+ years",\n        suitableFor: "Young investors, long time horizon"\n    }\n};\n```',
                  
                  '**Common Investment Mistakes to Avoid:**\n• **Trying to Time the Market**: Even professionals can\'t predict short-term movements\n• **Chasing Hot Stocks**: Past performance doesn\'t guarantee future results\n• **Panic Selling**: Emotional decisions during market downturns\n• **Over-Diversification**: Too many investments can hurt performance\n• **Ignoring Fees**: High fees eat into returns over time\n• **Not Starting Early**: Every year you wait costs thousands in lost compound growth\n\n**Investment Success Formula:**\n```javascript\n// The Investment Success Formula\nconst successFormula = {\n    startEarly: {\n        importance: "Critical - time is your greatest asset",\n        example: "Starting at 25 vs 35 can mean $500K+ difference",\n        action: "Start investing as soon as you have emergency fund"\n    },\n    investRegularly: {\n        importance: "Consistency beats perfection",\n        example: "Monthly investing smooths out market volatility",\n        action: "Set up automatic monthly investments"\n    },\n    stayDiversified: {\n        importance: "Reduces risk without sacrificing returns",\n        example: "Index funds provide instant diversification",\n        action: "Use low-cost index funds as foundation"\n    },\n    keepCostsLow: {\n        importance: "Fees compound against you",\n        example: "1% fee difference = $100K+ over 30 years",\n        action: "Choose low-cost index funds and ETFs"\n    },\n    stayTheCourse: {\n        importance: "Market timing doesn\'t work",\n        example: "Missing best 10 days cuts returns in half",\n        action: "Stay invested through market cycles"\n    }\n};\n```'
                ],
                visualAid: '/assets/images/teen-adult/exercises/investment-fundamentals.svg'
              },
              {
                id: 'compound-growth',
                title: 'The Power of Compound Growth',
                content: 'Time is your greatest asset in investing. Learn how compound growth can turn small, regular investments into significant wealth over time.',
                type: 'concept',
                examples: [
                  '**Understanding Compound Growth:**\n• **Simple Interest**: You earn interest only on your principal\n• **Compound Interest**: You earn interest on your principal AND previous interest\n• **The Snowball Effect**: Your money grows faster and faster over time\n• **Time is Everything**: Starting 10 years earlier can mean millions more at retirement\n\n**Compound Growth Formula:**\n```javascript\n// Compound Growth Calculator\nconst compoundGrowth = {\n    formula: "A = P(1 + r/n)^(nt)",\n    variables: {\n        A: "Final amount",\n        P: "Principal (initial investment)",\n        r: "Annual interest rate (decimal)",\n        n: "Number of times interest compounds per year",\n        t: "Time in years"\n    },\n    examples: {\n        monthly: {\n            principal: 1000,\n            monthlyContribution: 200,\n            annualRate: 0.08,\n            years: 30,\n            finalValue: 300000,\n            totalContributed: 73000,\n            growth: 4.1\n        },\n        yearly: {\n            principal: 10000,\n            annualContribution: 5000,\n            annualRate: 0.07,\n            years: 25,\n            finalValue: 400000,\n            totalContributed: 135000,\n            growth: 2.0\n        }\n    }\n};\n```',
                  
                  '**The Rule of 72:**\n• **What it is**: A simple way to estimate how long it takes to double your money\n• **Formula**: 72 ÷ annual return rate = years to double\n• **Examples**: 8% return = 9 years to double, 12% return = 6 years to double\n• **Why it matters**: Helps you understand the power of different return rates\n\n**Rule of 72 Examples:**\n```javascript\n// Rule of 72 Calculator\nconst ruleOf72 = {\n    formula: "Years to double = 72 ÷ annual return %",\n    examples: [\n        { return: 3, years: 24, description: "Savings account" },\n        { return: 6, years: 12, description: "Conservative portfolio" },\n        { return: 8, years: 9, description: "Stock market average" },\n        { return: 10, years: 7.2, description: "Aggressive portfolio" },\n        { return: 12, years: 6, description: "High-growth stocks" }\n    ],\n    keyInsight: "Higher returns dramatically reduce time to double your money"\n};\n```',
                  
                  '**Time Value of Money:**\n• **Present Value**: What money today is worth in the future\n• **Future Value**: What money today will be worth in the future\n• **Discount Rate**: The rate used to calculate present value\n• **Inflation Impact**: How inflation reduces purchasing power over time\n\n**Time Value Examples:**\n```javascript\n// Time Value of Money Examples\nconst timeValue = {\n    presentValue: {\n        futureAmount: 100000,\n        years: 20,\n        discountRate: 0.05,\n        presentValue: 37689,\n        meaning: "$100K in 20 years is worth $37,689 today"\n    },\n    futureValue: {\n        presentAmount: 10000,\n        years: 30,\n        growthRate: 0.08,\n        futureValue: 100627,\n        meaning: "$10K today will be worth $100,627 in 30 years"\n    },\n    inflation: {\n        currentAmount: 1000,\n        years: 20,\n        inflationRate: 0.03,\n        realValue: 554,\n        meaning: "$1,000 today will only buy $554 worth of goods in 20 years"\n    }\n};\n```',
                  
                  '**Dollar-Cost Averaging:**\n• **What it is**: Investing a fixed amount regularly regardless of market conditions\n• **Benefits**: Reduces impact of market volatility, removes emotion from investing\n• **Example**: $500 every month whether market is up or down\n• **Why it works**: You buy more shares when prices are low, fewer when high\n\n**Dollar-Cost Averaging Strategy:**\n```javascript\n// Dollar-Cost Averaging Example\nconst dollarCostAveraging = {\n    strategy: {\n        monthlyAmount: 500,\n        frequency: "Monthly",\n        duration: "12 months",\n        totalInvested: 6000\n    },\n    marketScenario: {\n        month1: { price: 100, shares: 5.0, total: 500 },\n        month2: { price: 80, shares: 6.25, total: 1000 },\n        month3: { price: 120, shares: 4.17, total: 1500 },\n        month4: { price: 90, shares: 5.56, total: 2000 },\n        month5: { price: 110, shares: 4.55, total: 2500 },\n        month6: { price: 95, shares: 5.26, total: 3000 },\n        month7: { price: 105, shares: 4.76, total: 3500 },\n        month8: { price: 85, shares: 5.88, total: 4000 },\n        month9: { price: 115, shares: 4.35, total: 4500 },\n        month10: { price: 100, shares: 5.0, total: 5000 },\n        month11: { price: 90, shares: 5.56, total: 5500 },\n        month12: { price: 110, shares: 4.55, total: 6000 }\n    },\n    results: {\n        totalShares: 60.84,\n        averagePrice: 98.62,\n        finalValue: 6692.40,\n        gain: 692.40,\n        return: 11.54\n    },\n    keyBenefit: "Smooths out market volatility and removes timing risk"\n};\n```'
                ],
                visualAid: '/assets/images/teen-adult/exercises/compound-growth.svg'
              },
              {
                id: 'interactive-demo',
                title: 'Explore Investment Types',
                content: 'See how different investment types work and their risk-return profiles.',
                type: 'interactive',
                interactiveElement: 'investment-demo'
              },
              {
                id: 'real-world-example',
                title: 'Real-World Application',
                content: 'See how a young investor builds a diversified portfolio over time.',
                type: 'example',
                examples: [
                  '**Building Your First Investment Portfolio:**\n• **Start with Index Funds**: Get broad market exposure with low costs\n• **Add Individual Stocks**: Focus on companies you understand and believe in\n• **Include Bonds**: Provide stability and income, especially as you age\n• **Rebalance Regularly**: Maintain your target allocation (quarterly or annually)\n• **Reinvest Dividends**: Let compound growth work its magic\n• **Stay the Course**: Don\'t panic during market downturns\n\n**Portfolio Building Strategy:**\n```javascript\n// Young Investor Portfolio Strategy (Age 25-35)\nconst youngInvestorPortfolio = {\n    foundation: {\n        indexFunds: {\n            allocation: "60-70%",\n            examples: ["S&P 500 Index Fund", "Total Stock Market Index", "International Index"],\n            rationale: "Low cost, instant diversification, market returns",\n            rebalance: "Annually"\n        },\n        bonds: {\n            allocation: "20-30%",\n            examples: ["Total Bond Market Index", "Treasury Bonds", "Corporate Bonds"],\n            rationale: "Stability, income, risk reduction",\n            rebalance: "Annually"\n        },\n        individualStocks: {\n            allocation: "10-20%",\n            examples: ["Blue chip stocks", "Growth stocks", "Dividend stocks"],\n            rationale: "Growth potential, learning opportunity",\n            rebalance: "As needed"\n        }\n    },\n    monthlyInvestment: {\n        amount: 500, // $500 per month\n        breakdown: {\n            indexFunds: 350, // 70%\n            bonds: 100, // 20%\n            individualStocks: 50 // 10%\n        },\n        automation: "Set up automatic monthly transfers"\n    },\n    rebalancing: {\n        frequency: "Quarterly",\n        threshold: "5% deviation from target",\n        method: "Sell high, buy low to maintain allocation"\n    }\n};\n```',
                  
                  '**Step-by-Step Portfolio Building Process:**\n• **Step 1**: Build emergency fund (3-6 months expenses)\n• **Step 2**: Contribute to employer 401(k) match (free money!)\n• **Step 3**: Open Roth IRA for tax-free growth\n• **Step 4**: Start with low-cost index funds\n• **Step 5**: Add individual stocks gradually\n• **Step 6**: Increase bond allocation as you age\n\n**Portfolio Examples by Age:**\n```javascript\n// Age-Based Portfolio Allocations\nconst ageBasedPortfolios = {\n    age25to35: {\n        allocation: "80% stocks, 20% bonds",\n        reasoning: "Long time horizon, can handle volatility",\n        focus: "Growth and wealth building",\n        rebalance: "Annually",\n        example: "S&P 500 (60%) + International (20%) + Bonds (20%)"\n    },\n    age35to45: {\n        allocation: "70% stocks, 30% bonds",\n        reasoning: "Still growing, but adding stability",\n        focus: "Growth with some stability",\n        rebalance: "Semi-annually",\n        example: "S&P 500 (50%) + International (20%) + Bonds (30%)"\n    },\n    age45to55: {\n        allocation: "60% stocks, 40% bonds",\n        reasoning: "Approaching retirement, need stability",\n        focus: "Preserve capital while growing",\n        rebalance: "Quarterly",\n        example: "S&P 500 (40%) + International (20%) + Bonds (40%)"\n    },\n    age55plus: {\n        allocation: "50% stocks, 50% bonds",\n        reasoning: "Near or in retirement, capital preservation",\n        focus: "Income and capital preservation",\n        rebalance: "Quarterly",\n        example: "S&P 500 (30%) + International (20%) + Bonds (50%)"\n    }\n};\n```',
                  
                  '**Real-World Investment Scenarios:**\n• **The 25-Year-Old**: $200/month for 40 years = $1M+ at retirement\n• **The 35-Year-Old**: $500/month for 30 years = $700K+ at retirement\n• **The 45-Year-Old**: $1000/month for 20 years = $500K+ at retirement\n• **The Late Starter**: $2000/month for 15 years = $600K+ at retirement\n\n**Investment Success Stories:**\n```javascript\n// Real Investment Success Scenarios\nconst successStories = {\n    earlyStarter: {\n        age: 25,\n        monthlyInvestment: 200,\n        annualReturn: 0.08,\n        years: 40,\n        totalInvested: 96000,\n        finalValue: 1000000,\n        growth: 9.4,\n        key: "Started early, stayed consistent"\n    },\n    midCareer: {\n        age: 35,\n        monthlyInvestment: 500,\n        annualReturn: 0.08,\n        years: 30,\n        totalInvested: 180000,\n        finalValue: 700000,\n        growth: 2.9,\n        key: "Increased contributions as income grew"\n    },\n    lateStarter: {\n        age: 45,\n        monthlyInvestment: 1000,\n        annualReturn: 0.08,\n        years: 20,\n        totalInvested: 240000,\n        finalValue: 500000,\n        growth: 1.1,\n        key: "Higher contributions to catch up"\n    },\n    aggressiveSaver: {\n        age: 30,\n        monthlyInvestment: 1000,\n        annualReturn: 0.10,\n        years: 35,\n        totalInvested: 420000,\n        finalValue: 2000000,\n        growth: 3.8,\n        key: "High contributions + higher returns"\n    }\n};\n```',
                  
                  '**Common Portfolio Mistakes to Avoid:**\n• **Over-Diversification**: Too many funds can hurt performance\n• **Chasing Performance**: Switching funds based on recent returns\n• **Ignoring Fees**: High fees eat into long-term returns\n• **Not Rebalancing**: Letting allocation drift from targets\n• **Emotional Decisions**: Panic selling during market downturns\n• **Market Timing**: Trying to predict short-term movements\n\n**Portfolio Maintenance Checklist:**\n```javascript\n// Monthly Portfolio Maintenance\nconst portfolioMaintenance = {\n    monthly: [\n        "Review account statements",\n        "Check allocation vs targets",\n        "Ensure automatic investments are working",\n        "Monitor fees and expenses"\n    ],\n    quarterly: [\n        "Rebalance if allocation is off by 5%+",\n        "Review and update investment goals",\n        "Check for new low-cost options",\n        "Review tax-loss harvesting opportunities"\n    ],\n    annually: [\n        "Complete portfolio review",\n        "Adjust allocation based on age/goals",\n        "Maximize retirement account contributions",\n        "Review and update beneficiary information"\n    ],\n    asNeeded: [\n        "Major life changes (marriage, kids, job change)",\n        "Market crashes (stay the course!)",\n        "New investment opportunities",\n        "Tax planning opportunities"\n    ]\n};\n```'
                ],
                visualAid: '/assets/images/teen-adult/exercises/portfolio-diversification.svg'
              }
            ]
          },
          exercises: [
            {
              id: 'stocks-vs-bonds',
              question: 'What is the main difference between stocks and bonds?',
              options: [
                'Stocks are ownership, bonds are loans',
                'Stocks are safer than bonds',
                'Bonds grow faster',
                'No real difference'
              ],
              correctAnswer: 'Stocks are ownership, bonds are loans',
              feedback: {
                correct: 'Correct! Stocks make you an owner, bonds make you a lender!',
                incorrect: ['Stocks = ownership in companies, Bonds = loans to companies/governments!']
              },
              explanation: 'Understanding asset classes is fundamental to investing.'
            },
            {
              id: 'diversification',
              question: 'Why diversify your investments?',
              options: [
                'Reduces risk by spreading across multiple assets',
                'Guarantees profits',
                'Looks more professional',
                'Tax benefits'
              ],
              correctAnswer: 'Reduces risk by spreading across multiple assets',
              feedback: {
                correct: 'Yes! Don\'t put all your eggs in one basket!',
                incorrect: ['Diversification protects you if one investment fails!']
              },
              explanation: 'Diversification is the only free lunch in investing.'
            },
            {
              id: 'index-funds',
              question: 'What makes index funds good for beginners?',
              options: [
                'Low cost, instant diversification, match market returns',
                'Guaranteed returns',
                'No risk',
                'Get rich quick'
              ],
              correctAnswer: 'Low cost, instant diversification, match market returns',
              feedback: {
                correct: 'Perfect! Index funds are simple, effective, and proven!',
                incorrect: ['Index funds give you the whole market at low cost!']
              },
              explanation: 'Index funds are the foundation of smart long-term investing.'
            },
            {
              id: 'dollar-cost-averaging',
              question: 'What is dollar-cost averaging?',
              options: [
                'Investing fixed amounts regularly regardless of price',
                'Timing the market perfectly',
                'Buying only when prices drop',
                'Selling high and buying low'
              ],
              correctAnswer: 'Investing fixed amounts regularly regardless of price',
              feedback: {
                correct: 'Exactly! Regular investing removes emotion and timing stress!',
                incorrect: ['Invest consistently regardless of market conditions!']
              },
              explanation: 'Dollar-cost averaging reduces timing risk and builds discipline.'
            }
          ]
        }
      },
      {
        id: 'wealth-building',
        title: 'Building Long-Term Wealth',
        type: 'interactive',
        content: {
          theory: 'Wealth isn\'t built overnight. Learn strategies for growing your net worth through smart decisions, patience, and compound growth.',
          lesson: {
            title: 'When should you start saving for retirement?',
            description: 'Let\'s learn about this topic before we test your knowledge',
            steps: [
              {
                id: 'concept-intro',
                title: 'Understanding the Concept',
                content: 'Time is the most powerful factor in retirement savings.',
                type: 'concept',
                examples: [
                  '**The Retirement Reality:**\n• **Social Security**: Will only cover 40% of pre-retirement income\n• **Pension Plans**: Most companies no longer offer traditional pensions\n• **Life Expectancy**: People live 20+ years in retirement\n• **Healthcare Costs**: $300K+ needed for healthcare in retirement\n• **Inflation**: $1 today = $0.55 in 30 years (3% inflation)\n\n**Why Start Early?**\n```javascript\n// The Power of Starting Early\nconst retirementComparison = {\n    age25: {\n        monthlySavings: 200,\n        years: 40,\n        totalSaved: 96000,\n        finalValue: 1200000,\n        growth: 1150000,\n        key: "Time is your greatest asset"\n    },\n    age35: {\n        monthlySavings: 400,\n        years: 30,\n        totalSaved: 144000,\n        finalValue: 600000,\n        growth: 456000,\n        key: "Need to save 2x more monthly"\n    },\n    age45: {\n        monthlySavings: 800,\n        years: 20,\n        totalSaved: 192000,\n        finalValue: 400000,\n        growth: 208000,\n        key: "Need to save 4x more monthly"\n    },\n    age55: {\n        monthlySavings: 2000,\n        years: 10,\n        totalSaved: 240000,\n        finalValue: 200000,\n        growth: -40000,\n        key: "Almost impossible to catch up"\n    }\n};\n```',
                  
                  '**The Compound Interest Magic:**\n• **Rule of 72**: At 8% return, your money doubles every 9 years\n• **The Snowball Effect**: Your money grows faster and faster over time\n• **Time Value**: $1 invested at 25 = $21 at 65 (8% return)\n• **The Cost of Waiting**: Every year you wait costs you thousands\n\n**Compound Growth Examples:**\n```javascript\n// Compound Growth in Action\nconst compoundExamples = {\n    ruleOf72: {\n        description: "Time to double your money",\n        formula: "72 ÷ annual return % = years to double",\n        examples: [\n            "6% return = 12 years to double",\n            "8% return = 9 years to double",\n            "10% return = 7.2 years to double",\n            "12% return = 6 years to double"\n        ]\n    },\n    monthlyInvesting: {\n        amount: 200,\n        annualReturn: 0.08,\n        scenarios: [\n            { years: 10, total: 24000, final: 35000, growth: 1.46 },\n            { years: 20, total: 48000, final: 110000, growth: 2.29 },\n            { years: 30, total: 72000, final: 300000, growth: 4.17 },\n            { years: 40, total: 96000, final: 1200000, growth: 12.5 }\n        ]\n    },\n    keyInsight: "The last 10 years of growth (30-40) = $900K more than the first 30 years!"\n};\n```',
                  
                  '**Retirement Account Types:**\n• **401(k)**: Employer-sponsored, pre-tax contributions, employer match\n• **Roth IRA**: After-tax contributions, tax-free growth and withdrawals\n• **Traditional IRA**: Pre-tax contributions, tax-deferred growth\n• **HSA**: Triple tax advantage for healthcare expenses\n\n**Account Comparison:**\n```javascript\n// Retirement Account Comparison\nconst accountTypes = {\n    "401k": {\n        contributionLimit: 23000, // 2024 limit\n        taxTreatment: "Pre-tax contributions",\n        employerMatch: "Yes, up to employer limit",\n        withdrawalAge: 59.5,\n        requiredDistributions: "Yes, at 73",\n        bestFor: "Full-time employees with employer match"\n    },\n    "rothIRA": {\n        contributionLimit: 7000, // 2024 limit\n        taxTreatment: "After-tax contributions",\n        employerMatch: "No",\n        withdrawalAge: "Contributions anytime, earnings at 59.5",\n        requiredDistributions: "No",\n        bestFor: "Young investors, low current tax bracket"\n    },\n    "traditionalIRA": {\n        contributionLimit: 7000, // 2024 limit\n        taxTreatment: "Pre-tax contributions",\n        employerMatch: "No",\n        withdrawalAge: 59.5,\n        requiredDistributions: "Yes, at 73",\n        bestFor: "High current tax bracket, self-employed"\n    },\n    "hsa": {\n        contributionLimit: 4300, // 2024 individual limit\n        taxTreatment: "Triple tax advantage",\n        employerMatch: "Sometimes",\n        withdrawalAge: "Any age for qualified medical expenses",\n        requiredDistributions: "No",\n        bestFor: "High-deductible health plan holders"\n    }\n};\n```',
                  
                  '**Common Retirement Mistakes:**\n• **Starting Too Late**: Waiting until 40+ to start saving\n• **Not Taking Employer Match**: Leaving free money on the table\n• **Underestimating Needs**: Not saving enough for retirement\n• **Panic Selling**: Selling during market downturns\n• **Ignoring Inflation**: Not accounting for rising costs\n• **No Emergency Fund**: Tapping retirement accounts for emergencies\n\n**Retirement Success Formula:**\n```javascript\n// The Retirement Success Formula\nconst retirementSuccess = {\n    startEarly: {\n        importance: "Critical - time is your greatest asset",\n        example: "Starting at 25 vs 35 = $500K+ difference",\n        action: "Start saving as soon as you have income"\n    },\n    saveEnough: {\n        importance: "Save 15-20% of income for retirement",\n        example: "$50K income = $7.5K-10K annually",\n        action: "Automate monthly contributions"\n    },\n    useTaxAdvantages: {\n        importance: "Maximize 401(k) match, then Roth IRA",\n        example: "Employer match = 100% immediate return",\n        action: "Contribute enough to get full employer match"\n    },\n    investWisely: {\n        importance: "Use low-cost index funds for long-term growth",\n        example: "S&P 500 index fund = 8-10% historical return",\n        action: "Choose target-date funds or index funds"\n    },\n    stayTheCourse: {\n        importance: "Don\'t panic during market downturns",\n        example: "2008 crash: Market recovered in 4 years",\n        action: "Stay invested, rebalance annually"\n    }\n};\n```'
                ],
                visualAid: '/assets/images/teen-adult/exercises/retirement-timeline.svg'
              },
              {
                id: 'exercise-1-compound-magic',
                type: 'interactive',
                title: '💰 Exercise 1: Compound Interest Magic',
                content: 'Discover the incredible power of compound interest! See how small, regular investments grow into massive wealth over time.',
                interactiveElement: 'compound-interest-demo',
                visualAid: '/assets/images/teen-adult/exercises/compound-interest-diagram.svg'
              },
              {
                id: 'exercise-2-time-value',
                type: 'interactive',
                title: '⏰ Exercise 2: Time Value of Money',
                content: 'Learn why time is your greatest asset in wealth building! Compare starting early vs. starting late.',
                interactiveElement: 'time-value-demo',
                visualAid: '/assets/images/teen-adult/exercises/time-value-diagram.svg'
              },
              {
                id: 'exercise-3-retirement-accounts',
                type: 'interactive',
                title: '🏦 Exercise 3: Retirement Account Types',
                content: 'Master the different retirement accounts and their tax advantages! Choose the right accounts for your situation.',
                interactiveElement: 'retirement-accounts-demo',
                visualAid: '/assets/images/teen-adult/exercises/retirement-accounts-diagram.svg'
              },
              {
                id: 'exercise-4-retirement-calculator',
                type: 'interactive',
                title: '🧮 Challenge: Retirement Planning Calculator',
                content: 'Plan your perfect retirement! Calculate how much you need to save and when you can retire comfortably.',
                interactiveElement: 'retirement-calculator',
                visualAid: '/assets/images/teen-adult/exercises/retirement-calculator-diagram.svg'
              }
            ]
          },
          exercises: [
            {
              id: 'retirement-savings',
              question: 'When should you start saving for retirement?',
              options: [
                'As early as possible',
                'After buying a house',
                'In your 40s',
                'When you feel ready'
              ],
              correctAnswer: 'As early as possible',
              feedback: {
                correct: 'Yes! Every year you wait costs you exponentially in compound growth!',
                incorrect: ['Starting early is the most important retirement decision!']
              },
              explanation: 'Time is the most powerful factor in retirement savings.'
            },
            {
              id: 'tax-advantaged',
              question: 'Why use tax-advantaged accounts like 401(k) or IRA?',
              options: [
                'Tax benefits accelerate wealth building',
                'Higher returns guaranteed',
                'Government matches everything',
                'Can access money anytime'
              ],
              correctAnswer: 'Tax benefits accelerate wealth building',
              feedback: {
                correct: 'Perfect! Tax savings compound over decades!',
                incorrect: ['Tax advantages make a huge difference over time!']
              },
              explanation: 'Tax-advantaged accounts are powerful wealth-building tools.'
            },
            {
              id: 'lifestyle-inflation',
              question: 'What is lifestyle inflation?',
              options: [
                'Spending more as income increases',
                'Rising cost of living',
                'Inflation in the economy',
                'Price increases'
              ],
              correctAnswer: 'Spending more as income increases',
              feedback: {
                correct: 'Correct! Avoid this trap by saving raises instead of spending them!',
                incorrect: ['Keep lifestyle costs stable as income grows to build wealth faster!']
              },
              explanation: 'Controlling lifestyle inflation is key to wealth accumulation.'
            },
            {
              id: 'passive-income',
              question: 'What is passive income?',
              options: [
                'Money earned with minimal ongoing effort',
                'Income from a regular job',
                'Government benefits',
                'Lottery winnings'
              ],
              correctAnswer: 'Money earned with minimal ongoing effort',
              feedback: {
                correct: 'Yes! Passive income is the key to financial freedom!',
                incorrect: ['Build income streams that work while you sleep!']
              },
              explanation: 'Passive income provides financial freedom and security.'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'money-management',
          title: 'Master Money Management',
          description: 'Learn to budget and save effectively',
          modules: ['money-basics'],
          requiredScore: 75
        },
        {
          id: 'investment-fundamentals',
          title: 'Investment Fundamentals',
          description: 'Start investing for the future',
          modules: ['investing-basics'],
          requiredScore: 80
        },
        {
          id: 'wealth-strategy',
          title: 'Wealth Building Strategy',
          description: 'Create a long-term wealth plan',
          modules: ['wealth-building'],
          requiredScore: 80
        }
      ],
      finalProject: {
        title: 'Create Your Financial Plan',
        description: 'Build a comprehensive personal financial strategy',
        requirements: [
          'Create a detailed monthly budget',
          'Set up automatic savings (aim for 20%)',
          'Open an investment account and make first investment',
          'Calculate retirement needs and create savings plan',
          'Build 3-month emergency fund',
          'Track spending for 30 days and optimize'
        ]
      }
    }
  },
  {
    id: 'game-development',
    title: 'Game Development Fundamentals',
    description: 'Create your own games! Learn game design, programming mechanics, physics, and publishing. Build 2D games and understand what makes games fun and engaging.',
    ageGroup: 'teen-adult',
    duration: '4 hours',
    difficulty: 'intermediate',
    requiredScore: 80,
    prerequisites: ['web-development-basics'],
    skills: [
      {
        id: 'game-design',
        name: 'Game Design',
        description: 'Design engaging game mechanics and experiences',
        level: 3,
        category: 'game-development'
      },
      {
        id: 'game-programming',
        name: 'Game Programming',
        description: 'Code game logic and interactions',
        level: 3,
        category: 'game-development'
      },
      {
        id: 'game-physics',
        name: 'Game Physics',
        description: 'Implement realistic movement and collisions',
        level: 2,
        category: 'game-development'
      }
    ],
    modules: [
      {
        id: 'game-design-principles',
        title: 'Game Design Principles',
        type: 'interactive',
        content: {
          theory: 'Great games balance challenge and reward, creating "flow" - that perfect state where players lose track of time. Learn the psychology behind addictive gameplay.\n\n**What Makes Games Addictive?**\n\n**1. The Core Loop:**\nEvery great game has a simple, satisfying loop:\n• Minecraft: Mine → Craft → Build → Explore → Repeat\n• Candy Crush: Match → Clear → Progress → New Challenge\n• Fortnite: Land → Loot → Fight → Victory/Defeat → Repeat\n\nYour core loop should be fun to repeat 1000+ times!\n\n**2. Flow State:**\nMihaly Csikszentmihalyi discovered "flow" - optimal challenge:\n• Too Easy = Boring (quit)\n• Too Hard = Frustrating (quit)\n• Just Right = Flow (can\'t stop playing!)\n\nChallenge should grow with player skill!\n\n**3. Reward Schedules:**\n• **Fixed Rewards**: Boring (get coin every 10 seconds)\n• **Variable Rewards**: Addictive! (might get rare item...)\n\nSlot machines use this - so do loot boxes!\n\n**4. Juice & Polish:**\n"Juice" = satisfying feedback to every action\n• Screen shake when you hit enemy\n• Particle effects when you score\n• Sound effects that feel good\n• Smooth animations\n\nCompare hitting a baseball (satisfying thwack!) vs. hitting air (boring)\n\n**5. The Hook:**\nFirst 5 minutes determine if players stay:\n• Tutorial should be FUN, not a chore\n• Give players power quickly\n• Create "wow" moments early\n\n**Case Study - Minecraft Success:**\n• Simple core loop (mine/craft)\n• Infinite creativity (no right way to play)\n• Progressive difficulty (peaceful → survival → end game)\n• Satisfying feedback (block breaks feel good)\n• Social component (play with friends)\n\n**Your Mission:**\nPlay your favorite game critically. Ask WHY you can\'t stop playing. That\'s game design!',
          lesson: {
            title: 'Game Design Fundamentals',
            description: 'Learn the psychology and principles behind creating engaging games',
            steps: [
              {
                id: 'concept-intro',
                title: 'What Makes Games Fun?',
                content: 'Great games balance challenge and reward, creating "flow" - that perfect state where players lose track of time.',
                type: 'concept',
                examples: [
                  'Perfect! The core loop is what keeps players coming back!',
                  'Yes! Players should feel challenged but not frustrated!',
                  'Exactly! Feedback teaches players and reinforces good gameplay!',
                  'The core loop should be fun to repeat 1000+ times',
                  'Challenge should grow with player skill',
                  'Immediate feedback helps players understand consequences'
                ]
              },
              {
                id: 'interactive-demo',
                title: 'Design Your Game',
                content: 'Practice creating game mechanics and core loops.',
                type: 'interactive',
                interactiveElement: 'game-design-demo'
              },
              {
                id: 'real-world-example',
                title: 'Analyze Popular Games',
                content: 'See how successful games use these principles to create addictive gameplay.',
                type: 'example',
                examples: [
                  'Minecraft: Mine → Craft → Build → Explore → Repeat',
                  'Candy Crush: Match → Clear → Progress → New Challenge',
                  'Fortnite: Land → Loot → Fight → Victory/Defeat → Repeat',
                  'Create "wow" moments in the first 5 minutes',
                  'Use variable rewards to keep players engaged',
                  'Add satisfying feedback to every action'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'core-loop',
              question: 'What is a "core game loop"?',
              options: [
                'The basic repeating actions that make the game fun',
                'The main menu system',
                'Background music',
                'Loading screens'
              ],
              correctAnswer: 'The basic repeating actions that make the game fun',
              feedback: {
                correct: 'Perfect! The core loop is what keeps players coming back!',
                incorrect: ['Think: collect coins, avoid enemies, level up, repeat!']
              },
              explanation: 'Strong core loops create addictive, replayable gameplay.'
            },
            {
              id: 'difficulty-curve',
              question: 'How should difficulty progress in games?',
              options: [
                'Gradually increase to match growing player skill',
                'Start very hard',
                'Stay constant throughout',
                'Random difficulty spikes'
              ],
              correctAnswer: 'Gradually increase to match growing player skill',
              feedback: {
                correct: 'Yes! Players should feel challenged but not frustrated!',
                incorrect: ['Good difficulty curves match and slightly exceed player skill!']
              },
              explanation: 'Proper difficulty curves create flow state and satisfaction.'
            },
            {
              id: 'feedback-systems',
              question: 'Why is immediate feedback important in games?',
              options: [
                'Players need to understand consequences of actions',
                'Makes games more colorful',
                'Fills screen space',
                'Required by game engines'
              ],
              correctAnswer: 'Players need to understand consequences of actions',
              feedback: {
                correct: 'Exactly! Feedback teaches players and reinforces good gameplay!',
                incorrect: ['Clear feedback helps players learn and improve!']
              },
              explanation: 'Feedback loops are essential for player learning and engagement.'
            },
            {
              id: 'reward-schedules',
              question: 'What makes players want to "play just one more round"?',
              options: [
                'Variable rewards and near-win experiences',
                'Easy wins every time',
                'No rewards',
                'Punishing difficulty'
              ],
              correctAnswer: 'Variable rewards and near-win experiences',
              feedback: {
                correct: 'Perfect! Unpredictable rewards trigger dopamine and anticipation!',
                incorrect: ['Variable rewards create excitement and anticipation!']
              },
              explanation: 'Variable reward schedules are psychologically powerful motivators.'
            }
          ]
        }
      },
      {
        id: 'game-programming-basics',
        title: 'Programming Game Mechanics',
        type: 'interactive',
        content: {
          theory: 'Games need responsive controls, smooth movement, collision detection, and state management. Learn the programming patterns that power games.',
          lesson: {
            title: 'What is the game loop?',
            description: 'Let\'s learn about this topic before we test your knowledge',
            steps: [
              {
                id: 'concept-intro',
                title: 'Understanding the Concept',
                content: 'The game loop is the heartbeat of every game.',
                type: 'concept',
                examples: [
                  '**The Game Loop Fundamentals:**\n• **Definition**: The core cycle that runs continuously while a game is active\n• **Purpose**: Keeps the game running smoothly and responsively\n• **Frequency**: Typically runs 60 times per second (60 FPS)\n• **Components**: Input → Update → Render → Repeat\n\n**Why Every Game Needs a Loop:**\n```javascript\n// Without a game loop - static, unresponsive\nconst staticGame = {\n    playerX: 100,\n    playerY: 100,\n    // Nothing happens - no movement, no interaction\n};\n\n// With a game loop - dynamic, responsive\nconst gameLoop = {\n    running: true,\n    lastTime: 0,\n    targetFPS: 60,\n    \n    start() {\n        this.gameLoop();\n    },\n    \n    gameLoop(currentTime) {\n        if (!this.running) return;\n        \n        const deltaTime = currentTime - this.lastTime;\n        \n        if (deltaTime >= 1000 / this.targetFPS) {\n            this.update(deltaTime);  // Update game state\n            this.render();           // Draw everything\n            this.lastTime = currentTime;\n        }\n        \n        requestAnimationFrame((time) => this.gameLoop(time));\n    }\n};\n```',
                  
                  '**The Three Core Phases:**\n\n**1. INPUT Phase (2-3ms):**\n• Capture player actions (keyboard, mouse, touch, gamepad)\n• Process input events and convert to game commands\n• Update input state for current frame\n\n**2. UPDATE Phase (8-10ms):**\n• Process game logic and AI behavior\n• Update physics and collision detection\n• Handle game state changes and events\n• Calculate new positions and properties\n\n**3. RENDER Phase (6-8ms):**\n• Clear the screen (canvas)\n• Draw all game objects, sprites, and effects\n• Render UI elements and HUD\n• Present the final frame to the display\n\n**Frame Rate Breakdown:**\n```javascript\n// Typical 60 FPS frame breakdown\nconst frameBreakdown = {\n    totalFrameTime: 16.67, // milliseconds\n    input: {\n        time: 2,\n        tasks: [\n            "Capture keyboard/mouse input",\n            "Process touch events",\n            "Update input state"\n        ]\n    },\n    update: {\n        time: 8,\n        tasks: [\n            "Update player position",\n            "Process AI behavior",\n            "Check collisions",\n            "Update game state"\n        ]\n    },\n    render: {\n        time: 6,\n        tasks: [\n            "Clear canvas",\n            "Draw background",\n            "Draw sprites",\n            "Draw UI",\n            "Present frame"\n        ]\n    }\n};\n```',
                  
                  '**Delta Time - Frame Rate Independence:**\n\n**The Problem:**\n• Different devices run at different frame rates\n• 60 FPS = fast movement, 30 FPS = slow movement\n• Game speed varies based on performance\n\n**The Solution:**\n• Use delta time (time between frames) for calculations\n• Movement becomes frame-rate independent\n• Consistent gameplay across all devices\n\n**Delta Time Implementation:**\n```javascript\n// Frame-rate dependent (BAD)\nclass Player {\n    update() {\n        this.x += this.speed; // Always moves same pixels per frame\n        // Fast on 60 FPS, slow on 30 FPS\n    }\n}\n\n// Frame-rate independent (GOOD)\nclass Player {\n    update(deltaTime) {\n        // Convert deltaTime from milliseconds to seconds\n        const deltaSeconds = deltaTime / 1000;\n        \n        // Movement is now consistent regardless of frame rate\n        this.x += this.speed * deltaSeconds;\n        \n        // Example: 100 pixels per second\n        // 60 FPS: 100 * (16.67/1000) = 1.67 pixels per frame\n        // 30 FPS: 100 * (33.33/1000) = 3.33 pixels per frame\n        // Result: Same speed on both frame rates!\n    }\n}\n```',
                  
                  '**Game Loop Patterns & Best Practices:**\n\n**1. Fixed Time Step Pattern:**\n• Separate physics updates from rendering\n• Physics runs at fixed intervals (e.g., 60 Hz)\n• Rendering can run at variable frame rates\n• Prevents physics instability\n\n**2. Variable Time Step Pattern:**\n• Everything updates based on delta time\n• Simpler to implement\n• Good for most 2D games\n• Can cause physics issues if frame rate varies wildly\n\n**3. Performance Optimization:**\n```javascript\n// Optimized game loop structure\nclass OptimizedGameLoop {\n    constructor() {\n        this.running = false;\n        this.lastTime = 0;\n        this.accumulator = 0;\n        this.fixedTimeStep = 1000 / 60; // 60 Hz physics\n        this.maxFrameTime = 250; // Prevent spiral of death\n    }\n    \n    gameLoop(currentTime) {\n        if (!this.running) return;\n        \n        let deltaTime = currentTime - this.lastTime;\n        this.lastTime = currentTime;\n        \n        // Prevent spiral of death\n        if (deltaTime > this.maxFrameTime) {\n            deltaTime = this.maxFrameTime;\n        }\n        \n        this.accumulator += deltaTime;\n        \n        // Fixed time step for physics\n        while (this.accumulator >= this.fixedTimeStep) {\n            this.fixedUpdate(this.fixedTimeStep);\n            this.accumulator -= this.fixedTimeStep;\n        }\n        \n        // Variable time step for rendering\n        this.render(deltaTime);\n        \n        requestAnimationFrame((time) => this.gameLoop(time));\n    }\n    \n    fixedUpdate(deltaTime) {\n        // Physics, collision detection, AI\n        this.physics.update(deltaTime);\n        this.collisionSystem.update(deltaTime);\n        this.aiSystem.update(deltaTime);\n    }\n    \n    render(deltaTime) {\n        // Rendering, effects, UI\n        this.renderer.clear();\n        this.renderer.drawBackground();\n        this.renderer.drawSprites();\n        this.renderer.drawUI();\n    }\n}\n```\n\n**Common Game Loop Mistakes:**\n• **Blocking the main thread**: Heavy calculations in the loop\n• **Ignoring delta time**: Frame-rate dependent movement\n• **Inconsistent timing**: Not using requestAnimationFrame properly\n• **Memory leaks**: Not cleaning up resources\n• **Poor performance**: Not optimizing render calls'
                ],
                visualAid: '/assets/images/teen-adult/exercises/game-loop-diagram.svg'
              },
              {
                id: 'interactive-demo',
                title: 'See It in Action',
                content: 'Here\'s how this concept works in practice.',
                type: 'interactive',
                interactiveElement: 'game-loop-demo'
              },
              {
                id: 'exercise-1-basic-loop',
                type: 'interactive',
                title: '🎮 Exercise 1: Basic Game Loop',
                content: 'Let\'s start with the fundamentals! Create a simple game loop that moves an object across the screen. Watch how the game loop continuously updates and renders your game world.',
                interactiveElement: 'basic-game-loop-demo',
                visualAid: '/assets/images/teen-adult/exercises/basic-game-loop-diagram.svg'
              },
              {
                id: 'exercise-2-delta-time',
                type: 'interactive', 
                title: '⏱️ Exercise 2: Delta Time Magic',
                content: 'Make your game frame-rate independent! Learn how delta time ensures smooth movement on any device - from high-end gaming PCs to mobile phones.',
                interactiveElement: 'delta-time-demo',
                visualAid: '/assets/images/teen-adult/exercises/delta-time-diagram.svg'
              },
              {
                id: 'exercise-3-performance',
                type: 'interactive',
                title: '📊 Exercise 3: Performance Monitoring',
                content: 'Add FPS counters and performance metrics to keep your game running smoothly! Monitor frame rates and optimize your code for better performance.',
                interactiveElement: 'performance-monitoring-demo',
                visualAid: '/assets/images/teen-adult/exercises/performance-monitoring-diagram.svg'
              },
              {
                id: 'exercise-4-advanced-physics',
                type: 'interactive',
                title: '🚀 Challenge: Advanced Physics Loop',
                content: 'Master fixed time step physics for realistic gravity, collision, and bouncing effects! Create a game loop that handles complex physics simulations.',
                interactiveElement: 'advanced-physics-demo',
                visualAid: '/assets/images/teen-adult/exercises/advanced-physics-diagram.svg'
              }
            ]
          },
          exercises: [
            {
              id: 'game-loop',
              question: 'What is the game loop?',
              options: [
                'Update game state, render graphics, repeat',
                'Player actions only',
                'Level progression',
                'Menu navigation'
              ],
              correctAnswer: 'Update game state, render graphics, repeat',
              feedback: {
                correct: 'Yes! The game loop runs 60+ times per second!',
                incorrect: ['Every frame: update positions, check collisions, draw everything!']
              },
              explanation: 'The game loop is the heartbeat of every game.'
            },
            {
              id: 'collision-detection',
              question: 'Why is collision detection important?',
              options: [
                'Determines when objects interact or hit each other',
                'Makes graphics prettier',
                'Speeds up the game',
                'Saves memory'
              ],
              correctAnswer: 'Determines when objects interact or hit each other',
              feedback: {
                correct: 'Perfect! Collisions trigger game events and reactions!',
                incorrect: ['Collisions let players interact with the game world!']
              },
              explanation: 'Collision detection enables meaningful game interactions.'
            },
            {
              id: 'sprite-animation',
              question: 'How do you create sprite animation?',
              options: [
                'Show different images in sequence quickly',
                'Move one image smoothly',
                'Use video files',
                '3D modeling'
              ],
              correctAnswer: 'Show different images in sequence quickly',
              feedback: {
                correct: 'Exactly! Like a flipbook, rapid image changes create motion!',
                incorrect: ['Animation is rapid frame switching!']
              },
              explanation: 'Sprite animation brings characters and objects to life.'
            },
            {
              id: 'input-handling',
              question: 'What makes controls feel responsive?',
              options: [
                'Immediate visual/audio feedback to input',
                'Delayed reactions',
                'Complex button combinations',
                'Realistic physics only'
              ],
              correctAnswer: 'Immediate visual/audio feedback to input',
              feedback: {
                correct: 'Right! Players should feel instant connection to their actions!',
                incorrect: ['Responsive controls feel natural and direct!']
              },
              explanation: 'Responsive controls separate great games from good ones.'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'design-fundamentals',
          title: 'Game Design Mastery',
          description: 'Learn what makes games fun',
          modules: ['game-design-principles'],
          requiredScore: 80
        },
        {
          id: 'programming-games',
          title: 'Game Programming',
          description: 'Code your game mechanics',
          modules: ['game-programming-basics'],
          requiredScore: 85
        }
      ],
      finalProject: {
        title: 'Build a Complete 2D Game',
        description: 'Create a playable game from concept to completion',
        requirements: [
          'Design game concept and core loop',
          'Implement player controls and movement',
          'Add enemies/obstacles with AI',
          'Create scoring/progression system',
          'Add sound effects and music',
          'Test with 5 players and iterate',
          'Publish on itch.io or similar platform'
        ]
      }
    }
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing & Business Growth',
    description: 'Master modern marketing! Learn SEO, social media marketing, email campaigns, analytics, and how to grow any business online.',
    ageGroup: 'teen-adult',
    duration: '3 hours',
    difficulty: 'intermediate',
    requiredScore: 75,
    prerequisites: [],
    skills: [
      {
        id: 'seo',
        name: 'Search Engine Optimization',
        description: 'Rank higher in search results',
        level: 2,
        category: 'marketing'
      },
      {
        id: 'social-media-marketing',
        name: 'Social Media Marketing',
        description: 'Grow audience and engagement',
        level: 2,
        category: 'marketing'
      },
      {
        id: 'marketing-analytics',
        name: 'Marketing Analytics',
        description: 'Measure and optimize campaigns',
        level: 3,
        category: 'marketing'
      }
    ],
    modules: [
      {
        id: 'marketing-fundamentals',
        title: 'Marketing Fundamentals',
        type: 'interactive',
        content: {
          theory: 'Marketing isn\'t about tricks - it\'s about understanding people and delivering value. Learn to attract, convert, and retain customers.\n\n**What is Marketing Really?**\nMarketing = Getting the right message to the right people at the right time.\n\nIt\'s NOT about being salesy or pushy. It\'s about HELPING people discover solutions to their problems.\n\n**The Marketing Funnel:**\n```\nAWARENESS (Top)\n   ↓ Blog posts, social media, ads\nINTEREST\n   ↓ Email signup, follow\nDESIRE\n   ↓ Case studies, testimonials\nACTION (Bottom)\n   ↓ Purchase!\n```\n\nDifferent content for each stage!\n\n**Know Your Customer:**\nCreate a detailed "Customer Avatar":\n• Age, location, job\n• Goals and dreams\n• Fears and frustrations\n• Where they hang out online\n• What keeps them up at night\n\nExample: "Sarah, 28, marketing manager, wants career growth, struggles with time, reads LinkedIn at lunch"\n\n**Value Proposition:**\nAnswer these in ONE sentence:\n• WHO you help\n• WHAT problem you solve\n• HOW you\'re different\n\nBad: "We sell the best shoes"\nGood: "Comfortable running shoes for people with flat feet" (Nike for a specific need)\n\n**The AIDA Model:**\n• **A**ttention: Eye-catching headline\n• **I**nterest: Hook them with benefits\n• **D**esire: Make them want it (social proof, scarcity)\n• **A**ction: Clear call-to-action\n\n**Content Marketing:**\nGive away valuable content FREE:\n• Educational blog posts → Build trust\n• Helpful YouTube tutorials → Position as expert\n• Free tools/resources → Create goodwill\n\nThen sell premium products/services to engaged audience.\n\n**Social Proof:**\nPeople trust other people, not brands:\n• Reviews and ratings\n• Testimonials with photos\n• Case studies showing results\n• Social media following\n• "1 million users trust us"\n\n**Pro Tip:**\nMarketing isn\'t expense - it\'s investment. If $1,000 in ads brings $3,000 in sales, that\'s 3X return!',
          lesson: {
            title: 'Understanding Marketing Fundamentals',
            description: 'Learn the core concepts of digital marketing and customer acquisition',
            steps: [
              {
                id: 'concept-intro',
                title: 'What is Marketing?',
                content: 'Marketing is getting the right message to the right people at the right time. It\'s about helping people discover solutions to their problems.',
                type: 'concept',
                examples: [
                  'Marketing = Getting the right message to the right people at the right time',
                  'Perfect! Awareness → Interest → Decision → Action!',
                  'Create detailed customer avatars to focus your efforts',
                  'Yes! Know exactly who you\'re trying to reach!',
                  'Exactly! Communicate value clearly and quickly!',
                  'Different content for each stage of the funnel'
                ]
              },
              {
                id: 'interactive-demo',
                title: 'See It in Action',
                content: 'Explore how marketing funnels work in practice with real examples.',
                type: 'interactive',
                interactiveElement: 'marketing-demo'
              },
              {
                id: 'real-world-example',
                title: 'Real Marketing Campaign',
                content: 'See how a successful marketing campaign uses the funnel to convert prospects.',
                type: 'example',
                examples: [
                  'Awareness: Blog posts and social media attract attention',
                  'Interest: Email signups and follows build engagement',
                  'Desire: Case studies and testimonials create want',
                  'Action: Clear calls-to-action drive purchases',
                  'Track each stage to optimize conversion rates',
                  'Use AIDA model for compelling content'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'marketing-funnel',
              question: 'What is a marketing funnel?',
              options: [
                'The journey from stranger to customer',
                'Email list',
                'Website traffic',
                'Ad spending'
              ],
              correctAnswer: 'The journey from stranger to customer',
              feedback: {
                correct: 'Perfect! Awareness → Interest → Decision → Action!',
                incorrect: ['The funnel tracks how prospects become customers!']
              },
              explanation: 'Understanding the funnel helps optimize each stage.'
            },
            {
              id: 'target-audience',
              question: 'What is a "customer avatar"?',
              options: [
                'Detailed profile of your ideal customer',
                'Company logo',
                'Social media profile',
                'Customer service rep'
              ],
              correctAnswer: 'Detailed profile of your ideal customer',
              feedback: {
                correct: 'Yes! Know exactly who you\'re trying to reach!',
                incorrect: ['Create a detailed picture of your perfect customer!']
              },
              explanation: 'Clear customer avatars focus marketing efforts effectively.'
            },
            {
              id: 'value-proposition',
              question: 'What is a value proposition?',
              options: [
                'Clear statement of benefits you provide',
                'Product price',
                'Company mission',
                'Marketing budget'
              ],
              correctAnswer: 'Clear statement of benefits you provide',
              feedback: {
                correct: 'Exactly! Communicate value clearly and quickly!',
                incorrect: ['Your value prop answers: Why should I buy from you?']
              },
              explanation: 'Strong value propositions drive conversions.'
            },
            {
              id: 'content-marketing',
              question: 'Why create free valuable content?',
              options: [
                'Builds trust and positions you as an expert',
                'Required by law',
                'Wastes competitors time',
                'Gets more website storage'
              ],
              correctAnswer: 'Builds trust and positions you as an expert',
              feedback: {
                correct: 'Perfect! Give value first, business follows!',
                incorrect: ['Valuable content builds authority and attracts customers!']
              },
              explanation: 'Content marketing establishes credibility and attracts qualified leads.'
            }
          ]
        }
      },
      {
        id: 'seo-and-growth',
        title: 'SEO & Organic Growth',
        type: 'interactive',
        content: {
          theory: 'Search engines drive massive traffic. Learn to optimize content so your ideal customers find you when they\'re searching.',
          lesson: {
            title: 'Understanding SEO Fundamentals',
            description: 'Learn how to optimize content for search engines and drive organic traffic',
            steps: [
              {
                id: 'concept-intro',
                title: 'Understanding the Concept',
                content: 'SEO (Search Engine Optimization) is the practice of optimizing content so your ideal customers find you when they\'re searching.',
                type: 'concept',
                examples: [
                  '**What is SEO?**\nSEO is the art and science of making your website visible to search engines and users. It\'s about understanding how search engines work and optimizing your content to rank higher in search results.\n\n**Why SEO Matters:**\n• **93% of online experiences** begin with a search engine\n• **75% of users** never scroll past the first page of results\n• **Organic traffic** is 5x more likely to convert than paid traffic\n• **SEO traffic** is free and sustainable long-term\n\n**The SEO Ecosystem:**\n```javascript\n// SEO Success Formula\nconst seoSuccess = {\n    technical: {\n        importance: "Foundation - 30%",\n        elements: [\n            "Site speed and performance",\n            "Mobile-friendly design",\n            "Crawlability and indexing",\n            "SSL certificate and security",\n            "URL structure and navigation"\n        ],\n        impact: "Enables search engines to find and understand your site"\n    },\n    content: {\n        importance: "Value - 40%",\n        elements: [\n            "Keyword research and targeting",\n            "High-quality, original content",\n            "User intent matching",\n            "Content freshness and updates",\n            "Internal linking structure"\n        ],\n        impact: "Provides value to users and answers their questions"\n    },\n    authority: {\n        importance: "Trust - 30%",\n        elements: [\n            "Quality backlinks from reputable sites",\n            "Domain authority and trust signals",\n            "E-A-T (Expertise, Authority, Trustworthiness)",\n            "Social signals and engagement",\n            "Brand mentions and citations"\n        ],\n        impact: "Builds credibility and trust with search engines"\n    }\n};\n```',
                  
                  '**How Search Engines Work:**\n\n**1. Crawling:**\n• Search engine bots (spiders) discover and visit web pages\n• They follow links from page to page\n• They read the content and structure of each page\n• They store this information in massive databases\n\n**2. Indexing:**\n• Search engines analyze and categorize the crawled content\n• They understand what each page is about\n• They create an index of all discovered pages\n• They determine relevance to different search queries\n\n**3. Ranking:**\n• When someone searches, algorithms determine the best results\n• They consider hundreds of ranking factors\n• They rank pages based on relevance and authority\n• They display results in order of perceived value\n\n**Key Ranking Factors:**\n```javascript\n// Google\'s Core Ranking Factors\nconst rankingFactors = {\n    content: {\n        weight: 40,\n        factors: [\n            "Keyword relevance and density",\n            "Content quality and depth",\n            "User engagement metrics",\n            "Content freshness and updates",\n            "Topic authority and expertise"\n        ]\n    },\n    technical: {\n        weight: 25,\n        factors: [\n            "Page loading speed",\n            "Mobile-friendliness",\n            "Core Web Vitals",\n            "Site architecture",\n            "Crawlability and indexing"\n        ]\n    },\n    authority: {\n        weight: 20,\n        factors: [\n            "Domain authority and trust",\n            "Quality backlinks",\n            "E-A-T signals",\n            "Brand mentions",\n            "Social signals"\n        ]\n    },\n    userExperience: {\n        weight: 15,\n        factors: [\n            "Bounce rate and time on site",\n            "Click-through rates",\n            "User satisfaction signals",\n            "Site usability",\n            "Content readability"\n        ]\n    }\n};\n```',
                  
                  '**SEO vs. Other Marketing Channels:**\n\n**SEO Advantages:**\n• **Long-term results**: Rankings can last for years\n• **Cost-effective**: No ongoing ad spend required\n• **High intent traffic**: People actively searching for solutions\n• **Credibility**: Organic results are trusted more than ads\n• **Scalable**: Works 24/7 without constant management\n\n**SEO Challenges:**\n• **Time to results**: Can take 3-6 months to see significant impact\n• **Constant changes**: Search algorithms evolve regularly\n• **Competition**: Everyone wants to rank for valuable keywords\n• **Technical complexity**: Requires ongoing optimization\n• **No guarantees**: Rankings can fluctuate\n\n**SEO ROI Comparison:**\n```javascript\n// Marketing Channel Comparison\nconst channelComparison = {\n    seo: {\n        cost: "Low ongoing cost",\n        timeToResults: "3-6 months",\n        trafficQuality: "High intent",\n        scalability: "Excellent",\n        control: "Limited",\n        roi: "300-500% over 12 months"\n    },\n    paidSearch: {\n        cost: "High ongoing cost",\n        timeToResults: "Immediate",\n        trafficQuality: "High intent",\n        scalability: "Limited by budget",\n        control: "Full control",\n        roi: "200-300% over 12 months"\n    },\n    socialMedia: {\n        cost: "Medium cost",\n        timeToResults: "1-3 months",\n        trafficQuality: "Mixed intent",\n        scalability: "Good",\n        control: "High control",\n        roi: "150-250% over 12 months"\n    }\n};\n```',
                  
                  '**Common SEO Mistakes to Avoid:**\n\n**1. Keyword Stuffing:**\n• **Problem**: Overusing keywords unnaturally\n• **Example**: "Best digital marketing digital marketing services digital marketing company"\n• **Solution**: Use keywords naturally, focus on user value\n\n**2. Ignoring User Intent:**\n• **Problem**: Targeting keywords without understanding what users want\n• **Example**: Ranking for "buy shoes" but only having informational content\n• **Solution**: Match content to search intent (informational, commercial, transactional)\n\n**3. Neglecting Technical SEO:**\n• **Problem**: Focusing only on content, ignoring technical issues\n• **Example**: Great content but slow loading, not mobile-friendly\n• **Solution**: Ensure solid technical foundation first\n\n**4. Poor Link Building:**\n• **Problem**: Buying low-quality links or using spammy tactics\n• **Example**: Getting links from irrelevant, low-authority sites\n• **Solution**: Focus on earning quality, relevant backlinks\n\n**5. Not Tracking Results:**\n• **Problem**: Not measuring SEO performance\n• **Example**: Making changes without knowing their impact\n• **Solution**: Use analytics to track rankings, traffic, and conversions\n\n**SEO Success Framework:**\n```javascript\n// The SEO Success Framework\nconst seoFramework = {\n    research: {\n        phase: "Phase 1: Research & Planning",\n        duration: "2-4 weeks",\n        activities: [\n            "Keyword research and analysis",\n            "Competitor analysis",\n            "Technical SEO audit",\n            "Content gap analysis",\n            "Goal setting and KPI definition"\n        ]\n    },\n    optimization: {\n        phase: "Phase 2: On-Page Optimization",\n        duration: "4-8 weeks",\n        activities: [\n            "Title tags and meta descriptions",\n            "Header structure optimization",\n            "Content optimization",\n            "Internal linking",\n            "Image optimization"\n        ]\n    },\n    technical: {\n        phase: "Phase 3: Technical SEO",\n        duration: "2-4 weeks",\n        activities: [\n            "Site speed optimization",\n            "Mobile-friendly improvements",\n            "URL structure optimization",\n            "Schema markup implementation",\n            "Core Web Vitals optimization"\n        ]\n    },\n    authority: {\n        phase: "Phase 4: Authority Building",\n        duration: "Ongoing",\n        activities: [\n            "Content marketing",\n            "Link building campaigns",\n            "Guest posting",\n            "PR and media outreach",\n            "Social media engagement"\n        ]\n    },\n    monitoring: {\n        phase: "Phase 5: Monitoring & Optimization",\n        duration: "Ongoing",\n        activities: [\n            "Performance tracking",\n            "Ranking monitoring",\n            "Traffic analysis",\n            "Conversion tracking",\n            "Strategy adjustments"\n        ]\n    }\n};\n```'
                ],
                visualAid: '/assets/images/teen-adult/exercises/seo-fundamentals-diagram.svg'
              },
              {
                id: 'interactive-demo',
                title: 'See It in Action',
                content: 'Explore how SEO works in practice with keyword research and optimization techniques.',
                type: 'interactive',
                interactiveElement: 'seo-demo'
              },
              {
                id: 'keyword-research',
                title: 'Keyword Research Mastery',
                content: 'Learn how to find and target the right keywords for maximum SEO impact.',
                type: 'concept',
                examples: [
                  '**Keyword Research Process:**\n\n**1. Brainstorm Seed Keywords:**\n• Start with your main products/services\n• Think about what your customers would search for\n• Use tools like Google Keyword Planner, SEMrush, Ahrefs\n• Look at competitor websites and their content\n\n**2. Expand Your Keyword List:**\n• Use keyword suggestion tools\n• Find long-tail variations\n• Discover question-based keywords\n• Identify semantic keywords and synonyms\n\n**3. Analyze Keyword Metrics:**\n• **Search Volume**: How many people search monthly\n• **Competition**: How difficult it is to rank\n• **CPC (Cost Per Click)**: Indicates commercial value\n• **Trend**: Whether searches are growing or declining\n\n**Keyword Research Tools:**\n```javascript\n// Essential SEO Tools\nconst seoTools = {\n    free: {\n        googleKeywordPlanner: {\n            purpose: "Basic keyword research",\n            features: ["Search volume", "Competition level", "CPC data"],\n            bestFor: "Getting started, basic research"\n        },\n        googleTrends: {\n            purpose: "Trend analysis",\n            features: ["Search trends over time", "Related queries", "Geographic data"],\n            bestFor: "Understanding search patterns"\n        },\n        ubersuggest: {\n            purpose: "Keyword suggestions",\n            features: ["Keyword ideas", "Content ideas", "Competitor analysis"],\n            bestFor: "Finding new keyword opportunities"\n        }\n    },\n    paid: {\n        semrush: {\n            purpose: "Comprehensive SEO suite",\n            features: ["Keyword research", "Competitor analysis", "Rank tracking", "Backlink analysis"],\n            cost: "$99-399/month",\n            bestFor: "Professional SEO campaigns"\n        },\n        ahrefs: {\n            purpose: "Advanced keyword and backlink research",\n            features: ["Keyword difficulty", "Content gap analysis", "Backlink explorer", "Site audit"],\n            cost: "$99-999/month",\n            bestFor: "Advanced SEO professionals"\n        },\n        moz: {\n            purpose: "SEO software and data",\n            features: ["Keyword explorer", "Link building", "Local SEO", "Rank tracking"],\n            cost: "$79-599/month",\n            bestFor: "All-around SEO management"\n        }\n    }\n};\n```',
                  
                  '**Understanding Search Intent:**\n\n**1. Informational Intent:**\n• **What it is**: Users want to learn something\n• **Keywords**: "What is...", "How to...", "Why does...", "Guide to..."\n• **Content type**: Blog posts, guides, tutorials, FAQs\n• **Example**: "How to do SEO for beginners"\n\n**2. Navigational Intent:**\n• **What it is**: Users want to find a specific website\n• **Keywords**: Brand names, specific company names\n• **Content type**: Homepage, brand pages\n• **Example**: "Facebook login", "YouTube"\n\n**3. Commercial Intent:**\n• **What it is**: Users are researching before buying\n• **Keywords**: "Best...", "Review...", "Compare...", "Top..."\n• **Content type**: Comparison articles, reviews, product pages\n• **Example**: "Best SEO tools 2024"\n\n**4. Transactional Intent:**\n• **What it is**: Users are ready to buy or take action\n• **Keywords**: "Buy...", "Download...", "Sign up...", "Get..."\n• **Content type**: Product pages, pricing pages, signup forms\n• **Example**: "Buy SEO course", "Download free SEO guide"\n\n**Keyword Intent Analysis:**\n```javascript\n// Search Intent Classification\nconst searchIntent = {\n    informational: {\n        indicators: ["what", "how", "why", "guide", "tutorial", "tips"],\n        contentStrategy: "Educational content, how-to guides, explanations",\n        conversionGoal: "Email signup, content engagement",\n        exampleKeywords: [\n            "what is SEO",\n            "how to optimize website",\n            "SEO best practices guide",\n            "why is SEO important"\n        ]\n    },\n    commercial: {\n        indicators: ["best", "review", "compare", "top", "vs", "alternatives"],\n        contentStrategy: "Comparison content, reviews, product roundups",\n        conversionGoal: "Lead generation, product interest",\n        exampleKeywords: [\n            "best SEO tools",\n            "SEO software review",\n            "compare SEO platforms",\n            "top SEO agencies"\n        ]\n    },\n    transactional: {\n        indicators: ["buy", "download", "sign up", "get", "purchase", "order"],\n        contentStrategy: "Product pages, pricing, clear CTAs",\n        conversionGoal: "Direct sales, signups",\n        exampleKeywords: [\n            "buy SEO course",\n            "download SEO checklist",\n            "sign up for SEO tools",\n            "get SEO consultation"\n        ]\n    }\n};\n```',
                  
                  '**Long-Tail vs. Short-Tail Keywords:**\n\n**Short-Tail Keywords (1-2 words):**\n• **Volume**: Very high (100K+ monthly searches)\n• **Competition**: Very high (difficulty 80-100)\n• **Intent**: Often unclear\n• **Example**: "marketing", "SEO", "digital"\n• **Strategy**: Use for brand awareness, very difficult to rank\n\n**Long-Tail Keywords (3+ words):**\n• **Volume**: Lower (100-10K monthly searches)\n• **Competition**: Lower (difficulty 20-60)\n• **Intent**: Very specific and clear\n• **Example**: "how to do SEO for small business", "best SEO tools for beginners"\n• **Strategy**: Primary focus for most businesses\n\n**Keyword Difficulty Assessment:**\n```javascript\n// Keyword Difficulty Matrix\nconst keywordDifficulty = {\n    easy: {\n        difficulty: "0-30",\n        competition: "Low",\n        searchVolume: "100-1K",\n        strategy: "Target immediately",\n        examples: [\n            "local SEO services near me",\n            "SEO checklist for beginners",\n            "how to optimize images for SEO"\n        ]\n    },\n    medium: {\n        difficulty: "30-60",\n        competition: "Medium",\n        searchVolume: "1K-10K",\n        strategy: "Target with quality content",\n        examples: [\n            "SEO best practices 2024",\n            "how to improve website speed",\n            "content marketing for SEO"\n        ]\n    },\n    hard: {\n        difficulty: "60-80",\n        competition: "High",\n        searchVolume: "10K-100K",\n        strategy: "Requires significant effort",\n        examples: [\n            "SEO tools",\n            "digital marketing strategy",\n            "website optimization"\n        ]\n    },\n    veryHard: {\n        difficulty: "80-100",\n        competition: "Very High",\n        searchVolume: "100K+",\n        strategy: "Avoid unless you have massive resources",\n        examples: [\n            "marketing",\n            "SEO",\n            "digital marketing"\n        ]\n    }\n};\n```'
                ],
                visualAid: '/assets/images/teen-adult/exercises/seo-keyword-research.svg'
              },
              {
                id: 'real-world-example',
                title: 'Try It Yourself',
                content: 'Practice SEO techniques with real examples and optimization strategies.',
                type: 'interactive',
                interactiveElement: 'seo-optimization-checklist'
              }
            ]
          },
          exercises: [
            {
              id: 'keywords',
              question: 'What are keywords in SEO?',
              options: [
                'Terms people search for that you want to rank for',
                'Words in your password',
                'Important business terms',
                'Website URLs'
              ],
              correctAnswer: 'Terms people search for that you want to rank for',
              feedback: {
                correct: 'Yes! Target keywords your customers actually search!',
                incorrect: ['Keywords connect your content to search queries!']
              },
              explanation: 'Strategic keyword targeting drives qualified traffic.'
            },
            {
              id: 'backlinks',
              question: 'Why are backlinks important for SEO?',
              options: [
                'Search engines see them as votes of credibility',
                'They make websites load faster',
                'Required by Google',
                'Increase storage space'
              ],
              correctAnswer: 'Search engines see them as votes of credibility',
              feedback: {
                correct: 'Exactly! Quality backlinks boost your authority!',
                incorrect: ['Backlinks are like recommendations from other sites!']
              },
              explanation: 'Backlinks remain a crucial ranking factor.'
            },
            {
              id: 'user-intent',
              question: 'What is "search intent"?',
              options: [
                'What the searcher is actually trying to accomplish',
                'Keyword length',
                'Search engine name',
                'Number of searches'
              ],
              correctAnswer: 'What the searcher is actually trying to accomplish',
              feedback: {
                correct: 'Perfect! Match content to what users really want!',
                incorrect: ['Understand what people actually need when they search!']
              },
              explanation: 'Matching user intent drives rankings and conversions.'
            },
            {
              id: 'page-speed',
              question: 'Why does page speed matter for SEO?',
              options: [
                'Fast sites rank better and keep visitors',
                'Required by hosting companies',
                'Looks more professional',
                'Saves bandwidth'
              ],
              correctAnswer: 'Fast sites rank better and keep visitors',
              feedback: {
                correct: 'Yes! Speed affects both rankings and user experience!',
                incorrect: ['Slow sites lose visitors and rankings!']
              },
              explanation: 'Page speed impacts both SEO and conversion rates.'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'marketing-basics',
          title: 'Marketing Fundamentals',
          description: 'Master core marketing concepts',
          modules: ['marketing-fundamentals'],
          requiredScore: 75
        },
        {
          id: 'seo-mastery',
          title: 'SEO & Growth',
          description: 'Drive organic traffic',
          modules: ['seo-and-growth'],
          requiredScore: 80
        }
      ],
      finalProject: {
        title: 'Launch a Marketing Campaign',
        description: 'Create and execute a complete digital marketing campaign',
        requirements: [
          'Define target audience and customer avatar',
          'Create content marketing strategy',
          'Optimize website/landing page for SEO',
          'Run social media campaign across 2 platforms',
          'Set up email marketing funnel',
          'Track analytics and optimize based on data',
          'Achieve measurable growth (traffic/leads/sales)'
        ]
      }
    }
  },
  // INFANT-TODDLER PREMIUM COURSES
  {
    id: 'advanced-motor-development',
    title: 'Advanced Motor Development',
    description: 'Premium course focusing on fine and gross motor skills development through advanced activities and personalized guidance.',
    ageGroup: 'infant-toddler',
    duration: '45 minutes',
    difficulty: 'advanced',
    requiredScore: 70,
    prerequisites: ['early-sensory-development'],
    skills: [
      {
        id: 'fine-motor-skills',
        name: 'Fine Motor Skills',
        description: 'Develop precise hand and finger movements for writing and manipulation.',
        level: 2,
        category: 'motor'
      },
      {
        id: 'gross-motor-skills',
        name: 'Gross Motor Skills',
        description: 'Build strength, balance, and coordination for physical activities.',
        level: 2,
        category: 'motor'
      }
    ],
    modules: [
      {
        id: 'fine-motor-mastery',
        title: 'Fine Motor Mastery',
        type: 'interactive',
        content: {
          theory: 'Advanced fine motor development builds the foundation for writing, drawing, and precise manipulation skills essential for academic success.',
          lesson: {
            title: 'Precision and Control',
            description: 'Master advanced fine motor skills through progressive activities',
            steps: [
              {
                id: 'pincer-grasp',
                title: 'Pincer Grasp Development',
                content: 'The pincer grasp is very important for writing and picking up small things! Look at this picture - see how the thumb and forefinger work together to pick up a small bead? This precise movement helps us hold pencils, button shirts, and do many important tasks. Practice makes this skill stronger!',
                type: 'interactive',
                interactiveElement: 'pincer-grasp-demo',
                visualAid: '/assets/images/infant-toddler/exercises/pincer-grasp.svg',
                examples: [
                  'Pick up small objects with thumb and forefinger',
                  'Practice with different sized items',
                  'Build strength through repetition',
                  'Progress to more challenging tasks'
                ]
              },
              {
                id: 'hand-strength',
                title: 'Hand Strength Building',
                content: 'Build the hand and finger strength needed for sustained writing and drawing.',
                type: 'interactive',
                interactiveElement: 'hand-strength-demo',
                examples: [
                  'Squeeze playdough and clay',
                  'Use tweezers and tongs',
                  'Practice scissor skills',
                  'Build with small blocks'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'precision-picking',
              question: 'Which activity best develops pincer grasp?',
              options: ['Picking up small beads', 'Throwing a ball', 'Running', 'Jumping'],
              correctAnswer: 'Picking up small beads',
              feedback: {
                correct: 'Excellent! Picking up small beads with thumb and forefinger develops the pincer grasp!',
                incorrect: ['Think about which activity uses thumb and forefinger together.']
              },
              explanation: 'The pincer grasp uses the thumb and forefinger working together, essential for writing and fine manipulation.',
              images: ['/assets/images/infant-toddler/exercises/pincer-grasp.svg'],
              imageAlt: 'Child picking up small beads with pincer grasp'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'basic-motor',
          title: 'Basic Motor Skills',
          description: 'Foundation motor skills development.',
          modules: ['fine-motor-mastery'],
          requiredScore: 60
        }
      ],
      finalProject: {
        title: 'Motor Skills Showcase',
        description: 'Demonstrate mastery of fine and gross motor skills.',
        requirements: [
          'Complete precision tasks',
          'Show hand strength development',
          'Demonstrate coordination'
        ]
      }
    }
  },
  {
    id: 'language-development-advanced',
    title: 'Advanced Language Development',
    description: 'Premium course for accelerated language acquisition, vocabulary building, and early communication skills.',
    ageGroup: 'infant-toddler',
    duration: '40 minutes',
    difficulty: 'advanced',
    requiredScore: 65,
    prerequisites: ['early-sensory-development'],
    skills: [
      {
        id: 'vocabulary-expansion',
        name: 'Vocabulary Expansion',
        description: 'Build extensive vocabulary through interactive learning.',
        level: 2,
        category: 'language'
      },
      {
        id: 'communication-skills',
        name: 'Communication Skills',
        description: 'Develop clear communication and expression abilities.',
        level: 2,
        category: 'language'
      }
    ],
    modules: [
      {
        id: 'vocabulary-building',
        title: 'Vocabulary Building',
        type: 'interactive',
        content: {
          theory: 'Advanced vocabulary development creates the foundation for reading comprehension and academic success.',
          lesson: {
            title: 'Word Power',
            description: 'Build an extensive vocabulary through interactive activities',
            steps: [
              {
                id: 'word-association',
                title: 'Word Association Games',
                content: 'Learn new words through fun association and memory games.',
                type: 'interactive',
                interactiveElement: 'word-association-demo',
                examples: [
                  'Match words with pictures',
                  'Create word families',
                  'Play rhyming games',
                  'Build word webs'
                ]
              },
              {
                id: 'context-learning',
                title: 'Context Learning',
                content: 'Understand words in context to improve comprehension.',
                type: 'interactive',
                interactiveElement: 'context-learning-demo',
                examples: [
                  'Use words in sentences',
                  'Identify word meanings from context',
                  'Create stories with new words',
                  'Practice word usage'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'word-meaning',
              question: 'What does "enormous" mean?',
              options: ['Very small', 'Very big', 'Very fast', 'Very slow'],
              correctAnswer: 'Very big',
              feedback: {
                correct: 'Perfect! Enormous means very big!',
                incorrect: ['Think about the opposite of small.']
              },
              explanation: 'Enormous is a word that means very big or huge.',
              images: ['/assets/images/infant-toddler/exercises/enormous-elephant.svg'],
              imageAlt: 'An enormous elephant to illustrate the word'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'vocabulary-foundation',
          title: 'Vocabulary Foundation',
          description: 'Build essential vocabulary skills.',
          modules: ['vocabulary-building'],
          requiredScore: 70
        }
      ],
      finalProject: {
        title: 'Vocabulary Showcase',
        description: 'Demonstrate vocabulary mastery through creative expression.',
        requirements: [
          'Use new words in sentences',
          'Create a story with vocabulary words',
          'Demonstrate word understanding'
        ]
      }
    }
  },
  // EARLY CHILDHOOD PREMIUM COURSES
  {
    id: 'advanced-mathematics',
    title: 'Advanced Mathematics',
    description: 'Premium mathematics course covering advanced number concepts, problem-solving, and mathematical thinking.',
    ageGroup: 'early-childhood',
    duration: '60 minutes',
    difficulty: 'advanced',
    requiredScore: 75,
    prerequisites: ['early-mathematics-discovery'],
    skills: [
      {
        id: 'advanced-number-concepts',
        name: 'Advanced Number Concepts',
        description: 'Master complex number relationships and operations.',
        level: 2,
        category: 'mathematics'
      },
      {
        id: 'mathematical-reasoning',
        name: 'Mathematical Reasoning',
        description: 'Develop logical thinking and problem-solving skills.',
        level: 2,
        category: 'mathematics'
      }
    ],
    modules: [
      {
        id: 'number-operations',
        title: 'Number Operations',
        type: 'interactive',
        content: {
          theory: 'Advanced number operations build the foundation for complex mathematical thinking and problem-solving.',
          lesson: {
            title: 'Mathematical Operations',
            description: 'Master addition, subtraction, and basic multiplication concepts',
            steps: [
              {
                id: 'addition-mastery',
                title: 'Addition Mastery',
                content: 'Learn to add numbers efficiently using various strategies.',
                type: 'interactive',
                interactiveElement: 'addition-demo',
                visualAid: '/assets/images/early-childhood/exercises/addition-7-5.svg',
                examples: [
                  'Use counting strategies',
                  'Learn number bonds',
                  'Practice mental math',
                  'Solve word problems'
                ]
              },
              {
                id: 'subtraction-skills',
                title: 'Subtraction Skills',
                content: 'Master subtraction through visual and mental strategies.',
                type: 'interactive',
                interactiveElement: 'subtraction-demo',
                examples: [
                  'Count backwards',
                  'Use take-away strategies',
                  'Practice with manipulatives',
                  'Solve real-world problems'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'addition-problem',
              question: 'What is 7 + 5?',
              options: ['11', '12', '13', '14'],
              correctAnswer: '12',
              feedback: {
                correct: 'Excellent! 7 + 5 = 12!',
                incorrect: ['Count up from 7: 8, 9, 10, 11, 12']
              },
              explanation: 'Adding 7 and 5 gives us 12. You can count up from 7 or use number bonds.',
              images: ['/assets/images/early-childhood/exercises/addition-7-5.svg'],
              imageAlt: 'Visual representation of 7 + 5 = 12'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'number-operations',
          title: 'Number Operations',
          description: 'Master basic mathematical operations.',
          modules: ['number-operations'],
          requiredScore: 80
        }
      ],
      finalProject: {
        title: 'Math Problem Solver',
        description: 'Solve complex mathematical problems using learned strategies.',
        requirements: [
          'Complete addition and subtraction problems',
          'Show problem-solving strategies',
          'Demonstrate mathematical reasoning'
        ]
      }
    }
  },
  {
    id: 'creative-expression',
    title: 'Creative Expression',
    description: 'Premium course for developing creativity, artistic expression, and innovative thinking.',
    ageGroup: 'early-childhood',
    duration: '50 minutes',
    difficulty: 'advanced',
    requiredScore: 70,
    prerequisites: ['alphabet-adventure'],
    skills: [
      {
        id: 'artistic-skills',
        name: 'Artistic Skills',
        description: 'Develop drawing, painting, and creative expression abilities.',
        level: 2,
        category: 'creativity'
      },
      {
        id: 'imaginative-thinking',
        name: 'Imaginative Thinking',
        description: 'Build creative problem-solving and innovative thinking skills.',
        level: 2,
        category: 'creativity'
      }
    ],
    modules: [
      {
        id: 'artistic-techniques',
        title: 'Artistic Techniques',
        type: 'interactive',
        content: {
          theory: 'Creative expression develops imagination, problem-solving skills, and emotional intelligence.',
          lesson: {
            title: 'Artistic Mastery',
            description: 'Learn advanced artistic techniques and creative expression',
            steps: [
              {
                id: 'drawing-skills',
                title: 'Advanced Drawing Skills',
                content: 'Master drawing techniques including shapes, lines, and composition.',
                type: 'interactive',
                interactiveElement: 'drawing-demo',
                examples: [
                  'Draw basic shapes and forms',
                  'Create line art and patterns',
                  'Learn perspective and composition',
                  'Express emotions through art'
                ]
              },
              {
                id: 'color-theory',
                title: 'Color Theory',
                content: 'Understand colors, mixing, and how to create beautiful combinations.',
                type: 'interactive',
                interactiveElement: 'color-theory-demo',
                visualAid: '/assets/images/early-childhood/exercises/color-mixing.svg',
                examples: [
                  'Learn primary and secondary colors',
                  'Mix colors to create new ones',
                  'Understand warm and cool colors',
                  'Create color harmonies'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'color-mixing',
              question: 'What color do you get when you mix red and blue?',
              options: ['Green', 'Purple', 'Orange', 'Yellow'],
              correctAnswer: 'Purple',
              feedback: {
                correct: 'Perfect! Red and blue make purple!',
                incorrect: ['Think about what happens when you mix red and blue paint.']
              },
              explanation: 'When you mix red and blue paint together, you get purple.',
              images: ['/assets/images/early-childhood/exercises/color-mixing.svg'],
              imageAlt: 'Red and blue paint mixing to make purple'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'artistic-foundation',
          title: 'Artistic Foundation',
          description: 'Build fundamental artistic skills.',
          modules: ['artistic-techniques'],
          requiredScore: 75
        }
      ],
      finalProject: {
        title: 'Creative Masterpiece',
        description: 'Create an original artwork using learned techniques.',
        requirements: [
          'Use various drawing techniques',
          'Apply color theory principles',
          'Express personal creativity',
          'Present artwork confidently'
        ]
      }
    }
  },
  // PRE-TEEN PREMIUM COURSES
  {
    id: 'advanced-science',
    title: 'Advanced Science',
    description: 'Premium science course covering advanced concepts in physics, chemistry, and biology with hands-on experiments.',
    ageGroup: 'pre-teen',
    duration: '90 minutes',
    difficulty: 'advanced',
    requiredScore: 80,
    prerequisites: ['science-explorer'],
    skills: [
      {
        id: 'scientific-method',
        name: 'Scientific Method',
        description: 'Master the scientific method and experimental design.',
        level: 3,
        category: 'science'
      },
      {
        id: 'advanced-concepts',
        name: 'Advanced Scientific Concepts',
        description: 'Understand complex scientific principles and theories.',
        level: 3,
        category: 'science'
      }
    ],
    modules: [
      {
        id: 'experimental-design',
        title: 'Experimental Design',
        type: 'interactive',
        content: {
          theory: 'Advanced scientific thinking involves designing experiments, analyzing data, and drawing valid conclusions.',
          lesson: {
            title: 'Scientific Investigation',
            description: 'Learn to design and conduct scientific experiments',
            steps: [
              {
                id: 'hypothesis-formation',
                title: 'Hypothesis Formation',
                content: 'Learn to form testable hypotheses and predictions.',
                type: 'interactive',
                interactiveElement: 'hypothesis-demo',
                examples: [
                  'Ask scientific questions',
                  'Form testable hypotheses',
                  'Make predictions',
                  'Design experiments'
                ]
              },
              {
                id: 'data-analysis',
                title: 'Data Analysis',
                content: 'Learn to collect, analyze, and interpret scientific data.',
                type: 'interactive',
                interactiveElement: 'data-analysis-demo',
                examples: [
                  'Collect accurate data',
                  'Create charts and graphs',
                  'Identify patterns',
                  'Draw conclusions'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'scientific-method',
              question: 'What is the first step in the scientific method?',
              options: ['Form a hypothesis', 'Make observations', 'Conduct experiments', 'Analyze data'],
              correctAnswer: 'Make observations',
              feedback: {
                correct: 'Excellent! Making observations is the first step in the scientific method!',
                incorrect: ['Think about what scientists do first when they want to understand something.']
              },
              explanation: 'The scientific method starts with making observations about the world around us.',
              images: ['/assets/images/pre-teen/exercises/scientific-method.svg'],
              imageAlt: 'Scientific method flowchart showing observation as first step'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'scientific-thinking',
          title: 'Scientific Thinking',
          description: 'Develop advanced scientific reasoning skills.',
          modules: ['experimental-design'],
          requiredScore: 85
        }
      ],
      finalProject: {
        title: 'Independent Research Project',
        description: 'Design and conduct your own scientific investigation.',
        requirements: [
          'Form a testable hypothesis',
          'Design a controlled experiment',
          'Collect and analyze data',
          'Present findings clearly'
        ]
      }
    }
  },
  {
    id: 'social-emotional-learning',
    title: 'Social-Emotional Learning',
    description: 'Premium course for developing emotional intelligence, social skills, and leadership abilities.',
    ageGroup: 'pre-teen',
    duration: '75 minutes',
    difficulty: 'advanced',
    requiredScore: 75,
    prerequisites: ['creative-writing-workshop'],
    skills: [
      {
        id: 'emotional-intelligence',
        name: 'Emotional Intelligence',
        description: 'Develop self-awareness, self-regulation, and empathy.',
        level: 3,
        category: 'social'
      },
      {
        id: 'leadership-skills',
        name: 'Leadership Skills',
        description: 'Build communication, teamwork, and leadership abilities.',
        level: 3,
        category: 'social'
      }
    ],
    modules: [
      {
        id: 'emotional-awareness',
        title: 'Emotional Awareness',
        type: 'interactive',
        content: {
          theory: 'Emotional intelligence is crucial for personal success, healthy relationships, and effective leadership.',
          lesson: {
            title: 'Emotional Mastery',
            description: 'Develop emotional intelligence and social skills',
            steps: [
              {
                id: 'emotion-recognition',
                title: 'Emotion Recognition',
                content: 'Learn to identify and understand emotions in yourself and others.',
                type: 'interactive',
                interactiveElement: 'emotion-recognition-demo',
                examples: [
                  'Identify facial expressions',
                  'Recognize body language',
                  'Understand emotional triggers',
                  'Practice empathy'
                ]
              },
              {
                id: 'conflict-resolution',
                title: 'Conflict Resolution',
                content: 'Learn effective strategies for resolving conflicts peacefully.',
                type: 'interactive',
                interactiveElement: 'conflict-resolution-demo',
                examples: [
                  'Listen actively',
                  'Express feelings clearly',
                  'Find win-win solutions',
                  'Practice forgiveness'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'emotion-identification',
              question: 'How would you feel if someone took your favorite toy without asking?',
              options: ['Happy', 'Angry', 'Excited', 'Sleepy'],
              correctAnswer: 'Angry',
              feedback: {
                correct: 'That\'s right! Taking something without permission would make most people feel angry.',
                incorrect: ['Think about how you would feel if someone took something important to you.']
              },
              explanation: 'When someone takes our belongings without permission, it\'s natural to feel angry or upset.',
              images: ['/assets/images/pre-teen/exercises/emotion-anger.svg'],
              imageAlt: 'Child looking angry about toy being taken'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'emotional-development',
          title: 'Emotional Development',
          description: 'Build emotional intelligence and social skills.',
          modules: ['emotional-awareness'],
          requiredScore: 80
        }
      ],
      finalProject: {
        title: 'Leadership Challenge',
        description: 'Demonstrate leadership skills in a group project.',
        requirements: [
          'Lead a team project',
          'Resolve conflicts effectively',
          'Show empathy and understanding',
          'Communicate clearly'
        ]
      }
    }
  },
  // TEEN-ADULT BEGINNER COURSES
  {
    id: 'introduction-to-programming',
    title: 'Introduction to Programming',
    description: 'Beginner-friendly introduction to programming concepts using visual programming languages.',
    ageGroup: 'teen-adult',
    duration: '2 hours',
    difficulty: 'beginner',
    requiredScore: 60,
    prerequisites: [],
    skills: [
      {
        id: 'programming-fundamentals',
        name: 'Programming Fundamentals',
        description: 'Learn basic programming concepts and logic.',
        level: 1,
        category: 'technology'
      },
      {
        id: 'problem-solving',
        name: 'Problem Solving',
        description: 'Develop logical thinking and problem-solving skills.',
        level: 1,
        category: 'technology'
      }
    ],
    modules: [
      {
        id: 'programming-basics',
        title: 'Programming Basics',
        type: 'interactive',
        content: {
          theory: 'Programming teaches logical thinking, problem-solving, and creativity. It\'s a valuable skill for any career path.',
          lesson: {
            title: 'Code Your First Program',
            description: 'Learn programming fundamentals through visual coding',
            steps: [
              {
                id: 'visual-programming',
                title: 'Visual Programming',
                content: 'Start with visual programming to understand basic concepts.',
                type: 'interactive',
                interactiveElement: 'visual-programming-demo',
                examples: [
                  'Drag and drop code blocks',
                  'Create simple animations',
                  'Build interactive games',
                  'Learn programming logic'
                ]
              },
              {
                id: 'problem-decomposition',
                title: 'Problem Decomposition',
                content: 'Learn to break complex problems into smaller, manageable parts.',
                type: 'interactive',
                interactiveElement: 'problem-decomposition-demo',
                examples: [
                  'Break down tasks into steps',
                  'Identify patterns and repetition',
                  'Create algorithms',
                  'Test and debug solutions'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'programming-logic',
              question: 'What is the purpose of a loop in programming?',
              options: ['To store data', 'To repeat actions', 'To make decisions', 'To create variables'],
              correctAnswer: 'To repeat actions',
              feedback: {
                correct: 'Perfect! Loops are used to repeat actions multiple times!',
                incorrect: ['Think about what happens when you want to do something over and over again.']
              },
              explanation: 'Loops allow programmers to repeat a set of instructions multiple times without writing the same code over and over.',
              images: ['/assets/images/teen-adult/exercises/programming-loop.svg'],
              imageAlt: 'Visual representation of a programming loop'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'programming-foundation',
          title: 'Programming Foundation',
          description: 'Build fundamental programming skills.',
          modules: ['programming-basics'],
          requiredScore: 70
        }
      ],
      finalProject: {
        title: 'First Program',
        description: 'Create your first interactive program.',
        requirements: [
          'Use visual programming blocks',
          'Create an interactive animation',
          'Include user interaction',
          'Test and debug your program'
        ]
      }
    }
  },
  {
    id: 'basic-financial-literacy',
    title: 'Basic Financial Literacy',
    description: 'Essential financial skills for teens: budgeting, saving, and understanding money.',
    ageGroup: 'teen-adult',
    duration: '1.5 hours',
    difficulty: 'beginner',
    requiredScore: 50,
    prerequisites: [],
    skills: [
      {
        id: 'money-management',
        name: 'Money Management',
        description: 'Learn to manage money wisely and make informed financial decisions.',
        level: 1,
        category: 'finance'
      },
      {
        id: 'budgeting-skills',
        name: 'Budgeting Skills',
        description: 'Develop skills for creating and maintaining budgets.',
        level: 1,
        category: 'finance'
      }
    ],
    modules: [
      {
        id: 'money-basics',
        title: 'Money Basics',
        type: 'interactive',
        content: {
          theory: 'Financial literacy is essential for making informed decisions about money and building a secure future.',
          lesson: {
            title: 'Understanding Money',
            description: 'Learn the basics of money management and financial planning',
            steps: [
              {
                id: 'budgeting-fundamentals',
                title: 'Budgeting Fundamentals',
                content: 'Learn to create and manage a personal budget.',
                type: 'interactive',
                interactiveElement: 'budgeting-demo',
                examples: [
                  'Track income and expenses',
                  'Set financial goals',
                  'Create spending categories',
                  'Monitor budget progress'
                ]
              },
              {
                id: 'saving-strategies',
                title: 'Saving Strategies',
                content: 'Develop effective strategies for saving money.',
                type: 'interactive',
                interactiveElement: 'saving-demo',
                examples: [
                  'Set savings goals',
                  'Use the 50/30/20 rule',
                  'Automate savings',
                  'Track progress'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'budget-allocation',
              question: 'According to the 50/30/20 rule, what percentage should go to needs?',
              options: ['20%', '30%', '50%', '70%'],
              correctAnswer: '50%',
              feedback: {
                correct: 'Correct! The 50/30/20 rule allocates 50% to needs!',
                incorrect: ['The 50/30/20 rule divides income into three categories: 50% needs, 30% wants, 20% savings.']
              },
              explanation: 'The 50/30/20 rule suggests spending 50% on needs, 30% on wants, and saving 20%.',
              images: ['/assets/images/teen-adult/exercises/budget-allocation.svg'],
              imageAlt: 'Pie chart showing 50/30/20 budget allocation'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'financial-foundation',
          title: 'Financial Foundation',
          description: 'Build essential financial literacy skills.',
          modules: ['money-basics'],
          requiredScore: 65
        }
      ],
      finalProject: {
        title: 'Personal Budget Plan',
        description: 'Create a comprehensive personal budget plan.',
        requirements: [
          'Track income and expenses',
          'Set realistic financial goals',
          'Create a monthly budget',
          'Plan for savings'
        ]
      }
    }
  },
  // ============================================
  // SUBJECT: Language & Vocabulary
  // ============================================
  {
    id: 'types-of-nouns',
    title: 'Types Of Nouns',
    description: 'Learn about the different types of nouns through interactive examples and engaging activities. Discover common nouns, proper nouns, abstract nouns, and more!',
    ageGroup: 'early-childhood',
    duration: '30 minutes',
    difficulty: 'beginner',
    requiredScore: 60,
    prerequisites: [],
    skills: [
      {
        id: 'noun-recognition',
        name: 'Noun Recognition',
        description: 'Identify and categorize different types of nouns.',
        level: 1,
        category: 'language'
      },
      {
        id: 'vocabulary-building',
        name: 'Vocabulary Building',
        description: 'Expand vocabulary through noun classification.',
        level: 1,
        category: 'language'
      }
    ],
    modules: [
      {
        id: 'noun-types-intro',
        title: 'Understanding Noun Types',
        type: 'interactive',
        content: {
          theory: 'Nouns are words that name people, places, things, or ideas. There are many different types of nouns, each serving a specific purpose in language. Learning to identify and use different noun types helps us communicate more clearly and precisely.',
          lesson: {
            title: 'Types Of Nouns',
            description: 'Explore the ten main types of nouns with examples and interactive activities.',
            steps: [
              {
                id: 'nouns-overview',
                title: 'Type of Nouns',
                content: 'Look at this helpful chart showing different types of nouns! Nouns can be common or proper, concrete or abstract, countable or uncountable. This chart helps you understand all the different ways we use nouns in language.',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Type of Nouns.jpg',
                examples: ['Common vs Proper nouns', 'Concrete vs Abstract nouns', 'Countable vs Uncountable nouns', 'Singular vs Plural nouns']
              },
              {
                id: 'common-nouns',
                title: '1. Common Nouns',
                content: 'Nonspecific people, places, things or ideas. Examples: Man, city, religion, car, book.',
                type: 'interactive',
                interactiveElement: 'noun-categorization-demo',
                visualAid: '/assets/images/early-childhood/exercises/nouns-common.svg',
                examples: ['Man', 'City', 'Religion', 'Car', 'Book']
              },
              {
                id: 'proper-nouns',
                title: '2. Proper Nouns',
                content: 'Specific people, places, things, or organizations. Examples: Albert Einstein, London, Mount Everest, United Nations.',
                type: 'interactive',
                interactiveElement: 'noun-categorization-demo',
                visualAid: '/assets/images/early-childhood/exercises/nouns-proper.svg',
                examples: ['Albert Einstein', 'London', 'Mount Everest', 'United Nations']
              },
              {
                id: 'abstract-nouns',
                title: '3. Abstract Nouns',
                content: 'Something that you cannot perceive with your five senses. Examples: Belief, love, pride, happiness, courage.',
                type: 'interactive',
                interactiveElement: 'noun-categorization-demo',
                visualAid: '/assets/images/early-childhood/exercises/nouns-abstract.svg',
                examples: ['Belief', 'Love', 'Pride', 'Happiness', 'Courage']
              },
              {
                id: 'concrete-nouns',
                title: '4. Concrete Nouns',
                content: 'Something that you can perceive with your five senses. Examples: Apple, lion, eyes, flower, music.',
                type: 'interactive',
                interactiveElement: 'noun-categorization-demo',
                visualAid: '/assets/images/early-childhood/exercises/nouns-concrete.svg',
                examples: ['Apple', 'Lion', 'Eyes', 'Flower', 'Music']
              },
              {
                id: 'countable-nouns',
                title: '5. Countable Nouns',
                content: 'Can be counted and have singular and plural forms. Examples: Pencil/pencils, apple/apples, train, clock.',
                type: 'interactive',
                interactiveElement: 'noun-counting-demo',
                visualAid: '/assets/images/early-childhood/exercises/nouns-countable.svg',
                examples: ['Pencil → Pencils', 'Apple → Apples', 'Train → Trains', 'Clock → Clocks']
              },
              {
                id: 'uncountable-nouns',
                title: '6. Uncountable Nouns',
                content: 'Cannot be counted and do not have plural forms. Examples: Milk, music, food, water, snow, rice.',
                type: 'interactive',
                interactiveElement: 'noun-counting-demo',
                visualAid: '/assets/images/early-childhood/exercises/nouns-uncountable.svg',
                examples: ['Milk', 'Music', 'Food', 'Water', 'Snow', 'Rice']
              },
              {
                id: 'compound-nouns',
                title: '7. Compound Nouns',
                content: 'Made up of two or more smaller words. Examples: Textbook, snowball, seafood, sunflower.',
                type: 'interactive',
                interactiveElement: 'noun-building-demo',
                visualAid: '/assets/images/early-childhood/exercises/nouns-compound.svg',
                examples: ['Textbook (text + book)', 'Snowball (snow + ball)', 'Seafood (sea + food)', 'Sunflower (sun + flower)']
              },
              {
                id: 'collective-nouns',
                title: '8. Collective Nouns',
                content: 'Refer to a group of things as one whole. Examples: Bunch, audience, flock, group, family.',
                type: 'interactive',
                interactiveElement: 'collective-nouns-demo',
                visualAid: '/assets/images/early-childhood/exercises/nouns-collective.svg',
                examples: ['Bunch (of grapes)', 'Audience (of people)', 'Flock (of birds)', 'Group (of students)', 'Family (of members)']
              },
              {
                id: 'singular-nouns',
                title: '9. Singular Nouns',
                content: 'Refer to one person, place, thing, or idea. Examples: Cat, dog, ship, monkey, hero.',
                type: 'interactive',
                interactiveElement: 'noun-counting-demo',
                visualAid: '/assets/images/early-childhood/exercises/nouns-count.svg',
                examples: ['Cat', 'Dog', 'Ship', 'Monkey', 'Hero']
              },
              {
                id: 'plural-nouns',
                title: '10. Plural Nouns',
                content: 'Refer to more than one person, place, thing, or idea. Examples: Dogs, cats, ships, babies, heroes.',
                type: 'interactive',
                interactiveElement: 'noun-counting-demo',
                visualAid: '/assets/images/early-childhood/exercises/nouns-plural.svg',
                examples: ['Dogs', 'Cats', 'Ships', 'Babies', 'Heroes']
              }
            ]
          },
          exercises: [
            {
              id: 'identify-common-noun',
              question: 'Which of these is a common noun?',
              options: ['London', 'City', 'Albert Einstein', 'Mount Everest'],
              correctAnswer: 'City',
              feedback: {
                correct: 'Excellent! "City" is a common noun because it refers to a nonspecific place.',
                incorrect: ['Remember: Common nouns are nonspecific. "London" and "Albert Einstein" are proper nouns (specific names).']
              },
              explanation: 'Common nouns name general people, places, or things. Proper nouns name specific ones.',
              images: ['/assets/images/early-childhood/exercises/nouns-common.svg'],
              imageAlt: 'Examples of common nouns like city, ocean, and mountain'
            },
            {
              id: 'identify-proper-noun',
              question: 'Which of these is a proper noun?',
              options: ['Ocean', 'Mountain', 'Mount Everest', 'River'],
              correctAnswer: 'Mount Everest',
              feedback: {
                correct: 'Perfect! "Mount Everest" is a proper noun because it\'s the specific name of a particular mountain!',
                incorrect: ['Proper nouns name specific people, places, or things. "Mount Everest" is a specific name, so it\'s capitalized.']
              },
              explanation: 'Proper nouns are always capitalized and name specific people, places, or things.',
              images: ['/assets/images/early-childhood/exercises/nouns-proper.svg'],
              imageAlt: 'Examples of proper nouns like London, Albert Einstein, and Mount Everest'
            },
            {
              id: 'identify-abstract-noun',
              question: 'Which noun is abstract (cannot be touched or seen)?',
              options: ['Apple', 'Love', 'Lion', 'Flower'],
              correctAnswer: 'Love',
              feedback: {
                correct: 'Perfect! "Love" is an abstract noun because you cannot see, touch, or taste it!',
                incorrect: ['Abstract nouns are ideas or feelings that you cannot perceive with your five senses.']
              },
              explanation: 'Abstract nouns name ideas, feelings, or qualities that exist but cannot be physically touched.',
              images: ['/assets/images/early-childhood/exercises/nouns-abstract.svg'],
              imageAlt: 'Examples of abstract nouns like love, happiness, and courage'
            },
            {
              id: 'identify-concrete-noun',
              question: 'Which noun is concrete (can be touched or seen)?',
              options: ['Happiness', 'Freedom', 'Apple', 'Courage'],
              correctAnswer: 'Apple',
              feedback: {
                correct: 'Great! "Apple" is a concrete noun because you can see it, touch it, and taste it!',
                incorrect: ['Concrete nouns name things you can perceive with your five senses - see, hear, touch, taste, or smell.']
              },
              explanation: 'Concrete nouns name things that can be perceived through the five senses.',
              images: ['/assets/images/early-childhood/exercises/nouns-concrete.svg'],
              imageAlt: 'Examples of concrete nouns like apple, lion, and flower'
            },
            {
              id: 'identify-countable-noun',
              question: 'Which noun can be counted (has singular and plural forms)?',
              options: ['Water', 'Music', 'Book', 'Rice'],
              correctAnswer: 'Book',
              feedback: {
                correct: 'Excellent! "Book" is countable - you can say "one book" or "three books"!',
                incorrect: ['Countable nouns can be counted and have both singular and plural forms.']
              },
              explanation: 'Countable nouns can be counted: one book, two books, three books.',
              images: ['/assets/images/early-childhood/exercises/nouns-countable.svg'],
              imageAlt: 'Examples of countable nouns showing singular and plural forms like book and books'
            },
            {
              id: 'identify-uncountable-noun',
              question: 'Which noun cannot be counted (no plural form)?',
              options: ['Pencil', 'Apple', 'Water', 'Chair'],
              correctAnswer: 'Water',
              feedback: {
                correct: 'Perfect! "Water" is uncountable - you cannot say "three waters"!',
                incorrect: ['Uncountable nouns cannot be counted. We say "some water" not "three waters".']
              },
              explanation: 'Uncountable nouns cannot be counted individually: water, music, rice, sand.',
              images: ['/assets/images/early-childhood/exercises/nouns-uncountable.svg'],
              imageAlt: 'Examples of uncountable nouns like water, music, and rice'
            },
            {
              id: 'identify-compound-noun',
              question: 'Which noun is made up of two smaller words?',
              options: ['Car', 'Sunflower', 'Dog', 'Tree'],
              correctAnswer: 'Sunflower',
              feedback: {
                correct: 'Great job! "Sunflower" is a compound noun - it\'s made from "sun" + "flower"!',
                incorrect: ['Compound nouns combine two or more words: sunflower (sun + flower), textbook (text + book).']
              },
              explanation: 'Compound nouns combine words: sunflower, textbook, snowball.',
              images: ['/assets/images/early-childhood/exercises/nouns-compound.svg'],
              imageAlt: 'Examples of compound nouns like sunflower (sun + flower) and textbook (text + book)'
            },
            {
              id: 'identify-collective-noun',
              question: 'What do we call a group of birds together?',
              options: ['Bunch', 'Flock', 'Crowd', 'Group'],
              correctAnswer: 'Flock',
              feedback: {
                correct: 'Great job! A "flock" is the collective noun for a group of birds!',
                incorrect: ['Collective nouns name groups. For birds, we say "a flock of birds".']
              },
              explanation: 'Collective nouns refer to groups: a flock of birds, a herd of cows, a pack of wolves.',
              images: ['/assets/images/early-childhood/exercises/nouns-collective.svg'],
              imageAlt: 'Examples of collective nouns like a flock of birds and a herd of cows'
            },
            {
              id: 'identify-singular-plural',
              question: 'What is the plural form of "baby"?',
              options: ['Babys', 'Babies', 'Babyes', 'Baby'],
              correctAnswer: 'Babies',
              feedback: {
                correct: 'Perfect! "Babies" is the correct plural form - when a word ends in "y" after a consonant, change "y" to "ies"!',
                incorrect: ['To make "baby" plural, change the "y" to "ies" - babies. Same rule for "city" → "cities".']
              },
              explanation: 'Words ending in "y" after a consonant become "ies" in plural: baby → babies, city → cities.',
              images: ['/assets/images/early-childhood/exercises/nouns-plural.svg'],
              imageAlt: 'Examples showing plural forms like baby becoming babies'
            }
          ]
        }
      },
      {
        id: 'noun-practice',
        title: 'Noun Practice & Application',
        type: 'interactive',
        content: {
          theory: 'Now that you know different noun types, let\'s practice using them in sentences and identifying them in context. Practice makes perfect!',
          lesson: {
            title: 'Practice Using Nouns',
            description: 'Apply your noun knowledge through interactive exercises.',
            steps: [
              {
                id: 'sentence-building',
                title: 'Build Sentences with Nouns',
                content: 'Create sentences using different types of nouns. Mix common and proper nouns, concrete and abstract nouns!',
                type: 'interactive',
                interactiveElement: 'noun-building-demo',
                examples: ['The student (common, concrete) loves reading about Albert Einstein (proper, concrete).', 'Her happiness (abstract) was visible when she saw the puppy (concrete).']
              },
              {
                id: 'proper-nouns-sentences',
                title: 'Proper Nouns in Sentences',
                content: 'Look at this sentence! See how proper nouns like "Maria" and "London" are capitalized? Proper nouns name specific people, places, or things. When you write them, always use a capital letter!',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/nouns-proper-sentence.svg',
                examples: [
                  'Proper nouns are always capitalized',
                  'They name specific things',
                  'Examples: Maria, London, Tuesday',
                  'Common nouns are not capitalized'
                ]
              },
              {
                id: 'identify-in-text',
                title: 'Identify Nouns in Text',
                content: 'Read a paragraph and identify all the nouns. Classify them by type! Count how many nouns you can find in sentences.',
                type: 'concept',
                examples: ['Underline all nouns', 'Label each type', 'Count how many of each']
              },
              {
                id: 'noun-stories',
                title: 'Create Noun Stories',
                content: 'Write short stories using at least 5 different types of nouns. Be creative!',
                type: 'concept',
                examples: ['Use proper nouns for names', 'Include abstract nouns for feelings', 'Add collective nouns for groups']
              }
            ]
          },
          exercises: [
            {
              id: 'identify-nouns-sentence',
              question: 'Which word is a proper noun in: "Maria visited London last summer."?',
              options: ['visited', 'London', 'summer', 'last'],
              correctAnswer: 'London',
              feedback: {
                correct: 'Excellent! "London" is a proper noun - it\'s the specific name of a city!',
                incorrect: ['Proper nouns name specific people, places, or things and are always capitalized. "London" is a specific city name.']
              },
              explanation: 'Proper nouns are specific names: Maria (person), London (place).',
              images: ['/assets/images/early-childhood/exercises/nouns-proper-sentence.svg'],
              imageAlt: 'Sentence examples showing proper nouns like Maria and London capitalized'
            },
            {
              id: 'count-nouns-paragraph',
              question: 'How many nouns are in: "The dog chased the ball in the park."?',
              options: ['2', '3', '4', '5'],
              correctAnswer: '3',
              feedback: {
                correct: 'Perfect! The nouns are: dog, ball, park. That\'s 3 nouns!',
                incorrect: ['Count the words that name things. "The dog chased the ball in the park" has 3 nouns: dog, ball, park.']
              },
              explanation: 'Nouns are: dog (common, concrete), ball (common, concrete), park (common, concrete).',
              images: ['/assets/images/early-childhood/exercises/nouns-count.svg'],
              imageAlt: 'Example sentence with nouns highlighted for counting'
            }
          ]
        }
      },
      {
        id: 'advanced-nouns',
        title: 'Advanced Noun Concepts',
        type: 'interactive',
        content: {
          theory: 'Now let\'s explore advanced noun concepts like possessive nouns, appositives, and noun clauses. These help you understand more complex grammar!',
          lesson: {
            title: 'Advanced Noun Topics',
            description: 'Learn about possessive nouns, appositives, and more!',
            steps: [
              {
                id: 'possessive-nouns',
                title: 'Possessive Nouns',
                content: 'Possessive nouns show ownership! Look at this picture - see how we use an apostrophe and "s" to show that something belongs to someone? For example: The cat\'s toy means the toy belongs to the cat. For plural nouns ending in "s", we just add an apostrophe: the cats\' toys.',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/nouns-possessive.svg',
                examples: [
                  'The dog\'s bone (one dog owns the bone)',
                  'The students\' books (many students own books)',
                  'Maria\'s backpack (Maria owns the backpack)',
                  'The children\'s toys (children own the toys)'
                ]
              },
              {
                id: 'appositives',
                title: 'Appositives',
                content: 'Appositives are nouns that rename another noun right beside it. Example: "My friend, Sarah, is kind." Here, "Sarah" is an appositive.',
                type: 'concept',
                examples: ['My teacher, Mrs. Johnson, is excellent.', 'The city, Paris, is beautiful.']
              },
              {
                id: 'noun-clauses',
                title: 'Noun Clauses',
                content: 'Noun clauses are groups of words that act like a noun. Example: "What he said is important." Here, "What he said" is a noun clause.',
                type: 'concept',
                examples: ['I know what you mean.', 'Where we go is up to you.']
              }
            ]
          },
          exercises: [
            {
              id: 'possessive-forms',
              question: 'What is the possessive form of "children"?',
              options: ['children\'s', 'childrens\'', 'children\'', 'childrens\'s'],
              correctAnswer: 'children\'s',
              feedback: {
                correct: 'Perfect! "Children" is plural but doesn\'t end in "s", so we add \'s!',
                incorrect: ['For irregular plurals like "children", add \'s to show possession: children\'s.']
              },
              explanation: 'Irregular plural nouns that don\'t end in "s" use \'s for possessive: children\'s, men\'s, women\'s.',
              images: ['/assets/images/early-childhood/exercises/nouns-possessive.svg'],
              imageAlt: 'Examples of possessive nouns showing ownership with apostrophes'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'noun-foundations',
          title: 'Noun Foundations',
          description: 'Learn the basics of noun types.',
          modules: ['noun-types-intro'],
          requiredScore: 60
        },
        {
          id: 'noun-practice-stage',
          title: 'Noun Practice',
          description: 'Practice using nouns in sentences and identify them in context.',
          modules: ['noun-practice'],
          requiredScore: 70,
          unlockCriteria: {
            requiredStages: ['noun-foundations'],
            minimumScore: 60
          }
        },
        {
          id: 'advanced-nouns-stage',
          title: 'Advanced Nouns',
          description: 'Explore advanced noun concepts.',
          modules: ['advanced-nouns'],
          requiredScore: 75,
          unlockCriteria: {
            requiredStages: ['noun-practice-stage'],
            minimumScore: 70
          }
        }
      ],
      finalProject: {
        title: 'Noun Collection',
        description: 'Create your own collection of nouns organized by type.',
        requirements: [
          'List 5 examples of each noun type',
          'Create sentences using different noun types',
          'Identify nouns in everyday text'
        ]
      }
    }
  },
  {
    id: 'phrasal-verbs',
    title: 'Phrasal Verbs Mastery',
    description: 'Master common phrasal verbs through visual examples and interactive practice. Learn how verbs combine with prepositions to create new meanings.',
    ageGroup: 'early-childhood',
    duration: '45 minutes',
    difficulty: 'beginner',
    requiredScore: 65,
    prerequisites: [],
    skills: [
      {
        id: 'phrasal-verb-recognition',
        name: 'Phrasal Verb Recognition',
        description: 'Identify phrasal verbs in sentences and understand their meanings.',
        level: 1,
        category: 'language'
      }
    ],
    modules: [
      {
        id: 'common-phrasal-verbs',
        title: 'Common Phrasal Verbs',
        type: 'interactive',
        content: {
          theory: 'Phrasal verbs are verbs combined with prepositions or adverbs that create new meanings. For example, "turn on" means to activate something, not just to turn and be on. Understanding phrasal verbs helps you speak and understand English more naturally.',
          lesson: {
            title: '20 Common Phrasal Verbs',
            description: 'Learn essential phrasal verbs through visual examples and interactive practice.',
            steps: [
              {
                id: 'phrasal-verbs-overview',
                title: 'Phrasal Verbs Chart',
                content: 'Look at this comprehensive chart showing many different phrasal verbs! Phrasal verbs combine verbs with prepositions or adverbs to create new meanings. For example, "turn on" means to activate, not just to turn. This chart shows many phrasal verbs with their meanings!',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Phrasal Verbs.jpg',
                examples: ['Turn on, Turn off', 'Look forward to', 'Take off, Put back', 'Eat out, Go with']
              },
              {
                id: 'look-forward-to',
                title: 'Look Forward To',
                content: 'To be excited about something in the future. Example: "I look forward to my birthday party!"',
                type: 'interactive',
                interactiveElement: 'phrasal-verb-demo',
                visualAid: '/assets/images/early-childhood/exercises/phrasal-verbs-look-forward.svg',
                examples: ['I look forward to the weekend.', 'She looks forward to seeing her friends.']
              },
              {
                id: 'turn-down',
                title: 'Turn Down',
                content: 'To reject or refuse something. Example: "He turned down the job offer."',
                type: 'interactive',
                interactiveElement: 'phrasal-verb-demo',
                examples: ['Turn down the music, please.', 'She turned down the invitation.']
              },
              {
                id: 'turn-up',
                title: 'Turn Up',
                content: 'To increase volume or appear unexpectedly. Example: "Turn up the TV volume."',
                type: 'interactive',
                interactiveElement: 'phrasal-verb-demo',
                examples: ['Turn up the radio.', 'My friend turned up at the party.']
              },
              {
                id: 'turn-on',
                title: 'Turn On',
                content: 'To activate or start something. Example: "Turn on the lights."',
                type: 'interactive',
                interactiveElement: 'phrasal-verb-demo',
                visualAid: '/assets/images/early-childhood/exercises/phrasal-verbs-turn-on.svg',
                examples: ['Turn on the computer.', 'Please turn on the fan.']
              },
              {
                id: 'turn-off',
                title: 'Turn Off',
                content: 'To deactivate or stop something. Example: "Turn off the TV before bed."',
                type: 'interactive',
                interactiveElement: 'phrasal-verb-demo',
                visualAid: '/assets/images/early-childhood/exercises/phrasal-verbs-turn-off.svg',
                examples: ['Turn off the lights.', 'Don\'t forget to turn off your phone.']
              },
              {
                id: 'turn-around',
                title: 'Turn Around',
                content: 'To face the opposite direction or change direction. Example: "Turn around and look at me."',
                type: 'concept',
                examples: ['The car turned around.', 'Turn around, I have something for you.']
              },
              {
                id: 'break-into',
                title: 'Break Into',
                content: 'To enter forcefully or start doing something suddenly. Example: "They broke into the house."',
                type: 'concept',
                examples: ['Someone broke into the store.', 'She broke into laughter.']
              },
              {
                id: 'try-on',
                title: 'Try On',
                content: 'To test clothing by wearing it. Example: "Try on the shoes before buying them."',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/phrasal-verbs-try-on.svg',
                examples: ['Try on the dress.', 'I want to try on these glasses.']
              },
              {
                id: 'bring-back',
                title: 'Bring Back',
                content: 'To return something or cause something to return. Example: "Bring back the book you borrowed."',
                type: 'concept',
                examples: ['Bring back my pen.', 'This song brings back memories.']
              },
              {
                id: 'tear-up',
                title: 'Tear Up',
                content: 'To rip something into pieces or become emotional. Example: "Tear up the old paper."',
                type: 'concept',
                examples: ['Tear up the letter.', 'She started to tear up.']
              },
              {
                id: 'eat-out',
                title: 'Eat Out',
                content: 'To dine at a restaurant instead of at home. Example: "Let\'s eat out tonight."',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/phrasal-verbs-eat-out.svg',
                examples: ['We eat out every Friday.', 'Do you want to eat out or cook at home?']
              },
              {
                id: 'take-off',
                title: 'Take Off',
                content: 'To remove clothing or when a plane leaves the ground. Example: "Take off your shoes."',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/phrasal-verbs-take-off.svg',
                examples: ['Take off your jacket.', 'The plane takes off at 3 PM.']
              },
              {
                id: 'put-back',
                title: 'Put Back',
                content: 'To return something to its original place. Example: "Put back the tools after using them."',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/phrasal-verbs-put-back.svg',
                examples: ['Put back the book on the shelf.', 'Please put back what you borrowed.']
              },
              {
                id: 'go-with',
                title: 'Go With',
                content: 'To accompany someone or match something. Example: "I\'ll go with you to the store."',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/phrasal-verbs-go-with.svg',
                examples: ['Can I go with you?', 'This shirt goes with those pants.']
              },
              {
                id: 'check-in',
                title: 'Check In To',
                content: 'To register at a hotel or arrive at a location. Example: "We check in to the hotel at 2 PM."',
                type: 'concept',
                examples: ['Check in to the hotel.', 'Please check in at the front desk.']
              },
              {
                id: 'check-out',
                title: 'Check Out Of',
                content: 'To leave a hotel or pay for items. Example: "Check out of the hotel by 11 AM."',
                type: 'concept',
                examples: ['Check out of the hotel.', 'Let\'s check out this new restaurant.']
              },
              {
                id: 'pass-out',
                title: 'Pass Out',
                content: 'To faint or lose consciousness. Example: "She might pass out from the heat."',
                type: 'concept',
                examples: ['He passed out from exhaustion.', 'Don\'t pass out the answers yet.']
              },
              {
                id: 'get-on',
                title: 'Get On',
                content: 'To board a vehicle or mount something. Example: "Get on the bus at the next stop."',
                type: 'concept',
                examples: ['Get on the train.', 'Get on the horse carefully.']
              },
              {
                id: 'fill-in',
                title: 'Fill In',
                content: 'To complete a form or provide information. Example: "Fill in your name on the form."',
                type: 'concept',
                examples: ['Fill in the blanks.', 'Please fill in this application.']
              }
            ]
          },
          exercises: [
            {
              id: 'phrasal-verb-turn-on',
              question: 'What does "turn on" mean in "Turn on the lights"?',
              options: ['To rotate', 'To activate or start', 'To face', 'To stop'],
              correctAnswer: 'To activate or start',
              feedback: {
                correct: 'Perfect! "Turn on" means to activate or start something, like lights or a computer!',
                incorrect: ['Phrasal verbs have special meanings. "Turn on" means to activate or start something.']
              },
              explanation: 'Phrasal verbs combine verbs with prepositions to create new meanings.',
              images: ['/assets/images/early-childhood/exercises/phrasal-verbs-turn-on.svg'],
              imageAlt: 'Illustration showing "turn on" phrasal verb meaning to activate or start something'
            },
            {
              id: 'phrasal-verb-turn-off',
              question: 'What does "turn off" mean?',
              options: ['To start something', 'To stop or deactivate', 'To continue', 'To fix'],
              correctAnswer: 'To stop or deactivate',
              feedback: {
                correct: 'Great! "Turn off" means to stop or deactivate something!',
                incorrect: ['"Turn off" is the opposite of "turn on" - it means to stop or deactivate something.']
              },
              explanation: '"Turn off" means to stop or deactivate: turn off the TV, turn off the lights.',
              images: ['/assets/images/early-childhood/exercises/phrasal-verbs-turn-off.svg'],
              imageAlt: 'Illustration showing "turn off" phrasal verb meaning to stop or deactivate'
            },
            {
              id: 'phrasal-verb-look-forward',
              question: 'If you "look forward to" something, you are...',
              options: ['Looking behind you', 'Excited about it', 'Afraid of it', 'Forgetting about it'],
              correctAnswer: 'Excited about it',
              feedback: {
                correct: 'Excellent! "Look forward to" means you are excited and waiting for something!',
                incorrect: ['"Look forward to" means you are excited about something that will happen in the future.']
              },
              explanation: 'Phrasal verbs often have meanings different from their individual words.',
              images: ['/assets/images/early-childhood/exercises/phrasal-verbs-look-forward.svg'],
              imageAlt: 'Illustration showing "look forward to" meaning to be excited about future events'
            },
            {
              id: 'phrasal-verb-take-off',
              question: 'What does "take off" mean in "Take off your shoes"?',
              options: ['Put on your shoes', 'Remove your shoes', 'Clean your shoes', 'Buy new shoes'],
              correctAnswer: 'Remove your shoes',
              feedback: {
                correct: 'Perfect! "Take off" means to remove clothing!',
                incorrect: ['"Take off" means to remove something, especially clothing.']
              },
              explanation: '"Take off" means to remove: take off your jacket, take off your hat.',
              images: ['/assets/images/early-childhood/exercises/phrasal-verbs-take-off.svg'],
              imageAlt: 'Illustration showing "take off" meaning to remove clothing'
            },
            {
              id: 'phrasal-verb-put-back',
              question: 'What should you do when you "put back" something?',
              options: ['Throw it away', 'Return it to its original place', 'Buy a new one', 'Break it'],
              correctAnswer: 'Return it to its original place',
              feedback: {
                correct: 'Excellent! "Put back" means to return something to where it belongs!',
                incorrect: ['"Put back" means to return something to its original location.']
              },
              explanation: '"Put back" means to return: put back the book on the shelf.',
              images: ['/assets/images/early-childhood/exercises/phrasal-verbs-put-back.svg'],
              imageAlt: 'Illustration showing "put back" meaning to return something to its place'
            },
            {
              id: 'phrasal-verb-eat-out',
              question: 'What does it mean to "eat out"?',
              options: ['Eat in the kitchen', 'Eat at a restaurant', 'Eat very quickly', 'Eat healthy food'],
              correctAnswer: 'Eat at a restaurant',
              feedback: {
                correct: 'Great! "Eat out" means to dine at a restaurant instead of at home!',
                incorrect: ['"Eat out" means to have a meal at a restaurant rather than cooking at home.']
              },
              explanation: '"Eat out" means to dine at a restaurant: Let\'s eat out tonight!',
              images: ['/assets/images/early-childhood/exercises/phrasal-verbs-eat-out.svg'],
              imageAlt: 'Illustration showing "eat out" meaning to dine at a restaurant'
            },
            {
              id: 'phrasal-verb-go-with',
              question: 'If you "go with" someone, what are you doing?',
              options: ['Staying home alone', 'Accompanying them', 'Avoiding them', 'Calling them'],
              correctAnswer: 'Accompanying them',
              feedback: {
                correct: 'Perfect! "Go with" means to accompany someone!',
                incorrect: ['"Go with" means to accompany someone or join them on a trip.']
              },
              explanation: '"Go with" means to accompany: Can I go with you to the store?',
              images: ['/assets/images/early-childhood/exercises/phrasal-verbs-go-with.svg'],
              imageAlt: 'Illustration showing "go with" meaning to accompany someone'
            },
            {
              id: 'phrasal-verb-try-on',
              question: 'What does "try on" mean when shopping?',
              options: ['Buy it immediately', 'Test clothing by wearing it', 'Look at it from far away', 'Return it'],
              correctAnswer: 'Test clothing by wearing it',
              feedback: {
                correct: 'Excellent! "Try on" means to test clothing by wearing it to see if it fits!',
                incorrect: ['"Try on" means to test clothing by wearing it before deciding to buy.']
              },
              explanation: '"Try on" means to test clothing: Try on the dress to see if it fits.',
              images: ['/assets/images/early-childhood/exercises/phrasal-verbs-try-on.svg'],
              imageAlt: 'Illustration showing "try on" meaning to test clothing by wearing it'
            }
          ]
        }
      },
      {
        id: 'phrasal-verbs-advanced',
        title: 'Advanced Phrasal Verbs',
        type: 'interactive',
        content: {
          theory: 'Now let\'s learn more phrasal verbs and practice using them in different contexts. Some phrasal verbs have multiple meanings!',
          lesson: {
            title: 'More Phrasal Verbs',
            description: 'Expand your phrasal verb vocabulary with additional examples.',
            steps: [
              {
                id: 'phrasal-meanings',
                title: 'Multiple Meanings',
                content: 'Some phrasal verbs have more than one meaning! Example: "Turn up" can mean "increase volume" or "appear unexpectedly".',
                type: 'interactive',
                interactiveElement: 'phrasal-verb-demo',
                visualAid: '/assets/images/early-childhood/exercises/phrasal-verbs-turn-on.svg',
                examples: ['Turn up the music = increase volume', 'My friend turned up = appeared unexpectedly']
              },
              {
                id: 'separable-phrasal',
                title: 'Separable vs Inseparable',
                content: 'Some phrasal verbs can be separated! Look at this picture - see how you can say "Turn on the light" OR "Turn the light on"? The object can go in the middle! But some phrasal verbs like "look after" cannot be separated - you must say "look after children", not "look children after".',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/phrasal-separable.svg',
                examples: [
                  'Turn on the light = Turn the light on (separable)',
                  'Put back the book = Put the book back (separable)',
                  'Look after children (inseparable - must stay together)',
                  'Get on the bus (inseparable - cannot separate)'
                ]
              }
            ]
          },
          exercises: [
            {
              id: 'separable-phrasal-test',
              question: 'Which sentence uses a separable phrasal verb correctly?',
              options: ['Turn on it', 'Turn it on', 'Turn on', 'Turn'],
              correctAnswer: 'Turn it on',
              feedback: {
                correct: 'Perfect! "Turn it on" is correct - the object "it" goes between "turn" and "on"!',
                incorrect: ['For separable phrasal verbs, you can put the object between the verb and preposition: "Turn the light on" or "Turn it on".']
              },
              explanation: 'Separable phrasal verbs allow the object between verb and preposition: "Turn the TV on" or "Turn on the TV".',
              images: ['/assets/images/early-childhood/exercises/phrasal-separable.svg'],
              imageAlt: 'Illustration showing separable phrasal verbs where objects can go between verb and preposition'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'phrasal-verbs-basics',
          title: 'Phrasal Verbs Basics',
          description: 'Master common phrasal verbs.',
          modules: ['common-phrasal-verbs'],
          requiredScore: 65
        },
        {
          id: 'phrasal-verbs-advanced-stage',
          title: 'Advanced Phrasal Verbs',
          description: 'Learn more phrasal verbs and their usage.',
          modules: ['phrasal-verbs-advanced'],
          requiredScore: 70,
          unlockCriteria: {
            requiredStages: ['phrasal-verbs-basics'],
            minimumScore: 65
          }
        }
      ],
      finalProject: {
        title: 'Phrasal Verb Story',
        description: 'Create a short story using at least 10 phrasal verbs.',
        requirements: [
          'Use phrasal verbs correctly',
          'Tell a complete story',
          'Illustrate your story'
        ]
      }
    }
  },
  {
    id: 'insects-that-crawl',
    title: 'Insects That Crawl',
    description: 'Discover the fascinating world of crawling insects and other small creatures. Learn to identify different types of insects through interactive exploration.',
    ageGroup: 'early-childhood',
    duration: '30 minutes',
    difficulty: 'beginner',
    requiredScore: 60,
    prerequisites: [],
    skills: [
      {
        id: 'insect-identification',
        name: 'Insect Identification',
        description: 'Identify and name different types of insects.',
        level: 1,
        category: 'science'
      }
    ],
    modules: [
      {
        id: 'crawling-insects',
        title: 'Crawling Insects',
        type: 'interactive',
        content: {
          theory: 'Insects are fascinating creatures that come in many shapes and sizes. Some insects crawl, while others fly or jump. Learning about insects helps us understand the diversity of life on Earth.',
          lesson: {
            title: 'Insects That Crawl',
            description: 'Learn about different crawling insects and their characteristics.',
            steps: [
              {
                id: 'ant',
                title: 'Ant',
                content: 'Ants are amazing social insects! Look at this picture of an ant colony - see how many ants work together? Ants live in organized groups called colonies where each ant has a special job. They have six legs and work as a team to build nests, find food, and take care of their colony. Ants are incredible workers!',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/ant-colony.svg',
                examples: [
                  'Worker ants carry food back to the nest',
                  'Ants work together in large colonies',
                  'They can lift many times their own weight',
                  'Each ant has a specific role in the colony',
                  'Ants communicate using chemicals called pheromones'
                ]
              },
              {
                id: 'termite',
                title: 'Termite',
                content: 'Termites are insects that eat wood and live in large groups called colonies. They have strong jaws for chewing.',
                type: 'concept',
                examples: ['Termites build large nests', 'They eat wood and plants', 'They live in colonies']
              },
              {
                id: 'cockroach',
                title: 'Cockroach',
                content: 'Cockroaches are hardy insects that can live in many environments. They have flat bodies and long antennae.',
                type: 'concept',
                examples: ['Cockroaches are very adaptable', 'They can live almost anywhere', 'They are mostly active at night']
              },
              {
                id: 'beetle',
                title: 'Beetle',
                content: 'Beetles have hard outer wings called elytra that protect their body. They are one of the most common insects.',
                type: 'concept',
                examples: ['Beetles have hard shells', 'There are thousands of beetle species', 'They come in many colors']
              }
            ]
          },
          exercises: [
            {
              id: 'identify-ant',
              question: 'Which insect lives in colonies and works together?',
              options: ['Beetle', 'Ant', 'Spider', 'Fly'],
              correctAnswer: 'Ant',
              feedback: {
                correct: 'Excellent! Ants are known for living and working together in large colonies!',
                incorrect: ['Ants are social insects that live and work together in organized groups called colonies.']
              },
              explanation: 'Ants are social insects that work together to build nests and find food.',
              images: ['/assets/images/early-childhood/exercises/ant-colony.svg'],
              imageAlt: 'An ant colony showing many ants working together in an organized group'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'insects-basics',
          title: 'Insect Basics',
          description: 'Learn about crawling insects.',
          modules: ['crawling-insects'],
          requiredScore: 60
        }
      ],
      finalProject: {
        title: 'Insect Collection',
        description: 'Create a collection of drawings or descriptions of different insects.',
        requirements: [
          'Draw or describe 5 different insects',
          'Note where each insect lives',
          'Share one interesting fact about each'
        ]
      }
    }
  },
  // ============================================
  // SUBJECT: Food & Cooking
  // ============================================
  {
    id: 'summer-fruits',
    title: 'Summer Fruits',
    description: 'Explore delicious summer fruits! Learn to identify, name, and describe different types of fruits that grow in the summer season.',
    ageGroup: 'early-childhood',
    duration: '25 minutes',
    difficulty: 'beginner',
    requiredScore: 55,
    prerequisites: [],
    skills: [
      {
        id: 'fruit-recognition',
        name: 'Fruit Recognition',
        description: 'Identify and name different summer fruits.',
        level: 1,
        category: 'nutrition'
      }
    ],
    modules: [
      {
        id: 'summer-fruits-intro',
        title: 'Summer Fruits',
        type: 'interactive',
        content: {
          theory: 'Summer brings many delicious fruits that are sweet, juicy, and refreshing! These fruits grow best in warm weather and are full of vitamins and nutrients that help us stay healthy.',
          lesson: {
            title: '48 Fruit Names',
            description: 'Discover 48 different fruits including summer favorites like watermelon, mango, berries, and more!',
            steps: [
              {
                id: 'fruits-overview',
                title: '48 Fruits Names',
                content: 'Look at this amazing chart showing 48 different fruits! From apples and bananas to exotic fruits like dragon fruit and passion fruit. Each fruit has unique colors, shapes, and flavors. Can you name some of the fruits you see?',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/48 Fruits Names.jpg',
                examples: ['Apples, bananas, oranges', 'Berries: strawberries, blueberries', 'Tropical: mango, pineapple, papaya', 'Citrus: lemons, limes, grapefruit']
              },
              {
                id: 'watermelon',
                title: 'Watermelon',
                content: 'Watermelon is a large, juicy fruit with green rind and red or pink flesh. It is perfect for hot summer days!',
                type: 'interactive',
                interactiveElement: 'fruit-exploration-demo',
                visualAid: '/assets/images/early-childhood/exercises/watermelon.svg',
                examples: ['Watermelon is 92% water', 'Great for staying hydrated', 'Contains vitamins A and C']
              },
              {
                id: 'mango',
                title: 'Mango',
                content: 'Mango is a sweet, tropical fruit with orange flesh. It is often called the "king of fruits."',
                type: 'interactive',
                interactiveElement: 'fruit-exploration-demo',
                visualAid: '/assets/images/early-childhood/exercises/mango.svg',
                examples: ['Native to South Asia', 'Very sweet and juicy', 'Rich in vitamin C']
              },
              {
                id: 'strawberry',
                title: 'Strawberry',
                content: 'Strawberries are red, heart-shaped fruits with tiny seeds on the outside. They are sweet and perfect for snacks!',
                type: 'interactive',
                interactiveElement: 'fruit-exploration-demo',
                visualAid: '/assets/images/early-childhood/exercises/strawberry.svg',
                examples: ['Rich in vitamin C', 'Actually not a berry!', 'Grows on low plants']
              },
              {
                id: 'blueberry',
                title: 'Blueberry',
                content: 'Blueberries are small, round fruits that are blue or purple. They are often called "superfoods" because they are very healthy.',
                type: 'interactive',
                interactiveElement: 'fruit-exploration-demo',
                visualAid: '/assets/images/early-childhood/exercises/blueberry.svg',
                examples: ['High in antioxidants', 'Helps brain function', 'Grows on bushes']
              },
              {
                id: 'peach',
                title: 'Peach',
                content: 'Peaches are fuzzy fruits with sweet, juicy flesh. They have a large pit in the center and are rich in vitamins A and C.',
                type: 'concept',
                examples: ['Fuzzy skin', 'Sweet and juicy', 'Rich in vitamins']
              },
              {
                id: 'cherry',
                title: 'Cherry',
                content: 'Cherries are small, round fruits that grow on trees. They can be sweet or tart and come in red, yellow, or dark colors.',
                type: 'concept',
                examples: ['Small round fruits', 'Grows on trees', 'Sweet or tart']
              },
              {
                id: 'pineapple',
                title: 'Pineapple',
                content: 'Pineapples are tropical fruits with spiky skin and sweet yellow flesh. They are rich in vitamin C and enzymes that help digestion.',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/pineapple.svg',
                examples: ['Tropical fruit', 'Spiky skin', 'Rich in vitamin C']
              },
              {
                id: 'grape',
                title: 'Grape',
                content: 'Grapes grow in clusters on vines. They can be green, red, or purple and are used to make juice, raisins, and wine.',
                type: 'concept',
                examples: ['Grows in clusters', 'Many colors', 'Used to make raisins']
              }
            ]
          },
          exercises: [
            {
              id: 'identify-watermelon',
              question: 'Which fruit is perfect for hot summer days and contains lots of water?',
              options: ['Apple', 'Watermelon', 'Banana', 'Orange'],
              correctAnswer: 'Watermelon',
              feedback: {
                correct: 'Perfect! Watermelon is 92% water and perfect for staying hydrated in summer!',
                incorrect: ['Watermelon is known for its high water content, making it ideal for hot summer days!']
              },
              explanation: 'Watermelon is an excellent summer fruit because it helps keep us hydrated.',
              images: ['/assets/images/early-childhood/exercises/watermelon.svg'],
              imageAlt: 'A large green watermelon with red flesh, perfect for summer'
            },
            {
              id: 'identify-mango',
              question: 'Which tropical fruit is often called the "king of fruits" and has orange flesh?',
              options: ['Apple', 'Banana', 'Mango', 'Grape'],
              correctAnswer: 'Mango',
              feedback: {
                correct: 'Excellent! Mango is known as the "king of fruits" and has delicious orange flesh!',
                incorrect: ['Mango is a tropical fruit often called the "king of fruits" because of its delicious taste!']
              },
              explanation: 'Mango is a tropical fruit native to South Asia, known for its sweet, juicy orange flesh.',
              images: ['/assets/images/early-childhood/exercises/mango.svg'],
              imageAlt: 'A ripe mango with orange flesh, known as the king of fruits'
            },
            {
              id: 'identify-strawberry',
              question: 'Which fruit is red, heart-shaped, and has tiny seeds on the outside?',
              options: ['Apple', 'Strawberry', 'Cherry', 'Grape'],
              correctAnswer: 'Strawberry',
              feedback: {
                correct: 'Great! Strawberries are red, heart-shaped fruits with seeds on the outside!',
                incorrect: ['Strawberries are unique because their seeds are on the outside, not inside!']
              },
              explanation: 'Strawberries are one of the few fruits with seeds on the outside of the skin.',
              images: ['/assets/images/early-childhood/exercises/strawberry.svg'],
              imageAlt: 'Red heart-shaped strawberry with tiny seeds on the outside'
            },
            {
              id: 'identify-blueberry',
              question: 'Which small, round fruit is blue or purple and is called a "superfood"?',
              options: ['Grape', 'Blueberry', 'Cherry', 'Plum'],
              correctAnswer: 'Blueberry',
              feedback: {
                correct: 'Perfect! Blueberries are small, round, blue fruits that are very healthy!',
                incorrect: ['Blueberries are known as "superfoods" because they are packed with healthy antioxidants!']
              },
              explanation: 'Blueberries are rich in antioxidants that help protect our bodies and improve brain function.',
              images: ['/assets/images/early-childhood/exercises/blueberry.svg'],
              imageAlt: 'Small round blue or purple blueberries, known as a superfood'
            },
            {
              id: 'identify-fruits-chart',
              question: 'How many different fruits are shown in the 48 Fruits Names chart?',
              options: ['24', '36', '48', '50'],
              correctAnswer: '48',
              feedback: {
                correct: 'Perfect! The chart shows 48 different fruits with their names!',
                incorrect: ['Count all the fruits in the chart - there are 48 different fruits shown!']
              },
              explanation: 'The 48 Fruits Names chart displays a comprehensive collection of fruits from around the world.',
              images: ['/assets/images/early-childhood/exercises/48 Fruits Names.jpg'],
              imageAlt: 'Educational chart showing 48 different fruits with their names'
            },
            {
              id: 'identify-pineapple',
              question: 'Which tropical fruit has spiky skin and sweet yellow flesh?',
              options: ['Banana', 'Pineapple', 'Mango', 'Coconut'],
              correctAnswer: 'Pineapple',
              feedback: {
                correct: 'Excellent! Pineapples have distinctive spiky skin and sweet tropical flavor!',
                incorrect: ['Pineapples are tropical fruits with rough, spiky outer skin and sweet yellow flesh inside.']
              },
              explanation: 'Pineapples grow on tropical plants and have a unique spiky appearance.',
              images: ['/assets/images/early-childhood/exercises/pineapple.svg'],
              imageAlt: 'A tropical pineapple with spiky green skin and sweet yellow flesh'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'fruits-foundation',
          title: 'Fruits Foundation',
          description: 'Learn about summer fruits.',
          modules: ['summer-fruits-intro'],
          requiredScore: 55
        }
      ],
      finalProject: {
        title: 'Fruit Salad Creation',
        description: 'Design your perfect summer fruit salad.',
        requirements: [
          'Choose 5 different fruits',
          'Describe each fruit',
          'Explain why you chose them'
        ]
      }
    }
  },
  // ============================================
  // SUBJECT: Vehicles & Machines
  // ============================================
  {
    id: 'trucks-vocabulary',
    title: 'Trucks Vocabulary',
    description: 'Learn about different types of trucks and heavy machinery. Discover how each vehicle is used in construction, transportation, and industry.',
    ageGroup: 'early-childhood',
    duration: '35 minutes',
    difficulty: 'beginner',
    requiredScore: 60,
    prerequisites: [],
    skills: [
      {
        id: 'vehicle-recognition',
        name: 'Vehicle Recognition',
        description: 'Identify and name different types of trucks and machinery.',
        level: 1,
        category: 'vocabulary'
      }
    ],
    modules: [
      {
        id: 'trucks-intro',
        title: 'Trucks and Heavy Machinery',
        type: 'interactive',
        content: {
          theory: 'Trucks and heavy machinery are powerful vehicles used for construction, transportation, and many important jobs. Each type of truck has a special purpose and unique features that make it perfect for its job.',
          lesson: {
            title: '12 Types of Trucks',
            description: 'Explore different trucks from dump trucks to forklifts, and learn what each one does!',
            steps: [
              {
                id: 'machines-overview',
                title: 'Different Machines',
                content: 'Look at this chart showing many different types of machines! Machines help us do work more easily. From construction machines to transportation vehicles, this chart shows the amazing variety of machines we use!',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/DIfferent Machine.jpg',
                examples: ['Construction machines: excavators, bulldozers', 'Transportation: trucks, buses', 'Farming machines: tractors, harvesters', 'Industrial machines: cranes, forklifts']
              },
              {
                id: 'cars-overview',
                title: 'Type of Cars',
                content: 'Cars come in many different types! Some are small and efficient, others are large and powerful. This chart shows different car types and their uses.',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Type of Cars.jpg',
                examples: ['Sedans: family cars', 'SUVs: larger vehicles', 'Sports cars: fast and sleek', 'Electric cars: environmentally friendly']
              },
              {
                id: 'dump-truck',
                title: 'Dump Truck',
                content: 'Dump trucks carry loose materials like sand, gravel, or dirt. They have a hinged bed that can tilt to dump the load. Example: "The dump truck carries dirt to the construction site."',
                type: 'interactive',
                interactiveElement: 'truck-exploration-demo',
                visualAid: '/assets/images/early-childhood/exercises/dump-truck.svg',
                examples: ['Carries sand and gravel', 'Has a tilting bed', 'Used at construction sites']
              },
              {
                id: 'excavator',
                title: 'Excavator',
                content: 'Excavators have a long digging arm with a bucket. They dig holes, trenches, and move dirt. Example: "The excavator digs a foundation for the new building."',
                type: 'interactive',
                interactiveElement: 'truck-exploration-demo',
                visualAid: '/assets/images/early-childhood/exercises/excavator.svg',
                examples: ['Digs holes and trenches', 'Has tracks for stability', 'Used for demolition too']
              },
              {
                id: 'fuel-truck',
                title: 'Fuel Truck',
                content: 'Fuel trucks transport gasoline, diesel, or other liquids in large tanker trailers. They deliver fuel to gas stations. Example: "The fuel truck delivers gasoline to the station."',
                type: 'interactive',
                interactiveElement: 'truck-exploration-demo',
                examples: ['Carries fuel safely', 'Has a large cylindrical tank', 'Delivers to gas stations']
              },
              {
                id: 'concrete-mixer',
                title: 'Concrete Mixer',
                content: 'Concrete mixers mix and transport concrete. They have a rotating drum that keeps the concrete from hardening. Example: "The concrete mixer brings fresh concrete to the building site."',
                type: 'concept',
                examples: ['Mixes concrete', 'Rotating drum prevents hardening', 'Essential for construction']
              },
              {
                id: 'bulldozer',
                title: 'Bulldozer',
                content: 'Bulldozers push large amounts of soil, sand, or rubble with a big metal blade at the front. They have tracks instead of wheels. Example: "The bulldozer clears the land for the road."',
                type: 'concept',
                examples: ['Pushes earth and debris', 'Has a large front blade', 'Tracks for rough terrain']
              },
              {
                id: 'road-roller',
                title: 'Road Roller',
                content: 'Road rollers compress soil, gravel, concrete, or asphalt to make smooth roads. They have a heavy roller at the front. Example: "The road roller makes the new road smooth and flat."',
                type: 'concept',
                examples: ['Compresses road materials', 'Creates smooth surfaces', 'Very heavy vehicle']
              },
              {
                id: 'wheel-loader',
                title: 'Wheel Loader',
                content: 'Wheel loaders scoop and move loose materials like dirt or sand with a large front bucket. They have wheels and can move quickly. Example: "The wheel loader scoops up sand and loads it into trucks."',
                type: 'concept',
                examples: ['Scoops materials', 'Has a front bucket', 'Wheeled for speed']
              },
              {
                id: 'crane-truck',
                title: 'Crane Truck',
                content: 'Crane trucks have a long, extendable arm for lifting and moving heavy objects. They are used to place materials high up. Example: "The crane truck lifts the steel beams to the top of the building."',
                type: 'concept',
                examples: ['Lifts heavy objects', 'Extendable arm', 'Essential for tall buildings']
              },
              {
                id: 'boom-lift',
                title: 'Boom Lift',
                content: 'Boom lifts are aerial work platforms with an articulated arm. Workers ride in the platform to reach high places safely. Example: "The boom lift helps workers reach the top of the building to fix windows."',
                type: 'concept',
                examples: ['Raises workers safely', 'Articulated arm can bend', 'Used for maintenance']
              },
              {
                id: 'asphalt-paver',
                title: 'Asphalt Paver',
                content: 'Asphalt pavers lay asphalt on roads, bridges, and parking lots. They spread hot asphalt evenly. Example: "The asphalt paver creates a smooth new road."',
                type: 'concept',
                examples: ['Lays asphalt roads', 'Spreads material evenly', 'Has tracks for stability']
              },
              {
                id: 'backhoe-loader',
                title: 'Backhoe Loader',
                content: 'Backhoe loaders are versatile machines with a loader bucket at the front and a digging arm at the back. They can do many jobs! Example: "The backhoe loader can dig holes and also move dirt."',
                type: 'concept',
                examples: ['Two tools in one', 'Loader at front, digger at back', 'Very versatile']
              },
              {
                id: 'forklift',
                title: 'Forklift',
                content: 'Forklifts lift and move heavy materials in warehouses and factories. They have forks that can be raised and lowered. Example: "The forklift moves boxes from the truck to the warehouse shelf."',
                type: 'concept',
                examples: ['Lifts and moves materials', 'Has forks that raise/lower', 'Used in warehouses']
              }
            ]
          },
          exercises: [
            {
              id: 'identify-dump-truck',
              question: 'Which truck carries loose materials like sand and gravel and can dump its load?',
              options: ['Crane Truck', 'Dump Truck', 'Fuel Truck', 'Forklift'],
              correctAnswer: 'Dump Truck',
              feedback: {
                correct: 'Perfect! Dump trucks are designed to carry and dump loose materials!',
                incorrect: ['Dump trucks have a tilting bed that can dump loads of sand, gravel, or dirt.']
              },
              explanation: 'Dump trucks are specialized for carrying and dumping loose materials.',
              images: ['/assets/images/early-childhood/exercises/dump-truck.svg'],
              imageAlt: 'A dump truck with a tilting bed for carrying and dumping materials'
            },
            {
              id: 'identify-excavator',
              question: 'Which machine has a long digging arm with a bucket for digging holes?',
              options: ['Bulldozer', 'Excavator', 'Road Roller', 'Wheel Loader'],
              correctAnswer: 'Excavator',
              feedback: {
                correct: 'Excellent! Excavators are specifically designed for digging with their long arms!',
                incorrect: ['Excavators have a long, extendable arm with a bucket perfect for digging trenches and holes.']
              },
              explanation: 'Excavators are specialized digging machines with articulated arms.',
              images: ['/assets/images/early-childhood/exercises/excavator.svg'],
              imageAlt: 'An excavator with a long digging arm and bucket for digging holes'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'trucks-foundation',
          title: 'Trucks Foundation',
          description: 'Learn about different trucks and machinery.',
          modules: ['trucks-intro'],
          requiredScore: 60
        }
      ],
      finalProject: {
        title: 'Construction Site Plan',
        description: 'Plan a construction site using different trucks.',
        requirements: [
          'Choose 5 different trucks',
          'Explain what each truck does',
          'Describe how they work together'
        ]
      }
    }
  },
  // Already in Nature & Science
  {
    id: 'wild-animals',
    title: 'Wild Animals Discovery',
    description: 'Explore the amazing world of wild animals! Learn about different mammals, birds, and creatures that live in nature.',
    ageGroup: 'early-childhood',
    duration: '40 minutes',
    difficulty: 'beginner',
    requiredScore: 60,
    prerequisites: [],
    skills: [
      {
        id: 'animal-identification',
        name: 'Animal Identification',
        description: 'Identify and name different wild animals.',
        level: 1,
        category: 'science'
      }
    ],
    modules: [
      {
        id: 'wild-animals-intro',
        title: 'List of Wild Animals',
        type: 'interactive',
        content: {
          theory: 'Wild animals live in nature, not in homes or farms. They can be found in forests, deserts, oceans, and many other places around the world. Each animal has unique features and behaviors that help it survive in its habitat.',
          lesson: {
            title: '30 Wild Animals',
            description: 'Discover amazing wild animals from rabbits and gorillas to parrots and deer!',
            steps: [
              {
                id: 'wild-animals-overview',
                title: 'List of Wild Animals',
                content: 'Look at this comprehensive chart showing many different wild animals! From the powerful lion to the graceful deer, from the clever fox to the majestic eagle. Each animal has its own habitat, diet, and unique characteristics. Can you spot animals you know?',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/List of Wild Animals.jpg',
                examples: ['Big cats: lions, tigers, leopards', 'Birds: eagles, owls, parrots', 'Mammals: bears, wolves, deer', 'Marine: whales, dolphins, sharks']
              },
              {
                id: 'animals-overview',
                title: 'Animals Chart',
                content: 'This chart shows many different types of animals! Animals can be mammals, birds, reptiles, fish, or amphibians. Each group has special characteristics.',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Animals.jpg',
                examples: ['Mammals: have fur and feed milk to babies', 'Birds: have feathers and can fly', 'Reptiles: have scales and are cold-blooded', 'Fish: live in water and have gills']
              },
              {
                id: 'carnivorous-animals',
                title: 'Carnivorous Animals',
                content: 'Carnivorous animals eat meat! They have sharp teeth and claws to hunt and catch their prey. Look at this chart showing different meat-eating animals.',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Carnivorous Animals.jpg',
                examples: ['Lions, tigers, wolves hunt other animals', 'Eagles, hawks catch fish and small animals', 'Sharks, crocodiles are water hunters', 'They have sharp teeth and strong jaws']
              },
              {
                id: 'animals-baby-names-overview',
                title: 'Animals & Their Baby Names',
                content: 'Did you know baby animals have special names? A baby dog is called a puppy, a baby cat is a kitten, and a baby horse is a foal! This chart shows many animals and their baby names.',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Animals & Their Baby  Names.jpg',
                examples: ['Dog → Puppy', 'Cat → Kitten', 'Horse → Foal', 'Cow → Calf', 'Sheep → Lamb']
              },
              {
                id: 'animals-birds-sounds',
                title: 'Animals and Birds Sounds',
                content: 'Animals and birds make different sounds! Dogs bark, cats meow, birds chirp. This chart shows different animals and the sounds they make. Can you make the sounds?',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Animals and Birds Sounds.jpg',
                examples: ['Dog: Woof woof', 'Cat: Meow', 'Bird: Tweet tweet', 'Cow: Moo', 'Lion: Roar']
              },
              {
                id: 'birds-overview',
                title: 'Birds',
                content: 'Birds are amazing animals that can fly! They have feathers, wings, and beaks. This chart shows many different types of birds from around the world.',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Birds.jpg',
                examples: ['Colorful parrots', 'Majestic eagles', 'Tiny hummingbirds', 'Water birds like ducks and swans']
              },
              {
                id: 'birds-advanced',
                title: 'More Birds',
                content: 'There are so many different types of birds! Some birds can fly very high, some swim, and some cannot fly at all. Look at this chart showing even more bird species.',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Birds 2.jpg',
                examples: ['Songbirds that sing beautifully', 'Birds of prey that hunt', 'Water birds that swim', 'Flightless birds like penguins and ostriches']
              },
              {
                id: 'insects-overview',
                title: 'Insects',
                content: 'Insects are small animals with six legs. They include butterflies, bees, ants, and beetles. This chart shows many different insects you can find in nature.',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Insects.jpg',
                examples: ['Butterflies with colorful wings', 'Bees that make honey', 'Ants that work together', 'Beetles with hard shells']
              },
              {
                id: 'insects-crawl',
                title: 'Insects that Crawl',
                content: 'Some insects crawl on the ground! They have many legs and move slowly. Look at this chart showing crawling insects like ants, beetles, and caterpillars.',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Insects that crawl.jpg',
                examples: ['Ants crawl in lines', 'Beetles crawl on the ground', 'Caterpillars crawl on leaves', 'They have many legs']
              },
              {
                id: 'rabbit',
                title: 'Rabbit',
                content: 'Rabbits are small mammals with long ears and strong back legs. They are known for hopping quickly!',
                type: 'interactive',
                interactiveElement: 'animal-habitat-demo',
                examples: ['Lives in burrows', 'Eats grass and vegetables', 'Very fast runner']
              },
              {
                id: 'gorilla',
                title: 'Gorilla',
                content: 'Gorillas are large, powerful apes that live in forests. They are very intelligent and live in family groups.',
                type: 'interactive',
                interactiveElement: 'animal-habitat-demo',
                visualAid: '/assets/images/early-childhood/exercises/gorilla-family.svg',
                examples: ['Lives in family groups', 'Eats plants and fruits', 'Very strong']
              },
              {
                id: 'owl',
                title: 'Owl',
                content: 'Owls are birds that hunt at night. They have excellent hearing and can turn their heads almost all the way around!',
                type: 'interactive',
                interactiveElement: 'animal-habitat-demo',
                visualAid: '/assets/images/early-childhood/exercises/owl-hunt.svg',
                examples: ['Hunts at night', 'Excellent vision', 'Silent flight']
              },
              {
                id: 'black-bear',
                title: 'Black Bear',
                content: 'Black bears are large mammals found in forests. They are good climbers and eat both plants and animals.',
                type: 'interactive',
                interactiveElement: 'animal-habitat-demo',
                examples: ['Excellent climbers', 'Eats berries and fish', 'Hibernates in winter']
              },
              {
                id: 'parrot',
                title: 'Parrot',
                content: 'Parrots are colorful birds known for their ability to mimic sounds. They have curved beaks for cracking nuts.',
                type: 'interactive',
                interactiveElement: 'animal-habitat-demo',
                visualAid: '/assets/images/early-childhood/exercises/parrot-mimic.svg',
                examples: ['Can mimic sounds', 'Very colorful', 'Intelligent birds']
              },
              {
                id: 'deer',
                title: 'Deer',
                content: 'Deer are graceful animals with antlers (on males). They are herbivores that eat grass, leaves, and twigs.',
                type: 'interactive',
                interactiveElement: 'animal-habitat-demo',
                examples: ['Males have antlers', 'Very fast runners', 'Eats plants']
              },
              {
                id: 'koala',
                title: 'Koala',
                content: 'Koalas are marsupials from Australia that live in eucalyptus trees. They eat eucalyptus leaves and sleep up to 20 hours a day!',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/koala-tree.svg',
                examples: ['Lives in trees', 'Eats eucalyptus', 'Sleeps a lot']
              },
              {
                id: 'hippopotamus',
                title: 'Hippopotamus',
                content: 'Hippos are large animals that spend most of their time in water. They have huge mouths and are very strong.',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/hippo-water.svg',
                examples: ['Lives in water', 'Very large', 'Strong swimmers']
              },
              {
                id: 'raccoon',
                title: 'Raccoon',
                content: 'Raccoons are clever animals with black masks around their eyes. They are known for their ability to open containers and find food.',
                type: 'concept',
                examples: ['Black mask', 'Very clever', 'Good climbers']
              },
              {
                id: 'flying-squirrel',
                title: 'Flying Squirrel',
                content: 'Flying squirrels can glide between trees using a flap of skin between their legs. They are mostly active at night.',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/flying-squirrel-glide.svg',
                examples: ['Can glide', 'Nocturnal', 'Lives in trees']
              }
            ]
          },
          exercises: [
            {
              id: 'identify-gorilla',
              question: 'Which large animal lives in family groups in forests and is very intelligent?',
              options: ['Rabbit', 'Gorilla', 'Deer', 'Owl'],
              correctAnswer: 'Gorilla',
              feedback: {
                correct: 'Great! Gorillas are intelligent apes that live in family groups called troops!',
                incorrect: ['Gorillas are large, intelligent apes that live in social groups in African forests.']
              },
              explanation: 'Gorillas are social animals that live in organized family groups.',
              images: ['/assets/images/early-childhood/exercises/gorilla-family.svg'],
              imageAlt: 'A gorilla family group showing social structure'
            },
            {
              id: 'identify-owl',
              question: 'Which bird hunts at night and can turn its head almost all the way around?',
              options: ['Sparrow', 'Owl', 'Parrot', 'Falcon'],
              correctAnswer: 'Owl',
              feedback: {
                correct: 'Perfect! Owls are night hunters with amazing head-turning ability!',
                incorrect: ['Owls are specially adapted for hunting at night with excellent night vision and hearing.']
              },
              explanation: 'Owls are nocturnal birds of prey with excellent night vision and silent flight.',
              images: ['/assets/images/early-childhood/exercises/owl-hunt.svg'],
              imageAlt: 'An owl hunting at night with excellent night vision'
            },
            {
              id: 'identify-koala',
              question: 'Which animal lives in eucalyptus trees in Australia and sleeps up to 20 hours a day?',
              options: ['Koala', 'Monkey', 'Sloth', 'Panda'],
              correctAnswer: 'Koala',
              feedback: {
                correct: 'Excellent! Koalas are Australian marsupials that love eucalyptus trees!',
                incorrect: ['Koalas are unique Australian animals that live almost entirely in eucalyptus trees.']
              },
              explanation: 'Koalas are marsupials native to Australia, perfectly adapted to life in eucalyptus forests.',
              images: ['/assets/images/early-childhood/exercises/koala-tree.svg'],
              imageAlt: 'A koala in a eucalyptus tree, sleeping and eating leaves'
            },
            {
              id: 'identify-hippo',
              question: 'Which large animal spends most of its time in water and has a huge mouth?',
              options: ['Hippopotamus', 'Elephant', 'Bear', 'Crocodile'],
              correctAnswer: 'Hippopotamus',
              feedback: {
                correct: 'Great! Hippos are semi-aquatic animals that love being in water!',
                incorrect: ['Hippopotamuses (hippos) spend most of their time in rivers and lakes to stay cool.']
              },
              explanation: 'Hippos are one of the largest land animals and spend most of their lives in water.',
              images: ['/assets/images/early-childhood/exercises/hippo-water.svg'],
              imageAlt: 'A large hippopotamus in water with its huge mouth open'
            },
            {
              id: 'identify-parrot',
              question: 'Which colorful bird can mimic sounds and has a curved beak for cracking nuts?',
              options: ['Owl', 'Parrot', 'Eagle', 'Penguin'],
              correctAnswer: 'Parrot',
              feedback: {
                correct: 'Perfect! Parrots are famous for their ability to mimic human speech and sounds!',
                incorrect: ['Parrots are known for their intelligence and ability to mimic sounds, including human speech.']
              },
              explanation: 'Parrots are highly intelligent birds that can learn to mimic sounds and words.',
              images: ['/assets/images/early-childhood/exercises/parrot-mimic.svg'],
              imageAlt: 'A colorful parrot with curved beak, able to mimic sounds'
            },
            {
              id: 'identify-flying-squirrel',
              question: 'Which animal can glide between trees using a flap of skin?',
              options: ['Bat', 'Flying Squirrel', 'Bird', 'Monkey'],
              correctAnswer: 'Flying Squirrel',
              feedback: {
                correct: 'Excellent! Flying squirrels can glide up to 150 feet between trees!',
                incorrect: ['Flying squirrels don\'t actually fly - they glide using a special membrane between their legs.']
              },
              explanation: 'Flying squirrels glide from tree to tree using a membrane called a patagium.',
              images: ['/assets/images/early-childhood/exercises/flying-squirrel-glide.svg'],
              imageAlt: 'A flying squirrel gliding between trees using its skin membrane'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'wild-animals-foundation',
          title: 'Wild Animals Foundation',
          description: 'Learn about wild animals.',
          modules: ['wild-animals-intro'],
          requiredScore: 60
        }
      ],
      finalProject: {
        title: 'Wild Animal Habitat',
        description: 'Create a habitat for your favorite wild animal.',
        requirements: [
          'Choose one wild animal',
          'Describe its habitat',
          'Explain how it survives there'
        ]
      }
    }
  },
  {
    id: 'animals-baby-names',
    title: 'Animals and Their Baby Names',
    description: 'Learn the special names for baby animals! Discover what we call young animals like baby foxes, gorillas, and zebras.',
    ageGroup: 'early-childhood',
    duration: '25 minutes',
    difficulty: 'beginner',
    requiredScore: 55,
    prerequisites: [],
    skills: [
      {
        id: 'baby-animal-names',
        name: 'Baby Animal Names',
        description: 'Learn the names for different baby animals.',
        level: 1,
        category: 'vocabulary'
      }
    ],
    modules: [
      {
        id: 'baby-animals-intro',
        title: 'Animals and Their Babies',
        type: 'interactive',
        content: {
          theory: 'Just like human babies have special names, animal babies have special names too! Learning these names helps us describe animals more accurately and understand the animal world better.',
          lesson: {
            title: 'Animal Families',
            description: 'Discover the names for baby animals and their parents!',
            steps: [
              {
                id: 'animals-baby-names-overview',
                title: 'Animals & Their Baby Names',
                content: 'Look at this helpful chart showing animals and their baby names! Did you know a baby dog is called a puppy, a baby cat is a kitten, and a baby horse is a foal? This chart shows many animals and what we call their babies!',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Animals & Their Baby  Names.jpg',
                examples: ['Dog → Puppy', 'Cat → Kitten', 'Horse → Foal', 'Cow → Calf', 'Sheep → Lamb', 'Duck → Duckling']
              },
              {
                id: 'bee-larva',
                title: 'Bee → Larva',
                content: 'A baby bee is called a larva. Larvae grow inside the hive before becoming adult bees.',
                type: 'concept',
                examples: ['Bee is the adult', 'Larva is the baby', 'Grows in a honeycomb cell']
              },
              {
                id: 'dove-squab',
                title: 'Dove → Squab',
                content: 'A baby dove or pigeon is called a squab. Squabs are fed by their parents until they can fly.',
                type: 'concept',
                examples: ['Dove is the adult', 'Squab is the baby', 'Parents feed them special milk']
              },
              {
                id: 'falcon-eyas',
                title: 'Falcon → Eyas',
                content: 'A baby falcon is called an eyas. Young falcons learn to hunt by watching their parents.',
                type: 'concept',
                examples: ['Falcon is the adult', 'Eyas is the baby', 'Learns to hunt']
              },
              {
                id: 'giraffe-calf',
                title: 'Giraffe → Calf',
                content: 'A baby giraffe is called a calf. Giraffe calves can stand and walk within hours of being born!',
                type: 'concept',
                examples: ['Giraffe is the adult', 'Calf is the baby', 'Very tall even as babies']
              },
              {
                id: 'zebra-foal',
                title: 'Zebra → Foal',
                content: 'A baby zebra is called a foal. Foals have stripes just like their parents from birth!',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/zebra-foal.svg',
                examples: ['Zebra is the adult', 'Foal is the baby', 'Born with stripes']
              },
              {
                id: 'fox-kit',
                title: 'Fox → Kit',
                content: 'A baby fox is called a kit. Kits stay with their parents in dens and learn to hunt.',
                type: 'concept',
                examples: ['Fox is the adult', 'Kit is the baby', 'Lives in a den']
              }
            ]
          },
          exercises: [
            {
              id: 'identify-foal',
              question: 'What do we call a baby zebra?',
              options: ['Calf', 'Foal', 'Kit', 'Cub'],
              correctAnswer: 'Foal',
              feedback: {
                correct: 'Perfect! A baby zebra is called a foal!',
                incorrect: ['A baby zebra is called a foal. "Calf" is for cows and giraffes.']
              },
              explanation: 'Different animals have different names for their babies.',
              images: ['/assets/images/early-childhood/exercises/zebra-foal.svg'],
              imageAlt: 'A baby zebra (foal) with its mother, showing their distinctive stripes'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'baby-animals-foundation',
          title: 'Baby Animals Foundation',
          description: 'Learn baby animal names.',
          modules: ['baby-animals-intro'],
          requiredScore: 55
        }
      ],
      finalProject: {
        title: 'Animal Family Book',
        description: 'Create a book showing animals and their babies.',
        requirements: [
          'Choose 5 animal families',
          'Draw or describe each parent and baby',
          'Write the baby names'
        ]
      }
    }
  },
  // ============================================
  // SUBJECT: Math & Logic (Pre-Teen)
  // ============================================
  {
    id: 'triangle-properties',
    title: 'Triangle Properties and Rules',
    description: 'Master triangle properties, formulas, and rules. Learn about angles, sides, areas, and special triangle theorems through interactive examples.',
    ageGroup: 'pre-teen',
    duration: '2 hours',
    difficulty: 'intermediate',
    requiredScore: 70,
    prerequisites: ['Basic geometry knowledge'],
    skills: [
      {
        id: 'triangle-properties',
        name: 'Triangle Properties',
        description: 'Understand triangle properties and formulas.',
        level: 2,
        category: 'mathematics'
      }
    ],
    modules: [
      {
        id: 'triangle-fundamentals',
        title: 'Triangle Rules and Properties',
        type: 'interactive',
        content: {
          theory: 'Triangles are fundamental shapes in geometry with three sides and three angles. Understanding triangle properties helps us solve problems in mathematics, engineering, and everyday life.',
          lesson: {
            title: 'Properties and Rules of Triangles',
            description: 'Explore triangle formulas, theorems, and properties for both plane and spherical triangles.',
            steps: [
              {
                id: 'triangle-properties-overview',
                title: 'Properties & Rules of Triangle',
                content: 'Look at this comprehensive chart showing all the properties and rules of triangles! Learn about angles, sides, formulas, and special triangle theorems. This chart helps you understand everything about triangles!',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Properties & Rules of Triangle.jpg',
                examples: ['Sum of angles equals 180°', 'Pythagorean theorem for right triangles', 'Area formulas for different triangle types', 'Special triangle rules and properties']
              },
              {
                id: 'sum-of-angles',
                title: 'Sum of Interior Angles',
                content: 'The sum of all three interior angles in any triangle always equals 180°. Formula: α + β + θ = 180°',
                type: 'concept',
                visualAid: '/assets/images/pre-teen/exercises/triangle-angles.svg',
                examples: ['Triangle with 60°, 60°, 60° = 180°', 'Triangle with 90°, 45°, 45° = 180°']
              },
              {
                id: 'law-of-sines',
                title: 'Law of Sines',
                content: 'The ratio of each side to the sine of its opposite angle is constant. Formula: a/sin(α) = b/sin(β) = c/sin(γ) = 2R',
                type: 'concept',
                examples: ['Used when you know two angles and one side', 'R is the circumscribed circle radius']
              },
              {
                id: 'law-of-cosines',
                title: 'Law of Cosines',
                content: 'Relates the lengths of sides to the cosine of one angle. Formula: a² = b² + c² - 2bc cos(α)',
                type: 'concept',
                examples: ['Used when you know two sides and included angle', 'Generalized form of Pythagorean theorem']
              },
              {
                id: 'herons-formula',
                title: "Heron's Formula (Area)",
                content: 'Calculate triangle area using side lengths. Formula: Area = √[s(s-a)(s-b)(s-c)] where s = (a+b+c)/2',
                type: 'concept',
                examples: ['s is the semi-perimeter', 'Works for any triangle type']
              },
              {
                id: 'exterior-angle',
                title: 'Exterior Angle Theorem',
                content: 'An exterior angle equals the sum of the two opposite interior angles. Formula: x = α + β',
                type: 'concept',
                examples: ['Exterior angle is outside the triangle', 'Always larger than either interior angle']
              }
            ]
          },
          exercises: [
            {
              id: 'triangle-angle-sum',
              question: 'What is the sum of all interior angles in any triangle?',
              options: ['90°', '180°', '270°', '360°'],
              correctAnswer: '180°',
              feedback: {
                correct: 'Excellent! The sum of interior angles in any triangle is always 180°!',
                incorrect: ['Remember: The sum of all three interior angles in any triangle equals 180°. This is a fundamental property of triangles.']
              },
              explanation: 'This is a fundamental property of triangles that holds true for all triangle types.',
              images: ['/assets/images/pre-teen/exercises/triangle-angles.svg'],
              imageAlt: 'Triangle diagram showing three interior angles that sum to 180 degrees'
            },
            {
              id: 'law-of-cosines-usage',
              question: 'When would you use the Law of Cosines?',
              options: ['When you know two angles and one side', 'When you know two sides and the included angle', 'When you know all three angles', 'When you know the perimeter'],
              correctAnswer: 'When you know two sides and the included angle',
              feedback: {
                correct: 'Perfect! The Law of Cosines is ideal when you know two sides and the angle between them!',
                incorrect: ['The Law of Cosines helps find the third side when you know two sides and the angle between them.']
              },
              explanation: 'Law of Cosines is used for SAS (Side-Angle-Side) triangles.',
              images: ['/assets/images/pre-teen/exercises/law-of-cosines.svg'],
              imageAlt: 'Triangle diagram showing Law of Cosines formula with sides and angles'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'triangle-basics',
          title: 'Triangle Basics',
          description: 'Learn fundamental triangle properties.',
          modules: ['triangle-fundamentals'],
          requiredScore: 70
        }
      ],
      finalProject: {
        title: 'Triangle Problem Solver',
        description: 'Solve real-world problems using triangle properties.',
        requirements: [
          'Solve 5 triangle problems',
          'Use different formulas',
          'Show your work'
        ]
      }
    }
  },
  // ============================================
  // SUBJECT: Science & Biology (Pre-Teen)
  // ============================================
  {
    id: 'biology-chemistry-basics',
    title: 'Biology & Chemistry Basics',
    description: 'Explore fundamental concepts in biology and chemistry through interactive quizzes and engaging examples. Learn about cells, body systems, chemical elements, and reactions.',
    ageGroup: 'pre-teen',
    duration: '1.5 hours',
    difficulty: 'intermediate',
    requiredScore: 70,
    prerequisites: ['Basic science knowledge'],
    skills: [
      {
        id: 'biology-fundamentals',
        name: 'Biology Fundamentals',
        description: 'Understand basic biological concepts and systems.',
        level: 2,
        category: 'science'
      },
      {
        id: 'chemistry-fundamentals',
        name: 'Chemistry Fundamentals',
        description: 'Learn basic chemical concepts and formulas.',
        level: 2,
        category: 'science'
      }
    ],
    modules: [
      {
        id: 'bio-chem-intro',
        title: 'Biology & Chemistry Essentials',
        type: 'interactive',
        content: {
          theory: 'Biology and chemistry help us understand the world around us - from how our bodies work to how matter interacts. These sciences explain everything from why we breathe to why baking soda makes cakes rise!',
          lesson: {
            title: 'Biology & Chemistry Fundamentals',
            description: 'Master essential concepts in biology and chemistry through interactive learning.',
            steps: [
              {
                id: 'biology-chemistry-overview',
                title: 'Simple Learning Biology & Chemistry',
                content: 'Look at this educational chart showing basic concepts in biology and chemistry! Learn about cells, atoms, molecules, and how living things work. This chart helps you understand the building blocks of life and matter!',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Simple Learning Biology & Chemistry.jpg',
                examples: ['Cells are building blocks of life', 'Atoms make up all matter', 'Living things grow and reproduce', 'Chemistry explains how things interact']
              },
              {
                id: 'living-things-overview',
                title: 'Living Things',
                content: 'What makes something alive? Living things grow, reproduce, need energy, and respond to their environment. This chart shows different types of living things and what they have in common!',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Living things.jpg',
                examples: ['Plants, animals, and humans are living', 'They all need food and water', 'They grow and change', 'They reproduce to make more']
              },
              {
                id: 'cell-basics',
                title: 'Biology: Basic Unit of Life',
                content: 'The cell is the basic unit of life. All living things are made of cells. Humans have trillions of cells!',
                type: 'concept',
                examples: ['Plant cells have cell walls', 'Animal cells have membranes', 'Cells divide to grow']
              },
              {
                id: 'kidney-function',
                title: 'Biology: Kidneys Filter Blood',
                content: 'Kidneys are organs that filter waste from blood and produce urine. They help maintain the body\'s water balance.',
                type: 'concept',
                examples: ['Filters toxins from blood', 'Produces urine', 'Maintains water balance']
              },
              {
                id: 'mitochondria',
                title: 'Biology: Mitochondria - Powerhouse',
                content: 'Mitochondria are organelles that produce energy (ATP) for cells. They are called the "powerhouse of the cell."',
                type: 'concept',
                examples: ['Produces cellular energy', 'Has its own DNA', 'Found in most cells']
              },
              {
                id: 'atomic-number',
                title: 'Chemistry: Atomic Number',
                content: 'The atomic number tells us how many protons an atom has. Hydrogen has atomic number 1 (one proton).',
                type: 'concept',
                examples: ['Hydrogen = 1', 'Carbon = 6', 'Oxygen = 8']
              },
              {
                id: 'chemical-formulas',
                title: 'Chemistry: Common Formulas',
                content: 'Chemical formulas show what elements make up a compound. NaCl is table salt (sodium chloride).',
                type: 'concept',
                examples: ['NaCl = Salt', 'H2O = Water', 'CO2 = Carbon dioxide']
              },
              {
                id: 'ph-scale',
                title: 'Chemistry: pH Scale',
                content: 'The pH scale measures acidity. pH 7 is neutral, below 7 is acidic, above 7 is basic. Vinegar is acidic (pH ~3).',
                type: 'concept',
                examples: ['pH 0-6 = Acidic', 'pH 7 = Neutral', 'pH 8-14 = Basic']
              }
            ]
          },
          exercises: [
            {
              id: 'cell-basic-unit',
              question: 'What is the basic unit of life?',
              options: ['Organ', 'Cell', 'Tissue', 'Atom'],
              correctAnswer: 'Cell',
              feedback: {
                correct: 'Perfect! The cell is the basic unit of all living things!',
                incorrect: ['The cell is the smallest unit of life. All living organisms are made of one or more cells.']
              },
              explanation: 'Cells are the building blocks of all living organisms.',
              images: ['/assets/images/pre-teen/exercises/cell-structure.svg'],
              imageAlt: 'Diagram of a cell showing its basic structure and organelles'
            },
            {
              id: 'atomic-number-hydrogen',
              question: 'What is the atomic number of hydrogen?',
              options: ['0', '1', '2', '3'],
              correctAnswer: '1',
              feedback: {
                correct: 'Excellent! Hydrogen has atomic number 1 because it has one proton!',
                incorrect: ['Hydrogen has atomic number 1 because it has only one proton in its nucleus.']
              },
              explanation: 'The atomic number equals the number of protons in an atom.',
              images: ['/assets/images/pre-teen/exercises/hydrogen-atom.svg'],
              imageAlt: 'Diagram of a hydrogen atom showing its atomic structure with one proton'
            },
            {
              id: 'ph-neutral',
              question: 'What is the pH of a neutral solution?',
              options: ['0', '7', '14', '10'],
              correctAnswer: '7',
              feedback: {
                correct: 'Correct! pH 7 is neutral - neither acidic nor basic!',
                incorrect: ['A neutral solution has pH 7. Values below 7 are acidic, above 7 are basic.']
              },
              explanation: 'The pH scale ranges from 0-14, with 7 being perfectly neutral.',
              images: ['/assets/images/pre-teen/exercises/ph-scale.svg'],
              imageAlt: 'pH scale diagram showing acidic (0-6), neutral (7), and basic (8-14) ranges'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'science-foundation',
          title: 'Science Foundation',
          description: 'Learn biology and chemistry basics.',
          modules: ['bio-chem-intro'],
          requiredScore: 70
        }
      ],
      finalProject: {
        title: 'Science Experiment Report',
        description: 'Design and describe a simple science experiment.',
        requirements: [
          'Choose biology or chemistry topic',
          'Describe the experiment',
          'Explain expected results'
        ]
      }
    }
  },
  // ============================================
  // SUBJECT: Music & Arts
  // ============================================
  {
    id: 'musical-instruments-complete',
    title: 'Musical Instruments Explorer',
    description: 'Discover 20 different musical instruments from around the world! Learn about string, wind, percussion, and keyboard instruments.',
    ageGroup: 'early-childhood',
    duration: '45 minutes',
    difficulty: 'beginner',
    requiredScore: 60,
    prerequisites: [],
    skills: [
      {
        id: 'instrument-recognition',
        name: 'Instrument Recognition',
        description: 'Identify and name different musical instruments.',
        level: 1,
        category: 'music'
      }
    ],
    modules: [
      {
        id: 'instruments-intro',
        title: '20 Musical Instruments',
        type: 'interactive',
        content: {
          theory: 'Musical instruments make beautiful sounds! They are organized into families: strings, wind, percussion, and keyboards. Each instrument has a unique sound and way of being played.',
          lesson: {
            title: 'Musical Instruments',
            description: 'Explore guitars, drums, pianos, and many more instruments from around the world!',
            steps: [
              {
                id: 'guitar',
                title: 'Guitar',
                content: 'Guitars are string instruments with 6 strings. They can be acoustic (wooden) or electric. Players strum or pluck the strings.',
                type: 'concept',
                visualAid: '/assets/images/infant-toddler/exercises/guitar.svg',
                examples: ['Has 6 strings', 'Can be acoustic or electric', 'Popular in many music styles']
              },
              {
                id: 'piano',
                title: 'Piano',
                content: 'Pianos are keyboard instruments with black and white keys. Pressing keys makes hammers hit strings inside. Pianos can play many notes at once!',
                type: 'concept',
                examples: ['Has 88 keys', 'Can play melody and harmony', 'Largest string instrument']
              },
              {
                id: 'drums',
                title: 'Drums',
                content: 'Drums are percussion instruments. You hit them with sticks or hands to make rhythm. Drum kits have many drums and cymbals.',
                type: 'concept',
                visualAid: '/assets/images/infant-toddler/exercises/drum-types.svg',
                examples: ['Creates rhythm', 'Played with sticks', 'Many different sizes']
              },
              {
                id: 'violin',
                title: 'Violin',
                content: 'Violins are small string instruments played with a bow. They make high, sweet sounds. The violin is part of the orchestra.',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/violin-bow.svg',
                examples: ['Smallest string instrument', 'Played with a bow', 'Four strings']
              },
              {
                id: 'trumpet',
                title: 'Trumpet',
                content: 'Trumpets are brass wind instruments. You blow into them and press valves to change notes. They make bright, loud sounds.',
                type: 'concept',
                examples: ['Brass instrument', 'Has three valves', 'Used in jazz and marching bands']
              },
              {
                id: 'saxophone',
                title: 'Saxophone',
                content: 'Saxophones are woodwind instruments made of brass. They have keys you press and make smooth, expressive sounds. Great for jazz music!',
                type: 'concept',
                examples: ['Woodwind made of brass', 'Many sizes available', 'Popular in jazz']
              },
              {
                id: 'flute',
                title: 'Flute',
                content: 'Flutes are woodwind instruments. You blow across a hole to make sound and press keys to change notes. Flutes make light, airy sounds.',
                type: 'concept',
                examples: ['Held sideways', 'High-pitched sound', 'No reed needed']
              },
              {
                id: 'maracas',
                title: 'Maracas',
                content: 'Maracas are percussion instruments from Latin America. They are shakers filled with seeds or beans. Shake them to make rhythm!',
                type: 'concept',
                examples: ['Hand-held shakers', 'Come in pairs', 'Used in Latin music']
              }
            ]
          },
          exercises: [
            {
              id: 'identify-string-instrument',
              question: 'Which instrument has strings and is played with a bow?',
              options: ['Trumpet', 'Drums', 'Violin', 'Flute'],
              correctAnswer: 'Violin',
              feedback: {
                correct: 'Perfect! Violins are string instruments played with a bow!',
                incorrect: ['Violins are string instruments. They have four strings and are played with a bow.']
              },
              explanation: 'String instruments make sound by vibrating strings. Violins use a bow.',
              images: ['/assets/images/early-childhood/exercises/violin-bow.svg'],
              imageAlt: 'A violin with a bow showing how string instruments are played'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'instruments-foundation',
          title: 'Instruments Foundation',
          description: 'Learn about musical instruments.',
          modules: ['instruments-intro'],
          requiredScore: 60
        }
      ],
      finalProject: {
        title: 'My Favorite Instrument',
        description: 'Choose and describe your favorite musical instrument.',
        requirements: [
          'Pick one instrument',
          'Describe how it sounds',
          'Explain why you like it'
        ]
      }
    }
  },
  {
    id: 'landscapes-discovery',
    title: 'Landscapes Exploration',
    description: 'Discover 12 different natural landscapes from waterfalls and mountains to deserts and beaches. Learn about the geography and features of each landscape type.',
    ageGroup: 'early-childhood',
    duration: '40 minutes',
    difficulty: 'beginner',
    requiredScore: 60,
    prerequisites: [],
    skills: [
      {
        id: 'geography-recognition',
        name: 'Geography Recognition',
        description: 'Identify and understand different landscape types.',
        level: 1,
        category: 'geography'
      }
    ],
    modules: [
      {
        id: 'landscapes-intro',
        title: '12 Types of Landscapes',
        type: 'interactive',
        content: {
          theory: 'Landscapes are the visible features of land. They include natural features like mountains, rivers, and forests. Each landscape has unique characteristics and supports different plants and animals.',
          lesson: {
            title: 'Landscapes',
            description: 'Explore beautiful landscapes from around the world!',
            steps: [
              {
                id: 'landscapes-overview',
                title: 'Landscapes Chart',
                content: 'Look at this beautiful chart showing different types of landscapes! From mountains and forests to deserts and beaches, each landscape is unique and beautiful. Can you identify the landscapes you see?',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Landscapes.jpg',
                examples: ['Mountains and valleys', 'Forests and woodlands', 'Deserts and beaches', 'Rivers and lakes']
              },
              {
                id: 'trees-overview',
                title: 'Trees',
                content: 'Trees are amazing plants that grow tall and provide homes for many animals. Different types of trees grow in different places. This chart shows many different kinds of trees from around the world!',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Trees.jpg',
                examples: ['Oak, pine, maple trees', 'Palm trees in warm places', 'Fruit trees like apple and orange', 'Evergreen trees stay green all year']
              },
              {
                id: 'waterfall',
                title: 'Waterfall',
                content: 'Waterfalls form when rivers flow over steep cliffs or rocks. The water cascades down creating beautiful, powerful displays. Famous waterfalls include Niagara Falls.',
                type: 'concept',
                examples: ['Formed by erosion', 'Powerful water flow', 'Creates mist and spray']
              },
              {
                id: 'mountain',
                title: 'Mountain',
                content: 'Mountains are tall landforms that rise high above surrounding areas. They are formed by tectonic forces or volcanic activity. Mountains have peaks and valleys.',
                type: 'concept',
                examples: ['Tall landforms', 'Formed by tectonic forces', 'Have peaks and valleys']
              },
              {
                id: 'desert',
                title: 'Desert',
                content: 'Deserts are dry landscapes with very little rain. They can be hot (like Sahara) or cold (like Antarctica). Deserts have unique plants and animals adapted to dry conditions.',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/desert-landscape.svg',
                examples: ['Very little rainfall', 'Extreme temperatures', 'Specialized plant life']
              },
              {
                id: 'forest',
                title: 'Forest',
                content: 'Forests are large areas covered with trees. They provide homes for many animals and help clean the air. Forests can be tropical, temperate, or coniferous.',
                type: 'concept',
                examples: ['Dense tree coverage', 'Home to many animals', 'Produces oxygen']
              },
              {
                id: 'lake',
                title: 'Lake',
                content: 'Lakes are large bodies of water surrounded by land. They are formed by glaciers, rivers, or volcanic activity. Lakes provide fresh water for plants, animals, and people.',
                type: 'concept',
                examples: ['Fresh water bodies', 'Formed by glaciers or rivers', 'Home to fish and wildlife']
              },
              {
                id: 'river',
                title: 'River',
                content: 'Rivers are flowing bodies of water that move from high areas (source) to low areas (mouth). Rivers shape landscapes, provide water, and support life. Famous rivers include the Amazon and Nile.',
                type: 'concept',
                examples: ['Flowing water', 'Shapes the land', 'Provides transportation routes']
              },
              {
                id: 'beach',
                title: 'Beach',
                content: 'Beaches are sandy or rocky shores along oceans, lakes, or rivers. They are formed by waves and currents. Beaches are popular for recreation and home to many creatures.',
                type: 'concept',
                examples: ['Sandy or rocky shores', 'Formed by waves', 'Tide pools with sea life']
              },
              {
                id: 'island',
                title: 'Island',
                content: 'Islands are landforms completely surrounded by water. They can be formed by volcanoes, coral, or erosion. Islands can be small (islets) or very large (like Australia).',
                type: 'concept',
                examples: ['Surrounded by water', 'Formed by volcanoes or coral', 'Unique ecosystems']
              }
            ]
          },
          exercises: [
            {
              id: 'identify-desert',
              question: 'Which landscape has very little rainfall and extreme temperatures?',
              options: ['Forest', 'Desert', 'Lake', 'River'],
              correctAnswer: 'Desert',
              feedback: {
                correct: 'Excellent! Deserts are characterized by very little rainfall!',
                incorrect: ['Deserts are dry landscapes with minimal rainfall and extreme temperatures.']
              },
              explanation: 'Deserts receive less than 10 inches of rain per year.',
              images: ['/assets/images/early-childhood/exercises/desert-landscape.svg'],
              imageAlt: 'A desert landscape showing dry terrain with cacti and sand'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'landscapes-foundation',
          title: 'Landscapes Foundation',
          description: 'Learn about different landscapes.',
          modules: ['landscapes-intro'],
          requiredScore: 60
        }
      ],
      finalProject: {
        title: 'Landscape Postcard',
        description: 'Create a postcard showing your favorite landscape.',
        requirements: [
          'Choose one landscape',
          'Draw or describe it',
          'Explain what makes it special'
        ]
      }
    }
  },
  {
    id: 'shellfish-discovery',
    title: 'Shellfish Types',
    description: 'Explore 16 different types of shellfish and marine creatures! Learn about clams, crabs, lobsters, and other fascinating ocean animals.',
    ageGroup: 'early-childhood',
    duration: '35 minutes',
    difficulty: 'beginner',
    requiredScore: 60,
    prerequisites: [],
    skills: [
      {
        id: 'marine-life-recognition',
        name: 'Marine Life Recognition',
        description: 'Identify different types of shellfish and marine creatures.',
        level: 1,
        category: 'science'
      }
    ],
    modules: [
      {
        id: 'shellfish-intro',
        title: 'Type of Shellfish',
        type: 'interactive',
        content: {
          theory: 'Shellfish are animals that live in water and have shells or hard outer coverings. They include clams, crabs, lobsters, and many others. Shellfish are important parts of ocean ecosystems and provide food for humans and other animals.',
          lesson: {
            title: '16 Types of Shellfish',
            description: 'Discover amazing shellfish from abalone to blue crabs!',
            steps: [
              {
                id: 'shellfish-overview',
                title: 'Type of Shellfish',
                content: 'Look at this amazing chart showing different types of shellfish! Shellfish are animals that live in water and have hard shells. This chart shows clams, crabs, lobsters, and many more fascinating sea creatures!',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Type of Shellfish.jpg',
                examples: ['Crabs, lobsters, and shrimp', 'Clams, oysters, and mussels', 'They have hard shells', 'Live in oceans and rivers']
              },
              {
                id: 'lobster',
                title: 'Lobster',
                content: 'Lobsters are large crustaceans with hard shells and large claws. They live on the ocean floor and can live for many years. Lobsters are popular seafood.',
                type: 'concept',
                examples: ['Large claws', 'Hard shell', 'Lives on ocean floor']
              },
              {
                id: 'crab',
                title: 'Crab',
                content: 'Crabs are crustaceans with hard shells and 10 legs (including claws). They walk sideways and live in oceans, rivers, and on beaches. The blue crab is common in many areas.',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/crab-sideways.svg',
                examples: ['10 legs with claws', 'Hard shell', 'Walks sideways']
              },
              {
                id: 'clam',
                title: 'Clam',
                content: 'Clams are bivalve mollusks with two-part shells. They burrow in sand or mud. Clams filter water to eat tiny plants and animals.',
                type: 'concept',
                examples: ['Two-part shell', 'Lives in sand or mud', 'Filters water for food']
              },
              {
                id: 'oyster',
                title: 'Oyster',
                content: 'Oysters are bivalve mollusks that live in saltwater. They can make pearls! Oysters filter large amounts of water and are important for clean oceans.',
                type: 'concept',
                examples: ['Can make pearls', 'Filters water', 'Two-part shell']
              },
              {
                id: 'scallop',
                title: 'Scallop',
                content: 'Scallops are bivalves with fan-shaped, ribbed shells. They can swim by clapping their shells together! Scallops have many small eyes around their shell edge.',
                type: 'concept',
                examples: ['Fan-shaped shell', 'Can swim', 'Many eyes']
              },
              {
                id: 'shrimp',
                title: 'Prawn/Shrimp',
                content: 'Shrimp and prawns are small crustaceans with long bodies and many legs. They are popular seafood and come in many sizes.',
                type: 'concept',
                examples: ['Long, curved body', 'Many legs', 'Popular seafood']
              }
            ]
          },
          exercises: [
            {
              id: 'identify-crab',
              question: 'Which shellfish has 10 legs, walks sideways, and has claws?',
              options: ['Clam', 'Crab', 'Oyster', 'Scallop'],
              correctAnswer: 'Crab',
              feedback: {
                correct: 'Perfect! Crabs have 10 legs, walk sideways, and have strong claws!',
                incorrect: ['Crabs are crustaceans with 10 legs (including claws) and are known for walking sideways.']
              },
              explanation: 'Crabs are distinctive for their sideways walking and powerful claws.',
              images: ['/assets/images/early-childhood/exercises/crab-sideways.svg'],
              imageAlt: 'A crab with 10 legs, walking sideways with visible claws'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'shellfish-foundation',
          title: 'Shellfish Foundation',
          description: 'Learn about shellfish.',
          modules: ['shellfish-intro'],
          requiredScore: 60
        }
      ],
      finalProject: {
        title: 'Ocean Food Chain',
        description: 'Show how shellfish fit into ocean ecosystems.',
        requirements: [
          'Choose 3 shellfish',
          'Describe where they live',
          'Explain what they eat'
        ]
      }
    }
  },
  // ============================================
  // SUBJECT: Practical Skills
  // ============================================
  {
    id: 'hardware-tools',
    title: 'Hardware Tools Basics',
    description: 'Learn about essential hardware tools: screws, nuts, bolts, nails, and washers. Discover how each tool is used in building and repairs.',
    ageGroup: 'early-childhood',
    duration: '30 minutes',
    difficulty: 'beginner',
    requiredScore: 55,
    prerequisites: [],
    skills: [
      {
        id: 'tool-recognition',
        name: 'Tool Recognition',
        description: 'Identify and understand different hardware tools.',
        level: 1,
        category: 'practical-skills'
      }
    ],
    modules: [
      {
        id: 'hardware-intro',
        title: 'Hardware Tools',
        type: 'interactive',
        content: {
          theory: 'Hardware tools are small metal pieces used to join, fasten, or secure materials together. They are essential for building, repairing, and making things. Each tool has a specific purpose.',
          lesson: {
            title: '5 Essential Hardware Tools',
            description: 'Learn about screws, nuts, bolts, nails, and washers!',
            steps: [
              {
                id: 'tools-equipment-overview',
                title: 'Tools & Equipment',
                content: 'Look at this comprehensive chart showing different tools and equipment! Tools help us build, repair, and create things. This chart shows many types of tools used in construction, workshops, and everyday repairs!',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Tools & Equipment.jpg',
                examples: ['Hand tools: hammers, screwdrivers', 'Power tools: drills, saws', 'Measuring tools: rulers, tape measures', 'Safety equipment: gloves, goggles']
              },
              {
                id: 'screws-bolts-overview',
                title: 'Screws and Bolts',
                content: 'Screws and bolts are essential fasteners! They hold things together securely. This chart shows different types of screws and bolts and how they are used.',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Screws and Bolts.jpg',
                examples: ['Different head types: flat, Phillips, hex', 'Various sizes and lengths', 'Used in wood, metal, and plastic', 'Essential for building']
              },
              {
                id: 'screw',
                title: 'Screw',
                content: 'Screws have spiral threads that twist into materials. They hold things together tightly. Screws have different heads: flat, Phillips, or hex.',
                type: 'concept',
                examples: ['Has spiral threads', 'Twists into materials', 'Different head types']
              },
              {
                id: 'nut',
                title: 'Nut',
                content: 'Nuts are small pieces with threaded holes. They screw onto bolts to hold things together. Nuts and bolts work as a team!',
                type: 'concept',
                examples: ['Has threaded hole', 'Screws onto bolts', 'Works with bolts']
              },
              {
                id: 'bolt',
                title: 'Bolt',
                content: 'Bolts are long metal rods with threads. They go through holes and a nut screws on the end. Bolts are strong fasteners!',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/bolt-nut.svg',
                examples: ['Long metal rod', 'Has threads', 'Used with nuts']
              },
              {
                id: 'nail',
                title: 'Nail',
                content: 'Nails are sharp pieces of metal with flat heads. You hammer them into wood. Nails hold wood together quickly.',
                type: 'concept',
                examples: ['Sharp point', 'Hammered into wood', 'Flat head']
              },
              {
                id: 'washer',
                title: 'Washer',
                content: 'Washers are flat circular pieces with holes. They go under bolts or screws to spread pressure and protect surfaces.',
                type: 'concept',
                examples: ['Flat circular piece', 'Has center hole', 'Protects surfaces']
              }
            ]
          },
          exercises: [
            {
              id: 'identify-bolt-nut',
              question: 'Which two hardware pieces work together to hold things securely?',
              options: ['Screw and Nail', 'Bolt and Nut', 'Washer and Screw', 'Nail and Washer'],
              correctAnswer: 'Bolt and Nut',
              feedback: {
                correct: 'Excellent! Bolts and nuts work together as a team to fasten materials!',
                incorrect: ['Bolts and nuts are designed to work together - the bolt goes through materials and the nut screws onto the end.']
              },
              explanation: 'Bolts and nuts create a strong, removable fastening system.',
              images: ['/assets/images/early-childhood/exercises/bolt-nut.svg'],
              imageAlt: 'A bolt and nut shown together, demonstrating how they work as a team to fasten materials'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'hardware-foundation',
          title: 'Hardware Foundation',
          description: 'Learn about hardware tools.',
          modules: ['hardware-intro'],
          requiredScore: 55
        }
      ],
      finalProject: {
        title: 'Tool Collection',
        description: 'Create a display showing different hardware tools.',
        requirements: [
          'Identify 5 hardware tools',
          'Explain what each one does',
          'Show how they work together'
        ]
      }
    }
  },
  // Already in Food & Cooking
  {
    id: 'spices-discovery',
    title: 'Spices Names in English',
    description: 'Explore 24 different spices from around the world! Learn about turmeric, cinnamon, garlic, ginger, and many more flavorful spices.',
    ageGroup: 'early-childhood',
    duration: '35 minutes',
    difficulty: 'beginner',
    requiredScore: 55,
    prerequisites: [],
    skills: [
      {
        id: 'spice-recognition',
        name: 'Spice Recognition',
        description: 'Identify and name different spices.',
        level: 1,
        category: 'cooking'
      }
    ],
    modules: [
      {
        id: 'spices-intro',
        title: '24 Spices',
        type: 'interactive',
        content: {
          theory: 'Spices are dried parts of plants used to add flavor, color, and aroma to food. They come from seeds, bark, roots, and fruits. Spices make food taste amazing!',
          lesson: {
            title: 'Spices Names in English',
            description: 'Discover turmeric, saffron, garlic, cinnamon, and many more spices!',
            steps: [
              {
                id: 'spices-overview',
                title: 'Spices Chart',
                content: 'Look at this comprehensive chart showing many different spices from around the world! Each spice has unique flavors, colors, and uses. Can you identify the spices you know?',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/Spices.jpg',
                examples: ['Spices add flavor to food', 'They come from plants', 'Each spice is unique', 'Used in cooking worldwide']
              },
              {
                id: 'turmeric',
                title: 'Turmeric',
                content: 'Turmeric is a bright yellow-orange root spice. It gives curry its yellow color and has a warm, slightly bitter taste. Turmeric is also used for health benefits.',
                type: 'concept',
                visualAid: '/assets/images/early-childhood/exercises/turmeric-curry.svg',
                examples: ['Bright yellow color', 'Used in curry', 'Has health benefits']
              },
              {
                id: 'cinnamon',
                title: 'Cinnamon',
                content: 'Cinnamon comes from tree bark. It has a sweet, warm flavor. Cinnamon is great in desserts, oatmeal, and hot drinks.',
                type: 'concept',
                examples: ['Comes from tree bark', 'Sweet, warm flavor', 'Used in desserts']
              },
              {
                id: 'garlic',
                title: 'Garlic',
                content: 'Garlic is a bulb with strong, pungent flavor. It has many small cloves inside. Garlic adds wonderful flavor to savory dishes.',
                type: 'concept',
                examples: ['Strong flavor', 'Many cloves in one bulb', 'Essential in cooking']
              },
              {
                id: 'ginger',
                title: 'Ginger',
                content: 'Ginger is a root spice with spicy, warm flavor. It can be fresh, dried, or powdered. Ginger is used in sweet and savory dishes.',
                type: 'concept',
                examples: ['Spicy, warm flavor', 'Can be fresh or dried', 'Used in many dishes']
              },
              {
                id: 'pepper',
                title: 'Black Pepper',
                content: 'Black pepper is the most common spice. It comes from dried peppercorns and adds heat and flavor to almost any dish.',
                type: 'concept',
                examples: ['Most common spice', 'Adds heat and flavor', 'Comes from peppercorns']
              },
              {
                id: 'cumin',
                title: 'Cumin',
                content: 'Cumin is a seed spice with earthy, nutty flavor. It\'s essential in many cuisines, especially Indian and Mexican food.',
                type: 'concept',
                examples: ['Earthy flavor', 'Essential in Indian food', 'Tiny seeds']
              },
              {
                id: 'paprika',
                title: 'Paprika',
                content: 'Paprika is made from ground red peppers. It adds a sweet, mild flavor and beautiful red color to dishes.',
                type: 'concept',
                examples: ['Bright red color', 'Sweet, mild flavor', 'Made from peppers']
              },
              {
                id: 'cardamom',
                title: 'Cardamom',
                content: 'Cardamom has a sweet, floral flavor. It\'s used in both sweet and savory dishes, especially in Indian and Middle Eastern cooking.',
                type: 'concept',
                examples: ['Sweet, floral flavor', 'Used in desserts and curries', 'Green pods']
              },
              {
                id: 'cloves',
                title: 'Cloves',
                content: 'Cloves are dried flower buds with a strong, sweet, and spicy flavor. They\'re used in baking and savory dishes.',
                type: 'concept',
                examples: ['Strong, sweet flavor', 'Used in baking', 'Dried flower buds']
              },
              {
                id: 'nutmeg',
                title: 'Nutmeg',
                content: 'Nutmeg has a warm, sweet, and nutty flavor. It\'s often used in desserts, especially in pies and custards.',
                type: 'concept',
                examples: ['Warm, sweet flavor', 'Used in desserts', 'Ground from seeds']
              },
              {
                id: 'coriander',
                title: 'Coriander',
                content: 'Coriander seeds have a citrusy, slightly sweet flavor. They\'re essential in many spice blends and curries.',
                type: 'concept',
                examples: ['Citrusy flavor', 'Essential in spice blends', 'Round seeds']
              },
              {
                id: 'fennel',
                title: 'Fennel',
                content: 'Fennel seeds have a sweet, licorice-like flavor. They\'re used in Italian, Indian, and Middle Eastern cooking.',
                type: 'concept',
                examples: ['Licorice-like flavor', 'Used in Italian food', 'Sweet taste']
              },
              {
                id: 'mustard',
                title: 'Mustard Seeds',
                content: 'Mustard seeds are small and can be yellow, brown, or black. They have a sharp, pungent flavor when heated.',
                type: 'concept',
                examples: ['Sharp, pungent flavor', 'Yellow, brown, or black', 'Small seeds']
              },
              {
                id: 'star-anise',
                title: 'Star Anise',
                content: 'Star anise looks like a star and has a strong licorice flavor. It\'s used in Chinese and Vietnamese cooking.',
                type: 'concept',
                examples: ['Star-shaped', 'Licorice flavor', 'Used in Asian cooking']
              },
              {
                id: 'saffron',
                title: 'Saffron',
                content: 'Saffron is the most expensive spice. It comes from flower stigmas and has a unique, floral flavor and golden color.',
                type: 'concept',
                examples: ['Most expensive spice', 'Golden color', 'Floral flavor']
              },
              {
                id: 'allspice',
                title: 'Allspice',
                content: 'Allspice tastes like a combination of cinnamon, nutmeg, and cloves. It\'s used in Caribbean and Middle Eastern dishes.',
                type: 'concept',
                examples: ['Combines multiple flavors', 'Used in Caribbean food', 'Warm, sweet taste']
              },
              {
                id: 'bay-leaves',
                title: 'Bay Leaves',
                content: 'Bay leaves are aromatic leaves used to flavor soups, stews, and sauces. They\'re usually removed before eating.',
                type: 'concept',
                examples: ['Aromatic leaves', 'Used in soups and stews', 'Removed before eating']
              },
              {
                id: 'oregano',
                title: 'Oregano',
                content: 'Oregano has a strong, earthy flavor. It\'s essential in Italian and Mediterranean cooking, especially on pizza.',
                type: 'concept',
                examples: ['Strong, earthy flavor', 'Essential for pizza', 'Mediterranean herb']
              },
              {
                id: 'thyme',
                title: 'Thyme',
                content: 'Thyme has a subtle, earthy flavor. It\'s used in French and Mediterranean cooking, especially with roasted meats.',
                type: 'concept',
                examples: ['Subtle, earthy flavor', 'Used with roasted meats', 'Tiny leaves']
              },
              {
                id: 'rosemary',
                title: 'Rosemary',
                content: 'Rosemary has a strong, pine-like aroma. It\'s perfect for roasted meats, potatoes, and bread.',
                type: 'concept',
                examples: ['Pine-like aroma', 'Used with roasted meats', 'Needle-like leaves']
              },
              {
                id: 'sage',
                title: 'Sage',
                content: 'Sage has a slightly bitter, earthy flavor. It\'s often used in stuffing, sausages, and with butter and pasta.',
                type: 'concept',
                examples: ['Earthy, slightly bitter', 'Used in stuffing', 'Soft, velvety leaves']
              },
              {
                id: 'basil',
                title: 'Basil',
                content: 'Basil has a sweet, peppery flavor. It\'s essential in Italian cooking, especially in pesto and tomato dishes.',
                type: 'concept',
                examples: ['Sweet, peppery flavor', 'Essential for pesto', 'Fresh, green leaves']
              },
              {
                id: 'parsley',
                title: 'Parsley',
                content: 'Parsley has a fresh, mild flavor. It\'s used as a garnish and in many dishes for a fresh, green taste.',
                type: 'concept',
                examples: ['Fresh, mild flavor', 'Used as garnish', 'Bright green color']
              },
              {
                id: 'dill',
                title: 'Dill',
                content: 'Dill has a fresh, grassy flavor with hints of anise. It\'s perfect with fish, pickles, and in salads.',
                type: 'concept',
                examples: ['Fresh, grassy flavor', 'Perfect with fish', 'Feathery leaves']
              },
              {
                id: 'mint',
                title: 'Mint',
                content: 'Mint has a cool, refreshing flavor. It\'s used in drinks, desserts, and savory dishes, especially in Middle Eastern cooking.',
                type: 'concept',
                examples: ['Cool, refreshing', 'Used in drinks and desserts', 'Bright flavor']
              },
              {
                id: 'chili',
                title: 'Chili Powder',
                content: 'Chili powder adds heat and flavor to dishes. It\'s a blend of ground chilies and other spices.',
                type: 'concept',
                examples: ['Adds heat', 'Blend of spices', 'Red color']
              },
              {
                id: 'cayenne',
                title: 'Cayenne Pepper',
                content: 'Cayenne pepper is very spicy. It\'s made from ground red chili peppers and adds heat to dishes.',
                type: 'concept',
                examples: ['Very spicy', 'Made from red peppers', 'Adds heat']
              },
              {
                id: 'turmeric-summary',
                title: 'Review: Spices',
                content: 'You\'ve learned about 24 amazing spices! Each one adds unique flavors, colors, and aromas to food. Spices make cooking exciting and delicious!',
                type: 'concept',
                examples: ['24 different spices', 'Unique flavors', 'Make food delicious']
              }
            ]
          },
          exercises: [
            {
              id: 'identify-turmeric',
              question: 'Which spice is bright yellow-orange and gives curry its color?',
              options: ['Cinnamon', 'Turmeric', 'Ginger', 'Garlic'],
              correctAnswer: 'Turmeric',
              feedback: {
                correct: 'Perfect! Turmeric is the bright yellow-orange spice that colors curry!',
                incorrect: ['Turmeric is a yellow-orange root spice that gives curry its distinctive color.']
              },
              explanation: 'Turmeric is known for its vibrant yellow color and warm flavor.',
              images: ['/assets/images/early-childhood/exercises/turmeric-curry.svg'],
              imageAlt: 'Bright yellow-orange turmeric spice used in curry dishes'
            },
            {
              id: 'identify-cinnamon',
              question: 'Which spice comes from tree bark and is great in desserts?',
              options: ['Turmeric', 'Cinnamon', 'Ginger', 'Garlic'],
              correctAnswer: 'Cinnamon',
              feedback: {
                correct: 'Excellent! Cinnamon comes from tree bark and adds sweetness to desserts!',
                incorrect: ['Cinnamon comes from the bark of cinnamon trees and has a sweet, warm flavor perfect for desserts.']
              },
              explanation: 'Cinnamon is often used in baked goods, oatmeal, and hot drinks.',
              imageAlt: 'Cinnamon sticks and ground cinnamon'
            },
            {
              id: 'identify-garlic',
              question: 'Which spice is a bulb with many small cloves inside?',
              options: ['Ginger', 'Garlic', 'Onion', 'Turmeric'],
              correctAnswer: 'Garlic',
              feedback: {
                correct: 'Great! Garlic is a bulb with many cloves that adds wonderful flavor!',
                incorrect: ['Garlic is a bulb spice made of many small sections called cloves, known for its strong, pungent flavor.']
              },
              explanation: 'Garlic is essential in savory dishes and adds depth of flavor.',
              imageAlt: 'A garlic bulb with multiple cloves'
            },
            {
              id: 'identify-ginger',
              question: 'Which root spice has a spicy, warm flavor and can be fresh or dried?',
              options: ['Turmeric', 'Ginger', 'Garlic', 'Cinnamon'],
              correctAnswer: 'Ginger',
              feedback: {
                correct: 'Perfect! Ginger is a root spice with a warm, spicy flavor!',
                incorrect: ['Ginger is a root spice that can be used fresh, dried, or powdered, and has a distinctive spicy, warm flavor.']
              },
              explanation: 'Ginger is used in both sweet and savory dishes around the world.',
              imageAlt: 'Fresh and dried ginger root'
            },
            {
              id: 'identify-pepper',
              question: 'Which is the most common spice that adds heat and flavor?',
              options: ['Cumin', 'Black Pepper', 'Paprika', 'Cinnamon'],
              correctAnswer: 'Black Pepper',
              feedback: {
                correct: 'Correct! Black pepper is the most common spice used worldwide!',
                incorrect: ['Black pepper comes from dried peppercorns and is the most widely used spice, adding heat and flavor to dishes.']
              },
              explanation: 'Black pepper is found on almost every table and in almost every kitchen.',
              imageAlt: 'Black peppercorns and ground pepper'
            },
            {
              id: 'identify-cumin',
              question: 'Which seed spice has an earthy, nutty flavor and is essential in Indian food?',
              options: ['Coriander', 'Cumin', 'Fennel', 'Mustard'],
              correctAnswer: 'Cumin',
              feedback: {
                correct: 'Excellent! Cumin has an earthy flavor and is essential in Indian cuisine!',
                incorrect: ['Cumin is a seed spice with an earthy, nutty flavor that\'s essential in Indian and Mexican cooking.']
              },
              explanation: 'Cumin is a key ingredient in curry powders and spice blends.',
              imageAlt: 'Cumin seeds'
            },
            {
              id: 'identify-paprika',
              question: 'Which spice is made from ground red peppers and adds a sweet, mild flavor?',
              options: ['Cayenne', 'Paprika', 'Chili Powder', 'Turmeric'],
              correctAnswer: 'Paprika',
              feedback: {
                correct: 'Great! Paprika is made from red peppers and adds beautiful color and flavor!',
                incorrect: ['Paprika is made from ground red peppers and adds a sweet, mild flavor and vibrant red color to dishes.']
              },
              explanation: 'Paprika is commonly used in Hungarian, Spanish, and Middle Eastern cooking.',
              imageAlt: 'Ground paprika spice'
            },
            {
              id: 'identify-saffron',
              question: 'Which spice is the most expensive and comes from flower stigmas?',
              options: ['Saffron', 'Vanilla', 'Cardamom', 'Nutmeg'],
              correctAnswer: 'Saffron',
              feedback: {
                correct: 'Perfect! Saffron is the most expensive spice, made from flower stigmas!',
                incorrect: ['Saffron is the world\'s most expensive spice, made from the stigmas of crocus flowers, and adds a golden color and unique flavor.']
              },
              explanation: 'Saffron has a unique floral flavor and gives dishes a beautiful golden color.',
              imageAlt: 'Saffron threads'
            }
          ]
        }
      }
    ],
    learningPath: {
      stages: [
        {
          id: 'spices-foundation',
          title: 'Spices Foundation',
          description: 'Learn about spices.',
          modules: ['spices-intro'],
          requiredScore: 55
        }
      ],
      finalProject: {
        title: 'Spice Collection',
        description: 'Create your own spice collection with descriptions.',
        requirements: [
          'Choose 5 spices',
          'Describe their colors and smells',
          'Tell which foods use them'
        ]
      }
    }
  }
];
