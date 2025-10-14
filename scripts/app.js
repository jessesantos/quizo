// scripts/app.js

function App() {
  const [state, setState] = React.useState({
    topic: 'tecnologia',
    numQuestions: 5,
    questions: [],
    quizStarted: false,
    quizCompleted: false,
    loading: false,
    currentQuestionIndex: 0,
    userAnswers: [],
    showReview: false,
  });

  const handleChange = (key, value) =>
    setState((prev) => ({ ...prev, [key]: value }));

  const startQuiz = async () => {
    const { topic, numQuestions } = state;

    if (!topic || numQuestions < 1) {
      alert('Por favor, informe o tema e a quantidade de perguntas.');
      return;
    }

    setState((prev) => ({ ...prev, loading: true }));

    try {
      // Definir a distribuição entre tipos de perguntas
      const type1Count = Math.max(1, Math.floor(numQuestions * 0.4));
      const type2Count = Math.max(1, Math.floor(numQuestions * 0.4));
      const type3Count = Math.max(1, numQuestions - type1Count - type2Count);

      // Montar o prompt
      const prompt = `Gere exatamente ${numQuestions} perguntas de quiz seguindo este schema JSON: ${SCHEMA}. 
        Gere ${type1Count} perguntas do tipo type1 (múltipla escolha com uma resposta correta), 
        ${type2Count} perguntas do tipo type2 (múltipla escolha com múltiplas respostas corretas) 
        e ${type3Count} pergunta(s) do tipo type3 (resposta em texto livre). 
        Use o campo "type" para indicar o tipo da pergunta. 
        As perguntas devem ser sobre ${topic}. 
        Retorne APENAS um array JSON com as ${numQuestions} perguntas, sem explicações adicionais. 
        Cada pergunta deve ter o campo "id" com um valor único, o campo "question" com o texto da pergunta, 
        o campo "options" com 4 opções para perguntas type1 e type2, 
        o campo "correctAnswer" (índice 0-3) para type1, 
        o campo "correctAnswers" (array de índices 0-3) para type2, 
        e o campo "checked" inicializado como false. 
        Para type3, inclua também o campo "answerHint" com uma dica de resposta.`;

      // Chamada à API Gemini
      const response = await callGeminiAPI(prompt);

      // Extrair o conteúdo JSON da resposta
      const text = response.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const jsonStr = text
        .replace(/```json\n?/g, '')
        .replace(/```/g, '')
        .trim();
      const questions = JSON.parse(jsonStr);

      // Validação e correção
      const validQuestions = validateAndFixQuestions(questions);

      if (validQuestions.length === 0) {
        throw new Error('Nenhuma pergunta válida foi gerada pela API.');
      }

      // Inicializar respostas do usuário
      const userAnswers = Array(validQuestions.length).fill(null);

      // Atualizar estado do App
      setState((prev) => ({
        ...prev,
        questions: validQuestions,
        userAnswers,
        loading: false,
        quizStarted: true,
        currentQuestionIndex: 0,
      }));
    } catch (error) {
      console.error('Erro ao gerar perguntas:', error);
      alert('Falha ao gerar perguntas. Detalhes: ' + error.message);
      setState((prev) => ({ ...prev, loading: false }));
    }
  };

  const handleAnswer = (answer) => {
    const { currentQuestionIndex, userAnswers } = state;
    const newUserAnswers = [...userAnswers];
    newUserAnswers[currentQuestionIndex] = answer;
    setState((prev) => ({ ...prev, userAnswers: newUserAnswers }));
  };

  const handleCheck = async () => {
    const { questions, userAnswers, currentQuestionIndex } = state;
    const currentQuestion = questions[currentQuestionIndex];
    const userAnswer = userAnswers[currentQuestionIndex];

    // Atualizar a resposta do usuário na pergunta
    const updatedQuestions = [...questions];
    updatedQuestions[currentQuestionIndex] = {
      ...currentQuestion,
      answer: userAnswer,
    };

    setState((prev) => ({ ...prev, questions: updatedQuestions }));

    // Se for a última pergunta, finalizar o quiz
    if (currentQuestionIndex === questions.length - 1) {
      await finishQuiz(updatedQuestions);
    } else {
      // Ir para a próxima pergunta
      setState((prev) => ({
        ...prev,
        currentQuestionIndex: currentQuestionIndex + 1,
      }));
    }
  };

  const finishQuiz = async (questionsWithAnswers) => {
    setState((prev) => ({ ...prev, loading: true }));

    try {
      // Criar um array com as perguntas e respostas do usuário
      const questionsForReview = questionsWithAnswers.map((q, index) => ({
        ...q,
        answer: state.userAnswers[index],
      }));

      // Montar o prompt para correção
      const prompt =
        `Avalie as seguintes perguntas e respostas do usuário com base no schema JSON: ${SCHEMA}. 
        Para cada pergunta, verifique se a resposta do usuário está correta e defina o campo "checked" como true ou false.
        Para perguntas type1, verifique se o índice da resposta corresponde ao "correctAnswer".
        Para perguntas type2, verifique se o array de respostas corresponde exatamente ao "correctAnswers".
        Para perguntas type3, avalie se a resposta do usuário está próxima da "answerHint" em significado.
        Retorne APENAS o array JSON corrigido, sem explicações adicionais.` +
        JSON.stringify(questionsForReview);

      // Chamada à API Gemini para correção
      const response = await callGeminiAPI(prompt);

      // Extrair o conteúdo JSON da resposta
      const text = response.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const jsonStr = text
        .replace(/```json\n?/g, '')
        .replace(/```/g, '')
        .trim();
      const correctedQuestions = JSON.parse(jsonStr);

      setState((prev) => ({
        ...prev,
        questions: correctedQuestions,
        quizCompleted: true,
        loading: false,
      }));
    } catch (error) {
      console.error('Erro ao corrigir perguntas:', error);
      alert('Falha ao corrigir perguntas. Detalhes: ' + error.message);
      setState((prev) => ({ ...prev, loading: false }));
    }
  };

  const restartQuiz = () => {
    setState({
      topic: 'tecnologia',
      numQuestions: 5,
      questions: [],
      quizStarted: false,
      quizCompleted: false,
      loading: false,
      currentQuestionIndex: 0,
      userAnswers: [],
      showReview: false,
    });
  };

  const showReview = () => {
    setState((prev) => ({ ...prev, showReview: true }));
  };

  const {
    topic,
    numQuestions,
    questions,
    quizStarted,
    quizCompleted,
    loading,
    currentQuestionIndex,
    userAnswers,
    showReview: reviewState, // Renomeado para evitar conflito de nomes
  } = state;

  if (loading) {
    return <Loading text="Gerando perguntas..." />;
  }

  if (reviewState) {
    return <Review questions={questions} onRestart={restartQuiz} />;
  }

  if (quizCompleted) {
    return (
      <Result
        questions={questions}
        onReview={showReview}
        onRestart={restartQuiz}
      />
    );
  }

  if (quizStarted && questions.length > 0) {
    return (
      <QuestionCard
        question={questions[currentQuestionIndex]}
        index={currentQuestionIndex}
        userAnswer={userAnswers[currentQuestionIndex]}
        onAnswer={handleAnswer}
        onCheck={handleCheck}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-4xl mx-auto w-full">
        <SetupForm
          topic={topic}
          numQuestions={numQuestions}
          onStart={startQuiz}
          onChange={handleChange}
        />
      </div>
    </div>
  );
}

ReactDOM.render(<App />, document.getElementById('root'));
