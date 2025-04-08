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
  // Always ensure answers are between 0-100 and are whole numbers
  
  // Round 1-2: Addition
  if (round <= 2) {
    return generateAdditionProblem();
  } 
  // Round 3-4: Subtraction
  else if (round <= 4) {
    return generateSubtractionProblem();
  } 
  // Round 5-6: Multiplication
  else if (round <= 6) {
    return generateMultiplicationProblem();
  } 
  // Round 7-8: Division
  else if (round <= 8) {
    return generateDivisionProblem();
  } 
  // Round 9-10: Combination of + or - with × (no parentheses)
  else {
    return generateCombinationProblem();
  }
};

// Generate addition problem (for rounds 1-2)
const generateAdditionProblem = (): MathProblem => {
  // Generate two numbers that add up to a value between 0-100
  const answer = getRandomNumber(10, 100);
  const num1 = getRandomNumber(1, answer - 1);
  const num2 = answer - num1;
  
  return {
    text: `${num1} + ${num2}`,
    correctAnswer: answer
  };
};

// Generate subtraction problem (for rounds 3-4)
const generateSubtractionProblem = (): MathProblem => {
  // Generate two numbers with a positive difference
  const num1 = getRandomNumber(10, 100);
  const num2 = getRandomNumber(1, num1);
  const answer = num1 - num2;
  
  return {
    text: `${num1} - ${num2}`,
    correctAnswer: answer
  };
};

// Generate multiplication problem (for rounds 5-6)
const generateMultiplicationProblem = (): MathProblem => {
  // Generate two numbers that multiply to a value between 0-100
  let num1, num2, answer;
  
  // Find factors that multiply to <=100
  do {
    num1 = getRandomNumber(2, 10);
    num2 = getRandomNumber(2, 10);
    answer = num1 * num2;
  } while (answer > 100);
  
  return {
    text: `${num1} × ${num2}`,
    correctAnswer: answer
  };
};

// Generate division problem (for rounds 7-8)
const generateDivisionProblem = (): MathProblem => {
  // Generate two numbers with a whole number quotient between 0-100
  const num2 = getRandomNumber(2, 10);  // divisor
  const answer = getRandomNumber(1, 10); // quotient (result)
  const num1 = num2 * answer;  // dividend
  
  return {
    text: `${num1} ÷ ${num2}`,
    correctAnswer: answer
  };
};

// Generate combination problem (for rounds 9-10)
const generateCombinationProblem = (): MathProblem => {
  // Create combination problems with + or - and × (no parentheses)
  // Without parentheses, multiplication is performed first
  
  // Decide if we use + or -
  const isAddition = Math.random() > 0.5;
  const operation = isAddition ? '+' : '-';
  
  let num1, num2, num3, answer;
  
  // Generate numbers that result in a whole number between 0-100
  do {
    // First, generate multiplication part (num2 × num3)
    num2 = getRandomNumber(2, 10);
    num3 = getRandomNumber(2, 10);
    const multiplicationResult = num2 * num3;
    
    // Then, determine num1 to get final result between 0-100
    if (isAddition) {
      // For addition, product + num1 should be <=100
      answer = getRandomNumber(multiplicationResult, 100);
      num1 = answer - multiplicationResult;
    } else {
      // For subtraction, num1 - product should be >=0 and <=100
      num1 = getRandomNumber(multiplicationResult, multiplicationResult + 100);
      answer = num1 - multiplicationResult;
    }
  } while (answer < 0 || answer > 100 || !Number.isInteger(answer));
  
  return {
    text: `${num1} ${operation} ${num2} × ${num3}`,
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
