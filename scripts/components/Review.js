function Review({ questions, onRestart }) {
  return (
    <div className="max-w-3xl mx-auto">
      <div
        className="bg-white rounded-xl shadow-lg p-6"
        style={{ margin: '30px' }}
      >
        <div className="flex justify-center mb-6">
          <img src="asset/quizo250.png" alt="Quizo" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Revisão
        </h2>

        <div className="space-y-6">
          {questions.map((question, index) => (
            <div
              key={question.id}
              className={`border-2 rounded-lg p-5 transition-all duration-300 ${
                question.checked
                  ? 'border-green-500 bg-green-50'
                  : 'border-red-500 bg-red-50'
              }`}
            >
              <h4 className="font-bold text-gray-800 mb-3">
                Pergunta {index + 1}: {question.question}
              </h4>
              <p className="text-sm text-gray-600 mb-3">
                <span className="font-medium">Tipo:</span> {question.type}
              </p>

              {question.type === 'type1' && (
                <div className="mb-3">
                  <p className="font-medium text-gray-700 mb-2">Opções:</p>
                  <ul className="space-y-2 ml-2">
                    {question.options.map((option, i) => (
                      <li
                        key={i}
                        className={`flex items-center p-2 rounded ${
                          i === question.correctAnswer
                            ? 'bg-green-100 text-green-800 font-medium'
                            : ''
                        } ${
                          i === question.answer && i !== question.correctAnswer
                            ? 'bg-red-100 text-red-800'
                            : ''
                        }`}
                      >
                        {i === question.correctAnswer ? (
                          <span className="text-green-600 mr-2">✓</span>
                        ) : i === question.answer ? (
                          <span className="text-red-600 mr-2">✗</span>
                        ) : null}
                        {option}
                        {i === question.answer &&
                          i !== question.correctAnswer && (
                            <span className="ml-2 text-xs">(sua resposta)</span>
                          )}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3">
                    <span className="font-medium">Sua resposta:</span>{' '}
                    <span
                      className={
                        question.checked ? 'text-green-600' : 'text-red-600'
                      }
                    >
                      {question.answer !== null
                        ? question.options[question.answer]
                        : 'Nenhuma resposta'}
                    </span>
                  </p>
                </div>
              )}

              {question.type === 'type2' && (
                <div className="mb-3">
                  <p className="font-medium text-gray-700 mb-2">Opções:</p>
                  <ul className="space-y-2 ml-2">
                    {question.options.map((option, i) => (
                      <li
                        key={i}
                        className={`flex items-center p-2 rounded ${
                          question.correctAnswers.includes(i)
                            ? 'bg-green-100 text-green-800 font-medium'
                            : ''
                        } ${
                          question.answer?.includes(i) &&
                          !question.correctAnswers.includes(i)
                            ? 'bg-red-100 text-red-800'
                            : ''
                        }`}
                      >
                        {question.correctAnswers.includes(i) ? (
                          <span className="text-green-600 mr-2">✓</span>
                        ) : question.answer?.includes(i) ? (
                          <span className="text-red-600 mr-2">✗</span>
                        ) : null}
                        {option}
                        {question.answer?.includes(i) &&
                          !question.correctAnswers.includes(i) && (
                            <span className="ml-2 text-xs">(sua resposta)</span>
                          )}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3">
                    <span className="font-medium">Sua resposta:</span>{' '}
                    <span
                      className={
                        question.checked ? 'text-green-600' : 'text-red-600'
                      }
                    >
                      {question.answer && question.answer.length > 0
                        ? question.answer
                            .map((i) => question.options[i])
                            .join(', ')
                        : 'Nenhuma resposta'}
                    </span>
                  </p>
                </div>
              )}

              {question.type === 'type3' && (
                <div className="mb-3">
                  <p>
                    <span className="font-medium">Sua resposta:</span>{' '}
                    <span className="text-gray-700">
                      {question.answer || 'Nenhuma resposta'}
                    </span>
                  </p>
                  <p className="mt-2">
                    <span className="font-medium">Resposta esperada:</span>{' '}
                    <span className="text-gray-700">{question.answerHint}</span>
                  </p>
                </div>
              )}

              <p
                className={`font-medium ${
                  question.checked ? 'text-green-600' : 'text-red-600'
                }`}
              >
                Resultado: {question.checked ? 'Correta' : 'Incorreta'}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={onRestart}
            className="px-6 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-medium rounded-lg hover:from-primary-600 hover:to-secondary-600 transition-all duration-300"
          >
            Fazer Novo Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
