// Defines difficulty levels for math problems
export type Difficulty = 'easy' | 'medium' | 'hard' | 'veryHard';

// Structure for a math problem
export interface MathProblem {
  text: string;
  correctAnswer: number;
}

// Generate random number between min and max (inclusive)
export const getRandomNumber = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Generate a math problem based on round number
export const generateMathProblem = (round: number): MathProblem => {
  // Define difficulty based on round number
  let difficulty: Difficulty;
  
  if (round <= 3) {
    difficulty = 'easy'; // Addition and subtraction
  } else if (round <= 7) {
    difficulty = 'medium'; // Multiplication and division
  } else if (round <= 9) {
    difficulty = 'hard'; // Combined operations (2 operations)
  } else {
    difficulty = 'veryHard'; // Complex problems with 3 operations and parentheses
  }
  
  // Generate problem based on difficulty
  if (difficulty === 'easy') {
    return generateEasyProblem();
  } else if (difficulty === 'medium') {
    return generateMediumProblem();
  } else if (difficulty === 'hard') {
    return generateHardProblem();
  } else {
    return generateVeryHardProblem();
  }
};

// Generate easy math problem (addition, subtraction)
const generateEasyProblem = (): MathProblem => {
  const isAddition = Math.random() > 0.5;
  let num1, num2, answer, operation;
  
  if (isAddition) {
    num1 = getRandomNumber(1, 20);
    num2 = getRandomNumber(1, 20);
    answer = num1 + num2;
    operation = '+';
  } else {
    // Ensure the result is positive for subtraction
    num1 = getRandomNumber(5, 20);
    num2 = getRandomNumber(1, num1);
    answer = num1 - num2;
    operation = '-';
  }
  
  return {
    text: `${num1} ${operation} ${num2}`,
    correctAnswer: answer
  };
};

// Generate medium math problem (multiplication, division)
const generateMediumProblem = (): MathProblem => {
  const isMultiplication = Math.random() > 0.5;
  let num1, num2, answer, operation;
  
  if (isMultiplication) {
    num1 = getRandomNumber(2, 12);
    num2 = getRandomNumber(2, 10);
    answer = num1 * num2;
    operation = '×';
  } else {
    // Ensure clean division (no remainders)
    num2 = getRandomNumber(2, 10);
    const multiplier = getRandomNumber(1, 10);
    num1 = num2 * multiplier;
    answer = num1 / num2;
    operation = '÷';
  }
  
  return {
    text: `${num1} ${operation} ${num2}`,
    correctAnswer: answer
  };
};

// Generate hard math problem (two operations)
const generateHardProblem = (): MathProblem => {
  // Choose two operations
  const operations = ['+', '-', '×', '÷'];
  const operation1 = operations[getRandomNumber(0, 3)];
  const operation2 = operations[getRandomNumber(0, 3)];
  
  // Generate numbers based on operations
  let num1 = getRandomNumber(2, 10);
  let num2 = getRandomNumber(2, 10);
  let num3 = getRandomNumber(2, 10);
  
  // Adjust numbers for division to ensure clean division
  if (operation1 === '÷' || operation2 === '÷') {
    if (operation1 === '÷') {
      const multiplier = getRandomNumber(1, 5);
      num1 = num2 * multiplier;
    }
    if (operation2 === '÷') {
      const multiplier = getRandomNumber(1, 5);
      num2 = num3 * multiplier;
    }
  }
  
  // Calculate answer
  let answer = calculateMultiOperation(num1, num2, num3, operation1, operation2);
  
  return {
    text: `${num1} ${operation1} ${num2} ${operation2} ${num3}`,
    correctAnswer: answer
  };
};

// Generate very hard math problem (three operations with parentheses)
const generateVeryHardProblem = (): MathProblem => {
  // Choose operations
  const operations = ['+', '-', '×', '÷'];
  const operation1 = operations[getRandomNumber(0, 3)];
  const operation2 = operations[getRandomNumber(0, 1)]; // Limit to + and - for easier understanding
  
  // Generate numbers
  let num1 = getRandomNumber(2, 10);
  let num2 = getRandomNumber(2, 10);
  let num3 = getRandomNumber(2, 5);
  
  // Adjust numbers for division to ensure clean division
  if (operation1 === '÷') {
    const multiplier = getRandomNumber(1, 5);
    num1 = num2 * multiplier;
  }
  
  // Calculate the result inside parentheses
  let parenResult: number;
  if (operation1 === '+') parenResult = num1 + num2;
  else if (operation1 === '-') parenResult = num1 - num2;
  else if (operation1 === '×') parenResult = num1 * num2;
  else parenResult = num1 / num2;
  
  // Calculate final answer
  let answer: number;
  if (operation2 === '+') answer = parenResult + num3;
  else answer = parenResult - num3;
  
  return {
    text: `(${num1} ${operation1} ${num2}) ${operation2} ${num3}`,
    correctAnswer: answer
  };
};

// Helper function to calculate result of multiple operations
const calculateMultiOperation = (
  num1: number, 
  num2: number, 
  num3: number, 
  operation1: string, 
  operation2: string
): number => {
  // First calculate num1 operation1 num2
  let intermediateResult: number;
  
  if (operation1 === '+') intermediateResult = num1 + num2;
  else if (operation1 === '-') intermediateResult = num1 - num2;
  else if (operation1 === '×') intermediateResult = num1 * num2;
  else intermediateResult = num1 / num2;
  
  // Then calculate the result operation2 num3
  let finalResult: number;
  
  if (operation2 === '+') finalResult = intermediateResult + num3;
  else if (operation2 === '-') finalResult = intermediateResult - num3;
  else if (operation2 === '×') finalResult = intermediateResult * num3;
  else finalResult = intermediateResult / num3;
  
  return finalResult;
};

// Generate incorrect answers that are close to the correct answer
export const generateIncorrectAnswers = (correctAnswer: number, count: number): number[] => {
  const incorrectAnswers: number[] = [];
  const usedAnswers = new Set<number>([correctAnswer]);
  
  // Calculate the range for "close" answers based on the correct answer
  const isCorrectAnswerSmall = Math.abs(correctAnswer) < 10;
  const maxDiff = isCorrectAnswerSmall ? 3 : Math.max(5, Math.floor(correctAnswer * 0.2));
  
  // Generate close but incorrect answers
  for (let i = 0; i < count - 1; i++) {
    let diff = getRandomNumber(1, maxDiff);
    if (Math.random() > 0.5) diff = -diff;
    
    let incorrectAnswer = correctAnswer + diff;
    
    // Ensure we don't use the same incorrect answer twice
    while (usedAnswers.has(incorrectAnswer)) {
      diff = getRandomNumber(1, maxDiff);
      if (Math.random() > 0.5) diff = -diff;
      incorrectAnswer = correctAnswer + diff;
    }
    
    incorrectAnswers.push(incorrectAnswer);
    usedAnswers.add(incorrectAnswer);
  }
  
  // Generate one significantly wrong answer
  let largeDiff = getRandomNumber(
    Math.max(maxDiff + 1, Math.floor(correctAnswer * 0.3)),
    Math.max(10, Math.floor(correctAnswer * 0.5))
  );
  if (Math.random() > 0.5) largeDiff = -largeDiff;
  
  let significantlyWrongAnswer = correctAnswer + largeDiff;
  
  // Ensure we don't duplicate answers
  while (usedAnswers.has(significantlyWrongAnswer)) {
    largeDiff = getRandomNumber(
      Math.max(maxDiff + 1, Math.floor(correctAnswer * 0.3)),
      Math.max(10, Math.floor(correctAnswer * 0.5))
    );
    if (Math.random() > 0.5) largeDiff = -largeDiff;
    significantlyWrongAnswer = correctAnswer + largeDiff;
  }
  
  incorrectAnswers.push(significantlyWrongAnswer);
  
  return incorrectAnswers;
};

// Shuffle an array using Fisher-Yates algorithm
export const shuffleArray = <T>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};
