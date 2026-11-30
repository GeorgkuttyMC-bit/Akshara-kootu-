export type MotifId =
  | 'mother'
  | 'elephant'
  | 'leaf'
  | 'fly'
  | 'salt'
  | 'swing'
  | 'mouse'
  | 'camel'
  | 'chair'
  | 'parrot'
  | 'palm'
  | 'tree'
  | 'house'
  | 'jackfruit'
  | 'star'
  | 'sweet'
  | 'rain'
  | 'chick'
  | 'nest'
  | 'table'
  | 'bed'
  | 'pot';

export const IMAGES = {
  heroNest: '/src/assets/images/hero_kerala_nest_1795957007808.jpg',
  storyBirds: '/src/assets/images/story_birds_nest_1795957013846.jpg',
  storyHome: '/src/assets/images/story_kerala_home_1795957009851.jpg',
  storyFamily: '/src/assets/images/story_loving_family_1795957012466.jpg',
  storyRain: '/src/assets/images/story_kerala_rain_1795957012757.jpg',
  sceneYard: '/src/assets/images/scene_kerala_yard_1795957013706.jpg',
} as const;

export interface WordToken {
  ml: string;
  tr: string;
  en: string;
}

export interface StoryPage {
  lines: {
    ml: string;
    tr: string;
    en: string;
    words: WordToken[];
  }[];
}

export interface StoryQuestion {
  promptMl: string;
  promptTr: string;
  promptEn: string;
  spokenMl: string;
  answer: string;
  options: {
    ml: string;
    tr: string;
    en: string;
  }[];
}

export interface StoryItem {
  id: string;
  unitLabel: string;
  titleMl: string;
  titleEn: string;
  subtitleMl: string;
  image: string;
  imageAlt: string;
  hasRainAudio?: boolean;
  pages: StoryPage[];
  question: StoryQuestion;
}

export const STORIES: StoryItem[] = [
  {
    id: 'birds',
    unitLabel: 'പാഠം 1 · പറവ പാറി',
    titleMl: 'കൂട് എവിടെ?',
    titleEn: 'Where is the Nest?',
    subtitleMl: 'കുഞ്ഞിക്കോഴിയും തത്തയും കൂട്ടുകാരും',
    image: IMAGES.storyBirds,
    imageAlt: 'Little yellow chick looking up at a green parrot beside a nest in a mango tree',
    pages: [
      {
        lines: [
          {
            ml: 'കുഞ്ഞിക്കോഴി മുറ്റത്തു നടന്നു.',
            tr: 'Kunjikkozhi muttathu nadannu.',
            en: 'The little chick walked in the yard.',
            words: [
              { ml: 'കുഞ്ഞിക്കോഴി', tr: 'Kunjikkozhi', en: 'Little chick' },
              { ml: 'മുറ്റത്തു', tr: 'Muttathu', en: 'In the yard' },
              { ml: 'നടന്നു', tr: 'Nadannu', en: 'Walked' },
            ],
          },
          {
            ml: 'അതാ ഒരു പച്ചത്തത്ത!',
            tr: 'Atha oru pachathatha!',
            en: 'Look, a green parrot!',
            words: [
              { ml: 'അതാ', tr: 'Atha', en: 'Look there' },
              { ml: 'ഒരു', tr: 'Oru', en: 'One' },
              { ml: 'പച്ചത്തത്ത', tr: 'Pachathatha', en: 'Green parrot' },
            ],
          },
        ],
      },
      {
        lines: [
          {
            ml: 'കുഞ്ഞിക്കോഴി ചോദിച്ചു: നിന്റെ കൂട് എവിടെ?',
            tr: 'Kunjikkozhi chodhichu: Ninte koodu evide?',
            en: 'The little chick asked: Where is your nest?',
            words: [
              { ml: 'കുഞ്ഞിക്കോഴി', tr: 'Kunjikkozhi', en: 'Little chick' },
              { ml: 'ചോദിച്ചു', tr: 'Chodhichu', en: 'Asked' },
              { ml: 'നിന്റെ', tr: 'Ninte', en: 'Your' },
              { ml: 'കൂട്', tr: 'Koodu', en: 'Nest' },
              { ml: 'എവിടെ?', tr: 'Evide?', en: 'Where?' },
            ],
          },
        ],
      },
      {
        lines: [
          {
            ml: 'അതാ ആ മരത്തിൽ!',
            tr: 'Atha aa marathil!',
            en: 'There, in that tree!',
            words: [
              { ml: 'അതാ', tr: 'Atha', en: 'There' },
              { ml: 'ആ', tr: 'Aa', en: 'That' },
              { ml: 'മരത്തിൽ', tr: 'Marathil', en: 'In the tree' },
            ],
          },
          {
            ml: 'തത്തേ, നിന്റെ കൂട് എവിടെ? ആ പനയിൽ.',
            tr: 'Thathe, ninte koodu evide? Aa panayil.',
            en: 'Parrot, where is your nest? On that palm tree.',
            words: [
              { ml: 'തത്തേ', tr: 'Thathe', en: 'Parrot' },
              { ml: 'കൂട്', tr: 'Koodu', en: 'Nest' },
              { ml: 'പനയിൽ', tr: 'Panayil', en: 'On the palm tree' },
            ],
          },
        ],
      },
      {
        lines: [
          {
            ml: 'പറവകൾ പാറിപ്പറന്നു.',
            tr: 'Paravakal paaripparannu.',
            en: 'The birds flew high and free.',
            words: [
              { ml: 'പറവകൾ', tr: 'Paravakal', en: 'Birds' },
              { ml: 'പാറിപ്പറന്നു', tr: 'Paaripparannu', en: 'Flew around' },
            ],
          },
          {
            ml: 'കുഞ്ഞിക്കോഴി സന്തോഷത്തോടെ ചിരിച്ചു!',
            tr: 'Kunjikkozhi santhoshathode chirichu!',
            en: 'The little chick smiled with joy!',
            words: [
              { ml: 'കുഞ്ഞിക്കോഴി', tr: 'Kunjikkozhi', en: 'Little chick' },
              { ml: 'സന്തോഷത്തോടെ', tr: 'Santhoshathode', en: 'Happily' },
              { ml: 'ചിരിച്ചു', tr: 'Chirichu', en: 'Smiled' },
            ],
          },
        ],
      },
    ],
    question: {
      promptMl: 'തത്തയുടെ കൂട് എവിടെയാണ്?',
      promptTr: 'Thathayude koodu evideyaanu?',
      promptEn: 'Where did the parrot say its nest is?',
      spokenMl: 'തത്തയുടെ കൂട് എവിടെയാണ്?',
      answer: 'പനയിൽ',
      options: [
        { ml: 'പനയിൽ', tr: 'Panayil', en: 'On the palm tree' },
        { ml: 'അടുക്കളയിൽ', tr: 'Adukkalayil', en: 'In the kitchen' },
        { ml: 'മേശയിൽ', tr: 'Meshayil', en: 'On the table' },
      ],
    },
  },
  {
    id: 'home',
    unitLabel: 'പാഠം 2 · വീടും അടുക്കളയും',
    titleMl: 'വീടിനുള്ളിൽ',
    titleEn: 'Inside the Home',
    subtitleMl: 'മേശ, കട്ടിൽ, കസേര, അടുക്കള',
    image: IMAGES.storyHome,
    imageAlt: 'Sunlit Kerala traditional home interior with table, chair, bed, lamp, and clay pot',
    pages: [
      {
        lines: [
          {
            ml: 'കുഞ്ഞിക്കോഴി വീട്ടിനകത്ത് കയറി.',
            tr: 'Kunjikkozhi veettinakathu kayari.',
            en: 'The little chick stepped inside the house.',
            words: [
              { ml: 'കുഞ്ഞിക്കോഴി', tr: 'Kunjikkozhi', en: 'Little chick' },
              { ml: 'വീട്ടിനകത്ത്', tr: 'Veettinakathu', en: 'Inside the house' },
              { ml: 'കയറി', tr: 'Kayari', en: 'Entered' },
            ],
          },
        ],
      },
      {
        lines: [
          {
            ml: 'മേശ, കട്ടിൽ, കസേര.',
            tr: 'Mesha, kattil, kasera.',
            en: 'Table, bed, chair.',
            words: [
              { ml: 'മേശ', tr: 'Mesha', en: 'Table' },
              { ml: 'കട്ടിൽ', tr: 'Kattil', en: 'Bed' },
              { ml: 'കസേര', tr: 'Kasera', en: 'Chair' },
            ],
          },
          {
            ml: 'മേശപ്പുറത്ത് നല്ല പുസ്തകങ്ങൾ!',
            tr: 'Meshappurathu nalla pusthakamgal!',
            en: 'Nice storybooks on top of the table!',
            words: [
              { ml: 'മേശപ്പുറത്ത്', tr: 'Meshappurathu', en: 'On the table' },
              { ml: 'നല്ല', tr: 'Nalla', en: 'Good' },
              { ml: 'പുസ്തകങ്ങൾ', tr: 'Pusthakamgal', en: 'Books' },
            ],
          },
        ],
      },
      {
        lines: [
          {
            ml: 'അടുക്കളയിൽ എന്തെല്ലാം ഉണ്ട്?',
            tr: 'Adukkalayil enthellam undu?',
            en: 'What all is there in the kitchen?',
            words: [
              { ml: 'അടുക്കളയിൽ', tr: 'Adukkalayil', en: 'In the kitchen' },
              { ml: 'എന്തെല്ലാം', tr: 'Enthellam', en: 'What all' },
              { ml: 'ഉണ്ട്?', tr: 'Undu?', en: 'Is there?' },
            ],
          },
          {
            ml: 'കലം, ഗ്ലാസ്, പാത്രം.',
            tr: 'Kalam, glass, paathram.',
            en: 'Clay pot, glass, vessel.',
            words: [
              { ml: 'കലം', tr: 'Kalam', en: 'Clay pot' },
              { ml: 'ഗ്ലാസ്', tr: 'Glass', en: 'Glass' },
              { ml: 'പാത്രം', tr: 'Paathram', en: 'Vessel' },
            ],
          },
        ],
      },
      {
        lines: [
          {
            ml: 'എന്റെ വീട് എത്ര സുന്ദരമാണ്!',
            tr: 'Ente veedu ethra sundaramaanu!',
            en: 'How lovely my home is!',
            words: [
              { ml: 'എന്റെ', tr: 'Ente', en: 'My' },
              { ml: 'വീട്', tr: 'Veedu', en: 'Home' },
              { ml: 'സുന്ദരമാണ്', tr: 'Sundaramaanu', en: 'Is beautiful' },
            ],
          },
        ],
      },
    ],
    question: {
      promptMl: 'പുസ്തകങ്ങൾ എവിടെയാണ് ഇരിക്കുന്നത്?',
      promptTr: 'Pusthakamgal evideyaanu irikkunnathu?',
      promptEn: 'Where are the storybooks placed?',
      spokenMl: 'പുസ്തകങ്ങൾ എവിടെയാണ് ഇരിക്കുന്നത്?',
      answer: 'മേശപ്പുറത്ത്',
      options: [
        { ml: 'മേശപ്പുറത്ത്', tr: 'Meshappurathu', en: 'On the table' },
        { ml: 'മരത്തിൽ', tr: 'Marathil', en: 'In the tree' },
        { ml: 'മഴയിൽ', tr: 'Mazhayil', en: 'In the rain' },
      ],
    },
  },
  {
    id: 'family',
    unitLabel: 'പാഠം 3 · സ്നേഹമുള്ള വീട്ടുകാർ',
    titleMl: 'സ്നേഹമുള്ള വീട്ടുകാർ',
    titleEn: 'Loving Family',
    subtitleMl: 'അച്ഛൻ, അമ്മ, അമ്മൂമ്മ, ചേട്ടൻ, ചേച്ചി',
    image: IMAGES.storyFamily,
    imageAlt: 'Loving Kerala family gathered on a wooden veranda handing a storybook to a child',
    pages: [
      {
        lines: [
          {
            ml: 'അച്ഛൻ, അമ്മ, അമ്മൂമ്മ.',
            tr: 'Achan, amma, ammoomma.',
            en: 'Father, mother, grandmother.',
            words: [
              { ml: 'അച്ഛൻ', tr: 'Achan', en: 'Father' },
              { ml: 'അമ്മ', tr: 'Amma', en: 'Mother' },
              { ml: 'അമ്മൂമ്മ', tr: 'Ammoomma', en: 'Grandmother' },
            ],
          },
          {
            ml: 'ചേട്ടൻ, ചേച്ചി, പിന്നെ ഞാനും!',
            tr: 'Chettan, chechi, pinne njaanum!',
            en: 'Elder brother, elder sister, and me too!',
            words: [
              { ml: 'ചേട്ടൻ', tr: 'Chettan', en: 'Elder brother' },
              { ml: 'ചേച്ചി', tr: 'Chechi', en: 'Elder sister' },
              { ml: 'ഞാനും', tr: 'Njaanum', en: 'And me' },
            ],
          },
        ],
      },
      {
        lines: [
          {
            ml: 'അമ്മ കഥപ്പുസ്തകം വാങ്ങിത്തരും.',
            tr: 'Amma kathappusthakam vaangitharum.',
            en: 'Mother buys me storybooks.',
            words: [
              { ml: 'അമ്മ', tr: 'Amma', en: 'Mother' },
              { ml: 'കഥപ്പുസ്തകം', tr: 'Kathappusthakam', en: 'Storybook' },
              { ml: 'വാങ്ങിത്തരും', tr: 'Vaangitharum', en: 'Will buy for me' },
            ],
          },
          {
            ml: 'അച്ഛൻ സ്കൂളിൽ കൊണ്ടുപോകും.',
            tr: 'Achan schoolil kondupokum.',
            en: 'Father takes me to school.',
            words: [
              { ml: 'അച്ഛൻ', tr: 'Achan', en: 'Father' },
              { ml: 'സ്കൂളിൽ', tr: 'Schoolil', en: 'To school' },
              { ml: 'കൊണ്ടുപോകും', tr: 'Kondupokum', en: 'Will take' },
            ],
          },
        ],
      },
      {
        lines: [
          {
            ml: 'അമ്മൂമ്മ രാത്രി കഥകൾ പറയും.',
            tr: 'Ammoomma raathri kathakal parayum.',
            en: 'Grandmother tells bedtime stories.',
            words: [
              { ml: 'അമ്മൂമ്മ', tr: 'Ammoomma', en: 'Grandmother' },
              { ml: 'കഥകൾ', tr: 'Kathakal', en: 'Stories' },
              { ml: 'പറയും', tr: 'Parayum', en: 'Will tell' },
            ],
          },
          {
            ml: 'ചേച്ചിയും ചേട്ടനും കൂടെ കളിക്കും.',
            tr: 'Chechiyum chettanum koode kalikkum.',
            en: 'Sister and brother play along with me.',
            words: [
              { ml: 'ചേച്ചിയും', tr: 'Chechiyum', en: 'Sister too' },
              { ml: 'ചേട്ടനും', tr: 'Chettanum', en: 'Brother too' },
              { ml: 'കളിക്കും', tr: 'Kalikkum', en: 'Will play' },
            ],
          },
        ],
      },
      {
        lines: [
          {
            ml: 'നമ്മൾ എല്ലാവരും സ്നേഹത്തോടെ ഇരിക്കും.',
            tr: 'Nammal ellavarum snehathode irikkum.',
            en: 'We all live together with love.',
            words: [
              { ml: 'നമ്മൾ', tr: 'Nammal', en: 'We' },
              { ml: 'എല്ലാവരും', tr: 'Ellavarum', en: 'Everyone' },
              { ml: 'സ്നേഹത്തോടെ', tr: 'Snehathode', en: 'With love' },
            ],
          },
        ],
      },
    ],
    question: {
      promptMl: 'രാത്രിയിൽ കഥകൾ പറയുന്നത് ആരാണ്?',
      promptTr: 'Raathriyil kathakal parayunnathu aaraanu?',
      promptEn: 'Who tells stories at night?',
      spokenMl: 'രാത്രിയിൽ കഥകൾ പറയുന്നത് ആരാണ്?',
      answer: 'അമ്മൂമ്മ',
      options: [
        { ml: 'അമ്മൂമ്മ', tr: 'Ammoomma', en: 'Grandmother' },
        { ml: 'തത്ത', tr: 'Thaththa', en: 'Parrot' },
        { ml: 'ആന', tr: 'Aana', en: 'Elephant' },
      ],
    },
  },
  {
    id: 'rain',
    unitLabel: 'പാഠം 4 · മഴപ്പാട്ട്',
    titleMl: 'പെയ്യട്ടെ മഴ',
    titleEn: 'Let the Rain Fall',
    subtitleMl: 'മഴ, ഇല, ആന, തത്ത, കടലാസ് തോണി',
    image: IMAGES.storyRain,
    imageAlt: 'Kerala monsoon rain falling on banana leaves with a baby elephant, parrot, and paper boats',
    hasRainAudio: true,
    pages: [
      {
        lines: [
          {
            ml: 'പെയ്യട്ടെ അങ്ങനെ പെയ്യട്ടെ!',
            tr: 'Peyyatte angane peyyatte!',
            en: 'Let it rain, let it pour!',
            words: [
              { ml: 'പെയ്യട്ടെ', tr: 'Peyyatte', en: 'Let it rain' },
              { ml: 'അങ്ങനെ', tr: 'Angane', en: 'Just like that' },
            ],
          },
          {
            ml: 'കുഞ്ഞുമഴത്തുള്ളി വീഴട്ടെ!',
            tr: 'Kunjumazhathulli veezhatte!',
            en: 'Let the tiny raindrops fall!',
            words: [
              { ml: 'കുഞ്ഞുമഴത്തുള്ളി', tr: 'Kunjumazhathulli', en: 'Little raindrop' },
              { ml: 'വീഴട്ടെ', tr: 'Veezhatte', en: 'Let it fall' },
            ],
          },
        ],
      },
      {
        lines: [
          {
            ml: 'പച്ചയിലയിൽ തുള്ളികൾ തിളങ്ങി.',
            tr: 'Pachayilayil thullikal thilangi.',
            en: 'Drops sparkled on the green leaf.',
            words: [
              { ml: 'പച്ചയിലയിൽ', tr: 'Pachayilayil', en: 'On the green leaf' },
              { ml: 'തുള്ളികൾ', tr: 'Thullikal', en: 'Drops' },
              { ml: 'തിളങ്ങി', tr: 'Thilangi', en: 'Sparkled' },
            ],
          },
          {
            ml: 'തത്ത ഇലയുടെ താഴെ ഒളിച്ചു.',
            tr: 'Thaththa ilayude thaazhe olichu.',
            en: 'The parrot hid beneath the leaf.',
            words: [
              { ml: 'തത്ത', tr: 'Thaththa', en: 'Parrot' },
              { ml: 'ഇലയുടെ', tr: 'Ilayude', en: 'Of the leaf' },
              { ml: 'താഴെ', tr: 'Thaazhe', en: 'Beneath' },
            ],
          },
        ],
      },
      {
        lines: [
          {
            ml: 'കുഞ്ഞാന മഴവെള്ളത്തിൽ കളിച്ചു.',
            tr: 'Kunjaana mazhavellathil kalichu.',
            en: 'The baby elephant played in the rainwater.',
            words: [
              { ml: 'കുഞ്ഞാന', tr: 'Kunjaana', en: 'Baby elephant' },
              { ml: 'മഴവെള്ളത്തിൽ', tr: 'Mazhavellathil', en: 'In rainwater' },
              { ml: 'കളിച്ചു', tr: 'Kalichu', en: 'Played' },
            ],
          },
          {
            ml: 'കടലാസ് തോണി ഒഴുകിപ്പോയി!',
            tr: 'Kadalaas thoni ozhukippoyi!',
            en: 'The paper boat floated away!',
            words: [
              { ml: 'കടലാസ്', tr: 'Kadalaas', en: 'Paper' },
              { ml: 'തോണി', tr: 'Thoni', en: 'Boat' },
              { ml: 'ഒഴുകിപ്പോയി', tr: 'Ozhukippoyi', en: 'Floated away' },
            ],
          },
        ],
      },
      {
        lines: [
          {
            ml: 'മഴ വന്നു, കുളിര് വന്നു!',
            tr: 'Mazha vannu, kuliru vannu!',
            en: 'Rain came, cool breeze came!',
            words: [
              { ml: 'മഴ', tr: 'Mazha', en: 'Rain' },
              { ml: 'വന്നു', tr: 'Vannu', en: 'Came' },
              { ml: 'കുളിര്', tr: 'Kuliru', en: 'Coolness' },
            ],
          },
        ],
      },
    ],
    question: {
      promptMl: 'മഴവെള്ളത്തിൽ ഒഴുകിയത് എന്താണ്?',
      promptTr: 'Mazhavellathil ozhukiyathu enthaanu?',
      promptEn: 'What floated on the rainwater?',
      spokenMl: 'മഴവെള്ളത്തിൽ ഒഴുകിയത് എന്താണ്?',
      answer: 'കടലാസ് തോണി',
      options: [
        { ml: 'കടലാസ് തോണി', tr: 'Kadalaas thoni', en: 'Paper boat' },
        { ml: 'കസേര', tr: 'Kasera', en: 'Chair' },
        { ml: 'കട്ടിൽ', tr: 'Kattil', en: 'Bed' },
      ],
    },
  },
];

export interface LetterItem {
  char: string;
  group: 'vowel' | 'consonant';
  soundTr: string;
  word: string;
  wordTr: string;
  meaning: string;
  moreWords: { ml: string; tr: string; en: string }[];
  motif: MotifId;
}

export const LETTERS: LetterItem[] = [
  {
    char: 'അ',
    group: 'vowel',
    soundTr: 'a',
    word: 'അമ്മ',
    wordTr: 'Amma',
    meaning: 'Mother',
    moreWords: [
      { ml: 'അച്ഛൻ', tr: 'Achan', en: 'Father' },
      { ml: 'അണ്ണാൻ', tr: 'Annaan', en: 'Squirrel' },
    ],
    motif: 'mother',
  },
  {
    char: 'ആ',
    group: 'vowel',
    soundTr: 'aa',
    word: 'ആന',
    wordTr: 'Aana',
    meaning: 'Elephant',
    moreWords: [
      { ml: 'ആമ', tr: 'Aama', en: 'Tortoise' },
      { ml: 'ആട്', tr: 'Aadu', en: 'Goat' },
    ],
    motif: 'elephant',
  },
  {
    char: 'ഇ',
    group: 'vowel',
    soundTr: 'i',
    word: 'ഇല',
    wordTr: 'Ila',
    meaning: 'Leaf',
    moreWords: [
      { ml: 'ഇഞ്ചി', tr: 'Inji', en: 'Ginger' },
      { ml: 'ഇടി', tr: 'Idi', en: 'Thunder' },
    ],
    motif: 'leaf',
  },
  {
    char: 'ഈ',
    group: 'vowel',
    soundTr: 'ee',
    word: 'ഈച്ച',
    wordTr: 'Eecha',
    meaning: 'Fly',
    moreWords: [{ ml: 'ഈന്തപ്പഴം', tr: 'Eenthappazham', en: 'Dates' }],
    motif: 'fly',
  },
  {
    char: 'ഉ',
    group: 'vowel',
    soundTr: 'u',
    word: 'ഉപ്പ്',
    wordTr: 'Uppu',
    meaning: 'Salt',
    moreWords: [{ ml: 'ഉടുപ്പ്', tr: 'Uduppu', en: 'Dress' }],
    motif: 'salt',
  },
  {
    char: 'ഊ',
    group: 'vowel',
    soundTr: 'oo',
    word: 'ഊഞ്ഞാൽ',
    wordTr: 'Oonjal',
    meaning: 'Swing',
    moreWords: [{ ml: 'ഊണ്', tr: 'Oonu', en: 'Meal' }],
    motif: 'swing',
  },
  {
    char: 'എ',
    group: 'vowel',
    soundTr: 'e',
    word: 'എലി',
    wordTr: 'Eli',
    meaning: 'Mouse',
    moreWords: [{ ml: 'എണ്ണ', tr: 'Enna', en: 'Oil' }],
    motif: 'mouse',
  },
  {
    char: 'ഒ',
    group: 'vowel',
    soundTr: 'o',
    word: 'ഒട്ടകം',
    wordTr: 'Ottakam',
    meaning: 'Camel',
    moreWords: [{ ml: 'ഒന്ന്', tr: 'Onnu', en: 'One' }],
    motif: 'camel',
  },
  {
    char: 'ക',
    group: 'consonant',
    soundTr: 'ka',
    word: 'കസേര',
    wordTr: 'Kasera',
    meaning: 'Chair',
    moreWords: [
      { ml: 'കട്ടിൽ', tr: 'Kattil', en: 'Bed' },
      { ml: 'കലം', tr: 'Kalam', en: 'Clay pot' },
    ],
    motif: 'chair',
  },
  {
    char: 'ത',
    group: 'consonant',
    soundTr: 'tha',
    word: 'തത്ത',
    wordTr: 'Thaththa',
    meaning: 'Parrot',
    moreWords: [{ ml: 'തവള', tr: 'Thavala', en: 'Frog' }],
    motif: 'parrot',
  },
  {
    char: 'പ',
    group: 'consonant',
    soundTr: 'pa',
    word: 'പന',
    wordTr: 'Pana',
    meaning: 'Palm Tree',
    moreWords: [{ ml: 'പറവ', tr: 'Parava', en: 'Bird' }],
    motif: 'palm',
  },
  {
    char: 'മ',
    group: 'consonant',
    soundTr: 'ma',
    word: 'മരം',
    wordTr: 'Maram',
    meaning: 'Tree',
    moreWords: [
      { ml: 'മഴ', tr: 'Mazha', en: 'Rain' },
      { ml: 'മേശ', tr: 'Mesha', en: 'Table' },
    ],
    motif: 'tree',
  },
  {
    char: 'വ',
    group: 'consonant',
    soundTr: 'va',
    word: 'വീട്',
    wordTr: 'Veedu',
    meaning: 'House',
    moreWords: [{ ml: 'വിളക്ക്', tr: 'Vilakku', en: 'Lamp' }],
    motif: 'house',
  },
  {
    char: 'ച',
    group: 'consonant',
    soundTr: 'cha',
    word: 'ചക്ക',
    wordTr: 'Chakka',
    meaning: 'Jackfruit',
    moreWords: [{ ml: 'ചെടി', tr: 'Chedi', en: 'Plant' }],
    motif: 'jackfruit',
  },
  {
    char: 'ന',
    group: 'consonant',
    soundTr: 'na',
    word: 'നക്ഷത്രം',
    wordTr: 'Nakshathram',
    meaning: 'Star',
    moreWords: [{ ml: 'നദി', tr: 'Nadhi', en: 'River' }],
    motif: 'star',
  },
  {
    char: 'ല',
    group: 'consonant',
    soundTr: 'la',
    word: 'ലഡു',
    wordTr: 'Laddu',
    meaning: 'Sweet',
    moreWords: [{ ml: 'ഇല', tr: 'Ila', en: 'Leaf' }],
    motif: 'sweet',
  },
];

export interface WorldHotspot {
  id: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  ml: string;
  tr: string;
  en: string;
  sentenceMl: string;
  sentenceEn: string;
}

export interface WorldScene {
  id: string;
  titleMl: string;
  titleEn: string;
  subtitleMl: string;
  image: string;
  aspectClass: string;
  hotspots: WorldHotspot[];
}

export const WORLD_SCENES: WorldScene[] = [
  {
    id: 'home-kitchen',
    titleMl: 'വീടും അടുക്കളയും',
    titleEn: 'Home & Kitchen',
    subtitleMl: 'വീട്ടിനുള്ളിലെ സാധനങ്ങൾ തൊട്ടുനോക്കൂ',
    image: IMAGES.storyHome,
    aspectClass: 'aspect-[4/3]',
    hotspots: [
      {
        id: 'mesha',
        x: 25,
        y: 73,
        ml: 'മേശ',
        tr: 'Mesha',
        en: 'Table',
        sentenceMl: 'ഇത് മരത്തിന്റെ മേശയാണ്.',
        sentenceEn: 'This is a wooden table.',
      },
      {
        id: 'pusthakam',
        x: 33,
        y: 58,
        ml: 'പുസ്തകം',
        tr: 'Pusthakam',
        en: 'Book',
        sentenceMl: 'മേശപ്പുറത്ത് നല്ല പുസ്തകങ്ങൾ ഉണ്ട്.',
        sentenceEn: 'There are nice books on the table.',
      },
      {
        id: 'kasera',
        x: 45,
        y: 77,
        ml: 'കസേര',
        tr: 'Kasera',
        en: 'Chair',
        sentenceMl: 'നമുക്ക് കസേരയിൽ ഇരിക്കാം.',
        sentenceEn: 'Let us sit on the chair.',
      },
      {
        id: 'kattil',
        x: 58,
        y: 56,
        ml: 'കട്ടിൽ',
        tr: 'Kattil',
        en: 'Bed',
        sentenceMl: 'രാത്രി കട്ടിലിൽ സുഖമായി ഉറങ്ങാം.',
        sentenceEn: 'Sleep cozy on the bed at night.',
      },
      {
        id: 'vilakku',
        x: 53,
        y: 33,
        ml: 'വിളക്ക്',
        tr: 'Vilakku',
        en: 'Lamp',
        sentenceMl: 'വിളക്ക് പ്രകാശം തരുന്നു.',
        sentenceEn: 'The lamp gives warm light.',
      },
      {
        id: 'kalam',
        x: 85,
        y: 63,
        ml: 'കലം',
        tr: 'Kalam',
        en: 'Clay Pot',
        sentenceMl: 'അടുക്കളയിൽ മൺകലം ഉണ്ട്.',
        sentenceEn: 'There is a clay pot in the kitchen.',
      },
      {
        id: 'glass',
        x: 78,
        y: 73,
        ml: 'ഗ്ലാസ്',
        tr: 'Glass',
        en: 'Glass',
        sentenceMl: 'ഗ്ലാസിൽ ശുദ്ധമായ വെള്ളം കുടിക്കാം.',
        sentenceEn: 'Drink clean water from the glass.',
      },
    ],
  },
  {
    id: 'yard-nature',
    titleMl: 'തൊടിയും മരങ്ങളും',
    titleEn: 'Yard & Nature',
    subtitleMl: 'മുറ്റത്തെ മരങ്ങളും പക്ഷികളും ആനയും',
    image: IMAGES.sceneYard,
    aspectClass: 'aspect-[16/9]',
    hotspots: [
      {
        id: 'maram',
        x: 13,
        y: 18,
        ml: 'മരം',
        tr: 'Maram',
        en: 'Mango Tree',
        sentenceMl: 'മാമ്പഴമുള്ള വലിയ മരം.',
        sentenceEn: 'A big tree with ripe mangoes.',
      },
      {
        id: 'koodu',
        x: 12,
        y: 41,
        ml: 'കൂട്',
        tr: 'Koodu',
        en: 'Bird Nest',
        sentenceMl: 'മരക്കൊമ്പിൽ പക്ഷിക്കൂട് ഉണ്ട്.',
        sentenceEn: 'There is a bird nest on the branch.',
      },
      {
        id: 'thaththa',
        x: 22,
        y: 30,
        ml: 'തത്ത',
        tr: 'Thaththa',
        en: 'Parrot',
        sentenceMl: 'പച്ചത്തത്ത മരത്തിൽ ഇരിക്കുന്നു.',
        sentenceEn: 'The green parrot sits on the tree.',
      },
      {
        id: 'ila',
        x: 34,
        y: 54,
        ml: 'ഇല',
        tr: 'Ila',
        en: 'Banana Leaf',
        sentenceMl: 'വലിയ പച്ച വാഴയില.',
        sentenceEn: 'A big green banana leaf.',
      },
      {
        id: 'kunjikkozhi',
        x: 38,
        y: 80,
        ml: 'കുഞ്ഞിക്കോഴി',
        tr: 'Kunjikkozhi',
        en: 'Little Chick',
        sentenceMl: 'കുഞ്ഞിക്കോഴി മുറ്റത്തു കൊത്തിത്തിന്നുന്നു.',
        sentenceEn: 'The little chick pecks in the yard.',
      },
      {
        id: 'veedu',
        x: 46,
        y: 55,
        ml: 'വീട്',
        tr: 'Veedu',
        en: 'House',
        sentenceMl: 'അതാ നമ്മുടെ ചെറിയ വീട്.',
        sentenceEn: 'Look, our cozy little house.',
      },
      {
        id: 'aana',
        x: 68,
        y: 66,
        ml: 'ആന',
        tr: 'Aana',
        en: 'Baby Elephant',
        sentenceMl: 'കുഞ്ഞാന വെള്ളത്തിൽ കളിക്കുന്നു.',
        sentenceEn: 'The baby elephant plays in the puddle.',
      },
      {
        id: 'pana',
        x: 87,
        y: 22,
        ml: 'പന',
        tr: 'Pana',
        en: 'Palm Tree',
        sentenceMl: 'ഉയരമുള്ള തെങ്ങും പനയും.',
        sentenceEn: 'Tall coconut and palm trees.',
      },
    ],
  },
  {
    id: 'loving-family',
    titleMl: 'സ്നേഹമുള്ള വീട്ടുകാർ',
    titleEn: 'Loving Family',
    subtitleMl: 'വീട്ടിലെ എല്ലാവരെയും പരിചയപ്പെടാം',
    image: IMAGES.storyFamily,
    aspectClass: 'aspect-[4/3]',
    hotspots: [
      {
        id: 'achan',
        x: 28,
        y: 44,
        ml: 'അച്ഛൻ',
        tr: 'Achan',
        en: 'Father',
        sentenceMl: 'അച്ഛൻ എന്നെ സ്കൂളിൽ കൊണ്ടുപോകും.',
        sentenceEn: 'Father takes me to school.',
      },
      {
        id: 'amma',
        x: 39,
        y: 47,
        ml: 'അമ്മ',
        tr: 'Amma',
        en: 'Mother',
        sentenceMl: 'അമ്മ എനിക്ക് കഥപ്പുസ്തകം തന്നു.',
        sentenceEn: 'Mother gave me a storybook.',
      },
      {
        id: 'kunju',
        x: 53,
        y: 64,
        ml: 'കുഞ്ഞ്',
        tr: 'Kunju',
        en: 'Child',
        sentenceMl: 'കുഞ്ഞ് സന്തോഷത്തോടെ പുസ്തകം വാങ്ങി.',
        sentenceEn: 'The child took the book happily.',
      },
      {
        id: 'ammoomma',
        x: 65,
        y: 54,
        ml: 'അമ്മൂമ്മ',
        tr: 'Ammoomma',
        en: 'Grandmother',
        sentenceMl: 'അമ്മൂമ്മ നല്ല കഥകൾ പറയും.',
        sentenceEn: 'Grandmother tells lovely stories.',
      },
      {
        id: 'chechi',
        x: 77,
        y: 50,
        ml: 'ചേച്ചി',
        tr: 'Chechi',
        en: 'Elder Sister',
        sentenceMl: 'ചേച്ചി മുടി ചീകിത്തരും.',
        sentenceEn: 'Elder sister helps comb hair.',
      },
      {
        id: 'chettan',
        x: 86,
        y: 47,
        ml: 'ചേട്ടൻ',
        tr: 'Chettan',
        en: 'Elder Brother',
        sentenceMl: 'ചേട്ടൻ കൂടെ കളിക്കും.',
        sentenceEn: 'Elder brother plays along.',
      },
    ],
  },
];

export interface QuizQuestion {
  id: string;
  mode: 'word' | 'letter';
  difficulty: 'beginner' | 'reader';
  promptMl: string;
  promptEn: string;
  spokenMl: string;
  motif: MotifId;
  answer: string;
  choices: string[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Word Match — Beginner
  {
    id: 'w1',
    mode: 'word',
    difficulty: 'beginner',
    promptMl: 'ഈ ചിത്രത്തിലെ വാക്ക് ഏതാണ്?',
    promptEn: 'Find the Malayalam word for Leaf',
    spokenMl: 'ഇല',
    motif: 'leaf',
    answer: 'ഇല',
    choices: ['ഇല', 'ആന', 'മരം', 'വീട്'],
  },
  {
    id: 'w2',
    mode: 'word',
    difficulty: 'beginner',
    promptMl: 'ഈ ചിത്രത്തിലെ വാക്ക് ഏതാണ്?',
    promptEn: 'Find the Malayalam word for Elephant',
    spokenMl: 'ആന',
    motif: 'elephant',
    answer: 'ആന',
    choices: ['അമ്മ', 'ആന', 'തത്ത', 'കട്ടിൽ'],
  },
  {
    id: 'w3',
    mode: 'word',
    difficulty: 'beginner',
    promptMl: 'ഈ ചിത്രത്തിലെ വാക്ക് ഏതാണ്?',
    promptEn: 'Find the Malayalam word for House',
    spokenMl: 'വീട്',
    motif: 'house',
    answer: 'വീട്',
    choices: ['മരം', 'പന', 'വീട്', 'ഉപ്പ്'],
  },
  {
    id: 'w4',
    mode: 'word',
    difficulty: 'beginner',
    promptMl: 'ഈ ചിത്രത്തിലെ വാക്ക് ഏതാണ്?',
    promptEn: 'Find the Malayalam word for Parrot',
    spokenMl: 'തത്ത',
    motif: 'parrot',
    answer: 'തത്ത',
    choices: ['തത്ത', 'ഇല', 'മഴ', 'കലം'],
  },
  {
    id: 'w5',
    mode: 'word',
    difficulty: 'beginner',
    promptMl: 'ഈ ചിത്രത്തിലെ വാക്ക് ഏതാണ്?',
    promptEn: 'Find the Malayalam word for Rain',
    spokenMl: 'മഴ',
    motif: 'rain',
    answer: 'മഴ',
    choices: ['പന', 'ആന', 'മഴ', 'മേശ'],
  },
  // Word Match — Reader
  {
    id: 'w6',
    mode: 'word',
    difficulty: 'reader',
    promptMl: 'കേട്ട വാക്ക് തിരഞ്ഞെടുക്കൂ!',
    promptEn: 'Find the word for Chair',
    spokenMl: 'കസേര',
    motif: 'chair',
    answer: 'കസേര',
    choices: ['കസേര', 'കട്ടിൽ', 'കലം', 'കുഞ്ഞിക്കോഴി'],
  },
  {
    id: 'w7',
    mode: 'word',
    difficulty: 'reader',
    promptMl: 'കേട്ട വാക്ക് തിരഞ്ഞെടുക്കൂ!',
    promptEn: 'Find the word for Little Chick',
    spokenMl: 'കുഞ്ഞിക്കോഴി',
    motif: 'chick',
    answer: 'കുഞ്ഞിക്കോഴി',
    choices: ['തത്ത', 'കുഞ്ഞിക്കോഴി', 'അമ്മൂമ്മ', 'ഊഞ്ഞാൽ'],
  },
  {
    id: 'w8',
    mode: 'word',
    difficulty: 'reader',
    promptMl: 'കേട്ട വാക്ക് തിരഞ്ഞെടുക്കൂ!',
    promptEn: 'Find the word for Swing',
    spokenMl: 'ഊഞ്ഞാൽ',
    motif: 'swing',
    answer: 'ഊഞ്ഞാൽ',
    choices: ['ഉപ്പ്', 'ഊഞ്ഞാൽ', 'ഇല', 'ഈച്ച'],
  },
  // First Letter Match
  {
    id: 'l1',
    mode: 'letter',
    difficulty: 'beginner',
    promptMl: '"അമ്മ" എന്ന വാക്കിന്റെ ആദ്യ അക്ഷരം ഏത്?',
    promptEn: 'Which letter starts the word Amma (Mother)?',
    spokenMl: 'അമ്മ. ആദ്യ അക്ഷരം ഏതാണ്?',
    motif: 'mother',
    answer: 'അ',
    choices: ['അ', 'ആ', 'ഇ', 'ഉ'],
  },
  {
    id: 'l2',
    mode: 'letter',
    difficulty: 'beginner',
    promptMl: '"ആന" എന്ന വാക്കിന്റെ ആദ്യ അക്ഷരം ഏത്?',
    promptEn: 'Which letter starts the word Aana (Elephant)?',
    spokenMl: 'ആന. ആദ്യ അക്ഷരം ഏതാണ്?',
    motif: 'elephant',
    answer: 'ആ',
    choices: ['അ', 'ആ', 'മ', 'പ'],
  },
  {
    id: 'l3',
    mode: 'letter',
    difficulty: 'beginner',
    promptMl: '"ഇല" എന്ന വാക്കിന്റെ ആദ്യ അക്ഷരം ഏത്?',
    promptEn: 'Which letter starts the word Ila (Leaf)?',
    spokenMl: 'ഇല. ആദ്യ അക്ഷരം ഏതാണ്?',
    motif: 'leaf',
    answer: 'ഇ',
    choices: ['ഇ', 'ഈ', 'ഉ', 'ഒ'],
  },
  {
    id: 'l4',
    mode: 'letter',
    difficulty: 'beginner',
    promptMl: '"മരം" എന്ന വാക്കിന്റെ ആദ്യ അക്ഷരം ഏത്?',
    promptEn: 'Which letter starts the word Maram (Tree)?',
    spokenMl: 'മരം. ആദ്യ അക്ഷരം ഏതാണ്?',
    motif: 'tree',
    answer: 'മ',
    choices: ['ത', 'ക', 'മ', 'വ'],
  },
  {
    id: 'l5',
    mode: 'letter',
    difficulty: 'reader',
    promptMl: '"തത്ത" എന്ന വാക്കിന്റെ ആദ്യ അക്ഷരം ഏത്?',
    promptEn: 'Which letter starts the word Thaththa (Parrot)?',
    spokenMl: 'തത്ത. ആദ്യ അക്ഷരം ഏതാണ്?',
    motif: 'parrot',
    answer: 'ത',
    choices: ['പ', 'ത', 'ച', 'ല'],
  },
  {
    id: 'l6',
    mode: 'letter',
    difficulty: 'reader',
    promptMl: '"പന" എന്ന വാക്കിന്റെ ആദ്യ അക്ഷരം ഏത്?',
    promptEn: 'Which letter starts the word Pana (Palm tree)?',
    spokenMl: 'പന. ആദ്യ അക്ഷരം ഏതാണ്?',
    motif: 'palm',
    answer: 'പ',
    choices: ['പ', 'വ', 'ന', 'ക'],
  },
];
