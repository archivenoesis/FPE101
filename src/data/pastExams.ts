import { ModuleId } from '../types/study';

export interface PastExamEnumerationSlotGroup {
  id: string;
  itemNumber: string;
  title: string;
  requiredCount: number;
  moduleId: ModuleId;
  lessonId: string;
  prompt: string;
  buckets: {
    id: string;
    canonical: string;
    aliases: string[];
  }[];
  explanation: string;
}

export interface PastExamIdentificationItem {
  number: number;
  questionId: string;
  moduleId: ModuleId;
  lessonId: string;
  prompt: string;
  acceptedAnswers: string[];
  canonicalAnswer: string;
  explanation: string;
}

export interface MatchingTermOption {
  letter: string;
  term: string;
}

export interface PastExamMatchingItem {
  number: number;
  description: string;
  correctLetter: string;
  moduleId: ModuleId;
  lessonId: string;
  explanation: string;
}

export interface CrosswordClue {
  id: string;
  number: number;
  direction: 'across' | 'down';
  row: number;
  col: number;
  answer: string;
  clue: string;
  moduleId: ModuleId;
  lessonId: string;
  explanation: string;
}

export const MIDTERM_MCQ_IDS: string[] = Array.from(
  { length: 20 },
  (_, idx) => `q-past-mid-${idx + 1}`
);

export const MIDTERM_ENUMERATIONS: PastExamEnumerationSlotGroup[] = [
  {
    id: 'past-enum-21',
    itemNumber: '21',
    title: 'Components of Peace (4)',
    requiredCount: 4,
    moduleId: 1,
    lessonId: 'm1-l3',
    prompt: 'Enumerate the four interrelated Components of Peace (Module 1 Lesson 3).',
    buckets: [
      {
        id: 'god',
        canonical: 'Harmony with God (Sacred Source)',
        aliases: [
          'harmony with god',
          'harmony with the sacred source',
          'sacred source',
          'god',
          'harmony with creator',
          'harmony with allah',
          'divine',
        ],
      },
      {
        id: 'self',
        canonical: 'Harmony with the Self',
        aliases: ['harmony with self', 'harmony with the self', 'self', 'inner peace', 'personal peace'],
      },
      {
        id: 'others',
        canonical: 'Harmony with Others (Kapwa)',
        aliases: [
          'harmony with others',
          'others',
          'kapwa',
          'harmony with other people',
          'social peace',
          'fellow human beings',
        ],
      },
      {
        id: 'nature',
        canonical: 'Harmony with Nature',
        aliases: [
          'harmony with nature',
          'harmony with the earth',
          'harmony with environment',
          'nature',
          'earth',
          'environment',
        ],
      },
    ],
    explanation:
      'Verified key: Module 1 Lesson 3 identifies the four Components of Peace as Harmony with God (Sacred Source), Harmony with the Self, Harmony with Others (Kapwa), and Harmony with Nature (not "Faith, Love, Justice, Humility").',
  },
  {
    id: 'past-enum-22',
    itemNumber: '22',
    title: 'Articles of Faith / Iman (6)',
    requiredCount: 6,
    moduleId: 2,
    lessonId: 'm2-l1',
    prompt: 'Enumerate the six Articles of Faith (Arkan al-Iman) in Islam (Module 2 Lesson 1).',
    buckets: [
      {
        id: 'allah',
        canonical: 'Belief in Allah',
        aliases: ['belief in allah', 'allah', 'god', 'one god', 'tawhid', 'oneness of allah', 'al imanu billah'],
      },
      {
        id: 'angels',
        canonical: 'Belief in His Angels (Malaa-ikah)',
        aliases: ['belief in angels', 'belief in his angels', 'angels', 'malaikah', 'malaaikah', 'malaa ikah'],
      },
      {
        id: 'books',
        canonical: 'Belief in His Revealed Books (Kutub)',
        aliases: [
          'belief in books',
          'belief in revealed books',
          'belief in his books',
          'belief in his revealed books',
          'revealed books',
          'holy books',
          'books',
          'kutub',
          'scriptures',
        ],
      },
      {
        id: 'prophets',
        canonical: 'Belief in His Messengers / Prophets (Rusul)',
        aliases: [
          'belief in messengers',
          'belief in prophets',
          'belief in his messengers',
          'belief in his prophets',
          'messengers',
          'prophets',
          'rusul',
          'anbiya',
        ],
      },
      {
        id: 'last-day',
        canonical: 'Belief in the Last Day / Hereafter (Yawmul Akhir)',
        aliases: [
          'belief in the last day',
          'belief in last day',
          'belief in day of judgment',
          'belief in hereafter',
          'last day',
          'day of judgment',
          'day of judgement',
          'hereafter',
          'afterlife',
          'qiyamah',
          'yawmul akhir',
        ],
      },
      {
        id: 'qadar',
        canonical: 'Belief in Divine Decree (Qadar)',
        aliases: [
          'belief in qadar',
          'belief in divine decree',
          'belief in predestination',
          'qadar',
          'divine decree',
          'predestination',
          'destiny',
          'fate',
        ],
      },
    ],
    explanation:
      'Verified key: The Six Articles of Faith (Iman) are Belief in Allah, His Angels, His Revealed Books, His Messengers/Prophets, the Last Day (Hereafter), and Divine Decree (Qadar).',
  },
  {
    id: 'past-enum-23',
    itemNumber: '23',
    title: 'Faces of Oppression (4)',
    requiredCount: 4,
    moduleId: 3,
    lessonId: 'm3-l4',
    prompt: 'Enumerate any four of Iris Marion Young’s Faces of Oppression (Module 3 Lesson 4).',
    buckets: [
      {
        id: 'exploitation',
        canonical: 'Exploitation',
        aliases: ['exploitation'],
      },
      {
        id: 'marginalization',
        canonical: 'Marginalization',
        aliases: ['marginalization', 'marginalisation'],
      },
      {
        id: 'powerlessness',
        canonical: 'Powerlessness',
        aliases: ['powerlessness'],
      },
      {
        id: 'cultural-imperialism',
        canonical: 'Cultural Imperialism',
        aliases: ['cultural imperialism'],
      },
      {
        id: 'violence',
        canonical: 'Violence',
        aliases: ['violence', 'systemic violence'],
      },
    ],
    explanation:
      'Iris Marion Young identifies Five Faces of Oppression: Exploitation, Marginalization, Powerlessness, Cultural Imperialism, and Violence (any four fulfill this 4-point item).',
  },
  {
    id: 'past-enum-49',
    itemNumber: '49–50',
    title: 'Two Benefits of Conflict (2)',
    requiredCount: 2,
    moduleId: 3,
    lessonId: 'm3-l2',
    prompt: 'Give two constructive benefits of conflict (Sherrie Campbell, Module 3 Lesson 2).',
    buckets: [
      {
        id: 'new-ideas',
        canonical: 'Opens our eyes to new ideas',
        aliases: ['opens our eyes to new ideas', 'new ideas', 'opens eyes'],
      },
      {
        id: 'verbalize-needs',
        canonical: 'Opportunity to verbalize our needs',
        aliases: ['verbalize needs', 'verbalize our needs', 'opportunity to verbalize', 'express needs'],
      },
      {
        id: 'flexibility',
        canonical: 'Teaches us flexibility',
        aliases: ['teaches flexibility', 'flexibility', 'teaches us flexibility'],
      },
      {
        id: 'listen',
        canonical: 'Teaches us to listen',
        aliases: ['teaches us to listen', 'listen', 'listening', 'active listening'],
      },
      {
        id: 'patterns',
        canonical: 'Teaches us patterns of behavior',
        aliases: ['patterns of behavior', 'teaches patterns'],
      },
      {
        id: 'solutions',
        canonical: 'Leads to solutions / compromise & peace',
        aliases: [
          'leads to solutions',
          'solutions',
          'compromise',
          'recognition for a compromise',
          'recognition for compromise',
          'peace',
        ],
      },
      {
        id: 'communication',
        canonical: 'Allows us to practice communication skills',
        aliases: ['communication skills', 'practice communication'],
      },
      {
        id: 'limits',
        canonical: 'Helps us set limits / boundaries',
        aliases: ['set limits', 'helps us set limits', 'boundaries'],
      },
      {
        id: 'emotional-control',
        canonical: 'Allows us to practice emotional control',
        aliases: ['emotional control', 'practice emotional control'],
      },
      {
        id: 'differentiate',
        canonical: 'Helps us differentiate ourselves & recognize values',
        aliases: [
          'differentiate ourselves',
          'differentiation',
          'helps us differentiate',
          'recognition of moral values',
          'moral values',
        ],
      },
    ],
    explanation:
      'Sherrie Campbell lists 10 constructive benefits of conflict: opening eyes to new ideas, verbalizing needs, flexibility, learning to listen, noticing patterns, finding solutions, communication skills, setting limits, emotional control, and differentiation.',
  },
];

export const MIDTERM_IDENTIFICATIONS: PastExamIdentificationItem[] = [
  {
    number: 1,
    questionId: 'q-da-1',
    moduleId: 3,
    lessonId: 'm3-l1',
    prompt: 'The Latin root word of "conflict," which literally translates to "collision" or "clash."',
    acceptedAnswers: ['conflictus'],
    canonicalAnswer: 'Conflictus',
    explanation: 'Marsh et al. (2015) trace "conflict" to the Latin word conflictus ("collision or clash").',
  },
  {
    number: 2,
    questionId: 'q-past-mid-id-2',
    moduleId: 1,
    lessonId: 'm1-l2',
    prompt: 'The state of peace defined strictly as the absence of direct, physical violence or war.',
    acceptedAnswers: ['negative peace'],
    canonicalAnswer: 'Negative Peace',
    explanation:
      'Verified key: Absence of direct physical violence or war is Negative Peace (Positive Peace additionally eliminates structural and cultural injustice).',
  },
  {
    number: 3,
    questionId: 'q-past-mid-id-3',
    moduleId: 3,
    lessonId: 'm3-l8',
    prompt: 'Harm built directly into social systems, laws, or institutions resulting in poverty, exclusion, and inequality.',
    acceptedAnswers: ['structural violence', 'indirect violence', 'indirect/structural violence'],
    canonicalAnswer: 'Structural violence',
    explanation:
      'Verified key: Systemic institutional harm restricting basic human needs is Structural (Indirect) Violence.',
  },
  {
    number: 4,
    questionId: 'q-past-mid-id-4',
    moduleId: 1,
    lessonId: 'm1-l1',
    prompt: 'The historical era in peace education (post-1989) that emphasizes children’s rights to peace, protection, dignity, and nonviolence.',
    acceptedAnswers: [
      'un crc',
      'crc',
      '1989 un crc',
      'convention on the rights of the child',
      'un convention on the rights of the child',
      'childrens rights era',
      'children rights era',
      'era of childrens rights',
    ],
    canonicalAnswer: '1989 UN CRC (Children’s Rights Era)',
    explanation:
      'Ian Harris (2008) marks the post-1989 adoption of the UN Convention on the Rights of the Child (CRC) as establishing children’s rights to peace and nonviolence.',
  },
  {
    number: 5,
    questionId: 'q-past-mid-id-5',
    moduleId: 1,
    lessonId: 'm1-l1',
    prompt: 'The pioneering Italian physician and educator who developed child-centered learning environments conducive to peace.',
    acceptedAnswers: ['maria montessori', 'montessori'],
    canonicalAnswer: 'Maria Montessori',
    explanation:
      'Italian physician and educator Maria Montessori created child-centered classrooms rooted in respect and peace.',
  },
  {
    number: 6,
    questionId: 'q-past-mid-id-6',
    moduleId: 3,
    lessonId: 'm3-l3',
    prompt: 'The specific level of conflict occurring within a single individual.',
    acceptedAnswers: ['intrapersonal conflict', 'intrapersonal'],
    canonicalAnswer: 'Intrapersonal conflict',
    explanation:
      'Intrapersonal conflict takes place internally within one individual (Approach–Approach, Avoidance–Avoidance, Approach–Avoidance).',
  },
  {
    number: 7,
    questionId: 'q-past-mid-id-7',
    moduleId: 3,
    lessonId: 'm3-l3',
    prompt: 'The type of power that relies on an individual’s official role, title, or formal authority.',
    acceptedAnswers: ['legitimate power', 'legitimate'],
    canonicalAnswer: 'Legitimate power',
    explanation:
      'Legitimate power derives from a person’s formal organizational office, title, or official authority.',
  },
  {
    number: 8,
    questionId: 'q-past-mid-id-8',
    moduleId: 2,
    lessonId: 'm2-l1',
    prompt: 'The overarching Islamic term for "a complete way of life," guiding belief, conduct, and daily actions.',
    acceptedAnswers: ['deen', 'din'],
    canonicalAnswer: 'Deen',
    explanation:
      'Qur’an 3:19 describes Islam as a complete Deen encompassing belief, obedience, accountability, and daily conduct.',
  },
  {
    number: 9,
    questionId: 'q-past-mid-id-9',
    moduleId: 2,
    lessonId: 'm2-l6',
    prompt: 'The Hebrew term for peace denoting completeness, wholeness, health, justice, and right relationship.',
    acceptedAnswers: ['shalom'],
    canonicalAnswer: 'Shalom',
    explanation:
      'Hebrew Shalom expresses holistic wholeness, justice, health, and right relationships.',
  },
  {
    number: 10,
    questionId: 'q-da-m2-12',
    moduleId: 2,
    lessonId: 'm2-l7',
    prompt: 'The Confucian virtue representing humanity, benevolence, and active love for others.',
    acceptedAnswers: ['jen', 'ren'],
    canonicalAnswer: 'Jen',
    explanation:
      'Confucius grounded his social ethics in jen—active humaneness and benevolence toward others.',
  },
  {
    number: 11,
    questionId: 'q-past-mid-id-11',
    moduleId: 2,
    lessonId: 'm2-l7',
    prompt: 'The Buddhist framework consisting of eight ethical and mental practices designed to eliminate craving and end suffering.',
    acceptedAnswers: [
      'the eightfold path',
      'eightfold path',
      'noble eightfold path',
      'ashtangika marga',
    ],
    canonicalAnswer: 'The Eightfold Path',
    explanation:
      'The Fourth Noble Truth prescribes the Noble Eightfold Path to eliminate selfish craving (trishna) and end suffering.',
  },
  {
    number: 12,
    questionId: 'q-past-mid-id-12',
    moduleId: 2,
    lessonId: 'm2-l7',
    prompt: 'The Hindu concept meaning moral duty, righteousness, and living in alignment with the cosmic order.',
    acceptedAnswers: ['dharma'],
    canonicalAnswer: 'Dharma',
    explanation:
      'Verified key: Hindu moral duty and alignment with cosmic order is Dharma (not Ahimsa).',
  },
  {
    number: 13,
    questionId: 'q-da-4',
    moduleId: 3,
    lessonId: 'm3-l4',
    prompt: 'The face of oppression characterized by pushing specific social groups out of economic and social participation, leaving them useful to society only as onlookers.',
    acceptedAnswers: ['marginalization', 'marginalisation'],
    canonicalAnswer: 'Marginalization',
    explanation:
      'Iris Marion Young defines Marginalization as excluding groups from useful participation in social and economic life.',
  },
  {
    number: 14,
    questionId: 'q-past-mid-id-14',
    moduleId: 1,
    lessonId: 'm1-l4',
    prompt: 'The peace education model shaped like a plant, whose branches include "Living in Harmony with the Earth" and "Cultivating Inner Peace."',
    acceptedAnswers: [
      'the flower model of peace education',
      'flower model of peace education',
      'flower-petal model',
      'flower petal model',
      'flower model',
    ],
    canonicalAnswer: 'The Flower Model of Peace Education (Cawagas & Toh)',
    explanation:
      'Cawagas & Toh (2002) designed the six-petal Flower Model uniting inner peace, Earth harmony, justice, solidarity, human rights, and disarmament.',
  },
  {
    number: 15,
    questionId: 'q-past-mid-id-15',
    moduleId: 3,
    lessonId: 'm3-l4',
    prompt: 'The nonviolent strategy mechanism where an opposing party completely changes its heart and mind, coming to agree with the activist’s moral viewpoint.',
    acceptedAnswers: ['conversion'],
    canonicalAnswer: 'Conversion',
    explanation:
      'Verified key: Sincere moral transformation by the opposing side is Conversion (unlike Coercion, where they yield against their will).',
  },
];

export const MIDTERM_MATCHING_TERMS: MatchingTermOption[] = [
  { letter: 'A', term: 'Satya' },
  { letter: 'B', term: 'Shalom' },
  { letter: 'C', term: 'Karma' },
  { letter: 'D', term: 'Iman' },
  { letter: 'E', term: 'Wu-wei' },
  { letter: 'F', term: 'Asteya' },
  { letter: 'G', term: 'Jen' },
  { letter: 'H', term: 'Dharma' },
  { letter: 'I', term: 'Aparigraha' },
  { letter: 'J', term: 'Qadar' },
  { letter: 'K', term: 'Deen' },
  { letter: 'L', term: 'The Mean' },
  { letter: 'M', term: 'Ahimsa' },
];

export const MIDTERM_MATCHING_ITEMS: PastExamMatchingItem[] = [
  {
    number: 1,
    description: 'Religion as a whole way of life',
    correctLetter: 'K',
    moduleId: 2,
    lessonId: 'm2-l1',
    explanation: 'K. Deen denotes Islam as an all-encompassing way of life and moral conduct (Qur’an 3:19).',
  },
  {
    number: 2,
    description: 'Firm faith as the root of practice',
    correctLetter: 'D',
    moduleId: 2,
    lessonId: 'm2-l1',
    explanation: 'D. Iman is inward conviction in the Six Articles of Faith—the root nourishing outward worship.',
  },
  {
    number: 3,
    description: 'Peace as wholeness and well-being',
    correctLetter: 'B',
    moduleId: 2,
    lessonId: 'm2-l6',
    explanation: 'B. Shalom conveys completeness, health, justice, and restored relationships.',
  },
  {
    number: 4,
    description: 'Confucian kindness toward others',
    correctLetter: 'G',
    moduleId: 2,
    lessonId: 'm2-l7',
    explanation: 'G. Jen signifies Confucius’ supreme virtue of benevolence and humanity.',
  },
  {
    number: 5,
    description: 'Confucian balance away from extremes',
    correctLetter: 'L',
    moduleId: 2,
    lessonId: 'm2-l7',
    explanation: 'Verified key: L. The Mean (Chung-yung) is Confucian equilibrium away from extremes (not C. Karma).',
  },
  {
    number: 6,
    description: 'Action without forcing the natural flow',
    correctLetter: 'E',
    moduleId: 2,
    lessonId: 'm2-l7',
    explanation: 'E. Wu-wei is Taoist effortless, non-coercive action aligned with the Tao.',
  },
  {
    number: 7,
    description: 'Moral duty and right living',
    correctLetter: 'H',
    moduleId: 2,
    lessonId: 'm2-l7',
    explanation: 'H. Dharma means moral duty, righteousness, and cosmic order in Hindu teaching.',
  },
  {
    number: 8,
    description: 'Results of one’s actions',
    correctLetter: 'C',
    moduleId: 2,
    lessonId: 'm2-l7',
    explanation: 'Verified key: C. Karma governs the inevitable moral consequences of every action.',
  },
  {
    number: 9,
    description: 'Jain non-harm in thought, words, and acts',
    correctLetter: 'M',
    moduleId: 2,
    lessonId: 'm2-l7',
    explanation: 'Verified key: M. Ahimsa is Jainism’s foundational vow of absolute non-harming (A. Satya means truthfulness).',
  },
  {
    number: 10,
    description: 'Simple living without clinging to things',
    correctLetter: 'I',
    moduleId: 2,
    lessonId: 'm2-l7',
    explanation: 'Verified key: I. Aparigraha means non-grasping / simplicity (F. Asteya means non-stealing).',
  },
];

// FPE Module 2 Quiz Crossword (13 rows x 13 cols)
export const MOD2_CROSSWORD_ROWS = 13;
export const MOD2_CROSSWORD_COLS = 13;

export const MOD2_CROSSWORD_CLUES: CrosswordClue[] = [
  // ACROSS
  {
    id: 'cw-3a',
    number: 3,
    direction: 'across',
    row: 2,
    col: 2,
    answer: 'YANG',
    clue: 'The positive cosmic force',
    moduleId: 2,
    lessonId: 'm2-l7',
    explanation: 'In Taoism and the Book of Changes, Yang is the active, bright, firm positive cosmic force balancing Yin.',
  },
  {
    id: 'cw-5a',
    number: 5,
    direction: 'across',
    row: 4,
    col: 5,
    answer: 'TAWRAH',
    clue: 'One of the revealed books revealed to Musa Alayhi al-Salaam (Moses)',
    moduleId: 2,
    lessonId: 'm2-l1',
    explanation: 'Tawrah (Torah) is the revealed Book given to Prophet Musa (Moses) under Islamic Articles of Faith.',
  },
  {
    id: 'cw-8a',
    number: 8,
    direction: 'across',
    row: 6,
    col: 0,
    answer: 'TE',
    clue: 'In the teachings of Lao Tzu, it means virtue',
    moduleId: 2,
    lessonId: 'm2-l7',
    explanation: 'In Lao Tzu’s Taoism, Te signifies quiet moral virtue expressed through humility and water-like gentleness.',
  },
  {
    id: 'cw-10a',
    number: 10,
    direction: 'across',
    row: 7,
    col: 1,
    answer: 'DHARMA',
    clue: 'It refers to the individual’s social and religious duties and obligations as well as the proper manner in which society and the universe at large should function',
    moduleId: 2,
    lessonId: 'm2-l7',
    explanation: 'Dharma unites personal social/religious duties with cosmic order and righteousness.',
  },
  {
    id: 'cw-13a',
    number: 13,
    direction: 'across',
    row: 9,
    col: 3,
    answer: 'RAMAYANA',
    clue: 'The most famous epic in India',
    moduleId: 2,
    lessonId: 'm2-l7',
    explanation: 'The Ramayana recounts Rama overcoming adharma to restore righteous social harmony (Rama-rajya).',
  },
  {
    id: 'cw-14a',
    number: 14,
    direction: 'across',
    row: 11,
    col: 6,
    answer: 'TAO',
    clue: 'In the teachings of Lao Tzu, it means the way or path',
    moduleId: 2,
    lessonId: 'm2-l7',
    explanation: 'Tao literally means "the Way or Path"—the natural cosmic order taught by Lao Tzu.',
  },

  // DOWN
  {
    id: 'cw-1d',
    number: 1,
    direction: 'down',
    row: 0,
    col: 4,
    answer: 'JEN',
    clue: 'The central philosophy in the teachings of Confucius',
    moduleId: 2,
    lessonId: 'm2-l7',
    explanation: 'Jen (humaneness, kindness, active benevolence) stands at the heart of Confucian ethics.',
  },
  {
    id: 'cw-2d',
    number: 2,
    direction: 'down',
    row: 1,
    col: 9,
    answer: 'QURAN',
    clue: 'One of the revealed books revealed to Prophet Muhammad Sallallahu Alaihi Wasallam',
    moduleId: 2,
    lessonId: 'm2-l1',
    explanation: 'The Qur’an is the final, preserved Kutub revealed to Prophet Muhammad over 23 years.',
  },
  {
    id: 'cw-3d',
    number: 3,
    direction: 'down',
    row: 2,
    col: 2,
    answer: 'YIN',
    clue: 'The negative cosmic force',
    moduleId: 2,
    lessonId: 'm2-l7',
    explanation: 'Yin is the calm, receptive, yielding negative cosmic force working harmoniously alongside Yang.',
  },
  {
    id: 'cw-4d',
    number: 4,
    direction: 'down',
    row: 3,
    col: 6,
    answer: 'SAMSARA',
    clue: 'The endless cycle of life and suffering',
    moduleId: 2,
    lessonId: 'm2-l7',
    explanation: 'Samsara refers to the repeating cycle of birth, death, and suffering from which Buddhism seeks Nirvana.',
  },
  {
    id: 'cw-6d',
    number: 6,
    direction: 'down',
    row: 5,
    col: 1,
    answer: 'VEDA',
    clue: 'The earliest religious literature in India',
    moduleId: 2,
    lessonId: 'm2-l7',
    explanation: 'The Veda (four Vedas: Rig, Sama, Yajur, Atharva) forms India’s earliest sacred scripture.',
  },
  {
    id: 'cw-7d',
    number: 7,
    direction: 'down',
    row: 5,
    col: 4,
    answer: 'KARMA',
    clue: 'It is the belief that all actions have inevitable and inescapable consequences',
    moduleId: 2,
    lessonId: 'm2-l7',
    explanation: 'Karma teaches moral causality—every deed bears inescapable consequences.',
  },
  {
    id: 'cw-9d',
    number: 9,
    direction: 'down',
    row: 6,
    col: 12,
    answer: 'INJIL',
    clue: 'One of the revealed books revealed to ‘Isa Alayhi al-Salaam (Jesus)',
    moduleId: 2,
    lessonId: 'm2-l1',
    explanation: 'Injil (Gospel) is the third major revealed scripture recognized in Islam, given to Prophet ‘Isa.',
  },
  {
    id: 'cw-11d',
    number: 11,
    direction: 'down',
    row: 7,
    col: 8,
    answer: 'SHALOM',
    clue: 'The Hebrew word in the Bible that means peace',
    moduleId: 2,
    lessonId: 'm2-l6',
    explanation: 'Shalom is the Hebrew biblical word for peace—meaning completeness, health, and right relationships.',
  },
  {
    id: 'cw-12d',
    number: 12,
    direction: 'down',
    row: 8,
    col: 10,
    answer: 'ZABUR',
    clue: 'One of the revealed books revealed to Dawud Alayhi al-Salaam (David)',
    moduleId: 2,
    lessonId: 'm2-l1',
    explanation:
      'Verified key: ZABUR is the 5-letter Arabic name for the book revealed to Dawud (Psalms), intersecting RAMAYANA cleanly at "A".',
  },
];

export const MOD2_QUIZ_ESSAY_IDS: string[] = [
  'essay-m2-past-1',
  'essay-m2-past-2',
  'essay-m2-past-3',
  'essay-m2-past-4',
];

export const MOD2_QUIZ_BONUS_ID = 'q-past-m2q-bonus';
