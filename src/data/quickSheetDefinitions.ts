import { ModuleId } from '../types/study';

export interface QuickDefinitionSubItem {
  word: string;
  meaning: string;
  shortMeaning: string;
  subItems?: QuickDefinitionSubItem[];
}

export interface QuickDefinitionEntry {
  id: string;
  word: string;
  meaning: string;
  shortMeaning: string;
  subItems?: QuickDefinitionSubItem[];
}

export interface QuickSheetGroup {
  id: string;
  moduleId: ModuleId;
  lessonId: string;
  lessonNumber: number;
  lessonTitle: string;
  title?: string;
  subtitle: string;
  entries: QuickDefinitionEntry[];
}

export const QUICK_SHEET_GROUPS: QuickSheetGroup[] = [
  // =========================================================================
  // MODULE 1 (4 LESSONS)
  // =========================================================================
  {
    id: 'qs-m1-l1',
    moduleId: 1,
    lessonId: 'm1-l1',
    lessonNumber: 1,
    lessonTitle: 'Peace Education',
    title: 'Module 1 · Lesson 1 — Peace Education',
    subtitle: 'History (WWI–UNESCO 1946–CRC 1989), scholar definitions, 10 branches, and Miriam College rationales (pp. 37–45).',
    entries: [
      {
        id: 'm1-peace-ed-core',
        word: 'Peace Education ("Soul of Education" — Mukhopadhyay, 2005)',
        meaning:
          'Holistic, participatory transformation countering wars that begin in human minds; grounded by Miriam College (Castro & Galace, 2010) as both a Practical Alternative and an Ethical Imperative.',
        shortMeaning: '"Soul of education"; Practical Alternative + Ethical Imperative.',
        subItems: [
          {
            word: 'Historical Milestones (Harris, 2008)',
            meaning:
              'WWI peace NGOs & International Institute of Intellectual Cooperation → WWII (Holocaust & Hiroshima) → UN & UNESCO (1946) + Maria Montessori (Rajaguru, 2016) → UN Convention on the Rights of the Child (CRC, 1989).',
            shortMeaning: 'WWI → WWII/UNESCO (1946) + Montessori → CRC (1989).',
          },
          {
            word: 'Practical Alternative & Ethical Imperative',
            meaning:
              'Echoing Albert Einstein ("Peace cannot be kept by force; it can only be achieved by understanding"), peace education works better than retaliatory militarism while honoring human dignity and future generations.',
            shortMeaning: 'Works practically over violence and fulfills a moral duty.',
          },
        ],
      },
      {
        id: 'm1-scholars',
        word: 'Foundational Scholars & Institutions (8 Core Definitions)',
        meaning: 'Academic and UN definitions framing peace education across personal, relational, and structural scales.',
        shortMeaning: 'Core scholar and UN perspectives on peace education.',
        subItems: [
          {
            word: 'R.D. Laing (1978)',
            meaning: 'Responds to conflict and violence across scales from global and national to local and personal to build just, sustainable futures.',
            shortMeaning: 'Global-to-personal conflict response for just futures.',
          },
          {
            word: 'Fran Schmidt & Alice Friedman (1988)',
            meaning: 'Empowers skills, attitudes, and knowledge to build/restore relationships, eliminate exploitation, and transform conflict nonviolently.',
            shortMeaning: 'Empowers skills to restore ties and end exploitation.',
          },
          {
            word: 'Betty Reardon (1988)',
            meaning: 'Develops "planetary consciousness" so learners act as global citizens transforming social structures and patterns of thought.',
            shortMeaning: 'Cultivates "planetary consciousness" for global change.',
          },
          {
            word: 'Paulo Freire (2006)',
            meaning: 'Education for "conscientisation"—awakening critical consciousness of oppression joined with liberating action.',
            shortMeaning: 'Critical awareness ("conscientisation") + liberating praxis.',
          },
          {
            word: 'Cora Weiss (Hague Appeal for Peace)',
            meaning: 'Participatory learning teaching nonviolence, compassion, trust, fairness, cooperation, and reverence for life across formal and informal spaces.',
            shortMeaning: 'Participatory nonviolence, compassion, and reverence for life.',
          },
          {
            word: 'UNICEF',
            meaning: 'Promotes knowledge, skills, attitudes, and values to spark behavior changes preventing overt and structural conflict.',
            shortMeaning: 'Behavior-change skills preventing overt and structural conflict.',
          },
          {
            word: 'Castro & Galace (2010)',
            meaning: 'Cultivates nonviolent conflict resolution, human rights respect, social justice, intercultural solidarity, and care for the Earth.',
            shortMeaning: 'Nonviolence, human rights, social justice, solidarity, Earth care.',
          },
        ],
      },
      {
        id: 'm1-ten-branches',
        word: 'Ten Branches of Peace Education',
        meaning: 'Specialized yet interconnected educational themes dismantling direct, structural, cultural, and ecological violence.',
        shortMeaning: 'Ten interconnected peace themes from Disarmament to Ecology.',
        subItems: [
          {
            word: '1. Disarmament Education (Reardon, 2002; Toh, 2004)',
            meaning: 'Counters weapons proliferation via networks like IANSA globally and PhilANSA locally, redirecting military spending to human needs.',
            shortMeaning: 'Curbs small arms (IANSA / PhilANSA) and militarism.',
          },
          {
            word: '2. Human Rights Education (Flowers, 1998, 2000)',
            meaning: 'Teaches universal human dignity under the UDHR, CEDAW, and CRC so learners reject discrimination.',
            shortMeaning: 'Defends dignity under UDHR, CEDAW, and CRC.',
          },
          {
            word: '3. Global Education (Fersh, 1990)',
            meaning: 'Fosters cross-border awareness; Philippine Council organizes it around three themes: interdependence, change, and conflict resolution.',
            shortMeaning: 'Interdependence, change, and conflict resolution.',
          },
          {
            word: '4. Conflict Resolution Education (Jones, 2006; Galace, 2006)',
            meaning: 'Pursued via INCREPE/GPPAC and Miriam College peer mediation toward safe environments, constructive classrooms, and responsible citizens.',
            shortMeaning: 'Peer mediation for safe schools and constructive dialogue.',
          },
          {
            word: '5. Multicultural Education (Ladson-Billings & Burnett, 1994)',
            meaning: 'Values diverse cultural heritages and eliminates inequity across classrooms and communities.',
            shortMeaning: 'Celebrates cultural diversity and classroom equity.',
          },
          {
            word: '6. Education for International Understanding',
            meaning: 'Anchored in UNESCO 1974 & 1995 and UN Year 2000 to nurture global solidarity, tolerance, and mutual respect among nations.',
            shortMeaning: 'UNESCO solidarity and tolerance across nations.',
          },
          {
            word: '7. Interfaith Education (Puett, 2005)',
            meaning: 'Traces modern interreligious dialogue to the 1893 World’s Parliament of Religions in Chicago and post-9/11 reconciliation.',
            shortMeaning: 'Heals religious prejudice (rooted in 1893 Chicago).',
          },
          {
            word: '8. Development Education (Harris, 2003)',
            meaning: 'Originated in 1960s critiques of unjust global economics, examining poverty, debt, and equitable human development.',
            shortMeaning: 'Critiques unfair global economics, debt, and poverty.',
          },
          {
            word: '9. Gender-Fair / Non-Sexist Education (Moffat, 2000)',
            meaning: 'Challenges patriarchy, gender stereotypes, and gender-based violence across school and society.',
            shortMeaning: 'Challenges patriarchy, stereotypes, and gender violence.',
          },
          {
            word: '10. Environmental Education (Galang, 2001)',
            meaning: 'Linked to Our Common Future (1987), connecting sustainable ecological stewardship directly to human survival and peace.',
            shortMeaning: 'Sustainable stewardship tied to survival and peace.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m1-l2',
    moduleId: 1,
    lessonId: 'm1-l2',
    lessonNumber: 2,
    lessonTitle: 'Peace: Definitions and Concepts',
    subtitle: 'Latin pax, Hugo Grotius (1625), Hicks (1987), Galtung’s Positive Peace Theory, and p. 48 chart (pp. 46–48).',
    entries: [
      {
        id: 'm1-pax-evolution',
        word: 'Peace Etymology & Classical Evolution (Latin: pax)',
        meaning: 'Historical shift from narrow treaty-based absence of combat toward modern holistic justice and human well-being.',
        shortMeaning: 'Shift from narrow "absence of war" to holistic structural peace.',
        subItems: [
          {
            word: 'Shorter Oxford Dictionary (3 Senses)',
            meaning: '(1) Freedom from civil disorder, (2) treaty-based end of war between states, and (3) quiet inner tranquility.',
            shortMeaning: 'Civic order, war treaties, and inner quiet.',
          },
          {
            word: 'Hugo Grotius (1625)',
            meaning: 'Classical legal definition equating peace minimally with the absence of war and organized violence (Dobrosielski, 1987; Thee, 1982).',
            shortMeaning: 'Minimal view: peace equals absence of war.',
          },
          {
            word: 'David Hicks (1987) — Late-1960s Turning Point',
            meaning: 'Documents how late-1960s peace researchers rejected Grotius’s minimal view because countries without gunfire still harm millions via poverty, racism, and tyranny.',
            shortMeaning: '1960s researchers exposed silent violence of poverty and tyranny.',
          },
        ],
      },
      {
        id: 'm1-neg-pos-peace',
        word: 'Negative Peace vs. Positive Peace (Galtung; Castro & Galace, p. 48)',
        meaning:
          'Galtung splits peace into stopping direct combat versus building cooperative justice; Castro & Galace’s p. 48 chart maps both onto four violence roots.',
        shortMeaning: 'Halting Direct Violence vs. removing Structural, Socio-Cultural & Ecological Violence.',
        subItems: [
          {
            word: 'Negative Peace',
            meaning:
              'Absence of war, physical assault, torture, or organized collective violence; includes ceasefire, deterrence, and border stability—yet can coexist with severe oppression.',
            shortMeaning: 'Absence of war/direct violence; can still hide injustice.',
          },
          {
            word: 'Positive Peace (Galtung’s Core Values)',
            meaning:
              'Synonym for cooperation, human integration, equality, freedom, justice, health, fair economic opportunity, and just non-exploitative relationships.',
            shortMeaning: 'Cooperation, equality, justice, and human/ecological health.',
          },
        ],
      },
      {
        id: 'm1-four-violence-roots',
        word: 'Four Violence Roots in the Peace Chart (Textbook p. 48)',
        meaning: 'How Direct Violence pairs with Negative Peace while three deeper non-physical harms sit under Positive Peace.',
        shortMeaning: 'Direct (Negative Peace) vs. Structural, Socio-Cultural & Ecological (Positive Peace).',
        subItems: [
          {
            word: '1. Direct Violence (Under Negative Peace)',
            meaning: 'Overt physical harm—war, physical assault, armed combat, and torture.',
            shortMeaning: 'Overt physical violence such as war, assault, and torture.',
          },
          {
            word: '2. Structural Violence (Under Positive Peace)',
            meaning: 'Institutional and systemic deprivation—poverty, hunger, unequal access to healthcare, clean water, or justice.',
            shortMeaning: 'Systemic poverty and unequal access to basic rights/services.',
          },
          {
            word: '3. Socio-Cultural Violence (Under Positive Peace)',
            meaning: 'Ideological exclusion rooted in prejudice, stereotyping, racism, sexism, and cultural discrimination.',
            shortMeaning: 'Prejudice, bias, and social or cultural discrimination.',
          },
          {
            word: '4. Ecological Violence (Under Positive Peace)',
            meaning: 'Environmental degradation—pollution, deforestation, destructive mining, and reckless resource ruin.',
            shortMeaning: 'Pollution, habitat destruction, and ecological abuse.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m1-l3',
    moduleId: 1,
    lessonId: 'm1-l3',
    lessonNumber: 3,
    lessonTitle: 'Components of Peace',
    subtitle: 'Four interrelated harmonies (God, Self, Others/kapwa, Nature) and p. 51 concentric levels (pp. 49–52).',
    entries: [
      {
        id: 'm1-four-components',
        word: 'Four Interrelated Components of Peace',
        meaning: 'Peace thrives simultaneously across spiritual, personal, relational, and ecological spheres rather than in isolation.',
        shortMeaning: 'Four linked harmonies: God, Self, Others (kapwa), and Nature.',
        subItems: [
          {
            word: '1. Harmony with God (Sacred Source)',
            meaning: 'Grounded in spiritual devotion—expressed in Filipino life through prayer, churches, mosques, and lifelong moral striving.',
            shortMeaning: 'Spiritual devotion, prayer, and moral striving.',
          },
          {
            word: '2. Harmony with the Self',
            meaning: 'Physical vitality, emotional and mental stability, self-confidence, financial sufficiency, and a clear conscience.',
            shortMeaning: 'Inner stability, self-respect, and clear conscience.',
          },
          {
            word: '3. Harmony with Others (Kapwa)',
            meaning:
              'Filipino relational ethic of kapwa recognizing shared humanity so "there is no Other"—extending from families to Christian–Muslim–Lumad solidarity.',
            shortMeaning: 'Shared humanity ("no Other") bridging communities.',
          },
          {
            word: '4. Harmony with Nature',
            meaning:
              'Rejects pollution, illegal logging, destructive fishing, and irresponsible mining, knowing ecological harm ultimately boomerangs onto humans.',
            shortMeaning: 'Ecological care avoiding harms that boomerang on society.',
          },
        ],
      },
      {
        id: 'm1-concentric-levels',
        word: 'Concentric Levels of Peace (Textbook Diagram, p. 51)',
        meaning: 'Adapted from Castro & Galace (2010), five increasingly inclusive spheres radiating from personal center to the planet.',
        shortMeaning: 'Five concentric spheres from Personal Peace to Earth & Beyond.',
        subItems: [
          {
            word: '1. Personal Peace (Center)',
            meaning: 'Harmony with the Self: self-respect and inner resources such as love and hope.',
            shortMeaning: 'Self-respect, love, and hope at the core.',
          },
          {
            word: '2. Interpersonal Peace',
            meaning: 'Harmony with Others in close ties: respect, honest communication, and empathy.',
            shortMeaning: 'Respect and empathy in close relationships.',
          },
          {
            word: '3. Intergroup / Social Peace',
            meaning: 'Harmony with Others across groups: justice, tolerance, and active ethnic/religious cooperation.',
            shortMeaning: 'Justice and cooperation across ethnic/faith groups.',
          },
          {
            word: '4. Global Peace',
            meaning: 'Mutual respect among nations, equitable global structures, and dismantling weapons of mass destruction.',
            shortMeaning: 'Equitable world structures and disarmament.',
          },
          {
            word: '5. Earth and Beyond (Outermost)',
            meaning: 'Harmony with Nature & Sacred Source: respect for the environment, sustainable living, and a simple lifestyle.',
            shortMeaning: 'Environmental respect, sustainability, and simple living.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m1-l4',
    moduleId: 1,
    lessonId: 'm1-l4',
    lessonNumber: 4,
    lessonTitle: 'Culture of Peace',
    subtitle: '1989 Yamoussoukro origin, UNESCO (1999), Cawagas & Toh Flower-Petal Model (2002), and Integral Model (pp. 53–55).',
    entries: [
      {
        id: 'm1-culture-origin',
        word: 'Culture of Peace (1989 Yamoussoukro Congress)',
        meaning:
          'A living everyday set of values, traditions, attitudes, and nonviolent behaviors—coined in Côte d’Ivoire and adapted across local cultures.',
        shortMeaning: 'Living nonviolent culture coined at Yamoussoukro (1989).',
        subItems: [
          {
            word: '1989 Yamoussoukro Origin',
            meaning: 'Term formally coined at the International Congress on Peace in the Minds of Men in Yamoussoukro, Côte d’Ivoire.',
            shortMeaning: 'Coined at the 1989 Congress in Côte d’Ivoire.',
          },
          {
            word: 'Michael Wessels’ Caution',
            meaning: 'Warns against locking a Culture of Peace into one rigid universal blueprint rather than respecting authentic local expressions.',
            shortMeaning: 'Avoid rigid blueprints; honor diverse local cultures.',
          },
        ],
      },
      {
        id: 'm1-unesco-integral-models',
        word: 'UNESCO Model (1999) & UPEACE Integral Model',
        meaning: 'Global policy action areas contrasted with a mandala centering individual human agency.',
        shortMeaning: 'UNESCO 8 Action Areas (omits inner peace) vs. UPEACE personal mandala.',
        subItems: [
          {
            word: 'UNESCO Model (1999 UNGA Declaration)',
            meaning:
              'Eight Action Areas: peace education, sustainable development, human rights, gender equality, democratic participation, tolerance/solidarity, free flow of information, and international peace/security—critiqued for overlooking personal/inner peace.',
            shortMeaning: '8 global Action Areas; critiqued for omitting inner peace.',
          },
          {
            word: 'Integral Model (UPEACE & Central America)',
            meaning:
              'Visualized as a mandala placing the individual human person at the center across interrelated ethical, mental, emotional, and action dimensions radiating to states and ecology.',
            shortMeaning: 'Mandala centering personal agency across 4 life dimensions.',
          },
        ],
      },
      {
        id: 'm1-flower-petal-model',
        word: 'Flower-Petal Model (Cawagas & Toh, 2002 — Fig. 2, p. 55)',
        meaning: 'Center: "Educating for a culture of peace," surrounded by six equal petals balancing structural justice and inner harmony.',
        shortMeaning: '6 equal petals around "Educating for a culture of peace."',
        subItems: [
          {
            word: 'Petal 1: Dismantling the Culture of War',
            meaning: 'Rejecting militarism, arms build-ups, and violent conflict habits in favor of nonviolent resolution.',
            shortMeaning: 'Curbing militarism and violent conflict habits.',
          },
          {
            word: 'Petal 2: Living with Justice & Compassion',
            meaning: 'Confronting poverty and structural inequality through fair, compassionate social action.',
            shortMeaning: 'Fair structures and active compassion for the marginalized.',
          },
          {
            word: 'Petal 3: Promoting Human Rights & Responsibilities',
            meaning: 'Defending universal human dignity alongside shared civic duties toward others.',
            shortMeaning: 'Upholding dignity paired with mutual civic duties.',
          },
          {
            word: 'Petal 4: Cultural Respect, Reconciliation & Solidarity',
            meaning: 'Building intercultural and interfaith trust without erasing distinct identities.',
            shortMeaning: 'Intercultural respect, healing, and solidarity.',
          },
          {
            word: 'Petal 5: Living in Harmony with the Earth',
            meaning: 'Practicing sustainable stewardship and ecological care for future generations.',
            shortMeaning: 'Sustainable care and reverence for the Earth.',
          },
          {
            word: 'Petal 6: Cultivating Inner Peace',
            meaning: 'Nurturing personal stillness, mindfulness, and emotional balance—filling UNESCO’s missing link.',
            shortMeaning: 'Personal stillness and inner peace (UNESCO’s gap).',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MODULE 2 (9 LESSONS, pp. 56–108)
  // =========================================================================
  {
    id: 'qs-m2-l1',
    moduleId: 2,
    lessonId: 'm2-l1',
    lessonNumber: 1,
    lessonTitle: 'The Fundamental Teachings of Islam',
    subtitle: 'Salam/Silm, 4 meanings of Deen, 6 Articles of Iman (seed), and 5 Pillars (tree) (pp. 56–64).',
    entries: [
      {
        id: 'm2-islam-deen',
        word: 'Islam (Salam & Silm) & Deen (Qur’an 3:19)',
        meaning:
          'A universal faith derived from Salam (peace) and Silm (total submission to God), operating as a complete Deen and daily ‘Ibadah.',
        shortMeaning: 'Peace + surrender to God forming a complete way of life (Deen).',
        subItems: [
          {
            word: 'Four Meanings of Deen',
            meaning: '(1) Supreme power/suzerainty and control, (2) obedience and submission, (3) compensation and atonement, and (4) a complete way of life and rule of conduct.',
            shortMeaning: 'Suzerainty, obedience, atonement, complete way of life.',
          },
          {
            word: '‘Ibadah (from ‘Abd)',
            meaning: 'Derived from servant/submission; covers every lawful action done sincerely to seek Allah’s pleasure—not merely mosque rituals.',
            shortMeaning: 'All lawful daily conduct done sincerely for Allah.',
          },
        ],
      },
      {
        id: 'm2-six-iman',
        word: 'Six Articles of Iman (Inward Seed)',
        meaning: 'Unshakable faith (holding a Mu’min) serving as the vital seed from which outward Islamic practices grow like a tree.',
        shortMeaning: 'Six core beliefs forming the inward seed of Islam.',
        subItems: [
          {
            word: '1. Belief in Allah (Tawhid · 99 Names)',
            meaning: 'Strict indivisible Oneness (Lordship, Worship, Names/Attributes), All-Knowing, All-Just, Ar-Rahman, Al-‘Adl, and As-Salam (The Peace)—freeing humanity from fear.',
            shortMeaning: 'Strict Oneness (Tawhid) & 99 Names freeing humans from fear.',
          },
          {
            word: '2. Ten Named Angels & Roles (Malaa-ikah)',
            meaning:
              'Light beings: Jibreel (revelation), Mikaael (rain/sustenance), Israfeel (trumpet), Izraeel (death), Ridhwaan (Paradise), Maalik (Hellfire), Raqiib & Atheed (good/bad deeds), Munkar & Nakir (grave).',
            shortMeaning: '10 sinless beings of light with assigned cosmic/recording duties.',
          },
          {
            word: '3. Four Revealed Books (Kutub)',
            meaning: 'Tawrah (Musa), Zabur (Dawud), Injil (‘Isa), and Qur’an (23 years: 13 Makkan faith/ethics + 10 Madinan community law) guiding worship and human ties.',
            shortMeaning: 'Tawrah, Zabur, Injil, and Qur’an (13 Makkan + 10 Madinan yrs).',
          },
          {
            word: '4. Messengers & Five Ulul Azmi',
            meaning: '124,000 prophets (25 named), led by 5 Ulul Azmi (Nuh, Ibrahim, Musa, ‘Isa, Muhammad) and ending with Khatam-an-Nabiyyin / Seal of the Prophets (33:40).',
            shortMeaning: '124k prophets, 5 Ulul Azmi, ending with Khatam-an-Nabiyyin.',
          },
          {
            word: '5. Day of Judgment (Qiyamah · Barzakh · Mizan)',
            meaning: 'After Barzakh (grave interval) and Qiyamah, deeds are weighed on Mizan (Justice Scale) toward Jannah (Paradise) or Nar (Hell).',
            shortMeaning: 'Barzakh → Qiyamah → Mizan judgment toward Jannah or Nar.',
          },
          {
            word: '6. Divine Measurement (Al-Qadar)',
            meaning: 'God’s preserved foreknowledge (Lawh al-Mahfuz) paired with genuine human moral choice (Ikhtiyar)—explicitly rejecting lazy fatalism.',
            shortMeaning: 'Divine foreknowledge paired with human free moral choice.',
          },
        ],
      },
      {
        id: 'm2-iman-pillars',
        word: 'Five Pillars of Islam (Outward Tree — Arkaanul Islam)',
        meaning: 'Five structured obligations transforming inward Iman into worship, social equality, and global brotherhood.',
        shortMeaning: 'Five outward duties uniting devotion and social solidarity.',
        subItems: [
          {
            word: '1. Shahadatayn (Two Testimonies)',
            meaning: 'Witnessing La ilaha illallah (none worthy of worship except Allah) and Muhammadur Rasulullah (Muhammad is His Messenger and model).',
            shortMeaning: 'Testifying to Allah’s sole worship and Muhammad’s mission.',
          },
          {
            word: '2. Salah (Five Daily Prayers · Wudu · Qiblah)',
            meaning: 'Preceded by Wudu (ablution) facing the Qiblah (Ka’bah in Makkah); standing foot-to-foot in Masjid rows & Friday Jumu’ah erases wealth and race hierarchy.',
            shortMeaning: 'Five daily prayers erasing class, status, and racial barriers.',
          },
          {
            word: '3. Zakah (2.5% Poor Due · 8 Recipients, 9:60)',
            meaning: 'Annual 2.5% levy above Nisaab held for one lunar year (Hawl), curing plutolatry and aiding 8 Qur’anic groups (9:60)—distinct from voluntary Sadaqah and Zakat al-Fitr.',
            shortMeaning: '2.5% above Nisaab across 8 recipients (9:60); cures plutolatry.',
          },
          {
            word: '4. Sawm (Ramadhan · Laylatul Qadr · Eid al-Fitr)',
            meaning: '9th lunar month fast from Suhoor (dawn) to Iftar (sunset), honoring Qur’an revelation on Laylatul Qadr (97:1-5) and closing with Eid al-Fitr (Fidyah/exemptions for illness/travel).',
            shortMeaning: 'Ramadhan fast from Suhoor to Iftar; ends in Eid al-Fitr.',
          },
          {
            word: '5. Hajj (Dhul-Hijjah · Ihram · Tawaf · Arafat)',
            meaning: 'Once-in-a-lifetime Makkah pilgrimage: seamless white Ihram garments, 7 Ka’bah Tawaf circuits, Sa’i, Plain of Arafat vigil, and Eid al-Adha celebrating global peace.',
            shortMeaning: 'Ihram, Tawaf, Arafat vigil, and Eid al-Adha fraternity.',
          },
        ],
      },
      {
        id: 'm2-five-salah-prayers',
        word: 'Five Daily Prayers in Salah (As-Salawat al-Khams — 17 Fard Raka’at)',
        meaning: 'Five daily anchor points of remembrance, humility (Sujood), and peace greetings framing a Muslim’s 24-hour cycle.',
        shortMeaning: 'Fajr (2), Dhuhr (4), Asr (4), Maghrib (3), and Isha (4) = 17 Raka’at.',
        subItems: [
          {
            word: '1. Fajr (Dawn Prayer — 2 Fard Raka’at)',
            meaning: 'Performed from true morning dawn until just before sunrise; begins the day in calm remembrance of peace.',
            shortMeaning: '2 Raka’at at dawn before sunrise.',
          },
          {
            word: '2. Dhuhr / Zuhr (Midday Prayer — 4 Fard Raka’at)',
            meaning: 'After noon sun zenith until mid-afternoon; replaced on Fridays by congregational Jumu’ah (2 Raka’at + Khutbah sermon).',
            shortMeaning: '4 Raka’at after noon (Friday Jumu’ah congregation).',
          },
          {
            word: '3. Asr (Afternoon Prayer — 4 Fard Raka’at)',
            meaning: 'Mid-to-late afternoon until just before sunset; pauses daily work pressure to restore moral mindfulness.',
            shortMeaning: '4 Raka’at in late afternoon before sunset.',
          },
          {
            word: '4. Maghrib (Sunset Prayer — 3 Fard Raka’at)',
            meaning: 'Immediately after sunset until twilight fades; marks the moment of breaking fast (Iftar) during Ramadhan.',
            shortMeaning: '3 Raka’at immediately after sunset.',
          },
          {
            word: '5. Isha (Night Prayer — 4 Fard Raka’at)',
            meaning: 'From disappearance of twilight through night before dawn; closes the day in peaceful inner reflection.',
            shortMeaning: '4 Raka’at at night after twilight fades.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m2-l2',
    moduleId: 2,
    lessonId: 'm2-l2',
    lessonNumber: 2,
    lessonTitle: 'The Concept of Peace in Islam',
    subtitle: 'As-Salam (59:23), Dar as-Salam (6:127), Prophet as universal mercy (21:107), and 7 Prophetic duties (pp. 65–69).',
    entries: [
      {
        id: 'm2-peace-sources',
        word: 'Four Islamic Sources of Peace (pp. 66–69)',
        meaning: 'Peace is Islam’s nature and emblem, anchored from Allah’s Divine Name down to every believer’s daily greeting.',
        shortMeaning: 'Allah (As-Salam), Qur’an, Prophet (‘Alamin), and every Muslim.',
        subItems: [
          {
            word: '1. Allah as As-Salam (Qur’an 59:23)',
            meaning: '"The Source of Peace"; affirmed after every daily prayer ("Oh! Allah! You are the Peace. From You comes the Peace...").',
            shortMeaning: 'Divine Name "The Peace" invoked after daily prayer.',
          },
          {
            word: '2. Qur’an as Message of Peace (Dar as-Salam)',
            meaning:
              'Transmitted via Jibreel guiding along "ways of peace" (5:16) to Paradise Dar as-Salam (6:127); rejects original sin (17:9) and calls the Night of Revelation "Peace" (97:1-5).',
            shortMeaning: 'Guides humanity to Dar as-Salam (Home of Peace).',
          },
          {
            word: '3. Prophet Muhammad as Mercy to ‘Alamin (21:107)',
            meaning: 'Universal mercy to all worlds and creatures (33:21; 68:4); taught via Abu Hurairah: "Spread peace among you."',
            shortMeaning: 'Universal mercy to all creation; urged spreading peace.',
          },
          {
            word: '4. Every Muslim as Advocate of Peace',
            meaning:
              'Closes every prayer left and right with "Assalamu alaykum"; enters politely (24:27), returns greetings equally or better (4:86), and answers ignorance with "Peace!" (25:63).',
            shortMeaning: 'Blesses neighbors in prayer and answers insult with "Peace!"',
          },
        ],
      },
      {
        id: 'm2-prophetic-commands',
        word: 'Prophetic Hadith & Seven Social Duties',
        meaning: 'Active Islamic peacemaking combines caring for vulnerable neighbors with spreading Salam broadly.',
        shortMeaning: 'Feeding people, greeting strangers, and seven community duties.',
        subItems: [
          {
            word: 'Abdullah ibn Amr Hadith',
            meaning: 'Asked what makes Islam best, the Prophet replied: "To feed people, and to say salam to those you know and those you do not know."',
            shortMeaning: 'Feed people and extend salam to acquaintances and strangers.',
          },
          {
            word: 'Seven Prophetic Duties (Bukhari & Muslim)',
            meaning: '(1) Visit the sick, (2) attend funerals, (3) bless one who sneezes, (4) help the weak, (5) support/defend the oppressed, (6) spread Salam, and (7) help fulfill rightful oaths.',
            shortMeaning: 'Sick, funerals, sneezer, weak, oppressed, Salam, oaths.',
          },
          {
            word: 'Constitution of Madinah (Sahifat al-Madinah) & Ihsan',
            meaning: '622 CE pluralistic charter binding Muslims, Jews, and clans into one shared civic Ummah with religious freedom; paired with Ihsan (worshipping Allah with excellence as if seeing Him).',
            shortMeaning: '622 CE multi-faith civic charter + Ihsan moral excellence.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m2-l3',
    moduleId: 2,
    lessonId: 'm2-l3',
    lessonNumber: 3,
    lessonTitle: 'Stewardship and Accountability',
    subtitle: 'Khalifa (2:30), individual accountability (53:38-41), ban on ecological fasad (7:56; 30:41), Abi Sa’eed Hadith (pp. 70–76).',
    entries: [
      {
        id: 'm2-khalifa',
        word: 'Khalifa (Vicegerent), Tawhid & Personal Accountability',
        meaning: 'Humanity holds creation as an entrusted moral stewardship under Allah with strict individual judgment.',
        shortMeaning: 'Accountable Earth trusteeship under Tawhid.',
        subItems: [
          {
            word: 'Khalifa (Qur’an 2:30)',
            meaning: 'Earth’s vicegerent and caretaker—treating a "green and pleasant" world kindly since all creatures are God’s dependents.',
            shortMeaning: 'Delegated trustee caring for God’s creation.',
          },
          {
            word: 'Tawhid vs. Shirk',
            meaning: 'Governing economics, farming, and civic life under God’s Oneness (Tawhid) rather than Shirk (associating partners with Allah).',
            shortMeaning: 'Life governed by God’s Oneness vs. Shirk.',
          },
          {
            word: 'Individual Accountability (Qur’an 53:38-41)',
            meaning: '"No bearer of burdens shall bear the burden of another"; every small and great action is recorded (54:53; 43:44).',
            shortMeaning: 'No soul bears another’s sin; all deeds recorded.',
          },
        ],
      },
      {
        id: 'm2-fasad',
        word: 'Ecological Fasad, Waste & Abi Sa’eed’s 3-Step Duty',
        meaning: 'Qur’anic ecology bans environmental ruin and trains believers to oppose harm actively.',
        shortMeaning: 'Rejects ecological mischief (fasad); act by Hand → Tongue → Heart.',
        subItems: [
          {
            word: 'Ecological Fasad (Qur’an 7:56; 30:41)',
            meaning: 'Bans mischief on land and sea—felling 50-year trees in 5 minutes, dynamite fishing, taking fingerlings, and breaking O₂/CO₂ symbiosis.',
            shortMeaning: 'Forbids deforestation, reef blasting, and ecosystem ruin.',
          },
          {
            word: 'Al-Musrifun (6:141) & Waste Segregation',
            meaning: 'Rejects wasteful extravagance; sorts non-biodegradables for recycling and composts biodegradables for food gardens.',
            shortMeaning: 'Anti-waste moderation paired with daily waste sorting.',
          },
          {
            word: 'Abi Sa’eed Al-Khudree’s 3-Step Duty',
            meaning: 'Change harm (1) by Hand (action), if unable (2) by Tongue (speaking out), and if unable (3) hate it in Heart (weakest degree of Iman).',
            shortMeaning: 'Action (Hand) → Speech (Tongue) → Heart (weakest Iman).',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m2-l4',
    moduleId: 2,
    lessonId: 'm2-l4',
    lessonNumber: 4,
    lessonTitle: 'Rights and Responsibilities',
    subtitle: 'Haq, Needs vs. Wants, Badawi’s Women’s Rights, and Children’s Birth Rites (pp. 77–85).',
    entries: [
      {
        id: 'm2-haq-rights',
        word: 'Haq (Unified Rights & Duties) & Three Ethical Circles',
        meaning: 'Arabic joins personal rights and reciprocal obligations in Haq (tied to Al Haq, The Truth), guiding duties to self, family, and neighbors.',
        shortMeaning: 'Unified rights and duties across self, family, and multi-faith society.',
        subItems: [
          {
            word: 'Salman & Abu Darda’ Hadith (Bukhari 9:161)',
            meaning: '"Your Lord has a right on you, your soul and body have a right on you, and your family has a right on you; give everyone their due" (cf. 4:36; 17:23-24).',
            shortMeaning: 'Balance reciprocal dues to God, body/soul, and family.',
          },
          {
            word: 'Needs vs. Wants (Duty to Self)',
            meaning: 'Prioritize essential Needs (food, shelter, employment—whose absence degrades honor) over secondary Wants (luxury mansions or cars).',
            shortMeaning: 'Separate essential Needs from secondary Wants.',
          },
          {
            word: 'Three Bonds with Fellow Humans',
            meaning: 'Equal Haq toward Muslims and non-Muslims grounded in: (a) blood/tribe/nation, (b) faith brotherhood, and (c) shared socio-economic and civic goals.',
            shortMeaning: 'Blood/nation, religious brotherhood, and shared civic goals.',
          },
        ],
      },
      {
        id: 'm2-women-children',
        word: 'Protections for Women (Badawi, 1995) & Children (pp. 80–85)',
        meaning: 'Comprehensive Qur’anic and Prophetic safeguards honoring women’s dignity and nurturing children from birth.',
        shortMeaning: 'Women’s spiritual/economic/social equity and newborn care.',
        subItems: [
          {
            word: 'Women’s Spiritual Equity',
            meaning: 'Created from one soul (4:1); equal dignity (17:70); mutual Eden responsibility—Eve NOT blamed alone (2:36-37); piety alone sets rank (49:13).',
            shortMeaning: 'Equal soul, shared Eden guilt, piety sets rank.',
          },
          {
            word: 'Women’s Economic & Social Rights',
            meaning:
              'Full property ownership, bridal gift (mahr), contextual inheritance (4:11), ban on female infanticide (81:8-9), consent (4:19), and status as Shaqa’iq ("twin halves of men").',
            shortMeaning: 'Independent assets, mahr, contextual inheritance, Shaqa’iq.',
          },
          {
            word: 'Children’s Birth Rites & Upbringing',
            meaning:
              'Azan in RIGHT ear and Iqamah in LEFT ear at birth; Day 7 pleasant name, shaved head & Aqiqa; abortion prohibited (17:31; 6:140); education as best parental gift.',
            shortMeaning: 'Azan (right) & Iqamah (left), Day 7 Aqiqa, abortion ban, education.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m2-l5',
    moduleId: 2,
    lessonId: 'm2-l5',
    lessonNumber: 5,
    lessonTitle: 'Jihad and Peace',
    subtitle: 'Moral striving (29:6), 5 Ulama forms, Ibn Qayyim’s 4 tools, and Greater vs. Lesser Jihad (pp. 86–89).',
    entries: [
      {
        id: 'm2-jihad-forms',
        word: 'True Meaning of Jihad, Five Forms & Four Tools',
        meaning: 'From jahada ("to strive/toil" in righteousness, Qur’an 29:6)—NOT "holy war" (harb muqaddasah)—with strict bans on religious coercion (2:256).',
        shortMeaning: 'Moral striving without forced conversion; five forms and four tools.',
        subItems: [
          {
            word: 'Five Forms of Jihad (Classical Ulama)',
            meaning: '(1) Conquering Nafs (lower desires), (2) resisting Satan, (3) striving by the tongue, (4) defending against aggression, and (5) confronting hypocrisy/mischief.',
            shortMeaning: 'Nafs, Satan, Tongue, Aggression, and Hypocrisy.',
          },
          {
            word: 'Ibn Qayyim’s Four Instruments',
            meaning: 'Four means through which believers strive for justice and righteousness: (1) Heart, (2) Tongue, (3) Wealth/Money, and (4) Hand.',
            shortMeaning: 'Heart, Tongue, Wealth/Money, and Hand.',
          },
        ],
      },
      {
        id: 'm2-jihad-chart',
        word: 'Greater vs. Lesser Jihad (Diampuan, p. 89)',
        meaning: 'Potre Dirampaten Diampuan’s explicit distinction between daily inner moral transformation and strictly limited defensive combat.',
        shortMeaning: 'Lifelong Jihad An-Nafs (Greater) vs. regulated Qital (Lesser).',
        subItems: [
          {
            word: 'Greater / Inner Jihad (Jihad An-Nafs)',
            meaning: 'Continuous lifelong battle against personal ego, greed, anger, and pride inside one’s own heart; praised by Hadrat Ali as highest faith.',
            shortMeaning: 'Continuous inner struggle against ego and temptation.',
          },
          {
            word: 'Lesser / Defensive Struggle (Jihad al-Qital) & Hudaybiyyah',
            meaning:
              'Exceptional last-resort defense (22:39-41) following Abu Bakr’s 10 Rules banning harm to civilians, women, children, monks, or crops; mirrored in the 628 CE Treaty of Hudaybiyyah prioritizing a 10-year truce.',
            shortMeaning: 'Last-resort defense (Abu Bakr’s 10 Rules) + Hudaybiyyah peace truce.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m2-l6',
    moduleId: 2,
    lessonId: 'm2-l6',
    lessonNumber: 6,
    lessonTitle: 'Christ’s Concept of Peace and Approaches with Others',
    subtitle: 'Shalom, Jesus’ 3 peace approaches (Castro & Galace, 2008), Justice/Love/Worth, Beatitudes & 9 traits (pp. 89–92).',
    entries: [
      {
        id: 'm2-shalom-intro',
        word: 'Biblical Shalom & Prophetic Disarmament (pp. 89–90)',
        meaning: 'Centers on restoring peace between humanity and God (~2.2B followers), heralded at Christ’s birth (Luke 2:14) and grounded in holistic Shalom.',
        shortMeaning: 'Holistic Shalom wholeness, peace proclamation (Luke 2:14), and disarmament.',
        subItems: [
          {
            word: 'Shalom & KJV Scripture Counts',
            meaning: 'Hebrew wholeness, completeness, well-being, health, and healing; KJV uses "peace" 429 times, "peaceably" 12 times, and "peaceable" 8 times.',
            shortMeaning: 'Wholeness and healing; KJV "peace" 429×, "peaceably" 12×, "peaceable" 8×.',
          },
          {
            word: 'Isaiah 2:4 & Hosea 2:18',
            meaning: 'Envision universal disarmament: beating swords into plowshares, spears into pruning hooks, and removing bow and sword so people lie down safely.',
            shortMeaning: 'Swords into plowshares and universal disarmament.',
          },
        ],
      },
      {
        id: 'm2-jesus-approaches',
        word: 'Jesus’ Three Approaches to Peace (Castro & Galace, 2008)',
        meaning: 'Three active Gospel peacemaking practices synthesizing Christ’s nonviolent ministry.',
        shortMeaning: 'Reject violence, return love over payback, take transforming initiatives.',
        subItems: [
          {
            word: '1. Rejection of Violence (Matt 26:51-52)',
            meaning: 'Jesus rebuked armed defense in Gethsemane: "all who take the sword die by the sword."',
            shortMeaning: 'Rebukes sword retaliation in Gethsemane.',
          },
          {
            word: '2. Love & Reconciliation Over Retaliation',
            meaning: 'Commanded loving one another (John 13:34) and loving enemies (Matt 5:43-44); Paul adds "Never repay injury with injury" (Rom 12:17-21).',
            shortMeaning: 'Love enemies and never repay injury with injury.',
          },
          {
            word: '3. Transforming Initiatives (Matt 5:39-41)',
            meaning: 'Creative active peacemaking—turning the other cheek and going the extra second mile to disarm hostility without passive cowardice.',
            shortMeaning: 'Active, surprising peacemaking (second mile / other cheek).',
          },
        ],
      },
      {
        id: 'm2-christian-pillars',
        word: 'Three Moral Pillars of Christian Peace (p. 91)',
        meaning: 'Biblical foundations anchoring Christian peacemaking in righteousness, selfless charity, and sacred human dignity.',
        shortMeaning: 'Justice (Ps 85:10), Love (1 Cor 13), and Human Worth (Gen 1:27).',
        subItems: [
          {
            word: '1. Justice (Psalm 85:10 & Isaiah 32:17)',
            meaning: 'Righteousness and peace "kiss/embrace" (Ps 85:10); true peace and quiet confidence are the direct fruit of justice (Isa 32:17).',
            shortMeaning: 'Righteousness and justice as the inseparable twin of peace.',
          },
          {
            word: '2. Love (Rick Warren / Mendoza, 2009; 1 Cor 13:4-5)',
            meaning: 'Selfless, patient, kind love that refuses envy, pride, or record-keeping of wrongs (1 Cor 13:4-5).',
            shortMeaning: 'Patient, forgiving agape love keeping no record of wrongs.',
          },
          {
            word: '3. Human Worth (Genesis 1:27-28)',
            meaning: 'Every person bears the sacred image of God (imago Dei), banning dehumanization and affirming equal dignity.',
            shortMeaning: 'Every human bears God’s image (imago Dei).',
          },
        ],
      },
      {
        id: 'm2-christian-peacemakers',
        word: 'Beatitudes & Nine Traits of Peacemakers (p. 92)',
        meaning: 'Christian peacemaker identity rooted in Matthew 5:9, Colossians 3:8, 15, and nine daily character qualities.',
        shortMeaning: 'Matthew 5:9, Colossians 3:8/15, and 9 peacemaker virtues.',
        subItems: [
          {
            word: 'Matthew 5:9 & Colossians 3:8, 15',
            meaning: '"Blessed are the peacemakers for they shall be called children of God"; put off anger, wrath, and malice (Col 3:8) and let God’s peace rule hearts (3:15).',
            shortMeaning: 'Beatitude blessing and putting off anger so peace rules.',
          },
          {
            word: 'Nine Traits of Peacemakers (p. 92)',
            meaning: '(1) Moral purity, (2) gentleness, (3) impartial/sincere, (4) peaceable, (5) humility, (6) extra mile, (7) growing in Gospel, (8) others first, and (9) wise words.',
            shortMeaning: 'Purity, gentleness, impartiality, humility, extra mile, wise words.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m2-l7',
    moduleId: 2,
    lessonId: 'm2-l7',
    lessonNumber: 7,
    lessonTitle: 'Peace in Other Major Religions of the World',
    subtitle: 'Shared Universals, Western vs. Eastern Peace, and religion-specific terms for Confucianism, Taoism, Buddhism, Hinduism & Jainism (pp. 93–103).',
    entries: [
      {
        id: 'm2-universals',
        word: 'Shared "Universals" & Western vs. Eastern Concepts of Peace',
        meaning: 'Overarching global moral commitments alongside how classical Western legal-treaty peace compares with Eastern inner harmony.',
        shortMeaning: 'Golden Rule, Do No Harm, and Western treaty peace vs. Eastern inner harmony.',
        subItems: [
          {
            word: 'Golden Rule & Non-Maleficence',
            meaning: '(1) Golden Rule ("Do not do unto others what you do not want others to do unto you") and (2) non-maleficence ("Do no harm"), backed by rights, justice, and charity.',
            shortMeaning: 'Ethical reciprocity and universal "Do no harm."',
          },
          {
            word: 'Classical Western vs. Eastern Concepts of Peace',
            meaning:
              'Classical Western peace (Roman pax; Hugo Grotius, 1625) stresses external treaties, law, and absence of war (Negative Peace, evolving into structural justice); Eastern traditions root social peace first in inner stillness, virtue, and cosmic balance.',
            shortMeaning: 'Western external treaties/law vs. Eastern inner harmony & virtue.',
          },
        ],
      },
      {
        id: 'm2-confucianism',
        word: 'Confucianism (Confucius, 551–479 B.C. & Tzu-hsu — Chinese Tradition)',
        meaning: 'Cultivates harmonious social order through relational empathy, ritual propriety, and moral leadership rather than harsh coercive punishments.',
        shortMeaning: 'Relational virtue, ritual propriety, and moral example (jen, li, chung-yung).',
        subItems: [
          {
            word: 'Jen (Benevolence / Human-Heartedness)',
            meaning: 'Confucianism’s signature core virtue: inner love, empathy, and shared humanity ("I am because you are"), uniting self-cultivation with gentle care for others.',
            shortMeaning: 'Confucian love, benevolence, and human-heartedness.',
          },
          {
            word: 'Chun-tzu (Virtuous / Superior Person)',
            meaning: 'Confucian moral exemplar and ethical leader who brings social peace through personal integrity and moral suasion rather than fear or force.',
            shortMeaning: 'Ideal virtuous leader governing by moral example.',
          },
          {
            word: 'Li (Propriety, Courtesy & Sacred Ritual)',
            meaning: 'Confucian norms of respectful conduct, social roles, and reverent ceremony nourished by poetry, arts, and music to prevent discord.',
            shortMeaning: 'Ethical etiquette, social propriety, and harmonious ritual.',
          },
          {
            word: 'Chung-yung (Doctrine of the Mean — Tzu-hsu)',
            meaning: 'Confucian classic attributed to Confucius’ grandson Tzu-hsu (492–431 B.C.): chung (inner centrality/equilibrium without excess) and yung (universal harmony).',
            shortMeaning: 'Doctrine of the Mean balancing centrality (chung) and harmony (yung).',
          },
          {
            word: 'Mo Tzu’s Universal Love (Agape Contrast)',
            meaning: 'Mohist rival counterpoint to Confucian gradated family love, teaching impartial universal love (agape) extended equally to all people without favoritism.',
            shortMeaning: 'Impartial universal love (agape) vs. gradated affection.',
          },
        ],
      },
      {
        id: 'm2-taoism',
        word: 'Taoism (Lao Tzu / Laozi — Warring States Period)',
        meaning: 'Born amid China’s Warring States turmoil (c. 770–221 B.C.), finding peace in unforced alignment with nature’s quiet rhythm.',
        shortMeaning: 'Natural harmony, quiet water-like virtue, and non-coercive leadership.',
        subItems: [
          {
            word: 'Tao (The Way or Path)',
            meaning: 'Taoism’s ultimate cosmic reality—the spontaneous, nameless Way of Nature from which all beings flow and find unforced peace.',
            shortMeaning: 'Ultimate spontaneous "Way or Path" of Nature.',
          },
          {
            word: 'Te (Quiet Virtue / Moral Power)',
            meaning: 'Taoist virtue expressed as humility, sympathy, and gentle softness—symbolized by water (benefiting all, competing with none), the infant, and the receptive female.',
            shortMeaning: 'Water-like humility, softness, and non-competitive virtue.',
          },
          {
            word: 'Yin (Negative / Receptive Cosmic Force)',
            meaning: 'From the Book of Changes: the yielding, calm, dark, receptive, female cosmic pole that softens rigidity and balances active energy.',
            shortMeaning: 'Negative, receptive, yielding, and calm cosmic force.',
          },
          {
            word: 'Yang (Positive / Active Cosmic Force)',
            meaning: 'From the Book of Changes: the firm, bright, active, assertive, male cosmic pole pairing dynamically with Yin in harmony with the Tao.',
            shortMeaning: 'Positive, active, firm, and assertive cosmic force.',
          },
          {
            word: 'Wu-wei ("Non-Action" / Effortless Action)',
            meaning: 'Distinctively Taoist governance and conduct free from egoistic meddling or coercion—"The leader governs best who governs least."',
            shortMeaning: 'Unforced, non-coercive action flowing naturally with Tao.',
          },
        ],
      },
      {
        id: 'm2-buddhism',
        word: 'Buddhism (Siddhartha Gautama — Historical Name of Buddha)',
        meaning: 'Diagnoses suffering and ends violence by extinguishing selfish craving through insight, ethical conduct, and mindful wisdom.',
        shortMeaning: 'Awakening beyond craving and rebirth via the Four Truths & Eightfold Path.',
        subItems: [
          {
            word: 'Siddhartha Gautama (Buddha — "Awakened One")',
            meaning: 'Historical Shakya warrior-clan prince (560–480 B.C.) who attained enlightenment under the Bo tree and taught liberation from inner and outer turmoil.',
            shortMeaning: 'Historical name of the Buddha (Shakya prince, 560–480 B.C.).',
          },
          {
            word: 'Samsara (Cycle of Rebirth & Suffering)',
            meaning: 'Endless wheel of birth, death, and rebirth perpetuated by ignorance and attachment until craving is uprooted.',
            shortMeaning: 'Endless cycle of life, rebirth, and suffering.',
          },
          {
            word: 'Trilaksana (Three Marks: Anitya, Dukha, Anatman)',
            meaning: 'Uniquely Buddhist view of all conditioned reality: anitya (impermanence), dukha (unsatisfactoriness/suffering), and anatman (no permanent self/soul).',
            shortMeaning: 'Impermanence (anitya), suffering (dukha), and no-soul (anatman).',
          },
          {
            word: 'Four Noble Truths (Arya-satya)',
            meaning: 'Buddha’s fourfold diagnosis: (1) life involves dukha, (2) selfish craving (trishna) causes it, (3) cessation (nirodha) ends it, and (4) the Eightfold Path achieves liberation.',
            shortMeaning: 'Dukha → Trishna (craving) → Nirodha (cessation) → Eightfold Path.',
          },
          {
            word: 'Trishna & Nirvana (Nirodha)',
            meaning: 'Uprooting greedy thirst/craving (trishna) brings nirodha (cessation) and nirvana—unconditioned peace beyond rebirth in samsara.',
            shortMeaning: 'Extinguishing craving (trishna) to reach nirvana liberation.',
          },
          {
            word: 'Noble Eightfold Path (Ashtangika-marga) & Pratityasamutpada',
            meaning: 'Right Views, Resolve, Speech, Conduct, Livelihood, Effort, Mindfulness, and Concentration breaking the chain of interdependent arising (pratityasamutpada).',
            shortMeaning: 'Eightfold disciplines breaking interdependent arising (pratityasamutpada).',
          },
        ],
      },
      {
        id: 'm2-hinduism',
        word: 'Hinduism (Astika Tradition — Vedas, Dharma & Karma)',
        meaning: 'Orthodox Indian spiritual stream upholding sacred Vedic scripture, cosmic duty, and ethical cause-and-effect.',
        shortMeaning: 'Astika tradition anchored in shruti Vedas, Ramayana, dharma, and karma.',
        subItems: [
          {
            word: 'Astika & Four Vedas (Shruti Scripture)',
            meaning: 'Hinduism’s astika (orthodox) acceptance of India’s earliest religious literature—Rig, Sama, Yajur, and Atharva Vedas—honored as shruti ("that which was heard").',
            shortMeaning: 'Orthodox (astika) reverence for the four shruti Vedas.',
          },
          {
            word: 'Upanishads ("To Sit Near")',
            meaning: 'Philosophical Hindu dialogues attached to the Vedas exploring inner stillness, ultimate reality, and liberation.',
            shortMeaning: 'Philosophical Vedic dialogues on inner spiritual truth.',
          },
          {
            word: 'Ramayana & Rama-rajya',
            meaning: 'India’s most famous epic chronicling Rama’s triumph over adharma—inspiring Mahatma Gandhi’s ideal of just, peaceful governance (Rama-rajya).',
            shortMeaning: 'India’s most famous epic modeling just rule (Rama-rajya).',
          },
          {
            word: 'Dharma (Moral, Social & Cosmic Duty)',
            meaning: 'Righteous duty upholding harmony across cosmos and society (paired in Hindu aims with artha/wealth, kama/desire, and samsara/liberation).',
            shortMeaning: 'Sacred moral and social duty sustaining cosmic order.',
          },
          {
            word: 'Karma (Ethical Law of Cause & Effect)',
            meaning: 'Moral law across lifetimes returning every intention and deed in kind ("violence begets violence; love begets love").',
            shortMeaning: 'Moral law of cause and effect ("love begets love").',
          },
        ],
      },
      {
        id: 'm2-jainism',
        word: 'Jainism (Mahavira, 6th Century B.C. — Nastika School)',
        meaning: 'Non-Vedic Indian path practicing radical non-violence toward every microscopic and visible living soul.',
        shortMeaning: 'Nastika tradition centered on sacred jiva, Three Jewels, and radical ahimsa.',
        subItems: [
          {
            word: 'Nastika (Non-Vedic School)',
            meaning: 'Distinguishes Jainism directly from astika Hinduism by rejecting the Vedas’ scriptural authority, caste hierarchy, and a supreme creator deity.',
            shortMeaning: 'Rejects Vedic authority, caste hierarchy, and creator deity.',
          },
          {
            word: 'Jiva (Sacred Individual Soul)',
            meaning: 'Distinctively Jain belief that every living being—down to microscopic organisms, insects, and plants—possesses an eternal sacred soul bound by karmic matter.',
            shortMeaning: 'Sacred individual soul present in every living creature.',
          },
          {
            word: 'Three Jewels (Ratnatraya) & 14 Stages',
            meaning: 'Jain path freeing the jiva from karmic bondage through Right Knowledge, Right Faith, and Right Pure Conduct across 14 progressive spiritual stages.',
            shortMeaning: 'Right Knowledge, Faith, and Conduct across 14 purification stages.',
          },
          {
            word: 'Ahimsa (Radical Nonharming — Mouth Cloth & Sweeping)',
            meaning: 'Supreme Jain vow prohibiting physical or intentional harm to any life: strict vegetarianism (no meat/eggs), wearing a mouth cloth against inhaling tiny organisms, and gently sweeping paths before walking.',
            shortMeaning: 'Total nonharming (vegetarianism, mouth cloth, sweeping paths).',
          },
          {
            word: 'Four Companion Vows (Satya, Asteya, Brahmacarya, Aparigraha)',
            meaning: 'Daily vows supporting ahimsa: satya (truthful, non-hurtful speech), asteya (non-stealing), brahmacarya (sexual purity), and aparigraha (non-grasping/detachment).',
            shortMeaning: 'Truth (satya), non-stealing (asteya), chastity (brahmacarya), detachment (aparigraha).',
          },
          {
            word: 'Sallekhana',
            meaning: 'Uniquely Jain peaceful ritual fast of complete detachment undertaken only at the end of life after fulfilling worldly obligations.',
            shortMeaning: 'Peaceful ritual fast of detachment at life’s end.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m2-l8',
    moduleId: 2,
    lessonId: 'm2-l8',
    lessonNumber: 8,
    lessonTitle: 'Similarities in Islam, Christianity, and Other Spiritual Beliefs',
    subtitle: 'Appleby (2000) substantive vs. functional, Gellner, and the 3-way Islam/Christianity/Lumad matrix (pp. 104–106).',
    entries: [
      {
        id: 'm2-religious-roles',
        word: 'Substantive vs. Functional Faith & Ritual Loyalty (pp. 104–105)',
        meaning: 'Comparative frameworks explaining why sacred traditions converge ethically despite distinct doctrines.',
        shortMeaning: 'Appleby’s substantive/functional distinction and Gellner’s ritual bond.',
        subItems: [
          {
            word: 'R. Scott Appleby (2000)',
            meaning: '"The Ambivalence of the Sacred": pairs substantive theology (sacred beliefs/deities) with functional roles (ethical conduct and community peace).',
            shortMeaning: 'Distinguishes substantive theology from functional ethics.',
          },
          {
            word: 'Ernest Gellner',
            meaning: 'Highlights how shared ritual practices foster deep loyalty, belonging, and social trust across communities.',
            shortMeaning: 'Ritual reinforces social loyalty and cohesion.',
          },
        ],
      },
      {
        id: 'm2-islam-nested',
        word: 'Islam — Nested Peace Chain & Non-Discrimination (pp. 105–106)',
        meaning: 'Peace equals justice and security for all without discrimination, radiating outward across five progressive spheres.',
        shortMeaning: 'Justice without discrimination across 5 nested spheres.',
        subItems: [
          {
            word: 'Five-Tier Nested Peace Chain',
            meaning: 'Harmony expands sequentially from (1) Conscience → (2) Home/Family → (3) Community → (4) Government → (5) World/International peace.',
            shortMeaning: 'Conscience → Home → Community → Government → World.',
          },
          {
            word: 'Three Relational Harmonies in Islam',
            meaning: 'Grounded in simultaneous harmony with the Creator (Allah), one’s inner soul, and wider society.',
            shortMeaning: 'Harmony with Creator, inner soul, and society.',
          },
        ],
      },
      {
        id: 'm2-christianity-verses',
        word: 'Christianity — Five Core Gospel & Pauline Peace Texts (p. 105)',
        meaning: 'Five foundational New Testament texts spanning Jesus’ birth, ministry, resurrection, and St. Paul’s teaching.',
        shortMeaning: 'Luke 2:14, Matt 5:9, John 14:27, John 20:21, and Rom 14:17.',
        subItems: [
          {
            word: 'Luke 2:14 & Matthew 5:9',
            meaning: 'Luke 2:14 heralds peace on earth at Christ’s birth; Matthew 5:9 (Beatitudes) serves as the "Constitution of God’s Kingdom."',
            shortMeaning: 'Nativity peace (Luke 2:14) & Kingdom Constitution (Matt 5:9).',
          },
          {
            word: 'John 14:27 & John 20:21',
            meaning: 'Last Supper farewell gift ("Peace I leave with you; my peace I give you") and Resurrection greeting ("Peace be with you").',
            shortMeaning: 'Christ’s peace gift (John 14:27) and risen greeting (John 20:21).',
          },
          {
            word: 'Romans 14:17 (St. Paul)',
            meaning: 'Defines the Kingdom of God not as outward food or drink, but "righteousness, peace, and joy in the Holy Spirit."',
            shortMeaning: 'Kingdom = righteousness, peace, and joy in the Spirit.',
          },
        ],
      },
      {
        id: 'm2-lumad-peace',
        word: 'Indigenous Peoples (IPs / Lumads) — Sacred Land & Restorative Repair (p. 106)',
        meaning: 'Mindanao Indigenous peace ethics linking ancestral land stewardship to concrete relational repair rather than purely punitive verdicts.',
        shortMeaning: 'Sacred land stewardship and material/relational restorative forgiveness.',
        subItems: [
          {
            word: 'Ancestral Land as God’s Sacred Gift',
            meaning: 'Nature and land are revered as God’s sacred gift shared communally with spirits, deities, ancestors, and future generations.',
            shortMeaning: 'Land held as sacred trust shared with spirits and posterity.',
          },
          {
            word: 'Restorative Repair ("If You Break Something...")',
            meaning: 'Lumad maxim: "If you break something, you repair it... Merely asking forgiveness is not enough"—requiring tangible material and relational healing.',
            shortMeaning: 'Requires concrete material/relational repair, not empty apology.',
          },
          {
            word: 'Cause-First Fairness ("Lumads Forgive Easily...")',
            meaning: 'Traditional elder justice principle: "Lumads forgive easily. A Lumad does not sentence unless he knows the cause."',
            shortMeaning: 'Never passes sentence until the root cause is understood.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m2-l9',
    moduleId: 2,
    lessonId: 'm2-l9',
    lessonNumber: 9,
    lessonTitle: 'Common Universal Values among Other Spiritual Traditions',
    subtitle: 'Nine Common Universal Values (Castro & Galace, 2010) and Five Ancient Greek Loves (pp. 107–108).',
    entries: [
      {
        id: 'm2-greek-loves',
        word: 'Five Ancient Greek Forms of Love (OED, p. 107)',
        meaning: 'Oxford English Dictionary distinctions cited under Love showing five complementary dimensions of care and hospitality.',
        shortMeaning: 'Five Greek loves: Storge, Philia, Eros, Xenia, and Agape.',
        subItems: [
          {
            word: '1. Storge',
            meaning: 'Natural familial affection and care among kin.',
            shortMeaning: 'Familial and kin affection.',
          },
          {
            word: '2. Philia',
            meaning: 'Warm friendly and brotherly bond built on mutual goodwill.',
            shortMeaning: 'Warm friendly and brotherly bond.',
          },
          {
            word: '3. Eros',
            meaning: 'Romantic, passionate love and desire.',
            shortMeaning: 'Romantic and passionate love.',
          },
          {
            word: '4. Xenia',
            meaning: 'Guest-friendship and dignified hospitality offered to visitors or strangers.',
            shortMeaning: 'Guest-friendship and dignified hospitality.',
          },
          {
            word: '5. Agape',
            meaning: 'Selfless, unconditional Divine love embracing all humanity.',
            shortMeaning: 'Unconditional, selfless Divine love.',
          },
        ],
      },
      {
        id: 'm2-universal-values',
        word: 'Nine Common Universal Values (Castro & Galace, 2010 — pp. 107–108)',
        meaning: 'Nine shared moral commitments across world spiritual traditions sustaining human dignity and everyday peace.',
        shortMeaning: 'Nine shared peace values uniting diverse faiths.',
        subItems: [
          {
            word: '1. Love',
            meaning: 'Deep care, affection, and selfless attachment expressed across the five Greek forms (Storge, Philia, Eros, Xenia, Agape).',
            shortMeaning: 'Selfless care across the five Greek forms of love.',
          },
          {
            word: '2. Compassion',
            meaning: 'Gentle tenderness and active kindness toward those suffering, marginalized, neglected, or excluded.',
            shortMeaning: 'Active tenderness toward the suffering and excluded.',
          },
          {
            word: '3. Openness / Tolerance',
            meaning: 'Respecting and appreciating rich diversity while maintaining a curious, critical, yet welcoming mind.',
            shortMeaning: 'Appreciating diversity with an open, welcoming mind.',
          },
          {
            word: '4. Harmony',
            meaning: 'Integrated right relationships across all four realms covered in Module 1 Lesson 3 (God, Self, Others, Earth).',
            shortMeaning: 'Right relationships across God, Self, Others, and Earth.',
          },
          {
            word: '5. Gratitude',
            meaning: 'Appreciative thankfulness coupled explicitly with readiness to show appreciation and return kindness.',
            shortMeaning: 'Thankfulness paired with readiness to return kindness.',
          },
          {
            word: '6. Interdependence',
            meaning: 'Recognizing our shared human bond and working cooperatively toward common goals.',
            shortMeaning: 'Shared human bond and cooperative action.',
          },
          {
            word: '7. Empathy',
            meaning: 'Stepping into another person’s shoes to genuinely feel and understand their lived perspective.',
            shortMeaning: 'Stepping into another’s shoes to understand their view.',
          },
          {
            word: '8. Caring and Sharing',
            meaning: 'Generous willingness to share time, wealth, food, and shelter with people in real need.',
            shortMeaning: 'Generously sharing time, food, and shelter with those in need.',
          },
          {
            word: '9. Spirituality',
            meaning: 'Faithfulness and devoted adherence to one’s sacred beliefs, customs, conscience, and traditions.',
            shortMeaning: 'Faithfulness to sacred conscience, beliefs, and traditions.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MODULE 3 (9 LESSONS)
  // =========================================================================
  {
    id: 'qs-m3-l1',
    moduleId: 3,
    lessonId: 'm3-l1',
    lessonNumber: 1,
    lessonTitle: 'Concept of Conflict',
    title: 'Module 3 · Lesson 1 — Concept of Conflict',
    subtitle: 'Etymology (Latin conflictus) and the seven classic scholar definitions of conflict (pp. 106–111).',
    entries: [
      {
        id: 'm3-conflict',
        word: 'Conflict (Latin: conflictus)',
        meaning:
          'Literally "collision or clash" (Marsh et al., 2015); an inescapable, inevitable, and neutral human reality arising when interdependent people hold differing beliefs, interests, or suppressed needs.',
        shortMeaning: '"Collision or clash"; neutral tension from differing interests or needs.',
        subItems: [
          {
            word: 'Lewis Coser (1956)',
            meaning:
              'A struggle between opponents over values and claims to scarce status, power, and resources (Keywords: Struggle · Opposition · Scarcity).',
            shortMeaning: 'Struggle over scarce status, power, and resources.',
          },
          {
            word: 'Johan Galtung (1969)',
            meaning:
              'A dynamic process in which structure, attitudes, and behaviors constantly change and influence one another (Keywords: Structure · Attitude · Behavior).',
            shortMeaning: 'Dynamic Structure–Attitude–Behavior interaction.',
          },
          {
            word: 'Morton Deutsch (1973)',
            meaning:
              'Occurs whenever incompatible activities take place—one party interfering, disrupting, or obstructing another’s effectiveness (Keywords: Incompatibility · Interference · Effectiveness).',
            shortMeaning: 'Incompatible activities interfering with another’s effectiveness.',
          },
          {
            word: 'James A. Wall (1985)',
            meaning:
              'A process where parties attempt to frustrate each other’s goal attainment due to interdependence, goal differences, and perception differences (Keywords: Goals · Interdependence · Perceptions).',
            shortMeaning: 'Frustrating each other’s goals amid interdependence and perception gaps.',
          },
          {
            word: 'Dean Pruitt & Jeffrey Rubin (1986)',
            meaning:
              'A perceived divergence of interest, or belief that parties’ current aspirations cannot be achieved simultaneously (Keywords: Interests · Aspirations · Beliefs).',
            shortMeaning: 'Perceived divergence of interest; goals cannot be met together.',
          },
          {
            word: 'Charles Conrad (1991)',
            meaning:
              'Communicative interactions among interdependent people who perceive their interests as incompatible, inconsistent, or in tension (Keywords: Communication · Interdependence · Tension).',
            shortMeaning: 'Communicative tension among interdependent people with incompatible interests.',
          },
          {
            word: 'Friedrich Glasl (1994)',
            meaning:
              'An interaction where at least one actor senses incompatibilities in thinking, imagination, perception, or feeling that impair realization (Keywords: Interaction · Incompatibility · Impairment).',
            shortMeaning: 'Sensed incompatibility in thought or feeling causing impairment.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m3-l2',
    moduleId: 3,
    lessonId: 'm3-l2',
    lessonNumber: 2,
    lessonTitle: 'Conflict vs. Violence',
    subtitle: 'Distinguishing neutral conflict ("Creation With") from violence ("Power Over") and Campbell’s 10 benefits (pp. 112–115).',
    entries: [
      {
        id: 'm3-constructive-vs-violence',
        word: 'Constructive Conflict vs. Violence',
        meaning:
          'Conflict is morally neutral and turns constructive or destructive based on how we respond; violence is always an extreme, intentionally destructive reaction.',
        shortMeaning: 'Conflict is neutral; violence is always destructive.',
        subItems: [
          {
            word: 'Constructive Conflict ("Creation With")',
            meaning:
              'Guided by self-confidence and unconditional respect for the other person’s intrinsic worth, inviting shared problem-solving and deeper trust (Christine, 2016).',
            shortMeaning: 'Shared problem-solving with unconditional respect.',
          },
          {
            word: 'Violence ("Power Over" / "Control Over")',
            meaning:
              'Any physical, emotional, verbal, institutional, or structural action, attitude, policy, or condition aimed to diminish, dominate, or destroy (Jasmin Nordien; Shah, 2017); demeans individual sovereignty ("do this or else").',
            shortMeaning: 'Destructive domination ("do this or else") violating autonomy.',
          },
        ],
      },
      {
        id: 'm3-differentiation',
        word: 'Differentiation & 10 Benefits of Conflict (Sherrie Campbell)',
        meaning:
          'The capacity to speak our truth and perspective clearly while staying engaged with those who disagree—the foundation of emotional health and successful communication.',
        shortMeaning: 'Speaking your truth clearly while staying engaged with those who disagree.',
        subItems: [
          {
            word: '1. Opens eyes to new ideas',
            meaning: 'Back-and-forth exchange acts as a fine-tuning instrument for truth and fresh perspectives.',
            shortMeaning: 'Fine-tunes truth and sparks fresh views.',
          },
          {
            word: '2. Opportunity to verbalize needs',
            meaning: 'Builds resilience and courage to ask clearly for what you need.',
            shortMeaning: 'Builds courage to voice what you need.',
          },
          {
            word: '3. Teaches flexibility',
            meaning: 'Demands humility and replaces rigid "always have to be right" ego.',
            shortMeaning: 'Replaces ego with mutual adjustment.',
          },
          {
            word: '4. Teaches us to listen',
            meaning: 'Active listening with patience and impulse control unlocks vital information.',
            shortMeaning: 'Patience unlocks useful information.',
          },
          {
            word: '5. Reveals behavioral patterns',
            meaning: 'Shows how others think and communicate so boundaries and limits are respected.',
            shortMeaning: 'Shows how others think and operate.',
          },
          {
            word: '6. Leads to solutions & recognition for a compromise',
            meaning: 'Turns discomfort into innovation, reinvention, and mutual compromise rather than clinging to outdated habits.',
            shortMeaning: 'Drives innovation, solutions, and compromise.',
          },
          {
            word: '7. Practices communication skills',
            meaning: 'Develops self-control, patience, authenticity, and composure.',
            shortMeaning: 'Builds self-control and authenticity.',
          },
          {
            word: '8. Helps set limits',
            meaning: 'Clarifies personal boundaries ("where we start and they stop").',
            shortMeaning: 'Clarifies personal boundaries.',
          },
          {
            word: '9. Practices emotional control',
            meaning: 'Remaining calm and concise proves trustworthiness.',
            shortMeaning: 'Calmness builds trust.',
          },
          {
            word: '10. Allows differentiation & recognition of moral values',
            meaning: 'Keeps personal identity and core moral values intact while remaining relationally connected.',
            shortMeaning: 'Stays self-defined and clarifies moral values.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m3-l3',
    moduleId: 3,
    lessonId: 'm3-l3',
    lessonNumber: 3,
    lessonTitle: 'Levels of Conflict & Interpersonal Power',
    subtitle: 'Four social levels of conflict, intrapersonal motivational dilemmas, and five bases of interpersonal power (pp. 116–118).',
    entries: [
      {
        id: 'm3-levels',
        word: 'Four Levels of Conflict',
        meaning: 'Classification of conflict by social scale to determine the right peacebuilding response.',
        shortMeaning: 'Four scales of conflict from inner self to nations.',
        subItems: [
          {
            word: '1. Intrapersonal Conflict',
            meaning: 'Conflict within an individual involving competing goals, personal values, stress, or cognitive dissonance.',
            shortMeaning: 'Within one individual.',
          },
          {
            word: '2. Interpersonal Conflict',
            meaning: 'Conflict between two or more individuals shaped by communication and power dynamics.',
            shortMeaning: 'Between two or more individuals.',
          },
          {
            word: '3. Intragroup Conflict',
            meaning: 'Conflict within a single group (family, team, or organization) over roles, leadership, or resources.',
            shortMeaning: 'Within one group, family, or team.',
          },
          {
            word: '4. Intergroup Conflict',
            meaning: 'Conflict between distinct groups (clans, factions, nations) requiring mediation and multi-track diplomacy.',
            shortMeaning: 'Between distinct groups, clans, or nations.',
          },
        ],
      },
      {
        id: 'm3-dilemmas',
        word: 'Intrapersonal Motivational Dilemmas (Hellriegel & Slocum, 2010)',
        meaning: 'Three classic forms of internal decision conflict based on expected positive or negative outcomes.',
        shortMeaning: 'Three types of inner decision-making conflict.',
        subItems: [
          {
            word: 'a. Approach–Approach Conflict',
            meaning: 'Choosing among alternatives that are each expected to have a positive outcome (e.g., two great scholarships).',
            shortMeaning: 'Choosing between two positive options.',
          },
          {
            word: 'b. Avoidance–Avoidance Conflict',
            meaning: 'Choosing among alternatives that are each expected to have a negative outcome (e.g., pay cut vs. layoff).',
            shortMeaning: 'Choosing between two negative options.',
          },
          {
            word: 'c. Approach–Avoidance Conflict',
            meaning: 'Deciding whether to pursue a single option that carries both positive and negative outcomes.',
            shortMeaning: 'One option with both positive and negative outcomes.',
          },
        ],
      },
      {
        id: 'm3-power',
        word: 'Five Bases of Interpersonal Power',
        meaning: 'Distinct sources of social influence that shape how interpersonal conflicts unfold.',
        shortMeaning: 'Five ways people influence others in conflict.',
        subItems: [
          {
            word: 'a. Reward Power',
            meaning: 'Ability to influence others’ behavior by offering rewards, incentives, grades, or favors.',
            shortMeaning: 'Influence via incentives or rewards.',
          },
          {
            word: 'b. Coercive Power',
            meaning: 'Ability to influence others’ behavior through punishment, threats, fear, or sanctions ("power over").',
            shortMeaning: 'Influence via punishment or fear.',
          },
          {
            word: 'c. Legitimate Power',
            meaning: 'Ability to influence subordinates’ behavior due to formal organizational rank or official authority.',
            shortMeaning: 'Influence via formal position or rank.',
          },
          {
            word: 'd. Expert Power',
            meaning: 'Ability to influence others through recognized competencies, talents, or specialized knowledge.',
            shortMeaning: 'Influence via skill or specialized knowledge.',
          },
          {
            word: 'e. Referent Power',
            meaning: 'Ability to influence others’ behavior because one is respected, admired, trusted, or liked.',
            shortMeaning: 'Influence via respect, admiration, and trust.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m3-l4',
    moduleId: 3,
    lessonId: 'm3-l4',
    lessonNumber: 4,
    lessonTitle: 'Causes of Conflict & Nonviolent Action',
    subtitle: 'Personal/structural causes, emergence sequence, stereotypes, prejudice, oppression, Gene Sharp, and UNESCO tolerance (pp. 119–127).',
    entries: [
      {
        id: 'm3-dimensions',
        word: 'Personal vs. Structural Dimensions & Emergence Cycle',
        meaning:
          'Personal issues involve inner identity and unmet needs, while structural issues stem from systemic inequities in society; the p. 119 concentric diagram shows CAUSES driving Conditions favourable to conflict → Tensions → Incident → Conflict.',
        shortMeaning: 'Inner identity/needs vs. unjust structures; Causes → Conditions → Tensions → Incident → Conflict.',
        subItems: [
          {
            word: 'Concentric Emergence Sequence (p. 119)',
            meaning:
              'External droplet CAUSES feed four nested rings culminating in visible eruption: Conditions favourable to conflict → Tensions → Incident → Conflict.',
            shortMeaning: 'Causes → Conditions favourable to conflict → Tensions → Incident → Conflict.',
          },
          {
            word: 'Personal Dimension',
            meaning:
              'Psychological conflict driven by strong emotions and fears around identity, loyalties, rejection, and self-esteem—often fought symbolically over material things.',
            shortMeaning: 'Emotions over identity, rejection, and self-esteem.',
          },
          {
            word: 'Human Needs Theory',
            meaning:
              'Explains that instability and conflict grow when universal biological needs (food, water, shelter) and psychological needs (safety, identity, self-esteem, freedom, cultural recognition, distributive justice) are left unmet.',
            shortMeaning: 'Conflict stems from unmet biological and psychological needs.',
          },
          {
            word: 'Structural Dimension',
            meaning:
              'Rooted in unjust national laws, poverty, and exclusion requiring grassroots civic action; unfolds across underlying conditions, growing tensions, and a triggering incident.',
            shortMeaning: 'Unjust systems requiring structural and grassroots transformation.',
          },
        ],
      },
      {
        id: 'm3-stereotype',
        word: 'Stereotype → Prejudice → Discrimination Escalation Chain (Blum, 2004)',
        meaning:
          'Harm escalates from Stereotype (false belief/opinion from incomplete knowledge, Blum) → Prejudice (negative attitude/feeling, Allport) → Discrimination (overt action/exclusion) → Oppression.',
        shortMeaning: 'Belief (Stereotype) → Attitude (Prejudice) → Action (Discrimination).',
        subItems: [
          {
            word: 'Three Harms of Stereotyping',
            meaning:
              '(1) Not seeing group members as individuals; (2) Blindness to internal variety within the group; (3) Moral distancing.',
            shortMeaning: 'Erases individuality, hides variety, creates moral distance.',
          },
          {
            word: '8 Types (Emily Ramirez, 2017)',
            meaning: 'Religious, Political, Racial, Class, Country, Gender, Sex, and Physical stereotypes.',
            shortMeaning: 'Religious, Political, Racial, Class, Country, Gender, Sex, Physical.',
          },
          {
            word: 'Pettigrew’s Intergroup Contact (1997)',
            meaning:
              'Demonstrates that sustained, positive intergroup interaction generates counter-evidence that best dismantles rigid stereotypes.',
            shortMeaning: 'Sustained positive contact breaks stereotypes.',
          },
        ],
      },
      {
        id: 'm3-prejudice',
        word: 'Prejudice (Allport, 1958)',
        meaning:
          'A negative feeling or attitude toward a person or group lacking basis in experience or reason; spans eight recognized forms.',
        shortMeaning: 'Unfounded negative feeling or attitude toward a group.',
        subItems: [
          {
            word: '1. Racism',
            meaning: 'Belief that one’s own cultural or racial heritage is innately superior to others.',
            shortMeaning: 'Belief in one’s racial superiority.',
          },
          {
            word: '2. Sexism',
            meaning: 'System of attitudes, actions, and institutional structures subordinating women based on sex (McGinnis & Oehlberg, 1991).',
            shortMeaning: 'Subordinating women based on sex.',
          },
          {
            word: '3. Heterosexism',
            meaning: 'Negative attitudes directed toward lesbians and gay men.',
            shortMeaning: 'Bias against lesbians and gay men.',
          },
          {
            word: '4. Classism',
            meaning: 'Distancing from and perceiving the poor as "the other" (Lott, 1995).',
            shortMeaning: 'Treating the poor as "the other."',
          },
          {
            word: '5. Linguicism',
            meaning: 'Negative attitudes held by dominant language groups against non-dominant language speakers.',
            shortMeaning: 'Bias against non-dominant language speakers.',
          },
          {
            word: '6. Ageism',
            meaning: 'Negative attitudes or bias held against the young or the elderly.',
            shortMeaning: 'Bias against the young or elderly.',
          },
          {
            word: '7. "Looksism"',
            meaning:
              'Prejudice against people who do not match set standards of beauty—usually harming the overweight, undersized, and dark-skinned (Nario-Galace, 2003).',
            shortMeaning: 'Bias based on beauty standards.',
          },
          {
            word: '8. Religious Intolerance',
            meaning: 'Prejudice against followers of religions other than one’s own.',
            shortMeaning: 'Bias against other religions.',
          },
        ],
      },
      {
        id: 'm3-discrimination',
        word: 'Discrimination (Franzoi, 1986; Prescott, 2017)',
        meaning:
          'Negative actions or omissions—via avoidance, aversion, or violence—that convert prejudice into derogatory distinctions and unequal opportunity (spanning 18 common types).',
        shortMeaning: 'Harmful actions turning prejudice into unequal opportunity.',
        subItems: [
          {
            word: 'Xenophobia',
            meaning: 'Irrational fear, hostility, or hatred directed toward foreigners or people viewed as strange.',
            shortMeaning: 'Irrational fear or hatred of foreigners.',
          },
          {
            word: 'Machismo',
            meaning: 'Attitude and practice of exaggerated male dominance and superiority over women.',
            shortMeaning: 'Exaggerated male dominance over women.',
          },
          {
            word: 'Discrimination Act of 1991 & CEDAW',
            meaning:
              'Key statutory and international treaty protections (Convention on the Elimination of All Forms of Discrimination Against Women) countering unequal treatment.',
            shortMeaning: 'Key anti-discrimination laws protecting equality rights.',
          },
        ],
      },
      {
        id: 'm3-oppression',
        word: 'Oppression (Iris Marion Young)',
        meaning:
          'Exercise of tyranny by a ruling group through embedded unquestioned norms, habits, and institutional barriers that reduce others’ potential to be fully human.',
        shortMeaning: 'Systemic tyranny via embedded norms limiting human potential.',
        subItems: [
          {
            word: 'a. Exploitation',
            meaning: 'Using people’s labor to produce profit without compensating them fairly.',
            shortMeaning: 'Using people’s labor for unfair profit.',
          },
          {
            word: 'b. Marginalization',
            meaning: 'Confining a group to a lower social standing or outer edge of society, excluding them even from labor.',
            shortMeaning: 'Pushing groups to society’s outer edges.',
          },
          {
            word: 'c. Powerlessness',
            meaning:
              'Linked to Marx’s "haves" vs. "have-nots": dominated groups take orders, lack capacity development or decision power, and abstain from civic life.',
            shortMeaning: 'Lacking authority, voice, and decision power.',
          },
          {
            word: 'd. Cultural Imperialism',
            meaning:
              'Establishing the ruling class’s culture, language, and beliefs as the universal norm while demeaning minority cultures.',
            shortMeaning: 'Making dominant culture the universal norm.',
          },
          {
            word: 'e. Violence (Oppressive)',
            meaning:
              'Living under threat of random, unprovoked attacks, hate crimes, or sexual violence meant to damage or humiliate (heavily rooted in xenophobia).',
            shortMeaning: 'Living under threat of hate attacks or humiliation.',
          },
        ],
      },
      {
        id: 'm3-behavioral-triggers',
        word: 'Interpersonal Behavioral Triggers (8 Causes)',
        meaning: 'Eight everyday perceptual and behavioral triggers that spark community and interpersonal disputes.',
        shortMeaning: 'Eight daily behaviors that trigger disputes.',
        subItems: [
          {
            word: '1. Misunderstanding & miscommunication',
            meaning: 'Mistaking intentions or failing to transmit ideas clearly.',
            shortMeaning: 'Unclear messages or mistaken intent.',
          },
          {
            word: '2. Expectation–result gaps',
            meaning: 'Promised or expected outcomes failing to materialize.',
            shortMeaning: 'Unmet expectations or broken promises.',
          },
          {
            word: '3. Incompatible ideas, opinions & values',
            meaning: 'Clashes over competing beliefs, norms, and cultural practices.',
            shortMeaning: 'Clashing beliefs and cultural values.',
          },
          {
            word: '4. Scarce resources & desire for revenge',
            meaning: 'Competition over limited material goods or retaliation ("getting back" at another).',
            shortMeaning: 'Scarce resource competition or retaliation.',
          },
          {
            word: '5. Unmet recognition & unacceptable conduct',
            meaning:
              'Denied appreciation plus arrogance, coercion, intolerance, pride, meddling, lying, nagging, and defamation ("character assassination").',
            shortMeaning: 'Denied appreciation, arrogance, lying, nagging, or defamation.',
          },
        ],
      },
      {
        id: 'm3-nonviolence',
        word: 'Nonviolent Direct Action (Gene Sharp, 2005)',
        meaning:
          'Persuasive struggle using protest, noncooperation, and intervention without physical violence; Gene Sharp cataloged 198 methods.',
        shortMeaning: '198 peaceful methods using protest, noncooperation, and intervention.',
        subItems: [
          {
            word: '3 Method Categories',
            meaning:
              '(1) Nonviolent Protest & Persuasion (petitions, vigils, rallies); (2) Nonviolent Noncooperation (boycotts, strikes, civil disobedience); (3) Nonviolent Intervention (disruptive sit-ins/challenges).',
            shortMeaning: 'Protest & Persuasion · Noncooperation · Intervention.',
          },
          {
            word: '4 Mechanisms of Change',
            meaning:
              'Conversion (opponent adopts view) · Accommodation (pragmatic concession) · Nonviolent Coercion (power sources removed) · Disintegration (power structure collapses).',
            shortMeaning: 'Conversion · Accommodation · Nonviolent Coercion · Disintegration.',
          },
        ],
      },
      {
        id: 'm3-tolerance',
        word: 'Tolerance (UNESCO, 1995)',
        meaning:
          'Respect, acceptance, and appreciation of the rich diversity of world cultures and forms of human expression; the foundation of democracy and human rights.',
        shortMeaning: 'Respect and appreciation of cultural diversity; foundation of democracy.',
        subItems: [
          {
            word: 'Six Teaching Commitments',
            meaning:
              '(1) Examine biases; (2) Use inclusive, non-discriminating language; (3) Treat all fairly; (4) Celebrate diversity ("fruit salad" analogy); (5) Display diverse visuals; (6) Guide student reflection.',
            shortMeaning: 'Check bias, inclusive words, fair treatment, "fruit salad" diversity.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m3-l5',
    moduleId: 3,
    lessonId: 'm3-l5',
    lessonNumber: 5,
    lessonTitle: 'ABC of Conflict',
    subtitle: 'Johan Galtung’s bidirectional Attitude–Behavior–Context triangle and 3 evaluation questions (pp. 128–129).',
    entries: [
      {
        id: 'm3-abc',
        word: 'ABC Conflict Triangle (Galtung)',
        meaning:
          'Analytical tool mapping three mutually reinforcing elements for each actor with bidirectional arrows, paired with 3 evaluation questions (Behavior Impact, Attitude Perception, Context Improvement).',
        shortMeaning: 'Maps Attitude, Behavior, and Context bidirectionally for each actor.',
        subItems: [
          {
            word: 'A — Attitude',
            meaning:
              'Internal perceptions, feelings, fears, historical grievances, negative stereotypes, or hatred (e.g., negative stereotypes, feeling "other" side is aggressive).',
            shortMeaning: 'Internal feelings, fears, and negative stereotypes.',
          },
          {
            word: 'B — Behavior',
            meaning:
              'Visible actions, tactics, riots, destruction, denial of rights, or constructive dialogue displayed by parties.',
            shortMeaning: 'Visible actions, riots, rights denial, or dialogue.',
          },
          {
            word: 'C — Context (Contradiction)',
            meaning:
              'Political, economic, legal, and environmental conditions creating incompatible interests (e.g., unemployment, scarce opportunities, unequal distribution).',
            shortMeaning: 'Unemployment, resource scarcity, and structural conditions.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m3-l6',
    moduleId: 3,
    lessonId: 'm3-l6',
    lessonNumber: 6,
    lessonTitle: 'Conflict Tree Analysis',
    subtitle: 'Mapping Static Root Causes, Core Problem Trunk, Effects, and p. 130 ETHNIC ALIENATION tree diagram (pp. 130–131).',
    entries: [
      {
        id: 'm3-tree',
        word: 'Conflict Tree Analysis',
        meaning:
          'Participatory graphic sorting tool helping teams agree on the core issue, connect root causes to effects, and prioritize interventions.',
        shortMeaning: 'Sorting tool linking Root Causes, Core Problem, and Effects.',
        subItems: [
          {
            word: 'Roots (Static Root Causes)',
            meaning:
              'Structural / "static" root causes that shift slowly over the long term. Textbook sample (p. 130): Corrupt political leaders, Lack of Freedom & Equity, Current constituencies, Unequal development, and Unjust Law.',
            shortMeaning: 'Structural causes (p. 130: Corrupt leaders, Unjust Law, Unequal dev).',
          },
          {
            word: 'Trunk (Core Problem)',
            meaning:
              'Manifest core issue or central "topic" openly contested by conflicting parties. Textbook sample (p. 130): ETHNIC ALIENATION.',
            shortMeaning: 'Manifest core issue (p. 130 sample: ETHNIC ALIENATION).',
          },
          {
            word: 'Branches & Leaves (Dynamic Effects)',
            meaning:
              'Dynamic factors and visible effects addressed by agile short-term interventions ("quick money"). Textbook sample (p. 130): fear, unfair representation, looting, hatred and suspicion, killing.',
            shortMeaning: 'Dynamic effects (p. 130: fear, unfair representation, looting, killing).',
          },
          {
            word: 'Bird or Worm Symbol',
            meaning:
              'Visual marker placed on the tree by participants (Step 5) to show where their own conflict transformation efforts intervene.',
            shortMeaning: 'Marks where your own intervention targets the conflict.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m3-l7',
    moduleId: 3,
    lessonId: 'm3-l7',
    lessonNumber: 7,
    lessonTitle: 'Navigating the Sea of Mindanao Conflict to Find Peace',
    subtitle: 'Mindanao Tri-People, economic paradox, and full historical timeline 1280 AD–2018 BOL (pp. 132–139).',
    entries: [
      {
        id: 'm3-mindanao-tri',
        word: 'Tri-People of Mindanao',
        meaning:
          'Mindanao’s three demographic groupings across 10.2 million hectares (~20 million inhabitants): 13 Islamized Moro groups, 18 indigenous Lumad groups, and 9+ migrant groups from Luzon and Visayas.',
        shortMeaning: '13 Moro, 18 Lumad, and 9+ migrant groups across Mindanao.',
        subItems: [
          {
            word: 'Mindanao Wealth vs. Poverty Paradox',
            meaning:
              'Produces 100% of PH pineapple/rubber/banana exports, 90% lumber, 63% nickel, and 48.3% gold—yet houses 13 of the 20 poorest Philippine provinces.',
            shortMeaning: 'Rich in exports and minerals, yet 13 of 20 poorest PH provinces.',
          },
        ],
      },
      {
        id: 'm3-mindanao-timeline',
        word: 'Mindanao Conflict & Peace Milestones (1280 AD – 2018)',
        meaning: 'Complete chronological laws, treaties, and turning points from early Islamization to BARMM (pp. 133–134).',
        shortMeaning: 'Treaties, land acts, wars, and accords from 1280 AD to BARMM.',
        subItems: [
          {
            word: '1280 AD & 1450 · Islamization & Sultanate of Sulu',
            meaning: '1280 AD arrival of Islam in Sulu, followed by establishment of the Sultanate of Sulu (1450), Maguindanao, and Buayan.',
            shortMeaning: '1280 AD Islam in Sulu; 1450 Sultanate of Sulu.',
          },
          {
            word: '1521–1898 · Spanish Colonial Period',
            meaning:
              '1619 divide-and-conquer policy pitting Christianized natives vs. Moro; 1636 Simuay Treaty (Maguindanao); 1645 Sulu–Spanish Treaty; 1876 Sulu fleet destruction; Dec 10, 1898 Treaty of Paris ceding PH to US.',
            shortMeaning: '1619 divide-and-rule, 1636 Simuay/1645 Treaties, 1898 Treaty of Paris.',
          },
          {
            word: '1898–1945 · American Regime',
            meaning:
              '1902 Philippine Bill & Public Land Act; 1903 Moro Province; 1907 Agusan Province; 1913 Act No. 2254 creating Agricultural Colonies; Public School System.',
            shortMeaning: '1902 Phil. Bill/Land Act, 1903 Moro Prov., 1907 Agusan, 1913 Act 2254.',
          },
          {
            word: '1946–1971 · Philippine Republic',
            meaning: 'Accelerated resettlement, widespread land grabbing, political subdivision, and settler political control.',
            shortMeaning: 'Resettlement, land grabbing, settler political control.',
          },
          {
            word: '1972–1975 · Martial Law & Moro–Filipino War',
            meaning: 'Wao and Jabidah massacres, MNC expansion, and founding of the Moro National Liberation Front (MNLF).',
            shortMeaning: 'Jabidah/Wao massacres, MNLF founded, Moro–Filipino War.',
          },
          {
            word: 'Dec 23, 1976 · Tripoli Agreement',
            meaning: 'Marcos–MNLF accord outlining autonomy in 13 provinces and 9 cities of Southern Philippines.',
            shortMeaning: 'Marcos–MNLF accord for 13 provinces and 9 cities.',
          },
          {
            word: '1977 · Divided Autonomy (PD 1618) & MILF Split',
            meaning: 'Proclamation 1628 & PD 1618 split 10 referendum provinces into separate Regions IX and XII; MNLF splintered to form MILF.',
            shortMeaning: 'Split 10 provinces into Regions IX & XII; MILF broke away.',
          },
          {
            word: '1989 & 1992 · RA 6734 (ARMM) & NUC',
            meaning:
              '1989 RA 6734 (Cory Aquino) ratified in 4 provinces (Lanao del Sur, Maguindanao, Sulu, Tawi-Tawi); 1992 National Unification Commission (NUC) nationwide consultations.',
            shortMeaning: '1989 RA 6734 (4-province ARMM); 1992 NUC peace consultations.',
          },
          {
            word: '1996–1997 · Jakarta Accord, Final Peace Agreement & SPCPD',
            meaning:
              '1996 Jakarta Agreement and Sept 2 Final Peace Agreement (Ramos–MNLF); 1997 Creation of Southern Philippines Council for Peace and Development (SPCPD).',
            shortMeaning: '1996 Jakarta/Final Peace Agreement; 1997 SPCPD created.',
          },
          {
            word: '2000 & 2008 · All-Out War & MOA-AD',
            meaning: 'Estrada declared All-Out War (2000); Arroyo’s 2008 Memorandum of Agreement on Ancestral Domain (MOA-AD) halted by Supreme Court TRO.',
            shortMeaning: 'Estrada All-Out War (2000); MOA-AD halted by SC TRO (2008).',
          },
          {
            word: '2014 · Comprehensive Agreement on the Bangsamoro (CAB)',
            meaning: 'Final political and normalization accord signed under Benigno Aquino III between GPH and MILF.',
            shortMeaning: 'Aquino III–MILF final peace agreement.',
          },
          {
            word: '2018 · RA 11054 (BOL / BARMM) & Duterte 6-Point Agenda',
            meaning:
              'Bangsamoro Organic Law (formerly BBL) abolished ARMM to establish BARMM, alongside Duterte’s 6-Point Peace Agenda (CAB, MNLF, CPP/NPA/NDF, CPLA/RPA, catch-up dev, culture of peace).',
            shortMeaning: 'Bangsamoro Organic Law establishing BARMM + 6-Point Agenda.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m3-l8',
    moduleId: 3,
    lessonId: 'm3-l8',
    lessonNumber: 8,
    lessonTitle: 'Dimensions of Violence',
    subtitle: 'WHO/Marx definitions, Galtung’s Direct–Structural–Cultural triangle, Negative vs. Positive Peace, and Toh Swee-Hin matrix (pp. 140–145).',
    entries: [
      {
        id: 'm3-violence-defs',
        word: 'Violence (WHO, Marx & Minimum Peace)',
        meaning:
          'Coexisting physical, structural, and systemic harms that block human self-realization.',
        shortMeaning: 'Physical, psychological, or structural harm blocking human potential.',
        subItems: [
          {
            word: 'WHO Definition',
            meaning:
              'Intentional use of physical force or power, threatened or actual, resulting in or likely to cause injury, death, psychological harm, mal-development, or deprivation.',
            shortMeaning: 'Intentional force/power causing injury, harm, or deprivation.',
          },
          {
            word: 'Karl Marx on Violence',
            meaning:
              'Showed violence is not merely physical blows—it resides inside social conditions and institutions as a structural principle.',
            shortMeaning: 'Violence embedded inside social institutions and conditions.',
          },
          {
            word: 'War & Minimum Peace',
            meaning: 'In minimal definitions, "war" is organized military aggression and "peace" is merely the absence of war.',
            shortMeaning: 'War = organized aggression; minimum peace = absence of war.',
          },
        ],
      },
      {
        id: 'm3-galtung-triangle',
        word: 'Galtung’s Violence Triangle',
        meaning:
          'Three interdependent forms of violence—Direct, Structural, and Cultural—where harm can enter at any corner and spread.',
        shortMeaning: 'Direct, Structural, and Cultural violence reinforcing each other.',
        subItems: [
          {
            word: '1. Direct / Personal Violence',
            meaning: 'Visible aggressive behavior where a clear subject (offender) inflicts physical or psychological harm on an object (victim).',
            shortMeaning: 'Visible harm with a clear offender and victim.',
          },
          {
            word: '2. Indirect / Structural Violence',
            meaning:
              'Impersonal, avoidable restriction of basic human needs embedded in unjust social, political, or economic structures; synonymous with social injustice.',
            shortMeaning: 'Avoidable unmet needs built into unjust structures (social injustice).',
          },
          {
            word: '3. Cultural Violence',
            meaning:
              'Aspects of culture (religion, ideology, law, flags, hymns, language, media) used to justify or legitimize direct/structural violence. Crucial rule: there are NO "violent cultures."',
            shortMeaning: 'Cultural norms/symbols justifying violence (no "violent cultures").',
          },
        ],
      },
      {
        id: 'm3-toh-matrix',
        word: 'Toh Swee-Hin Violence Matrix (4×4)',
        meaning:
          'Adapted by Navarro-Castro & Galace (2010), classifies four violence types across Personal, Interpersonal/Community, National, and Global levels.',
        shortMeaning: '4 forms of violence mapped across Personal to Global levels.',
        subItems: [
          {
            word: 'Direct / Physical',
            meaning: 'Suicide/drug abuse (personal), domestic violence (local), human rights abuses/civil war (national), conventional/nuclear war (global).',
            shortMeaning: 'Self-harm, abuse, rights violations, conventional/nuclear war.',
          },
          {
            word: 'Structural (Economic/Political)',
            meaning: 'Powerlessness, local inequalities/poverty/hunger, national and global economic injustice.',
            shortMeaning: 'Powerlessness, poverty, hunger, economic injustice.',
          },
          {
            word: 'Socio-Cultural / Psychological',
            meaning: 'Alienation/anxiety, prejudice, enemy images, cultural domination, racism, sexism, religious intolerance.',
            shortMeaning: 'Alienation, prejudice, enemy images, racism, sexism.',
          },
          {
            word: 'Ecological Violence',
            meaning: 'Violence against nature and survival via overconsumption, pollution, chemical/biological warfare, and nuclear radiation.',
            shortMeaning: 'Overconsumption, pollution, chemical/nuclear harm.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m3-l9',
    moduleId: 3,
    lessonId: 'm3-l9',
    lessonNumber: 9,
    lessonTitle: 'Violent Extremism & Radicalization',
    subtitle: 'UNSC Res. 1566 terrorism criteria, push/pull/contextual factors, 6 drivers, and 8 indoctrination signs (pp. 146–149).',
    entries: [
      {
        id: 'm3-extremism-terms',
        word: 'Extremism, Violent Extremism, Terrorism & Radicalization',
        meaning: 'Core distinctions used in preventing violent extremism (PVE) and legal framing.',
        shortMeaning: 'Key security distinctions from radical belief to terrorism.',
        subItems: [
          {
            word: 'Extremism',
            meaning: 'Belief in and support for ideas far outside mainstream norms; subjective and lawful if nonviolent.',
            shortMeaning: 'Holding ideas far outside mainstream norms (lawful if nonviolent).',
          },
          {
            word: 'Violent Extremism',
            meaning:
              'Beliefs and actions of people who support or use ideologically, religiously, or politically motivated violence while refusing differing views.',
            shortMeaning: 'Using or supporting ideologically motivated violence.',
          },
          {
            word: 'Terrorism (UNSC Res. 1566, 2004)',
            meaning:
              'Violent extremism deliberately creating and exploiting fear/terror; defined cumulatively by: (1) Intent (harm/hostages), (2) Purpose (terrorize public/coerce government), (3) Specific Conduct (treaty offences).',
            shortMeaning: 'Exploiting terror; requires Intent + Purpose + Treaty Offences.',
          },
          {
            word: 'Radicalization (Leading to Violence)',
            meaning:
              'Process of adopting extreme views to the point of legitimizing violence (narrowed to protect lawful political dissent).',
            shortMeaning: 'Process of adopting extreme views that legitimize violence.',
          },
        ],
      },
      {
        id: 'm3-radical-drivers',
        word: 'Factors & Six Drivers of Radicalization',
        meaning: 'Converging pressures explaining why individuals join violent extremist groups.',
        shortMeaning: 'Three factor types and six drivers pushing radicalization.',
        subItems: [
          {
            word: 'Push Factors',
            meaning: 'Grievances driving individuals away from society (marginalization, discrimination, denied liberties, poor education).',
            shortMeaning: 'Grievances pushing people out (marginalization, denied rights).',
          },
          {
            word: 'Pull Factors',
            meaning: 'Rewards attracting recruits into extremist groups (income, services, adventure, belonging, purpose).',
            shortMeaning: 'Rewards drawing recruits in (money, belonging, status).',
          },
          {
            word: 'Contextual Factors',
            meaning: 'Background conditions enabling extremism (fragile states, weak rule of law, corruption, rampant crime).',
            shortMeaning: 'Fragile states, weak rule of law, and corruption.',
          },
          {
            word: '6 Converging Drivers',
            meaning: 'Ideological, Socio-economic, Political, Personal, Global/Geopolitical, and Technological (online propaganda/encrypted recruitment).',
            shortMeaning: 'Ideological, Socio-economic, Political, Personal, Geopolitical, Tech.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MODULE 4 (5 LESSONS)
  // =========================================================================
  {
    id: 'qs-m4-l1',
    moduleId: 4,
    lessonId: 'm4-l1',
    lessonNumber: 1,
    lessonTitle: 'Responses to Conflict (Thomas-Kilmann & Castro-Galace)',
    subtitle: 'Castro-Galace Issues vs. Relationships axes (Figure 2) and Thomas–Kilmann 5 conflict modes (pp. 151–155).',
    entries: [
      {
        id: 'm4-movement',
        word: 'Conflict Style Movements (Castro & Galace, 2010 — Figure 2)',
        meaning:
          'Plots five conflict responses along Vertical (Importance of issues, concern for goals) vs. Horizontal (Importance of and concern for relationships) axes as movements away (Avoidance), toward (Accommodation/Collaboration), or against (Competition).',
        shortMeaning: 'Goals axis vs. Relationships axis: Away (Avoid), Toward (Accommodate/Collaborate), Against (Compete).',
      },
      {
        id: 'm4-tki',
        word: 'Thomas–Kilmann 5 Conflict Modes (1974)',
        meaning: 'Five conflict-handling responses plotted along Assertiveness (own concerns) and Cooperativeness (other’s concerns).',
        shortMeaning: 'Five modes plotted on Assertiveness vs. Cooperativeness.',
        subItems: [
          {
            word: '1. Avoidance ("Do nothing")',
            meaning: 'Unassertive, uncooperative; withdraws or denies conflict. Useful for cooling down or trivial/dangerous issues; Lose–Lose if prolonged.',
            shortMeaning: 'Low assertive, low cooperative; withdraws or delays.',
          },
          {
            word: '2. Accommodation ("I lose, you win")',
            meaning: 'Unassertive, highly cooperative; yields own concern to preserve harmony, admit error, or build goodwill.',
            shortMeaning: 'Low assertive, high cooperative; yields to keep harmony.',
          },
          {
            word: '3. Compromise ("Both win & lose some")',
            meaning: 'Moderately assertive and cooperative; finds quick, mutually acceptable middle ground under equal power or time limits.',
            shortMeaning: 'Moderate on both; quick 50/50 middle ground.',
          },
          {
            word: '4. Competition / Domination ("I win, you lose")',
            meaning: 'Very assertive, uncooperative; power-oriented mode suited for emergencies, unpopular rules, or self-protection.',
            shortMeaning: 'High assertive, low cooperative; power-based win/lose.',
          },
          {
            word: '5. Collaboration / Cooperation ("I win, you win")',
            meaning: 'Very assertive, very cooperative; integrative joint problem-solving satisfying both parties’ core goals and relationships.',
            shortMeaning: 'High assertive, high cooperative; integrative win-win.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m4-l2',
    moduleId: 4,
    lessonId: 'm4-l2',
    lessonNumber: 2,
    lessonTitle: 'Effective Communication & Dialogue',
    subtitle: 'Communication elements & cycle diagram, Schilling’s 6 rules, Debate vs. Dialogue (p. 158), and 3 Steps to Dialogue (pp. 156–159).',
    entries: [
      {
        id: 'm4-communication',
        word: 'Communication (Latin: communicare)',
        meaning:
          'Literally "sharing"—conveying knowledge, feelings, values, and ideas across words, media, contexts, and cultures (McCormack, 2014). The p. 156 cycle links Sender & Receiver ↔ Message (Medium) via Listen, Understand, Feedback, Ask, and Respond.',
        shortMeaning: '"Sharing" messages; p. 156 cycle links Sender & Receiver via Listen–Understand–Feedback–Ask–Respond.',
        subItems: [
          {
            word: '9 Elements of Communication',
            meaning: '(1) Speaker, (2) Message, (3) Encoding, (4) Channel/Medium, (5) Decoding, (6) Receiver, (7) Feedback, (8) Context, (9) Barrier.',
            shortMeaning: 'Speaker, Message, Encoding, Channel, Decoding, Receiver, Feedback, Context, Barrier.',
          },
          {
            word: '"I" Messages',
            meaning: 'First-person singular statements owning feelings, wishes, and needs authentically without blaming or generalizing about the listener.',
            shortMeaning: 'First-person statements owning feelings without blame.',
          },
          {
            word: 'Schilling’s 6 Communication Rules (2012)',
            meaning:
              '(1) Be explicit & clear; (2) Be concrete; (3) Convey "I" messages; (4) Show genuine respect; (5) Set context & proper timing; (6) State wishes rather than coercive demands.',
            shortMeaning: 'Clear, Concrete, "I" messages, Respect, Right Timing, Wishes over demands.',
          },
        ],
      },
      {
        id: 'm4-dialogue',
        word: 'Dialogue (Features, Debate Contrast & 3 Steps — p. 158)',
        meaning:
          'Genuine conversation aimed at mutual understanding, trust-building, and seeing the whole system rather than scoring debate points.',
        shortMeaning: 'Collaborative, empathetic exchange seeking common ground—not winning a debate.',
        subItems: [
          {
            word: '3 Features of a Dialogue (p. 158)',
            meaning: '(1) Equality and absence of coercive influences; (2) Listen with empathy; (3) Bringing assumptions into the open.',
            shortMeaning: 'Equality/no coercion · Listen with empathy · Open assumptions.',
          },
          {
            word: 'Debate vs. Dialogue Key Contrast (p. 158)',
            meaning:
              'Debate is combative, assumes one right answer, listens to find flaws/defend assumptions, and seeks a vote/ratification; Dialogue is collaborative, explores common ground, listens to understand, reveals assumptions, and discovers options without forcing closure.',
            shortMeaning: 'Debate = combative/win/vote; Dialogue = collaborative/understand/discover options.',
          },
          {
            word: '3 Steps to Dialogue Infographic (p. 158)',
            meaning:
              '1. Know Where You Stand (Vision, Goals/Purpose, Values, Analyze situation) → 2. Meet the Other (Dialogue, Data gathering, Explore interests, Breaking stereotypes, Joint action) → 3. See What We Can Do Together (Generate/explore options, Problem-solving, Joint action).',
            shortMeaning: '1. Know Where You Stand → 2. Meet the Other → 3. See What We Can Do Together.',
          },
          {
            word: '7-Step Process of Dialogue in Peacebuilding (p. 158)',
            meaning:
              '(1) Provide a safe place; (2) Agree to the objective of dialogue; (3) Build capacity to communicate; (4) Focus on relationship alongside issues; (5) Commit authentically to your disposition; (6) Stay prepared to change; (7) Maintain no hidden agenda.',
            shortMeaning: 'Safe place, agreed objective, build capacity, focus on relationship, commit, openness to change, no hidden agenda.',
          },
          {
            word: '4 Causes of Dialogue Failure',
            meaning: 'Lack of right disposition, not the right time, not the right partner, lack of preparation.',
            shortMeaning: 'Wrong disposition, wrong time, wrong partner, unprepared.',
          },
          {
            word: '4 Core Dispositions & 4 Essential Qualities',
            meaning:
              'Dispositions: Openness, Respect, Wonder & Understanding, Humility & Love. Qualities: Silence (to listen well), Position (knowing where you stand), Tension (to seek truth), Patience (for the long wait).',
            shortMeaning: 'Openness/Respect/Wonder/Humility + Silence, Position, Tension, Patience.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m4-l3',
    moduleId: 4,
    lessonId: 'm4-l3',
    lessonNumber: 3,
    lessonTitle: 'Active Listening Skills',
    subtitle: 'Six listening faculties, four traits, seven practical listening skills, and four cautions (pp. 160–162).',
    entries: [
      {
        id: 'm4-listening',
        word: 'Active Listening',
        meaning:
          'Whole-body empathetic listening to message content, feelings, and nonverbal cues without judging, then reflecting back for verification; the single most vital skill in mediation and dialogue.',
        shortMeaning: 'Empathetic whole-body listening plus reflecting back to verify.',
        subItems: [
          {
            word: '6 Listening Faculties',
            meaning: 'Ears, Eyes, Mind, Heart, Touch, and Imagination.',
            shortMeaning: 'Ears, Eyes, Mind, Heart, Touch, Imagination.',
          },
          {
            word: '4 Traits of an Active Listener',
            meaning:
              '(1) Focuses on understanding speaker; (2) Gives undivided time & space; (3) Uses intentional techniques; (4) Stays aware of own inner triggered reactions.',
            shortMeaning: 'Understands speaker, gives full space, stays intentional, tracks own feelings.',
          },
          {
            word: '7 Practical Listening Skills',
            meaning:
              '(1) Listen to message content precisely; (2) Listen to speaker’s feelings via delivery; (3) Respond showing feelings are understood; (4) Watch verbal & nonverbal cues; (5) Spot mixed/contradicting messages; (6) Reflect back & summarize; (7) Invite speaker feedback for clarification.',
            shortMeaning: 'Hear words & feelings, read cues, spot mixed messages, reflect back & verify.',
          },
          {
            word: '4 Practical Cautions',
            meaning:
              '(1) Overuse can feel mechanical/irritating; (2) Cross-cultural cues differ; (3) Verbal & nonverbal cues occur constantly; (4) Do NOT fear silence—allow reflection.',
            shortMeaning: 'Avoid robotic overuse, respect cultural cues, never fear silence.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m4-l4',
    moduleId: 4,
    lessonId: 'm4-l4',
    lessonNumber: 4,
    lessonTitle: 'Conventional Methods of Resolving Conflict',
    subtitle: 'Principled negotiation, distributive vs. integrative bargaining, mediation roadmap + conflict mapping, and Med-Arb (pp. 163–166).',
    entries: [
      {
        id: 'm4-negotiation',
        word: 'Principled Negotiation (Fisher & Ury, 1983)',
        meaning: 'Cooperative procedure encouraging disputants to meet their underlying needs without damaging their relationship.',
        shortMeaning: 'Meeting own needs without harming the relationship.',
        subItems: [
          {
            word: 'Distributive Negotiation',
            meaning: 'Dividing fixed, limited resources ("slicing a pie") where one side’s larger share leaves less for the other.',
            shortMeaning: 'Dividing fixed resources ("slicing a pie").',
          },
          {
            word: 'Integrative Negotiation',
            meaning: 'Exploring creative options beyond limited disputed resources ("expanding the pie") for mutual gain.',
            shortMeaning: 'Expanding options for mutual gain ("expanding the pie").',
          },
        ],
      },
      {
        id: 'm4-mediation',
        word: 'Mediation',
        meaning:
          'Voluntary, confidential conflict resolution where a neutral third party facilitates communication and agreement WITHOUT holding decision-making power.',
        shortMeaning: 'Voluntary, confidential talk led by a neutral with NO decision power.',
        subItems: [
          {
            word: '7 Merits of Mediation',
            meaning:
              '(1) Economical cost; (2) Rapid settlements; (3) Mutually satisfactory outcomes; (4) High compliance; (5) Customized agreements; (6) Greater control/predictability; (7) Personal empowerment.',
            shortMeaning: 'Low cost, fast, mutual gain, high compliance, custom, predictable, empowering.',
          },
          {
            word: 'Mediation Road Map (7 Table Steps)',
            meaning:
              '(1) Mediator’s Opening Remarks → (2) Parties Share Perspectives → (3) Mediator’s Summary of Issues → (4) Problem Solving → (5) Reaching Closure → (6) Writing & Signing Agreement → (7) Healing & Reconciliation.',
            shortMeaning: 'Opening → Perspectives → Summary → Problem Solving → Closure → Signing → Healing.',
          },
          {
            word: 'Conflict Mapping, Pre-Mediation & Post-Mediation (p. 164)',
            meaning:
              'Top cycle node Conflict Mapping guides Pre-Mediation (Conciliation) into the 7-step Mediation Road Map, followed by Post-Mediation (Monitoring & Evaluation).',
            shortMeaning: 'Conflict Mapping → Pre-Mediation (Conciliation) → Road Map → Post-Mediation (M&E).',
          },
        ],
      },
      {
        id: 'm4-medarb',
        word: 'Med-Arb (Mediation–Arbitration)',
        meaning:
          'Hybrid ADR process where disputing parties agree beforehand to attempt mediation first, while authorizing the third party to issue a binding decision if mediation fails.',
        shortMeaning: 'Mediation first; neutral makes a binding decision if talks fail.',
      },
    ],
  },
  {
    id: 'qs-m4-l5',
    moduleId: 4,
    lessonId: 'm4-l5',
    lessonNumber: 5,
    lessonTitle: 'Traditional Mindanao Conflict Resolution (Salsilah, Kandori & Hiyas)',
    subtitle: 'Taritib, Ijmah, Ulama, Panorogonan, Salsilah kinship terms, complete steps a–h, Kandori, and Hiyas (pp. 167–169).',
    entries: [
      {
        id: 'm4-mindanao-adr',
        word: 'Mindanao Customary ADR (Taritib, Ijmah & Salsilah)',
        meaning:
          'Community-rooted clan conflict settlement guided by customary rules (Taritib) and collective consensus (Ijmah) led by Ulama or Panorogonan across full steps a–h.',
        shortMeaning: 'Clan settlement via Taritib, Ijmah, Ulama/Panorogonan, Salsilah, Kandori, and Hiyas.',
        subItems: [
          {
            word: 'Taritib & Ijmah (Customary Law)',
            meaning:
              'Taritib (Arabic: "Order" or rulings) and Ijmah (Arabic: "Custom" or tradition, collective consensus) form the Traditional/Customary Law of the people.',
            shortMeaning: 'Taritib = Order/rulings; Ijmah = Custom/consensus.',
          },
          {
            word: 'Ulama & Panorogonan',
            meaning:
              'Respected mediators appointed in Step b: Ulama (Islamic religious scholar) or Panorogonan (group of traditional leaders—Sultan, Datu, or Bai-a labi).',
            shortMeaning: 'Ulama (religious scholars) & Panorogonan (Sultan, Datu, Bai-a labi).',
          },
          {
            word: 'Rido & Maratabat',
            meaning:
              'Rido is protracted retaliatory clan feuding over land, politics, killings, or wounded honor; Maratabat is deeply held Maranao honor/pride whose restoration sustains peace.',
            shortMeaning: 'Rido = retaliatory clan feud; Maratabat = Maranao honor/pride.',
          },
          {
            word: 'Salsilah (Tarsila) & Kinship Vocabulary',
            meaning:
              'Genealogical tracing highlighting Katotonganaya (relatives by affinity/marriage or consanguinity/blood), Kapakatotompoktompok (relationship ties), and Bangsa (nationhood).',
            shortMeaning: 'Lineage tracing linking Katotonganaya, Kapakatotompoktompok, and Bangsa.',
          },
          {
            word: 'Full Settlement Sequence (Steps a–h, pp. 167–168)',
            meaning:
              'a. Conflict Mapping → b. Identification/appointment of Mediator (close relative, Ulama, or Panorogonan) → c. Determination of process → d. Counseling → e. Agreement points → f. Schedule of settlement → g. Kandori → h. Healing/Transformation (Hiyas & intermarriage).',
            shortMeaning: 'a. Map → b. Appoint Mediator → c. Process → d. Counsel → e. Agree → f. Schedule → g. Kandori → h. Hiyas.',
          },
          {
            word: 'Kandori (Step g) & Hiyas (Step h)',
            meaning:
              'Kandori is the grand public thanksgiving feast witnessed by LGU leaders, Philippine Army/military, elders, and both clans; Hiyas (blood money) and arranged intermarriage heal fatal Rido cases.',
            shortMeaning: 'Kandori = public peace feast; Hiyas = blood money & intermarriage.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MODULE 5 (3 LESSONS)
  // =========================================================================
  {
    id: 'qs-m5-l1',
    moduleId: 5,
    lessonId: 'm5-l1',
    lessonNumber: 1,
    lessonTitle: 'Conflict Transformation as a Concept',
    subtitle: 'Lederach’s journey metaphor & process-structure, 6 principles, and Hugh Miall’s Figure 1 & 5 transformers (pp. 176–181).',
    entries: [
      {
        id: 'm5-ct',
        word: 'Conflict Transformation (Lederach, 2003)',
        meaning:
          'Envisioning and responding to the ebb and flow of social conflict as life-giving opportunities to create constructive change processes that reduce violence, increase justice, and mend relationships.',
        shortMeaning: 'Turning conflict into constructive change reducing violence and increasing justice.',
        subItems: [
          {
            word: 'Resolution vs. Transformation',
            meaning:
              'Resolution aims to contain conflict, end discomfort quickly, and restore status quo around the immediate episode; Transformation heals wounds, shifts perceptions, builds "right relationships," and fosters interdependence.',
            shortMeaning: 'Resolution fixes the episode fast; Transformation heals and reforms relationships.',
          },
          {
            word: 'Head (Conceptual View)',
            meaning: 'How we think about and frame conflict—envisioning creative potential rather than mere destructive threat.',
            shortMeaning: 'Viewing conflict positively as creative potential.',
          },
          {
            word: 'Heart (Relational Core)',
            meaning: 'Relationships (the invisible sea) and surface crises (individual waves); conflict as life-giving motor of change.',
            shortMeaning: 'Relationships ("sea") beneath surface crises ("waves").',
          },
          {
            word: 'Hands (Practice)',
            meaning: 'Designing constructive change processes and creative dialogue platforms ("constructive" as both verb and adjective).',
            shortMeaning: 'Building constructive dialogue and change platforms.',
          },
          {
            word: 'Legs & Feet (Action)',
            meaning: 'Grounded action reducing violence and increasing justice in both direct interactions and social structures.',
            shortMeaning: 'Reducing violence and advancing justice in daily life and systems.',
          },
          {
            word: 'Process-Structure',
            meaning:
              'New Sciences term viewing peace not as a static end-state, but as a continuously adaptive, purposeful quality of relationships.',
            shortMeaning: 'Peace as an adaptive, purposeful relational quality—not static.',
          },
        ],
      },
      {
        id: 'm5-principles',
        word: 'Six Principles of Conflict Transformation (CPCS)',
        meaning: 'Foundational rules guiding authentic long-term peace transformation.',
        shortMeaning: 'Six guiding rules for deep nonviolent transformation.',
        subItems: [
          {
            word: '1. Integral to evolution',
            meaning: 'Conflict is a natural part of societal development, not an isolated anomaly.',
            shortMeaning: 'Conflict is natural to human growth.',
          },
          {
            word: '2. Strictly nonviolent',
            meaning: 'Transformation rejects violent means completely.',
            shortMeaning: 'Always strictly nonviolent.',
          },
          {
            word: '3. Suited for intractable conflict',
            meaning: 'Designed for deep-rooted, protracted disputes that quick fixes fail to solve.',
            shortMeaning: 'Best for deep-rooted, protracted disputes.',
          },
          {
            word: '4. Long-term & multi-level',
            meaning: 'Gradual, complex change across personal, relational, structural, and cultural levels.',
            shortMeaning: 'Gradual change across personal to cultural levels.',
          },
          {
            word: '5. Consensus-driven',
            meaning: 'Helps actors see violence fails their interests and build shared agreement on change.',
            shortMeaning: 'Builds shared consensus against violence.',
          },
          {
            word: '6. No rigid blueprints',
            meaning: 'Avoids one-size-fits-all templates; adapts respectfully to local context.',
            shortMeaning: 'Adapts locally without one-size-fits-all templates.',
          },
        ],
      },
      {
        id: 'm5-miall',
        word: 'Hugh Miall’s Expanded Triangle, Figure 1 & 5 Transformers (2004)',
        meaning:
          'Expands Galtung’s ABC triangle (Contradiction → Context, Attitude → Memory, Behavior → Relation) inside concentric global/regional/state-society rings, pushed by Track I–III Transformers and Triggers (p. 179).',
        shortMeaning: 'Expands ABC into Context, Memory, Relation + Figure 1 Tracks/Triggers + 5 transformers.',
        subItems: [
          {
            word: 'Figure 1 Systems, Transformers & Triggers (p. 179)',
            meaning:
              'Nested rings (Global → Regional → State/Society → Context: development, governance, institutions, culture, communities) holding inner C/A/B, memories, and relationships; acted on by Transformers (Track I, Track II, Track III initiatives) vs. Triggers (arms sales, diasporas, overspill of regional conflicts).',
            shortMeaning: 'Nested levels with Track I–III transformers vs. triggers (arms sales, diasporas, regional overspill).',
          },
          {
            word: '1. Context Transformations (Global/Regional · Long-term)',
            meaning: 'Change in the international or regional environment; shifts in geopolitical/economic context.',
            shortMeaning: 'Global or regional environment shifts.',
          },
          {
            word: '2. Structure Transformations (State/Society · Long-term)',
            meaning: 'Change from asymmetric to symmetric relations; change in power structures; transforming "markets of violence."',
            shortMeaning: 'Asymmetric to symmetric power; ending "markets of violence."',
          },
          {
            word: '3. Actor Transformations (Party/Elites · Rapid)',
            meaning: 'Changes of leadership, goals, intra-party dynamics, constituencies, or changing actors.',
            shortMeaning: 'Changes in leadership, goals, constituencies, or actors.',
          },
          {
            word: '4. Issue Transformations (Party/Elites · Rapid)',
            meaning: 'Transcending or reframing contested issues, constructive compromise, or de-linking/re-linking issues.',
            shortMeaning: 'Reframing, compromising, or de-linking issues.',
          },
          {
            word: '5. Personal / Elite Transformations (Individual · Rapid)',
            meaning: 'Changes of perspective, changes of heart, changes of will, and gestures of conciliation.',
            shortMeaning: 'Individual change of heart, will, and conciliation.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m5-l2',
    moduleId: 5,
    lessonId: 'm5-l2',
    lessonNumber: 2,
    lessonTitle: 'Healing and Reconciliation',
    subtitle: 'Physical vs. Spiritual Healing and the 20-item checklist across Four Healing Strategies (pp. 182–184).',
    entries: [
      {
        id: 'm5-healing',
        word: 'Healing & Reconciliation',
        meaning:
          'Deliberate recovery from trauma and bitterness via empathy, reflection, and meditation across two healing tracks and four strategies (20 practices).',
        shortMeaning: 'Recovering mind and body from trauma across 2 tracks and 4 strategies.',
        subItems: [
          {
            word: 'Physical Healing',
            meaning: 'Restoring the body from exhaustion, trauma tension, and harm via rest, medical care, healthy habits, and meditation.',
            shortMeaning: 'Body recovery via rest, care, and calming meditation.',
          },
          {
            word: 'Spiritual Healing',
            meaning: 'Renewing the mind and spirit from grief and bitterness via empathy, prayer, releasing resentment, and moral purpose.',
            shortMeaning: 'Mind and spirit renewal via prayer, empathy, and forgiveness.',
          },
          {
            word: '1. Mind Yourself',
            meaning: '(a) Quiet time, (b) reflect, (c) learn from mistakes, (d) stay positive-beautiful-healthy-joyful, (e) know your needs.',
            shortMeaning: 'Quiet reflection, learning, positivity, self-care.',
          },
          {
            word: '2. Mind Others',
            meaning: '(a) Sympathize, (b) talk to an encouraging confidant, (c) consult an expert, (d) value support groups/family, (e) read uplifting books, (f) watch joyful films.',
            shortMeaning: 'Empathy, trusted friends, experts, support groups.',
          },
          {
            word: '3. Talk to God',
            meaning: '(a) Constant prayer, (b) ask mercy, forgiveness, and guidance, (c) thank Him.',
            shortMeaning: 'Prayer, asking mercy/guidance, and gratitude.',
          },
          {
            word: '4. Move On',
            meaning: '(a) Undo relationship-destroying habits, (b) value life’s vulnerability, (c) inspire others, (d) widen your perspective.',
            shortMeaning: 'Drop harmful habits, value life, inspire others.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m5-l3',
    moduleId: 5,
    lessonId: 'm5-l3',
    lessonNumber: 3,
    lessonTitle: 'Humility and Closure',
    subtitle: 'Four expressions of Humility, Closure, and MSU’s peace mission conclusion in MINSUPALA (pp. 185–187).',
    entries: [
      {
        id: 'm5-humility',
        word: 'Humility',
        meaning:
          'Moral virtue that neutralizes pride and arrogance, accepts mistakes, and takes responsibility to amend them—expressed in four steps leading to Closure.',
        shortMeaning: 'Neutralizes pride; accepts mistakes and takes responsibility.',
        subItems: [
          {
            word: '1. Recognize hurt',
            meaning: 'Acknowledge the pain or brokenness caused.',
            shortMeaning: 'Acknowledge the pain caused.',
          },
          {
            word: '2. Admit fault',
            meaning: 'Own one’s wrongdoing honestly without excuses.',
            shortMeaning: 'Own your mistake honestly.',
          },
          {
            word: '3. Say "I am sorry" & "I regret"',
            meaning: 'Communicate sincere remorse openly.',
            shortMeaning: 'Express sincere apology and regret.',
          },
          {
            word: '4. Ask & grant forgiveness',
            meaning: 'Seek forgiveness and release resentment to reunite and restore.',
            shortMeaning: 'Ask for and grant forgiveness.',
          },
        ],
      },
      {
        id: 'm5-closure',
        word: 'Closure & MSU MINSUPALA Peace Mission (pp. 185–187)',
        meaning:
          'Literally "the end" of conflict—signifying readiness to begin a more meaningful relationship and celebration of a brand new, better self; culminates in MSU’s peace mission in MINSUPALA so children can sing, dance, laugh, and enjoy together.',
        shortMeaning: '"The end" of conflict; brand new self and MSU’s MINSUPALA peace vision.',
      },
    ],
  },
];
