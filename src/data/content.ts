/** All user-editable words, quiz memories, names, and media paths live here. */
export type QuizQuestion = {
  prompt: string;
  options: string[];
  thought: string;
};

export const content = {
  herName: 'Sahista',
  myName: 'Sahil',
  birthday: '3 December',
  introEyebrow: 'A little surprise, made with love',
  introAccent: 'For my favourite person',
  introTitle: 'Happy Birthday, Sahista',
  introSubtitle: 'Before you blow out your candles, take a little walk through our story.',
  beginLabel: 'Begin our story',
  quizEyebrow: 'A little trip down memory lane',
  quizHelper: 'Choose the answer that feels right. There are no wrong answers here.',
  questionLabel: 'Memory',
  thoughtHeading: 'A little thought from me…',
  nextLabel: 'Next memory',
  finishLabel: 'Open your birthday letter',
  finalEyebrow: 'From my heart to yours',
  finalSubtitle: 'A story that is still being written',
  finalHeading: 'To the girl who became my forever',
  finalLetter: `My dearest Sahista,\n\nIt all started in 2014, when you used to come to my home for tuition. We were in Class 8, two kids with childish minds, and we used to fight so much. I never imagined that the girl I argued with so often would become the person who means this much to me.\n\nSomewhere between those little fights and ordinary days, something changed. I cannot point to the exact moment. I only know that you slowly became someone I could not stop thinking about.\n\nThen came 16 July 2015 — the day I gathered the courage to tell you how I felt. It may look like an ordinary date to everyone else, but it has never been ordinary to me. It has stayed with me for years, even becoming a familiar date throughout my family. That is how deeply one little day became part of our story.\n\nThere were moments when I had almost lost hope. And yet, look at where we are today. From two children in Class 8 to two people building a future together. When I look back, I would not change the way our story began.\n\nFor your birthday, I wish you a life in which you feel loved, valued, understood and free to be yourself. I hope I can make you happy in the way you have always wanted to be happy. I know I am not perfect. I will annoy you, make silly jokes, and sometimes get things wrong. But I promise to keep learning how to love you better.\n\nLet me be your entertainer, your reason to laugh on difficult days, and your partner in all the madness. And please, keep being my listener — for my endless stories, random thoughts, strange ideas and all the things I sometimes struggle to put into words.\n\nNot every day will be the same. Some days will be beautiful; some will test our patience. But I want us to keep making this life interesting. Let us tease each other, laugh at silly things, travel, make memories, disagree over absolutely unnecessary things, and keep finding reasons to choose each other.\n\nIf anyone asks which date changed my life, I will always have the same answer: 16 July 2015. That was the day I told you I wanted you in my life. And today, I still want that. Tomorrow, and all the tomorrows after it.\n\nHappy Birthday, my favourite person. From the boy who fell for you in 2014 to the man who gets to call you his fiancée today: I truly love you.\n\nHere's to our next chapter, together.\n\nAlways yours,\nSahil`,
  finalSignOff: 'Happy Birthday, my love',
  closingLine: 'I would choose you, in every version of our story.',
  replayLabel: 'Read our story again',
  galleryHeading: 'Little pieces of us',
  galleryCaption: 'Add your favourite photographs in the public/photos folder and list their paths here.',
  musicLabel: 'A song for us',
  musicPlayLabel: 'Play music',
  musicPauseLabel: 'Pause music',
  musicMissingTitle: 'Add your song at public/music/our-song.mp3',
  musicPath: '/music/our-song.mp3',
  // Add images to public/photos and put their paths here, e.g. '/photos/first-date.jpg'.
  photos: [] as string[],
  photoAltPrefix: 'A memory of Sahista and Sahil',
  questions: [
    { prompt: 'Where did our story quietly begin?', options: ['At a tuition class', 'At my home, when you came for tuition', 'At a school picnic', 'On a random phone call'], thought: 'At my home, back in 2014. Such an ordinary beginning for a story that became so extraordinary. I still smile thinking about those days.' },
    { prompt: 'Which class were we in when this little story began?', options: ['Class 6', 'Class 7', 'Class 8', 'Class 10'], thought: 'Class 8. We were so young, with so much growing up still ahead of us. We had no idea what life was quietly setting in motion.' },
    { prompt: 'What did we seem to do quite a lot in the beginning?', options: ['Sing together', 'Fight over silly things', 'Cook together', 'Plan holidays'], thought: 'We fought a lot! Who knew all those silly arguments would become some of the sweetest beginnings of my favourite story?' },
    { prompt: 'Which year did I first realise you were becoming someone special?', options: ['2012', '2013', '2014', '2016'], thought: '2014. Somewhere between the everyday moments, you became impossible to ignore. I cannot explain the exact moment, but I remember how it felt.' },
    { prompt: 'Which date will always have a special place in my heart?', options: ['14 February 2015', '16 July 2015', '3 December 2015', '1 January 2016'], thought: '16 July 2015. A date that became part of my passwords, my memories, and even a little part of my family’s everyday life. It will always mean something to me.' },
    { prompt: 'What did I do on 16 July 2015?', options: ['I proposed to you', 'I bought you a gift', 'We went on a trip', 'We watched a movie'], thought: 'I finally gathered the courage to tell you how I felt. That one moment has stayed with me through every chapter since.' },
    { prompt: 'What do I hope to be for you, even on difficult days?', options: ['Your personal chef', 'Your entertainer and reason to laugh', 'Your strict teacher', 'Your alarm clock'], thought: 'Your entertainer, always ready with a silly joke or a little madness. I hope I can make life lighter, even when the day is not easy.' },
    { prompt: 'What do I want our life together to be?', options: ['Perfect every single day', 'Quiet and predictable', 'An adventure full of laughter and memories', 'A life without disagreements'], thought: 'An adventure. Not every day will be the same, and we will not always agree. But I hope we keep listening, laughing, travelling, growing and choosing each other.' }
  ] satisfies QuizQuestion[],
  answerFeedback: [
    'That is one of my favourite parts of our story.',
    'I love that you remember it too.',
    'Even this answer makes me smile. It is our memory, after all.',
    'There is no wrong answer when we are remembering us.'
  ]
} as const;
