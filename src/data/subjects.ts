import type { SpeechLang } from '../utils/audio';
import type { ExtendedMotifId } from '../components/WordMotifSvg';

export const SUBJECT_IMAGES = {
  englishHero: '/src/assets/images/english_hero_garden_1796099356192.jpg',
  englishClassroom: '/src/assets/images/english_scene_classroom_1796099357645.jpg',
  hindiHero: '/src/assets/images/hindi_hero_village_1796099360998.jpg',
  hindiGarden: '/src/assets/images/hindi_scene_garden_1796099360197.jpg',
  mathsHero: '/src/assets/images/maths_hero_market_1796099361386.jpg',
  rainScene: '/src/assets/images/story_kerala_rain_1795957012757.jpg',
} as const;

export interface LangWordToken {
  text: string;
  ml: string;
  tr?: string;
  en?: string;
}

export interface LangStoryPage {
  lines: {
    text: string;
    ml: string;
    tr?: string;
    en?: string;
    words: LangWordToken[];
  }[];
}

export interface LangStoryItem {
  id: string;
  unitLabel: string;
  title: string;
  titleMl: string;
  titleHelper?: string;
  image: string;
  imageAlt: string;
  hasRainAudio?: boolean;
  pages: LangStoryPage[];
  question: {
    prompt: string;
    promptMl: string;
    promptHelper?: string;
    spoken: string;
    answer: string;
    options: { text: string; ml: string; helper?: string }[];
  };
}

export interface LangLetterItem {
  char: string;
  traceDisplay: string;
  group: 'vowel' | 'consonant';
  soundCue: string;
  soundMl: string;
  word: string;
  wordMl: string;
  wordHelper: string;
  moreWords: { text: string; ml: string; helper?: string }[];
  motif: ExtendedMotifId;
}

export interface LangWorldHotspot {
  id: string;
  x: number;
  y: number;
  word: string;
  wordMl: string;
  helper?: string;
  sentence: string;
  sentenceMl: string;
  sentenceHelper?: string;
}

export interface LangWorldScene {
  id: string;
  title: string;
  titleMl: string;
  titleHelper?: string;
  image: string;
  hotspots: LangWorldHotspot[];
}

export interface LangQuizItem {
  id: string;
  mode: 'word' | 'letter';
  difficulty: 'beginner' | 'reader';
  prompt: string;
  promptMl: string;
  promptHelper?: string;
  spoken: string;
  motif: ExtendedMotifId;
  answer: string;
  choices: string[];
}

export interface LanguageCurriculum {
  id: 'english' | 'hindi';
  speechLang: SpeechLang;
  fontClass: string;
  heroKicker: string;
  heroTitle: string;
  heroTitleMl: string;
  heroSubtitle: string;
  heroSubtitleMl: string;
  heroImage: string;
  heroAlt: string;
  heroWelcomeSpoken: string;
  heroWelcomeMl: string;
  previewLetters: [string, string, string];
  previewWords: string;
  previewWordsMl: string;
  storyPortalImage: string;
  worldPortalImage: string;
  sectionGuidesMl: {
    stories: string;
    letters: string;
    world: string;
    game: string;
  };
  labels: {
    home: string;
    stories: string;
    storiesMl: string;
    letters: string;
    lettersMl: string;
    world: string;
    worldMl: string;
    game: string;
    gameMl: string;
    readStoryCta: string;
    listen: string;
    listening: string;
    castToTv: string;
    castingActive: string;
    chooseToday: string;
    chooseTodayMl: string;
    storiesDesc: string;
    storiesDescMl: string;
    lettersDesc: string;
    lettersDescMl: string;
    worldDesc: string;
    worldDescMl: string;
    gameBannerTitle: string;
    gameBannerTitleMl: string;
    gameBannerDesc: string;
    gameBannerDescMl: string;
    startGame: string;
    all: string;
    vowels: string;
    consonants: string;
    traceHeading: string;
    traceHeadingMl: string;
    traceHint: string;
    traceHintMl: string;
    showGuide: string;
    hideGuide: string;
    clear: string;
    iTracedIt: string;
    wellTraced: string;
    practicedBadge: string;
    moreWords: string;
    pageLabel: string;
    storyQuestion: string;
    prev: string;
    next: string;
    questionBtn: string;
    nextStory: string;
    tapWordHint: string;
    tapWordHintMl: string;
    again: string;
    rainOn: string;
    rainOff: string;
    praise: string;
    praiseMl: string;
    praiseSpoken: string;
    tryAgain: string;
    tryAgainMl: string;
    tryAgainSpoken: string;
    exploreMode: string;
    findMode: string;
    findPrompt: (word: string) => string;
    findPromptMl: (word: string, wordMl: string) => string;
    findSpoken: (word: string) => string;
    foundPraise: (word: string) => string;
    wrongSpot: (tapped: string, target: string) => string;
    sceneWordsHeading: string;
    wordMode: string;
    letterMode: string;
    listenQuestion: string;
    nextQuestion: string;
    starEarned: string;
  };
  stories: LangStoryItem[];
  letters: LangLetterItem[];
  scenes: LangWorldScene[];
  quiz: LangQuizItem[];
}

// ============================================================================
// SAMAGRA KITE KERALA — SCERT CLASS 1 ENGLISH (HONEYBEES / BEEHIVE, 2024)
// Part 1: Unit 1 Honk, Honk... Toot, Toot..., Unit 2 Back to Green, Unit 3 Meow
// Part 2: Unit 4 The Team Rain, Unit 5 Robo the Robot
// ============================================================================
export const ENGLISH_CURRICULUM: LanguageCurriculum = {
  id: 'english',
  speechLang: 'en-IN',
  fontClass: 'font-ui',
  heroKicker: 'Samagra KITE Kerala · SCERT Class 1 English (Honeybees)',
  heroTitle: 'Honeybees: Stories, Rhymes & Phonics',
  heroTitleMl: 'സമഗ്ര ഒന്നാം ക്ലാസ് ഇംഗ്ലീഷ്: കഥകളും പാട്ടുകളും',
  heroSubtitle:
    'Learn directly from Samagra KITE Kerala SCERT Class 1 English (Honeybees Parts 1 & 2) — Honk, Honk... Toot, Toot..., Back to Green, Meow, The Team Rain & Robo the Robot.',
  heroSubtitleMl:
    'സമഗ്ര KITE കേരള SCERT ഒന്നാം ക്ലാസ് ഇംഗ്ലീഷ് (Honeybees) പാഠപുസ്തകത്തിലെ 5 യൂണിറ്റുകളും കഥകളും പാട്ടുകളും മലയാളം അർത്ഥത്തോടെ എളുപ്പത്തിൽ പഠിക്കാം!',
  heroImage: SUBJECT_IMAGES.englishHero,
  heroAlt: 'Children reading a big picture book under a sunny banyan tree with a puppy and kite',
  heroWelcomeSpoken:
    'Welcome to Samagra Kerala Class 1 English, Honeybees! Let us read stories, sing rhymes, and practice letters.',
  heroWelcomeMl:
    'സമഗ്ര KITE കേരള ഒന്നാം ക്ലാസ് ഇംഗ്ലീഷ് പാഠപുസ്തകമായ ഹണീബീസിലേക്ക് സ്വാഗതം! നമുക്ക് കഥകൾ വായിക്കാം, പാട്ടുകൾ പാടാം, അക്ഷരങ്ങൾ എഴുതി പഠിക്കാം.',
  previewLetters: ['B', 'P', 'R'],
  previewWords: 'Bus · Polly · Robo',
  previewWordsMl: 'ബസ് · പോളി തത്ത · റോബോ',
  storyPortalImage: SUBJECT_IMAGES.englishHero,
  worldPortalImage: SUBJECT_IMAGES.englishClassroom,
  sectionGuidesMl: {
    stories: 'സമഗ്ര KITE കേരള SCERT ഒന്നാം ക്ലാസ് ഇംഗ്ലീഷിലെ 5 യൂണിറ്റുകൾ! ഓരോ ഇംഗ്ലീഷ് വാക്കിലും തൊട്ടാൽ ഉച്ചാരണവും മലയാളം അർത്ഥവും കാണാം.',
    letters: 'Honeybees പാഠങ്ങളിലെ വാക്കുകളിലൂടെ ഇംഗ്ലീഷ് അക്ഷരങ്ങളും അവയുടെ ശബ്ദവും മലയാളത്തിൽ മനസ്സിലാക്കി വിരൽകൊണ്ട് എഴുതി പഠിക്കാം.',
    world: 'Unit 1 (Road & Classroom) & Unit 2 (Back to Green) ചിത്രങ്ങളിൽ തൊട്ട് ഇംഗ്ലീഷ് വാക്കുകളും വാക്യങ്ങളും പഠിക്കാം.',
    game: 'Samagra SCERT Class 1 English പാഠങ്ങളിലെ വാഹനങ്ങൾ, മൃഗങ്ങൾ, കഥാപാത്രങ്ങൾ, അക്ഷരങ്ങൾ എന്നിവ കണ്ടെത്തി നക്ഷത്രങ്ങൾ നേടൂ!',
  },
  labels: {
    home: 'Home',
    stories: 'Honeybees Units (1–5)',
    storiesMl: 'സമഗ്ര ഇംഗ്ലീഷ് യൂണിറ്റുകൾ (1–5)',
    letters: 'Phonics & Letters',
    lettersMl: 'അക്ഷരങ്ങളും ശബ്ദങ്ങളും',
    world: 'Picture World',
    worldMl: 'ചിത്രലോകം (Picture World)',
    game: 'Beehive Word Game',
    gameMl: 'ബീഹൈവ് വാക്കുകളി',
    readStoryCta: 'Read Honeybees',
    listen: 'Listen',
    listening: 'Listening...',
    castToTv: 'Cast to TV',
    castingActive: 'Casting Active',
    chooseToday: 'Explore Samagra SCERT Class 1 English',
    chooseTodayMl: 'സമഗ്ര ഒന്നാം ക്ലാസ് ഇംഗ്ലീഷിൽ നിന്ന് ഇന്ന് എന്ത് പഠിക്കാം?',
    storiesDesc: 'Honk Honk Toot Toot, Back to Green, Meow, The Team Rain & Robo the Robot.',
    storiesDescMl: 'സമഗ്ര SCERT ഇംഗ്ലീഷ് പാഠപുസ്തകത്തിലെ 5 യൂണിറ്റുകളും മലയാളം വിശദീകരണത്തോടെ വായിക്കാം.',
    lettersDesc: 'Trace letters A–U with anchor words straight from Samagra Honeybees units.',
    lettersDescMl: 'പാഠപുസ്തകത്തിലെ വാക്കുകൾ ഉപയോഗിച്ച് ഇംഗ്ലീഷ് അക്ഷരങ്ങൾ എഴുതി പഠിക്കാം.',
    worldDesc: 'Interactive Back to Green nature scene & Beehive classroom words.',
    worldDescMl: 'Back to Green, ക്ലാസ് മുറി ചിത്രങ്ങളിൽ തൊട്ട് പുതിയ ഇംഗ്ലീഷ് വാക്കുകൾ അറിയാം.',
    gameBannerTitle: 'Play the Samagra Beehive Word & Letter Quiz!',
    gameBannerTitleMl: 'സമഗ്ര ബീഹൈവ് വാക്കുകളിയും അക്ഷരക്കളിയും കളിക്കാം!',
    gameBannerDesc: 'Answer fun questions from all 5 SCERT Kerala Class 1 English units to earn stars.',
    gameBannerDescMl: '5 യൂണിറ്റുകളിലെ കഥാപാത്രങ്ങൾ, വാഹന ശബ്ദങ്ങൾ, അക്ഷരങ്ങൾ എന്നിവ കണ്ടെത്തി നക്ഷത്രങ്ങൾ നേടൂ!',
    startGame: 'Play Now',
    all: 'All Letters',
    vowels: 'Vowels (A E I O U)',
    consonants: 'Consonants',
    traceHeading: 'Trace the Letter',
    traceHeadingMl: 'അക്ഷരം എഴുതി പഠിക്കാം',
    traceHint: 'Draw gently with your finger or mouse',
    traceHintMl: 'വിരൽകൊണ്ടോ മൗസ് കൊണ്ടോ അക്ഷരത്തിന് മുകളിലൂടെ വരയ്ക്കൂ',
    showGuide: 'Guide On',
    hideGuide: 'Guide Off',
    clear: 'Clear',
    iTracedIt: 'I Traced It!',
    wellTraced: 'Great writing!',
    practicedBadge: 'Practiced & saved!',
    moreWords: 'More Honeybees words',
    pageLabel: 'Page',
    storyQuestion: 'Beehive Check',
    prev: 'Back',
    next: 'Next',
    questionBtn: 'Question',
    nextStory: 'Next Unit',
    tapWordHint: 'Tap any word above to hear it and see its Malayalam meaning.',
    tapWordHintMl: 'മുകളിലെ ഏത് ഇംഗ്ലീഷ് വാക്കിലും തൊട്ടാൽ ഉച്ചാരണവും മലയാളം അർത്ഥവും കാണാം.',
    again: 'Say Again',
    rainOn: 'Rain Sound On',
    rainOff: 'Rain Sound Off',
    praise: 'Well done! You got it right!',
    praiseMl: 'മിടുക്കൻ / മിടുക്കി! ശരിയുത്തരം!',
    praiseSpoken: 'Well done! That is correct!',
    tryAgain: 'Good try! Read the lines once more.',
    tryAgainMl: 'സാരമില്ല! ഒന്നുകൂടി വായിച്ച് ശ്രമിക്കൂ.',
    tryAgainSpoken: 'Good try! Let us try once more.',
    exploreMode: 'Explore Words',
    findMode: 'Find It Game',
    findPrompt: (w) => `Where is "${w}"? Tap it in the picture!`,
    findPromptMl: (w, ml) => `"${w}" (${ml}) എവിടെയാണ്? ചിത്രത്തിൽ തൊട്ട് കണ്ടെത്തൂ!`,
    findSpoken: (w) => `Find ${w} in the picture!`,
    foundPraise: (w) => `Awesome! You found ${w}!`,
    wrongSpot: (tapped, target) => `That is ${tapped}. Look for ${target}!`,
    sceneWordsHeading: 'Unit Picture Words',
    wordMode: 'Unit Stories',
    letterMode: 'Beginning Letter',
    listenQuestion: 'Listen to Clue',
    nextQuestion: 'Next Question',
    starEarned: 'Super! You earned a star!',
  },
  stories: [
    {
      id: 'en-honk',
      unitLabel: 'Unit 1 · Part 1 (Samagra SCERT)',
      title: 'Honk, Honk... Toot, Toot...',
      titleMl: 'ഹോങ്ക്, ഹോങ്ക്... ടൂട്ട്, ടൂട്ട്...',
      image: SUBJECT_IMAGES.englishClassroom,
      imageAlt: 'Bright classroom and road safety picture cards with blue bus and red car',
      pages: [
        {
          lines: [
            {
              text: 'Honk, honk! This is a blue bus.',
              ml: 'ഹോങ്ക്, ഹോങ്ക്! ഇതൊരു നീല ബസ്സാണ്.',
              words: [
                { text: 'Honk,', ml: 'ബസ്സിന്റെ ഹോൺ ശബ്ദം' },
                { text: 'honk!', ml: 'ഹോങ്ക്!' },
                { text: 'This', ml: 'ഇത്' },
                { text: 'is', ml: 'ആണ്' },
                { text: 'a', ml: 'ഒരു' },
                { text: 'blue', ml: 'നീല' },
                { text: 'bus.', ml: 'ബസ്' },
              ],
            },
            {
              text: 'The bus is big.',
              ml: 'ഈ ബസ് വളരെ വലുതാണ്.',
              words: [
                { text: 'The', ml: 'ആ' },
                { text: 'bus', ml: 'ബസ്' },
                { text: 'is', ml: 'ആണ്' },
                { text: 'big.', ml: 'വലിയത്' },
              ],
            },
          ],
        },
        {
          lines: [
            {
              text: 'Toot, toot! This is a red car.',
              ml: 'ടൂട്ട്, ടൂട്ട്! ഇതൊരു ചുവന്ന കാറാണ്.',
              words: [
                { text: 'Toot,', ml: 'കാറിന്റെ ഹോൺ ശബ്ദം' },
                { text: 'toot!', ml: 'ടൂട്ട്!' },
                { text: 'This', ml: 'ഇത്' },
                { text: 'is', ml: 'ആണ്' },
                { text: 'a', ml: 'ഒരു' },
                { text: 'red', ml: 'ചുവന്ന' },
                { text: 'car.', ml: 'കാർ' },
              ],
            },
            {
              text: 'The car is small. A hen and a mouse watch from the road.',
              ml: 'കാർ ചെറുതാണ്. ഒരു കോഴിയും എലിയും റോഡരികിൽ നിന്ന് നോക്കുന്നു.',
              words: [
                { text: 'The', ml: 'ആ' },
                { text: 'car', ml: 'കാർ' },
                { text: 'is', ml: 'ആണ്' },
                { text: 'small.', ml: 'ചെറുത്' },
                { text: 'hen', ml: 'കോഴി' },
                { text: 'mouse', ml: 'എലി' },
                { text: 'road.', ml: 'റോഡ്' },
              ],
            },
          ],
        },
        {
          lines: [
            {
              text: 'Stop! says the traffic police officer.',
              ml: 'നിൽക്കൂ! എന്ന് ട്രാഫിക് പോലീസ് ഓഫീസർ പറയുന്നു.',
              words: [
                { text: 'Stop!', ml: 'നിൽക്കൂ!' },
                { text: 'says', ml: 'പറയുന്നു' },
                { text: 'traffic', ml: 'ട്രാഫിക്' },
                { text: 'police', ml: 'പോലീസ്' },
                { text: 'officer.', ml: 'ഉദ്യോഗസ്ഥൻ' },
              ],
            },
            {
              text: 'Sorry! We will follow traffic rules and drive safely.',
              ml: 'ക്ഷമിക്കണം! ഞങ്ങൾ ട്രാഫിക് നിയമങ്ങൾ പാലിച്ച് സുരക്ഷിതമായി ഓടിക്കാം.',
              words: [
                { text: 'Sorry!', ml: 'ക്ഷമിക്കണം!' },
                { text: 'We', ml: 'ഞങ്ങൾ' },
                { text: 'follow', ml: 'പാലിക്കും' },
                { text: 'rules', ml: 'നിയമങ്ങൾ' },
                { text: 'safely.', ml: 'സുരക്ഷിതമായി' },
              ],
            },
          ],
        },
      ],
      question: {
        prompt: 'What sound does the big blue bus make?',
        promptMl: 'വലിയ നീല ബസ് (Blue Bus) എന്ത് ശബ്ദമാണ് ഉണ്ടാക്കുന്നത്?',
        spoken: 'What sound does the big blue bus make?',
        answer: 'Honk, honk!',
        options: [
          { text: 'Honk, honk!', ml: 'ഹോങ്ക്, ഹോങ്ക്! (ബസ്)' },
          { text: 'Toot, toot!', ml: 'ടൂട്ട്, ടൂട്ട്! (കാർ)' },
          { text: 'Meow, meow!', ml: 'മ്യാവൂ, മ്യാവൂ! (പൂച്ച)' },
        ],
      },
    },
    {
      id: 'en-green',
      unitLabel: 'Unit 2 · Part 1 (Samagra SCERT)',
      title: 'Back to Green',
      titleMl: 'പച്ചപ്പിലേക്ക് (പോളി തത്ത)',
      image: SUBJECT_IMAGES.englishHero,
      imageAlt: 'Lush green tree with Polly the green parrot and animal friends',
      pages: [
        {
          lines: [
            {
              text: 'Look at the parrot, green and bright!',
              ml: 'തിളങ്ങുന്ന പച്ച നിറമുള്ള ആ തത്തയെ നോക്കൂ!',
              words: [
                { text: 'Look', ml: 'നോക്കൂ' },
                { text: 'at', ml: 'അവിടെ' },
                { text: 'the', ml: 'ആ' },
                { text: 'parrot,', ml: 'തത്ത' },
                { text: 'green', ml: 'പച്ച' },
                { text: 'and', ml: 'ഒപ്പം' },
                { text: 'bright!', ml: 'തിളങ്ങുന്ന' },
              ],
            },
            {
              text: 'Our Polly, dear Polly sits on a green tree near the pond.',
              ml: 'നമ്മുടെ പ്രിയപ്പെട്ട പോളി തത്ത കുളത്തിനടുത്തുള്ള പച്ചമരത്തിൽ ഇരിക്കുന്നു.',
              words: [
                { text: 'Our', ml: 'നമ്മുടെ' },
                { text: 'Polly,', ml: 'പോളി (തത്ത)' },
                { text: 'dear', ml: 'പ്രിയപ്പെട്ട' },
                { text: 'sits', ml: 'ഇരിക്കുന്നു' },
                { text: 'tree', ml: 'മരം' },
                { text: 'pond.', ml: 'കുളം' },
              ],
            },
          ],
        },
        {
          lines: [
            {
              text: 'Polly plays with her friends: the rabbit, elephant, and duck.',
              ml: 'പോളി തന്റെ കൂട്ടുകാരായ മുയൽ, ആന, താറാവ് എന്നിവരോടൊപ്പം കളിക്കുന്നു.',
              words: [
                { text: 'Polly', ml: 'പോളി' },
                { text: 'plays', ml: 'കളിക്കുന്നു' },
                { text: 'friends:', ml: 'കൂട്ടുകാർ' },
                { text: 'rabbit,', ml: 'മുയൽ' },
                { text: 'elephant,', ml: 'ആന' },
                { text: 'duck.', ml: 'താറാവ്' },
              ],
            },
            {
              text: 'One tree, many trees! One bird, many birds!',
              ml: 'ഒരു മരം (tree), പല മരങ്ങൾ (trees)! ഒരു പക്ഷി (bird), പല പക്ഷികൾ (birds)!',
              words: [
                { text: 'One', ml: 'ഒന്ന്' },
                { text: 'tree,', ml: 'മരം' },
                { text: 'many', ml: 'പല' },
                { text: 'trees!', ml: 'മരങ്ങൾ' },
                { text: 'bird,', ml: 'പക്ഷി' },
                { text: 'birds!', ml: 'പക്ഷികൾ' },
              ],
            },
          ],
        },
        {
          lines: [
            {
              text: 'Let us plant more trees and bring nature back to green!',
              ml: 'നമുക്ക് കൂടുതൽ മരങ്ങൾ നട്ട് പ്രകൃതിയെ വീണ്ടും പച്ചപ്പാക്കാം!',
              words: [
                { text: 'Let', ml: 'നമുക്ക്' },
                { text: 'plant', ml: 'നടാം' },
                { text: 'more', ml: 'കൂടുതൽ' },
                { text: 'trees', ml: 'മരങ്ങൾ' },
                { text: 'back', ml: 'തിരികെ' },
                { text: 'green!', ml: 'പച്ചപ്പിലേക്ക്' },
              ],
            },
          ],
        },
      ],
      question: {
        prompt: 'What is the name of the green parrot in Unit 2?',
        promptMl: 'Unit 2 (Back to Green) പാഠത്തിലെ പച്ചത്തത്തയുടെ പേര് എന്താണ്?',
        spoken: 'What is the name of the green parrot in Back to Green?',
        answer: 'Polly',
        options: [
          { text: 'Polly', ml: 'പോളി (Polly)' },
          { text: 'Robo', ml: 'റോബോ (Robo)' },
          { text: 'Rinku', ml: 'റിങ്കു (Rinku)' },
        ],
      },
    },
    {
      id: 'en-meow',
      unitLabel: 'Unit 3 · Part 1 (Samagra SCERT)',
      title: 'Meow & Mothy',
      titleMl: 'മ്യാവൂ & മോത്തി കുഞ്ഞാന',
      image: SUBJECT_IMAGES.hindiHero,
      imageAlt: 'Friendly pets, little chick, cat, and baby elephant in a sunny yard',
      pages: [
        {
          lines: [
            {
              text: 'Meow... Meow... Rinku hears a cat in the yard!',
              ml: 'മ്യാവൂ... മ്യാവൂ... മുറ്റത്ത് ഒരു പൂച്ചയുടെ ശബ്ദം റിങ്കു കേട്ടു!',
              words: [
                { text: 'Meow...', ml: 'മ്യാവൂ (പൂച്ചയുടെ ശബ്ദം)' },
                { text: 'Rinku', ml: 'റിങ്കു' },
                { text: 'hears', ml: 'കേൾക്കുന്നു' },
                { text: 'a', ml: 'ഒരു' },
                { text: 'cat', ml: 'പൂച്ച' },
                { text: 'yard!', ml: 'മുറ്റം' },
              ],
            },
            {
              text: 'Will it catch the little chick? Rinku saves the chick!',
              ml: 'അത് കുഞ്ഞിക്കോഴിയെ പിടിക്കുമോ? റിങ്കു കുഞ്ഞിക്കോഴിയെ രക്ഷിക്കുന്നു!',
              words: [
                { text: 'Will', ml: 'ചെയ്യുമോ' },
                { text: 'catch', ml: 'പിടിക്കുക' },
                { text: 'little', ml: 'കുഞ്ഞു' },
                { text: 'chick?', ml: 'കോഴിക്കുഞ്ഞ്' },
                { text: 'saves', ml: 'രക്ഷിക്കുന്നു' },
              ],
            },
          ],
        },
        {
          lines: [
            {
              text: 'This is a small chick. That is a big elephant!',
              ml: 'ഇത് (This) ഒരു ചെറിയ കോഴിക്കുഞ്ഞ്. അത് (That) ഒരു വലിയ ആന!',
              words: [
                { text: 'This', ml: 'ഇത് (അടുത്തുള്ളത്)' },
                { text: 'small', ml: 'ചെറിയ' },
                { text: 'chick.', ml: 'കോഴിക്കുഞ്ഞ്' },
                { text: 'That', ml: 'അത് (അകലെയുള്ളത്)' },
                { text: 'big', ml: 'വലിയ' },
                { text: 'elephant!', ml: 'ആന' },
              ],
            },
            {
              text: 'Meet Mothy, the playful baby elephant from Read and Rejoice!',
              ml: 'Read and Rejoice കഥയിലെ കുസൃതിക്കുഞ്ഞാന മോത്തിയെ (Mothy) പരിചയപ്പെടൂ!',
              words: [
                { text: 'Meet', ml: 'പരിചയപ്പെടൂ' },
                { text: 'Mothy,', ml: 'മോത്തി' },
                { text: 'playful', ml: 'കുസൃതിയായ' },
                { text: 'baby', ml: 'കുഞ്ഞു' },
                { text: 'elephant', ml: 'ആന' },
              ],
            },
          ],
        },
      ],
      question: {
        prompt: 'Who is Mothy in Unit 3 (Meow)?',
        promptMl: 'Unit 3 (Meow) പാഠത്തിലെ മോത്തി (Mothy) ആരാണ്?',
        spoken: 'Who is Mothy in Unit 3?',
        answer: 'A baby elephant',
        options: [
          { text: 'A baby elephant', ml: 'ഒരു കുഞ്ഞാന' },
          { text: 'A red car', ml: 'ഒരു ചുവന്ന കാർ' },
          { text: 'A green parrot', ml: 'ഒരു പച്ചത്തത്ത' },
        ],
      },
    },
    {
      id: 'en-team-rain',
      unitLabel: 'Unit 4 · Part 2 (Samagra SCERT)',
      title: 'The Team Rain',
      titleMl: 'ടീം റെയിൻ (മഴയും കൂട്ടുകാരും)',
      image: SUBJECT_IMAGES.rainScene,
      imageAlt: 'Happy children and animals playing joyfully in the Kerala monsoon rain',
      hasRainAudio: true,
      pages: [
        {
          lines: [
            {
              text: 'Rithu, Ima, Ami, and Nilu are good friends.',
              ml: 'റിതു, ഇമ, ആമി, നിലു എന്നിവർ നല്ല കൂട്ടുകാരാണ്.',
              words: [
                { text: 'Rithu,', ml: 'റിതു (R)' },
                { text: 'Ima,', ml: 'ഇമ (I)' },
                { text: 'Ami,', ml: 'ആമി (A)' },
                { text: 'Nilu', ml: 'നിലു (N)' },
                { text: 'good', ml: 'നല്ല' },
                { text: 'friends.', ml: 'കൂട്ടുകാർ' },
              ],
            },
            {
              text: 'Together their names spell R-A-I-N — The Team Rain!',
              ml: 'അവരുടെ പേരുകളുടെ ആദ്യ അക്ഷരങ്ങൾ ചേർന്നാൽ R-A-I-N (ടീം റെയിൻ) ആകും!',
              words: [
                { text: 'Together', ml: 'ഒരുമിച്ച്' },
                { text: 'names', ml: 'പേരുകൾ' },
                { text: 'R-A-I-N', ml: 'മഴ (RAIN)' },
                { text: 'Team', ml: 'കൂട്ടായ്മ / ടീം' },
                { text: 'Rain!', ml: 'മഴ' },
              ],
            },
          ],
        },
        {
          lines: [
            {
              text: 'We like to dance and sing in the cool rain.',
              ml: 'ഞങ്ങൾക്ക് (We) തണുത്ത മഴയിൽ ആടാനും പാടാനും ഇഷ്ടമാണ്.',
              words: [
                { text: 'We', ml: 'ഞങ്ങൾ' },
                { text: 'like', ml: 'ഇഷ്ടപ്പെടുന്നു' },
                { text: 'dance', ml: 'നൃത്തം ചെയ്യാൻ' },
                { text: 'sing', ml: 'പാടാൻ' },
                { text: 'cool', ml: 'തണുത്ത' },
                { text: 'rain.', ml: 'മഴ' },
              ],
            },
            {
              text: 'They float bright paper boats in the puddles!',
              ml: 'അവർ (They) മഴവെള്ളത്തിൽ വർണ്ണക്കടലാസ് തോണികൾ ഒഴുക്കുന്നു!',
              words: [
                { text: 'They', ml: 'അവർ' },
                { text: 'float', ml: 'ഒഴുക്കുന്നു' },
                { text: 'paper', ml: 'കടലാസ്' },
                { text: 'boats', ml: 'തോണികൾ' },
                { text: 'puddles!', ml: 'വെള്ളക്കെട്ടിൽ' },
              ],
            },
          ],
        },
      ],
      question: {
        prompt: 'What word do the friends’ first letters R, A, I, N make?',
        promptMl: 'കൂട്ടുകാരുടെ പേരിന്റെ ആദ്യ അക്ഷരങ്ങൾ (R, A, I, N) ചേർന്ന് ഏത് വാക്കാണ് ഉണ്ടാകുന്നത്?',
        spoken: 'What word do the friends first letters R, A, I, N make?',
        answer: 'RAIN',
        options: [
          { text: 'RAIN', ml: 'RAIN (മഴ)' },
          { text: 'BUS', ml: 'BUS (ബസ്)' },
          { text: 'CAT', ml: 'CAT (പൂച്ച)' },
        ],
      },
    },
    {
      id: 'en-robo',
      unitLabel: 'Unit 5 · Part 2 (Samagra SCERT)',
      title: 'Robo the Robot',
      titleMl: 'റോബോ എന്ന റോബോട്ട്',
      image: SUBJECT_IMAGES.hindiGarden,
      imageAlt: 'Sunny park with flowers where friends Zia and Robo play together',
      pages: [
        {
          lines: [
            {
              text: 'Zia has a friendly toy robot named Robo.',
              ml: 'സിയയ്ക്ക് റോബോ (Robo) എന്ന സ്നേഹമുള്ള ഒരു റോബോട്ട് കൂട്ടുകാരനുണ്ട്.',
              words: [
                { text: 'Zia', ml: 'സിയ' },
                { text: 'has', ml: 'ഉണ്ട്' },
                { text: 'friendly', ml: 'സൗഹൃദമുള്ള' },
                { text: 'toy', ml: 'കളിപ്പാട്ടം' },
                { text: 'robot', ml: 'റോബോട്ട്' },
                { text: 'Robo.', ml: 'റോബോ' },
              ],
            },
            {
              text: 'Zia and Robo meet a young boy in a wheelchair.',
              ml: 'സിയയും റോബോയും വീൽചെയറിലുള്ള ഒരു കൊച്ചു കൂട്ടുകാരനെ കാണുന്നു.',
              words: [
                { text: 'Zia', ml: 'സിയ' },
                { text: 'Robo', ml: 'റോബോ' },
                { text: 'meet', ml: 'കാണുന്നു' },
                { text: 'boy', ml: 'ആൺകുട്ടി' },
                { text: 'wheelchair.', ml: 'വീൽചെയർ' },
              ],
            },
          ],
        },
        {
          lines: [
            {
              text: 'Together they take a joyful trip to the sunny park!',
              ml: 'അവർ എല്ലാവരും ഒരുമിച്ച് സന്തോഷത്തോടെ പാർക്കിലേക്ക് പോകുന്നു!',
              words: [
                { text: 'Together', ml: 'ഒരുമിച്ച്' },
                { text: 'joyful', ml: 'സന്തോഷകരമായ' },
                { text: 'trip', ml: 'യാത്ര' },
                { text: 'sunny', ml: 'വെയിലുള്ള' },
                { text: 'park!', ml: 'പാർക്ക്' },
              ],
            },
            {
              text: 'Big and small, tall and short — true friends help each other!',
              ml: 'വലുതും ചെറുതും (Big/Small), ഉയരമുള്ളതും കുറഞ്ഞതും — നല്ല കൂട്ടുകാർ പരസ്പരം സഹായിക്കും!',
              words: [
                { text: 'Big', ml: 'വലുത്' },
                { text: 'small,', ml: 'ചെറുത്' },
                { text: 'true', ml: 'യഥാർത്ഥ' },
                { text: 'friends', ml: 'കൂട്ടുകാർ' },
                { text: 'help', ml: 'സഹായിക്കുന്നു' },
              ],
            },
          ],
        },
      ],
      question: {
        prompt: 'Where do Zia, Robo, and their friend go together?',
        promptMl: 'സിയയും റോബോയും അവരുടെ കൂട്ടുകാരനും ഒരുമിച്ച് എവിടേക്കാണ് പോയത്?',
        spoken: 'Where do Zia, Robo, and their friend go together?',
        answer: 'To the park',
        options: [
          { text: 'To the park', ml: 'പാർക്കിലേക്ക്' },
          { text: 'To the sea', ml: 'കടലിലേക്ക്' },
          { text: 'To the moon', ml: 'ചന്ദ്രനിലേക്ക്' },
        ],
      },
    },
  ],
  letters: [
    {
      char: 'A',
      traceDisplay: 'A a',
      group: 'vowel',
      soundCue: 'Short /æ/ as in Apple & Ami · Honeybees Unit 4',
      soundMl: '"അ" / "ആ" ശബ്ദം — Apple (ആപ്പിൾ), Ami (ആമി)',
      word: 'Apple',
      wordMl: 'ആപ്പിൾ',
      wordHelper: 'Unit 4: Ami & Team Rain',
      moreWords: [
        { text: 'Ami', ml: 'ആമി' },
        { text: 'Ant', ml: 'ഉറുമ്പ്' },
        { text: 'Auto', ml: 'ഓട്ടോ' },
      ],
      motif: 'apple',
    },
    {
      char: 'B',
      traceDisplay: 'B b',
      group: 'consonant',
      soundCue: '/b/ as in Blue Bus & Big · Honeybees Unit 1',
      soundMl: '"ബ്" ശബ്ദം — Bus (ബസ്), Big (വലിയത്), Ball (പന്ത്)',
      word: 'Ball',
      wordMl: 'പന്ത് / ബസ് (Bus)',
      wordHelper: 'Unit 1: Blue Bus (Honk, honk!)',
      moreWords: [
        { text: 'Bus', ml: 'ബസ്' },
        { text: 'Blue', ml: 'നീല' },
        { text: 'Big', ml: 'വലിയ' },
      ],
      motif: 'ball',
    },
    {
      char: 'C',
      traceDisplay: 'C c',
      group: 'consonant',
      soundCue: '/k/ as in Car, Cat & Chick · Honeybees Units 1 & 3',
      soundMl: '"ക്" ശബ്ദം — Cat (പൂച്ച), Car (കാർ), Chick (കോഴിക്കുഞ്ഞ്)',
      word: 'Cat',
      wordMl: 'പൂച്ച (Meow!)',
      wordHelper: 'Unit 1 Red Car & Unit 3 Meow',
      moreWords: [
        { text: 'Car', ml: 'കാർ' },
        { text: 'Chick', ml: 'കോഴിക്കുഞ്ഞ്' },
        { text: 'Cloud', ml: 'മേഘം' },
      ],
      motif: 'cat',
    },
    {
      char: 'D',
      traceDisplay: 'D d',
      group: 'consonant',
      soundCue: '/d/ as in Duck, Dog & Dance · Honeybees Units 2 & 4',
      soundMl: '"ഡ്" ശബ്ദം — Dog (നായ), Duck (താറാവ്), Dance (നൃത്തം)',
      word: 'Dog',
      wordMl: 'നായ / താറാവ് (Duck)',
      wordHelper: 'Unit 2: Back to Green friends',
      moreWords: [
        { text: 'Duck', ml: 'താറാവ്' },
        { text: 'Dance', ml: 'നൃത്തം' },
        { text: 'Door', ml: 'വാതിൽ' },
      ],
      motif: 'dog',
    },
    {
      char: 'E',
      traceDisplay: 'E e',
      group: 'vowel',
      soundCue: 'Vowel /e/ as in Elephant (Mothy) · Honeybees Units 2 & 3',
      soundMl: '"എ" / "ഇ" ശബ്ദം — Elephant (ആന — മോത്തി)',
      word: 'Elephant',
      wordMl: 'ആന (മോത്തി)',
      wordHelper: 'Unit 3: Mothy, the baby elephant',
      moreWords: [
        { text: 'Egg', ml: 'മുട്ട' },
        { text: 'Ear', ml: 'കാത്' },
        { text: 'Eye', ml: 'കണ്ണ്' },
      ],
      motif: 'elephant',
    },
    {
      char: 'F',
      traceDisplay: 'F f',
      group: 'consonant',
      soundCue: '/f/ as in Friends, Flower & Fish · Honeybees Units 2–5',
      soundMl: '"ഫ്" ശബ്ദം — Fish (മത്സ്യം), Friends (കൂട്ടുകാർ), Flower (പൂവ്)',
      word: 'Fish',
      wordMl: 'മത്സ്യം',
      wordHelper: 'Unit 2: Pond near Polly’s tree',
      moreWords: [
        { text: 'Friends', ml: 'കൂട്ടുകാർ' },
        { text: 'Flower', ml: 'പൂവ്' },
        { text: 'Fast', ml: 'വേഗത്തിൽ' },
      ],
      motif: 'fish',
    },
    {
      char: 'G',
      traceDisplay: 'G g',
      group: 'consonant',
      soundCue: '/g/ as in Green & Garden · Honeybees Unit 2',
      soundMl: '"ഗ്" ശബ്ദം — Green (പച്ച), Grapes (മുന്തിരി), Garden (പൂന്തോട്ടം)',
      word: 'Grapes',
      wordMl: 'മുന്തിരി / പച്ച (Green)',
      wordHelper: 'Unit 2: Back to Green',
      moreWords: [
        { text: 'Green', ml: 'പച്ച' },
        { text: 'Garden', ml: 'പൂന്തോട്ടം' },
        { text: 'Go', ml: 'പോകുക' },
      ],
      motif: 'grapes',
    },
    {
      char: 'H',
      traceDisplay: 'H h',
      group: 'consonant',
      soundCue: '/h/ as in Honk, Hen & Help · Honeybees Units 1 & 5',
      soundMl: '"ഹ്" ശബ്ദം — Honk (ഹോങ്ക്), Hen (കോഴി), House (വീട്)',
      word: 'House',
      wordMl: 'വീട് / കോഴി (Hen)',
      wordHelper: 'Unit 1: Honk, Honk! & Hen',
      moreWords: [
        { text: 'Honk', ml: 'ഹോങ്ക് ശബ്ദം' },
        { text: 'Hen', ml: 'കോഴി' },
        { text: 'Help', ml: 'സഹായം' },
      ],
      motif: 'house',
    },
    {
      char: 'I',
      traceDisplay: 'I i',
      group: 'vowel',
      soundCue: 'Short /ɪ/ as in Ima & In · Honeybees Unit 4',
      soundMl: '"ഇ" ശബ്ദം — Ima (ഇമ), Igloo (ഇഗ്ലൂ), In (ഉള്ളിൽ)',
      word: 'Igloo',
      wordMl: 'മഞ്ഞുവീട് / ഇമ (Ima)',
      wordHelper: 'Unit 4: Ima from Team Rain',
      moreWords: [
        { text: 'Ima', ml: 'ഇമ' },
        { text: 'In', ml: 'ഉള്ളിൽ' },
        { text: 'Is', ml: 'ആണ്' },
      ],
      motif: 'igloo',
    },
    {
      char: 'K',
      traceDisplay: 'K k',
      group: 'consonant',
      soundCue: '/k/ as in Kite & Kind · Honeybees Units 4 & 5',
      soundMl: '"ക്" ശബ്ദം — Kite (പട്ടം), Kind (ദയയുള്ള)',
      word: 'Kite',
      wordMl: 'പട്ടം',
      wordHelper: 'Fun outdoor play word',
      moreWords: [
        { text: 'Kind', ml: 'ദയയുള്ള' },
        { text: 'Kitten', ml: 'പൂച്ചക്കുട്ടി' },
        { text: 'Key', ml: 'താക്കോൽ' },
      ],
      motif: 'kite',
    },
    {
      char: 'M',
      traceDisplay: 'M m',
      group: 'consonant',
      soundCue: '/m/ as in Meow, Mothy & Mouse · Honeybees Units 1 & 3',
      soundMl: '"മ്" ശബ്ദം — Meow (മ്യാവൂ), Mothy (മോത്തി), Mouse (എലി)',
      word: 'Mango',
      wordMl: 'മാമ്പഴം / മ്യാവൂ (Meow)',
      wordHelper: 'Unit 3: Meow & Mothy',
      moreWords: [
        { text: 'Meow', ml: 'മ്യാവൂ' },
        { text: 'Mothy', ml: 'മോത്തി' },
        { text: 'Mouse', ml: 'എലി' },
      ],
      motif: 'mango',
    },
    {
      char: 'O',
      traceDisplay: 'O o',
      group: 'vowel',
      soundCue: 'Vowel /ɒ/ as in Owl, On & Officer · Honeybees Unit 1',
      soundMl: '"ഒ" / "ഓ" ശബ്ദം — Owl (മൂങ്ങ), Officer (ഉദ്യോഗസ്ഥൻ)',
      word: 'Owl',
      wordMl: 'മൂങ്ങ',
      wordHelper: 'Unit 1: Traffic Police Officer',
      moreWords: [
        { text: 'Officer', ml: 'ഉദ്യോഗസ്ഥൻ' },
        { text: 'On', ml: 'മുകളിൽ' },
        { text: 'One', ml: 'ഒന്ന്' },
      ],
      motif: 'owl',
    },
    {
      char: 'P',
      traceDisplay: 'P p',
      group: 'consonant',
      soundCue: '/p/ as in Polly, Parrot & Park · Honeybees Units 2 & 5',
      soundMl: '"പ്" ശബ്ദം — Parrot (തത്ത), Polly (പോളി), Park (പാർക്ക്)',
      word: 'Parrot',
      wordMl: 'തത്ത (പോളി)',
      wordHelper: 'Unit 2: Polly the green parrot',
      moreWords: [
        { text: 'Polly', ml: 'പോളി' },
        { text: 'Park', ml: 'പാർക്ക്' },
        { text: 'Pond', ml: 'കുളം' },
      ],
      motif: 'parrot',
    },
    {
      char: 'R',
      traceDisplay: 'R r',
      group: 'consonant',
      soundCue: '/r/ as in Rain, Robo & Red · Honeybees Units 1, 4 & 5',
      soundMl: '"ർ" ശബ്ദം — Rain (മഴ), Robo (റോബോ), Red (ചുവപ്പ്)',
      word: 'Rain',
      wordMl: 'മഴ (Team Rain)',
      wordHelper: 'Unit 4 Team Rain & Unit 5 Robo',
      moreWords: [
        { text: 'Robo', ml: 'റോബോ' },
        { text: 'Red', ml: 'ചുവപ്പ്' },
        { text: 'Rabbit', ml: 'മുയൽ' },
      ],
      motif: 'rain',
    },
    {
      char: 'S',
      traceDisplay: 'S s',
      group: 'consonant',
      soundCue: '/s/ as in Stop, Small & Sorry · Honeybees Units 1 & 5',
      soundMl: '"സ്" ശബ്ദം — Sun (സൂര്യൻ), Stop (നിൽക്കൂ), Small (ചെറിയ)',
      word: 'Sun',
      wordMl: 'സൂര്യൻ',
      wordHelper: 'Unit 1: Stop, Sorry & Small car',
      moreWords: [
        { text: 'Stop', ml: 'നിൽക്കൂ' },
        { text: 'Small', ml: 'ചെറുത്' },
        { text: 'Sorry', ml: 'ക്ഷമിക്കണം' },
      ],
      motif: 'sun',
    },
    {
      char: 'T',
      traceDisplay: 'T t',
      group: 'consonant',
      soundCue: '/t/ as in Toot, Tree & Team · Honeybees Units 1, 2 & 4',
      soundMl: '"ട്" ശബ്ദം — Tree (മരം), Toot (ടൂട്ട്), Team (ടീം)',
      word: 'Tree',
      wordMl: 'മരം',
      wordHelper: 'Unit 1 Toot & Unit 2 Green Tree',
      moreWords: [
        { text: 'Toot', ml: 'ടൂട്ട് ശബ്ദം' },
        { text: 'Team', ml: 'ടീം' },
        { text: 'Toy', ml: 'കളിപ്പാട്ടം' },
      ],
      motif: 'tree',
    },
    {
      char: 'U',
      traceDisplay: 'U u',
      group: 'vowel',
      soundCue: 'Short /ʌ/ as in Umbrella & Up · Honeybees Unit 4',
      soundMl: '"അ" ശബ്ദം — Umbrella (കുട), Up (മുകളിൽ), Under (താഴെ)',
      word: 'Umbrella',
      wordMl: 'കുട',
      wordHelper: 'Unit 4: Team Rain rainy day',
      moreWords: [
        { text: 'Up', ml: 'മുകളിൽ' },
        { text: 'Under', ml: 'താഴെ' },
        { text: 'Us', ml: 'നമ്മൾ' },
      ],
      motif: 'rain',
    },
  ],
  scenes: [
    {
      id: 'en-classroom',
      title: 'Unit 1 & 5 · Beehive Classroom & Toys',
      titleMl: 'Unit 1 & 5: ബീഹൈവ് ക്ലാസ് മുറിയും വാക്കുകളും',
      image: SUBJECT_IMAGES.englishClassroom,
      hotspots: [
        {
          id: 'board',
          x: 24,
          y: 28,
          word: 'Traffic Rules',
          wordMl: 'ട്രാഫിക് നിയമങ്ങൾ',
          sentence: 'The blue bus and red car follow traffic rules safely.',
          sentenceMl: 'നീല ബസ്സും ചുവന്ന കാറും ട്രാഫിക് നിയമങ്ങൾ സുരക്ഷിതമായി പാലിക്കുന്നു.',
        },
        {
          id: 'book',
          x: 42,
          y: 66,
          word: 'Honeybees Book',
          wordMl: 'ഹണീബീസ് പുസ്തകം',
          sentence: 'I read Samagra Class 1 stories in my Honeybees reader.',
          sentenceMl: 'സമഗ്ര ഒന്നാം ക്ലാസ് ഹണീബീസ് പുസ്തകത്തിലെ കഥകൾ ഞാൻ വായിക്കുന്നു.',
        },
        {
          id: 'apple',
          x: 22,
          y: 62,
          word: 'Red Apple',
          wordMl: 'ചുവന്ന ആപ്പിൾ',
          sentence: 'Red is the colour of the small car and a sweet apple.',
          sentenceMl: 'ചെറിയ കാറിന്റെയും മധുരമുള്ള ആപ്പിളിന്റെയും നിറം ചുവപ്പാണ്.',
        },
        {
          id: 'bag',
          x: 78,
          y: 74,
          word: 'School Bag',
          wordMl: 'സ്കൂൾ ബാഗ്',
          sentence: 'This is my blue school bag. That is my toy robot!',
          sentenceMl: 'ഇത് (This) എന്റെ നീല ബാഗാണ്. അത് (That) എന്റെ റോബോട്ട് ആണ്!',
        },
        {
          id: 'window',
          x: 80,
          y: 26,
          word: 'Rainy Window',
          wordMl: 'ജനാലയും മഴയും',
          sentence: 'Team Rain looks outside and smiles at the falling raindrops.',
          sentenceMl: 'ടീം റെയിൻ ജനാലയിലൂടെ പുറത്തേക്ക് നോക്കി മഴത്തുള്ളികളെ കണ്ട് ചിരിക്കുന്നു.',
        },
        {
          id: 'desk',
          x: 56,
          y: 74,
          word: 'Beehive Desk',
          wordMl: 'മേശ (ഡെസ്ക്)',
          sentence: 'I draw buses, parrots, and Robo on my Beehive workbook.',
          sentenceMl: 'എന്റെ ബീഹൈവ് വർക്ക്ബുക്കിൽ ഞാൻ ബസ്സും തത്തയും റോബോയെയും വരയ്ക്കുന്നു.',
        },
      ],
    },
    {
      id: 'en-garden',
      title: 'Unit 2 & 3 · Back to Green & Friends',
      titleMl: 'Unit 2 & 3: പച്ചപ്പിലേക്കും കൂട്ടുകാരും',
      image: SUBJECT_IMAGES.englishHero,
      hotspots: [
        {
          id: 'tree',
          x: 20,
          y: 26,
          word: 'Green Tree',
          wordMl: 'പച്ചമരം',
          sentence: 'Polly the green parrot sits on the shady green tree.',
          sentenceMl: 'പച്ചത്തത്തയായ പോളി തണലുള്ള പച്ചമരത്തിൽ ഇരിക്കുന്നു.',
        },
        {
          id: 'book',
          x: 48,
          y: 66,
          word: 'Read & Rejoice',
          wordMl: 'കഥാവായന (Read & Rejoice)',
          sentence: 'Friends read the story of Mothy, the baby elephant.',
          sentenceMl: 'കൂട്ടുകാർ മോത്തി കുഞ്ഞാനയുടെ കഥ സന്തോഷത്തോടെ വായിക്കുന്നു.',
        },
        {
          id: 'kite',
          x: 76,
          y: 22,
          word: 'Park Sky',
          wordMl: 'പാർക്കും ആകാശവും',
          sentence: 'Zia and Robo take their friend on a joyful trip to the park.',
          sentenceMl: 'സിയയും റോബോയും കൂട്ടുകാരനോടൊപ്പം പാർക്കിൽ കളിക്കാൻ പോകുന്നു.',
        },
        {
          id: 'puppy',
          x: 74,
          y: 74,
          word: 'Pet Friends',
          wordMl: 'ഓമനമൃഗങ്ങൾ',
          sentence: 'Cats say Meow, hens say Cluck, and puppies bark happily.',
          sentenceMl: 'പൂച്ച മ്യാവൂ എന്നും കോഴി കൊക്കരക്കോ എന്നും നായ്ക്കുട്ടി കുരയ്ക്കുകയും ചെയ്യുന്നു.',
        },
        {
          id: 'sun',
          x: 56,
          y: 18,
          word: 'Sunny Morning',
          wordMl: 'പ്രഭാത സൂര്യൻ',
          sentence: 'It is a bright sunny morning on the busy road!',
          sentenceMl: 'റോഡിൽ നല്ല തെളിഞ്ഞ പ്രഭാത സൂര്യൻ ഉദിച്ചുനിൽക്കുന്നു!',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'eq1',
      mode: 'word',
      difficulty: 'beginner',
      prompt: 'Unit 1 (Honk, Honk... Toot, Toot...): What sound does the small red car make?',
      promptMl: 'Unit 1 പാഠത്തിൽ ചെറിയ ചുവന്ന കാർ (Red Car) എന്ത് ശബ്ദമാണ് ഉണ്ടാക്കുന്നത്?',
      spoken: 'What sound does the small red car make?',
      motif: 'ball',
      answer: 'Toot, toot!',
      choices: ['Toot, toot!', 'Honk, honk!', 'Meow, meow!', 'Moo, moo!'],
    },
    {
      id: 'eq2',
      mode: 'word',
      difficulty: 'beginner',
      prompt: 'Unit 2 (Back to Green): Who is Polly?',
      promptMl: 'Unit 2 (Back to Green) പാഠത്തിലെ പോളി (Polly) ആരാണ്?',
      spoken: 'In Back to Green, who is Polly?',
      motif: 'parrot',
      answer: 'Green Parrot',
      choices: ['Green Parrot', 'Baby Elephant', 'Traffic Police', 'Robot'],
    },
    {
      id: 'eq3',
      mode: 'word',
      difficulty: 'beginner',
      prompt: 'Unit 3 (Meow): Which animal says "Meow... Meow..."?',
      promptMl: 'Unit 3 (Meow) പാഠത്തിൽ "മ്യാവൂ... മ്യാവൂ..." എന്ന് കരയുന്നത് ആരാണ്?',
      spoken: 'Which animal says Meow, Meow?',
      motif: 'cat',
      answer: 'Cat',
      choices: ['Cat', 'Elephant', 'Duck', 'Hen'],
    },
    {
      id: 'eq4',
      mode: 'word',
      difficulty: 'beginner',
      prompt: 'Unit 4 (The Team Rain): What do Rithu, Ima, Ami, and Nilu love playing in?',
      promptMl: 'Unit 4 (The Team Rain) പാഠത്തിൽ കൂട്ടുകാർ എവിടെ കളിക്കാനാണ് ഇഷ്ടപ്പെടുന്നത്?',
      spoken: 'What do Rithu, Ima, Ami, and Nilu love playing in?',
      motif: 'rain',
      answer: 'Rain',
      choices: ['Rain', 'Traffic', 'Snow', 'Classroom'],
    },
    {
      id: 'eq5',
      mode: 'word',
      difficulty: 'reader',
      prompt: 'Unit 5 (Robo the Robot): What is the opposite of "Big"?',
      promptMl: 'Unit 5 (Robo the Robot) പാഠത്തിൽ "Big" (വലുത്) എന്നതിന്റെ വിപരീത പദം ഏതാണ്?',
      spoken: 'What is the opposite of Big?',
      motif: 'elephant',
      answer: 'Small',
      choices: ['Small', 'Blue', 'Green', 'Fast'],
    },
    {
      id: 'eq6',
      mode: 'letter',
      difficulty: 'beginner',
      prompt: 'Which letter starts "Polly", "Parrot", and "Park"?',
      promptMl: '"Polly" (പോളി), "Parrot" (തത്ത), "Park" (പാർക്ക്) എന്നിവ തുടങ്ങുന്ന അക്ഷരം ഏതാണ്?',
      spoken: 'Which letter starts Polly, Parrot, and Park?',
      motif: 'parrot',
      answer: 'P',
      choices: ['P', 'B', 'C', 'R'],
    },
    {
      id: 'eq7',
      mode: 'letter',
      difficulty: 'beginner',
      prompt: 'Which letter starts "Robo", "Rain", and "Red"?',
      promptMl: '"Robo" (റോബോ), "Rain" (മഴ), "Red" (ചുവപ്പ്) എന്നിവ തുടങ്ങുന്ന അക്ഷരം ഏതാണ്?',
      spoken: 'Which letter starts Robo, Rain, and Red?',
      motif: 'rain',
      answer: 'R',
      choices: ['R', 'S', 'T', 'M'],
    },
    {
      id: 'eq8',
      mode: 'letter',
      difficulty: 'reader',
      prompt: 'Which letter starts "Meow", "Mothy", and "Mouse"?',
      promptMl: '"Meow" (മ്യാവൂ), "Mothy" (മോത്തി), "Mouse" (എലി) എന്നിവ തുടങ്ങുന്ന അക്ഷരം ഏതാണ്?',
      spoken: 'Which letter starts Meow, Mothy, and Mouse?',
      motif: 'elephant',
      answer: 'M',
      choices: ['M', 'H', 'C', 'T'],
    },
  ],
};

// ============================================================================
// NCERT CLASS 1 HINDI — SARANGI (सारंगी)
// इकाइयाँ 1–5: परिवार, जीव-जगत, हमारा खान-पान, त्योहार और मेले, हरी-भरी दुनिया
// ============================================================================
export const HINDI_CURRICULUM: LanguageCurriculum = {
  id: 'hindi',
  speechLang: 'hi-IN',
  fontClass: 'font-hi',
  heroKicker: 'Class 1 Foundation Hindi · सारंगी (സമഗ്ര കേരളത്തിൽ ഹിന്ദി 5-ാം ക്ലാസ് മുതലാണ്)',
  heroTitle: 'सारंगी: कहानियाँ, कविताएँ और अक्षर',
  heroTitleMl: 'ഒന്നാം ക്ലാസ് ഹിന്ദി (അടിസ്ഥാന പാഠങ്ങൾ)',
  heroSubtitle:
    'Samagra Kerala SCERT starts Hindi from Class 5, so Class 1 learners enjoy foundational Sarangi stories — मीना का परिवार, चंदा मामा, तीन साथी, आलू की सड़क और हवा!',
  heroSubtitleMl:
    'സമഗ്ര KITE കേരള SCERT സിലബസിൽ ഹിന്ദി 5-ാം ക്ലാസ് മുതലാണ് തുടങ്ങുന്നത്; അതിനാൽ ഒന്നാം ക്ലാസിലെ കുട്ടികൾക്കായി സാരംഗി (Sarangi) അടിസ്ഥാന പാഠങ്ങൾ മലയാളം അർത്ഥത്തോടെ നൽകിയിരിക്കുന്നു.',
  heroImage: SUBJECT_IMAGES.hindiHero,
  heroAlt: 'Warm sunlit Indian village scene with children reading near a pond and lotus flowers',
  heroWelcomeSpoken:
    'एनसीईआरटी कक्षा एक की हिंदी पुस्तक सारंगी में आपका स्वागत है! आइए कहानियाँ पढ़ें और अक्षर सीखें।',
  heroWelcomeMl:
    'NCERT ഒന്നാം ക്ലാസ് ഹിന്ദി പാഠപുസ്തകമായ സാരംഗിയിലേക്ക് സ്വാഗതം! നമുക്ക് കഥകൾ വായിക്കാം, കവിതകൾ പാടാം, അക്ഷരങ്ങൾ എഴുതി പഠിക്കാം.',
  previewLetters: ['अ', 'म', 'ह'],
  previewWords: 'आलू · मीना · हाथी',
  previewWordsMl: 'ഉരുളക്കിഴങ്ങ് · മീന · ആന',
  storyPortalImage: SUBJECT_IMAGES.hindiHero,
  worldPortalImage: SUBJECT_IMAGES.hindiGarden,
  sectionGuidesMl: {
    stories: 'NCERT സാരംഗി (Sarangi) പാഠപുസ്തകത്തിലെ 5 പ്രധാന പാഠങ്ങളും കവിതകളും! ഓരോ ഹിന്ദി വാക്കിലും തൊട്ടാൽ ഉച്ചാരണവും മലയാളം അർത്ഥവും കാണാം.',
    letters: 'സാരംഗി പാഠങ്ങളിലെ വാക്കുകളിലൂടെ ഹിന്ദി അക്ഷരങ്ങൾ (സ്വരങ്ങളും വ്യഞ്ജനങ്ങളും) മലയാളം അർത്ഥത്തോടെ എഴുതി പഠിക്കാം.',
    world: 'സാരംഗി (इकाई 3) "मेरा गाँव", "रसोई" ചിത്രങ്ങളിൽ തൊട്ട് ഹിന്ദി വാക്കുകളും ചെറിയ വാക്യങ്ങളും പഠിക്കാം.',
    game: 'സാരംഗി കഥകളിലെ ചോദ്യങ്ങൾക്കും ഹിന്ദി അക്ഷരങ്ങൾക്കും ശരിയുത്തരം കണ്ടെത്തി നക്ഷത്രങ്ങൾ നേടൂ!',
  },
  labels: {
    home: 'होम',
    stories: 'सारंगी पाठ और कविताएँ',
    storiesMl: 'സാരംഗി പാഠങ്ങളും കവിതകളും',
    letters: 'वर्णमाला और अक्षर गीत',
    lettersMl: 'ഹിന്ദി അക്ഷരമാലയും എഴുത്തും',
    world: 'चित्र पठन (मेरा गाँव)',
    worldMl: 'ചിത്രവായന (എന്റെ ഗ്രാമം)',
    game: 'सारंगी शब्द खेल',
    gameMl: 'സാരംഗി വാക്കുകളി',
    readStoryCta: 'सारंगी पढ़ें',
    listen: 'सुनें',
    listening: 'सुन रहे हैं...',
    castToTv: 'टीवी पर देखें',
    castingActive: 'टीवी चालू है',
    chooseToday: 'NCERT कक्षा 1 सारंगी से आज क्या सीखें?',
    chooseTodayMl: 'സാരംഗി പാഠപുസ്തകത്തിൽ നിന്ന് ഇന്ന് എന്ത് പഠിക്കാം?',
    storiesDesc: 'मीना का परिवार, चंदा मामा दूर के, तीन साथी, आलू की सड़क और हवा।',
    storiesDescMl: 'സാരംഗിയിലെ 5 പ്രധാന കഥകളും കവിതകളും മലയാളം അർത്ഥത്തോടെ വായിക്കാം.',
    lettersDesc: 'सारंगी के शब्दों के साथ स्वर और व्यंजन सुनें और उँगली से लिखें।',
    lettersDescMl: 'സാരംഗി പാഠങ്ങളിലെ വാക്കുകളിലൂടെ ഹിന്ദി അക്ഷരങ്ങൾ എഴുതി പഠിക്കാം.',
    worldDesc: 'मेरा गाँव और रसोई के चित्र छूकर नए हिन्दी शब्द और वाक्य सीखें।',
    worldDescMl: 'എന്റെ ഗ്രാമവും അടുക്കളയും — ചിത്രങ്ങളിൽ തൊട്ട് ഹിന്ദി വാക്കുകൾ അറിയാം.',
    gameBannerTitle: 'सारंगी कहानी और अक्षर खेल खेलें!',
    gameBannerTitleMl: 'സാരംഗി ക്വിസും അക്ഷരക്കളിയും കളിക്കാം!',
    gameBannerDesc: 'पाठ 1 से 17 के शब्द, मिठाई और अक्षर पहचानें और चमकीले तारे जीतें।',
    gameBannerDescMl: 'സാരംഗി പാഠങ്ങളിലെ വാക്കുകളും ആദ്യ അക്ഷരവും കണ്ടെത്തി നക്ഷത്രങ്ങൾ നേടൂ!',
    startGame: 'खेल शुरू करें',
    all: 'सभी अक्षर',
    vowels: 'स्वर (अ–ऊ)',
    consonants: 'व्यंजन (क–ह)',
    traceHeading: 'अक्षर लिखने का अभ्यास',
    traceHeadingMl: 'അക്ഷരം എഴുതി പഠിക്കാം',
    traceHint: 'उँगली या माउस से अक्षर के ऊपर लिखें',
    traceHintMl: 'വിരൽകൊണ്ടോ മൗസ് കൊണ്ടോ അക്ഷരത്തിന് മുകളിലൂടെ വരയ്ക്കൂ',
    showGuide: 'निशान दिखें',
    hideGuide: 'निशान छिपाएँ',
    clear: 'मिटाएँ',
    iTracedIt: 'मैंने लिख लिया!',
    wellTraced: 'बहुत सुंदर लिखा!',
    practicedBadge: 'अभ्यास पूरा हुआ!',
    moreWords: 'सारंगी के और शब्द',
    pageLabel: 'पृष्ठ',
    storyQuestion: 'पाठ प्रश्न',
    prev: 'पीछे',
    next: 'आगे',
    questionBtn: 'प्रश्न',
    nextStory: 'अगला पाठ',
    tapWordHint: 'किसी भी शब्द पर छूकर सुनें और मलयालम अर्थ देखें।',
    tapWordHintMl: 'മുകളിലെ ഏത് ഹിന്ദി വാക്കിലും തൊട്ടാൽ ഉച്ചാരണവും മലയാളം അർത്ഥവും കാണാം.',
    again: 'फिर सुनें',
    rainOn: 'हवा/बारिश की आवाज़',
    rainOff: 'आवाज़ बंद करें',
    praise: 'शाबाश! बिल्कुल सही उत्तर!',
    praiseMl: 'മിടുക്കൻ / മിടുക്കി! ശരിയുത്തരം!',
    praiseSpoken: 'शाबाश! बिल्कुल सही उत्तर!',
    tryAgain: 'अच्छी कोशिश! एक बार फिर से पढ़ें।',
    tryAgainMl: 'സാരമില്ല! ഒന്നുകൂടി വായിച്ച് ശ്രമിക്കൂ.',
    tryAgainSpoken: 'अच्छी कोशिश! एक बार फिर से कोशिश करें।',
    exploreMode: 'चित्र देखें',
    findMode: 'खोजो खेल',
    findPrompt: (w) => `चित्र में "${w}" कहाँ है? छूकर दिखाएँ!`,
    findPromptMl: (w, ml) => `"${w}" (${ml}) എവിടെയാണ്? ചിത്രത്തിൽ തൊട്ട് കണ്ടെത്തൂ!`,
    findSpoken: (w) => `चित्र में ${w} खोजिए!`,
    foundPraise: (w) => `वाह! आपने ${w} ढूँढ लिया!`,
    wrongSpot: (tapped, target) => `यह ${tapped} है। ${target} को ढूँढिए!`,
    sceneWordsHeading: 'चित्र के शब्द',
    wordMode: 'कहानी और शब्द',
    letterMode: 'पहला अक्षर',
    listenQuestion: 'प्रश्न सुनें',
    nextQuestion: 'अगला प्रश्न',
    starEarned: 'शाबाश! आपको एक तारा मिला!',
  },
  stories: [
    {
      id: 'hi-meena',
      unitLabel: 'इकाई 1 · पाठ 1 (परिवार)',
      title: 'मीना का परिवार',
      titleMl: 'മീനയുടെ കുടുംബം (പാഠം 1)',
      titleHelper: 'Meena’s Family',
      image: SUBJECT_IMAGES.hindiHero,
      imageAlt: 'Happy joint Indian family together in a sunny village courtyard',
      pages: [
        {
          lines: [
            {
              text: 'मीना के परिवार में सात लोग हैं।',
              ml: 'മീനയുടെ കുടുംബത്തിൽ ഏഴ് പേരുണ്ട്.',
              tr: 'Meena ke parivaar mein saat log hain.',
              en: 'There are seven people in Meena’s family.',
              words: [
                { text: 'मीना', ml: 'മീന', tr: 'Meena', en: 'Meena' },
                { text: 'के', ml: 'യുടെ', tr: 'ke', en: 'of' },
                { text: 'परिवार', ml: 'കുടുംബം', tr: 'parivaar', en: 'family' },
                { text: 'में', ml: 'ൽ', tr: 'mein', en: 'in' },
                { text: 'सात', ml: 'ഏഴ് (7)', tr: 'saat', en: 'seven' },
                { text: 'लोग', ml: 'ആളുകൾ', tr: 'log', en: 'people' },
                { text: 'हैं।', ml: 'ഉണ്ട്', tr: 'hain', en: 'are' },
              ],
            },
            {
              text: 'दादा, दादी, माता, पिता और चाचा साथ रहते हैं।',
              ml: 'മുത്തച്ഛൻ, മുത്തശ്ശി, അമ്മ, അച്ഛൻ, ഇളയച്ഛൻ എന്നിവർ ഒരുമിച്ച് താമസിക്കുന്നു.',
              tr: 'Dada, dadi, mata, pita aur chacha saath rahte hain.',
              en: 'Grandpa, grandma, mother, father and uncle live together.',
              words: [
                { text: 'दादा,', ml: 'മുത്തച്ഛൻ', tr: 'dada', en: 'grandpa' },
                { text: 'दादी,', ml: 'മുത്തശ്ശി', tr: 'dadi', en: 'grandma' },
                { text: 'माता,', ml: 'അമ്മ', tr: 'mata', en: 'mother' },
                { text: 'पिता', ml: 'അച്ഛൻ', tr: 'pita', en: 'father' },
                { text: 'और', ml: 'പിന്നെ', tr: 'aur', en: 'and' },
                { text: 'चाचा', ml: 'ഇളയച്ഛൻ', tr: 'chacha', en: 'uncle' },
                { text: 'साथ', ml: 'ഒരുമിച്ച്', tr: 'saath', en: 'together' },
                { text: 'रहते', ml: 'താമസിക്കുന്നു', tr: 'rahte', en: 'live' },
                { text: 'हैं।', ml: 'ആണ്', tr: 'hain', en: 'are' },
              ],
            },
          ],
        },
        {
          lines: [
            {
              text: 'मीना का छोटा भाई दिवाकर तीन साल का है।',
              ml: 'മീനയുടെ കുഞ്ഞനുജൻ ദിവാകറിന് മൂന്ന് വയസ്സാണ്.',
              tr: 'Meena ka chhota bhai Diwakar teen saal ka hai.',
              en: 'Meena’s little brother Diwakar is three years old.',
              words: [
                { text: 'मीना', ml: 'മീന', tr: 'Meena', en: 'Meena' },
                { text: 'का', ml: 'യുടെ', tr: 'ka', en: 'of' },
                { text: 'छोटा', ml: 'ചെറിയ', tr: 'chhota', en: 'little' },
                { text: 'भाई', ml: 'സഹോദരൻ', tr: 'bhai', en: 'brother' },
                { text: 'दिवाकर', ml: 'ദിവാകർ', tr: 'Diwakar', en: 'Diwakar' },
                { text: 'तीन', ml: 'മൂന്ന് (3)', tr: 'teen', en: 'three' },
                { text: 'साल', ml: 'വയസ്സ് / വർഷം', tr: 'saal', en: 'years' },
                { text: 'का', ml: 'ഉള്ള', tr: 'ka', en: 'of' },
                { text: 'है।', ml: 'ആണ്', tr: 'hai', en: 'is' },
              ],
            },
            {
              text: 'वह बहुत नटखट और चुलबुला है।',
              ml: 'അവൻ വളരെ കുസൃതിക്കാരനും ചുറുചുറുക്കുള്ളവനുമാണ്.',
              tr: 'Wah bahut natkhat aur chulbula hai.',
              en: 'He is very naughty and playful.',
              words: [
                { text: 'वह', ml: 'അവൻ', tr: 'wah', en: 'he' },
                { text: 'बहुत', ml: 'വളരെ', tr: 'bahut', en: 'very' },
                { text: 'नटखट', ml: 'കുസൃതിക്കാരൻ', tr: 'natkhat', en: 'naughty' },
                { text: 'और', ml: 'ഒപ്പം', tr: 'aur', en: 'and' },
                { text: 'चुलबुला', ml: 'ചുറുചുറുക്കുള്ളവൻ', tr: 'chulbula', en: 'playful' },
                { text: 'है।', ml: 'ആണ്', tr: 'hai', en: 'is' },
              ],
            },
          ],
        },
      ],
      question: {
        prompt: 'मीना के परिवार में कितने लोग हैं?',
        promptMl: 'മീനയുടെ കുടുംബത്തിൽ ആകെ എത്ര പേരുണ്ട്?',
        promptHelper: 'How many people are in Meena’s family?',
        spoken: 'मीना के परिवार में कितने लोग हैं?',
        answer: 'सात लोग',
        options: [
          { text: 'सात लोग', ml: 'ഏഴ് പേർ (7)', helper: 'Seven people' },
          { text: 'तीन लोग', ml: 'മൂന്ന് പേർ (3)', helper: 'Three people' },
          { text: 'दो लोग', ml: 'രണ്ട് പേർ (2)', helper: 'Two people' },
        ],
      },
    },
    {
      id: 'hi-chanda',
      unitLabel: 'इकाई 1 · कविता (परिवार)',
      title: 'चंदा मामा दूर के',
      titleMl: 'ദൂരെയുള്ള അമ്പിളിമാമൻ (കവിത)',
      titleHelper: 'Uncle Moon Far Away',
      image: SUBJECT_IMAGES.hindiGarden,
      imageAlt: 'Bright starry night sky and peaceful garden',
      pages: [
        {
          lines: [
            {
              text: 'चंदा मामा दूर के, पुए पकाएँ बूर के।',
              ml: 'ദൂരെയുള്ള അമ്പിളിമാമൻ മധുരമുള്ള അപ്പം (പുഎ) ചുടുന്നു.',
              tr: 'Chanda mama door ke, puye pakaayein boor ke.',
              en: 'Uncle Moon far away cooks sweet pancakes.',
              words: [
                { text: 'चंदा', ml: 'ചന്ദ്രൻ / അമ്പിളി', tr: 'chanda', en: 'moon' },
                { text: 'मामा', ml: 'അമ്മാവൻ', tr: 'mama', en: 'uncle' },
                { text: 'दूर', ml: 'ദൂരെ', tr: 'door', en: 'far' },
                { text: 'के,', ml: 'ഉള്ള', tr: 'ke', en: 'of' },
                { text: 'पुए', ml: 'മധുര അപ്പം', tr: 'puye', en: 'sweet cakes' },
                { text: 'पकाएँ', ml: 'ഉണ്ടാക്കുന്നു', tr: 'pakaayein', en: 'cooks' },
                { text: 'बूर', ml: 'പഞ്ചസാരപ്പൊടി', tr: 'boor', en: 'sugar' },
                { text: 'के।', ml: 'കൊണ്ടുള്ള', tr: 'ke', en: 'of' },
              ],
            },
            {
              text: 'आप खाएँ थाली में, मुन्ने को दें प्याली में।',
              ml: 'അമ്പിളിമാമൻ വലിയ തളികയിൽ കഴിക്കുന്നു, വാവയ്ക്ക് ചെറിയ കിണ്ണത്തിൽ കൊടുക്കുന്നു.',
              tr: 'Aap khaayein thaali mein, munne ko dein pyaali mein.',
              en: 'He eats on a plate and gives baby in a little bowl.',
              words: [
                { text: 'आप', ml: 'അങ്ങ് / മാമൻ', tr: 'aap', en: 'you' },
                { text: 'खाएँ', ml: 'കഴിക്കുന്നു', tr: 'khaayein', en: 'eat' },
                { text: 'थाली', ml: 'തളിക / പ്ലേറ്റ്', tr: 'thaali', en: 'plate' },
                { text: 'में,', ml: 'ൽ', tr: 'mein', en: 'in' },
                { text: 'मुन्ने', ml: 'കുഞ്ഞുവാവ', tr: 'munne', en: 'little baby' },
                { text: 'को', ml: 'ക്ക്', tr: 'ko', en: 'to' },
                { text: 'दें', ml: 'കൊടുക്കൂ', tr: 'dein', en: 'give' },
                { text: 'प्याली', ml: 'ചെറിയ കിണ്ണം', tr: 'pyaali', en: 'small bowl' },
                { text: 'में।', ml: 'ൽ', tr: 'mein', en: 'in' },
              ],
            },
          ],
        },
        {
          lines: [
            {
              text: 'प्याली गई टूट, मुन्ना गया रूठ।',
              ml: 'ചെറിയ കിണ്ണം പൊട്ടിപ്പോയി, കുഞ്ഞുവാവ പിണങ്ങിപ്പോയി!',
              tr: 'Pyaali gayi toot, munna gaya rooth.',
              en: 'The little bowl broke and baby got upset.',
              words: [
                { text: 'प्याली', ml: 'കിണ്ണം', tr: 'pyaali', en: 'bowl' },
                { text: 'गई', ml: 'പോയി', tr: 'gayi', en: 'went' },
                { text: 'टूट,', ml: 'പൊട്ടി', tr: 'toot', en: 'broken' },
                { text: 'मुन्ना', ml: 'കുഞ്ഞുവാവ', tr: 'munna', en: 'baby' },
                { text: 'गया', ml: 'പോയി', tr: 'gaya', en: 'got' },
                { text: 'रूठ।', ml: 'പിണങ്ങി', tr: 'rooth', en: 'upset' },
              ],
            },
            {
              text: 'लाएँगे नई प्यालियाँ, बजा-बजा के तालियाँ।',
              ml: 'കൈയടിച്ച് പാടി നമ്മൾ പുതിയ കിണ്ണങ്ങൾ കൊണ്ടുവരാം!',
              tr: 'Laayenge nayi pyaaliyaan, baja-baja ke taaliyaan.',
              en: 'We will bring new bowls clapping our hands.',
              words: [
                { text: 'लाएँगे', ml: 'കൊണ്ടുവരാം', tr: 'laayenge', en: 'will bring' },
                { text: 'नई', ml: 'പുതിയ', tr: 'nayi', en: 'new' },
                { text: 'प्यालियाँ,', ml: 'കിണ്ണങ്ങൾ', tr: 'pyaaliyaan', en: 'bowls' },
                { text: 'बजा-बजा', ml: 'അടിച്ചടിച്ച്', tr: 'baja-baja', en: 'clapping' },
                { text: 'के', ml: 'കൊണ്ട്', tr: 'ke', en: 'with' },
                { text: 'तालियाँ।', ml: 'കൈയടി', tr: 'taaliyaan', en: 'claps' },
              ],
            },
          ],
        },
      ],
      question: {
        prompt: 'प्याली टूटने पर कौन रूठ गया?',
        promptMl: 'ചെറിയ കിണ്ണം (प्याली) പൊട്ടിയപ്പോൾ ആരാണ് പിണങ്ങിയത്?',
        promptHelper: 'Who got upset when the bowl broke?',
        spoken: 'प्याली टूटने पर कौन रूठ गया?',
        answer: 'मुन्ना',
        options: [
          { text: 'मुन्ना', ml: 'കുഞ്ഞുവാവ (മുന്ന)', helper: 'Baby (Munna)' },
          { text: 'हाथी', ml: 'ആന', helper: 'Elephant' },
          { text: 'भालू', ml: 'കരടി', helper: 'Bear' },
        ],
      },
    },
    {
      id: 'hi-teen-sathi',
      unitLabel: 'इकाई 2 · पाठ 6 (जीव-जगत)',
      title: 'तीन साथी',
      titleMl: 'മൂന്ന് കൂട്ടുകാർ (പാഠം 6)',
      titleHelper: 'Three Friends',
      image: SUBJECT_IMAGES.hindiHero,
      imageAlt: 'Forest pond with trees where elephant, goat and baby bird became friends',
      pages: [
        {
          lines: [
            {
              text: 'एक था हाथी, एक थी बकरी।',
              ml: 'ഒരു ആനയും ഒരു ആടും ഉണ്ടായിരുന്നു.',
              tr: 'Ek tha haathi, ek thi bakri.',
              en: 'There was an elephant and a goat.',
              words: [
                { text: 'एक', ml: 'ഒരു', tr: 'ek', en: 'one' },
                { text: 'था', ml: 'ഉണ്ടായിരുന്നു', tr: 'tha', en: 'was' },
                { text: 'हाथी,', ml: 'ആന', tr: 'haathi', en: 'elephant' },
                { text: 'थी', ml: 'ഉണ്ടായിരുന്നു', tr: 'thi', en: 'was' },
                { text: 'बकरी।', ml: 'ആട്', tr: 'bakri', en: 'goat' },
              ],
            },
            {
              text: 'हाथी डाली झुकाता और बकरी पत्ते खाती।',
              ml: 'ആന മരക്കൊമ്പ് താഴ്ത്തിക്കൊടുക്കും, ആട് ഇലകൾ തിന്നും.',
              tr: 'Haathi daali jhukaata aur bakri patte khaati.',
              en: 'The elephant bent branches and the goat ate leaves.',
              words: [
                { text: 'हाथी', ml: 'ആന', tr: 'haathi', en: 'elephant' },
                { text: 'डाली', ml: 'മരക്കൊമ്പ്', tr: 'daali', en: 'branch' },
                { text: 'झुकाता', ml: 'താഴ്ത്തിക്കൊടുക്കും', tr: 'jhukaata', en: 'bends' },
                { text: 'और', ml: 'പിന്നെ', tr: 'aur', en: 'and' },
                { text: 'बकरी', ml: 'ആട്', tr: 'bakri', en: 'goat' },
                { text: 'पत्ते', ml: 'ഇലകൾ', tr: 'patte', en: 'leaves' },
                { text: 'खाती।', ml: 'തിന്നും', tr: 'khaati', en: 'eats' },
              ],
            },
          ],
        },
        {
          lines: [
            {
              text: 'पेड़ से चिड़िया का बच्चा तालाब में गिरा।',
              ml: 'മരത്തിൽ നിന്ന് ഒരു കുഞ്ഞിക്കിളി കുളത്തിൽ വീണു.',
              tr: 'Ped se chidiya ka bachcha taalaab mein gira.',
              en: 'A baby bird fell from the tree into the pond.',
              words: [
                { text: 'पेड़', ml: 'മരം', tr: 'ped', en: 'tree' },
                { text: 'से', ml: 'നിന്ന്', tr: 'se', en: 'from' },
                { text: 'चिड़िया', ml: 'കിളി', tr: 'chidiya', en: 'bird' },
                { text: 'का', ml: 'യുടെ', tr: 'ka', en: 'of' },
                { text: 'बच्चा', ml: 'കുഞ്ഞ്', tr: 'bachcha', en: 'baby' },
                { text: 'तालाब', ml: 'കുളം', tr: 'taalaab', en: 'pond' },
                { text: 'में', ml: 'ൽ', tr: 'mein', en: 'into' },
                { text: 'गिरा।', ml: 'വീണു', tr: 'gira', en: 'fell' },
              ],
            },
            {
              text: 'हाथी ने बकरी और चिड़िया के बच्चे को बचाया।',
              ml: 'ആന ആടിനെയും കുഞ്ഞിക്കിളിയെയും വെള്ളത്തിൽ നിന്ന് രക്ഷിച്ചു!',
              tr: 'Haathi ne bakri aur chidiya ke bachche ko bachaaya.',
              en: 'The elephant rescued both the goat and the baby bird.',
              words: [
                { text: 'हाथी', ml: 'ആന', tr: 'haathi', en: 'elephant' },
                { text: 'ने', ml: 'ആണ്', tr: 'ne', en: 'by' },
                { text: 'बकरी', ml: 'ആട്', tr: 'bakri', en: 'goat' },
                { text: 'और', ml: 'ഒപ്പം', tr: 'aur', en: 'and' },
                { text: 'चिड़िया', ml: 'കിളി', tr: 'chidiya', en: 'bird' },
                { text: 'के', ml: 'യുടെ', tr: 'ke', en: 'of' },
                { text: 'बच्चे', ml: 'കുഞ്ഞിനെ', tr: 'bachche', en: 'baby' },
                { text: 'को', ml: 'യെ', tr: 'ko', en: 'to' },
                { text: 'बचाया।', ml: 'രക്ഷിച്ചു', tr: 'bachaaya', en: 'saved' },
              ],
            },
          ],
        },
        {
          lines: [
            {
              text: 'अब तीन साथी साथ रहते और खूब फल खाते।',
              ml: 'ഇപ്പോൾ മൂന്ന് കൂട്ടുകാരും ഒരുമിച്ച് ജീവിച്ച് ധാരാളം പഴങ്ങൾ കഴിക്കുന്നു!',
              tr: 'Ab teen saathi saath rahte aur khoob phal khaate.',
              en: 'Now the three friends live together and eat lots of fruits.',
              words: [
                { text: 'अब', ml: 'ഇപ്പോൾ', tr: 'ab', en: 'now' },
                { text: 'तीन', ml: 'മൂന്ന്', tr: 'teen', en: 'three' },
                { text: 'साथी', ml: 'കൂട്ടുകാർ', tr: 'saathi', en: 'friends' },
                { text: 'साथ', ml: 'ഒരുമിച്ച്', tr: 'saath', en: 'together' },
                { text: 'रहते', ml: 'താമസിക്കുന്നു', tr: 'rahte', en: 'live' },
                { text: 'और', ml: 'ഒപ്പം', tr: 'aur', en: 'and' },
                { text: 'खूब', ml: 'ധാരാളം', tr: 'khoob', en: 'lots of' },
                { text: 'फल', ml: 'പഴങ്ങൾ', tr: 'phal', en: 'fruits' },
                { text: 'खाते।', ml: 'കഴിക്കുന്നു', tr: 'khaate', en: 'eat' },
              ],
            },
          ],
        },
      ],
      question: {
        prompt: 'तालाब से चिड़िया के बच्चे और बकरी को किसने बचाया?',
        promptMl: 'കുളത്തിൽ നിന്ന് കുഞ്ഞിക്കിളിയെയും ആടിനെയും ആരാണ് രക്ഷിച്ചത്?',
        promptHelper: 'Who saved the baby bird and the goat from the pond?',
        spoken: 'तालाब से चिड़िया के बच्चे और बकरी को किसने बचाया?',
        answer: 'हाथी ने',
        options: [
          { text: 'हाथी ने', ml: 'ആന', helper: 'The elephant' },
          { text: 'भालू ने', ml: 'കരടി', helper: 'The bear' },
          { text: 'बंदर ने', ml: 'കുരങ്ങൻ', helper: 'The monkey' },
        ],
      },
    },
    {
      id: 'hi-aaloo',
      unitLabel: 'इकाई 3 · पाठ 9 (हमारा खान-पान)',
      title: 'आलू की सड़क',
      titleMl: 'ഉരുളക്കിഴങ്ങിന്റെ വഴി (പാഠം 9)',
      titleHelper: 'The Potato Road',
      image: SUBJECT_IMAGES.hindiGarden,
      imageAlt: 'Green path under a peepal tree where a bear walked with a sack of potatoes',
      pages: [
        {
          lines: [
            {
              text: 'एक भालू नानी के घर दूर जा रहा था।',
              ml: 'ഒരു കരടി മുത്തശ്ശിയുടെ വീട്ടിലേക്ക് ദൂരയാത്ര പോവുകയായിരുന്നു.',
              tr: 'Ek bhaalu naani ke ghar door ja raha tha.',
              en: 'A bear was going far away to grandma’s house.',
              words: [
                { text: 'एक', ml: 'ഒരു', tr: 'ek', en: 'one' },
                { text: 'भालू', ml: 'കരടി', tr: 'bhaalu', en: 'bear' },
                { text: 'नानी', ml: 'മുത്തശ്ശി (അമ്മൂമ്മ)', tr: 'naani', en: 'grandma' },
                { text: 'के', ml: 'യുടെ', tr: 'ke', en: 'of' },
                { text: 'घर', ml: 'വീട്', tr: 'ghar', en: 'house' },
                { text: 'दूर', ml: 'ദൂരെ', tr: 'door', en: 'far' },
                { text: 'जा', ml: 'പോവുക', tr: 'ja', en: 'going' },
                { text: 'रहा था।', ml: 'ആയിരുന്നു', tr: 'raha tha', en: 'was' },
              ],
            },
            {
              text: 'उसने बोरा-भर आलू पीठ पर रख लिए।',
              ml: 'അവൻ ഒരു ചാക്ക് നിറയെ ഉരുളക്കിഴങ്ങ് മുതുകിൽ എടുത്തുവെച്ചു.',
              tr: 'Usne bora-bhar aaloo peeth par rakh liye.',
              en: 'He put a full sack of potatoes on his back.',
              words: [
                { text: 'उसने', ml: 'അവൻ', tr: 'usne', en: 'he' },
                { text: 'बोरा-भर', ml: 'ചാക്ക് നിറയെ', tr: 'bora-bhar', en: 'full sack' },
                { text: 'आलू', ml: 'ഉരുളക്കിഴങ്ങ്', tr: 'aaloo', en: 'potato' },
                { text: 'पीठ', ml: 'മുതുക്', tr: 'peeth', en: 'back' },
                { text: 'पर', ml: 'മുകളിൽ', tr: 'par', en: 'on' },
                { text: 'रख लिए।', ml: 'വെച്ചു', tr: 'rakh liye', en: 'kept' },
              ],
            },
          ],
        },
        {
          lines: [
            {
              text: 'पर बोरे में तो छेद था!',
              ml: 'പക്ഷേ ആ ചാക്കിൽ ഒരു തുള ഉണ്ടായിരുന്നു!',
              tr: 'Par bore mein to chhed tha!',
              en: 'But there was a hole in the sack!',
              words: [
                { text: 'पर', ml: 'പക്ഷേ', tr: 'par', en: 'but' },
                { text: 'बोरे', ml: 'ചാക്കിൽ', tr: 'bore', en: 'sack' },
                { text: 'में', ml: 'ൽ', tr: 'mein', en: 'in' },
                { text: 'तो', ml: 'ആണല്ലോ', tr: 'to', en: 'indeed' },
                { text: 'छेद', ml: 'തുള / ഓട്ട', tr: 'chhed', en: 'hole' },
                { text: 'था!', ml: 'ഉണ്ടായിരുന്നു', tr: 'tha', en: 'was' },
              ],
            },
            {
              text: 'भालू चला धप्प-धप्प, आलू गिरे टप्प-टप्प!',
              ml: 'കരടി ധപ്പ്-ധപ്പ് എന്ന് നടന്നു, ഉരുളക്കിഴങ്ങുകൾ ടപ്പ്-ടപ്പ് എന്ന് താഴെ വീണു!',
              tr: 'Bhaalu chala dhapp-dhapp, aaloo gire tapp-tapp!',
              en: 'Bear walked thump-thump, potatoes dropped plop-plop!',
              words: [
                { text: 'भालू', ml: 'കരടി', tr: 'bhaalu', en: 'bear' },
                { text: 'चला', ml: 'നടന്നു', tr: 'chala', en: 'walked' },
                { text: 'धप्प-धप्प,', ml: 'ധപ്പ്-ധപ്പ് (നടക്കുന്ന ശബ്ദം)', tr: 'dhapp-dhapp', en: 'thump-thump' },
                { text: 'आलू', ml: 'ഉരുളക്കിഴങ്ങ്', tr: 'aaloo', en: 'potatoes' },
                { text: 'गिरे', ml: 'വീണു', tr: 'gire', en: 'fell' },
                { text: 'टप्प-टप्प!', ml: 'ടപ്പ്-ടപ്പ് (വീഴുന്ന ശബ്ദം)', tr: 'tapp-tapp', en: 'plop-plop' },
              ],
            },
          ],
        },
      ],
      question: {
        prompt: 'भालू ने बोरे में क्या भरा था?',
        promptMl: 'കരടി ചാക്കിൽ എന്താണ് നിറച്ചിരുന്നത്?',
        promptHelper: 'What did the bear fill in his sack?',
        spoken: 'भालू ने बोरे में क्या भरा था?',
        answer: 'आलू',
        options: [
          { text: 'आलू', ml: 'ഉരുളക്കിഴങ്ങ്', helper: 'Potatoes' },
          { text: 'आम', ml: 'മാമ്പഴം', helper: 'Mangoes' },
          { text: 'रोटी', ml: 'റൊട്ടി', helper: 'Roti' },
        ],
      },
    },
    {
      id: 'hi-hawa',
      unitLabel: 'इकाई 5 · पाठ 17 (कविता — हरी-भरी दुनिया)',
      title: 'हवा',
      titleMl: 'കാറ്റ് (കവിത — പാഠം 17)',
      titleHelper: 'The Wind',
      image: SUBJECT_IMAGES.rainScene,
      imageAlt: 'Breezy rain and green trees swaying in the wind',
      hasRainAudio: true,
      pages: [
        {
          lines: [
            {
              text: 'ऊपर-नीचे दाएँ-बाएँ, हवा चली साँय-साँय।',
              ml: 'മുകളിലും താഴെയും വലത്തും ഇടത്തും കാറ്റ് സായ്-സായ് എന്ന് വീശുന്നു!',
              tr: 'Oopar-neeche daayein-baayein, hawa chali saany-saany.',
              en: 'Up and down, right and left, the wind blew whoosh-whoosh.',
              words: [
                { text: 'ऊपर-नीचे', ml: 'മുകളിലും താഴെയും', tr: 'oopar-neeche', en: 'up and down' },
                { text: 'दाएँ-बाएँ,', ml: 'വലത്തും ഇടത്തും', tr: 'daayein-baayein', en: 'right and left' },
                { text: 'हवा', ml: 'കാറ്റ്', tr: 'hawa', en: 'wind' },
                { text: 'चली', ml: 'വീശി', tr: 'chali', en: 'blew' },
                { text: 'साँय-साँय।', ml: 'സായ്-സായ് (കാറ്റിന്റെ ശബ്ദം)', tr: 'saany-saany', en: 'whoosh' },
              ],
            },
            {
              text: 'मुन्नी को छेड़कर, चढ़ गई पेड़ पर।',
              ml: 'മുന്നിയെ തട്ടിവിളിച്ചിട്ട് കാറ്റ് മരത്തിന് മുകളിലേക്ക് കയറിപ്പോയി!',
              tr: 'Munni ko chhedkar, chadh gayi ped par.',
              en: 'Teasing Munni, it climbed up the tree.',
              words: [
                { text: 'मुन्नी', ml: 'മുന്നി (കൊച്ചുപെൺകുട്ടി)', tr: 'Munni', en: 'Munni' },
                { text: 'को', ml: 'യെ', tr: 'ko', en: 'to' },
                { text: 'छेड़कर,', ml: 'തട്ടിവിളിച്ച് / കുസൃതി കാട്ടി', tr: 'chhedkar', en: 'teasing' },
                { text: 'चढ़ गई', ml: 'കയറിപ്പോയി', tr: 'chadh gayi', en: 'climbed up' },
                { text: 'पेड़', ml: 'മരം', tr: 'ped', en: 'tree' },
                { text: 'पर।', ml: 'മുകളിൽ', tr: 'par', en: 'on' },
              ],
            },
          ],
        },
        {
          lines: [
            {
              text: 'मुन्नी बोली हँसकर, हवा रानी बस कर।',
              ml: 'മുന്നി ചിരിച്ചുകൊണ്ട് പറഞ്ഞു — കാറ്റുറാണീ മതിയാക്കൂ!',
              tr: 'Munni boli hanskar, hawa raani bas kar.',
              en: 'Munni said laughing, Queen Wind, please stop!',
              words: [
                { text: 'मुन्नी', ml: 'മുന്നി', tr: 'Munni', en: 'Munni' },
                { text: 'बोली', ml: 'പറഞ്ഞു', tr: 'boli', en: 'said' },
                { text: 'हँसकर,', ml: 'ചിരിച്ചുകൊണ്ട്', tr: 'hanskar', en: 'laughing' },
                { text: 'हवा', ml: 'കാറ്റ്', tr: 'hawa', en: 'wind' },
                { text: 'रानी', ml: 'റാണി', tr: 'raani', en: 'queen' },
                { text: 'बस कर।', ml: 'മതിയാക്കൂ', tr: 'bas kar', en: 'stop' },
              ],
            },
            {
              text: 'पकड़ तुझे मैं लाऊँगी, फुग्गे में ले जाऊँगी।',
              ml: 'നിന്നെ ഞാൻ പിടിച്ചുകൊണ്ടുവന്ന് ഒരു ബലൂണിൽ (फुग्गा) നിറച്ചുകൊണ്ടുപോകും!',
              tr: 'Pakad tujhe main laaoongi, phugge mein le jaaoongi.',
              en: 'I will catch you and carry you inside a balloon!',
              words: [
                { text: 'पकड़', ml: 'പിടിച്ച്', tr: 'pakad', en: 'catch' },
                { text: 'तुझे', ml: 'നിന്നെ', tr: 'tujhe', en: 'you' },
                { text: 'मैं', ml: 'ഞാൻ', tr: 'main', en: 'I' },
                { text: 'लाऊँगी,', ml: 'കൊണ്ടുവരും', tr: 'laaoongi', en: 'will bring' },
                { text: 'फुग्गे', ml: 'ബലൂൺ', tr: 'phugge', en: 'balloon' },
                { text: 'में', ml: 'ൽ', tr: 'mein', en: 'in' },
                { text: 'ले जाऊँगी।', ml: 'കൊണ്ടുപോകും', tr: 'le jaaoongi', en: 'will take' },
              ],
            },
          ],
        },
      ],
      question: {
        prompt: 'मुन्नी हवा रानी को किसमें पकड़कर ले जाना चाहती है?',
        promptMl: 'മുന്നി കാറ്റുറാണിയെ എന്തിൽ നിറച്ച് കൊണ്ടുപോകാനാണ് ആഗ്രഹിക്കുന്നത്?',
        promptHelper: 'In what does Munni want to catch and carry the wind?',
        spoken: 'मुन्नी हवा रानी को किसमें पकड़कर ले जाना चाहती है?',
        answer: 'फुग्गे में',
        options: [
          { text: 'फुग्गे में', ml: 'ബലൂണിൽ (फुग्गा)', helper: 'In a balloon' },
          { text: 'बोरे में', ml: 'ചാക്കിൽ', helper: 'In a sack' },
          { text: 'थाली में', ml: 'തളികയിൽ', helper: 'On a plate' },
        ],
      },
    },
  ],
  letters: [
    {
      char: 'अ',
      traceDisplay: 'अ',
      group: 'vowel',
      soundCue: 'स्वर "a" · सारंगी अक्षर गीत',
      soundMl: 'മലയാളത്തിലെ "അ" പോലെ — अनार (മാതളനാരങ്ങ)',
      word: 'अनार',
      wordMl: 'മാതളനാരങ്ങ',
      wordHelper: 'Anaar · Pomegranate',
      moreWords: [
        { text: 'अक्षर', ml: 'അക്ഷരം', helper: 'Letter' },
        { text: 'अमरूद', ml: 'പേരയ്ക്ക', helper: 'Guava' },
      ],
      motif: 'pomegranate',
    },
    {
      char: 'आ',
      traceDisplay: 'आ',
      group: 'vowel',
      soundCue: 'स्वर "aa" · पाठ 5 (मिठाई) & पाठ 9 (आलू)',
      soundMl: 'മലയാളത്തിലെ "ആ" പോലെ — आम (മാമ്പഴം), आलू (ഉരുളക്കിഴങ്ങ്)',
      word: 'आम',
      wordMl: 'മാമ്പഴം',
      wordHelper: 'Aam · Mango (पाठ 5: मिठाई)',
      moreWords: [
        { text: 'आलू', ml: 'ഉരുളക്കിഴങ്ങ്', helper: 'Potato' },
        { text: 'आटा', ml: 'മാവ്', helper: 'Flour' },
      ],
      motif: 'mango',
    },
    {
      char: 'इ',
      traceDisplay: 'इ',
      group: 'vowel',
      soundCue: 'स्वर "i" · सारंगी अक्षर गीत',
      soundMl: 'മലയാളത്തിലെ "ഇ" പോലെ — इमली (പുളി)',
      word: 'इमली',
      wordMl: 'പുളി',
      wordHelper: 'Imli · Tamarind',
      moreWords: [
        { text: 'इकाई', ml: 'യൂണിറ്റ്', helper: 'Unit' },
        { text: 'इधर', ml: 'ഇവിടെ', helper: 'Here' },
      ],
      motif: 'tamarind',
    },
    {
      char: 'ई',
      traceDisplay: 'ई',
      group: 'vowel',
      soundCue: 'स्वर "ee" · सारंगी स्वर',
      soundMl: 'മലയാളത്തിലെ "ഈ" പോലെ — ईख (കരിമ്പ്)',
      word: 'ईख',
      wordMl: 'കരിമ്പ്',
      wordHelper: 'Eekh · Sugarcane',
      moreWords: [
        { text: 'ईंट', ml: 'ഇഷ്ടിക', helper: 'Brick' },
        { text: 'ईद', ml: 'ഈദ്', helper: 'Eid' },
      ],
      motif: 'sugarcane',
    },
    {
      char: 'उ',
      traceDisplay: 'उ',
      group: 'vowel',
      soundCue: 'स्वर "u" · सारंगी स्वर',
      soundMl: 'മലയാളത്തിലെ "ഉ" പോലെ — उल्लू (മൂങ്ങ)',
      word: 'उल्लू',
      wordMl: 'മൂങ്ങ',
      wordHelper: 'Ullu · Owl',
      moreWords: [
        { text: 'उड़ना', ml: 'പറക്കുക', helper: 'To fly' },
        { text: 'उतरना', ml: 'ഇറങ്ങുക', helper: 'Get down' },
      ],
      motif: 'owl',
    },
    {
      char: 'ऊ',
      traceDisplay: 'ऊ',
      group: 'vowel',
      soundCue: 'स्वर "oo" · पाठ 17 (हवा — ऊपर)',
      soundMl: 'മലയാളത്തിലെ "ഊ" പോലെ — ऊन (കമ്പിളിനൂൽ), ऊपर (മുകളിൽ)',
      word: 'ऊन',
      wordMl: 'കമ്പിളിനൂൽ',
      wordHelper: 'Oon · Wool yarn',
      moreWords: [
        { text: 'ऊपर', ml: 'മുകളിൽ', helper: 'Up' },
        { text: 'ऊँट', ml: 'ഒട്ടകം', helper: 'Camel' },
      ],
      motif: 'yarn',
    },
    {
      char: 'क',
      traceDisplay: 'क',
      group: 'consonant',
      soundCue: 'व्यंजन "ka" · पाठ 12 (कटोरी) & कमल',
      soundMl: 'മലയാളത്തിലെ "ക" പോലെ — कमल (താമര), कटोरी (കിണ്ണം)',
      word: 'कमल',
      wordMl: 'താമര',
      wordHelper: 'Kamal · Lotus',
      moreWords: [
        { text: 'कटोरी', ml: 'കിണ്ണം', helper: 'Bowl' },
        { text: 'कविता', ml: 'കവിത', helper: 'Poem' },
      ],
      motif: 'lotus',
    },
    {
      char: 'ख',
      traceDisplay: 'ख',
      group: 'consonant',
      soundCue: 'व्यंजन "kha" · पाठ 5 (मिठाई — खरगोश)',
      soundMl: 'അല്പം ശ്വാസം ചേർത്ത "ഖ" — खरगोश (മുയൽ)',
      word: 'खरगोश',
      wordMl: 'മുയൽ',
      wordHelper: 'Khargosh · Rabbit (पाठ 5)',
      moreWords: [
        { text: 'खाना', ml: 'ഭക്ഷണം', helper: 'Food' },
        { text: 'खेल', ml: 'കളി', helper: 'Game' },
      ],
      motif: 'rabbit',
    },
    {
      char: 'ग',
      traceDisplay: 'ग',
      group: 'consonant',
      soundCue: 'व्यंजन "ga" · पाठ 5 (गाजर, गन्ना, गधा)',
      soundMl: 'മലയാളത്തിലെ "ഗ" പോലെ — गमला (പൂച്ചട്ടി), गाजर (കാരറ്റ്)',
      word: 'गमला',
      wordMl: 'പൂച്ചട്ടി',
      wordHelper: 'Gamla · Flowerpot',
      moreWords: [
        { text: 'गाजर', ml: 'കാരറ്റ്', helper: 'Carrot' },
        { text: 'गन्ना', ml: 'കരിമ്പ്', helper: 'Sugarcane' },
      ],
      motif: 'flowerpot',
    },
    {
      char: 'घ',
      traceDisplay: 'घ',
      group: 'consonant',
      soundCue: 'व्यंजन "gha" · पाठ 7 (घोड़ा) & घर',
      soundMl: 'മലയാളത്തിലെ "ഘ" പോലെ — घर (വീട്), घोड़ा (കുതിര)',
      word: 'घर',
      wordMl: 'വീട്',
      wordHelper: 'Ghar · House',
      moreWords: [
        { text: 'घोड़ा', ml: 'കുതിര', helper: 'Horse' },
        { text: 'घड़ी', ml: 'ഘടികാരം', helper: 'Clock' },
      ],
      motif: 'house',
    },
    {
      char: 'च',
      traceDisplay: 'च',
      group: 'consonant',
      soundCue: 'व्यंजन "cha" · कविता (चंदा मामा) & पाठ 6 (चिड़िया)',
      soundMl: 'മലയാളത്തിലെ "ച" പോലെ — चिड़िया (കിളി), चंदा (ചന്ദ്രൻ)',
      word: 'चिड़िया',
      wordMl: 'കിളി',
      wordHelper: 'Chidiya · Bird (पाठ 6)',
      moreWords: [
        { text: 'चंदा', ml: 'ചന്ദ്രൻ', helper: 'Moon' },
        { text: 'चाचा', ml: 'ഇളയച്ഛൻ', helper: 'Uncle' },
      ],
      motif: 'chick',
    },
    {
      char: 'प',
      traceDisplay: 'प',
      group: 'consonant',
      soundCue: 'व्यंजन "pa" · पाठ 16 (पेड़ लगाओ) & पाठ 6 (पत्ते)',
      soundMl: 'മലയാളത്തിലെ "പ" പോലെ — पेड़ (മരം), पत्ता (ഇല)',
      word: 'पेड़',
      wordMl: 'മരം',
      wordHelper: 'Ped · Tree (पाठ 16)',
      moreWords: [
        { text: 'पत्ता', ml: 'ഇല', helper: 'Leaf' },
        { text: 'परिवार', ml: 'കുടുംബം', helper: 'Family' },
      ],
      motif: 'tree',
    },
    {
      char: 'म',
      traceDisplay: 'म',
      group: 'consonant',
      soundCue: 'व्यंजन "ma" · पाठ 1 (मीना), पाठ 5 (मिठाई), मछली',
      soundMl: 'മലയാളത്തിലെ "മ" പോലെ — मछली (മത്സ്യം), मीना (മീന)',
      word: 'मछली',
      wordMl: 'മത്സ്യം',
      wordHelper: 'Machhli · Fish (इकाई 2)',
      moreWords: [
        { text: 'मीना', ml: 'മീന', helper: 'Meena' },
        { text: 'मिठाई', ml: 'മധുരപലഹാരം', helper: 'Sweets' },
      ],
      motif: 'fish',
    },
    {
      char: 'ह',
      traceDisplay: 'ह',
      group: 'consonant',
      soundCue: 'व्यंजन "ha" · पाठ 6 (हाथी) & पाठ 17 (हवा)',
      soundMl: 'മലയാളത്തിലെ "ഹ" പോലെ — हाथी (ആന), हवा (കാറ്റ്)',
      word: 'हाथी',
      wordMl: 'ആന',
      wordHelper: 'Haathi · Elephant (पाठ 6)',
      moreWords: [
        { text: 'हवा', ml: 'കാറ്റ്', helper: 'Wind' },
        { text: 'हरा', ml: 'പച്ച', helper: 'Green' },
      ],
      motif: 'elephant',
    },
  ],
  scenes: [
    {
      id: 'hi-village',
      title: 'इकाई 3 · मेरा गाँव (सारंगी चित्र पठन)',
      titleMl: 'ഇക്കായി 3: എന്റെ ഗ്രാമം (സാരംഗി ചിത്രവായന)',
      titleHelper: 'My Village — Sarangi Unit 3',
      image: SUBJECT_IMAGES.hindiHero,
      hotspots: [
        {
          id: 'ghar',
          x: 20,
          y: 44,
          word: 'घर',
          wordMl: 'വീട്',
          helper: 'Ghar · House',
          sentence: 'मीना का परिवार घर में साथ रहता है।',
          sentenceMl: 'മീനയുടെ കുടുംബം വീട്ടിൽ ഒരുമിച്ച് താമസിക്കുന്നു.',
          sentenceHelper: 'Meena’s family lives together in the house.',
        },
        {
          id: 'ped',
          x: 78,
          y: 30,
          word: 'पेड़',
          wordMl: 'മരം',
          helper: 'Ped · Tree',
          sentence: 'जन्मदिवस पर हम नया पेड़ लगाते हैं।',
          sentenceMl: 'പിറന്നാൾ ദിനത്തിൽ (പാഠം 16) നമ്മൾ പുതിയ മരം നടുന്നു.',
          sentenceHelper: 'On birthdays we plant a new tree.',
        },
        {
          id: 'taalaab',
          x: 74,
          y: 78,
          word: 'तालाब',
          wordMl: 'കുളം',
          helper: 'Taalaab · Pond',
          sentence: 'तालाब में सुंदर कमल खिले हैं।',
          sentenceMl: 'കുളത്തിൽ മനോഹരമായ താമരപ്പൂക്കൾ വിരിഞ്ഞുനിൽക്കുന്നു.',
          sentenceHelper: 'Pretty lotuses bloom in the pond.',
        },
        {
          id: 'suraj',
          x: 52,
          y: 18,
          word: 'सूरज',
          wordMl: 'സൂര്യൻ',
          helper: 'Sooraj · Sun',
          sentence: 'सुबह सूरज निकला और मुर्गा बोला कुकड़-कूँ!',
          sentenceMl: 'രാവിലെ സൂര്യൻ ഉദിച്ചു, പൂവൻകോഴി കുക്കൂ-കൂ എന്ന് കൂവി!',
          sentenceHelper: 'Morning sun rose and the rooster crowed!',
        },
        {
          id: 'mor',
          x: 84,
          y: 62,
          word: 'मोर',
          wordMl: 'മയിൽ',
          helper: 'Mor · Peacock',
          sentence: 'बरखा आने पर मोर नाचता है।',
          sentenceMl: 'മഴ വരുമ്പോൾ മയിൽ പീലിവിടർത്തി ആടുന്നു.',
          sentenceHelper: 'The peacock dances when rain comes.',
        },
      ],
    },
    {
      id: 'hi-garden',
      title: 'इकाई 3 · खान-पान और बगीचा (फूली रोटी)',
      titleMl: 'ഇക്കായി 3: ഭക്ഷണവും പൂന്തോട്ടവും',
      titleHelper: 'Food & Garden — Sarangi Unit 3',
      image: SUBJECT_IMAGES.hindiGarden,
      hotspots: [
        {
          id: 'aam',
          x: 24,
          y: 26,
          word: 'आम',
          wordMl: 'മാമ്പഴം',
          helper: 'Aam · Mango',
          sentence: 'गिलहरी ने गधे से कहा — आम खा लो!',
          sentenceMl: 'പാഠം 5 (മിഠായി)-ൽ അണ്ണാൻ കഴുതയോട് പറഞ്ഞു — മാമ്പഴം കഴിച്ചോളൂ!',
          sentenceHelper: 'Squirrel offered a mango in Mithai.',
        },
        {
          id: 'roti',
          x: 52,
          y: 66,
          word: 'फूली रोटी',
          wordMl: 'പൊള്ളിയ റൊട്ടി',
          helper: 'Phooli Roti · Puffed Roti',
          sentence: 'जमाल ने कटोरी से गोल और फूली रोटी बनाई।',
          sentenceMl: 'പാഠം 12-ൽ ജമാൽ കിണ്ണം വെച്ച് ഉരുണ്ട, പൊള്ളിയ റൊട്ടി ഉണ്ടാക്കി!',
          sentenceHelper: 'Jamal made a round puffed roti with a bowl.',
        },
        {
          id: 'phool',
          x: 78,
          y: 72,
          word: 'फूल',
          wordMl: 'പൂവ്',
          helper: 'Phool · Flower',
          sentence: 'कितनी प्यारी है यह हरी-भरी दुनिया!',
          sentenceMl: 'ഈ പച്ചപ്പുനിറഞ്ഞ ലോകം (പാഠം 18) എത്ര മനോഹരമാണ്!',
          sentenceHelper: 'How lovely is this lush green world!',
        },
        {
          id: 'chidiya',
          x: 68,
          y: 24,
          word: 'चिड़िया',
          wordMl: 'കിളി',
          helper: 'Chidiya · Bird',
          sentence: 'चिड़िया, हाथी और बकरी तीन पक्के साथी हैं।',
          sentenceMl: 'കിളിയും ആനയും ആടും മൂന്ന് ഉറ്റ കൂട്ടുകാരാണ്.',
          sentenceHelper: 'The bird, elephant and goat are three close friends.',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'hq1',
      mode: 'word',
      difficulty: 'beginner',
      prompt: 'पाठ 5 (मिठाई): खरगोश ने गधे को क्या खाने को कहा?',
      promptMl: 'സാരംഗി പാഠം 5 (मिठाई): മുയൽ കഴുതയോട് എന്താണ് കഴിക്കാൻ പറഞ്ഞത്?',
      promptHelper: 'What did the rabbit offer the donkey in Mithai?',
      spoken: 'मिठाई कहानी में खरगोश ने गधे को क्या खाने को कहा?',
      motif: 'rabbit',
      answer: 'गाजर',
      choices: ['गाजर', 'आलू', 'रोटी', 'पत्ता'],
    },
    {
      id: 'hq2',
      mode: 'word',
      difficulty: 'beginner',
      prompt: 'पाठ 12 (फूली रोटी): जमाल ने रोटी गोल करने के लिए क्या इस्तेमाल किया?',
      promptMl: 'സാരംഗി പാഠം 12 (फूली रोटी): റൊട്ടി വട്ടത്തിലാക്കാൻ ജമാൽ എന്താണ് ഉപയോഗിച്ചത്?',
      promptHelper: 'What did Jamal use to make the roti round?',
      spoken: 'जमाल ने रोटी गोल करने के लिए क्या इस्तेमाल किया?',
      motif: 'pot',
      answer: 'कटोरी',
      choices: ['कटोरी', 'किताब', 'पत्ता', 'बोरा'],
    },
    {
      id: 'hq3',
      mode: 'word',
      difficulty: 'beginner',
      prompt: 'पाठ 6 (तीन साथी): हाथी और बकरी का तीसरा साथी कौन बना?',
      promptMl: 'സാരംഗി പാഠം 6 (तीन साथी): ആനയുടെയും ആടിന്റെയും മൂന്നാമത്തെ കൂട്ടുകാരൻ ആരായി?',
      promptHelper: 'Who became the third friend of the elephant and goat?',
      spoken: 'हाथी और बकरी का तीसरा साथी कौन बना?',
      motif: 'chick',
      answer: 'चिड़िया',
      choices: ['चिड़िया', 'मछली', 'भालू', 'गधा'],
    },
    {
      id: 'hq4',
      mode: 'word',
      difficulty: 'reader',
      prompt: 'पाठ 5 (मिठाई): हाथी ने गधे को क्या खाने को कहा?',
      promptMl: 'സാരംഗി പാഠം 5 (मिठाई): ആന കഴുതയോട് എന്ത് മധുരം കഴിക്കാനാണ് പറഞ്ഞത്?',
      promptHelper: 'What sweet food did the elephant offer?',
      spoken: 'मिठाई कहानी में हाथी ने गधे को क्या खाने को कहा?',
      motif: 'sugarcane',
      answer: 'गन्ना',
      choices: ['गन्ना', 'शहद', 'गाजर', 'आम'],
    },
    {
      id: 'hq5',
      mode: 'letter',
      difficulty: 'beginner',
      prompt: '"आलू" और "आम" किस स्वर से शुरू होते हैं?',
      promptMl: '"आलू" (ഉരുളക്കിഴങ്ങ്), "आम" (മാമ്പഴം) എന്നിവ തുടങ്ങുന്ന സ്വരാക്ഷരം ഏതാണ്?',
      promptHelper: 'Which vowel starts Aaloo and Aam?',
      spoken: 'आलू और आम किस अक्षर से शुरू होते हैं?',
      motif: 'mango',
      answer: 'आ',
      choices: ['अ', 'आ', 'इ', 'उ'],
    },
    {
      id: 'hq6',
      mode: 'letter',
      difficulty: 'beginner',
      prompt: '"हाथी" और "हवा" का पहला अक्षर चुनें!',
      promptMl: '"हाथी" (ആന), "हवा" (കാറ്റ്) എന്നീ വാക്കുകളുടെ ആദ്യ അക്ഷരം ഏതാണ്?',
      promptHelper: 'Pick the first letter of Haathi and Hawa',
      spoken: 'हाथी और हवा का पहला अक्षर कौन सा है?',
      motif: 'elephant',
      answer: 'ह',
      choices: ['क', 'म', 'ह', 'प'],
    },
    {
      id: 'hq7',
      mode: 'letter',
      difficulty: 'reader',
      prompt: '"मीना" और "मछली" का पहला अक्षर कौन-सा है?',
      promptMl: '"मीना" (മീന), "मछली" (മത്സ്യം) എന്നിവയുടെ ആദ്യ അക്ഷരം ഏതാണ്?',
      promptHelper: 'First letter of Meena and Machhli',
      spoken: 'मीना और मछली का पहला अक्षर कौन सा है?',
      motif: 'fish',
      answer: 'म',
      choices: ['म', 'ग', 'घ', 'च'],
    },
  ],
};

// ============================================================================
// SAMAGRA KITE KERALA — SCERT CLASS 1 MATHEMATICS (ഗണിതം, Parts 1 & 2, 2024)
// Unit 1: Thithiri and Friends (തിത്തിരിയും കൂട്ടുകാരും)
// Unit 2: Walk... Walk... and Walk (നടന്ന്... നടന്ന്... നടന്ന്...)
// Unit 3: Aami's Birthday (ആമിയുടെ പിറന്നാൾ)
// Unit 4: Joyful Onam (ഓണവിശേഷം — പൂക്കളം, 10-ന്റെ കൂട്ടങ്ങൾ)
// Unit 5: Fun with Shapes (വരമേളം)
// Unit 6: Friends in the Shelf (അലമാരയിലെ കൂട്ടുകാർ)
// Unit 7: More and Less (കൂടുതൽ കുറവ്)
// ============================================================================
export interface MathsNumberItem {
  value: number;
  word: string;
  wordMl: string;
  motif: 'apple' | 'mango' | 'star' | 'banana';
}

export const MATHS_NUMBERS: MathsNumberItem[] = [
  { value: 1, word: 'One', wordMl: 'ഒന്ന്', motif: 'mango' },
  { value: 2, word: 'Two', wordMl: 'രണ്ട്', motif: 'mango' },
  { value: 3, word: 'Three', wordMl: 'മൂന്ന്', motif: 'mango' },
  { value: 4, word: 'Four', wordMl: 'നാല്', motif: 'mango' },
  { value: 5, word: 'Five', wordMl: 'അഞ്ച്', motif: 'mango' },
  { value: 6, word: 'Six', wordMl: 'ആറ്', motif: 'mango' },
  { value: 7, word: 'Seven', wordMl: 'ഏഴ്', motif: 'mango' },
  { value: 8, word: 'Eight', wordMl: 'എട്ട്', motif: 'mango' },
  { value: 9, word: 'Nine', wordMl: 'ഒൻപത്', motif: 'mango' },
  { value: 10, word: 'Ten', wordMl: 'പത്ത്', motif: 'apple' },
  { value: 11, word: 'Eleven', wordMl: 'പതിനൊന്ന്', motif: 'apple' },
  { value: 12, word: 'Twelve', wordMl: 'പന്ത്രണ്ട്', motif: 'star' },
  { value: 13, word: 'Thirteen', wordMl: 'പതിമൂന്ന്', motif: 'banana' },
  { value: 14, word: 'Fourteen', wordMl: 'പതിനാല്', motif: 'mango' },
  { value: 15, word: 'Fifteen', wordMl: 'പതിനഞ്ച്', motif: 'apple' },
  { value: 16, word: 'Sixteen', wordMl: 'പതിനാറ്', motif: 'star' },
  { value: 17, word: 'Seventeen', wordMl: 'പതിനേഴ്', motif: 'banana' },
  { value: 18, word: 'Eighteen', wordMl: 'പതിനെട്ട്', motif: 'mango' },
  { value: 19, word: 'Nineteen', wordMl: 'പത്തൊൻപത്', motif: 'apple' },
  { value: 20, word: 'Twenty', wordMl: 'ഇരുപത്', motif: 'star' },
];

// Samagra SCERT Unit 2 (Walk... Walk...) & Unit 6 (Friends in the Shelf) — Spatial Positions
export interface MathsSpatialCard {
  id: string;
  pairEn: string;
  pairMl: string;
  exampleEn: string;
  exampleMl: string;
  spokenEn: string;
  spokenMl: string;
}

export const MATHS_SPATIAL_CARDS: MathsSpatialCard[] = [
  {
    id: 'inside-outside',
    pairEn: 'Inside / Outside',
    pairMl: 'അകത്ത് / പുറത്ത്',
    exampleEn: 'Toys are INSIDE the shelf; the ball is OUTSIDE.',
    exampleMl: 'കളിപ്പാട്ടങ്ങൾ അലമാരയുടെ അകത്താണ് (Inside); പന്ത് പുറത്താണ് (Outside).',
    spokenEn: 'Inside and Outside. The toys are inside the shelf, and the ball is outside.',
    spokenMl: 'അകത്തും പുറത്തും. കളിപ്പാട്ടങ്ങൾ അലമാരയുടെ അകത്താണ്; പന്ത് പുറത്താണ്.',
  },
  {
    id: 'above-below',
    pairEn: 'Top / Bottom (Above / Below)',
    pairMl: 'മുകളിൽ / താഴെ',
    exampleEn: 'Thithiri sits at the TOP branch; friends stand BELOW.',
    exampleMl: 'തിത്തിരിക്കിളി മുകളിലെ കൊമ്പിലാണ് (Top); കൂട്ടുകാർ താഴെയാണ് (Bottom).',
    spokenEn: 'Top and Bottom. Thithiri sits on the top branch, and friends stand below.',
    spokenMl: 'മുകളിലും താഴെയും. തിത്തിരിക്കിളി മുകളിലെ കൊമ്പിലാണ്; കൂട്ടുകാർ താഴെ നിൽക്കുന്നു.',
  },
  {
    id: 'on-under',
    pairEn: 'On / Under',
    pairMl: 'മേൽ / അടിയിൽ',
    exampleEn: 'The book is ON the table; the shoes are UNDER the shelf.',
    exampleMl: 'പുസ്തകം മേശയുടെ മേൽ (On) ആണ്; ചെരിപ്പുകൾ അലമാരയുടെ അടിയിൽ (Under) ആണ്.',
    spokenEn: 'On and Under. The book is on the table, and the shoes are under the shelf.',
    spokenMl: 'മേൽ, അടിയിൽ. പുസ്തകം മേശയുടെ മേലാണ്; ചെരിപ്പുകൾ അലമാരയുടെ അടിയിലാണ്.',
  },
  {
    id: 'near-far',
    pairEn: 'Near / Far',
    pairMl: 'അടുത്ത് / അകലെ',
    exampleEn: 'Aami stands NEAR the Pookalam; the palm tree is FAR away.',
    exampleMl: 'ആമി പൂക്കളത്തിന്റെ അടുത്താണ് (Near); പനമരം അകലെയാണ് (Far).',
    spokenEn: 'Near and Far. Aami stands near the Pookalam, and the palm tree is far away.',
    spokenMl: 'അടുത്തും അകലെയും. ആമി പൂക്കളത്തിന്റെ അടുത്താണ്; പനമരം വളരെ അകലെയാണ്.',
  },
];

export type ShapeId = 'circle' | 'square' | 'triangle' | 'rectangle' | 'oval' | 'star';

export interface MathsShapeItem {
  id: ShapeId;
  name: string;
  nameMl: string;
  sides: string;
  sidesMl: string;
  corners: string;
  cornersMl: string;
  rollSlideEn: string;
  rollSlideMl: string;
  examples: string;
  examplesMl: string;
  explainMl: string;
  color: string;
  spoken: string;
}

// Samagra SCERT Unit 5: Fun with Shapes (വരമേളം)
export const MATHS_SHAPES: MathsShapeItem[] = [
  {
    id: 'circle',
    name: 'Circle',
    nameMl: 'വൃത്തം',
    sides: '0 straight sides (round)',
    sidesMl: 'നേർവരകൾ ഇല്ല (ഉരുണ്ട വശം)',
    corners: '0 corners',
    cornersMl: 'മൂലകൾ ഇല്ല (0)',
    rollSlideEn: 'Round things ROLL (like a Pookalam ring & ball!)',
    rollSlideMl: 'ഉരുണ്ട വസ്തുക്കൾ ഉരുളും (Rolls) — ഉദാ: പൂക്കളം, പന്ത്, വള',
    examples: 'Onam Pookalam, Bangle, Wheel, Coin',
    examplesMl: 'ഓണപ്പൂക്കളം, വള, ചക്രം, നാണയം',
    explainMl: 'വരമേളം (Unit 5): വൃത്തം (Circle) ഉരുണ്ട രൂപമാണ്. ഇതിന് മൂലകളില്ല; ഉരുണ്ട വസ്തുക്കൾ എളുപ്പത്തിൽ ഉരുളും.',
    color: '#0284C7',
    spoken: 'Circle. A circle is round with zero corners, just like an Onam Pookalam or bangle.',
  },
  {
    id: 'square',
    name: 'Square',
    nameMl: 'സമചതുരം',
    sides: '4 equal sides',
    sidesMl: 'തുല്യമായ 4 വശങ്ങൾ',
    corners: '4 corners',
    cornersMl: '4 മൂലകൾ',
    rollSlideEn: 'Flat square boxes SLIDE smoothly',
    rollSlideMl: 'പരന്ന സമചതുര പെട്ടികൾ നിരങ്ങും (Slides)',
    examples: 'Carrom board, Window, Gift box',
    examplesMl: 'കാരംസ് ബോർഡ്, ജനൽ, സമ്മാനപ്പെട്ടി',
    explainMl: 'വരമേളം (Unit 5): സമചതുരത്തിന് (Square) ഒരുപോലെ നീളമുള്ള 4 വശങ്ങളും 4 മൂലകളും ഉണ്ട്.',
    color: '#15803D',
    spoken: 'Square. A square has four equal sides and four corners, like a gift box.',
  },
  {
    id: 'triangle',
    name: 'Triangle',
    nameMl: 'ത്രികോണം',
    sides: '3 sides',
    sidesMl: '3 വശങ്ങൾ',
    corners: '3 corners',
    cornersMl: '3 മൂലകൾ',
    rollSlideEn: 'Flat triangle flags SLIDE',
    rollSlideMl: 'പരന്ന ത്രികോണ കൊടികൾ നിരങ്ങും (Slides)',
    examples: 'Birthday cap, Samosa, Roof',
    examplesMl: 'പിറന്നാൾ തൊപ്പി, സമൂസ, വീടിന്റെ മേൽക്കൂര',
    explainMl: 'വരമേളം (Unit 5): ത്രികോണത്തിന് (Triangle) 3 വശങ്ങളും 3 മൂലകളും ഉണ്ട്. ആമിയുടെ പിറന്നാൾ തൊപ്പി ത്രികോണമാണ്.',
    color: '#D97706',
    spoken: 'Triangle. A triangle has three sides and three corners, just like Aami’s birthday cap.',
  },
  {
    id: 'rectangle',
    name: 'Rectangle',
    nameMl: 'ചതുരം',
    sides: '4 sides (2 long, 2 short)',
    sidesMl: '2 നീളമുള്ള വശങ്ങളും 2 ചെറിയ വശങ്ങളും',
    corners: '4 corners',
    cornersMl: '4 മൂലകൾ',
    rollSlideEn: 'Long flat books & shelves SLIDE',
    rollSlideMl: 'നീളവും പരന്ന വശവുമുള്ള പുസ്തകങ്ങൾ നിരങ്ങും (Slides)',
    examples: 'Textbook, Shelf, Slate, Door',
    examplesMl: 'പാഠപുസ്തകം, അലമാര, സ്ലേറ്റ്, വാതിൽ',
    explainMl: 'വരമേളം (Unit 5): ചതുരത്തിന് (Rectangle) എതിർവശങ്ങൾ തുല്യമാണ് — 2 നീളമുള്ള വശങ്ങളും 2 ചെറിയ വശങ്ങളും.',
    color: '#7C3AED',
    spoken: 'Rectangle. A rectangle has two long sides and two short sides, like a textbook or shelf.',
  },
  {
    id: 'oval',
    name: 'Oval',
    nameMl: 'അണ്ഡാകൃതി',
    sides: '1 smooth curved edge',
    sidesMl: 'മുട്ടപോലെ നീണ്ടുരുണ്ട വശം',
    corners: '0 corners',
    cornersMl: 'മൂലകൾ ഇല്ല (0)',
    rollSlideEn: 'Curved oval balloons & eggs ROLL gently',
    rollSlideMl: 'നീണ്ടുരുണ്ട ബലൂണും മുട്ടയും പതുക്കെ ഉരുളും (Rolls)',
    examples: 'Birthday balloon, Egg, Leaf',
    examplesMl: 'പിറന്നാൾ ബലൂൺ, മുട്ട, ഇല',
    explainMl: 'അണ്ഡാകൃതി (Oval) ഒരു മുട്ടയുടെയും ബലൂണിന്റെയും ആകൃതിപോലെ നീണ്ടുരുണ്ടതാണ്.',
    color: '#EA580C',
    spoken: 'Oval. An oval looks like a stretched circle, just like a birthday balloon.',
  },
  {
    id: 'star',
    name: 'Star',
    nameMl: 'നക്ഷത്രം',
    sides: '5 bright points',
    sidesMl: '5 തിളങ്ങുന്ന മുനകൾ',
    corners: '5 outer tips',
    cornersMl: '5 പുറംമൂലകൾ',
    rollSlideEn: 'Flat star decorations SLIDE on paper',
    rollSlideMl: 'നക്ഷത്ര അലങ്കാരങ്ങൾ പരന്നതാണ് (Slides)',
    examples: 'Festival star, Sky star',
    examplesMl: 'ആഘോഷ നക്ഷത്രം, ആകാശത്തെ നക്ഷത്രം',
    explainMl: 'നക്ഷത്രത്തിന് (Star) തിളങ്ങുന്ന 5 മുനകൾ ഉണ്ട്. ആഘോഷങ്ങളിൽ അലങ്കാരത്തിന് ഉപയോഗിക്കുന്നു.',
    color: '#CA8A04',
    spoken: 'Star. A star has five shiny points, used in joyful festival decorations.',
  },
];

// Samagra SCERT Unit 4 (Joyful Onam Pookalam) & Unit 5 (Fun with Shapes) Patterns
export interface MathsPatternPuzzle {
  id: string;
  sequence: ShapeId[];
  answer: ShapeId;
  options: ShapeId[];
  hint: string;
  hintMl: string;
}

export const MATHS_PATTERNS: MathsPatternPuzzle[] = [
  {
    id: 'pat1',
    sequence: ['circle', 'triangle', 'circle', 'triangle'],
    answer: 'circle',
    options: ['circle', 'square', 'star'],
    hint: 'Unit 4 Joyful Onam Pookalam: Circle, Triangle, Circle, Triangle — what comes next?',
    hintMl: 'ഓണവിശേഷം (Unit 4) പൂക്കളം ക്രമം: വൃത്തം, ത്രികോണം, വൃത്തം, ത്രികോണം — അടുത്തത് ഏതാണ്?',
  },
  {
    id: 'pat2',
    sequence: ['square', 'square', 'star', 'square', 'square'],
    answer: 'star',
    options: ['circle', 'star', 'triangle'],
    hint: 'Unit 5 Fun with Shapes (വരമേളം): Two squares, then one star!',
    hintMl: 'വരമേളം (Unit 5): രണ്ട് സമചതുരത്തിന് ശേഷം ഒരു നക്ഷത്രം! അടുത്തത് ഏതാണ്?',
  },
  {
    id: 'pat3',
    sequence: ['triangle', 'rectangle', 'circle', 'triangle', 'rectangle'],
    answer: 'circle',
    options: ['oval', 'circle', 'square'],
    hint: 'Unit 3 Aami’s Birthday Garland: Triangle, Rectangle, Circle repeats!',
    hintMl: 'ആമിയുടെ പിറന്നാൾ (Unit 3) തോരണം: ത്രികോണം, ചതുരം, വൃത്തം എന്ന ക്രമത്തിൽ ആവർത്തിക്കുന്നു!',
  },
  {
    id: 'pat4',
    sequence: ['star', 'oval', 'star', 'oval'],
    answer: 'star',
    options: ['star', 'triangle', 'square'],
    hint: 'Unit 4 Onam Decoration: Star and Oval take turns!',
    hintMl: 'ഓണാഘോഷ അലങ്കാരം (Unit 4): നക്ഷത്രവും അണ്ഡാകൃതിയും മാറിമാറി വരുന്നു!',
  },
];

export interface MathsQuizItem {
  id: string;
  chapterTag: string;
  difficulty: 'beginner' | 'reader';
  kind: 'count' | 'add' | 'subtract' | 'shape' | 'concept';
  prompt: string;
  promptMl: string;
  spoken: string;
  countA?: number;
  countB?: number;
  motif?: ExtendedMotifId;
  shapeTarget?: ShapeId;
  answer: string;
  choices: string[];
}

export const MATHS_QUIZ: MathsQuizItem[] = [
  {
    id: 'mq1',
    chapterTag: 'Unit 1 · Thithiri and Friends',
    difficulty: 'beginner',
    kind: 'count',
    prompt: 'Thithiri and Friends: Count how many juicy mangoes Thithiri found!',
    promptMl: 'യൂണിറ്റ് 1 (തിത്തിരിയും കൂട്ടുകാരും): ഇവിടെ ആകെ എത്ര മാമ്പഴങ്ങൾ ഉണ്ട്? എണ്ണി നോക്കൂ!',
    spoken: 'Unit 1 Thithiri and Friends! Count carefully. How many juicy mangoes are there?',
    countA: 6,
    motif: 'mango',
    answer: '6',
    choices: ['5', '6', '7', '8'],
  },
  {
    id: 'mq2',
    chapterTag: 'Unit 3 · Aami’s Birthday',
    difficulty: 'beginner',
    kind: 'add',
    prompt: 'Aami’s Birthday: 4 apples + 3 apples = ?',
    promptMl: 'യൂണിറ്റ് 3 (ആമിയുടെ പിറന്നാൾ): 4 ആപ്പിളും 3 ആപ്പിളും ചേർത്താൽ ആകെ എത്രയാകും?',
    spoken: 'Unit 3 Aami’s Birthday! Four apples plus three apples equals how many?',
    countA: 4,
    countB: 3,
    motif: 'apple',
    answer: '7',
    choices: ['6', '7', '8', '5'],
  },
  {
    id: 'mq3',
    chapterTag: 'Unit 4 · Joyful Onam',
    difficulty: 'beginner',
    kind: 'add',
    prompt: 'Joyful Onam Pookalam: 7 flowers + ? flowers = 10 flowers',
    promptMl: 'യൂണിറ്റ് 4 (ഓണവിശേഷം): പൂക്കളത്തിന് 10 പൂവ് ആക്കാൻ 7-നോട് എത്ര കൂടി കൂട്ടണം?',
    spoken: 'Unit 4 Joyful Onam! Seven plus how many makes ten?',
    countA: 7,
    countB: 3,
    motif: 'star',
    answer: '3',
    choices: ['2', '3', '4', '5'],
  },
  {
    id: 'mq4',
    chapterTag: 'Unit 7 · More and Less',
    difficulty: 'beginner',
    kind: 'subtract',
    prompt: 'More and Less: 8 bananas − 3 bananas = ?',
    promptMl: 'യൂണിറ്റ് 7 (കൂടുതൽ കുറവ്): 8 വാഴപ്പഴത്തിൽ നിന്ന് 3 എണ്ണം എടുത്താൽ ബാക്കി എത്ര ഉണ്ടാകും?',
    spoken: 'Unit 7 More and Less! Eight bananas minus three bananas equals how many?',
    countA: 8,
    countB: 3,
    motif: 'banana',
    answer: '5',
    choices: ['4', '5', '6', '3'],
  },
  {
    id: 'mq5',
    chapterTag: 'Unit 5 · Fun with Shapes (വരമേളം)',
    difficulty: 'beginner',
    kind: 'shape',
    prompt: 'Fun with Shapes: Which round shape looks like an Onam Pookalam?',
    promptMl: 'യൂണിറ്റ് 5 (വരമേളം): ഓണപ്പൂക്കളം പോലെ ഉരുണ്ടതും മൂലകളില്ലാത്തതുമായ രൂപം ഏതാണ്?',
    spoken: 'Unit 5 Fun with Shapes! Which round shape looks like an Onam Pookalam?',
    shapeTarget: 'circle',
    answer: 'Circle',
    choices: ['Circle', 'Square', 'Triangle', 'Rectangle'],
  },
  {
    id: 'mq6',
    chapterTag: 'Unit 6 · Friends in the Shelf',
    difficulty: 'beginner',
    kind: 'concept',
    prompt: 'Friends in the Shelf: Which number is MORE — 9 or 5?',
    promptMl: 'യൂണിറ്റ് 6 & 7 (കൂടുതൽ കുറവ്): 9 ആണോ 5 ആണോ കൂടുതൽ (More)?',
    spoken: 'Which number is more, nine or five?',
    motif: 'apple',
    answer: '9',
    choices: ['9', '5', '3', '2'],
  },
  {
    id: 'mq7',
    chapterTag: 'Unit 4 · Joyful Onam',
    difficulty: 'reader',
    kind: 'add',
    prompt: 'Joyful Onam: 1 bundle of 10 + 4 ones = ?',
    promptMl: 'യൂണിറ്റ് 4 (ഓണവിശേഷം): ഒരു പത്തിന്റെ കൂട്ടവും (10) 4 എണ്ണവും ചേർന്നാൽ എത്രയാകും?',
    spoken: 'Unit 4 Joyful Onam! Ten plus four equals how many?',
    countA: 10,
    countB: 4,
    motif: 'star',
    answer: '14',
    choices: ['12', '13', '14', '15'],
  },
  {
    id: 'mq8',
    chapterTag: 'Unit 7 · More and Less',
    difficulty: 'reader',
    kind: 'subtract',
    prompt: 'More and Less: 12 apples − 5 apples = ?',
    promptMl: 'യൂണിറ്റ് 7 (കൂടുതൽ കുറവ്): 12 ആപ്പിളിൽ നിന്ന് 5 എണ്ണം മാറ്റിയാൽ ബാക്കി എത്ര ആപ്പിൾ ഉണ്ടാകും?',
    spoken: 'Twelve apples minus five apples equals how many?',
    countA: 12,
    countB: 5,
    motif: 'apple',
    answer: '7',
    choices: ['6', '7', '8', '9'],
  },
];
