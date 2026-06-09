function shuffle(array) {
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateMultipleChoice(vocab, allVocab) {
  const word = vocab[Math.floor(Math.random() * vocab.length)];
  const correctAnswer = word.es;
  const distractors = allVocab
    .filter(v => v.es !== correctAnswer)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map(v => v.es);
  const options = shuffle([correctAnswer, ...distractors]);

  return {
    type: 'multiple',
    prompt: `¿Qué significa "${word.de}"?`,
    correctAnswer,
    options,
    word,
    promptDe: word.de,
  };
}

function generateReverseMultipleChoice(vocab, allVocab) {
  const word = vocab[Math.floor(Math.random() * vocab.length)];
  const correctAnswer = word.de;
  const distractors = allVocab
    .filter(v => v.de !== correctAnswer)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map(v => v.de);
  const options = shuffle([correctAnswer, ...distractors]);

  return {
    type: 'multiple-reverse',
    prompt: `¿Cómo se dice "${word.es}" en alemán?`,
    correctAnswer,
    options,
    word,
    promptEs: word.es,
  };
}

function generateTrueFalse(vocab) {
  const word = vocab[Math.floor(Math.random() * vocab.length)];
  const isTrue = Math.random() < 0.5;
  const fakeTranslation = vocab
    .filter(v => v.de !== word.de)
    .sort(() => Math.random() - 0.5)
    .map(v => v.es)[0];

  const displayed = isTrue
    ? { de: word.de, es: word.es }
    : { de: word.de, es: fakeTranslation };

  return {
    type: 'truefalse',
    prompt: `"${displayed.de}" significa "${displayed.es}"`,
    correctAnswer: isTrue ? 'Verdadero' : 'Falso',
    isTrue,
    word,
    displayed,
  };
}

function generateTranslation(vocab, allVocab) {
  const word = vocab[Math.floor(Math.random() * vocab.length)];
  const direction = Math.random() < 0.5 ? 'de2es' : 'es2de';

  if (direction === 'de2es') {
    return {
      type: 'translate',
      prompt: `Traduce al español: "${word.de}"`,
      correctAnswer: word.es,
      word,
      direction: 'de2es',
    };
  } else {
    return {
      type: 'translate',
      prompt: `Traduce al alemán: "${word.es}"`,
      correctAnswer: word.de,
      word,
      direction: 'es2de',
    };
  }
}

const questionTypes = [
  generateMultipleChoice,
  generateReverseMultipleChoice,
  generateTrueFalse,
  generateTranslation,
];

export function generateQuestions(lessonVocab, allVocab, count = 8) {
  const allWords = [...lessonVocab];
  if (allWords.length < 4) {
    return generateQuestionsBasic(lessonVocab, count);
  }

  const questions = [];
  const usedIndices = new Set();

  for (let i = 0; i < count; i++) {
    const typeIndex = i % questionTypes.length;
    const generator = questionTypes[typeIndex];
    const question = generator(allWords, [...allVocab, ...allWords]);
    questions.push(question);
  }

  return questions;
}

function generateQuestionsBasic(vocab, count) {
  const questions = [];
  for (let i = 0; i < count; i++) {
    const word = vocab[i % vocab.length];
    const isDE = i % 2 === 0;
    questions.push({
      type: 'translate',
      prompt: isDE
        ? `Traduce al español: "${word.de}"`
        : `Traduce al alemán: "${word.es}"`,
      correctAnswer: isDE ? word.es : word.de,
      word,
      direction: isDE ? 'de2es' : 'es2de',
    });
  }
  return questions;
}
