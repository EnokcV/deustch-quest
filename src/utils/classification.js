export function getClassification(percentage) {
  if (percentage >= 80) {
    return {
      level: 'Deutsch Meister',
      rank: 'meister',
      emoji: '🏆',
      description: '¡Excelente! Dominas el vocabulario alemán.',
    };
  }
  if (percentage >= 50) {
    return {
      level: 'Fortgeschritten',
      rank: 'fortgeschritten',
      emoji: '🌟',
      description: '¡Buen trabajo! Sigues progresando.',
    };
  }
  return {
    level: 'Anfänger',
    rank: 'anfanger',
    emoji: '🌱',
    description: 'Sigue practicando para mejorar.',
  };
}
