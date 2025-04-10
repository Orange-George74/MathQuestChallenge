import { create } from 'zustand';
import { shuffleArray } from '../math';

export type GamePhase = 'ready' | 'playing' | 'ended';
export type QuestionType = 'arithmetic' | 'geometry' | 'mixed';

export interface MathQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // Index of the correct answer (0-3)
  questionType: QuestionType;
}

export interface GameResult {
  id: number;
  correctAnswers: number;
  totalQuestions: number;
  title: string;
  score: number;
  timeSpent: number;
}

interface MathQuestState {
  gamePhase: GamePhase;
  currentQuestionIndex: number;
  questions: MathQuestion[];
  playerAnswers: number[];
  albertAnswers: number[];
  playerScore: number;
  albertScore: number;
  timer: number;
  timeStarted: number | null;
  gameHistory: GameResult[];
  
  // Actions
  startGame: () => void;
  restartGame: () => void;
  selectAnswer: (questionIndex: number, answerIndex: number) => void;
  goToNextQuestion: () => void;
  endGame: () => void;
  incrementTimer: () => void;
}

// Generate a batch of math questions
const generateMathQuestions = (): MathQuestion[] => {
  // Pre-defined list of kid-friendly questions organized by type
  
  // Helper function to create randomized answer options
const createRandomizedOptions = (correctAnswer: string, otherOptions: string[]): [string[], number] => {
  // Combine all options
  const allOptions = [correctAnswer, ...otherOptions];
  
  // Shuffle the options
  const shuffledOptions = shuffleArray([...allOptions]);
  
  // Find the index of the correct answer in the shuffled array
  const correctIndex = shuffledOptions.indexOf(correctAnswer);
  
  return [shuffledOptions, correctIndex];
};

// Addition questions (max 3)
const additionQuestions: MathQuestion[] = [
  (() => {
    const correctAnswer = "8";
    const [options, correctIndex] = createRandomizedOptions(correctAnswer, ["7", "9", "6"]);
    return {
      id: 0,
      question: "What is 3 + 5?",
      options,
      correctAnswer: correctIndex,
      questionType: 'arithmetic'
    };
  })(),
  (() => {
    const correctAnswer = "10";
    const [options, correctIndex] = createRandomizedOptions(correctAnswer, ["9", "11", "8"]);
    return {
      id: 1,
      question: "What is 4 + 6?",
      options,
      correctAnswer: correctIndex,
      questionType: 'arithmetic'
    };
  })(),
  (() => {
    const correctAnswer = "9";
    const [options, correctIndex] = createRandomizedOptions(correctAnswer, ["8", "10", "7"]);
    return {
      id: 2,
      question: "What is 2 + 7?",
      options,
      correctAnswer: correctIndex,
      questionType: 'arithmetic'
    };
  })()
];

// Subtraction questions (max 3)
const subtractionQuestions: MathQuestion[] = [
  (() => {
    const correctAnswer = "6";
    const [options, correctIndex] = createRandomizedOptions(correctAnswer, ["7", "5", "4"]);
    return {
      id: 3,
      question: "What is 9 - 3?",
      options,
      correctAnswer: correctIndex,
      questionType: 'arithmetic'
    };
  })(),
  (() => {
    const correctAnswer = "6";
    const [options, correctIndex] = createRandomizedOptions(correctAnswer, ["5", "7", "8"]);
    return {
      id: 4,
      question: "What is 10 - 4?",
      options,
      correctAnswer: correctIndex,
      questionType: 'arithmetic'
    };
  })(),
  (() => {
    const correctAnswer = "3";
    const [options, correctIndex] = createRandomizedOptions(correctAnswer, ["4", "2", "5"]);
    return {
      id: 5,
      question: "What is 8 - 5?",
      options,
      correctAnswer: correctIndex,
      questionType: 'arithmetic'
    };
  })()
];

// Multiplication questions (max 3)
const multiplicationQuestions: MathQuestion[] = [
  (() => {
    const correctAnswer = "6";
    const [options, correctIndex] = createRandomizedOptions(correctAnswer, ["5", "7", "8"]);
    return {
      id: 6,
      question: "What is 2 × 3?",
      options,
      correctAnswer: correctIndex,
      questionType: 'arithmetic'
    };
  })(),
  (() => {
    const correctAnswer = "9";
    const [options, correctIndex] = createRandomizedOptions(correctAnswer, ["6", "12", "8"]);
    return {
      id: 7,
      question: "What is 3 × 3?",
      options,
      correctAnswer: correctIndex,
      questionType: 'arithmetic'
    };
  })(),
  (() => {
    const correctAnswer = "10";
    const [options, correctIndex] = createRandomizedOptions(correctAnswer, ["12", "8", "15"]);
    return {
      id: 8,
      question: "What is 5 × 2?",
      options,
      correctAnswer: correctIndex,
      questionType: 'arithmetic'
    };
  })()
];

// Shape identification questions (max 3)
const shapeQuestions: MathQuestion[] = [
  (() => {
    const correctAnswer = "Triangle";
    const [options, correctIndex] = createRandomizedOptions(correctAnswer, ["Square", "Circle", "Rectangle"]);
    return {
      id: 9,
      question: "A shape with 3 sides is called a...",
      options,
      correctAnswer: correctIndex,
      questionType: 'geometry'
    };
  })(),
  (() => {
    const correctAnswer = "Square";
    const [options, correctIndex] = createRandomizedOptions(correctAnswer, ["Rectangle", "Triangle", "Circle"]);
    return {
      id: 10,
      question: "A shape with 4 equal sides is called a...",
      options,
      correctAnswer: correctIndex,
      questionType: 'geometry'
    };
  })(),
  (() => {
    const correctAnswer = "Circle";
    const [options, correctIndex] = createRandomizedOptions(correctAnswer, ["Square", "Triangle", "Rectangle"]);
    return {
      id: 11,
      question: "Which shape has no corners?",
      options,
      correctAnswer: correctIndex,
      questionType: 'geometry'
    };
  })()
];

// Counting and angle questions (max 3)
const countingQuestions: MathQuestion[] = [
  (() => {
    const correctAnswer = "3";
    const [options, correctIndex] = createRandomizedOptions(correctAnswer, ["4", "5", "6"]);
    return {
      id: 12,
      question: "How many corners does a triangle have?",
      options,
      correctAnswer: correctIndex,
      questionType: 'geometry'
    };
  })(),
  (() => {
    const correctAnswer = "0";
    const [options, correctIndex] = createRandomizedOptions(correctAnswer, ["1", "2", "Many"]);
    return {
      id: 13,
      question: "How many angles does a circle have?",
      options,
      correctAnswer: correctIndex,
      questionType: 'geometry'
    };
  })(),
  (() => {
    const correctAnswer = "4";
    const [options, correctIndex] = createRandomizedOptions(correctAnswer, ["3", "5", "6"]);
    return {
      id: 14,
      question: "How many sides does a rectangle have?",
      options,
      correctAnswer: correctIndex,
      questionType: 'geometry'
    };
  })()
];

// Visual composite shape questions (max 3)
const visualShapeQuestions: MathQuestion[] = [
  (() => {
    const correctAnswer = "Square and triangle";
    const [options, correctIndex] = createRandomizedOptions(correctAnswer, ["Circle and square", "Triangle and circle", "Rectangle and oval"]);
    return {
      id: 15,
      question: "A house shape is made from which two basic shapes?",
      options,
      correctAnswer: correctIndex,
      questionType: 'mixed'
    };
  })(),
  (() => {
    const correctAnswer = "5";
    const [options, correctIndex] = createRandomizedOptions(correctAnswer, ["4", "6", "7"]);
    return {
      id: 16,
      question: "How many corners does a house shape have?",
      options,
      correctAnswer: correctIndex,
      questionType: 'mixed'
    };
  })(),
  (() => {
    const correctAnswer = "Crescent";
    const [options, correctIndex] = createRandomizedOptions(correctAnswer, ["Triangle", "Square", "Hexagon"]);
    return {
      id: 17,
      question: "What shape looks like a circle with a bite taken out?",
      options,
      correctAnswer: correctIndex,
      questionType: 'mixed'
    };
  })()
];
  
  // Choose just 3 standard math problems (1 from each operation)
  const mathProblems = [
    shuffleArray(additionQuestions)[0],
    shuffleArray(subtractionQuestions)[0],
    shuffleArray(multiplicationQuestions)[0]
  ];
  
  // Select the rest from geometry and shape questions
  const geometryProblems = [
    ...shuffleArray(shapeQuestions).slice(0, 3),
    ...shuffleArray(countingQuestions).slice(0, 2),
    ...shuffleArray(visualShapeQuestions).slice(0, 2)
  ];
  
  // Combine and shuffle all questions
  const selectedQuestions: MathQuestion[] = [
    ...mathProblems,
    ...geometryProblems
  ];
  
  // Shuffle and return 10 questions
  return shuffleArray(selectedQuestions);
};

// These functions are preserved for future use but not active
const generateArithmeticQuestion = (id: number): MathQuestion => {
  const operations = ['+', '-'];
  const operationIndex = Math.floor(Math.random() * operations.length);
  const operation = operations[operationIndex];
  
  let num1, num2, answer, question, options;
  
  switch (operation) {
    case '+':
      num1 = Math.floor(Math.random() * 10) + 1; // Simpler numbers (1-10)
      num2 = Math.floor(Math.random() * 10) + 1;
      answer = num1 + num2;
      question = `What is ${num1} + ${num2}?`;
      break;
    case '-':
      num2 = Math.floor(Math.random() * 5) + 1; // Smaller subtraction (1-5)
      num1 = Math.floor(Math.random() * 5) + 5; // First number 5-10
      answer = num1 - num2;
      question = `What is ${num1} - ${num2}?`;
      break;
    default:
      num1 = Math.floor(Math.random() * 5) + 1;
      num2 = Math.floor(Math.random() * 5) + 1;
      answer = num1 + num2;
      question = `What is ${num1} + ${num2}?`;
  }
  
  // Generate 4 options with one correct answer
  options = [answer.toString()];
  
  // Generate 3 wrong options that are close to the answer
  while (options.length < 4) {
    const offset = Math.floor(Math.random() * 5) - 2; // -2 to +2 (smaller range)
    const wrongAnswer = answer + offset;
    
    // Ensure no duplicates and no negative answers
    if (!options.includes(wrongAnswer.toString()) && wrongAnswer > 0) {
      options.push(wrongAnswer.toString());
    }
  }
  
  // Shuffle the options
  options = shuffleArray(options);
  const correctAnswer = options.indexOf(answer.toString());
  
  return {
    id,
    question,
    options,
    correctAnswer,
    questionType: 'arithmetic'
  };
};

// This is kept for reference but we're using the predefined questions
const generateGeometryQuestion = (id: number): MathQuestion => {
  // Simple geometry questions for kids
  const questions = [
    {
      question: "How many sides does a triangle have?",
      answer: "3",
      options: ["3", "4", "5", "6"]
    },
    {
      question: "How many sides does a square have?",
      answer: "4",
      options: ["3", "4", "5", "6"]
    },
    {
      question: "Which shape has no corners?",
      answer: "Circle",
      options: ["Circle", "Square", "Triangle", "Rectangle"]
    },
    {
      question: "How many corners does a rectangle have?",
      answer: "4",
      options: ["3", "4", "5", "6"]
    }
  ];
  
  // Pick a random question
  const randomIndex = Math.floor(Math.random() * questions.length);
  const selectedQuestion = questions[randomIndex];
  
  // Shuffle the options
  const shuffledOptions = shuffleArray([...selectedQuestion.options]);
  const correctAnswer = shuffledOptions.indexOf(selectedQuestion.answer);
  
  return {
    id,
    question: selectedQuestion.question,
    options: shuffledOptions,
    correctAnswer,
    questionType: 'geometry'
  };
};

// Helper to determine Albert's answer based on player's performance
const determineAlbertAnswer = (
  playerAnswers: number[], 
  questions: MathQuestion[], 
  currentQuestionIndex: number
): number => {
  // Count player's correct answers so far
  const playerCorrectCount = playerAnswers.reduce((count, answer, index) => {
    // Only count previous answers
    if (index < currentQuestionIndex && answer === questions[index].correctAnswer) {
      return count + 1;
    }
    return count;
  }, 0);
  
  // Calculate success rate so far (as a percentage)
  const successRate = (playerCorrectCount / currentQuestionIndex) * 100;
  
  // Current question's correct answer
  const correctAnswer = questions[currentQuestionIndex].correctAnswer;
  
  // Player's answer for the current question
  const playerAnswer = playerAnswers[currentQuestionIndex];
  
  // If player answered incorrectly, Albert is more likely to pick the correct answer
  if (playerAnswer !== correctAnswer) {
    // 80% chance Albert picks the correct answer to help the player
    return Math.random() < 0.8 ? correctAnswer : Math.floor(Math.random() * 4);
  }
  
  // If player is doing very well (>80% correct), Albert might occasionally pick wrong answer
  if (successRate > 80) {
    // 30% chance Albert picks wrong to let player win
    return Math.random() < 0.3 ? 
      (correctAnswer + 1 + Math.floor(Math.random() * 3)) % 4 : // Wrong answer
      correctAnswer; // Correct answer
  }
  
  // If player is doing poorly (<40% correct), Albert will sometimes pick wrong
  if (successRate < 40) {
    // 60% chance Albert picks wrong to help player catch up
    return Math.random() < 0.6 ? 
      (correctAnswer + 1 + Math.floor(Math.random() * 3)) % 4 : // Wrong answer
      correctAnswer; // Correct answer
  }
  
  // Otherwise, Albert picks correct answer 70% of the time
  return Math.random() < 0.7 ? correctAnswer : Math.floor(Math.random() * 4);
};

// Calculate final game result and title
const calculateGameResult = (
  playerScore: number,
  albertScore: number,
  questions: MathQuestion[],
  playerAnswers: number[],
  timeStarted: number | null
): GameResult => {
  const correctAnswers = playerAnswers.reduce((count, answer, index) => {
    return answer === questions[index].correctAnswer ? count + 1 : count;
  }, 0);
  
  let title = "";
  
  if (correctAnswers >= 9) {
    title = "Math Genius";
  } else if (correctAnswers >= 7) {
    title = "Math Star";
  } else if (correctAnswers >= 5) {
    title = "Math Apprentice";
  } else {
    title = "Math Explorer";
  }
  
  // Calculate time spent
  const timeSpent = timeStarted ? Math.floor((Date.now() - timeStarted) / 1000) : 0;
  
  return {
    id: Date.now(),
    correctAnswers,
    totalQuestions: questions.length,
    title,
    score: playerScore,
    timeSpent
  };
};

export const useMathQuest = create<MathQuestState>((set, get) => ({
  gamePhase: 'ready',
  currentQuestionIndex: 0,
  questions: [],
  playerAnswers: [],
  albertAnswers: [],
  playerScore: 0,
  albertScore: 0,
  timer: 0,
  timeStarted: null,
  gameHistory: [],
  
  startGame: () => {
    const questions = generateMathQuestions();
    set({
      gamePhase: 'playing',
      currentQuestionIndex: 0,
      questions,
      playerAnswers: Array(questions.length).fill(-1), // -1 means unanswered
      albertAnswers: Array(questions.length).fill(-1),
      playerScore: 0,
      albertScore: 0,
      timer: 0,
      timeStarted: Date.now()
    });
  },
  
  restartGame: () => {
    set({
      gamePhase: 'ready',
      currentQuestionIndex: 0,
      questions: [],
      playerAnswers: [],
      albertAnswers: [],
      playerScore: 0,
      albertScore: 0,
      timer: 0,
      timeStarted: null
    });
  },
  
  selectAnswer: (questionIndex, answerIndex) => {
    const { 
      playerAnswers, 
      albertAnswers, 
      questions, 
      playerScore, 
      albertScore 
    } = get();
    
    if (questionIndex !== get().currentQuestionIndex) {
      return; // Prevent answering wrong question
    }
    
    // Record player's answer
    const newPlayerAnswers = [...playerAnswers];
    newPlayerAnswers[questionIndex] = answerIndex;
    
    // Determine Albert's answer
    const albertAnswer = determineAlbertAnswer(newPlayerAnswers, questions, questionIndex);
    const newAlbertAnswers = [...albertAnswers];
    newAlbertAnswers[questionIndex] = albertAnswer;
    
    // Update scores
    let newPlayerScore = playerScore;
    let newAlbertScore = albertScore;
    
    const correctAnswer = questions[questionIndex].correctAnswer;
    
    // Player answering correctly
    if (answerIndex === correctAnswer) {
      // If Albert also got it right, both get 5 points
      if (albertAnswer === correctAnswer) {
        newPlayerScore += 5;
        newAlbertScore += 5;
      } else {
        // Player got it right but Albert didn't, player gets 10 points
        newPlayerScore += 10;
      }
    } else {
      // Player wrong, Albert right
      if (albertAnswer === correctAnswer) {
        newAlbertScore += 10;
      }
      // Both wrong, no points
    }
    
    set({
      playerAnswers: newPlayerAnswers,
      albertAnswers: newAlbertAnswers,
      playerScore: newPlayerScore,
      albertScore: newAlbertScore
    });
  },
  
  goToNextQuestion: () => {
    const { currentQuestionIndex, questions } = get();
    
    if (currentQuestionIndex < questions.length - 1) {
      set({ currentQuestionIndex: currentQuestionIndex + 1 });
    } else {
      // If this was the last question, end the game
      get().endGame();
    }
  },
  
  endGame: () => {
    const { 
      playerScore, 
      albertScore, 
      questions, 
      playerAnswers, 
      timeStarted,
      gameHistory 
    } = get();
    
    // Calculate game result
    const result = calculateGameResult(
      playerScore, 
      albertScore, 
      questions, 
      playerAnswers, 
      timeStarted
    );
    
    // Add to game history
    const newHistory = [result, ...gameHistory];
    
    set({
      gamePhase: 'ended',
      gameHistory: newHistory
    });
  },
  
  incrementTimer: () => {
    set((state) => ({
      timer: state.timer + 1
    }));
  }
}));