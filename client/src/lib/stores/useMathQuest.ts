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
  const questionTypes: QuestionType[] = ['arithmetic', 'geometry', 'mixed'];
  const questions: MathQuestion[] = [];
  
  // Generate 10 questions (2-3 of each type)
  for (let i = 0; i < 10; i++) {
    const questionType = questionTypes[i % 3];
    
    // Generate question based on type
    if (questionType === 'arithmetic') {
      questions.push(generateArithmeticQuestion(i));
    } else if (questionType === 'geometry') {
      questions.push(generateGeometryQuestion(i));
    } else {
      // Mixed questions can be either arithmetic or simple word problems
      questions.push(Math.random() < 0.5 ? 
        generateArithmeticQuestion(i) : 
        generateGeometryQuestion(i));
    }
  }
  
  return questions;
};

// Generate an arithmetic question
const generateArithmeticQuestion = (id: number): MathQuestion => {
  const operations = ['+', '-', '×', '÷'];
  const operationIndex = Math.floor(Math.random() * operations.length);
  const operation = operations[operationIndex];
  
  let num1, num2, answer, question, options;
  
  switch (operation) {
    case '+':
      num1 = Math.floor(Math.random() * 50) + 1;
      num2 = Math.floor(Math.random() * 50) + 1;
      answer = num1 + num2;
      question = `What is ${num1} + ${num2}?`;
      break;
    case '-':
      num1 = Math.floor(Math.random() * 50) + 50; // Ensure positive result
      num2 = Math.floor(Math.random() * num1);
      answer = num1 - num2;
      question = `What is ${num1} - ${num2}?`;
      break;
    case '×':
      num1 = Math.floor(Math.random() * 12) + 1;
      num2 = Math.floor(Math.random() * 12) + 1;
      answer = num1 * num2;
      question = `What is ${num1} × ${num2}?`;
      break;
    case '÷':
      num2 = Math.floor(Math.random() * 12) + 1;
      const factor = Math.floor(Math.random() * 12) + 1;
      num1 = num2 * factor; // Ensure clean division
      answer = factor;
      question = `What is ${num1} ÷ ${num2}?`;
      break;
    default:
      num1 = Math.floor(Math.random() * 20) + 1;
      num2 = Math.floor(Math.random() * 20) + 1;
      answer = num1 + num2;
      question = `What is ${num1} + ${num2}?`;
  }
  
  // Generate 4 options with one correct answer
  options = [answer.toString()];
  
  // Generate 3 wrong options that are close to the answer
  while (options.length < 4) {
    const offset = Math.floor(Math.random() * 10) - 5; // -5 to +4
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

// Generate a geometry question
const generateGeometryQuestion = (id: number): MathQuestion => {
  const questionTypes = [
    'rectangle-area',
    'triangle-area',
    'perimeter',
    'square-area',
    'angles'
  ];
  
  const type = questionTypes[Math.floor(Math.random() * questionTypes.length)];
  let question, answer, options;
  
  switch (type) {
    case 'rectangle-area':
      const width = Math.floor(Math.random() * 10) + 2;
      const height = Math.floor(Math.random() * 10) + 2;
      answer = width * height;
      question = `What is the area of a rectangle with width ${width} and height ${height}?`;
      break;
    case 'triangle-area':
      const base = Math.floor(Math.random() * 10) + 2;
      const triangleHeight = Math.floor(Math.random() * 10) + 2;
      answer = Math.floor((base * triangleHeight) / 2);
      question = `What is the area of a triangle with base ${base} and height ${triangleHeight}?`;
      break;
    case 'perimeter':
      const side1 = Math.floor(Math.random() * 10) + 2;
      const side2 = Math.floor(Math.random() * 10) + 2;
      answer = 2 * (side1 + side2);
      question = `What is the perimeter of a rectangle with sides ${side1} and ${side2}?`;
      break;
    case 'square-area':
      const side = Math.floor(Math.random() * 10) + 2;
      answer = side * side;
      question = `What is the area of a square with side length ${side}?`;
      break;
    case 'angles':
      const angle1 = Math.floor(Math.random() * 80) + 10;
      const angle2 = Math.floor(Math.random() * 80) + 10;
      answer = 180 - angle1 - angle2;
      question = `If two angles in a triangle measure ${angle1}° and ${angle2}°, what is the third angle?`;
      break;
    default:
      const radius = Math.floor(Math.random() * 10) + 1;
      answer = Math.floor(2 * Math.PI * radius);
      question = `What is the approximate circumference of a circle with radius ${radius}? (Use 3.14 for π)`;
  }
  
  // Generate 4 options with one correct answer
  options = [answer.toString()];
  
  // Generate 3 wrong options that are close to the answer
  while (options.length < 4) {
    const offset = Math.floor(Math.random() * 10) - 5; // -5 to +4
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