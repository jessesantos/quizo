function QuestionCard({ question, index, userAnswer, onAnswer, onCheck }) {
  return (
    <div class="flex items-center justify-center h-screen">
      <div
        className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-6"
        style={{ margin: '30px' }}
      >
        <div className="flex justify-center mb-6">
          <img src="asset/quizo250.png" alt="Quizo" />
        </div>
        <div className="mb-6">
          <h3 className="text-xl font-bold text-gray-800">
            {question.question}
          </h3>
          <div className="mt-2 text-sm text-gray-500">Pergunta {index + 1}</div>
        </div>

        {question.type === 'type1' && (
          <div className="space-y-3">
            {question.options.map((opt, i) => (
              <label
                key={i}
                className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                  userAnswer === i
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-primary-300'
                }`}
              >
                <input
                  type="radio"
                  name={`q${index}`}
                  checked={userAnswer === i}
                  onChange={() => onAnswer(i)}
                  className="h-5 w-5 text-primary-600 focus:ring-primary-500"
                />
                <span className="ml-3 text-gray-700">{opt}</span>
              </label>
            ))}
          </div>
        )}

        {question.type === 'type2' && (
          <div className="space-y-3">
            {question.options.map((opt, i) => (
              <label
                key={i}
                className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                  userAnswer?.includes(i)
                    ? 'border-secondary-500 bg-secondary-50'
                    : 'border-gray-200 hover:border-secondary-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={userAnswer?.includes(i)}
                  onChange={(e) => {
                    const newSel = e.target.checked
                      ? [...(userAnswer || []), i]
                      : userAnswer.filter((x) => x !== i);
                    onAnswer(newSel);
                  }}
                  className="h-5 w-5 text-secondary-600 rounded focus:ring-secondary-500"
                />
                <span className="ml-3 text-gray-700">{opt}</span>
              </label>
            ))}
          </div>
        )}

        {question.type === 'type3' && (
          <div className="mt-4">
            <textarea
              rows="4"
              value={userAnswer || ''}
              onChange={(e) => onAnswer(e.target.value)}
              placeholder="Digite sua resposta aqui..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500"
            />
          </div>
        )}

        <div className="mt-8">
          <button
            onClick={onCheck}
            className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-bold py-3 rounded-lg hover:from-primary-600 hover:to-secondary-600 transition-all duration-300"
          >
            Checar Resposta
          </button>
        </div>
      </div>
    </div>
  );
}
