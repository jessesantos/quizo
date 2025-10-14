// scripts/utils/helpers.js

function validateQuestion(q) {
  return q.id && q.question && q.checked !== undefined;
}

function validateAndFixQuestions(questions) {
  const arr = Array.isArray(questions) ? questions : [questions];
  return arr
    .map((q) => ({
      ...q,
      type:
        q.correctAnswer !== undefined
          ? 'type1'
          : q.correctAnswers !== undefined
          ? 'type2'
          : 'type3',
    }))
    .filter(validateQuestion);
}
