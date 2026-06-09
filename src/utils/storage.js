const KEY = 'deutsch-quest';

const defaultState = {
  completedLessons: [],
  lessonScores: {},
  lessonCorrect: {},
  lessonTotal: {},
  totalScore: 0,
  totalCorrect: 0,
  totalAnswered: 0,
};

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      return { ...defaultState, ...JSON.parse(raw) };
    }
  } catch (e) {
    // ignore
  }
  return { ...defaultState };
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    // ignore
  }
}

export function resetState() {
  localStorage.removeItem(KEY);
}
