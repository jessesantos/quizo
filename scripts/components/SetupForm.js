function SetupForm({ topic, numQuestions, onStart, onChange }) {
  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 space-y-6">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <img
              src="assets/quizo250.png"
              alt="Logo"
              className="w-64 mx-auto"
            />
          </div>
          <p className="text-gray-600 mt-2">Configure seu quiz personalizado</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Tema:
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => onChange('topic', e.target.value)}
              placeholder="Ex: tecnologia, história, ciência"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Número de Perguntas:
            </label>
            <input
              type="number"
              value={numQuestions}
              onChange={(e) =>
                onChange('numQuestions', parseInt(e.target.value))
              }
              min="1"
              max="20"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
        </div>

        <button
          onClick={onStart}
          className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-bold py-3 rounded-lg hover:from-primary-600 hover:to-secondary-600 transition-all duration-300 transform hover:scale-105"
        >
          Iniciar Quiz
        </button>
      </div>
    </div>
  );
}
