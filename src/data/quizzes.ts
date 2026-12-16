import { QuizQuestion } from '../types/study';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // =========================================================================
  // MODULE 1: UNDERSTANDING PEACE CONCEPTS (MCQs + Identification)
  // =========================================================================
  {
    id: 'q-m1-1',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'mcq',
    topic: 'History & Meaning of Peace Education',
    prompt:
      'In the Preface to UNESCO’s 2005 peace education volume, what phrase did Marmar Mukhopadhyay (NIEPA) use to describe peace education?',
    options: [
      '"The conscience of diplomacy"',
      '"The backbone of citizenship"',
      '"The soul of education"',
      '"The shield of democracy"',
    ],
    correctIndex: 2,
    explanation:
      'Marmar Mukhopadhyay (2005) called peace education "the soul of education," reinforcing UNESCO’s mission to construct defenses of peace in human minds.',
  },
  {
    id: 'q-m1-2',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'mcq',
    topic: 'Scholars of Peace Education',
    prompt:
      'Which pair of scholars matches Betty Reardon (1988) and Paulo Freire (2006) in Module 1 Lesson 1?',
    options: [
      'Reardon: Planetary consciousness · Freire: Conscientisation',
      'Reardon: Deterrence doctrine · Freire: Structural peace',
      'Reardon: Integral mandala · Freire: Cultural solidarity',
      'Reardon: Nonviolent coercion · Freire: Positive harmony',
    ],
    correctIndex: 0,
    explanation:
      'Betty Reardon (1988) emphasized developing "planetary consciousness," whereas Paulo Freire (2006) framed peace learning around "conscientisation" (critical consciousness).',
  },
  {
    id: 'q-m1-3',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'mcq',
    topic: 'Branches of Peace Education',
    prompt:
      'Which of the ten branches of peace education traces modern interreligious dialogue to the 1893 World’s Parliament of Religions in Chicago and renewed post-9/11 dialogue (Puett, 2005)?',
    options: [
      'Development Education',
      'Multicultural Education',
      'Human Rights Education',
      'Interfaith Education',
    ],
    correctIndex: 3,
    explanation:
      'Interfaith Education (Puett, 2005) traces modern interreligious cooperation back to the 1893 World’s Parliament of Religions in Chicago.',
  },
  {
    id: 'q-m1-4',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'mcq',
    topic: 'Significance of Peace Education',
    prompt:
      'At Miriam College’s Center for Peace Education, Castro & Galace (2010) highlight what twin rationales for teaching peace education?',
    options: [
      'A Practical Alternative and an Ethical Imperative',
      'A Legal Mandate and an Institutional Strategy',
      'A Cultural Standard and a Diplomatic Protocol',
      'A Civic Requirement and a Structural Mandate',
    ],
    correctIndex: 0,
    explanation:
      'Miriam College frames peace education as both a Practical Alternative (working better than violence) and an Ethical Imperative (a moral duty to dignity and the Earth).',
  },
  {
    id: 'q-m1-5',
    moduleId: 1,
    lessonId: 'm1-l2',
    type: 'mcq',
    topic: 'Negative vs. Positive Peace',
    prompt:
      'In the Defining Peace diagram on page 48 of Module 1, which three forms of violence are addressed under POSITIVE PEACE?',
    options: [
      'Direct Assault, Civil War, and Armed Rebellion',
      'Interpersonal Harm, Intragroup Feuds, and State Force',
      'Structural, Socio-Cultural, and Ecological Violence',
      'Arms Proliferation, Border Clashes, and Martial Rule',
    ],
    correctIndex: 2,
    explanation:
      'Textbook p. 48 links Negative Peace to ending Direct Violence, while Positive Peace removes Structural Violence, Socio-Cultural Violence, and Ecological Violence.',
  },
  {
    id: 'q-m1-6',
    moduleId: 1,
    lessonId: 'm1-l2',
    type: 'mcq',
    topic: 'Evolution of Peace Concepts',
    prompt:
      'Which 1625 legal scholar originally defined peace mainly as the absence of war and organized violence before late-1960s researchers expanded the definition (Hicks, 1987)?',
    options: [
      'Johan Galtung',
      'Hugo Grotius',
      'Marmar Mukhopadhyay',
      'Virginia Cawagas',
    ],
    correctIndex: 1,
    explanation:
      'Hugo Grotius (1625) framed peace narrowly as the absence of war, a view challenged in the late 1960s (Hicks, 1987) once structural violence gained recognition.',
  },
  {
    id: 'q-m1-7',
    moduleId: 1,
    lessonId: 'm1-l3',
    type: 'mcq',
    topic: 'Components & Levels of Peace',
    prompt:
      'In the textbook p. 51 Concentric Levels of Peace diagram, which two concentric spheres fall together under "Harmony with Others" (kapwa)?',
    options: [
      'Personal Peace and Global Peace',
      'Interpersonal and Intergroup Peace',
      'Ecological Peace and Sacred Peace',
      'Personal Peace and Ecological Peace',
    ],
    correctIndex: 1,
    explanation:
      'Both Interpersonal Peace and Intergroup/Social Peace represent Harmony with Others (anchored in Filipino kapwa—"there is no Other").',
  },
  {
    id: 'q-m1-8',
    moduleId: 1,
    lessonId: 'm1-l4',
    type: 'mcq',
    topic: 'Culture of Peace Models',
    prompt:
      'Where was the term "Culture of Peace" formally coined in 1989, and what major gap did critics spot in UNESCO’s 1999 Action Areas model?',
    options: [
      'Geneva, Switzerland · It omitted economic fairness',
      'Hiroshima, Japan · It ignored arms disarmament',
      'Manila, Philippines · It excluded gender justice',
      'Yamoussoukro, Côte d’Ivoire · It lacked inner peace',
    ],
    correctIndex: 3,
    explanation:
      'The term originated at the 1989 Yamoussoukro Congress in Côte d’Ivoire; scholars later noted that UNESCO’s 1999 eight Action Areas overlooked personal/inner peace—addressed in Cawagas & Toh’s (2002) Flower-Petal Model.',
  },
  {
    id: 'q-da-m1-1',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'direct',
    topic: 'Peace Education Scholars',
    prompt:
      'What two-word concept did Betty Reardon (1988) say peace education develops so learners act responsibly as global citizens?',
    acceptedAnswers: ['planetary consciousness'],
    canonicalAnswer: 'Planetary consciousness',
    explanation:
      'Betty Reardon (1988) defined peace education as nurturing planetary consciousness to transform social structures and thought.',
  },
  {
    id: 'q-da-m1-2',
    moduleId: 1,
    lessonId: 'm1-l2',
    type: 'direct',
    topic: 'Classical Etymology of Peace',
    prompt:
      'From what single Latin word meaning peace or treaty-based calm does the English word "peace" derive?',
    acceptedAnswers: ['pax'],
    canonicalAnswer: 'Pax',
    explanation:
      'Peace derives from the Latin pax, historically linked to treaties ending organized war.',
  },
  {
    id: 'q-da-m1-3',
    moduleId: 1,
    lessonId: 'm1-l3',
    type: 'direct',
    topic: 'Filipino Peace Value',
    prompt:
      'In Module 1 Lesson 3, what Filipino relational value means shared humanity ("there is no Other") and anchors Harmony with Others?',
    acceptedAnswers: ['kapwa'],
    canonicalAnswer: 'Kapwa',
    explanation:
      'Kapwa affirms shared identity and empathy across family, workplace, and Christian–Muslim–Lumad solidarity in Mindanao.',
  },
  {
    id: 'q-da-m1-4',
    moduleId: 1,
    lessonId: 'm1-l4',
    type: 'direct',
    topic: 'Culture of Peace Visual Model',
    prompt:
      'In Cawagas & Toh’s (2002) six-petal Flower-Petal Model (Figure 2, p. 55), what five-word phrase sits at the very CENTER surrounded by the six petals?',
    acceptedAnswers: ['educating for a culture of peace'],
    canonicalAnswer: 'Educating for a culture of peace',
    explanation:
      '"Educating for a culture of peace" forms the center of Cawagas & Toh’s (2002) six-petal flower diagram.',
  },

  // =========================================================================
  // MODULE 2: PEACE CONCEPTS IN ISLAM & OTHER FAITHS (MCQs + Identification)
  // =========================================================================
  {
    id: 'q-m2-1',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'mcq',
    topic: 'Foundations of Islam',
    prompt:
      'From which two closely related Arabic root words does "Islam" derive, and how is Iman related to Islam?',
    options: [
      'Salam (peace) and Silm (surrender); Iman is the inward seed feeding the tree of Islam',
      'Qital (defense) and Jihad (striving); Iman is the ritual pillar performed during Hajj',
      'Haq (justice) and Deen (covenant); Iman is the outward legal code governing society',
      'Nisaab (threshold) and Zakah (charity); Iman is the public testimony spoken in prayer',
    ],
    correctIndex: 0,
    explanation:
      'Islam derives from Salam (peace) and Silm (surrender/submission to Allah); without the inward seed of Iman (Six Articles of Faith), the tree of Islam cannot take root.',
  },
  {
    id: 'q-m2-2',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'mcq',
    topic: 'Revealed Books & Prophets',
    prompt:
      'Which list accurately pairs ALL FOUR Revealed Books (Kutub) with the prophets to whom they were revealed?',
    options: [
      'Tawrah (Dawud), Zabur (Musa), Injil (Muhammad), Qur’an (‘Isa)',
      'Tawrah (‘Isa), Zabur (Sulaiman), Injil (Musa), Qur’an (Jibreel)',
      'Tawrah (Musa), Zabur (Dawud), Injil (‘Isa), Qur’an (Muhammad)',
      'Tawrah (Ibrahim), Zabur (Yusuf), Injil (Yahya), Qur’an (Adam)',
    ],
    correctIndex: 2,
    explanation:
      'Islam teaches belief in Tawrah (Torah to Musa), Zabur (Psalms to Dawud), Injil (Gospel to ‘Isa), and the final unaltered Qur’an (revealed over 23 years to Muhammad).',
  },
  {
    id: 'q-m2-3',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'mcq',
    topic: 'Five Pillars & Social Solidarity',
    prompt:
      'Which Pillar of Islam literally means "purification," applies annually above the Nisaab threshold, and explicitly cures selfishness and plutolatry (worship of wealth)?',
    options: [
      'Shahadatayn (Testimony)',
      'Zakah (Obligatory Poor Due)',
      'Salah (Five Daily Prayers)',
      'Sawm (Ramadhan Fasting)',
    ],
    correctIndex: 1,
    explanation:
      'Zakah means purification; redistributing a share of accumulated wealth above the Nisaab threshold cures greed/plutolatry and builds solidarity between rich and needy.',
  },
  {
    id: 'q-m2-4',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'mcq',
    topic: 'Articles of Iman: Al-Qadar',
    prompt:
      'How does Module 2 explain the sixth Article of Iman—belief in Divine Measurement (Al-Qadar)?',
    options: [
      'It eliminates human free choice so believers accept oppression without taking moral action',
      'It confines God’s eternal decree strictly to physical creation rather than human conduct',
      'It holds that unseen angels rewrite human fate independently of Allah’s foreknowledge',
      'It balances Allah’s timeless knowledge with genuine human moral freedom and accountability',
    ],
    correctIndex: 3,
    explanation:
      'Module 2 clarifies that Al-Qadar does NOT make humans fatalistic—it distinguishes Allah’s sovereign knowledge from human free choice and accountability.',
  },
  {
    id: 'q-m2-5',
    moduleId: 2,
    lessonId: 'm2-l2',
    type: 'mcq',
    topic: 'Concept of Peace in Islam',
    prompt:
      'In Qur’an 59:23 and 6:127 respectively, how are "As-Salam" and "Dar as-Salam" used?',
    options: [
      'As-Salam names Paradise, while Dar as-Salam designates the Sacred Mosque in Mecca',
      'As-Salam refers to human covenants, while Dar as-Salam refers to diplomatic truces',
      'As-Salam is Allah’s Divine Name, while Dar as-Salam ("Home of Peace") names Paradise',
      'As-Salam names the Angel of Peace, while Dar as-Salam names the city of Madinah',
    ],
    correctIndex: 2,
    explanation:
      'Qur’an 59:23 names Allah As-Salam (Source of Peace), while Qur’an 6:127 invites believers toward Dar as-Salam (the Home of Peace).',
  },
  {
    id: 'q-m2-6',
    moduleId: 2,
    lessonId: 'm2-l2',
    type: 'mcq',
    topic: 'Prophet Muhammad as Universal Mercy',
    prompt:
      'When Qur’an 21:107 declares Prophet Muhammad a mercy to ‘Alamin, what does ‘Alamin encompass?',
    options: [
      'All the worlds—mankind, jinns, and all creation',
      'Solely residents living across the Arabian Peninsula',
      'Only believing communities in the seventh century',
      'Strictly religious scholars and appointed guardians',
    ],
    correctIndex: 0,
    explanation:
      'Prophet Muhammad was sent as a universal mercy to ‘Alamin—all mankind, jinns, and creation—not as a tribal or national monopoly.',
  },
  {
    id: 'q-m2-7',
    moduleId: 2,
    lessonId: 'm2-l3',
    type: 'mcq',
    topic: 'Stewardship & Civic Duty',
    prompt:
      'According to the Hadith of Abi Sa’eed Al-Khudree cited in Lesson 3, what is the proper three-level hierarchy when witnessing ecological harm or wrongdoing?',
    options: [
      'Report it silently in the heart first, debate by tongue second, and leave physical action to rulers',
      'Stop it physically by Hand, speak out by Tongue if unable, or reject it in Heart (weakest Iman)',
      'Condemn it inwardly in the Heart as the highest duty, speaking aloud only if forced by community',
      'Withdraw quietly from society first, counsel wrongdoers privately second, and avoid confrontation',
    ],
    correctIndex: 1,
    explanation:
      'Abi Sa’eed Al-Khudree’s Hadith commands acting with one’s Hand first, speaking out with the Tongue second, and notes that mere silent disapproval in the Heart is the weakest Iman.',
  },
  {
    id: 'q-m2-8',
    moduleId: 2,
    lessonId: 'm2-l4',
    type: 'mcq',
    topic: 'Rights of Women in Islam',
    prompt:
      'Which statement accurately reflects Jamal Badawi’s (1995) presentation of women’s rights in Module 2 Lesson 4?',
    options: [
      'Qur’an 2:36-37 assigns primary blame to Eve for Eden while restricting women’s estate shares equally to half',
      'Marriage transfers a woman’s personal property under her husband’s guardianship while preserving equal prayer rank',
      'Female infanticide persisted in early customary law until civil codes substituted bridal gifts (mahr) for inheritance',
      'Women hold equal spiritual origin (4:1), independent property rights, and contextual inheritance shares (4:11)',
    ],
    correctIndex: 3,
    explanation:
      'Module 2 teaches shared responsibility in Eden (no sole Eve blame), equal spiritual worth (4:1, 49:13), full independent property rights under Shari’ah, contextual inheritance (4:11), and categorical prohibition of female infanticide (81:8-9).',
  },
  {
    id: 'q-m2-9',
    moduleId: 2,
    lessonId: 'm2-l4',
    type: 'mcq',
    topic: 'Children’s Birth Rites',
    prompt:
      'At the birth of a Muslim child, what is traditionally recited in the newborn’s ears, and what occurs on Day 7?',
    options: [
      'Iqamah in right ear, Azan in left ear; fasting and prayer on Day 7',
      'Silent du’a in both ears at birth; naming and circumcision on Day 40',
      'Azan in right ear, Iqamah in left ear; naming, shaving, and Aqiqa on Day 7',
      'Aqiqa sacrifice at birth; Azan recitation and charity feast on Day 7',
    ],
    correctIndex: 2,
    explanation:
      'The father calls Azan in the right ear and Iqamah in the left ear at birth, followed on Day 7 by giving a pleasant name, shaving the head, and offering Aqiqa shared with the poor.',
  },
  {
    id: 'q-m2-10',
    moduleId: 2,
    lessonId: 'm2-l5',
    type: 'mcq',
    topic: 'Greater vs. Lesser Jihad',
    prompt:
      'In Potre Dirampaten Diampuan’s comparison and classical scholarship, how does Greater Jihad (Jihad An-Nafs) differ from Lesser Struggle (Jihad al-Qital)?',
    options: [
      'Greater Jihad denotes armed defense of borders; Lesser Jihad denotes private charity and fasting',
      'Greater Jihad translates literally as "holy war" (harb muqaddasah); Qital permits forced belief',
      'Greater Jihad is lifelong moral striving against ego; Qital is defensive and protects civilians',
      'Greater Jihad belongs solely to scholars and rulers; Qital is an individual’s unrestrained duty',
    ],
    correctIndex: 2,
    explanation:
      'Jihad means striving/struggling in God’s way (not "holy war"). Inner Jihad An-Nafs is the Greater lifelong moral struggle, whereas Qital is strictly defensive (22:39-41) and forbids harming non-combatants or crops.',
  },
  {
    id: 'q-m2-11',
    moduleId: 2,
    lessonId: 'm2-l6',
    type: 'mcq',
    topic: 'Christian Concept of Peace',
    prompt:
      'According to Module 2 Lesson 6 (citing Castro & Galace, 2008), what does the Hebrew biblical word "Shalom" signify?',
    options: [
      'Wholeness, completeness, well-being, health, and healing',
      'A brief diplomatic truce between warring ancient states',
      'Quiet monastic separation from civic responsibilities',
      'Stoic endurance of injustice without speaking aloud',
    ],
    correctIndex: 0,
    explanation:
      'Shalom means holistic wholeness, completeness, well-being, health, and healing—illustrated prophetically in Isaiah 2:4 ("swords into plowshares") and Hosea 2:18.',
  },
  {
    id: 'q-da-m2-1',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'direct',
    topic: 'Seal of the Prophets',
    prompt:
      'In Surah Al-Ahzab (Qur’an 33:40), what Arabic title designates Prophet Muhammad as the last and "Seal of the Prophets"?',
    acceptedAnswers: ['khatam-an-nabiyyin', 'khatam an nabiyyin', 'khatam an-nabiyyin', 'seal of the prophets'],
    canonicalAnswer: 'Khatam-an-Nabiyyin',
    explanation:
      'Khatam-an-Nabiyyin ("Seal of the Prophets," Qur’an 33:40) marks Prophet Muhammad as the final prophet completing divine revelation.',
  },
  {
    id: 'q-da-m2-2',
    moduleId: 2,
    lessonId: 'm2-l2',
    type: 'direct',
    topic: 'Home of Peace',
    prompt:
      'In Qur’an 6:127, what two- or three-word Arabic phrase names Paradise as "the Home of Peace"?',
    acceptedAnswers: ['dar as-salam', 'dar as salam', 'dar al-salam', 'darus salam'],
    canonicalAnswer: 'Dar as-Salam',
    explanation:
      'Qur’an 6:127 invites righteous humanity to Dar as-Salam—the Home of Peace.',
  },
  {
    id: 'q-da-m2-3',
    moduleId: 2,
    lessonId: 'm2-l3',
    type: 'direct',
    topic: 'Human Stewardship in Islam',
    prompt:
      'In Qur’an 2:30, what Arabic term designates humanity as Allah’s responsible steward or "vicegerent" placed upon the earth?',
    acceptedAnswers: ['khalifa', 'khalifah', 'vicegerent'],
    canonicalAnswer: 'Khalifa (Vicegerent)',
    explanation:
      'As Khalifa (Qur’an 2:30), humans act as accountable trustees over the Earth rather than owners free to commit ecological mischief (fasad).',
  },
  {
    id: 'q-da-m2-4',
    moduleId: 2,
    lessonId: 'm2-l4',
    type: 'direct',
    topic: 'Islamic Rights & Duties',
    prompt:
      'What single Arabic word in Module 2 Lesson 4 denotes BOTH a person’s right and reciprocal responsibility simultaneously, tied to God’s name "The Truth"?',
    acceptedAnswers: ['haq', 'al haq', 'al-haq'],
    canonicalAnswer: 'Haq',
    explanation:
      'Haq (related to Allah’s name Al Haq, The Truth) binds rights and duties together across self, family, neighbors, women, and children.',
  },
  {
    id: 'q-da-m2-5',
    moduleId: 2,
    lessonId: 'm2-l5',
    type: 'direct',
    topic: 'Four Instruments of Jihad',
    prompt:
      'According to Imam Ibn Qayyim, a believer wages Jihad using four peaceful/disciplined instruments: the Heart, the Tongue, the Hand, and what fourth resource?',
    acceptedAnswers: ['money', 'wealth'],
    canonicalAnswer: 'Money (Wealth)',
    explanation:
      'Ibn Qayyim’s four instruments of Jihad are the Heart, Tongue, Money (wealth spent in goodness), and Hand.',
  },

  // =========================================================================
  // MODULE 3: UNDERSTANDING CONFLICT AND VIOLENCE (MCQs + Identification)
  // =========================================================================
  {
    id: 'q-m3-1',
    moduleId: 3,
    lessonId: 'm3-l1',
    type: 'mcq',
    topic: 'Concept of Conflict',
    prompt:
      'Which theorist defined conflict specifically as "a struggle between opponents over values and claims to scarce status, power, and resources"?',
    options: [
      'Lewis Coser (1956)',
      'Morton Deutsch (1973)',
      'Dean Pruitt & Jeffrey Rubin (1986)',
      'Friedrich Glasl (1994)',
    ],
    correctIndex: 0,
    explanation:
      'Lewis Coser (1956) emphasized struggle, opposition, and scarcity of status, power, and resources. Deutsch focused on incompatible/interfering activities, Pruitt & Rubin on perceived divergence of interest, and Glasl on perceived impairment in thinking/feeling.',
  },
  {
    id: 'q-m3-2',
    moduleId: 3,
    lessonId: 'm3-l1',
    type: 'mcq',
    topic: 'Concept of Conflict',
    prompt:
      'According to James A. Wall (1985), what are the three underlying factors that drive conflict as two or more parties attempt to frustrate each other’s goals?',
    options: [
      'Resource scarcity, hostility, and rigid beliefs',
      'Interdependence, goal differences, and perceptions',
      'Structure, hostile attitudes, and violent behaviors',
      'Communication noise, encoding barriers, and cultural bias',
    ],
    correctIndex: 1,
    explanation:
      'Wall (1985) identifies threefold underlying factors: interdependence, differences in goals, and differences in perceptions. Structure, attitude, and behavior belong to Galtung (1969).',
  },
  {
    id: 'q-m3-3',
    moduleId: 3,
    lessonId: 'm3-l2',
    type: 'mcq',
    topic: 'Conflict vs. Violence',
    prompt:
      'In Christine (2016), what phrase distinguishes constructive conflict resolution from violence?',
    options: [
      'Conflict relies on "power over," whereas violence uses "power within"',
      'Conflict eliminates disagreement completely, whereas violence prolongs open debate',
      'Conflict suppresses emotional expression, whereas violence verbalizes hidden needs',
      'Conflict invites "creation with," whereas violence enforces "power over"',
    ],
    correctIndex: 3,
    explanation:
      'Christine (2016) contrasts violence as "control over" or "power over" another person (an unconditional rejection of autonomy) with constructive conflict as "creation with" (rooted in unconditional respect and co-creation).',
  },
  {
    id: 'q-m3-4',
    moduleId: 3,
    lessonId: 'm3-l2',
    type: 'mcq',
    topic: '10 Benefits of Conflict',
    prompt:
      'Which of Sherrie Campbell’s ten benefits of conflict refers to our capacity to speak our truth clearly while remaining engaged with those who hold different beliefs?',
    options: [
      'Setting clear personal limits',
      'Teaching behavioral patterns',
      'Practicing emotional control',
      'Differentiating ourselves',
    ],
    correctIndex: 3,
    explanation:
      'Benefit #10 is Differentiation ("Allows us to differentiate ourselves"): expressing an authentic truth clearly in disagreement while staying engaged rather than withdrawing.',
  },
  {
    id: 'q-m3-5',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'mcq',
    topic: 'Levels of Conflict',
    prompt:
      'A peace studies graduate must decide whether to accept a prestigious fellowship abroad that offers high career growth (positive) but requires leaving an ailing parent behind (negative). Which intrapersonal conflict is this?',
    options: [
      'Approach–Approach conflict',
      'Avoidance–Avoidance conflict',
      'Approach–Avoidance conflict',
      'Intragroup role conflict',
    ],
    correctIndex: 2,
    explanation:
      'Approach–Avoidance conflict occurs when an individual must decide whether to pursue a single option that carries both positive and negative outcomes.',
  },
  {
    id: 'q-m3-6',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'mcq',
    topic: 'Sources of Interpersonal Power',
    prompt:
      'When team members follow a senior peace negotiator’s guidance primarily because they deeply respect and admire her character rather than her formal rank, which source of interpersonal power is operating?',
    options: [
      'Legitimate power',
      'Referent power',
      'Expert power',
      'Reward power',
    ],
    correctIndex: 1,
    explanation:
      'Hellriegel & Slocum (2010) define Referent power as influence resulting from being respected, admired, or liked; Legitimate power comes from formal position, and Expert power comes from specialized technical competence.',
  },
  {
    id: 'q-m3-7',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'mcq',
    topic: 'Oppression',
    prompt:
      'Under Iris Marion Young’s five types of oppression, which form occurs when the dominant ruling group establishes its own culture, language, and norms as the universal standard while treating other cultures as inferior?',
    options: [
      'Social Marginalization',
      'Structural Powerlessness',
      'Cultural Imperialism',
      'Economic Exploitation',
    ],
    correctIndex: 2,
    explanation:
      'Cultural Imperialism universalizes the ruling class’s norms, language, and values as society’s standard, rendering subordinate groups invisible or marked as "other."',
  },
  {
    id: 'q-m3-8',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'mcq',
    topic: 'Prejudice',
    prompt:
      'In the module’s typology of prejudice, what does "linguicism" specifically refer to?',
    options: [
      'Prejudice against people who miss dominant physical beauty standards',
      'Prejudice that distances and stereotypes economically poor communities',
      'Prejudice directed specifically toward younger or elderly populations',
      'Prejudice held by dominant speakers against minority language groups',
    ],
    correctIndex: 3,
    explanation:
      'Linguicism (Chen-Hayes, Chen & Athar) is prejudice held by dominant language speakers against non-dominant language groups. Looksism targets beauty standards; Classism targets the poor; Ageism targets age.',
  },
  {
    id: 'q-m3-9',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'mcq',
    topic: 'Nonviolent Direct Action',
    prompt:
      'In Gene Sharp’s (2005) four mechanisms of nonviolent change, which mechanism occurs when an opponent does NOT sincerely change beliefs, yet concedes demands because they conclude agreement is their best option?',
    options: [
      'Conversion',
      'Accommodation',
      'Nonviolent coercion',
      'Disintegration',
    ],
    correctIndex: 1,
    explanation:
      'In Accommodation, the opponent is not inwardly converted (unlike Conversion), yet decides it is best to grant some or all demands. In Nonviolent Coercion, the opponent wants to continue fighting but loses power sources.',
  },
  {
    id: 'q-m3-10',
    moduleId: 3,
    lessonId: 'm3-l5',
    type: 'mcq',
    topic: 'ABC of Conflict',
    prompt:
      'When applying Galtung’s ABC Triangle to an armed dispute, where should an analyst classify "unjust land ownership, high youth unemployment, and unequal resource distribution"?',
    options: [
      'Attitude (A)',
      'Behavior (B)',
      'Context (C)',
      'Dynamic escalation',
    ],
    correctIndex: 2,
    explanation:
      'Unjust land ownership, scarce opportunities, and unequal resource distribution belong to Context / Contradiction (C). Fear/hatred belong to Attitude (A), and riots/bombings belong to Behavior (B).',
  },
  {
    id: 'q-m3-11',
    moduleId: 3,
    lessonId: 'm3-l6',
    type: 'mcq',
    topic: 'Conflict Tree Analysis',
    prompt:
      'In Conflict Tree Analysis, why do practitioners caution that "quick money is often more important than big money" when addressing the leaves/branches of the tree?',
    options: [
      'Because structural roots can never be altered by development projects',
      'Because the core problem only responds to rapid financial compensation',
      'Because dynamic factors shift fast and require timely, agile action',
      'Because immediate communication habits are permanently fixed conditions',
    ],
    correctIndex: 2,
    explanation:
      'Branches/leaves symbolize Dynamic Factors (communication, escalation, relationships) which operate on a short time horizon with quick, unpredictable shifts—making timely diplomatic or agile ("quick money") action crucial.',
  },
  {
    id: 'q-m3-12',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'mcq',
    topic: 'Mindanao Conflict Timeline',
    prompt:
      'Which 2008 peace document between the Philippine Government and the MILF was NOT signed because the Supreme Court issued a Temporary Restraining Order (TRO), triggering renewed clashes in Lanao?',
    options: [
      'Tripoli Agreement on Regional Autonomy',
      'Memorandum on Ancestral Domain (MOA-AD)',
      'Southern Philippines Final Peace Accord',
      'Comprehensive Agreement on the Bangsamoro',
    ],
    correctIndex: 1,
    explanation:
      'The 2008 MOA-AD under the Arroyo administration was halted by a Supreme Court TRO before signing, leading to selected war in Lanao provinces. CAB was later signed in 2014 under Benigno Aquino III.',
  },
  {
    id: 'q-m3-13',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'mcq',
    topic: 'Mindanao Peacebuilding',
    prompt:
      'Following the enactment of RA 6734 (Organic Act for ARMM) on August 1, 1989 and its subsequent plebiscite, how many provinces initially joined ARMM?',
    options: [
      '4 provinces',
      '10 provinces',
      '13 provinces',
      '14 provinces',
    ],
    correctIndex: 0,
    explanation:
      'While the 1976 Tripoli Agreement envisioned 13 provinces and 9 cities and the 1977 referendum approved 10 provinces into Regions IX and XII, the 1989 RA 6734 plebiscite resulted in only 4 provinces joining ARMM: Lanao del Sur, Maguindanao, Sulu, and Tawi-Tawi.',
  },
  {
    id: 'q-m3-14',
    moduleId: 3,
    lessonId: 'm3-l8',
    type: 'mcq',
    topic: 'Dimensions of Violence',
    prompt:
      'In Johan Galtung’s Violence Triangle, how does "Cultural Violence" operate relative to Direct and Structural violence?',
    options: [
      'It uses cultural elements to justify direct or structural harm',
      'It refers to physical assaults committed during religious rituals',
      'It proves that certain societies are naturally prone to warfare',
      'It replaces economic inequality once physical fighting concludes',
    ],
    correctIndex: 0,
    explanation:
      'Galtung stresses there are no "violent cultures"; rather, Cultural Violence consists of specific cultural elements (flags, speeches, beliefs, traditions) used to legitimize and normalize direct or structural violence.',
  },
  {
    id: 'q-m3-15',
    moduleId: 3,
    lessonId: 'm3-l9',
    type: 'mcq',
    topic: 'Violent Extremism',
    prompt:
      'Under UN Security Council Resolution 1566 (2004), what conceptual element most clearly distinguishes "terrorism" from the broader category of "violent extremism"?',
    options: [
      'It requires religious ideology, whereas extremism stays strictly secular',
      'It happens only in fragile states with weak educational infrastructure',
      'It deliberately exploits terror to intimidate publics or coerce states',
      'It avoids civilian targets and focuses solely on state infrastructure',
    ],
    correctIndex: 2,
    explanation:
      'While terrorism is a form of violent extremism, UNSC Res. 1566 highlights three cumulative criteria—specifically the deliberate provocation of a state of terror (fear) to intimidate a public or coerce authorities.',
  },
  {
    id: 'q-m3-16',
    moduleId: 3,
    lessonId: 'm3-l9',
    type: 'mcq',
    topic: 'Drivers of Radicalization',
    prompt:
      'When an extremist organization lures unemployed youth by offering steady stipends, housing, adventure, and "a place to belong," specialists classify these attractions as:',
    options: [
      'Push Factors',
      'Pull Factors',
      'Contextual Factors',
      'Structural Barriers',
    ],
    correctIndex: 1,
    explanation:
      'Pull Factors nurture the positive appeal of extremist groups (services, income, belonging, spiritual comfort), whereas Push Factors are grievances (marginalization, persecution) and Contextual Factors are fragile-state conditions.',
  },

  // =========================================================================
  // MODULE 4: RESOLVING CONFLICT (MCQs)
  // =========================================================================
  {
    id: 'q-m4-1',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'mcq',
    topic: 'Thomas-Kilmann Model',
    prompt:
      'A motorist gets aggressively cut off in heavy traffic by an angry, hostile driver. To prevent escalation into physical violence, the motorist chooses not to confront the driver. Which Thomas-Kilmann mode is appropriately applied?',
    options: [
      'Competition',
      'Avoidance',
      'Accommodation',
      'Compromise',
    ],
    correctIndex: 1,
    explanation:
      'The module explicitly cites angry road traffic disputes as a case where Avoidance is appropriate—cooling down tensions and avoiding unnecessary violent escalation when potential costs outweigh benefits.',
  },
  {
    id: 'q-m4-2',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'mcq',
    topic: 'Thomas-Kilmann Model',
    prompt:
      'Which conflict response style combines HIGH assertiveness with HIGH cooperativeness to produce an integrative "I win, you win" solution?',
    options: [
      'Compromise',
      'Accommodation',
      'Collaboration',
      'Competition',
    ],
    correctIndex: 2,
    explanation:
      'Collaboration sits at high Assertiveness and high Cooperativeness ("I win, you win"), merging insights so both parties’ core concerns are fully satisfied without forcing concessions.',
  },
  {
    id: 'q-m4-3',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'mcq',
    topic: 'Thomas-Kilmann Model',
    prompt:
      'When is Compromise generally the most strategic conflict response mode?',
    options: [
      'When an emergency requires immediate unilateral enforcement of safety',
      'When you realize your own factual position is completely mistaken',
      'When the issue is trivial and confrontation costs exceed benefits',
      'When equal-power sides need a quick, practical middle settlement',
    ],
    correctIndex: 3,
    explanation:
      'Compromise fits moderate-stakes disputes, labor-management bargaining between equal-power opponents, or time-pressured temporary settlements. Emergencies call for Competition; realizing you are wrong calls for Accommodation.',
  },
  {
    id: 'q-m4-4',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'mcq',
    topic: 'Effective Communication',
    prompt:
      'In Schilling’s (2012) six guidelines for effective communication, why should speakers state "wishes" rather than "demands"?',
    options: [
      'Wishes keep the listener free to respond rather than feeling coerced',
      'Wishes hide the speaker’s genuine feelings to prevent confrontation',
      'Wishes depend on subtle nonverbal cues instead of explicit requests',
      'Wishes transfer responsibility onto the listener through "You" blame',
    ],
    correctIndex: 0,
    explanation:
      'Schilling notes that expressing wishes preserves the other person’s freedom to meet the request, whereas demands are coercive and imply punishment.',
  },
  {
    id: 'q-m4-5',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'mcq',
    topic: 'Dialogue',
    prompt:
      'Which pair lists two of the four "qualities of a good party in dialogue" alongside dispositions like openness, respect, and humility?',
    options: [
      'Persuasion (to win debates) and Urgency (to force agreement)',
      'Silence (to listen well) and Position (knowing where you stand)',
      'Neutrality (having no values) and Speed (finishing rapidly)',
      'Detachment (avoiding feelings) and Authority (controlling the agenda)',
    ],
    correctIndex: 1,
    explanation:
      'Module 4 Lesson 2 lists the four qualities of a good party in dialogue as: Silence (to listen well), Position (knowing where you stand), Tension (to seek the truth), and Patience (to prepare for the long wait).',
  },
  {
    id: 'q-m4-6',
    moduleId: 4,
    lessonId: 'm4-l3',
    type: 'mcq',
    topic: 'Active Listening',
    prompt:
      'Which caution does Module 4 Lesson 3 highlight regarding active listening in conflict dialogue?',
    options: [
      'Interrupt speakers whenever contradictory statements first appear',
      'Restating a speaker’s message automatically concedes their argument',
      'Allow silent pauses for reflection and avoid robotic paraphrasing',
      'Active listening rules apply identically across every cultural norm',
    ],
    correctIndex: 2,
    explanation:
      'Lesson 3 emphasizes four cautions: mechanical overuse can irritate, cross-cultural cues diverge, nonverbal signaling is constant, and silence should not be feared because speakers need space to reflect.',
  },
  {
    id: 'q-m4-7',
    moduleId: 4,
    lessonId: 'm4-l4',
    type: 'mcq',
    topic: 'Negotiation Forms',
    prompt:
      'How does Integrative Negotiation differ from Distributive Negotiation?',
    options: [
      'Distributive uses an arbitrator, whereas integrative bars third parties',
      'Distributive ensures win-win deals, whereas integrative brings deadlock',
      'Distributive builds relationships, whereas integrative settles feelings',
      'Distributive splits fixed goods, whereas integrative expands mutual gains',
    ],
    correctIndex: 3,
    explanation:
      'Distributive negotiation divides scarce/fixed resources ("slicing a pie"), while Integrative negotiation expands creative opportunities beyond the disputed resource to craft a mutually preferred win-win outcome.',
  },
  {
    id: 'q-m4-8',
    moduleId: 4,
    lessonId: 'm4-l4',
    type: 'mcq',
    topic: 'Mediation & Med-Arb',
    prompt:
      'What distinguishes pure Mediation from Med-Arb (Mediation–Arbitration)?',
    options: [
      'Mediation issues binding rulings, while Med-Arb relies on group voting',
      'Mediators lack ruling power, while Med-Arb neutrals may arbitrate deadlocks',
      'Mediation stays strictly public, whereas Med-Arb remains confidential',
      'Mediation skips conflict mapping, while Med-Arb avoids problem solving',
    ],
    correctIndex: 1,
    explanation:
      'In pure Mediation, disputants create their own agreement and the mediator has zero decision-making power. In Med-Arb, parties agree beforehand to try mediation first, empowering the third party to arbitrate if mediation deadlocks.',
  },
  {
    id: 'q-m4-9',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'mcq',
    topic: 'Traditional Mindanao ADR',
    prompt:
      'In traditional Maranao/Bangsamoro conflict resolution, what is the role of "Salsilah"?',
    options: [
      'Lineage tracing used by elders to highlight shared clan kinship',
      'Material blood-money compensation paid after a fatal conflict',
      'A public thanksgiving feast witnessed by local leaders and clans',
      'A formal written court summons issued under national civil law',
    ],
    correctIndex: 0,
    explanation:
      'Salsilah traces pedigree/lineage (katotonganaya & kapakatotompoktompok a bangsa) so respected common relatives can remind feuding parties of their shared ancestry and mediate peace.',
  },
  {
    id: 'q-m4-10',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'mcq',
    topic: 'Traditional Mindanao ADR',
    prompt:
      'In traditional Rido settlement, what pair of practices specifically seals public reconciliation and performs restorative healing where death occurred?',
    options: [
      'Litigation and punitive imprisonment',
      'Distributive bargaining and arbitration',
      'Kandori and Hiyas with intermarriage',
      'Economic boycotts and civil disobedience',
    ],
    correctIndex: 2,
    explanation:
      'Kandori is the big public thanksgiving event sealing settlement before LGU/community leaders, while the healing/transformation phase involves giving Hiyas (blood money/indemnification) and intermarriages in Rido cases involving death.',
  },

  // =========================================================================
  // MODULE 5: CONFLICT TRANSFORMATION AS TRANSCENDENCE (MCQs)
  // =========================================================================
  {
    id: 'q-m5-1',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'mcq',
    topic: 'Resolution vs. Transformation',
    prompt:
      'According to the Module 5 comparison table, why is Conflict Transformation considered a higher goal than Conflict Resolution?',
    options: [
      'Resolution permits coerced force, while transformation relies solely on formal courts',
      'Resolution demands deep structural reform, while transformation settles surface issues',
      'Resolution restores the status quo, while transformation heals relations and structures',
      'Resolution forbids open dialogue, while transformation avoids emotional involvement',
    ],
    correctIndex: 2,
    explanation:
      'Conflict resolution can be overly issue-focused and seek to restore the status quo. Conflict transformation addresses deeper cultural, structural, and relational patterns to heal wounds and foster interdependence.',
  },
  {
    id: 'q-m5-2',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'mcq',
    topic: 'Lederach’s Metaphor',
    prompt:
      'In John Paul Lederach’s journey metaphor ("Head, Heart, Hands, Legs and Feet"), what does the "Heart" specifically symbolize in conflict transformation?',
    options: [
      'Conceptual framing and positive strategic conflict thinking',
      'Hands-on technical mediation and bargaining procedures',
      'Long-term physical stamina and ground-level activism',
      'Relationships as the sea beneath surface conflict waves',
    ],
    correctIndex: 3,
    explanation:
      'In Lesson 1’s text, Heart focuses on "ebb and flow," "relationships" (the sea beneath surface waves of issues), and "life-giving opportunities." Head is conceptual vision; Hands are constructive change processes; Legs/Feet bring justice to ground-level action.',
  },
  {
    id: 'q-m5-3',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'mcq',
    topic: 'Hugh Miall’s Expanded Triangle',
    prompt:
      'How does Hugh Miall (2004) expand Galtung’s original ABC Conflict Triangle (Attitude, Behavior, Contradiction)?',
    options: [
      'Contradiction → Context; Attitude → Memory; Behavior → Relation',
      'Contradiction → Violence; Attitude → Ideology; Behavior → Compromise',
      'Contradiction → Economics; Attitude → Religion; Behavior → Law',
      'Contradiction → Structure; Attitude → Power; Behavior → Arbitration',
    ],
    correctIndex: 0,
    explanation:
      'Miall (2004) builds Context onto Contradiction, Memory onto Attitude, and Relation onto Behavior—recognizing that past relationships and historical memories shape present conflict.',
  },
  {
    id: 'q-m5-4',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'mcq',
    topic: 'Miall’s 5 Transformers',
    prompt:
      'De-linking disputed political issues from technical cooperation—or transcending contested demands through creative reframing—is an example of which of Hugh Miall’s five transformers?',
    options: [
      'Context transformation',
      'Structure transformation',
      'Actor transformation',
      'Issue transformation',
    ],
    correctIndex: 3,
    explanation:
      'Issue transformations involve reframing, changing, de-linking/re-linking, or transcending contested issues. Context is regional/global; Structure alters power relations; Actor shifts leadership/goals; Personal shifts heart/perspective.',
  },
  {
    id: 'q-m5-5',
    moduleId: 5,
    lessonId: 'm5-l2',
    type: 'mcq',
    topic: 'Healing & Reconciliation',
    prompt:
      'Under the four healing strategies in Module 5 Lesson 2, actions like "undoing the things that destroy a relationship," "affirming life’s vulnerability," and "widening your perspective" belong to which pillar?',
    options: [
      'Mind Yourself',
      'Mind Others',
      'Talk to God',
      'Move On',
    ],
    correctIndex: 3,
    explanation:
      'Lesson 2 classifies "Undo the things that destroy a relationship," "Value life and affirm its vulnerability," "Inspire others," and "Widen your perspective" under Strategy 4: Move On.',
  },
  {
    id: 'q-m5-6',
    moduleId: 5,
    lessonId: 'm5-l3',
    type: 'mcq',
    topic: 'Humility & Closure',
    prompt:
      'How does Module 5 Lesson 3 define "Closure" in the aftermath of conflict transformation?',
    options: [
      'Conflict’s healed end, opening a deeper relationship and better self',
      'Suppressing painful memories so disputants never mention past harm',
      'Securing a legal judgment forcing full financial damages from rivals',
      'Ending all future communication between former disputants permanently',
    ],
    correctIndex: 0,
    explanation:
      'Lesson 3 defines Closure as literally "the end" of conflict—readiness to begin a more meaningful relationship and celebrating a brand new, better self.',
  },

  // =========================================================================
  // IDENTIFICATION RECALL DRILLS (Modules 3, 4, 5 — 80 Items Total)
  // =========================================================================
  {
    id: 'q-da-1',
    moduleId: 3,
    lessonId: 'm3-l1',
    type: 'direct',
    topic: 'Concept of Conflict',
    prompt: 'What Latin word does "conflict" come from, meaning "collision or clash"?',
    acceptedAnswers: ['conflictus'],
    canonicalAnswer: 'conflictus',
    explanation: 'Marsh et al. (2015) trace "conflict" to the Latin word conflictus, meaning collision or clash.',
    isPastExam: true,
    pastExamSource: 'Midterm Part III #1',
  },
  {
    id: 'q-da-2',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'direct',
    topic: 'Intrapersonal Conflict',
    prompt: 'Name the intrapersonal conflict type where a person must choose between two alternatives that BOTH have negative outcomes.',
    acceptedAnswers: ['avoidance-avoidance', 'avoidance avoidance', 'avoidance-avoidance conflict'],
    canonicalAnswer: 'Avoidance–Avoidance conflict',
    explanation: 'Avoidance–Avoidance conflict involves choosing between two undesirable (negative) alternatives.',
  },
  {
    id: 'q-da-3',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Stereotype Change',
    prompt: 'According to Pettigrew (1997), exposing people to outgroup members in positive social contexts over time is called promoting what?',
    acceptedAnswers: ['intergroup contact', 'positive intergroup contact', 'contact'],
    canonicalAnswer: 'Intergroup contact',
    explanation: 'Pettigrew (1997) demonstrated that sustained positive intergroup contact provides counter-evidence that reduces stereotypes.',
  },
  {
    id: 'q-da-4',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Oppression',
    prompt: 'In Iris Marion Young’s five types of oppression, what term describes confining a group to a lower social standing or pushing them to the outer edge of society (exclusion)?',
    acceptedAnswers: ['marginalization'],
    canonicalAnswer: 'Marginalization',
    explanation: 'Marginalization is the process of excluding or relegating a group to the margins of society, refusing even to use their labor.',
    isPastExam: true,
    pastExamSource: 'Midterm Part III #13',
  },
  {
    id: 'q-da-5',
    moduleId: 3,
    lessonId: 'm3-l5',
    type: 'direct',
    topic: 'ABC Triangle',
    prompt: 'In Galtung’s ABC Conflict Triangle, what do the letters A, B, and C stand for?',
    acceptedAnswers: [
      'attitude behavior context',
      'attitude, behavior, context',
      'attitude behaviour context',
      'attitude, behaviour, context',
      'attitude behavior contradiction',
      'attitude, behavior, contradiction',
    ],
    canonicalAnswer: 'Attitude, Behavior, Context (or Contradiction)',
    explanation: 'ABC stands for Attitude, Behavior, and Context (or Contradiction in Galtung’s original formulation).',
  },
  {
    id: 'q-da-6',
    moduleId: 3,
    lessonId: 'm3-l6',
    type: 'direct',
    topic: 'Conflict Tree',
    prompt: 'In Conflict Tree Analysis, which part of the tree symbolizes structural "static" root causes?',
    acceptedAnswers: ['roots', 'the roots', 'root'],
    canonicalAnswer: 'Roots',
    explanation: 'Roots symbolize structural root causes; the Trunk represents the manifest core problem; Branches/Leaves represent dynamic effects.',
  },
  {
    id: 'q-da-7',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao Peace Law',
    prompt: 'What 2018 Philippine law (RA number or full title) replaced ARMM and implemented the 2014 Comprehensive Agreement on the Bangsamoro?',
    acceptedAnswers: ['ra 11054', 'republic act 11054', 'bangsamoro organic law', 'bol', 'ra11054'],
    canonicalAnswer: 'RA 11054 (Bangsamoro Organic Law)',
    explanation: 'Republic Act No. 11054 (Bangsamoro Organic Law, formerly BBL) was enacted in 2018 to fulfill the 2014 CAB.',
  },
  {
    id: 'q-da-8',
    moduleId: 3,
    lessonId: 'm3-l8',
    type: 'direct',
    topic: 'Dimensions of Violence',
    prompt: 'According to Johan Galtung, "indirect/structural violence" is synonymous with what two-word social condition?',
    acceptedAnswers: ['social injustice', 'injustice'],
    canonicalAnswer: 'Social injustice',
    explanation: 'Lesson 8 states explicitly: "As far as Galtung is concerned, structural violence is synonymous with social injustice."',
  },
  {
    id: 'q-da-9',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'direct',
    topic: 'Thomas-Kilmann Styles',
    prompt: 'Which Thomas-Kilmann conflict response style is summarized by the phrase "I lose, you win"?',
    acceptedAnswers: ['accommodation', 'accommodating'],
    canonicalAnswer: 'Accommodation',
    explanation: 'Accommodation ("I lose, you win") sacrifices one’s own issue concerns to satisfy the other person and preserve the relationship.',
  },
  {
    id: 'q-da-10',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'direct',
    topic: 'Effective Communication',
    prompt: 'From what Latin word—meaning "sharing"—is the term "communication" derived?',
    acceptedAnswers: ['communicare'],
    canonicalAnswer: 'communicare',
    explanation: 'Communication derives from the Latin communicare, meaning "sharing" of knowledge, feelings, values, and interests.',
  },
  {
    id: 'q-da-11',
    moduleId: 4,
    lessonId: 'm4-l4',
    type: 'direct',
    topic: 'Negotiation Forms',
    prompt: 'Which form of negotiation is likened to "slicing a pie" among disputing parties over limited resources?',
    acceptedAnswers: ['distributive', 'distributive negotiation'],
    canonicalAnswer: 'Distributive Negotiation',
    explanation: 'Distributive negotiation focuses on dividing fixed, limited resources ("slicing a pie"), unlike Integrative negotiation.',
  },
  {
    id: 'q-da-12',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Mindanao Customary ADR',
    prompt: 'In Maranao traditional conflict settlement, what term refers to being relatives either by affinity (marriage) or consanguinity (blood)?',
    acceptedAnswers: ['katotonganaya', 'kafotonganaya'],
    canonicalAnswer: 'Katotonganaya',
    explanation: 'Katotonganaya means being relatives by affinity or consanguinity; Salsilah traces lineage, Kapakatotompoktompok means relationship, and Bangsa means nationhood.',
  },
  {
    id: 'q-da-13',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Mindanao Customary ADR',
    prompt: 'What is the traditional Maranao term for blood money / material reparations given during the healing process of a Rido settlement?',
    acceptedAnswers: ['hiyas', 'diyat', 'diya', 'hiyas (blood money)'],
    canonicalAnswer: 'Hiyas (or Diyat)',
    explanation: 'In Module 4 Lesson 5, the healing and transformation phase includes giving Hiyas (blood money) and intermarriages when death is involved (Rido).',
  },
  {
    id: 'q-da-14',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'direct',
    topic: 'Conflict Transformation',
    prompt: 'Who authored "The Little Book of Conflict Transformation" (2003), proposing the Head, Heart, Hands, and Legs & Feet metaphor?',
    acceptedAnswers: ['john paul lederach', 'lederach', 'j.p. lederach', 'jp lederach'],
    canonicalAnswer: 'John Paul Lederach',
    explanation: 'John Paul Lederach (2003) formulated the classic definition and journey metaphor in The Little Book of Conflict Transformation.',
  },
  {
    id: 'q-da-15',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'direct',
    topic: 'Process-Structure',
    prompt: 'Rather than viewing peace as a static "end-state," Lederach describes peace using what hyphenated New Sciences term?',
    acceptedAnswers: ['process-structure', 'process structure'],
    canonicalAnswer: 'Process-structure',
    explanation: 'Lederach characterizes peace as a "process-structure"—simultaneously dynamic and adaptive while maintaining purpose and direction.',
  },
  {
    id: 'q-da-16',
    moduleId: 5,
    lessonId: 'm5-l3',
    type: 'direct',
    topic: 'Humility & Closure',
    prompt: 'What moral virtue neutralizes pride and arrogance, inclining disputants to accept their mistakes and say "I am sorry"?',
    acceptedAnswers: ['humility'],
    canonicalAnswer: 'Humility',
    explanation: 'Humility is the virtue that neutralizes pride/arrogance, accepts responsibility for mistakes, and initiates forgiveness and closure.',
  },
  // =========================================================================
  // EXPANDED TEXTBOOK DEPTH QUESTIONS (Modules 3, 4 & 5)
  // =========================================================================
  {
    id: 'q-m3-17',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'mcq',
    topic: 'Values vs. Material Interests',
    prompt:
      'According to the Danish Centre for Conflict Transformation in Module 3 Lesson 4, why are value-based conflicts especially difficult to settle compared with disputes over money?',
    options: [
      'Values are biological instincts that stay fixed over time',
      'Values trigger intergroup wars rather than personal clashes',
      'Value disputes require formal arbitration to reach settlement',
      'Values define identity and cannot simply be split like money',
    ],
    correctIndex: 3,
    explanation:
      'Cultural, religious, and moral values define what we see as right and wrong—so challenging them feels like an attack on our identity. Unlike money, values cannot simply be split in half, requiring acknowledgment, appreciative inquiry, and open dialogue.',
  },
  {
    id: 'q-m3-18',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'mcq',
    topic: 'Stereotypes, Discrimination & Law',
    prompt:
      'In Lesson 4’s discussion of stereotyping and discrimination, what international treaty and domestic benchmark are explicitly cited alongside Prescott’s (2017) 18 types of discrimination?',
    options: [
      'UNSC Resolution 1566 and the Tripoli Agreement',
      'The 1902 Philippine Bill and Presidential Decree 1618',
      'CEDAW and the Discrimination Act of 1991',
      'UNESCO’s 1995 Charter on Ecological Peace and RA 6734',
    ],
    correctIndex: 2,
    explanation:
      'Module 3 Lesson 4 explicitly cites the Discrimination Act of 1991 and CEDAW (Convention on the Elimination of All Forms of Discrimination Against Women) as legal protections against workplace, maternity, gender, and social discrimination.',
  },
  {
    id: 'q-m3-19',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'mcq',
    topic: 'Gene Sharp’s Nonviolent Action',
    prompt:
      'Under Gene Sharp’s (2005) four mechanisms of nonviolent change, which mechanism occurs when rulers STILL want to resist, yet cannot because their sources of power have been withdrawn or severed?',
    options: [
      'Moral conversion',
      'Mutual accommodation',
      'Nonviolent coercion',
      'Political integration',
    ],
    correctIndex: 2,
    explanation:
      'In Nonviolent Coercion, the opponent is neither converted nor willing to grant concessions, but loses the obedience, economic resources, or institutional backing needed to continue resisting. Disintegration goes even further by dissolving the ruler’s power structure.',
  },
  {
    id: 'q-m3-20',
    moduleId: 3,
    lessonId: 'm3-l6',
    type: 'mcq',
    topic: 'Conflict Tree Practice',
    prompt:
      'During Step 5 of facilitating a Conflict Tree workshop, participants are instructed to draw a bird or a worm and place it on the tree. What does the bird or worm represent?',
    options: [
      'The group’s own transformation work next to key factors',
      'External armed spoilers trying to derail peace talks',
      'Hidden external donors funding violent mobilization',
      'Surface media rumors swirling around local disputes',
    ],
    correctIndex: 0,
    explanation:
      'In Conflict Tree Step 5, participants visualize their own peacebuilding/conflict transformation efforts as a bird or worm and place it next to the specific root, trunk, or branch factors their work targets.',
  },
  {
    id: 'q-m3-21',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'mcq',
    topic: 'Mindanao Peace History',
    prompt:
      'What happened following Proclamation No. 1628 and the April 1977 referendum that earned the nickname "Divided Autonomy" among peace scholars?',
    options: [
      'The MNLF dissolved permanently into the Philippine military',
      'Four provinces ratified the Comprehensive Agreement on Bangsamoro',
      'The Supreme Court issued a TRO halting the Final Peace Agreement',
      'Ten approving provinces were split into Regions IX and XII',
    ],
    correctIndex: 3,
    explanation:
      'Although the 1976 Tripoli Agreement envisioned one unified autonomous region of 13 provinces and 9 cities, Marcos’s Proc. 1628 / PD 1618 and the 1977 referendum grouped 10 approving provinces separately into Regions IX and XII ("Divided Autonomy").',
  },
  {
    id: 'q-m3-22',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'mcq',
    topic: 'Mindanao Peacebuilding',
    prompt:
      'Which body did President Fidel V. Ramos establish through the September 2, 1996 Final Peace Agreement (FPA) with the MNLF to oversee transition development across 14 provinces and 9 cities?',
    options: [
      'Bangsamoro Transition Authority (BTA)',
      'Southern Philippines Council (SPCPD)',
      'National Peace & Reconciliation Council',
      'Autonomous Region Transition Board',
    ],
    correctIndex: 1,
    explanation:
      'The 1996 Final Peace Agreement created the Southern Philippines Council for Peace and Development (SPCPD) alongside an expanded ARMM vision and major international development assistance.',
  },
  {
    id: 'q-m3-23',
    moduleId: 3,
    lessonId: 'm3-l8',
    type: 'mcq',
    topic: 'Theories of Violence',
    prompt:
      'How did Karl Marx broaden nineteenth-century understandings of violence according to Module 3 Lesson 8?',
    options: [
      'He limited violence strictly to combat and criminal assault',
      'He argued that folk songs alone cause violence without economics',
      'He linked violence to oppressive social structures and institutions',
      'He claimed environmental pollution is the only form of violence',
    ],
    correctIndex: 2,
    explanation:
      'Statement 9–10 of Lesson 8 notes that unlike narrow physical definitions, Karl Marx demonstrated violence can reside within social conditions and institutions pervading political life, making it a structural principle.',
  },
  {
    id: 'q-m3-24',
    moduleId: 3,
    lessonId: 'm3-l8',
    type: 'mcq',
    topic: 'Toh Swee-Hin Violence Typology',
    prompt:
      'In the Toh Swee-Hin & Virginia Cawagas conceptual map of violence, which form of violence spans ALL four levels—including overconsumption/pollution locally and chemical, biological, or nuclear warfare nationally and globally?',
    options: [
      'Intrapersonal Conflict',
      'Ecological Violence',
      'Cultural Imperialism',
      'Approach–Avoidance Violence',
    ],
    correctIndex: 1,
    explanation:
      'Toh Swee-Hin & Cawagas classify Ecological Violence across interpersonal, community, national, and global levels—encompassing overconsumption, pollution, chemical/biological warfare, and nuclear radiation.',
  },
  {
    id: 'q-m4-11',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'mcq',
    topic: 'Thomas-Kilmann Strategic Triggers',
    prompt:
      'According to Module 4 Lesson 1’s "When to Use" matrix, which conflict mode is specifically recommended when you realize you are wrong, when you want to build social credits for future issues, or when an issue matters far more to the other person?',
    options: [
      'Avoidance',
      'Accommodation',
      'Competition',
      'Compromise',
    ],
    correctIndex: 1,
    explanation:
      'Accommodation is specifically advised when you discover you are mistaken (showing reasonableness and learning), when the issue is far more vital to the other party, to build social credits, or to preserve harmony.',
  },
  {
    id: 'q-m4-12',
    moduleId: 4,
    lessonId: 'm4-l4',
    type: 'mcq',
    topic: 'Mediation Road Map Sequence',
    prompt:
      'Inside the Mediation Table ("Mediation Road Map"), what step immediately follows "Parties’ Sharing of Perspectives on the Problem" and precedes "Problem Solving on Each Issue"?',
    options: [
      'Conflict Mapping and Pre-Mediation Review',
      'Mediator’s Clear Summary of Core Issues',
      'Post-Mediation Monitoring and Follow-Up',
      'Giving of Hiyas and Kandori Settlement',
    ],
    correctIndex: 1,
    explanation:
      'The 7-step Mediation Road Map runs: (1) Mediator’s Opening Remarks → (2) Parties’ Sharing of Perspectives → (3) Mediator’s Summary of Issues → (4) Problem Solving on Each Issue → (5) Reaching Closure → (6) Writing and Signing Agreement → (7) Healing & Reconciliation.',
  },
  {
    id: 'q-m5-7',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'mcq',
    topic: 'Principles of Conflict Transformation',
    prompt:
      'Which statement accurately reflects one of the Six Principles of Conflict Transformation taught in Module 5 Lesson 1?',
    options: [
      'Transformation may use limited physical force when needed for rapid reform',
      'Transformation applies one universal blueprint identically across countries',
      'Transformation is non-violent, long-term, and tailored to local contexts',
      'Transformation views conflict as an abnormal flaw to remove from society',
    ],
    correctIndex: 2,
    explanation:
      'Lesson 1’s six principles teach that conflict is integral to social evolution, transformation is ALWAYS strictly non-violent, fits deep intractable conflicts, is gradual/long-term, relies on consensus, and adapts to local contexts without a rigid blueprint.',
  },
  {
    id: 'q-m5-8',
    moduleId: 5,
    lessonId: 'm5-l2',
    type: 'mcq',
    topic: 'Four Healing Strategies',
    prompt:
      'In Module 5 Lesson 2’s 20-item checklist across four healing strategies, practices such as "discussing your condition with an expert," "leaning on family as a support group," and "sympathizing with others" fall under which strategy?',
    options: [
      'Mind Yourself',
      'Mind Others',
      'Talk to God',
      'Move On',
    ],
    correctIndex: 1,
    explanation:
      'While quiet reflection and positive self-care belong to "Mind Yourself," reaching out to encouraging confidants, family support groups, experts, inspirational books, and joyful movies belong to Strategy 2: "Mind Others."',
  },
  {
    id: 'q-da-17',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Prejudice Typology',
    prompt:
      'According to Nario-Galace (2003), what term refers to prejudice against individuals who do not measure up to set standards of physical beauty (often targeting overweight, undersized, or dark-skinned people)?',
    acceptedAnswers: ['looksism', 'lookism'],
    canonicalAnswer: 'Looksism',
    explanation:
      'Module 3 Lesson 4 defines "Looksism" (Nario-Galace, 2003) as prejudice against people who do not conform to set standards of physical beauty.',
  },
  {
    id: 'q-da-18',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Discrimination Law',
    prompt:
      'What acronym stands for the international human rights treaty cited in Module 3 Lesson 4 meaning "Convention on the Elimination of All Forms of Discrimination Against Women"?',
    acceptedAnswers: ['cedaw'],
    canonicalAnswer: 'CEDAW',
    explanation:
      'CEDAW (Convention on the Elimination of All Forms of Discrimination Against Women) is highlighted alongside the Discrimination Act of 1991.',
  },
  {
    id: 'q-da-19',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao Demographics',
    prompt:
      'What collective three-group term describes Mindanao’s diverse population of 13 Moro groups, 18 Lumad groups, and 9+ migrant ethnic groups?',
    acceptedAnswers: ['tri-people', 'tri people', 'tripeople'],
    canonicalAnswer: 'Tri-people',
    explanation:
      'Mindanao’s roughly 20 million inhabitants are widely referred to in peace education as the "tri-people" (Moro, Lumad, and migrant settlers).',
  },
  {
    id: 'q-da-20',
    moduleId: 4,
    lessonId: 'm4-l3',
    type: 'direct',
    topic: 'Empathetic Listening',
    prompt:
      'According to Schilling (2012) in Lesson 3, when listening empathetically a listener uses the whole body and six faculties: ears, eyes, mind, heart, sense of touch, and what sixth faculty?',
    acceptedAnswers: ['imagination'],
    canonicalAnswer: 'Imagination',
    explanation:
      'Lesson 3 states empathetic listeners observe with every sense—ears, eyes, mind, heart, sense of touch, and imagination.',
  },
  {
    id: 'q-da-21',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Mindanao Traditional Terms',
    prompt:
      'In Maranao/Bangsamoro society, wounded clan pride or honor—known by what single indigenous term—often fuels Rido feuds if not healed respectfully?',
    acceptedAnswers: ['maratabat'],
    canonicalAnswer: 'Maratabat',
    explanation:
      'Maratabat (clan honor/pride and social prestige) is a central cultural concept in understanding and respectfully settling Maranao Rido disputes.',
  },
  {
    id: 'q-da-22',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'direct',
    topic: 'Miall’s 5 Transformers',
    prompt:
      'Which of Hugh Miall’s five transformers specifically shifts conflict relationships from asymmetric to symmetric power and transforms "markets of violence"?',
    acceptedAnswers: ['structure', 'structure transformation', 'structure transformations'],
    canonicalAnswer: 'Structure transformations',
    explanation:
      'Structure transformations (long-term, state/society level) alter power balances from asymmetric to symmetric and dismantle markets of violence.',
  },
  // =========================================================================
  // EXPANDED IDENTIFICATION BANK (58 Additional Items across Modules 3, 4 & 5)
  // =========================================================================
  {
    id: 'q-da-23',
    moduleId: 3,
    lessonId: 'm3-l1',
    type: 'direct',
    topic: 'Definitions of Conflict',
    prompt:
      'Which theorist (1969) defined conflict as "a dynamic process in which structure, attitudes, and behaviors are constantly changing and influencing one another"?',
    acceptedAnswers: ['johan galtung', 'galtung'],
    canonicalAnswer: 'Johan Galtung (1969)',
    explanation:
      'Johan Galtung (1969) emphasized the dynamic interplay among structure, attitudes, and behaviors.',
  },
  {
    id: 'q-da-24',
    moduleId: 3,
    lessonId: 'm3-l1',
    type: 'direct',
    topic: 'Definitions of Conflict',
    prompt:
      'Which scholar (1973) defined conflict as taking place "whenever incompatible activities occur" where one party interferes, disrupts, or obstructs another?',
    acceptedAnswers: ['morton deutsch', 'deutsch'],
    canonicalAnswer: 'Morton Deutsch (1973)',
    explanation:
      'Morton Deutsch (1973) highlighted incompatibility, interference, and reduced action effectiveness.',
  },
  {
    id: 'q-da-25',
    moduleId: 3,
    lessonId: 'm3-l1',
    type: 'direct',
    topic: 'Definitions of Conflict',
    prompt:
      'Who (1985) identified the threefold factors underlying conflict as interdependence, differences in goals, and differences in perceptions?',
    acceptedAnswers: ['james a wall', 'james wall', 'wall'],
    canonicalAnswer: 'James A. Wall (1985)',
    explanation:
      'James A. Wall (1985) identified interdependence, goal differences, and perception differences as conflict drivers.',
  },
  {
    id: 'q-da-26',
    moduleId: 3,
    lessonId: 'm3-l1',
    type: 'direct',
    topic: 'Definitions of Conflict',
    prompt:
      'Which pair of scholars (1986) defined conflict as "a perceived divergence of interest, or a belief that the parties’ current aspirations cannot be achieved simultaneously"?',
    acceptedAnswers: ['pruitt and rubin', 'dean pruitt and jeffrey rubin', 'pruitt rubin'],
    canonicalAnswer: 'Dean Pruitt & Jeffrey Rubin (1986)',
    explanation:
      'Pruitt & Rubin (1986) centered their definition on perceived divergence of interests, aspirations, and beliefs.',
  },
  {
    id: 'q-da-27',
    moduleId: 3,
    lessonId: 'm3-l1',
    type: 'direct',
    topic: 'Definitions of Conflict',
    prompt:
      'Which theorist (1994) defined conflict as an interaction where at least one actor senses incompatibilities in thinking, imagination, perception, or feeling?',
    acceptedAnswers: ['friedrich glasl', 'glasl'],
    canonicalAnswer: 'Friedrich Glasl (1994)',
    explanation:
      'Friedrich Glasl (1994) highlighted interaction, incompatibility, and impairment sensed by at least one actor.',
  },
  {
    id: 'q-da-28',
    moduleId: 3,
    lessonId: 'm3-l1',
    type: 'direct',
    topic: 'Definitions of Conflict',
    prompt:
      'Who (1991) defined conflicts as "communicative interactions amongst people who are interdependent and who perceive that their interests are incompatible, inconsistent, or in tension"?',
    acceptedAnswers: ['charles conrad', 'conrad'],
    canonicalAnswer: 'Charles Conrad (1991)',
    explanation:
      'Charles Conrad (1991) focused on communication, interdependence, and tension.',
  },
  {
    id: 'q-da-29',
    moduleId: 3,
    lessonId: 'm3-l2',
    type: 'direct',
    topic: 'Conflict vs. Violence',
    prompt:
      'In Christine (2016), what two-word phrase describes constructive conflict rooted in self-confidence and unconditional respect for the other person’s intrinsic worth?',
    acceptedAnswers: ['creation with'],
    canonicalAnswer: 'Creation with',
    explanation:
      'Christine (2016) contrasts constructive conflict as "creation with" against violence as "control over" or "power over."',
  },
  {
    id: 'q-da-30',
    moduleId: 3,
    lessonId: 'm3-l2',
    type: 'direct',
    topic: 'Conflict vs. Violence',
    prompt:
      'In Christine (2016), what two-word phrase characterizes violence ("do this or else"), which rejects another person’s individual sovereignty?',
    acceptedAnswers: ['power over', 'control over'],
    canonicalAnswer: 'Power over (or Control over)',
    explanation:
      'Violence operates as "control over" or "power over," breaking trust and demeaning human autonomy.',
  },
  {
    id: 'q-da-31',
    moduleId: 3,
    lessonId: 'm3-l2',
    type: 'direct',
    topic: 'Benefits of Conflict',
    prompt:
      'Which of Sherrie Campbell’s ten benefits of conflict refers to the capacity to speak our truth clearly while remaining engaged with people who believe differently?',
    acceptedAnswers: ['differentiation', 'differentiate ourselves', 'allows us to differentiate ourselves'],
    canonicalAnswer: 'Differentiation',
    explanation:
      'Campbell’s Benefit #10 is Differentiation—standing firm on your truth while staying connected rather than withdrawing.',
  },
  {
    id: 'q-da-32',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'direct',
    topic: 'Levels of Conflict',
    prompt:
      'What level of conflict occurs WITHIN a single family, committee, team, or organization (rather than between two separate organizations)?',
    acceptedAnswers: ['intragroup', 'intragroup conflict'],
    canonicalAnswer: 'Intragroup conflict',
    explanation:
      'Intragroup conflict occurs inside one group; Intergroup conflict occurs between two or more distinct groups.',
  },
  {
    id: 'q-da-33',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'direct',
    topic: 'Intrapersonal Conflict',
    prompt:
      'Name the intrapersonal conflict dilemma where an individual must choose among alternatives that EACH yield a positive outcome.',
    acceptedAnswers: ['approach-approach', 'approach approach', 'approach-approach conflict'],
    canonicalAnswer: 'Approach–Approach conflict',
    explanation:
      'Approach–Approach conflict requires choosing between two or more equally attractive positive options.',
  },
  {
    id: 'q-da-34',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'direct',
    topic: 'Intrapersonal Conflict',
    prompt:
      'Name the intrapersonal conflict dilemma where an individual must decide whether to pursue a single option that has BOTH positive and negative outcomes.',
    acceptedAnswers: ['approach-avoidance', 'approach avoidance', 'approach-avoidance conflict'],
    canonicalAnswer: 'Approach–Avoidance conflict',
    explanation:
      'Approach–Avoidance conflict arises from a single goal that combines both appealing rewards and painful costs.',
  },
  {
    id: 'q-da-35',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'direct',
    topic: 'Interpersonal Power',
    prompt:
      'Under Hellriegel & Slocum (2010), which source of interpersonal power stems from a manager’s formal position or rank in an organization?',
    acceptedAnswers: ['legitimate power', 'legitimate'],
    canonicalAnswer: 'Legitimate power',
    explanation:
      'Legitimate power derives from formal authority or organizational title.',
  },
  {
    id: 'q-da-36',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'direct',
    topic: 'Interpersonal Power',
    prompt:
      'Which source of interpersonal power arises from an individual’s recognized competencies, talents, or specialized knowledge?',
    acceptedAnswers: ['expert power', 'expert'],
    canonicalAnswer: 'Expert power',
    explanation:
      'Expert power relies on specialized knowledge, skill, or technical competence.',
  },
  {
    id: 'q-da-37',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'direct',
    topic: 'Interpersonal Power',
    prompt:
      'Which source of interpersonal power comes from being respected, admired, or liked by others?',
    acceptedAnswers: ['referent power', 'referent'],
    canonicalAnswer: 'Referent power',
    explanation:
      'Referent power influences others through admiration, personal character, and trust.',
  },
  {
    id: 'q-da-38',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'direct',
    topic: 'Interpersonal Power',
    prompt:
      'Which source of interpersonal power relies on the ability to punish or threaten others into compliance?',
    acceptedAnswers: ['coercive power', 'coercive'],
    canonicalAnswer: 'Coercive power',
    explanation:
      'Coercive power influences behavior through fear, sanctions, or punishment.',
  },
  {
    id: 'q-da-39',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Stereotypes',
    prompt:
      'What cognitive term does Blum (2004) define as a false or misleading generalization about a group based on incomplete knowledge and largely immune to counter-evidence?',
    acceptedAnswers: ['stereotype', 'stereotypes'],
    canonicalAnswer: 'Stereotype',
    explanation:
      'Blum (2004) defines a stereotype as a rigid, misleading generalization resistant to counter-evidence.',
  },
  {
    id: 'q-da-40',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Prejudice',
    prompt:
      'What affective concept does Gordon Allport (1958) define as a negative feeling or attitude toward a person or group lacking basis in experience or reason?',
    acceptedAnswers: ['prejudice'],
    canonicalAnswer: 'Prejudice',
    explanation:
      'Allport (1958) defines prejudice as an unfounded negative feeling or attitude toward a person or group.',
  },
  {
    id: 'q-da-41',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Types of Prejudice',
    prompt:
      'In Lott (1995), what specific type of prejudice involves distancing from and perceiving economically poor people as "the other"?',
    acceptedAnswers: ['classism'],
    canonicalAnswer: 'Classism',
    explanation:
      'Classism (Lott, 1995) distances from and looks down upon people living in poverty.',
  },
  {
    id: 'q-da-42',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Types of Prejudice',
    prompt:
      'According to Chen-Hayes, Chen & Athar, what term names negative attitudes held by dominant language groups against non-dominant language groups?',
    acceptedAnswers: ['linguicism'],
    canonicalAnswer: 'Linguicism',
    explanation:
      'Linguicism targets speakers of non-dominant languages or regional accents.',
  },
  {
    id: 'q-da-43',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Types of Prejudice',
    prompt:
      'According to McGinnis & Oehlberg (1991), what system of attitudes, actions, and institutional structures subordinates women on the basis of sex?',
    acceptedAnswers: ['sexism'],
    canonicalAnswer: 'Sexism',
    explanation:
      'Sexism subordinates women through personal attitudes, actions, and institutional structures.',
  },
  {
    id: 'q-da-44',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Discrimination',
    prompt:
      'What behavioral concept does Franzoi (1986) define as negative actions toward a social group manifested in avoidance, aversion, or violence?',
    acceptedAnswers: ['discrimination'],
    canonicalAnswer: 'Discrimination',
    explanation:
      'Discrimination turns internal stereotypes and prejudices into overt harmful or exclusionary actions.',
  },
  {
    id: 'q-da-45',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Types of Oppression',
    prompt:
      'Under Iris Marion Young’s five types of oppression, which form occurs when the ruling group establishes its own culture, religion, and language as the society-wide norm?',
    acceptedAnswers: ['cultural imperialism'],
    canonicalAnswer: 'Cultural Imperialism',
    explanation:
      'Cultural Imperialism universalizes dominant-group norms and marks minority cultures as inferior or invisible.',
  },
  {
    id: 'q-da-46',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Types of Oppression',
    prompt:
      'Under Iris Marion Young’s five types of oppression, which form uses people’s labor to produce profit while failing to compensate them fairly?',
    acceptedAnswers: ['exploitation'],
    canonicalAnswer: 'Exploitation',
    explanation:
      'Exploitation extracts unfair profit from workers’ labor without fair compensation.',
  },
  {
    id: 'q-da-47',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Types of Oppression',
    prompt:
      'Under Iris Marion Young’s five types of oppression, which form keeps dominated groups taking orders without authority, capacity development, or decision-making voice?',
    acceptedAnswers: ['powerlessness'],
    canonicalAnswer: 'Powerlessness',
    explanation:
      'Powerlessness confines groups to taking orders while denying participation, autonomy, and decision-making power.',
  },
  {
    id: 'q-da-48',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Types of Oppression',
    prompt:
      'What irrational fear of the foreign or strange frequently fuels hate crimes and the "Violence" face of oppression?',
    acceptedAnswers: ['xenophobia'],
    canonicalAnswer: 'Xenophobia',
    explanation:
      'Xenophobia—fear or hatred of foreigners/strangers—underlies violent oppression against immigrants and minorities.',
  },
  {
    id: 'q-da-49',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Nonviolent Direct Action',
    prompt:
      'Exactly how many methods of nonviolent action did Gene Sharp (2005) compile across protest, noncooperation, and intervention?',
    acceptedAnswers: ['198', '198 methods'],
    canonicalAnswer: '198 methods',
    explanation:
      'Gene Sharp documented 198 methods of nonviolent direct action across three broad tactical categories.',
  },
  {
    id: 'q-da-50',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Nonviolent Change Mechanisms',
    prompt:
      'In Gene Sharp’s four mechanisms of nonviolent change, which mechanism happens when an opponent’s power structure collapses completely?',
    acceptedAnswers: ['disintegration'],
    canonicalAnswer: 'Disintegration',
    explanation:
      'Disintegration goes beyond coercion by dissolving the ruler’s power apparatus altogether.',
  },
  {
    id: 'q-da-51',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Nonviolent Change Mechanisms',
    prompt:
      'In Gene Sharp’s four mechanisms of nonviolent change, which mechanism occurs when the opponent is genuinely persuaded in heart and mind to adopt the actionists’ view?',
    acceptedAnswers: ['conversion'],
    canonicalAnswer: 'Conversion',
    explanation:
      'Conversion changes the opponent’s inner beliefs—unlike Accommodation (pragmatic concession) or Nonviolent Coercion.',
  },
  {
    id: 'q-da-52',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Tolerance Education',
    prompt:
      'Which UN organization (1995) defined Tolerance as "respect, acceptance, and appreciation of our rich cultural diversity"?',
    acceptedAnswers: ['unesco'],
    canonicalAnswer: 'UNESCO (1995)',
    explanation:
      'UNESCO’s 1995 Declaration of Principles on Tolerance defines tolerance as active respect and appreciation of diversity.',
  },
  {
    id: 'q-da-53',
    moduleId: 3,
    lessonId: 'm3-l6',
    type: 'direct',
    topic: 'Conflict Tree Analysis',
    prompt:
      'In Conflict Tree Analysis, which part of the tree symbolizes the "manifest issue" or central topic that disputing parties openly talk about and contest?',
    acceptedAnswers: ['trunk', 'the trunk'],
    canonicalAnswer: 'Trunk',
    explanation:
      'Roots = structural causes; Trunk = manifest core issue/topic; Branches & Leaves = dynamic factors/effects.',
  },
  {
    id: 'q-da-54',
    moduleId: 3,
    lessonId: 'm3-l6',
    type: 'direct',
    topic: 'Conflict Tree Analysis',
    prompt:
      'In Conflict Tree Analysis, which part of the tree represents fast-moving "dynamic factors" such as communication style, fear, and escalation?',
    acceptedAnswers: ['branches', 'leaves', 'branches and leaves', 'branches & leaves'],
    canonicalAnswer: 'Branches and Leaves',
    explanation:
      'Branches and leaves move quickly in the wind—symbolizing fast-changing dynamic effects and escalation.',
  },
  {
    id: 'q-da-55',
    moduleId: 3,
    lessonId: 'm3-l6',
    type: 'direct',
    topic: 'Conflict Tree Analysis',
    prompt:
      'During Step 5 of a Conflict Tree workshop, participants draw what animal symbols to show where their own peacebuilding efforts are working on the tree?',
    acceptedAnswers: ['bird or worm', 'a bird or a worm', 'bird', 'worm', 'bird and worm'],
    canonicalAnswer: 'A bird or a worm',
    explanation:
      'In Step 5, participants draw a bird or a worm to represent their own conflict transformation work next to target factors.',
  },
  {
    id: 'q-da-56',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao History',
    prompt:
      'Established around 1450 before Spanish colonization, which was the earliest major Islamic sultanate in Southern Philippines?',
    acceptedAnswers: ['sultanate of sulu', 'sulu sultanate', 'sulu'],
    canonicalAnswer: 'Sultanate of Sulu',
    explanation:
      'The Sultanate of Sulu was established around 1450, followed later by Maguindanao and Buayan.',
  },
  {
    id: 'q-da-57',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao Peace Accords',
    prompt:
      'What historic December 23, 1976 agreement signed between the Marcos government and the MNLF envisioned autonomy in 13 provinces and 9 cities?',
    acceptedAnswers: ['tripoli agreement', '1976 tripoli agreement'],
    canonicalAnswer: 'Tripoli Agreement (1976)',
    explanation:
      'The 1976 Tripoli Agreement envisioned an autonomous region across 13 provinces and 9 cities under MNLF talks.',
  },
  {
    id: 'q-da-58',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao Peace Accords',
    prompt:
      'What August 1, 1989 law signed under President Corazon Aquino served as the Organic Act creating the Autonomous Region in Muslim Mindanao (ARMM)?',
    acceptedAnswers: ['ra 6734', 'republic act 6734', 'ra6734'],
    canonicalAnswer: 'RA 6734 (Republic Act No. 6734)',
    explanation:
      'RA 6734 established ARMM, joined initially by four provinces (Lanao del Sur, Maguindanao, Sulu, and Tawi-Tawi).',
  },
  {
    id: 'q-da-59',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao Peace Accords',
    prompt:
      'What council (acronym or full name) was created by President Fidel V. Ramos’s 1996 Final Peace Agreement with the MNLF?',
    acceptedAnswers: ['spcpd', 'southern philippines council for peace and development'],
    canonicalAnswer: 'SPCPD (Southern Philippines Council for Peace and Development)',
    explanation:
      'The September 2, 1996 Final Peace Agreement created the SPCPD to oversee peace and development across 14 provinces and 9 cities.',
  },
  {
    id: 'q-da-60',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao Peace Accords',
    prompt:
      'What 2008 draft accord with the MILF was halted before signing when the Philippine Supreme Court issued a Temporary Restraining Order (TRO)?',
    acceptedAnswers: ['moa-ad', 'moa ad', 'memorandum of agreement on ancestral domain'],
    canonicalAnswer: 'MOA-AD (Memorandum of Agreement on Ancestral Domain)',
    explanation:
      'The 2008 MOA-AD was stopped by a Supreme Court TRO, triggering renewed fighting in Lanao provinces.',
  },
  {
    id: 'q-da-61',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao Peace Accords',
    prompt:
      'What 2014 final political and normalization agreement between the Philippine Government and the MILF was signed under President Benigno Aquino III?',
    acceptedAnswers: ['cab', 'comprehensive agreement on the bangsamoro'],
    canonicalAnswer: 'CAB (Comprehensive Agreement on the Bangsamoro)',
    explanation:
      'The 2014 CAB set the roadmap that was later enacted into law by RA 11054 (Bangsamoro Organic Law) in 2018.',
  },
  {
    id: 'q-da-62',
    moduleId: 3,
    lessonId: 'm3-l8',
    type: 'direct',
    topic: 'Galtung Violence Triangle',
    prompt:
      'In Johan Galtung’s Violence Triangle, which dimension consists of aspects of culture (religion, flags, ideology, customs) used to justify or legitimate violence?',
    acceptedAnswers: ['cultural violence', 'cultural'],
    canonicalAnswer: 'Cultural violence',
    explanation:
      'Cultural violence legitimizes direct and structural violence—though Galtung insists there are no inherently "violent cultures."',
  },
  {
    id: 'q-da-63',
    moduleId: 3,
    lessonId: 'm3-l8',
    type: 'direct',
    topic: 'Galtung Violence Triangle',
    prompt:
      'In Johan Galtung’s Violence Triangle, which dimension refers to visible, intentional acts of harm with a clear offender and victim (such as assault or war)?',
    acceptedAnswers: ['direct violence', 'personal violence', 'direct / personal violence', 'direct'],
    canonicalAnswer: 'Direct (or Personal) violence',
    explanation:
      'Direct/Personal violence features an identifiable actor inflicting physical or psychological injury directly on victims.',
  },
  {
    id: 'q-da-64',
    moduleId: 3,
    lessonId: 'm3-l8',
    type: 'direct',
    topic: 'Violence Typology',
    prompt:
      'In Toh Swee-Hin & Virginia Cawagas’s conceptual map, which form of violence spans all four levels and covers overconsumption, pollution, and nuclear radiation?',
    acceptedAnswers: ['ecological violence', 'ecological'],
    canonicalAnswer: 'Ecological violence',
    explanation:
      'Ecological violence harms ecosystems and human life locally through pollution/overconsumption and globally via chemical, biological, and nuclear weapons.',
  },
  {
    id: 'q-da-65',
    moduleId: 3,
    lessonId: 'm3-l9',
    type: 'direct',
    topic: 'Terrorism & Extremism',
    prompt:
      'What 2004 UN Security Council Resolution establishes the three cumulative criteria (Intent, Purpose, Specific Conduct) defining terrorism?',
    acceptedAnswers: ['unsc resolution 1566', 'resolution 1566', 'unsc res 1566', '1566'],
    canonicalAnswer: 'UNSC Resolution 1566 (2004)',
    explanation:
      'UNSC Res. 1566 (2004) specifies Intent against civilians, Purpose to provoke terror or coerce authorities, and Conduct under international conventions.',
  },
  {
    id: 'q-da-66',
    moduleId: 3,
    lessonId: 'm3-l9',
    type: 'direct',
    topic: 'Drivers of Radicalization',
    prompt:
      'In radicalization analysis, what factor group covers positive incentives offered by extremist groups such as stipends, housing, adventure, and "a place to belong"?',
    acceptedAnswers: ['pull factors', 'pull factor', 'pull'],
    canonicalAnswer: 'Pull factors',
    explanation:
      'Pull factors attract recruits through group rewards and belonging, whereas Push factors stem from grievances and Contextual factors from state fragility.',
  },
  {
    id: 'q-da-67',
    moduleId: 3,
    lessonId: 'm3-l9',
    type: 'direct',
    topic: 'Drivers of Radicalization',
    prompt:
      'In radicalization analysis, what factor group consists of underlying grievances such as marginalization, discrimination, inequality, and denial of civil liberties?',
    acceptedAnswers: ['push factors', 'push factor', 'push'],
    canonicalAnswer: 'Push factors',
    explanation:
      'Push factors are structural and personal grievances that push vulnerable individuals away from trust in society.',
  },
  {
    id: 'q-da-68',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'direct',
    topic: 'Thomas-Kilmann Styles',
    prompt:
      'Which Thomas-Kilmann conflict response mode combines HIGH assertiveness and HIGH cooperativeness ("I win, you win")?',
    acceptedAnswers: ['collaboration', 'collaborating', 'cooperation'],
    canonicalAnswer: 'Collaboration (or Cooperation)',
    explanation:
      'Collaboration maximizes both own-goal assertiveness and concern for the other party’s needs for an integrative Win–Win solution.',
  },
  {
    id: 'q-da-69',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'direct',
    topic: 'Thomas-Kilmann Styles',
    prompt:
      'Which Thomas-Kilmann conflict response mode combines HIGH assertiveness with LOW cooperativeness ("I win, you lose")?',
    acceptedAnswers: ['competition', 'competing', 'confrontation', 'domination'],
    canonicalAnswer: 'Competition (Confrontation / Domination)',
    explanation:
      'Competition ("I win, you lose") pushes hard for one’s own goals at the expense of the relationship.',
  },
  {
    id: 'q-da-70',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'direct',
    topic: 'Thomas-Kilmann Styles',
    prompt:
      'Which Thomas-Kilmann conflict response mode occupies the middle position (moderate assertiveness and moderate cooperativeness), trading concessions to split the difference?',
    acceptedAnswers: ['compromise', 'compromising'],
    canonicalAnswer: 'Compromise',
    explanation:
      'Compromise seeks an expedient middle ground ("You lose, I lose" / "Both win and lose something").',
  },
  {
    id: 'q-da-71',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'direct',
    topic: 'Thomas-Kilmann Styles',
    prompt:
      'Which Thomas-Kilmann conflict response mode is unassertive and uncooperative ("Do nothing" / "movement away")?',
    acceptedAnswers: ['avoidance', 'avoiding'],
    canonicalAnswer: 'Avoidance',
    explanation:
      'Avoidance withdraws from or postpones addressing the conflict—useful for cooling down angry encounters, though harmful if prolonged.',
  },
  {
    id: 'q-da-72',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'direct',
    topic: 'Effective Communication',
    prompt:
      'In Schilling’s (2012) third guideline for effective communication, what first-person singular phrasing lets speakers express feelings and needs honestly without blaming others?',
    acceptedAnswers: ['i messages', 'i message', 'i-messages', 'i-message'],
    canonicalAnswer: '"I" messages',
    explanation:
      'Conveying "I" messages ("I feel… when…") owns personal feelings authentically instead of attacking with "You" statements.',
  },
  {
    id: 'q-da-73',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'direct',
    topic: 'Dialogue',
    prompt:
      'In Schilling’s (2012) sixth communication guideline, speakers should state ____ rather than demands because they leave the listener free to respond voluntarily.',
    acceptedAnswers: ['wishes', 'wish'],
    canonicalAnswer: 'Wishes',
    explanation:
      'Stating wishes respects the listener’s autonomy, whereas demands are coercive and imply punishment.',
  },
  {
    id: 'q-da-74',
    moduleId: 4,
    lessonId: 'm4-l4',
    type: 'direct',
    topic: 'Negotiation Forms',
    prompt:
      'Which form of negotiation expands creative options beyond scarce disputed resources so both parties gain mutually?',
    acceptedAnswers: ['integrative', 'integrative negotiation'],
    canonicalAnswer: 'Integrative Negotiation',
    explanation:
      'Integrative negotiation goes beyond dividing a fixed pie to craft mutually gainful Win–Win agreements.',
  },
  {
    id: 'q-da-75',
    moduleId: 4,
    lessonId: 'm4-l4',
    type: 'direct',
    topic: 'Principled Negotiation',
    prompt:
      'Which pair of scholars (1983) authored the landmark Principled Negotiation approach cited alongside Gotanes & Brilharet (1997)?',
    acceptedAnswers: ['fisher and ury', 'fisher ury', 'roger fisher and william ury'],
    canonicalAnswer: 'Fisher & Ury (1983)',
    explanation:
      'Fisher & Ury (1983) pioneered Principled Negotiation, focusing on interests rather than rigid positions.',
  },
  {
    id: 'q-da-76',
    moduleId: 4,
    lessonId: 'm4-l4',
    type: 'direct',
    topic: 'Hybrid ADR',
    prompt:
      'What hybrid conflict resolution procedure begins with voluntary mediation, while authorizing the neutral third party to issue a binding decision if mediation fails?',
    acceptedAnswers: ['med-arb', 'med arb', 'mediation-arbitration', 'mediation arbitration'],
    canonicalAnswer: 'Med-Arb (Mediation–Arbitration)',
    explanation:
      'Med-Arb combines cooperative mediation first with guaranteed finality through fallback arbitration.',
  },
  {
    id: 'q-da-77',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Mindanao Customary ADR',
    prompt:
      'What is the Maranao/Bangsamoro term for protracted retaliatory clan feuds over land, politics, killings, or wounded honor?',
    acceptedAnswers: ['rido'],
    canonicalAnswer: 'Rido',
    explanation:
      'Rido refers to protracted inter-family or inter-clan feuds settled restoratively through elders, Salsilah, Kandori, and Hiyas.',
  },
  {
    id: 'q-da-78',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Mindanao Customary ADR',
    prompt:
      'What traditional Maranao genealogical/pedigree tracing method identifies respected shared relatives to mediate clan conflicts?',
    acceptedAnswers: ['salsilah', 'tarsila'],
    canonicalAnswer: 'Salsilah',
    explanation:
      'Salsilah traces ancestral lineage so respected common kin can remind feuding parties of their shared blood and mediate peace.',
  },
  {
    id: 'q-da-79',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Mindanao Customary ADR',
    prompt:
      'What is the grand public thanksgiving celebration witnessed by LGU leaders, military officials, and both families to seal a Rido settlement?',
    acceptedAnswers: ['kandori', 'kanduli'],
    canonicalAnswer: 'Kandori (or Kanduli)',
    explanation:
      'Kandori is the public thanksgiving feast sealing reconciliation and communal accountability after settlement terms are agreed.',
  },
  {
    id: 'q-da-80',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Mindanao Customary ADR',
    prompt:
      'In Salsilah kinship vocabulary, what single Maranao term translates to "nationhood" or shared peoplehood?',
    acceptedAnswers: ['bangsa'],
    canonicalAnswer: 'Bangsa',
    explanation:
      'In Salsilah terminology, Bangsa means nationhood; Katotonganaya means relatives by affinity/consanguinity; Kapakatotompoktompok means relationship.',
  },
  {
    id: 'q-da-81',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'direct',
    topic: 'Lederach’s Metaphor',
    prompt:
      'In John Paul Lederach’s journey metaphor, which body part symbolizes relationships as the invisible sea beneath surface waves of conflict?',
    acceptedAnswers: ['heart', 'the heart'],
    canonicalAnswer: 'Heart',
    explanation:
      'Heart focuses on relationships ("ebb and flow" and "life-giving opportunities") as the deep sea beneath surface conflict waves.',
  },
  {
    id: 'q-da-82',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'direct',
    topic: 'Lederach’s Metaphor',
    prompt:
      'In John Paul Lederach’s journey metaphor, which body part represents conceptual framing—how we envision and respond positively to conflict?',
    acceptedAnswers: ['head', 'the head'],
    canonicalAnswer: 'Head',
    explanation:
      'Head represents conceptual vision ("envision and respond"), viewing conflict positively as carrying creative potential.',
  },
  {
    id: 'q-da-83',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'direct',
    topic: 'Miall’s Expanded Triangle',
    prompt:
      'Which peace scholar (2004) expanded Galtung’s ABC triangle by linking Contradiction to Context, Attitude to Memory, and Behavior to Relation?',
    acceptedAnswers: ['hugh miall', 'miall'],
    canonicalAnswer: 'Hugh Miall (2004)',
    explanation:
      'Hugh Miall (2004) expanded Galtung’s triangle into Context, Memory, and Relation and proposed five Transformers of conflict.',
  },
  {
    id: 'q-da-84',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'direct',
    topic: 'Miall’s 5 Transformers',
    prompt:
      'Which of Hugh Miall’s five transformers involves changes of perspective, heart, will, and gestures of conciliation at the individual level?',
    acceptedAnswers: ['personal', 'personal transformation', 'personal transformations', 'elite', 'personal/elite', 'personal / elite transformations'],
    canonicalAnswer: 'Personal / Elite transformations',
    explanation:
      'Personal/Elite transformations cover shifts in perspective, heart, will, and personal gestures of conciliation.',
  },
  {
    id: 'q-da-85',
    moduleId: 5,
    lessonId: 'm5-l2',
    type: 'direct',
    topic: 'Healing Strategies',
    prompt:
      'Which of the four healing strategies in Module 5 Lesson 2 specifically includes leaning on family support, consulting an expert, and reading inspirational books?',
    acceptedAnswers: ['mind others'],
    canonicalAnswer: 'Mind Others',
    explanation:
      'Strategy 2 ("Mind Others") encourages seeking supportive confidants, family groups, counselors/experts, and uplifting stories.',
  },
  {
    id: 'q-da-86',
    moduleId: 5,
    lessonId: 'm5-l2',
    type: 'direct',
    topic: 'Healing Strategies',
    prompt:
      'Which of the four healing strategies in Module 5 Lesson 2 requires actively "undoing the things that destroy a relationship" and widening your perspective?',
    acceptedAnswers: ['move on'],
    canonicalAnswer: 'Move On',
    explanation:
      'Strategy 4 ("Move On") centers on undoing destructive habits, affirming life’s vulnerability, inspiring others, and widening perspective.',
  },
  {
    id: 'q-da-87',
    moduleId: 5,
    lessonId: 'm5-l3',
    type: 'direct',
    topic: 'Closure',
    prompt:
      'Literally meaning "the end" of conflict, what final stage of conflict transformation signifies readiness for a deeper relationship and celebration of a brand new, better self?',
    acceptedAnswers: ['closure'],
    canonicalAnswer: 'Closure',
    explanation:
      'Module 5 Lesson 3 defines Closure as literally "the end" of conflict, welcoming relational renewal and a better self.',
  },
  {
    id: 'q-m3-25',
    moduleId: 3,
    lessonId: 'm3-l6',
    type: 'mcq',
    topic: 'Conflict Tree Visual Sample',
    prompt:
      'In the sample Conflict Tree diagram on page 130 of the module, what issue sits on the TRUNK as the Core Problem fed by roots such as "Unjust Law" and "Corrupt political leaders"?',
    options: [
      'Violent Extremism',
      'ETHNIC ALIENATION',
      'Religious Intolerance',
      'Cultural Imperialism',
    ],
    correctIndex: 1,
    explanation:
      'The Module 3 Lesson 6 Conflict Tree illustration (p. 130) places ETHNIC ALIENATION on the Trunk (Core Problem), growing from roots like Corrupt political leaders, Unequal development, and Unjust Law, and producing effects such as fear, unfair representation, looting, hatred & suspicion, and killing.',
  },
  {
    id: 'q-m4-13',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'mcq',
    topic: 'Debate vs. Dialogue',
    prompt:
      'According to the Debate vs. Dialogue comparison table on page 158, how does Dialogue differ from Debate when listening to another party?',
    options: [
      'Dialogue listens to spot flaws, whereas debate seeks mutual ground',
      'Dialogue seeks a majority vote, whereas debate avoids taking stands',
      'Dialogue defends fixed truths, whereas debate asks open questions',
      'Dialogue listens to understand, whereas debate listens to find flaws',
    ],
    correctIndex: 3,
    explanation:
      'Page 158 contrasts Debate ("listening to find flaws and counterarguments," "seeking a vote or ratification") with Dialogue ("listening to understand," "revealing assumptions for reevaluation," and "discovering options, not seeking closures").',
  },
  {
    id: 'q-m4-14',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'mcq',
    topic: 'Traditional Mindanao ADR',
    prompt:
      'In Steps a–h of Traditional Mindanao Conflict Resolution (Taritib and Ijmah), what two steps occur FIRST before determining the settlement process (Step c)?',
    options: [
      'a. Kandori feast and b. Payment of Hiyas',
      'a. Counseling and b. Writing of Agreement',
      'a. Conflict Mapping and b. Appointing a Mediator',
      'a. Court Filing and b. Plebiscite Ratification',
    ],
    correctIndex: 2,
    explanation:
      'Pages 167–168 specify Step a (Conflict Mapping) and Step b (Identification/appointment of Mediator—respected common close relative, Ulama, or Panorogonan) before Step c (Determination of Process).',
  },
  {
    id: 'q-m5-9',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'mcq',
    topic: 'Miall Figure 1 Diagram',
    prompt:
      'In Hugh Miall’s Conflict Transformation diagram (Figure 1, p. 179), which three destabilizing forces act as external TRIGGERS pushing the conflict system toward escalation?',
    options: [
      'Track I, Track II, and Track III peace initiatives',
      'Development, governance, and local cultural institutions',
      'Arms sales, diasporas, and regional conflict overspill',
      'Individual changes of heart, will, and perspective',
    ],
    correctIndex: 2,
    explanation:
      'Figure 1 (p. 179) places arms sales, diasporas, and overspill of regional conflicts on the right as external Triggers, balanced on the left by Track I, Track II, and Track III Transformers.',
  },
  {
    id: 'q-da-88',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao Historical Treaties',
    prompt:
      'In the Mindanao historical conflict table (p. 133), what December 10, 1898 treaty ceded sovereignty of the Philippines (including Moroland) from Spain to the United States?',
    acceptedAnswers: ['treaty of paris', '1898 treaty of paris'],
    canonicalAnswer: 'Treaty of Paris (December 10, 1898)',
    explanation:
      'The December 10, 1898 Treaty of Paris transferred Philippine sovereignty from Spain to the United States, ushering in the American colonial regime in Mindanao.',
  },
  {
    id: 'q-da-89',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'direct',
    topic: 'Three Steps to Dialogue',
    prompt:
      'Name the FIRST step of the "Three (3) Steps to Dialogue" infographic (p. 158) before "Meet the Other" and "See What We Can Do Together."',
    acceptedAnswers: ['know where you stand', '1. know where you stand'],
    canonicalAnswer: 'Know Where You Stand',
    explanation:
      'Page 158 maps the Three Steps to Dialogue as: (1) Know Where You Stand (Vision, Goals, Values, Situation) → (2) Meet the Other → (3) See What We Can Do Together.',
  },
  {
    id: 'q-da-90',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Traditional Mindanao Leaders',
    prompt:
      'In Taritib and Ijmah conflict resolution (p. 167), what Maranao term refers to a group of traditional leaders (such as Sultan, Datu, or Bai-a labi) who may act as mediator alongside an Ulama?',
    acceptedAnswers: ['panorogonan'],
    canonicalAnswer: 'Panorogonan',
    explanation:
      'Page 167 defines Panorogonan as a group of traditional leaders (Sultan, Datu, or Bai-a labi) recognized to mediate under Taritib and Ijmah.',
  },
  {
    id: 'q-m3-26',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'mcq',
    topic: 'Conflict Emergence Sequence',
    prompt:
      'In the concentric conflict emergence diagram on page 119, what exact inner sequence progresses outward or inward as external CAUSES feed escalation?',
    options: [
      'Conditions favourable to conflict → Tensions → Incident → Conflict',
      'Incident → Stereotyping → Cultural Violence → Open Conflict',
      'Prejudice → Discrimination → Oppression → Nonviolent Coercion',
      'Attitudes → Behaviors → Context → Active Peacekeeping Talks',
    ],
    correctIndex: 0,
    explanation:
      'Page 119 illustrates external Causes feeding nested rings in order: Conditions favourable to conflict → Tensions → Incident → Conflict.',
  },
  {
    id: 'q-m3-27',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'mcq',
    topic: 'Mindanao Historical Timeline',
    prompt:
      'Which pair of pre-war colonial actions in Mindanao occurred under the American Regime (1898–1945) according to the Module 3 timeline table?',
    options: [
      '1636 Simuay Treaty and 1645 Sulu–Spanish Pact (Spanish Era)',
      '1903 Moro Province and 1913 Act No. 2254 (Colony Grants)',
      '1976 Tripoli Accord and 1989 RA 6734 (Autonomous Regions)',
      '1992 Unification Body and 1996 Jakarta Accord (Peace Talks)',
    ],
    correctIndex: 1,
    explanation:
      'The American Regime rows (pp. 133–134) list the 1902 Philippine Bill & Public Land Act, 1903 creation of Moro Province, 1907 Agusan Province, and 1913 Act No. 2254 establishing Agricultural Colonies.',
  },
  {
    id: 'q-m4-15',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'mcq',
    topic: 'Castro & Galace Figure 2',
    prompt:
      'In Castro & Galace’s (2010) Figure 2 diagram of conflict responses (p. 151), what two axes classify movements away (Avoidance), toward (Accommodation/Collaboration), and against (Competition)?',
    options: [
      'Importance of Issues/Goals vs. Importance of Relationships',
      'Strength of Physical Force vs. Level of Emotional Control',
      'Formal Position Rank vs. Recognized Technical Expertise',
      'Short-Term Escalation vs. Long-Term Mutual Reconciliation',
    ],
    correctIndex: 0,
    explanation:
      'Figure 2 (p. 151) plots the vertical axis ("Importance of issues, concern for goals") against the horizontal axis ("Importance of and concern for relationships").',
  },
  {
    id: 'q-m4-16',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'mcq',
    topic: 'Features & Process of Dialogue',
    prompt:
      'Which combination lists ALL THREE defining "Features of a Dialogue" highlighted in the visual box on page 158?',
    options: [
      'Winning arguments, defending views, and calling a formal vote',
      'Equality without coercion, empathy listening, open assumptions',
      'Rapid arbitration, binding rulings, and private deliberations',
      'Coercive demands, one-way messaging, and strict debate rules',
    ],
    correctIndex: 1,
    explanation:
      'Page 158 lists the Three (3) Features of a Dialogue as: (1) Equality and absence of coercive influences, (2) Listen with empathy, and (3) Bringing assumptions into the open.',
  },
  {
    id: 'q-m4-17',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'mcq',
    topic: 'Communication Cycle',
    prompt:
      'In the interactive Sender & Receiver conversation diagram (p. 156), which five actions circulate around the Message (Medium) between communicators?',
    options: [
      'Listen, Understand, Feedback, Ask, and Respond',
      'Encode, Compete, Persuade, Judge, and Decide',
      'Interrupt, Critique, Defend, Vote, and Close',
      'Avoid, Accommodate, Compromise, Dominate, and Arbitrate',
    ],
    correctIndex: 0,
    explanation:
      'The p. 156 Communication Cycle depicts mutual Sender & Receiver nodes exchanging a Message (Medium) through five continuous actions: Listen, Understand, Feedback, Ask, and Respond.',
  },
  {
    id: 'q-m5-10',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'mcq',
    topic: 'Miall Figure 1 Transformers',
    prompt:
      'In Hugh Miall’s Figure 1 (p. 179), what constructive forces balance external Triggers (arms sales, diasporas, regional overspill) to push conflict systems toward transformation?',
    options: [
      'Unilateral military strikes and forced civic unity',
      'Transformers across Track I, II, and III efforts',
      'Restoring old status quo systems without real change',
      'Shielding communities from global economic awareness',
    ],
    correctIndex: 1,
    explanation:
      'Figure 1 places Transformers (Track I, Track II, and Track III initiatives) on the left working across Global, Regional, State/Society, and Context rings.',
  },
  {
    id: 'q-da-91',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao Peace Timeline',
    prompt:
      'In the Mindanao timeline table (p. 134), what 1992 commission (acronym or full name) conducted nationwide peace consultations leading up to the Ramos administration’s peace process?',
    acceptedAnswers: ['nuc', 'national unification commission'],
    canonicalAnswer: 'NUC (National Unification Commission)',
    explanation:
      'The 1992 National Unification Commission (NUC) consultations laid groundwork before the 1996 Jakarta Agreement and Final Peace Agreement.',
  },
  {
    id: 'q-da-92',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Traditional Mindanao Law',
    prompt:
      'In Module 4 Lesson 5 (p. 167), what Arabic-rooted Maranao term means "Order" or rulings and pairs with Ijmah as the Traditional/Customary Law?',
    acceptedAnswers: ['taritib'],
    canonicalAnswer: 'Taritib',
    explanation:
      'Page 167 defines Taritib (Arabic) as "Order" or rulings, paired with Ijmah ("Custom" or tradition).',
  },
  {
    id: 'q-da-93',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Traditional Mindanao Law',
    prompt:
      'In Module 4 Lesson 5 (p. 167), what Arabic-rooted term paired with Taritib means "Custom" or tradition (collective consensus)?',
    acceptedAnswers: ['ijmah', 'ijma'],
    canonicalAnswer: 'Ijmah',
    explanation:
      'Page 167 defines Ijmah (Arabic) as "Custom" or tradition, forming customary law alongside Taritib.',
  },
  {
    id: 'q-da-94',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'American Regime Land Law',
    prompt:
      'What 1913 American colonial legislative act (Act No.) cited in the Mindanao conflict table (p. 133) formally established Agricultural Colonies in Mindanao?',
    acceptedAnswers: ['act no. 2254', 'act 2254', '2254', 'act no 2254'],
    canonicalAnswer: 'Act No. 2254 (1913)',
    explanation:
      'Act No. 2254 (1913) created Agricultural Colonies accelerating Christian settler migration onto Mindanao lands.',
  },
  {
    id: 'q-da-95',
    moduleId: 4,
    lessonId: 'm4-l4',
    type: 'direct',
    topic: 'Mediation & ADR Entry Step',
    prompt:
      'Both the top node of the Mediation Road Map diagram (p. 164) and Step a of Traditional Mindanao Conflict Resolution (p. 167) begin with what two-word analytical step?',
    acceptedAnswers: ['conflict mapping'],
    canonicalAnswer: 'Conflict Mapping',
    explanation:
      'Conflict Mapping sits at the top of the Mediation Road Map cycle (guiding Pre-Mediation) and serves as Step a in Traditional Mindanao Conflict Resolution.',
  },
  // =========================================================================
  // MODULE 2 LESSONS 6–9 (CHRISTIANITY, WORLD RELIGIONS, INTERFAITH & VALUES)
  // =========================================================================
  {
    id: 'q-m2-12',
    moduleId: 2,
    lessonId: 'm2-l6',
    type: 'mcq',
    topic: 'Jesus’ Three Approaches to Peace',
    prompt:
      'Which triad accurately states Jesus Christ’s three approaches to peace identified by Castro & Galace (2008) in Module 2 Lesson 6?',
    options: [
      'Moral debate, community arbitration, and formal restitution',
      'Quiet retreat, ascetic fasting, and separating from civil duties',
      'Armed self-defense, judicial fines, and strict boundary keeping',
      'Nonviolence, enemy-love/reconciliation, and creative initiatives',
    ],
    correctIndex: 3,
    explanation:
      'Castro & Galace (2008) synthesize Jesus’ peace approach into: (1) Rejection of violence (Matt 26:51-52), (2) Love & reconciliation over retaliation (Matt 5:43-44; Rom 12:17-21), and (3) Transforming initiatives (Matt 5:39-41).',
  },
  {
    id: 'q-m2-13',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'mcq',
    topic: 'Universals Across World Religions',
    prompt:
      'In Module 2 Lesson 7 (p. 93), which two overarching moral "Universals" unite major religious and spiritual traditions?',
    options: [
      'The Golden Rule (reciprocity) and non-maleficence ("Do no harm")',
      'Retributive fairness and cultural preservation ("Honor heritage")',
      'Liturgical unity and bodily discipline ("Master personal desires")',
      'Civic sovereignty and armed deterrence ("Defend sacred borders")',
    ],
    correctIndex: 0,
    explanation:
      'Page 93 identifies the Golden Rule ("Do not do unto others what you do not want others to do unto you") and non-maleficence ("Do no harm") as shared universal principles supported by rights, justice, and charity.',
  },
  {
    id: 'q-m2-14',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'mcq',
    topic: 'Confucianism vs. Mo Tzu',
    prompt:
      'How did Mo Tzu (Mo Ti) diverge from Confucius’ teaching on love (jen) in Module 2 Lesson 7?',
    options: [
      'Mo Tzu replaced ethical education with strict punishments, while Confucius valued poetry',
      'Confucius restricted jen solely to political rulers, while Mo Tzu limited love to kin',
      'Confucius taught gradated family affection, while Mo Tzu preached impartial universal love',
      'Mo Tzu rejected the Doctrine of the Mean, while Confucius discarded ritual propriety (li)',
    ],
    correctIndex: 2,
    explanation:
      'Confucius grounded jen in gradated natural affections starting with family, whereas Mo Tzu championed unconditional universal love (agape) equally for everyone.',
  },
  {
    id: 'q-m2-15',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'mcq',
    topic: 'Taoism: Wu-Wei & Water',
    prompt:
      'In Taoist philosophy (Lao Tzu), what does the principle of "wu-wei" signify?',
    options: [
      'Passive detachment and total withdrawal from civic community duties',
      'Assertive intervention to enforce moral uniformity upon neighbors',
      'Strict adherence to rigid legal statutes over personal humility',
      'Effortless, unforced action aligned with Nature without selfish meddling',
    ],
    correctIndex: 3,
    explanation:
      'Wu-wei ("non-action") does NOT mean passive apathy; it means effortless, non-coercive action flowing with nature (Tao), summed up as "The leader governs best who governs least."',
  },
  {
    id: 'q-m2-16',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'mcq',
    topic: 'Buddhism: Three Marks of Existence',
    prompt:
      'Which combination correctly identifies the Buddhist Three Marks of Existence (trilaksana)?',
    options: [
      'Jen (benevolence), Li (propriety), and Chung-yung (harmony)',
      'Dharma (righteousness), Artha (prosperity), and Kama (desire)',
      'Anitya (impermanence), Dukha (suffering), and Anatman (no-self)',
      'Storge (kin affection), Philia (friendship), and Agape (love)',
    ],
    correctIndex: 2,
    explanation:
      'Buddhism’s Three Marks of Existence (trilaksana) are anitya (impermanence), dukha (suffering/unsatisfactoriness), and anatman (non-self / no unchanging soul).',
  },
  {
    id: 'q-m2-17',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'mcq',
    topic: 'Hinduism & Jainism',
    prompt:
      'Why is Jainism classified among India’s "nastika" philosophical schools, and which vow stands as its supreme ethical principle?',
    options: [
      'It rejected divine Vedic authority; its supreme vow is ahimsa (nonharming)',
      'It revered the Rig Veda alone; its supreme vow is satya (truthful speaking)',
      'It practiced Vedic fire sacrifices; its supreme vow is asteya (nonstealing)',
      'It affirmed eternal fatalism; its supreme vow is aparigraha (nongrasping)',
    ],
    correctIndex: 0,
    explanation:
      'Jainism is a nastika school because it rejected divine Vedic authority; Mahavira placed ahimsa (nonharming to all living beings, jivas) at the center of its Five Vows.',
  },
  {
    id: 'q-m2-18',
    moduleId: 2,
    lessonId: 'm2-l8',
    type: 'mcq',
    topic: 'Appleby: Substantive vs. Functional',
    prompt:
      'In R. Scott Appleby’s (2000) The Ambivalence of the Sacred cited in Lesson 8, how does a "functional" perspective complement a "substantive" view of religion?',
    options: [
      'Functional focuses on sacred scriptures, while substantive examines charitable relief budgets',
      'Substantive centers on sacred doctrines, while functional studies how ethics guide peacemaking',
      'Functional dismisses moral convictions, while substantive relies strictly on secular court norms',
      'Substantive studies historical rituals, while functional treats religion purely as political power',
    ],
    correctIndex: 1,
    explanation:
      'Appleby complements the substantive view (doctrines/deity) with the functional view—highlighting how lived ethical convictions motivate peacemaking and reconciliation.',
  },
  {
    id: 'q-m2-19',
    moduleId: 2,
    lessonId: 'm2-l8',
    type: 'mcq',
    topic: 'Lumad Restorative Justice',
    prompt:
      'According to the Module 2 comparative matrix (p. 106), how do Indigenous Peoples (Lumads) view land and practice forgiveness and reconciliation?',
    options: [
      'Land is private clan property, and rapid verbal apologies close community disputes completely',
      'Elders issue swift punitive fines without investigating root causes to preserve tribal silence',
      'Land is God’s shared gift with spirits, and reconciliation demands repairing broken damage',
      'Disputes are transferred directly to state judges rather than settled by restorative elders',
    ],
    correctIndex: 2,
    explanation:
      'Lumads revere land as God’s gift shared with spirits and practice restorative justice—investigating causes carefully before judging and requiring tangible repair alongside forgiveness.',
  },
  {
    id: 'q-m2-20',
    moduleId: 2,
    lessonId: 'm2-l9',
    type: 'mcq',
    topic: 'Five Greek Forms of Love',
    prompt:
      'Under Lesson 9’s first universal value ("Love," citing the Oxford English Dictionary), which ancient Greek term specifically signifies guest-friendship and welcoming hospitality?',
    options: [
      'Storge (familial love)',
      'Philia (friendly bond)',
      'Eros (romantic love)',
      'Xenia (guest hospitality)',
    ],
    correctIndex: 3,
    explanation:
      'The OED lists five Greek forms of love on p. 107: Storge (familial), Philia (friendly), Eros (romantic), Xenia (guest-friendship/hospitality), and Agape (unconditional Divine love).',
  },
  {
    id: 'q-da-m2-12',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Confucian Key Virtue',
    prompt:
      'In Confucian philosophy (pp. 93–94), what three-letter romanized term denotes Confucius’ foremost virtue of love, humanity, benevolence, and human-heartedness?',
    acceptedAnswers: ['jen', 'ren'],
    canonicalAnswer: 'Jen',
    explanation:
      'Confucius (551–479 B.C.) grounded his philosophy in jen—humaneness and benevolence, echoed in "I am because you are."',
    isPastExam: true,
    pastExamSource: 'Midterm Part III #10 & Mod 2 Quiz 1D',
  },
  {
    id: 'q-da-m2-6',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Doctrine of the Mean',
    prompt:
      'What hyphenated Chinese title names the Confucian Doctrine of the Mean (centrality and universal harmony) attributed to Confucius’ grandson Tzu-hsu?',
    acceptedAnswers: ['chung-yung', 'chung yung'],
    canonicalAnswer: 'Chung-yung',
    explanation:
      'Chung-yung combines chung (centrality/equilibrium) and yung (universal harmony) as a guide against extremes.',
  },
  {
    id: 'q-da-m2-7',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Taoist Non-Action',
    prompt:
      'In Taoism, what hyphenated principle literally means "non-action"—acting spontaneously in harmony with the Tao without selfish forcing?',
    acceptedAnswers: ['wu-wei', 'wu wei'],
    canonicalAnswer: 'Wu-wei',
    explanation:
      'Wu-wei signifies unforced, spontaneous alignment with Nature rather than coercive intervention.',
    isPastExam: true,
    pastExamSource: 'Midterm Part IV #6',
  },
  {
    id: 'q-da-m2-8',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Jain Primary Vow',
    prompt:
      'Among the Five Primary Vows of Jainism (and Mahatma Gandhi’s core ethic), what Sanskrit term means strict "nonharming" toward all living beings in both action and intent?',
    acceptedAnswers: ['ahimsa'],
    canonicalAnswer: 'Ahimsa',
    explanation:
      'Ahimsa (nonharming) stands first among Jainism’s Five Vows alongside satya, asteya, brahmacarya, and aparigraha.',
    isPastExam: true,
    pastExamSource: 'Midterm Part IV #9',
  },
  {
    id: 'q-da-m2-9',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Hindu Ideal Reign',
    prompt:
      'In Hinduism (p. 100), what hyphenated phrase did Mahatma Gandhi adopt—inspired by Rama overcoming adharma in the Ramayana—for an ideal peaceful rule of righteousness?',
    acceptedAnswers: ['rama-rajya', 'rama rajya', 'ramarajya'],
    canonicalAnswer: 'Rama-rajya',
    explanation:
      'Gandhi championed Rama-rajya (literally the righteous reign of Rama) as a symbol of moral governance anchored in dharma.',
  },
  {
    id: 'q-da-m2-10',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Hindu Vedic Scriptures',
    prompt:
      'In Hinduism (p. 99), what Sanskrit term literally means "that which was heard" and designates the four sacred Vedas (Rig, Sama, Yajur, Atharva)?',
    acceptedAnswers: ['shruti', 'sruti'],
    canonicalAnswer: 'Shruti',
    explanation:
      'The four Vedas (Samhitas) are revered as shruti ("that which was heard") alongside philosophical Upanishads ("to sit near").',
  },
  {
    id: 'q-da-m2-11',
    moduleId: 2,
    lessonId: 'm2-l9',
    type: 'direct',
    topic: 'Greek Divine Love',
    prompt:
      'Of the five ancient Greek forms of love cited in Module 2 Lesson 9 (p. 107), which five-letter term specifically denotes unconditional, Divine love?',
    acceptedAnswers: ['agape'],
    canonicalAnswer: 'Agape',
    explanation:
      'Agape signifies selfless, unconditional Divine love—contrasted with Storge (familial), Philia (friendly), Eros (romantic), and Xenia (guest hospitality).',
  },
  // === EXPANSION BATCH: MODULE 1 (MCQs & Direct) ===
  {
    id: 'q-m1-9',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'mcq',
    topic: 'History of Peace Education',
    prompt:
      'According to Ian Harris (2008) in Module 1 Lesson 1, what institution emerged after World War I as an early predecessor to UNESCO before World War II spurred UNESCO’s founding in 1946?',
    options: [
      'The International Institute of Intellectual Cooperation',
      'The International Court for Disarmament Education',
      'The Hague Appeal for Nonviolent Action Council',
      'The Global Federation for Childhood Reconciliation',
    ],
    correctIndex: 0,
    explanation:
      'After World War I, peace societies and educators formed the International Institute of Intellectual Cooperation—an institutional predecessor to UNESCO—to replace nationalist hatred with international understanding.',
  },
  {
    id: 'q-m1-10',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'mcq',
    topic: 'Scholars of Peace Education',
    prompt:
      'In Module 1’s table of eight foundational scholars, how does R.D. Laing (1978) primarily frame the scope and goal of peace education?',
    options: [
      'Awakening critical conscientisation against structural oppression',
      'Cultivating planetary consciousness through global citizenship',
      'Responding to conflict across global to personal scales for just futures',
      'Building reverent classroom habits via formal peace declarations',
    ],
    correctIndex: 2,
    explanation:
      'R.D. Laing (1978) defines peace education as responding to conflict and violence across scales from global and national down to local and personal, exploring ways to create just and sustainable futures.',
  },
  {
    id: 'q-m1-11',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'mcq',
    topic: 'Global Education Branch',
    prompt:
      'Around which three core themes does the Philippine Council for Peace and Global Education organize Global Education (Fersh, 1990)?',
    options: [
      'Disarmament, border security, and treaty law',
      'Interdependence, change, and conflict resolution',
      'Patriotism, economic growth, and cultural unity',
      'Human rights, religious toleration, and ecology',
    ],
    correctIndex: 1,
    explanation:
      'Module 1 Lesson 1 specifies that in the Philippines, the Philippine Council for Peace and Global Education frames Global Education around three themes: interdependence, change, and conflict resolution.',
  },
  {
    id: 'q-m1-12',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'mcq',
    topic: 'Conflict Resolution Education',
    prompt:
      'According to Conflict Resolution Education scholarship (Galace, 2006; Tricia Jones, 2006), what three institutional goals guide programs such as Miriam College peer mediation?',
    options: [
      'Strict discipline, uniform testing, and quiet compliance',
      'Deterrence policies, rapid expulsions, and parent fines',
      'Global treaties, military cutbacks, and arms monitoring',
      'Safe spaces, constructive rooms, and responsible citizens',
    ],
    correctIndex: 3,
    explanation:
      'Galace (2006) and Jones (2006) summarize three goals for Conflict Resolution Education: safe learning environments, constructive conflict-learning classrooms, and socially responsible citizens.',
  },
  {
    id: 'q-m1-13',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'mcq',
    topic: 'Interfaith & Development Branches',
    prompt:
      'Which pairing accurately matches two specialized branches of peace education with their historical origin cited in Module 1 Lesson 1?',
    options: [
      'Development (1960s economic critiques) and Interfaith (1893 Chicago)',
      'Disarmament (1960s economic critiques) and Multicultural (1893 Chicago)',
      'Environmental (1946 Geneva accords) and Global (1989 CRC treaty)',
      'Gender-Fair (1974 UNESCO text) and Human Rights (1918 Versailles)',
    ],
    correctIndex: 0,
    explanation:
      'Development Education originated in 1960s critiques of unjust global economics (Harris, 2003), while Interfaith Education traces modern dialogue to the 1893 World’s Parliament of Religions in Chicago (Puett, 2005).',
  },
  {
    id: 'q-m1-14',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'mcq',
    topic: 'Significance of Peace Education',
    prompt:
      'Why does Module 1 cite Albert Einstein’s remark ("Peace cannot be kept by force; it can only be achieved by understanding") alongside Castro & Galace (2010)?',
    options: [
      'To prove armed policing succeeds where school dialogue fails',
      'To argue peace education is both practical and morally required',
      'To limit peace curricula strictly to military academy courses',
      'To show legal treaties alone prevent cycles of human trauma',
    ],
    correctIndex: 1,
    explanation:
      'Einstein’s warning supports Castro & Galace’s dual rationale at Miriam College: peace education is both a Practical Alternative (working better than retaliatory force) and an Ethical Imperative.',
  },
  {
    id: 'q-m1-15',
    moduleId: 1,
    lessonId: 'm1-l2',
    type: 'mcq',
    topic: 'Classical vs. Modern Peace',
    prompt:
      'Which statement accurately describes the historical shift in defining peace traced by Hugo Grotius (1625) and David Hicks (1987)?',
    options: [
      'Grotius prioritized poverty relief while Hicks narrowed peace to treaties',
      'Both scholars restricted peace solely to inner spiritual tranquility',
      'Grotius equated peace with non-war; 1960s scholars added justice',
      'Hicks rejected structural analysis in favor of Roman imperial pax',
    ],
    correctIndex: 2,
    explanation:
      'Hugo Grotius (1625) defined peace simply as the absence of war, whereas Hicks (1987) documents how peace researchers in the late 1960s challenged that minimal view by exposing silent violence like poverty and tyranny.',
  },
  {
    id: 'q-m1-16',
    moduleId: 1,
    lessonId: 'm1-l2',
    type: 'mcq',
    topic: 'Galtung’s Core Values',
    prompt:
      'In Johan Galtung’s two-column comparison (Module 1 Lesson 2), which cluster of values defines Negative Peace rather than Positive Peace?',
    options: [
      'Cooperation, human integration, and fair economic opportunity',
      'Social justice, creative support, and dismantling exploitation',
      'Freedom, mutual equality, health, and civic happiness',
      'Ceasefire, border stability, deterrence, and halting combat',
    ],
    correctIndex: 3,
    explanation:
      'Galtung associates Negative Peace with ceasefire, border stability, military deterrence, and cessation of direct combat—while integration, equality, justice, and fair opportunity belong to Positive Peace.',
  },
  {
    id: 'q-m1-17',
    moduleId: 1,
    lessonId: 'm1-l3',
    type: 'mcq',
    topic: 'Concentric Levels & Nature',
    prompt:
      'In the Lesson 3 concentric diagram (p. 51), which combination accurately captures Personal Peace at the center and Harmony with Nature at the outer ring?',
    options: [
      'Inner love/hope/self-respect paired with sustainable, simple living',
      'High military readiness paired with industrial resource extraction',
      'Private material wealth paired with strict national border walls',
      'Formal classroom obedience paired with competitive urban growth',
    ],
    correctIndex: 0,
    explanation:
      'At the center, Personal Peace (Harmony with the Self) draws on inner resources like love, hope, and self-respect; at the outermost ring, humans practice sustainability, simple living, and respect for the Earth.',
  },
  {
    id: 'q-m1-18',
    moduleId: 1,
    lessonId: 'm1-l4',
    type: 'mcq',
    topic: 'Culture of Peace Models & Adaptation',
    prompt:
      'How do the UPEACE Integral Model and psychologist Michael Wessels each contribute to Lesson 4’s discussion of a Culture of Peace?',
    options: [
      'UPEACE omits personal ethics while Wessels mandates a single template',
      'UPEACE focuses only on states while Wessels rejects local customs',
      'UPEACE centers the person in a mandala; Wessels urges local fit',
      'Both frameworks treat peace merely as passive military deterrence',
    ],
    correctIndex: 2,
    explanation:
      'The UPEACE Integral Model uses a mandala placing the individual person at the center across ethical/mental/emotional/action realms, while Michael Wessels cautions against imposing one rigid universal blueprint over diverse local cultures.',
  },
  {
    id: 'q-da-m1-5',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'direct',
    topic: 'UNESCO 2005 Quote',
    prompt:
      'In the preface to UNESCO’s 2005 peace education volume, Marmar Mukhopadhyay (NIEPA) famously called peace education the "____ of education." What four-letter noun completes the quote?',
    acceptedAnswers: ['soul'],
    canonicalAnswer: 'Soul',
    explanation:
      'Marmar Mukhopadhyay (2005) described peace education as "the soul of education," countering the tendency of wars to begin in human minds.',
  },
  {
    id: 'q-da-m1-6',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'direct',
    topic: 'Freire’s Key Concept',
    prompt:
      'In Paulo Freire’s (2006) definition of peace education, what single word names the awakening of critical consciousness so learners recognize oppression and take liberating action?',
    acceptedAnswers: ['conscientisation', 'conscientization'],
    canonicalAnswer: 'Conscientisation',
    explanation:
      'Freire defines peace education as education for "conscientisation"—helping learners perceive oppressive reality critically and transform it.',
  },
  {
    id: 'q-da-m1-7',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'direct',
    topic: 'Reardon’s Global Consciousness',
    prompt:
      'What two-word phrase does Betty Reardon (1988) use for the mindset peace education develops so learners function as global citizens transforming social structures?',
    acceptedAnswers: ['planetary consciousness'],
    canonicalAnswer: 'Planetary consciousness',
    explanation:
      'Betty Reardon (1988) centers peace education on developing a "planetary consciousness" to transform human conditions and patterns of thought.',
  },
  {
    id: 'q-da-m1-8',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'direct',
    topic: 'Philippine Disarmament Network',
    prompt:
      'Under Disarmament Education, alongside the global coalition IANSA, what acronym identifies the Philippine Action Network on Small Arms?',
    acceptedAnswers: ['philansa'],
    canonicalAnswer: 'PhilANSA',
    explanation:
      'Disarmament Education partners with networks like IANSA globally and PhilANSA in the Philippines to curb small-arms proliferation.',
  },
  {
    id: 'q-da-m1-9',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'direct',
    topic: 'Interfaith History Milestone',
    prompt:
      'In what year was the first World’s Parliament of Religions held in Chicago, cited by Puett (2005) as the modern origin of Interfaith Education?',
    acceptedAnswers: ['1893'],
    canonicalAnswer: '1893',
    explanation:
      'Puett (2005) traces modern interreligious dialogue to the 1893 World’s Parliament of Religions in Chicago, later revitalized after 9/11.',
  },
  {
    id: 'q-da-m1-10',
    moduleId: 1,
    lessonId: 'm1-l2',
    type: 'direct',
    topic: 'Classical Legal Definition',
    prompt:
      'Which 1625 jurist defined peace minimally as merely the absence of war and organized violence—a view later challenged in the late 1960s?',
    acceptedAnswers: ['hugo grotius', 'grotius'],
    canonicalAnswer: 'Hugo Grotius',
    explanation:
      'Dutch jurist Hugo Grotius (1625) framed peace narrowly as the absence of war (negative peace) before 1960s peace researchers expanded the concept.',
  },
  {
    id: 'q-da-m1-11',
    moduleId: 1,
    lessonId: 'm1-l4',
    type: 'direct',
    topic: 'Origin of Culture of Peace',
    prompt:
      'In what city in Côte d’Ivoire was the 1989 International Congress on Peace in the Minds of Men held, where the phrase "Culture of Peace" was coined?',
    acceptedAnswers: ['yamoussoukro'],
    canonicalAnswer: 'Yamoussoukro',
    explanation:
      'The phrase "Culture of Peace" was formally coined at the 1989 Yamoussoukro Congress in Côte d’Ivoire.',
  },
  {
    id: 'q-da-m1-12',
    moduleId: 1,
    lessonId: 'm1-l4',
    type: 'direct',
    topic: 'UNESCO Declaration Year',
    prompt:
      'In what year did the UN General Assembly adopt the Declaration and Programme of Action on a Culture of Peace framing UNESCO’s eight Action Areas?',
    acceptedAnswers: ['1999'],
    canonicalAnswer: '1999',
    explanation:
      'Ten years after Yamoussoukro (1989), the UN General Assembly adopted its Culture of Peace Declaration and eight Action Areas in 1999.',
  },
  // === EXPANSION BATCH: MODULE 2 (MCQs & Direct) ===
  {
    id: 'q-m2-21',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'mcq',
    topic: 'Four Meanings of Deen',
    prompt:
      'When Qur’an 3:19 describes Islam as a complete Deen ("Inna deena indaLlahil Islam"), what four comprehensive meanings does Deen carry in Arabic?',
    options: [
      'Mosque ritual, private prayer, annual tax, and tribal lineage',
      'Secret doctrine, fasting rules, pilgrimage, and war strategy',
      'Suzerainty, obedience, atonement, and a complete way of life',
      'Legal code, clerical rank, sacred art, and dietary abstention',
    ],
    correctIndex: 2,
    explanation:
      'Module 2 Lesson 1 highlights four meanings of Deen: (1) supreme power/suzerainty, (2) obedience/submission, (3) compensation/atonement, and (4) a complete way of life and rule of conduct.',
  },
  {
    id: 'q-m2-22',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'mcq',
    topic: 'Angels in Islamic Faith',
    prompt:
      'Under the second Article of Iman (Al Imanu bi Malaa-ikatihi), which description accurately characterizes angels in Islamic doctrine?',
    options: [
      'Moral beings made of clay who choose freely between sin and grace',
      'Sinless beings made of light without gender, sleep, or desire',
      'Human prophets promoted after death to record earthly prayers',
      'Lesser deities sharing sovereignty over seasons and rainfall',
    ],
    correctIndex: 1,
    explanation:
      'Islamic theology teaches angels are sinless beings created of light with life, speech, and reason—free of gender, parents, spouses, carnal desire, or sleep—faithfully obeying Allah and recording deeds.',
  },
  {
    id: 'q-m2-23',
    moduleId: 2,
    lessonId: 'm2-l2',
    type: 'mcq',
    topic: 'Prophetic Salam & Qur’an 4:86',
    prompt:
      'Asked by Abdullah ibn Amr what makes Islam best, Prophet Muhammad answered—consistent with Qur’an 4:86 and 25:63—that a Muslim should:',
    options: [
      'Debate skeptics fiercely until every opposing voice concedes',
      'Avoid speaking entirely to strangers outside one’s neighborhood',
      'Reserve greetings strictly for close relatives inside the mosque',
      'Feed people and extend salam to both acquaintances and strangers',
    ],
    correctIndex: 3,
    explanation:
      'Prophet Muhammad told Abdullah ibn Amr: "To feed people, and to say salam to those you know and those you do not know," matching Qur’an 4:86 (return greetings equally or better) and 25:63 (answering ignorance with "Peace!").',
  },
  {
    id: 'q-m2-24',
    moduleId: 2,
    lessonId: 'm2-l3',
    type: 'mcq',
    topic: 'Ecological Fasad & Anti-Extravagance',
    prompt:
      'How do Qur’an 6:141 (condemning Al-Musrifun) and 7:56 / 30:41 connect Islamic theology with modern environmental conflict?',
    options: [
      'They warn wasteful extravagance and ecological fasad spark scarcity',
      'They treat nature purely as inert raw wealth meant for rapid profit',
      'They assign environmental repair exclusively to coastal governments',
      'They excuse industrial pollution whenever trade raises city income',
    ],
    correctIndex: 0,
    explanation:
      'Qur’an 6:141 forbids waste (Al-Musrifun), while 7:56 and 30:41 condemn ecological mischief (fasad)—showing that breaking O₂/CO₂ symbiosis or blasting reefs fuels poverty and civil conflict.',
  },
  {
    id: 'q-m2-25',
    moduleId: 2,
    lessonId: 'm2-l4',
    type: 'mcq',
    topic: 'Needs vs. Wants & Three Bonds',
    prompt:
      'In Lesson 4’s ethical duties toward self and fellow humans, which pairing accurately distinguishes essential Needs from the three recognized human bonds?',
    options: [
      'Luxuries protect dignity; bonds rest solely on shared nationality',
      'Needs safeguard honor; three bonds span blood, faith, and civic goals',
      'Wants come before duties; non-Muslims stand outside social justice',
      'Reason separates angels; family bonds override fair civic courts',
    ],
    correctIndex: 1,
    explanation:
      'Module 2 distinguishes essential Needs (food, shelter, work—whose absence harms honor) from Wants (luxuries), and grounds equal Haq in three bonds: blood/nation, faith brotherhood, and shared civic goals.',
  },
  {
    id: 'q-m2-26',
    moduleId: 2,
    lessonId: 'm2-l4',
    type: 'mcq',
    topic: 'Women’s Economic & Child Protections',
    prompt:
      'Which statement accurately reflects Islamic family and property protections detailed via Badawi (1995) and Qur’an 4:11 and 17:31?',
    options: [
      'A wife merges her pre-marital assets permanently into her husband’s estate',
      'Female heirs always receive an exact half share across every kin tie',
      'Women hold full property ownership while abortion is barred in 17:31',
      'Newborn daughters wait until age seven for naming or family ceremony',
    ],
    correctIndex: 2,
    explanation:
      'Under Shari’ah, women retain independent legal ownership of property and mahr; Qur’anic shares (4:11) vary by kinship (sometimes equal or more), and abortion is prohibited (17:31; 6:140).',
  },
  {
    id: 'q-m2-27',
    moduleId: 2,
    lessonId: 'm2-l5',
    type: 'mcq',
    topic: 'Five Classical Forms of Jihad',
    prompt:
      'Classical Ulama cited by Potre Dirampaten Diampuan recognize five authentic forms of Jihad. Which list includes three genuine forms from Module 2 Lesson 5?',
    options: [
      'Striving against Nafs, resisting the Devil, and confronting hypocrisy',
      'Armed conquest of neighbors, forced conversion, and seizing crops',
      'Silent apathy toward wrong, stockpiling weapons, and monastic vows',
      'Destroying shrines, taxing dissenters, and retaliating on civilians',
    ],
    correctIndex: 0,
    explanation:
      'The five authentic forms of Jihad are: (1) conquering one’s lower desires (Nafs), (2) resisting Satanic temptation, (3) striving by the tongue, (4) defending against aggression, and (5) confronting hypocrisy and mischief.',
  },
  {
    id: 'q-m2-28',
    moduleId: 2,
    lessonId: 'm2-l6',
    type: 'mcq',
    topic: 'Christian Peace Pillars & Conduct',
    prompt:
      'In Lesson 6 (pp. 91–92), how do Psalms 85:10, Genesis 1:27–28, and Colossians 3:8, 15 anchor Christian peacemaking?',
    options: [
      'Justice demands strict payback while peace remains purely futuristic',
      'Peace precedes justice while speech stays fierce against adversaries',
      'Righteousness alone suffices regardless of gentleness or compassion',
      'Justice and peace kiss; humans bear God’s image; anger is put off',
    ],
    correctIndex: 3,
    explanation:
      'Psalms 85:10 declares "Justice and peace kiss/embrace," Genesis 1:27–28 affirms human worth in God’s image, and Colossians 3:8, 15 commands putting off anger/wrath so God’s peace rules in hearts.',
  },
  {
    id: 'q-m2-29',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'mcq',
    topic: 'Buddhism & Hinduism Doctrines',
    prompt:
      'Which pairing accurately links Buddhist and Hindu peace concepts presented in Module 2 Lesson 7 (pp. 98–101)?',
    options: [
      'Buddhist Eightfold Path ends trishna; Hindu Vedas rest on dharma/karma',
      'Buddhist Upanishads affirm an eternal atman; Hindu Vedas reject rebirth',
      'Buddhist moksha relies on animal sacrifice; Hindu ahimsa bans all vows',
      'Both traditions deny moral causality and teach random cosmic chance',
    ],
    correctIndex: 0,
    explanation:
      'Buddhism teaches ending craving (trishna) via the Eightfold Path to reach nirodha/nirvana, while Hinduism anchors peace in the four Vedas (shruti), dharma (righteous duty), and karma (moral cause and effect).',
  },
  {
    id: 'q-m2-30',
    moduleId: 2,
    lessonId: 'm2-l8',
    type: 'mcq',
    topic: 'Tri-People Peace & Universal Gratitude',
    prompt:
      'Across Lessons 8 and 9, how are Islam’s nested peace sequence and the universal value of Gratitude defined in Module 2?',
    options: [
      'Treaty → State → Conscience; Gratitude stops at polite spoken thanks',
      'Conscience → Home → Community → State → World; Gratitude returns kindness',
      'Tribe → Temple → Market → Army; Gratitude prioritizes equal wealth',
      'Doctrinal creed → Ritual → Law; Gratitude excuses past injuries quietly',
    ],
    correctIndex: 1,
    explanation:
      'Lesson 8 outlines Islam’s five-tier nested peace chain (Conscience → Home → Community → Government → World), while Lesson 9 defines Gratitude not only as thankfulness but readiness to return kindness.',
  },
  {
    id: 'q-da-m2-13',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'direct',
    topic: 'Zakah Minimum Threshold',
    prompt:
      'In the third Pillar of Islam (Zakah), what Arabic term designates the minimum threshold of wealth above which the annual poor due becomes obligatory?',
    acceptedAnswers: ['nisaab', 'nisab'],
    canonicalAnswer: 'Nisaab',
    explanation:
      'Zakah ("purification") is levied annually on surplus wealth above the minimum Nisaab threshold to support the needy.',
  },
  {
    id: 'q-da-m2-14',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'direct',
    topic: 'Cure for Money Worship',
    prompt:
      'In Module 2 Lesson 1, Zakah is said to cure selfishness alongside what single technical English noun meaning the "worship of money"?',
    acceptedAnswers: ['plutolatry'],
    canonicalAnswer: 'Plutolatry',
    explanation:
      'Paying obligatory Zakah purifies wealth and protects believers from selfishness and plutolatry (idolatrous worship of money).',
  },
  {
    id: 'q-da-m2-15',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'direct',
    topic: 'Islamic Worship Root',
    prompt:
      'Derived from the Arabic root ‘Abd (servant/submission), what term covers every lawful action done sincerely to seek Allah’s pleasure—not merely mosque rituals?',
    acceptedAnswers: ['ibadah', "'ibadah", '‘ibadah'],
    canonicalAnswer: '‘Ibadah',
    explanation:
      '‘Ibadah encompasses all lawful daily conduct—family care, honest work, justice—performed sincerely in devotion to Allah.',
  },
  {
    id: 'q-da-m2-16',
    moduleId: 2,
    lessonId: 'm2-l2',
    type: 'direct',
    topic: 'Divine Name of Peace',
    prompt:
      'In Qur’an 59:23, which Arabic Divine Name of Allah literally translates to "The Source of Peace"?',
    acceptedAnswers: ['as-salam', 'al-salam', 'as salam', 'salam'],
    canonicalAnswer: 'As-Salam',
    explanation:
      'Qur’an 59:23 names Allah "As-Salam" (The Peace / Source of Peace), affirmed aloud by Muslims after every daily prayer.',
  },
  {
    id: 'q-da-m2-17',
    moduleId: 2,
    lessonId: 'm2-l3',
    type: 'direct',
    topic: 'Ecological Mischief',
    prompt:
      'In Qur’an 7:56 and 30:41, what five-letter transliterated Arabic term means corruption or "mischief" spread across land and sea by human hands?',
    acceptedAnswers: ['fasad'],
    canonicalAnswer: 'Fasad',
    explanation:
      'The Qur’an condemns ecological destruction and social corruption as fasad ("mischief"), prohibiting harm to the earth after God set it in order.',
  },
  {
    id: 'q-da-m2-18',
    moduleId: 2,
    lessonId: 'm2-l4',
    type: 'direct',
    topic: 'Gender Equity Term',
    prompt:
      'In Lesson 4’s summary of women’s status as sisters in faith (p. 82), what Arabic term means "twin halves of men"?',
    acceptedAnswers: ["shaqa'iq", 'shaqaiq', 'shaqa’iq'],
    canonicalAnswer: 'Shaqa’iq',
    explanation:
      'Prophetic teaching affirms women as Shaqa’iq—"twin halves of men"—underscoring shared spiritual dignity and partnership.',
  },
  {
    id: 'q-da-m2-19',
    moduleId: 2,
    lessonId: 'm2-l4',
    type: 'direct',
    topic: 'Islamic Marital Gift',
    prompt:
      'Under women’s economic rights in Lesson 4, what four-letter Arabic term names the mandatory bridal gift owned independently by the wife upon marriage?',
    acceptedAnswers: ['mahr'],
    canonicalAnswer: 'Mahr',
    explanation:
      'The bridal gift (mahr) belongs exclusively to the bride alongside full financial maintenance and independent property ownership.',
  },
  {
    id: 'q-da-m2-20',
    moduleId: 2,
    lessonId: 'm2-l6',
    type: 'direct',
    topic: 'KJV Scripture Count',
    prompt:
      'According to Module 2 Lesson 6 (p. 90), exactly how many times does the word "peace" appear in the King James Version (KJV) of the Bible?',
    acceptedAnswers: ['429'],
    canonicalAnswer: '429',
    explanation:
      'Module 2 notes that the KJV uses "peace" 429 times, alongside "peaceably" 12 times and "peaceable" 8 times.',
  },
  {
    id: 'q-da-m2-21',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Hindu Philosophical Texts',
    prompt:
      'Alongside the four Vedas (shruti), what class of Hindu philosophical scriptures literally derives its Sanskrit name from "to sit near" (a teacher)?',
    acceptedAnswers: ['upanishads', 'upanishad'],
    canonicalAnswer: 'Upanishads',
    explanation:
      'The Upanishads ("to sit near") explore deep spiritual realization alongside the four sacred Vedas (Rig, Sama, Yajur, Atharva).',
  },
  {
    id: 'q-da-m2-22',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Buddhist Craving Term',
    prompt:
      'In the Second Noble Truth of Buddhism (p. 98), what Sanskrit term denotes the greedy desire or selfish "craving" from which suffering (dukha) arises?',
    acceptedAnswers: ['trishna', 'tanha'],
    canonicalAnswer: 'Trishna',
    explanation:
      'Buddhism’s Second Noble Truth identifies trishna (craving/thirsting desire) as the root cause of dukha, extinguished in nirodha.',
  },
  // === EXPANSION BATCH: MODULE 3 (MCQs & Direct) ===
  {
    id: 'q-m3-28',
    moduleId: 3,
    lessonId: 'm3-l1',
    type: 'mcq',
    topic: 'Comparing Conflict Definitions',
    prompt:
      'In Gregg Walker’s table of seven definitions (Module 3 Lesson 1), how does Friedrich Glasl (1994) differ subtly from Charles Conrad (1991)?',
    options: [
      'Glasl requires at least one actor sensing incompatibility; Conrad stresses communication',
      'Glasl restricts conflict strictly to wars; Conrad limits it to silent inner guilt',
      'Glasl assumes mutual goodwill; Conrad treats every disagreement as physical assault',
      'Glasl excludes groups and organizations; Conrad focuses solely on scarce wealth',
    ],
    correctIndex: 0,
    explanation:
      'Glasl (1994) specifies an interaction where AT LEAST ONE actor senses incompatibilities/impairment, whereas Conrad (1991) defines conflict as communicative interactions among interdependent people perceiving tense interests.',
  },
  {
    id: 'q-m3-29',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'mcq',
    topic: 'Stereotypes & Cultural Values',
    prompt:
      'According to Blum (2004) and Danish Centre insights in Lesson 4, what are three harms caused by stereotyping—and why do cultural value disputes escalate?',
    options: [
      'Lower tax yields, slow courts, and weak budgets; values settle through cash payouts',
      'Higher crime rates, weak borders, and poor schooling; values vanish under state edicts',
      'Blocking individuality, variety, and moral proximity; values feel tied to core identity',
      'Loss of wages, missed elections, and labor strikes; values change overnight with debate',
    ],
    correctIndex: 2,
    explanation:
      'Stereotypes prevent seeing group members as individuals, blind us to intra-group variety, and cause moral distancing; cultural values spark defensiveness because challenges to them feel like attacks on our very selves.',
  },
  {
    id: 'q-m3-30',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'mcq',
    topic: 'Everyday Triggers & Inclusive Language',
    prompt:
      'Under Lesson 4’s everyday conflict triggers and UNESCO (1995) Tolerance Education guidelines, which pair correctly identifies destructive habits and recommended word shifts?',
    options: [
      'Silence and delegation; shifting from "human" to "man" and "heavy" to "fat"',
      'Nagging and character assassination; saying "human" and "elderly" over "man/old"',
      'Arbitration and patience; replacing "elderly" with "old" and "Blacks" with "Negroes"',
      'Active listening and humor; emphasizing fixed stereotypes to simplify discussions',
    ],
    correctIndex: 1,
    explanation:
      'Lesson 4 flags nagging, meddling, and character assassination among destructive behaviors, while UNESCO (1995) advocates inclusive terms ("human" not "man", "elderly" not "old", "heavy" not "fat").',
  },
  {
    id: 'q-m3-31',
    moduleId: 3,
    lessonId: 'm3-l5',
    type: 'mcq',
    topic: 'Applying the ABC Conflict Triangle',
    prompt:
      'When applying Galtung’s ABC Conflict Triangle (Schilling, 2012; Rychar & Mason, 2005), how must practitioners construct triangles and evaluate interventions?',
    options: [
      'Draw a single combined triangle for all groups and test solely legal budgets',
      'Focus exclusively on Attitude fears while omitting economic land structures',
      'Complete one triangle per major group and evaluate Behavior, Attitude, Context',
      'Map visible riots only since hidden beliefs cannot change during fieldwork',
    ],
    correctIndex: 2,
    explanation:
      'Practitioners must complete ONE separate ABC triangle for EACH major conflict group, then answer three diagnostic questions checking Behavior impact, Attitude perception, and Context improvement.',
  },
  {
    id: 'q-m3-32',
    moduleId: 3,
    lessonId: 'm3-l6',
    type: 'mcq',
    topic: 'Conflict Tree Layers & Priorities',
    prompt:
      'In Conflict Tree Analysis (Module 3 Lesson 6), why do peacebuilders distinguish "static" Roots from "moving" Branches and Leaves?',
    options: [
      'Roots require quick cash fixes; Branches require multi-decade structural law reform',
      'Roots and Leaves represent identical short-term emotions with zero causal links',
      'Trunk cards show outside donors while Leaves reveal each group’s sacred rituals',
      'Roots demand long-term development; moving Branches need rapid timely diplomacy',
    ],
    correctIndex: 3,
    explanation:
      'Roots (structural/static factors) change slowly through long-term development cooperation—and if ignored, conflict resurfaces—whereas dynamic Branches/Leaves shift fast and call for nimble diplomacy ("quick money > big money").',
  },
  {
    id: 'q-m3-33',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'mcq',
    topic: 'Mindanao Paradox & 6-Point Agenda',
    prompt:
      'Which statement accurately reflects both Mindanao’s socio-economic paradox and President Duterte’s Six-Point Peace and Development Agenda (Module 3 Lesson 7)?',
    options: [
      'Mindanao supplies 100% of banana/rubber exports yet holds 13 of 20 poorest provinces',
      'Mindanao provides 20% of tuna exports yet ranks wealthiest across all ARMM regions',
      'The 6-Point Agenda focused solely on MNLF talks while suspending socio-economic aid',
      'RA 11054 preceded the 2014 CAB and scrapped catch-up growth in conflict zones',
    ],
    correctIndex: 0,
    explanation:
      'Mindanao accounts for 100% of Philippine pineapple, rubber, and banana exports yet contains 13 of the 20 poorest provinces; Duterte’s 6-Point Agenda paired MILF/MNLF/NDF/CPLA talks with socio-economic catch-up and RA 11054.',
  },
  {
    id: 'q-m3-34',
    moduleId: 3,
    lessonId: 'm3-l8',
    type: 'mcq',
    topic: 'Cultural Violence & Ethnic Cleansing Triad',
    prompt:
      'How does Johan Galtung classify the three sides of ethnic cleansing in Lesson 8—and what vital caution does he stress about "Cultural Violence"?',
    options: [
      'Starvation is direct violence; some societies possess innately violent cultures',
      'Massacre is direct, starvation structural, indifference cultural; no culture is violent',
      'Flags and speeches cause physical death directly without structural mediation',
      'Approval of killing is structural violence while rape counts purely as cultural harm',
    ],
    correctIndex: 1,
    explanation:
      'Galtung classifies ethnic cleansing’s massacre as Direct, avoidable starvation/malnutrition as Structural, and treating killing as good or indifferent as Cultural—explicitly warning there are NO "violent cultures," only misused cultural aspects.',
  },
  {
    id: 'q-m3-35',
    moduleId: 3,
    lessonId: 'm3-l9',
    type: 'mcq',
    topic: 'UNSC Res. 1566 & Radicalization',
    prompt:
      'According to Module 3 Lesson 9 (UNESCO, 2017; ADEA), which set lists the three cumulative UNSC Resolution 1566 (2004) criteria for Terrorism and a core research finding on vulnerability?',
    options: [
      'Belief, speech, and protest; poorly educated youths turn violent predictably',
      'Dissent, travel, and encryption; low college grades directly trigger extremism',
      'Intent, Purpose, and Specific Conduct; education level alone never predicts risk',
      'Ideology, wealth, and age; a single uniform timeline marks every recruit',
    ],
    correctIndex: 2,
    explanation:
      'UNSC Res. 1566 defines terrorism by three cumulative criteria—Intent (harm civilians), Purpose (provoke terror/coerce governments), and Specific Conduct (treaty offences)—while studies confirm education level is not a reliable predictor.',
  },
  {
    id: 'q-da-96',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Tolerance Diversity Analogy',
    prompt:
      'In Lesson 4’s Tolerance Education guidelines (UNESCO, 1995), what two-word culinary analogy celebrates how distinct cultures retain their unique flavor while enriching a diverse whole?',
    acceptedAnswers: ['fruit salad'],
    canonicalAnswer: 'Fruit salad',
    explanation:
      'Tolerance Education uses the "fruit salad" analogy: distinct fruits mix to make a delicious whole without erasing each fruit’s unique character.',
  },
  {
    id: 'q-da-97',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Interpersonal Escalation Trigger',
    prompt:
      'Under Lesson 4’s eight everyday causes of conflict (p. 122), what two-word phrase under "Unacceptable Attitudes & Behaviours" describes malicious defamation aimed at ruining a person’s reputation?',
    acceptedAnswers: ['character assassination'],
    canonicalAnswer: 'Character assassination',
    explanation:
      'Item 8 lists defamation / "character assassination" alongside arrogance, meddling, lying, and nagging as direct behavioral sparks of conflict.',
  },
  {
    id: 'q-da-98',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao Colonial Treaties',
    prompt:
      'In the Mindanao historical conflict table (p. 133), what 1636 treaty was concluded between Maguindanao Sultan Kudarat and Spain?',
    acceptedAnswers: ['simuay treaty', 'simuay'],
    canonicalAnswer: 'Simuay Treaty',
    explanation:
      'The 1636 Simuay Treaty between Sultan Kudarat of Maguindanao and Spain preceded the 1645 Sulu–Spanish Treaty.',
  },
  {
    id: 'q-da-99',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Divided Autonomy Decree',
    prompt:
      'Following Marcos’s 1976 Tripoli Agreement and Proclamation 1628, what 1977 Presidential Decree (PD number) formally organized "Divided Autonomy" across Regions IX and XII?',
    acceptedAnswers: ['pd 1618', '1618', 'presidential decree 1618', 'presidential decree no. 1618'],
    canonicalAnswer: 'PD 1618',
    explanation:
      'Proclamation 1628 and PD 1618 (1977) established two separate autonomous regional governments in Regions IX and XII ("Divided Autonomy").',
  },
  {
    id: 'q-da-100',
    moduleId: 3,
    lessonId: 'm3-l8',
    type: 'direct',
    topic: 'Structural Violence Synonym',
    prompt:
      'In Johan Galtung’s Triangle of Violence (Module 3 Lesson 8), what two-word phrase is explicitly given as a synonym for Indirect or Structural Violence?',
    acceptedAnswers: ['social injustice'],
    canonicalAnswer: 'Social injustice',
    explanation:
      'Galtung defines Structural Violence as the avoidable restriction of basic human needs—synonymous with social injustice.',
  },
  {
    id: 'q-da-101',
    moduleId: 3,
    lessonId: 'm3-l9',
    type: 'direct',
    topic: 'Defining Feature of Terrorism',
    prompt:
      'According to Module 3 Lesson 9, what single core emotion (or its synonym "terror") is deliberately created and exploited as a means to an end to distinguish Terrorism from broader violent extremism?',
    acceptedAnswers: ['fear', 'terror'],
    canonicalAnswer: 'Fear (or Terror)',
    explanation:
      'Terrorism is distinguished by the intentional creation and exploitation of fear/terror among civilians to coerce governments or populations.',
  },
  // === EXPANSION BATCH: MODULE 4 (MCQs & Direct) ===
  {
    id: 'q-m4-18',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'mcq',
    topic: 'Thomas-Kilmann Strategic Scenarios',
    prompt:
      'According to Module 4 Lesson 1’s "When to Use" matrix, which scenario calls specifically for Competition rather than Collaboration?',
    options: [
      'Merging insights from diverse viewpoints to build team-wide consensus',
      'Enforcing vital unpopular cost cuts or acting swiftly in an emergency',
      'Testing unspoken assumptions slowly while healing damaged feelings',
      'Building future social credits by yielding when a point matters less',
    ],
    correctIndex: 1,
    explanation:
      'Competition is indicated when quick, decisive action is vital (emergencies) or when implementing essential yet unpopular measures (discipline, cost cutting), whereas Collaboration tests assumptions and merges insights.',
  },
  {
    id: 'q-m4-19',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'mcq',
    topic: 'Elements of Communication (McCormack)',
    prompt:
      'Among the nine essential elements of communication in Module 4 Lesson 2, which pairing correctly distinguishes Encoding from Decoding?',
    options: [
      'Encoding interprets silent posture; Decoding selects an external time',
      'Encoding removes physical noise; Decoding checks institutional rank',
      'Encoding translates ideas into symbols; Decoding interprets received signals',
      'Encoding delivers harsh demands; Decoding avoids offering any feedback',
    ],
    correctIndex: 2,
    explanation:
      'Within the nine communication elements (Speaker, Message, Encoding, Channel/Medium, Decoding, Receiver, Feedback, Context, Barrier), Encoding turns thoughts into transmissible words/signs and Decoding interprets them.',
  },
  {
    id: 'q-m4-20',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'mcq',
    topic: 'Dialogue Failures & Qualities',
    prompt:
      'In Lesson 2’s Dialogue Mechanics table, which set lists ALL FOUR reasons dialogue sometimes fails—and what positive role does "Tension" play among the four qualities?',
    options: [
      'Pride, anger, bias, and hurry; tension acts as hostile leverage to win',
      'Bad disposition, wrong timing, wrong partner, poor prep; tension seeks truth',
      'Quiet silence, empathy, clarity, and wonder; tension ends formal meetings',
      'Weak rank, missing budget, distance, and fear; tension blocks compromise',
    ],
    correctIndex: 1,
    explanation:
      'Dialogue fails due to (1) lack of right disposition, (2) wrong time, (3) wrong partner, or (4) lack of preparation; "Tension" in a good party means constructive yearning to seek the truth alongside Silence, Position, and Patience.',
  },
  {
    id: 'q-m4-21',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'mcq',
    topic: '7-Step Process of Peacebuilding Dialogue',
    prompt:
      'Which combination includes ONLY authentic practices from the seven-step "Process of Dialogue in Peacebuilding" on page 158?',
    options: [
      'Hold closed-door caucuses, keep a tactical reserve, and force ratification',
      'Begin with legal blame, shield core biases, and demand rapid closure',
      'Secure a vote count, limit speaking turns, and uphold fixed positions',
      'Provide a safe place, prioritize the relationship, and hold no hidden agenda',
    ],
    correctIndex: 3,
    explanation:
      'The 7-step Process of Dialogue requires providing a safe place, agreeing on objectives, building communication capacity, prioritizing relationships, staying true to disposition, readiness to change, and having no hidden agenda.',
  },
  {
    id: 'q-m4-22',
    moduleId: 4,
    lessonId: 'm4-l3',
    type: 'mcq',
    topic: 'Active Listening Cautions',
    prompt:
      'Which statement reflects two explicit practical cautions Module 4 Lesson 3 teaches about Active Listening?',
    options: [
      'Mechanical overuse can irritate speakers, and cross-cultural cues diverge',
      'Restating words proves full agreement, and silence signals hostile refusal',
      'Only formal counselors should paraphrase, and pauses require quick fills',
      'Listeners stop sending body cues whenever they stay completely quiet',
    ],
    correctIndex: 0,
    explanation:
      'Lesson 3’s four cautions warn that overused mechanical active listening irritates speakers, divergent cross-cultural emotional cues complicate listening, silent listeners still signal nonverbally, and silence should not be feared.',
  },
  {
    id: 'q-m4-23',
    moduleId: 4,
    lessonId: 'm4-l4',
    type: 'mcq',
    topic: 'Seven Merits of Mediation',
    prompt:
      'Which cluster lists four genuine advantages from the "Seven Merits of Mediation" highlighted in Module 4 Lesson 4?',
    options: [
      'Enforced silence, state verdicts, winner-take-all awards, and fast fines',
      'Economical cost, rapid settlement, high compliance, and customized deals',
      'Public shaming, rigid precedent, secret rulings, and binding jail terms',
      'Zero preparation, one-sided control, fixed slicing, and external judges',
    ],
    correctIndex: 1,
    explanation:
      'The Seven Merits of Mediation are: economical decisions, rapid settlements, mutually satisfactory outcomes, high compliance, comprehensive customized agreements, greater control/predictability, and personal empowerment.',
  },
  {
    id: 'q-m4-24',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'mcq',
    topic: 'Taritib & Ijmah Middle Steps',
    prompt:
      'In Steps c through f of Traditional Mindanao Conflict Resolution (Taritib and Ijmah, pp. 167–168), which sequence bridges selecting the mediator and holding the public Kandori?',
    options: [
      'Pay Hiyas → Trace Salsilah → Convene military court → Sign truce',
      'Choose process → Set counseling → Fix agreement points → Schedule truce',
      'Summon LGUs → Host feast → Ban marriages → Impose court penalties',
      'Draft peace accord → Elect Sultan → Divide land → End kinship visits',
    ],
    correctIndex: 1,
    explanation:
      'After Step a (Conflict Mapping) and Step b (Appointing Mediator), Steps c–f run: Determination of Process → Setting of Counselling Procedures → Setting of Agreements’ Points → Schedule of Settlement, leading to Step g (Kandori).',
  },
  {
    id: 'q-m4-25',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'mcq',
    topic: 'Salsilah 3-Step Method',
    prompt:
      'In what three-step sequence does Salsilah operate as a Mindanao conflict resolution tool (Module 4 Lesson 5)?',
    options: [
      'Collect Hiyas → Invite news media → Announce a public truce vote',
      'File civil suit → Cross-examine elders → Enforce binding arbitration',
      'Trace kin via respected relative → Gather/analyze facts → Propose settlement',
      'Pause family ties → Partition clan territory → Draft written statutes',
    ],
    correctIndex: 2,
    explanation:
      'Salsilah runs in 3 steps: (1) identify respected common relatives to serve as mediator and trace shared ancestry; (2) gather facts and analyze the dispute; (3) formulate fair settlement propositions anchored in shared kinship.',
  },
  {
    id: 'q-da-102',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'direct',
    topic: 'Castro & Galace Figure 2 Outcome',
    prompt:
      'In Castro & Galace’s (2010) Figure 2 diagram (p. 151), what single outcome word appears directly beside Avoidance ("movements away")?',
    acceptedAnswers: ['deadlock'],
    canonicalAnswer: 'Deadlock',
    explanation:
      'Figure 2 associates Avoidance ("movements away") with Deadlock, contrasting with Win–Win Cooperation and Win–Lose Confrontation.',
  },
  {
    id: 'q-da-103',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'direct',
    topic: 'Three Steps to Dialogue',
    prompt:
      'After Step 1 ("Know Where You Stand") and Step 2 ("Meet the Other"), what is the exact title of Step 3 in the "Three (3) Steps to Dialogue" infographic on page 158?',
    acceptedAnswers: ['see what we can do together'],
    canonicalAnswer: 'See What We Can Do Together',
    explanation:
      'Step 3 ("See What We Can Do Together") moves dialogue partners from exploring interests into generating options, problem-solving, and joint action.',
  },
  {
    id: 'q-da-104',
    moduleId: 4,
    lessonId: 'm4-l4',
    type: 'direct',
    topic: 'Mediation Intervention Phase',
    prompt:
      'In the Mediator’s Intervention Process diagram (p. 164), what hyphenated phase precedes the formal Mediation Table and encompasses Conciliation and Conflict Mapping?',
    acceptedAnswers: ['pre-mediation', 'pre mediation', 'premediation'],
    canonicalAnswer: 'Pre-Mediation',
    explanation:
      'The intervention process runs across three stages: Pre-Mediation (Conciliation & Conflict Mapping) → Mediation Table (7 steps) → Post-Mediation (Monitoring & Evaluation).',
  },
  {
    id: 'q-da-105',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Islamic Scholars in Taritib',
    prompt:
      'Alongside traditional royal leaders (Panorogonan), what Arabic term denotes the body of Islamic religious scholars who resolve disputes by consensus under Taritib and Ijmah (p. 167)?',
    acceptedAnswers: ['ulama', 'ulema'],
    canonicalAnswer: 'Ulama',
    explanation:
      'Under Taritib and Ijmah, disputes are resolved consensually by a Group of Ulama (Islamic religious scholars) or Panorogonan (traditional leaders).',
  },
  // === EXPANSION BATCH: MODULE 5 (MCQs & Direct) ===
  {
    id: 'q-m5-11',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'mcq',
    topic: 'Resolution vs. Transformation Table',
    prompt:
      'In Lederach’s side-by-side comparison table (Module 5 Lesson 1), which contrast distinguishes Conflict Transformation from Conflict Resolution?',
    options: [
      'Resolution heals old wounds; Transformation seeks a rapid truce',
      'Resolution stops the pain fast; Transformation shifts views and builds right ties',
      'Resolution reforms unjust systems; Transformation restores old status quo',
      'Resolution empowers everyone; Transformation focuses only on one episode',
    ],
    correctIndex: 1,
    explanation:
      'Conflict Resolution focuses on containing the immediate episode, ending discomfort quickly, and restoring the status quo, whereas Transformation heals wounds, shifts perceptions, and builds "right relationships."',
  },
  {
    id: 'q-m5-12',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'mcq',
    topic: 'Lederach’s Hands, Legs & Feet',
    prompt:
      'In John Paul Lederach’s journey metaphor, what distinct ideas do the Hands and the Legs & Feet contribute to conflict transformation?',
    options: [
      'Hands represent conceptual framing; Legs represent silent contemplation',
      'Hands symbolize personal anger; Legs avoid systemic social structures',
      'Hands build constructive change platforms; Legs tackle two justice paradoxes',
      'Hands pursue short ceasefires; Legs enforce uniform global laws alone',
    ],
    correctIndex: 2,
    explanation:
      'Hands denote "constructive change processes" (verb + adjective, designing platforms for change), while Legs & Feet address two paradoxes—reducing violence and increasing justice across direct interaction AND social structures.',
  },
  {
    id: 'q-m5-13',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'mcq',
    topic: 'Hugh Miall’s Expanded Triangle',
    prompt:
      'How does Hugh Miall (2004) map Galtung’s three original ABC elements—Contradiction, Attitude, and Behavior—onto wider conflict transformation dynamics?',
    options: [
      'Contradiction → Culture; Attitude → Borders; Behavior → Lawsuits',
      'Contradiction → Context; Attitude → Memory; Behavior → Relation',
      'Contradiction → Emotion; Attitude → Weapons; Behavior → Economics',
      'Contradiction → Trauma; Attitude → Policy; Behavior → Sovereignty',
    ],
    correctIndex: 1,
    explanation:
      'Miall (2004) expands Galtung’s ABC triangle by linking Contradiction → Context (governance/global backdrop), Attitude → Memory (socially constructed grievances), and Behavior → Relation.',
  },
  {
    id: 'q-m5-14',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'mcq',
    topic: 'Miall’s Transformation Timescales',
    prompt:
      'According to Hugh Miall’s Table 1 and analysis in Module 5 Lesson 1, how do the five transformers differ in timescale and pattern?',
    options: [
      'Actor and Issue shifts span centuries; Context shifts overnight',
      'All five levels require identical long-term generational treaties',
      'Context and Structure shift slowly; Actor, Issue, and Personal shift rapidly',
      'Personal gestures come last and never trigger turning points early',
    ],
    correctIndex: 2,
    explanation:
      'Context and Structure transformations take place over long timescales, whereas Actor, Issue, and Personal/Elite transformations occur more rapidly and sequentially, alternating between turning points and sticking points.',
  },
  {
    id: 'q-m5-15',
    moduleId: 5,
    lessonId: 'm5-l2',
    type: 'mcq',
    topic: 'Physical vs. Spiritual Healing',
    prompt:
      'How does Module 5 Lesson 2 differentiate Physical Healing from Spiritual Healing in post-conflict recovery?',
    options: [
      'Physical Healing treats body exhaustion/harm; Spiritual Healing mends grief and spirit',
      'Physical Healing relies on prayer alone; Spiritual Healing covers hospital surgery',
      'Physical Healing seeks quick vengeance; Spiritual Healing ignores bodily fatigue',
      'Both tracks address purely medical injuries through clinical diet and rest',
    ],
    correctIndex: 0,
    explanation:
      'Physical Healing restores the body from exhaustion, trauma tension, and physical injury, while Spiritual Healing addresses inner grief, bitterness, and broken trust through empathy, reflection, prayer, and moral renewal.',
  },
  {
    id: 'q-m5-16',
    moduleId: 5,
    lessonId: 'm5-l2',
    type: 'mcq',
    topic: 'Mind Yourself vs. Mind Others',
    prompt:
      'Under Lesson 2’s twenty-item healing checklist, which pair accurately places practices inside "Mind Yourself" versus "Mind Others"?',
    options: [
      'Mind Yourself: watch joyful movies · Mind Others: offer quiet prayer',
      'Mind Yourself: hire a therapist · Mind Others: undo toxic habits',
      'Mind Yourself: spend quiet time · Mind Others: read inspirational books',
      'Mind Yourself: thank God daily · Mind Others: reflect privately alone',
    ],
    correctIndex: 2,
    explanation:
      '"Mind Yourself" covers spending quiet time, reflecting, learning from mistakes, staying positive/healthy, and knowing needs; "Mind Others" covers sympathy, trusted talks, expert counseling, family support, inspirational books, and joyful movies.',
  },
  {
    id: 'q-m5-17',
    moduleId: 5,
    lessonId: 'm5-l3',
    type: 'mcq',
    topic: 'Humility Expressions Sequence',
    prompt:
      'What exact four-step sequence of the "Expressions of Humility" moves disputants from brokenness toward genuine reconciliation (Module 5 Lesson 3)?',
    options: [
      'Demand apology → Debate fault → Forget injury → Draft new rules',
      'Feel guilt silently → Avoid the partner → Pray privately → Wait',
      'Admit fault → Blame structure → Offer gift → Silence lingering grief',
      'Recognize hurt → Admit fault → Say "I am sorry" → Ask/grant forgiveness',
    ],
    correctIndex: 3,
    explanation:
      'The four sequential expressions of humility are: (1) Recognizing the hurt or brokenness → (2) Admitting your fault → (3) Sending the message "I am sorry" and "I regret" → (4) Asking for and granting forgiveness.',
  },
  {
    id: 'q-m5-18',
    moduleId: 5,
    lessonId: 'm5-l3',
    type: 'mcq',
    topic: 'MSU MINSUPALA Peace Mission',
    prompt:
      'How does Module 5 Lesson 3 close FPE 101 regarding Mindanao State University (MSU) and peace educators across MINSUPALA?',
    options: [
      'MSU restricts peace study solely to graduate diplomats in urban centers',
      'MSU transforms teachers first as living mediums of peace in MINSUPALA',
      'Peace education ends once classroom students memorize treaty dates',
      'Cultural songs replace structural transformation across southern provinces',
    ],
    correctIndex: 1,
    explanation:
      'Page 187 frames MSU’s mission in MINSUPALA (Mindanao, Sulu, Palawan) as transforming both students and FPE 101 teachers first into living mediums promoting a culture of peace where children sing, dance, and laugh together.',
  },
  {
    id: 'q-da-106',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'direct',
    topic: 'Lederach’s Journey Metaphor',
    prompt:
      'In John Paul Lederach’s journey metaphor (p. 173), which body part stands for "constructive change processes"—designing creative platforms where "constructive" acts as both verb and adjective?',
    acceptedAnswers: ['hands'],
    canonicalAnswer: 'Hands',
    explanation:
      'Hands symbolize hands-on practice building constructive platforms and change processes that shift destructive patterns.',
  },
  {
    id: 'q-da-107',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'direct',
    topic: 'Lederach’s Action Metaphor',
    prompt:
      'Which paired body parts in Lederach’s journey metaphor engage the two paradoxes of reducing violence and increasing justice across BOTH direct interaction and social structures?',
    acceptedAnswers: ['legs and feet', 'legs & feet', 'feet and legs'],
    canonicalAnswer: 'Legs and Feet',
    explanation:
      'Legs and Feet symbolize action on the ground—engaging both direct face-to-face relationships and wider social structures.',
  },
  {
    id: 'q-da-108',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'direct',
    topic: 'Miall’s Attitude Link',
    prompt:
      'In Hugh Miall’s (2004) expansion of Galtung’s ABC Conflict Triangle, Attitude (A) is explicitly paired with what six-letter word describing how groups socially construct past grievances?',
    acceptedAnswers: ['memory', 'memories'],
    canonicalAnswer: 'Memory',
    explanation:
      'Miall links Contradiction → Context, Attitude → Memory (socially constructed historical narratives), and Behavior → Relation.',
  },
  {
    id: 'q-da-109',
    moduleId: 5,
    lessonId: 'm5-l2',
    type: 'direct',
    topic: 'Four Healing Strategies',
    prompt:
      'Under the four healing strategies in Module 5 Lesson 2, which two-word strategy includes spending quiet time, reflecting on what happened, and learning from your mistakes?',
    acceptedAnswers: ['mind yourself'],
    canonicalAnswer: 'Mind Yourself',
    explanation:
      '"Mind Yourself" centers on quiet reflection, self-care, learning from mistakes, and staying positive and mindful of personal needs.',
  },
  {
    id: 'q-da-110',
    moduleId: 5,
    lessonId: 'm5-l2',
    type: 'direct',
    topic: 'Four Healing Strategies',
    prompt:
      'Under the four healing strategies in Module 5 Lesson 2, which three-word strategy specifically centers on constant prayer, asking mercy and forgiveness, and giving thanks?',
    acceptedAnswers: ['talk to god'],
    canonicalAnswer: 'Talk to God',
    explanation:
      '"Talk to God" covers offering constant prayer, asking mercy, forgiveness, and guidance, and cultivating gratitude to God.',
  },

  // =========================================================================
  // PAST EXAM VERIFIED BANK (MIDTERM EXAM B4-4 & MODULE 2 QUIZ)
  // =========================================================================
  {
    id: 'q-past-mid-1',
    moduleId: 1,
    lessonId: 'm1-l2',
    type: 'mcq',
    topic: 'Negative Peace vs. Structural Violence',
    prompt:
      'A local municipal council passes a law banning open physical fighting and imposing curfews. However, minority ethnic groups in the area remain denied access to public healthcare and clean drinking water. How would peace education concepts analyze this scenario?',
    options: [
      'The municipality has achieved Positive Peace since physical violence has ceased.',
      'The municipality has reached Structural Harmony through effective legal enforcement.',
      'The municipality exhibits Negative Peace while structural violence persists.',
      'The municipality exhibits Ecological Violence disguised as intergroup conflict.',
    ],
    correctIndex: 2,
    explanation:
      'Stopping overt fighting creates only Negative Peace (absence of direct violence); denying healthcare and clean water to minorities demonstrates ongoing structural violence (injustice).',
    isPastExam: true,
    pastExamSource: 'Midterm Part I #1',
  },
  {
    id: 'q-past-mid-2',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'mcq',
    topic: 'UNESCO Constitution Premise',
    prompt:
      'Following WWII, UNESCO proclaimed: "Since wars begin in the minds of men, it is in the minds of men that the defenses of peace must be constructed." Which peace education concept best reflects this premise?',
    options: [
      'Peace is primarily an external geopolitical treaty signed by sovereign nations.',
      'Peace is transformative and requires reshaping cognitive and ethical mindsets.',
      'Peace relies solely on disarming military nuclear weapons and small arms.',
      'Peace is achieved exclusively through institutional legal enforcement programs.',
    ],
    correctIndex: 1,
    explanation:
      'UNESCO’s preamble underscores that lasting peace must transform inner values, attitudes, prejudices, and ethical mindsets rather than relying solely on external treaties or arms cuts.',
    isPastExam: true,
    pastExamSource: 'Midterm Part I #2',
  },
  {
    id: 'q-past-mid-3',
    moduleId: 3,
    lessonId: 'm3-l2',
    type: 'mcq',
    topic: 'Constructive Conflict ("Creation With")',
    prompt:
      'Teacher Maria notices two students arguing over leadership in a class project. Instead of imposing a decision, she guides them to articulate their goals, listen actively, and co-create a joint workflow. Which conflict orientation is Teacher Maria demonstrating?',
    options: [
      '"Power Over" practiced through authoritative classroom compliance',
      '"Creation With" practiced through constructive conflict resolution',
      'Intrapersonal conflict avoidance through silent compromise',
      'Nonviolent coercion practiced through administrative intervention',
    ],
    correctIndex: 1,
    explanation:
      'Christine (2016) defines constructive conflict as "Creation With"—respecting each person’s autonomy and listening actively to co-create shared solutions instead of imposing "Power Over."',
    isPastExam: true,
    pastExamSource: 'Midterm Part I #3',
  },
  {
    id: 'q-past-mid-4',
    moduleId: 3,
    lessonId: 'm3-l8',
    type: 'mcq',
    topic: 'Violence & Young’s Oppression',
    prompt:
      'An indigenous community in Mindanao is forcibly displaced due to large-scale mining operations authorized by national legislation. According to Galtung’s and Iris Young’s frameworks, what forms of violence and oppression are most prominently at play?',
    options: [
      'Direct physical assault alongside Approach–Avoidance conflict',
      'Socio-cultural prejudice alongside Cultural Imperialism',
      'Structural and Ecological violence with Exploitation and Marginalization',
      'Interpersonal bullying alongside Intragroup Coercion',
    ],
    correctIndex: 2,
    explanation:
      'Legally backed displacement for extractive profit damages land/water (Ecological Violence) through unjust law (Structural Violence), while stripping indigenous wealth (Exploitation) and pushing communities aside (Marginalization).',
    isPastExam: true,
    pastExamSource: 'Midterm Part I #4',
  },
  {
    id: 'q-past-mid-5',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'mcq',
    topic: 'Intrapersonal Dilemmas',
    prompt:
      'A student is offered two prestigious international scholarships, both requiring full-time commitment in different countries during the exact same semester. What type of intrapersonal conflict is the student experiencing?',
    options: [
      'Avoidance–Avoidance Conflict',
      'Approach–Approach Conflict',
      'Approach–Avoidance Conflict',
      'Intergroup Loyalty Conflict',
    ],
    correctIndex: 1,
    explanation:
      'Verified key: Approach–Approach Conflict arises when one person must choose between two desirable (positive) options that cannot both be taken simultaneously (not Intergroup Conflict).',
    isPastExam: true,
    pastExamSource: 'Midterm Part I #5',
  },
  {
    id: 'q-past-mid-6',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'mcq',
    topic: 'Bases of Interpersonal Power',
    prompt:
      'A company executive offers a promotion and financial bonus to an employee who agrees to support an unethical policy. Which source of interpersonal power is the executive leveraging?',
    options: [
      'Legitimate Power',
      'Referent Power',
      'Reward Power',
      'Expert Power',
    ],
    correctIndex: 2,
    explanation:
      'Hellriegel & Slocum (2010) define Reward Power as influencing others by offering desirable incentives such as pay raises, bonuses, or promotions.',
    isPastExam: true,
    pastExamSource: 'Midterm Part I #6',
  },
  {
    id: 'q-past-mid-7',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'mcq',
    topic: 'Approach–Avoidance Dilemma',
    prompt:
      'A student wants to run for student council president to gain leadership experience, but fears the overwhelming workload will ruin their academic standing. This scenario represents:',
    options: [
      'Approach–Approach Intrapersonal Conflict',
      'Approach–Avoidance Intrapersonal Conflict',
      'Intragroup Structural Conflict',
      'Avoidance–Avoidance Intrapersonal Conflict',
    ],
    correctIndex: 1,
    explanation:
      'Approach–Avoidance Intrapersonal Conflict occurs when a single option (running for president) carries both an appealing reward (experience) and a threatening drawback (academic strain).',
    isPastExam: true,
    pastExamSource: 'Midterm Part I #7',
  },
  {
    id: 'q-past-mid-8',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'mcq',
    topic: 'Scopes of Peace Education',
    prompt:
      'A nation state disarms its military forces, closes nuclear weapon facilities, and institutes school programs on anti-bullying. Which two branches of Peace Education are directly being applied?',
    options: [
      'Gender-Fair Education and Interfaith Education',
      'Disarmament Education and Conflict Resolution Education',
      'Global Education and Development Education',
      'Environmental Education and Human Rights Education',
    ],
    correctIndex: 1,
    explanation:
      'Reducing weapons and nuclear arsenals reflects Disarmament Education, while school anti-bullying and peer peacemaking reflect Conflict Resolution Education.',
    isPastExam: true,
    pastExamSource: 'Midterm Part I #8',
  },
  {
    id: 'q-past-mid-9',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'mcq',
    topic: 'Sharp’s Mechanisms of Change',
    prompt:
      'During a factory strike, workers peacefully sit down on the assembly floor, blocking production until management agrees to renegotiate wage structures. Which mechanism of nonviolent change occurs if management is forced to yield because operations cannot continue?',
    options: [
      'Conversion',
      'Accommodation',
      'Nonviolent Coercion',
      'Disintegration',
    ],
    correctIndex: 2,
    explanation:
      'In Gene Sharp’s (2005) four mechanisms, Nonviolent Coercion compels rulers or managers to yield against their will because nonviolent action removes their operational power.',
    isPastExam: true,
    pastExamSource: 'Midterm Part I #9',
  },
  {
    id: 'q-past-mid-10',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'mcq',
    topic: 'Bias Escalation Sequence',
    prompt:
      'A job recruiter holds the personal belief that older workers are slow, feels uncomfortable around them, and automatically rejects applicants over age 50. What sequence of concepts is demonstrated here?',
    options: [
      'Prejudice – Stereotype – Oppression',
      'Stereotype – Prejudice – Discrimination',
      'Discrimination – Oppression – Stereotype',
      'Cultural Imperialism – Exploitation – Powerlessness',
    ],
    correctIndex: 1,
    explanation:
      'Generalizing that older workers are slow is a Stereotype (cognitive belief); feeling uncomfortable is Prejudice (attitude); rejecting applicants is Discrimination (harmful action).',
    isPastExam: true,
    pastExamSource: 'Midterm Part I #10',
  },
  {
    id: 'q-past-mid-11',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'mcq',
    topic: 'Interfaith Peace Education',
    prompt:
      'A peace advocate organizes an interfaith dialogue between Christian and Muslim youth to address historical biases and religious hate crimes in a region. Which scope of peace education does this activity fulfill?',
    options: [
      'Development Education',
      'Interfaith Education',
      'Global Education',
      'Disarmament Education',
    ],
    correctIndex: 1,
    explanation:
      'Interfaith Education (Puett, 2005) cultivates dialogue, mutual respect, and cooperation across religious communities to counter prejudice and sectarian violence.',
    isPastExam: true,
    pastExamSource: 'Midterm Part I #11',
  },
  {
    id: 'q-past-mid-12',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'mcq',
    topic: 'Avoidance–Avoidance Dilemma',
    prompt:
      'A community leader faces two options: pay an exorbitant illegal extortion fee to gang leaders or risk having his family business vandalized. What form of intrapersonal conflict does this represent?',
    options: [
      'Approach–Approach Conflict',
      'Approach–Avoidance Conflict',
      'Avoidance–Avoidance Conflict',
      'Referent–Coercive Conflict',
    ],
    correctIndex: 2,
    explanation:
      'Verified key: Choosing between two negative, unwanted threats (paying extortion vs. business destruction) is an Avoidance–Avoidance intrapersonal conflict ("Referent–Coercive" is not an intrapersonal type).',
    isPastExam: true,
    pastExamSource: 'Midterm Part I #12',
  },
  {
    id: 'q-past-mid-13',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'mcq',
    topic: 'Expert Power vs. Legitimate Power',
    prompt:
      'In a class project, a student who is a master programmer guides the team on software design, and the group defers to her judgment. What power dynamic is operating?',
    options: [
      'Legitimate Power',
      'Expert Power',
      'Coercive Power',
      'Referent Power',
    ],
    correctIndex: 1,
    explanation:
      'Verified key: Deference to specialized skill and technical competence (master programmer) illustrates Expert Power, whereas Legitimate Power comes from holding a formal office or appointed title.',
    isPastExam: true,
    pastExamSource: 'Midterm Part I #13',
  },
  {
    id: 'q-past-mid-14',
    moduleId: 1,
    lessonId: 'm1-l4',
    type: 'mcq',
    topic: 'Flower-Petal Model Branches',
    prompt:
      'A practitioner following the Flower-Petal Model of Peace Education designs a module on "Dismantling the Culture of War." Which unit activity best aligns with this branch?',
    options: [
      'Studying daily mindfulness and personal stress management routines.',
      'Analyzing global arms trading, military budgets, and nonviolent strategies.',
      'Planting trees to curb soil erosion and local environmental degradation.',
      'Celebrating folk music, regional heritage, and culinary diversity.',
    ],
    correctIndex: 1,
    explanation:
      'The "Dismantling the Culture of War" petal (Cawagas & Toh, 2002) focuses directly on disarmament, military spending, nuclear/small arms reduction, and nonviolent alternatives to war.',
    isPastExam: true,
    pastExamSource: 'Midterm Part I #14',
  },
  {
    id: 'q-past-mid-15',
    moduleId: 3,
    lessonId: 'm3-l1',
    type: 'mcq',
    topic: 'Perceptual & Emotional Dimensions',
    prompt:
      'A mediator notices that two negotiating groups agree on the facts, but one group feels deeply humiliated by how the other group communicated. Which perspective on conflict best explains this barrier?',
    options: [
      'Conflict is strictly an objective dispute over tangible physical resources.',
      'Conflict involves perceptions, communication interactions, and feelings.',
      'Conflict is an inevitable outcome of personal approach–avoidance loops.',
      'Conflict cannot be resolved peacefully once direct violence is threatened.',
    ],
    correctIndex: 1,
    explanation:
      'Wall (1985), Conrad (1991), and Glasl (1994) highlight that conflict is shaped not just by material facts, but by differing perceptions, communication patterns, and wounded feelings.',
    isPastExam: true,
    pastExamSource: 'Midterm Part I #15',
  },
  {
    id: 'q-past-mid-16',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'mcq',
    topic: 'Young’s Face of Oppression',
    prompt:
      'A society forces minority cultures to abandon their native languages and adopt the dominant culture’s language in all schools and public offices. According to Iris Marion Young, this face of oppression is:',
    options: [
      'Exploitation',
      'Powerlessness',
      'Cultural Imperialism',
      'Marginalization',
    ],
    correctIndex: 2,
    explanation:
      'Cultural Imperialism establishes the ruling class’s language, norms, and beliefs as the universal standard while erasing minority cultural identities.',
    isPastExam: true,
    pastExamSource: 'Midterm Part I #16',
  },
  {
    id: 'q-past-mid-17',
    moduleId: 2,
    lessonId: 'm2-l5',
    type: 'mcq',
    topic: 'Levels of Jihad in Islam',
    prompt:
      'In Islamic peace theology, a Muslim engages in daily self-discipline, reducing personal anger, and avoiding corrupt gains. What level of Jihad is being practiced?',
    options: [
      'External Jihad against armed aggression',
      'Structural Jihad of state governance',
      'Inner Jihad (Jihad against the self)',
      'Defensive Jihad of the physical sword',
    ],
    correctIndex: 2,
    explanation:
      'Subduing ego, anger, and greed within one’s own soul is Greater / Inner Jihad (Jihad An-Nafs), ranked higher than external defensive struggle.',
    isPastExam: true,
    pastExamSource: 'Midterm Part I #17',
  },
  {
    id: 'q-past-mid-18',
    moduleId: 2,
    lessonId: 'm2-l6',
    type: 'mcq',
    topic: 'Shalom & Economic Justice',
    prompt:
      'A Christian peace scholar argues that true peace cannot exist if poor farmers are cheated out of their fair wage, even if no fighting occurs. Which concept of peace does this view mirror?',
    options: [
      'Negative Peace via Ceasefire',
      'Hebrew concept of Shalom',
      'Intrapersonal Avoidance',
      'Coercive Harmonization',
    ],
    correctIndex: 1,
    explanation:
      'Verified key: Hebrew Shalom denotes holistic wholeness, well-being, health, and justice ("Justice and peace kiss," Ps 85:10)—meaning fair wages and dignity, not merely silent ceasefire or coercion.',
    isPastExam: true,
    pastExamSource: 'Midterm Part I #18',
  },
  {
    id: 'q-past-mid-19',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'mcq',
    topic: 'Taoist Governance',
    prompt:
      'A Taoist philosopher advises a ruler to reduce heavy taxes, avoid aggressive warfare, and allow citizens to live simply without forced state control. Which core Taoist concept guides this advice?',
    options: [
      'Jen (Benevolence)',
      'Dharma (Moral Duty)',
      'Wu-wei (Not forcing)',
      'Ahimsa (Non-harming)',
    ],
    correctIndex: 2,
    explanation:
      'Lao Tzu’s principle of Wu-wei ("non-action" / unforced harmony with the Tao) inspires gentle governance: "The leader governs best who governs least."',
    isPastExam: true,
    pastExamSource: 'Midterm Part I #19',
  },
  {
    id: 'q-past-mid-20',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'mcq',
    topic: 'Jain Radical Non-Harming',
    prompt:
      'A practitioner of Jainism wears a cloth over their mouth and sweeps the ground before walking to avoid accidentally harming microscopic organisms or insects. Which primary virtue is being strictly observed?',
    options: [
      'Satya',
      'Ahimsa',
      'Asteya',
      'Aparigraha',
    ],
    correctIndex: 1,
    explanation:
      'Ahimsa (absolute non-harming to every living jiva/soul) is Jainism’s supreme vow, motivating extreme daily precautions to avoid injuring even tiny insects.',
    isPastExam: true,
    pastExamSource: 'Midterm Part I #20',
  },
  {
    id: 'q-past-mid-enum-1',
    moduleId: 1,
    lessonId: 'm1-l3',
    type: 'mcq',
    topic: 'Midterm Enumeration: 4 Components of Peace',
    prompt:
      'In Part II Enumeration of the Midterm Exam, which exact list names the FOUR Components of Peace taught in Module 1 Lesson 3?',
    options: [
      'Harmony with God, Self, Others (Kapwa), and Nature',
      'Personal Faith, Civic Love, Legal Justice, and Humility',
      'Negative Peace, Truce, Disarmament, and State Security',
      'Spiritual Purity, Wealth, Dialogue, and National Pride',
    ],
    correctIndex: 0,
    explanation:
      'Verified key: Module 1 Lesson 3 establishes four interrelated components—Harmony with God (Sacred Source), Self, Others (Kapwa), and Nature (not abstract traits like "humility").',
    isPastExam: true,
    pastExamSource: 'Midterm Part II #21',
  },
  {
    id: 'q-past-mid-enum-2',
    moduleId: 3,
    lessonId: 'm3-l2',
    type: 'mcq',
    topic: 'Midterm Enumeration: Benefits of Conflict',
    prompt:
      'In Sherrie Campbell’s framework (Midterm Exam Items 49–50), which pair identifies two authentic personal/relational benefits of constructive conflict?',
    options: [
      'Winning moral superiority and forcing silent obedience',
      'Eliminating every disagreement and hiding unmet personal needs',
      'Silencing unpopular views and avoiding all candid boundaries',
      'Verbalizing needs and learning to listen and differentiate',
    ],
    correctIndex: 3,
    explanation:
      'Campbell’s 10 benefits of conflict include opening eyes to new ideas, verbalizing needs, teaching flexibility and listening, revealing patterns, practicing communication, setting limits, and differentiating ourselves.',
    isPastExam: true,
    pastExamSource: 'Midterm Part II #49–50',
  },
  {
    id: 'q-past-mid-id-2',
    moduleId: 1,
    lessonId: 'm1-l2',
    type: 'direct',
    topic: 'Absence of Direct Violence',
    prompt:
      'Identify the state of peace defined strictly as the absence of direct, physical violence or war.',
    acceptedAnswers: ['negative peace'],
    canonicalAnswer: 'Negative Peace',
    explanation:
      'Verified key: Absence of direct physical violence or war is Negative Peace (not Positive Peace, which additionally removes structural and cultural injustice).',
    isPastExam: true,
    pastExamSource: 'Midterm Part III #2',
  },
  {
    id: 'q-past-mid-id-3',
    moduleId: 3,
    lessonId: 'm3-l8',
    type: 'direct',
    topic: 'Systemic Social Harm',
    prompt:
      'Identify the harm built directly into social systems, laws, or institutions resulting in poverty, exclusion, and inequality.',
    acceptedAnswers: ['structural violence', 'indirect violence', 'indirect/structural violence'],
    canonicalAnswer: 'Structural violence',
    explanation:
      'Verified key: Built-in institutional harm restricting human needs is Structural (Indirect) Violence, synonymous with social injustice.',
    isPastExam: true,
    pastExamSource: 'Midterm Part III #3',
  },
  {
    id: 'q-past-mid-id-4',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'direct',
    topic: 'Post-1989 Children’s Rights Era',
    prompt:
      'Identify the historical milestone/era in peace education (post-1989) that emphasizes children’s rights to peace, protection, dignity, and nonviolence.',
    acceptedAnswers: [
      'un crc',
      'crc',
      '1989 un crc',
      'convention on the rights of the child',
      'un convention on the rights of the child',
      'childrens rights era',
      'children rights era',
    ],
    canonicalAnswer: '1989 UN CRC (Convention on the Rights of the Child)',
    explanation:
      'Ian Harris (2008) marks the post-1989 adoption of the UN Convention on the Rights of the Child (CRC) as anchoring child-centered rights to peace and protection.',
    isPastExam: true,
    pastExamSource: 'Midterm Part III #4',
  },
  {
    id: 'q-past-mid-id-5',
    moduleId: 1,
    lessonId: 'm1-l1',
    type: 'direct',
    topic: 'Child-Centered Peace Educator',
    prompt:
      'Name the pioneering Italian physician and educator who developed child-centered learning environments conducive to peace.',
    acceptedAnswers: ['maria montessori', 'montessori'],
    canonicalAnswer: 'Maria Montessori',
    explanation:
      'Italian physician and educator Maria Montessori championed child-centered classrooms fostering inner respect, peace, and human solidarity.',
    isPastExam: true,
    pastExamSource: 'Midterm Part III #5',
  },
  {
    id: 'q-past-mid-id-6',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'direct',
    topic: 'Conflict Within One Person',
    prompt:
      'Identify the specific level of conflict occurring within a single individual.',
    acceptedAnswers: ['intrapersonal conflict', 'intrapersonal'],
    canonicalAnswer: 'Intrapersonal conflict',
    explanation:
      'Intrapersonal conflict occurs internally within an individual (Approach–Approach, Avoidance–Avoidance, Approach–Avoidance).',
    isPastExam: true,
    pastExamSource: 'Midterm Part III #6',
  },
  {
    id: 'q-past-mid-id-7',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'direct',
    topic: 'Positional Authority Power',
    prompt:
      'Identify the type of interpersonal power that relies on an individual’s official role, title, or formal authority.',
    acceptedAnswers: ['legitimate power', 'legitimate'],
    canonicalAnswer: 'Legitimate power',
    explanation:
      'Legitimate power stems from formal organizational rank, office, or institutional authority held by a leader.',
    isPastExam: true,
    pastExamSource: 'Midterm Part III #7',
  },
  {
    id: 'q-past-mid-id-8',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'direct',
    topic: 'Islam as Way of Life',
    prompt:
      'Identify the overarching Islamic Arabic term for "a complete way of life," guiding belief, conduct, and daily actions.',
    acceptedAnswers: ['deen', 'din'],
    canonicalAnswer: 'Deen',
    explanation:
      'Qur’an 3:19 describes Islam as a complete Deen—encompassing suzerainty, obedience, atonement, and a full rule of life.',
    isPastExam: true,
    pastExamSource: 'Midterm Part III #8 & Part IV #1',
  },
  {
    id: 'q-past-mid-id-9',
    moduleId: 2,
    lessonId: 'm2-l6',
    type: 'direct',
    topic: 'Biblical Wholeness Term',
    prompt:
      'Identify the Hebrew term for peace denoting completeness, wholeness, health, justice, and right relationship.',
    acceptedAnswers: ['shalom'],
    canonicalAnswer: 'Shalom',
    explanation:
      'Hebrew Shalom expresses holistic well-being, health, healing, and just relationships rather than mere cessation of combat.',
    isPastExam: true,
    pastExamSource: 'Midterm Part III #9, IV #3 & Mod 2 Quiz 11D',
  },
  {
    id: 'q-past-mid-id-11',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Buddhist Path Ending Suffering',
    prompt:
      'Identify the Buddhist framework consisting of eight ethical and mental practices designed to eliminate craving and end suffering.',
    acceptedAnswers: ['eightfold path', 'the eightfold path', 'noble eightfold path', 'ashtangika marga', 'ashtangika-marga'],
    canonicalAnswer: 'Eightfold Path',
    explanation:
      'The Fourth Noble Truth prescribes the Eightfold Path (ashtangika-marga: Right Views through Right Concentration) to uproot craving.',
    isPastExam: true,
    pastExamSource: 'Midterm Part III #11',
  },
  {
    id: 'q-past-mid-id-12',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Hindu Moral & Cosmic Duty',
    prompt:
      'Identify the Hindu concept meaning moral duty, righteousness, and living in alignment with cosmic order.',
    acceptedAnswers: ['dharma'],
    canonicalAnswer: 'Dharma',
    explanation:
      'Verified key: Moral duty and cosmic righteousness in Hinduism is Dharma (not Ahimsa, which is Jain non-harming).',
    isPastExam: true,
    pastExamSource: 'Midterm Part III #12, IV #7 & Mod 2 Quiz 10A',
  },
  {
    id: 'q-past-mid-id-14',
    moduleId: 1,
    lessonId: 'm1-l4',
    type: 'direct',
    topic: 'Six-Petal Peace Model',
    prompt:
      'Name the peace education model shaped like a plant whose branches include "Living in Harmony with the Earth" and "Cultivating Inner Peace."',
    acceptedAnswers: ['flower-petal model', 'flower petal model', 'flower model', 'flower model of peace education', 'the flower model of peace education'],
    canonicalAnswer: 'Flower-Petal Model (Cawagas & Toh)',
    explanation:
      'Virginia Cawagas & Swee-Hin Toh (2002) designed the six-petal Flower-Petal Model uniting inner peace, Earth care, justice, human rights, solidarity, and disarmament.',
    isPastExam: true,
    pastExamSource: 'Midterm Part III #14',
  },
  {
    id: 'q-past-mid-id-15',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Nonviolent Heart-and-Mind Change',
    prompt:
      'Identify the nonviolent strategy mechanism where an opposing party completely changes its heart and mind, coming to agree morally with the activist’s viewpoint.',
    acceptedAnswers: ['conversion'],
    canonicalAnswer: 'Conversion',
    explanation:
      'Verified key: Sincere moral and emotional agreement by the opponent is Conversion (not Coercion, where the opponent yields unwillingly under pressure).',
    isPastExam: true,
    pastExamSource: 'Midterm Part III #15',
  },
  {
    id: 'q-past-mid-m-2',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'direct',
    topic: 'Inward Faith Root',
    prompt:
      'From the Midterm Matching section: What four-letter Islamic term denotes "firm faith as the root/seed of practice"?',
    acceptedAnswers: ['iman', 'imaan'],
    canonicalAnswer: 'Iman',
    explanation:
      'Iman (firm conviction in the Six Articles of Faith) functions as the inward seed nourishing the outward tree of Islam.',
    isPastExam: true,
    pastExamSource: 'Midterm Part IV #2',
  },
  {
    id: 'q-past-mid-m-5',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Confucian Balance',
    prompt:
      'From the Midterm Matching section: What Confucian concept represents "balance away from extremes" (Chung-yung)?',
    acceptedAnswers: ['the mean', 'mean', 'doctrine of the mean', 'chung-yung', 'chung yung'],
    canonicalAnswer: 'The Mean (Chung-yung)',
    explanation:
      'Verified key: The Doctrine of the Mean (chung-yung, attributed to Tzu-hsu) guides equilibrium and harmony away from extremes.',
    isPastExam: true,
    pastExamSource: 'Midterm Part IV #5',
  },
  {
    id: 'q-past-mid-m-8',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Consequence of Actions',
    prompt:
      'From the Midterm Matching & Mod 2 Quiz (7D): What five-letter Sanskrit term means the "results of one’s actions" carrying inevitable moral consequences?',
    acceptedAnswers: ['karma'],
    canonicalAnswer: 'Karma',
    explanation:
      'Verified key: Karma teaches moral cause and effect across lifetimes ("violence begets violence; love begets love").',
    isPastExam: true,
    pastExamSource: 'Midterm Part IV #8 & Mod 2 Quiz 7D',
  },
  {
    id: 'q-past-mid-m-10',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Jain Non-Attachment Vow',
    prompt:
      'From the Midterm Matching section: Which Jain Primary Vow means "simple living without clinging to things" (non-grasping)?',
    acceptedAnswers: ['aparigraha'],
    canonicalAnswer: 'Aparigraha',
    explanation:
      'Verified key: Aparigraha (non-grasping / non-attachment) prevents greed and possessiveness alongside Ahimsa, Satya, Asteya, and Brahmacarya.',
    isPastExam: true,
    pastExamSource: 'Midterm Part IV #10',
  },
  {
    id: 'q-past-m2q-3a',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Taoist Positive Cosmic Force',
    prompt:
      'From Module 2 Quiz Crossword (3 Across): What four-letter Taoist term represents the active, bright, firm positive cosmic force complementing Yin?',
    acceptedAnswers: ['yang'],
    canonicalAnswer: 'Yang',
    explanation:
      'In the Book of Changes cited by Taoism, Yang (active, light, assertive) balances Yin (receptive, dark, calm) in harmony with Tao.',
    isPastExam: true,
    pastExamSource: 'Mod 2 Quiz 3 Across',
  },
  {
    id: 'q-past-m2q-3d',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Taoist Receptive Cosmic Force',
    prompt:
      'From Module 2 Quiz Crossword (3 Down): What three-letter Taoist term represents the receptive, yielding negative cosmic force complementing Yang?',
    acceptedAnswers: ['yin'],
    canonicalAnswer: 'Yin',
    explanation:
      'Yin (calm, yielding, dark, receptive) works together with Yang as complementary forces rather than hostile opposites.',
    isPastExam: true,
    pastExamSource: 'Mod 2 Quiz 3 Down',
  },
  {
    id: 'q-past-m2q-5a',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'direct',
    topic: 'Book Revealed to Musa',
    prompt:
      'From Module 2 Quiz Crossword (5 Across): What six-letter Arabic name denotes the revealed Book given to Prophet Musa Alayhi al-Salaam (Moses)?',
    acceptedAnswers: ['tawrah', 'torah'],
    canonicalAnswer: 'Tawrah',
    explanation:
      'Tawrah (Torah) is the first of the four major Kutub (Revealed Books) in Islamic belief, revealed to Prophet Musa.',
    isPastExam: true,
    pastExamSource: 'Mod 2 Quiz 5 Across',
  },
  {
    id: 'q-past-m2q-8a',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Taoist Virtue',
    prompt:
      'From Module 2 Quiz Crossword (8 Across): In the teachings of Lao Tzu, what two-letter word means "virtue" (humility, gentleness, water-like softness)?',
    acceptedAnswers: ['te'],
    canonicalAnswer: 'Te',
    explanation:
      'In Taoism, Te denotes spontaneous moral virtue expressed through humility, sympathy, and quiet water-like softness.',
    isPastExam: true,
    pastExamSource: 'Mod 2 Quiz 8 Across',
  },
  {
    id: 'q-past-m2q-13a',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Indian Epic of Rama',
    prompt:
      'From Module 2 Quiz Crossword (13 Across): What eight-letter title names the most famous Indian epic recounting Rama overcoming adharma?',
    acceptedAnswers: ['ramayana'],
    canonicalAnswer: 'Ramayana',
    explanation:
      'The Ramayana portrays Rama defeating adharma to uphold dharma, inspiring Mahatma Gandhi’s vision of Rama-rajya.',
    isPastExam: true,
    pastExamSource: 'Mod 2 Quiz 13 Across',
  },
  {
    id: 'q-past-m2q-14a',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Taoist Way or Path',
    prompt:
      'From Module 2 Quiz Crossword (14 Across): In the teachings of Lao Tzu, what three-letter word means "the Way or Path" of Nature?',
    acceptedAnswers: ['tao', 'dao'],
    canonicalAnswer: 'Tao',
    explanation:
      'The Tao ("the Way") is ultimate reality and the spontaneous natural order with which human leadership ought to harmonize.',
    isPastExam: true,
    pastExamSource: 'Mod 2 Quiz 14 Across',
  },
  {
    id: 'q-past-m2q-2d',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'direct',
    topic: 'Final Islamic Revelation',
    prompt:
      'From Module 2 Quiz Crossword (2 Down): Name the final Revealed Book given to Prophet Muhammad Sallallahu Alaihi Wasallam over 23 years.',
    acceptedAnswers: ['quran', "qur'an", 'qur’an', 'koran'],
    canonicalAnswer: 'Qur’an',
    explanation:
      'The Qur’an was transmitted via Angel Jibreel over 23 years to Prophet Muhammad as the final, preserved Kutub.',
    isPastExam: true,
    pastExamSource: 'Mod 2 Quiz 2 Down',
  },
  {
    id: 'q-past-m2q-4d',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Cycle of Rebirth',
    prompt:
      'From Module 2 Quiz Crossword (4 Down): What seven-letter Sanskrit term means the endless cycle of life, rebirth, and suffering?',
    acceptedAnswers: ['samsara'],
    canonicalAnswer: 'Samsara',
    explanation:
      'Samsara is the repeating cycle of birth, death, and suffering from which Buddhism seeks liberation in Nirvana.',
    isPastExam: true,
    pastExamSource: 'Mod 2 Quiz 4 Down',
  },
  {
    id: 'q-past-m2q-6d',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Earliest Hindu Scriptures',
    prompt:
      'From Module 2 Quiz Crossword (6 Down): What collective title names the earliest religious literature in India (Rig, Sama, Yajur, and Atharva)?',
    acceptedAnswers: ['veda', 'vedas'],
    canonicalAnswer: 'Veda / Vedas',
    explanation:
      'The four Vedas (Samhitas) represent India’s earliest sacred shruti literature.',
    isPastExam: true,
    pastExamSource: 'Mod 2 Quiz 6 Down',
  },
  {
    id: 'q-past-m2q-9d',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'direct',
    topic: 'Book Revealed to ‘Isa',
    prompt:
      'From Module 2 Quiz Crossword (9 Down): What five-letter Arabic name denotes the revealed Book given to Prophet ‘Isa Alayhi al-Salaam (Jesus)?',
    acceptedAnswers: ['injil', 'ingeel'],
    canonicalAnswer: 'Injil',
    explanation:
      'Injil (Gospel) is the third major Kutub revealed to Prophet ‘Isa in Islamic faith.',
    isPastExam: true,
    pastExamSource: 'Mod 2 Quiz 9 Down',
  },
  {
    id: 'q-past-m2q-12d',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'direct',
    topic: 'Book Revealed to Dawud',
    prompt:
      'From Module 2 Quiz Crossword (12 Down): What five-letter Arabic name denotes the revealed Book given to Prophet Dawud Alayhi al-Salaam (David)?',
    acceptedAnswers: ['zabur', 'zaboor'],
    canonicalAnswer: 'Zabur',
    explanation:
      'Verified key: Although "Psalms" is the English translation, the Islamic Arabic name required in the crossword (5 letters, intersecting Ramayana) is Zabur.',
    isPastExam: true,
    pastExamSource: 'Mod 2 Quiz 12 Down',
  },
  {
    id: 'q-past-m2q-bonus',
    moduleId: 2,
    lessonId: 'm2-l7',
    type: 'direct',
    topic: 'Historical Founder of Buddhism',
    prompt:
      'From Module 2 Quiz Bonus (3 pts): What is the real historical personal name of the Buddha (560–480 B.C., born into the Shakya warrior clan)?',
    acceptedAnswers: ['siddhartha gautama', 'siddhartha', 'gautama siddhartha'],
    canonicalAnswer: 'Siddhartha Gautama',
    explanation:
      'Verified key: "Buddha" is a title meaning "Awakened One"; his real personal name was Siddhartha Gautama.',
    isPastExam: true,
    pastExamSource: 'Mod 2 Quiz Bonus',
  },

  // =========================================================================
  // EXPANSION BATCH: ISLAM DETAILS (5 DAILY SALAH PRAYERS, ANGELS, PILLARS & PEACE)
  // =========================================================================
  {
    id: 'q-m2-31',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'mcq',
    topic: 'Five Daily Prayers in Salah',
    prompt:
      'Which sequence correctly lists the FIVE obligatory daily prayers in Salah (As-Salawat al-Khams) in chronological order from dawn to night along with their total daily Fard Raka’at?',
    options: [
      'Fajr, Dhuhr, Asr, Maghrib, Isha — 17 obligatory Raka’at daily',
      'Suhoor, Fajr, Jumu’ah, Iftar, Tahajjud — 12 obligatory Raka’at daily',
      'Fajr, Asr, Dhuhr, Isha, Maghrib — 20 obligatory Raka’at daily',
      'Wudu, Dhuhr, Asr, Maghrib, Tarawih — 15 obligatory Raka’at daily',
    ],
    correctIndex: 0,
    explanation:
      'The five daily prayers flow chronologically: Fajr (dawn, 2 Raka’at), Dhuhr (noon, 4), Asr (late afternoon, 4), Maghrib (sunset, 3), and Isha (night, 4), totaling 17 obligatory daily units.',
  },
  {
    id: 'q-m2-32',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'mcq',
    topic: 'Salah Worship Prerequisites & Jumu’ah',
    prompt:
      'How do Wudu, Qiblah, and Friday Jumu’ah function within Islamic Salah practice?',
    options: [
      'Wudu faces Makkah; Qiblah is weekly alms; Jumu’ah replaces Fajr prayer',
      'Wudu is sunrise fasting; Qiblah is sermon text; Jumu’ah cancels Asr',
      'Wudu washes before Iftar; Qiblah ends Hajj; Jumu’ah follows Eid al-Adha',
      'Wudu purifies physically; Qiblah faces Ka’bah; Jumu’ah replaces Friday Dhuhr',
    ],
    correctIndex: 3,
    explanation:
      'Muslims perform Wudu (ritual washing) before praying toward the Qiblah (direction of the Ka’bah in Makkah), and on Fridays gather for congregational Jumu’ah (2 Raka’at + Khutbah) in place of Dhuhr.',
  },
  {
    id: 'q-m2-33',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'mcq',
    topic: 'Duties of Named Angels',
    prompt:
      'Under the second Article of Iman, which pairing accurately matches four named angels with their specific responsibilities?',
    options: [
      'Jibreel: revelation · Mikaael: rain · Israfeel: trumpet · Izraeel: death',
      'Jibreel: Hellfire · Mikaael: graves · Israfeel: rain · Izraeel: Paradise',
      'Raqiib: trumpet · Maalik: revelation · Ridhwaan: death · Nakir: sustenance',
      'Mikaael: Paradise · Jibreel: graves · Atheed: trumpet · Maalik: revelation',
    ],
    correctIndex: 0,
    explanation:
      'Jibreel delivers divine revelation, Mikaael oversees rain and sustenance, Israfeel blows the Trumpet for Qiyamah, and Izraeel (Malak al-Mawt) collects souls at death; Raqiib/Atheed record deeds, Munkar/Nakir question in the grave, and Ridhwaan/Maalik guard Jannah/Nar.',
  },
  {
    id: 'q-m2-34',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'mcq',
    topic: 'Zakah Rate, Sawm & Hajj Rites',
    prompt:
      'Which statement accurately connects specific practices across Zakah, Sawm (Ramadhan), and Hajj?',
    options: [
      'Zakah taxes 10% weekly; Sawm closes on Eid al-Adha; Hajj occurs in Ramadhan',
      'Zakah pays 5% monthly; Sawm starts at Iftar; Hajj orbits seven mosques',
      'Zakah exempts trade wealth; Sawm skips Laylatul Qadr; Hajj bans Ihram clothes',
      'Zakah levies 2.5% yearly; Sawm ends in Eid al-Fitr; Hajj gathers at Arafat',
    ],
    correctIndex: 3,
    explanation:
      'Zakah levies 2.5% annually above Nisaab across 8 Qur’anic categories (9:60); Ramadhan fasting honors Laylatul Qadr and concludes with Eid al-Fitr; and Hajj (Dhul-Hijjah) features Ihram garments, 7 Tawaf circuits, Arafat vigil, and Eid al-Adha.',
  },
  {
    id: 'q-m2-35',
    moduleId: 2,
    lessonId: 'm2-l2',
    type: 'mcq',
    topic: 'Madinah Charter & Hudaybiyyah',
    prompt:
      'How do the Constitution of Madinah (622 CE) and Treaty of Hudaybiyyah (628 CE) exemplify prophetic Islamic peacebuilding?',
    options: [
      'Both documents imposed forced conversion on minority tribes before truces',
      'Both rejected non-Muslim residents from public courts and civic safety',
      'Both prioritized temporary military surprise attacks over written law',
      'Madinah guaranteed multi-faith rights; Hudaybiyyah chose a 10-year truce',
    ],
    correctIndex: 3,
    explanation:
      'Sahifat al-Madinah (622 CE) established pluralistic civic justice and religious freedom for Jews and Muslims alike, while the 628 CE Treaty of Hudaybiyyah accepted diplomatic concessions to secure a 10-year peace truce.',
  },
  {
    id: 'q-da-m2-23',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'direct',
    topic: 'Dawn Prayer in Salah',
    prompt:
      'Among the five daily prayers in Salah, which four-letter prayer consists of 2 obligatory Raka’at performed from true dawn until just before sunrise?',
    acceptedAnswers: ['fajr'],
    canonicalAnswer: 'Fajr',
    explanation:
      'Fajr (2 Raka’at at dawn) opens the five daily Salah prayers (followed by Dhuhr, Asr, Maghrib, and Isha).',
  },
  {
    id: 'q-da-m2-24',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'direct',
    topic: 'Sunset Prayer in Salah',
    prompt:
      'Which 3-Raka’at daily prayer in Salah is offered immediately after sunset—also marking the daily moment of breaking the Ramadhan fast (Iftar)?',
    acceptedAnswers: ['maghrib'],
    canonicalAnswer: 'Maghrib',
    explanation:
      'Maghrib (3 obligatory Raka’at) is performed right after sunset and signals the evening Iftar during Ramadhan.',
  },
  {
    id: 'q-da-m2-25',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'direct',
    topic: 'Prayer Ablution',
    prompt:
      'What four-letter Arabic term names the ritual washing (ablution) of hands, face, arms, head, and feet performed before Salah?',
    acceptedAnswers: ['wudu', 'wudhu'],
    canonicalAnswer: 'Wudu',
    explanation:
      'Wudu symbolizes outward and inward purification before standing calmly before Allah in Salah.',
  },
  {
    id: 'q-da-m2-26',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'direct',
    topic: 'Unified Prayer Direction',
    prompt:
      'What six-letter Arabic term denotes the single shared direction toward the Ka’bah in Makkah that Muslims worldwide face during Salah?',
    acceptedAnswers: ['qiblah', 'qibla'],
    canonicalAnswer: 'Qiblah',
    explanation:
      'Facing the Qiblah toward the Ka’bah unifies worshippers across every continent in physical and spiritual focus.',
  },
  {
    id: 'q-da-m2-27',
    moduleId: 2,
    lessonId: 'm2-l1',
    type: 'direct',
    topic: 'Night of Power',
    prompt:
      'Mentioned in Surah Al-Qadr (Qur’an 97:1-5) as "Peace until the rising of the dawn," what two-word Arabic phrase names the sacred Ramadhan night when Qur’anic revelation began?',
    acceptedAnswers: ['laylatul qadr', 'laylat al-qadr', 'laylat al qadr', 'night of power'],
    canonicalAnswer: 'Laylatul Qadr',
    explanation:
      'Laylatul Qadr ("Night of Power/Decree," Qur’an 97:1-5) celebrates the beginning of Qur’anic revelation during the last nights of Ramadhan.',
  },
];



