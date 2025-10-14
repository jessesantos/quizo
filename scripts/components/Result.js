function Result({ questions, onReview, onRestart }) {
  const correctCount = questions.filter((q) => q.checked).length;
  const totalCount = questions.length;
  const score = Math.round((correctCount / totalCount) * 100);

  return (
    <div class="flex items-center justify-center h-screen">
      <div
        className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8"
        style={{ margin: '30px' }}
      >
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <img src="asset/quizo250.png" alt="Quizo" />
          </div>

          <div className="my-8">
            <div className="inline-block bg-gradient-to-r from-primary-100 to-secondary-100 rounded-full p-1">
              <div className="bg-white rounded-full p-8">
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  Resultado Final
                </h3>
                <p className="text-gray-600 mb-4">
                  Você acertou {correctCount} de {totalCount} perguntas.
                </p>
                <div className="relative">
                  <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
                    {score}%
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
            <button
              onClick={onReview}
              className="px-6 py-3 bg-primary-500 text-white font-medium rounded-lg hover:bg-primary-600 transition-colors duration-300"
            >
              Revisar Respostas
            </button>
            <button
              onClick={onRestart}
              className="px-6 py-3 bg-secondary-500 text-white font-medium rounded-lg hover:bg-secondary-600 transition-colors duration-300"
            >
              Fazer Novo Quiz
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
