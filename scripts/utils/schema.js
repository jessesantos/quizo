// scripts/utils/schema.js

// Schema JSON
const SCHEMA = JSON.stringify({
  header: {
    title: 'Estrutura de Questionário',
    description:
      "Schema JSON para representar diferentes tipos de perguntas em um questionário: type1 (múltipla escolha com uma resposta correta), type2 (múltipla escolha com múltiplas respostas corretas) e type3 (resposta em texto livre). Cada pergunta inclui campos para verificação ('checked': boolean indicando se a resposta do usuário está correta) e 'answer' (resposta fornecida ou corrigida). Para geração por LLM: gere aleatoriamente ou conforme quantidades especificadas (ex: type1: 5, type2: 3, type3: 2). Ao corrigir, a LLM deve retornar o JSON idêntico com 'checked' atualizado para true/false baseado na correção e 'answer' ajustado para o valor correto ou avaliação.",
    version: '1.1',
    author: 'Gemini',
    generationQuantities: {
      type1: 'aleatorio_ou_especifico (ex: 5)',
      type2: 'aleatorio_ou_especifico (ex: 3)',
      type3: 'aleatorio_ou_especifico (ex: 2)',
      instructionForLLM:
        "Entenda o contexto: gere perguntas conforme schemas. Ao receber uma pergunta com 'answer' do usuário, corrija retornando o mesmo JSON com 'checked' (true se correto, false se não) e 'answer' atualizado para a forma correta se necessário.",
    },
  },
  schemas: {
    type1: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Identificador único da pergunta',
        },
        question: { type: 'string', description: 'Texto da pergunta' },
        options: {
          type: 'array',
          items: { type: 'string' },
          minItems: 4,
          maxItems: 4,
          description: 'Lista de 4 opções de resposta',
        },
        correctAnswer: {
          type: 'integer',
          minimum: 0,
          maximum: 3,
          description: 'Índice da opção correta (0-3)',
        },
        answer: {
          type: ['integer', 'null'],
          minimum: 0,
          maximum: 3,
          description:
            'Resposta fornecida pelo usuário (índice) ou corrigida; null inicialmente',
        },
        checked: {
          type: 'boolean',
          description:
            "True se a 'answer' matches 'correctAnswer', false caso contrário; definido na correção",
        },
      },
      required: [
        'id',
        'question',
        'options',
        'correctAnswer',
        'answer',
        'checked',
      ],
      additionalProperties: false,
    },
    type2: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Identificador único da pergunta',
        },
        question: { type: 'string', description: 'Texto da pergunta' },
        options: {
          type: 'array',
          items: { type: 'string' },
          minItems: 4,
          maxItems: 4,
          description: 'Lista de 4 opções de resposta',
        },
        correctAnswers: {
          type: 'array',
          items: { type: 'integer', minimum: 0, maximum: 3 },
          minItems: 1,
          description:
            'Lista de índices das opções corretas (pode ser mais de uma)',
        },
        answer: {
          type: ['array', 'null'],
          items: { type: 'integer', minimum: 0, maximum: 3 },
          description:
            'Resposta fornecida pelo usuário (lista de índices) ou corrigida; null inicialmente',
        },
        checked: {
          type: 'boolean',
          description:
            "True se a 'answer' matches exatamente 'correctAnswers' (em conjunto), false caso contrário; definido na correção",
        },
      },
      required: [
        'id',
        'question',
        'options',
        'correctAnswers',
        'answer',
        'checked',
      ],
      additionalProperties: false,
    },
    type3: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Identificador único da pergunta',
        },
        question: { type: 'string', description: 'Texto da pergunta' },
        answerHint: {
          type: 'string',
          description: 'Dica ou resposta esperada (opcional para validação)',
        },
        maxLength: {
          type: 'integer',
          description: 'Comprimento máximo da resposta em texto (opcional)',
        },
        answer: {
          type: ['string', 'null'],
          description:
            'Resposta fornecida pelo usuário (texto) ou corrigida; null inicialmente',
        },
        checked: {
          type: 'boolean',
          description:
            "True se a 'answer' corresponde à expectativa (baseado em hint ou avaliação LLM), false caso contrário; definido na correção",
        },
      },
      required: ['id', 'question', 'answer', 'checked'],
      additionalProperties: false,
    },
  },
});
