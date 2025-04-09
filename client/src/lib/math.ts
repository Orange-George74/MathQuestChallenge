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
  // Make sure only one number has two digits at most
  const num1 = getRandomNumber(2, 9); // Single digit
  const num2 = getRandomNumber(10, 25); // Two digits but small
  const answer = num1 + num2;
  
  return {
    text: `${num1} + ${num2}`,
    correctAnswer: answer
  };
};

// Generate subtraction problem (for rounds 3-4)
const generateSubtractionProblem = (): MathProblem => {
  // Make sure we have a two-digit number minus a single digit
  const num1 = getRandomNumber(15, 25); // Two digits but small
  const num2 = getRandomNumber(5, 9); // Single digit
  const answer = num1 - num2;
  
  return {
    text: `${num1} - ${num2}`,
    correctAnswer: answer
  };
};

// Generate multiplication problem (for rounds 5-6)
const generateMultiplicationProblem = (): MathProblem => {
  // Keep both numbers single digit to make it simpler for children
  const num1 = getRandomNumber(2, 9);
  const num2 = getRandomNumber(2, 9);
  const answer = num1 * num2;
  
  return {
    text: `${num1} × ${num2}`,
    correctAnswer: answer
  };
};

// Generate division problem (for rounds 7-8)
const generateDivisionProblem = (): MathProblem => {
  // Make division easy with single-digit divisor and single-digit quotient
  const num2 = getRandomNumber(2, 5);  // divisor (small)
  const answer = getRandomNumber(2, 9); // quotient (result)
  const num1 = num2 * answer;  // dividend
  
  return {
    text: `${num1} ÷ ${num2}`,
    correctAnswer: answer
  };
};

// Generate combination problem (for rounds 9-10)
const generateCombinationProblem = (): MathProblem => {
  // Create simple combination problems with + or - and × 
  // Keep numbers small to make it child-friendly
  
  // Decide if we use + or -
  const isAddition = Math.random() > 0.5;
  const operation = isAddition ? '+' : '-';
  
  // Keep multiplication part simple with small numbers
  const num2 = getRandomNumber(2, 5);
  const num3 = getRandomNumber(2, 5);
  const multiplicationResult = num2 * num3;
  
  let num1, answer;
  
  if (isAddition) {
    // For addition: num1 + (num2 × num3)
    num1 = getRandomNumber(5, 15);
    answer = num1 + multiplicationResult;
  } else {
    // For subtraction: num1 - (num2 × num3)
    // Make sure num1 is large enough
    num1 = multiplicationResult + getRandomNumber(5, 15);
    answer = num1 - multiplicationResult;
  }
  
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
  try {
    // Sanity checks
    if (typeof correctAnswer !== 'number' || isNaN(correctAnswer)) {
      console.error("Invalid correctAnswer:", correctAnswer);
      return Array(count).fill(0).map((_, i) => i + 1); // Fallback values
    }
    
    // Ensure count is valid
    const safeCount = Math.max(1, Math.min(count, 10));
    
    const incorrectAnswers: number[] = [];
    const usedAnswers = new Set<number>([correctAnswer]);
    
    // Ensure correctAnswer is within valid range
    const safeCorrectAnswer = Math.max(0, Math.min(100, correctAnswer));
    
    // Calculate the range for "close" answers based on the correct answer
    const isCorrectAnswerSmall = Math.abs(safeCorrectAnswer) < 10;
    const maxDiff = isCorrectAnswerSmall ? 3 : Math.max(3, Math.min(10, Math.floor(safeCorrectAnswer * 0.2)));
    
    // Generate close but incorrect answers
    let attempts = 0;
    for (let i = 0; i < safeCount - 1 && attempts < 100; i++) {
      attempts++;
      
      let diff = getRandomNumber(1, maxDiff);
      if (Math.random() > 0.5) diff = -diff;
      
      let incorrectAnswer = safeCorrectAnswer + diff;
      
      // Ensure the answer is valid (0-100 range)
      incorrectAnswer = Math.max(0, Math.min(100, incorrectAnswer));
      
      // Check if the answer is already used
      let retryAttempts = 0;
      while (usedAnswers.has(incorrectAnswer) && retryAttempts < 10) {
        retryAttempts++;
        
        diff = getRandomNumber(1, maxDiff);
        if (Math.random() > 0.5) diff = -diff;
        incorrectAnswer = safeCorrectAnswer + diff;
        
        // Ensure the answer is valid (0-100 range)
        incorrectAnswer = Math.max(0, Math.min(100, incorrectAnswer));
      }
      
      // If we've hit our retry limit, create a more different answer
      if (retryAttempts >= 10) {
        incorrectAnswer = Math.max(0, Math.min(100, safeCorrectAnswer + (safeCorrectAnswer < 50 ? 10 : -10)));
      }
      
      // If the answer is still duplicate (rare case), use a fixed offset value
      if (usedAnswers.has(incorrectAnswer)) {
        incorrectAnswer = i + 20; // Use index plus offset to ensure uniqueness
      }
      
      incorrectAnswers.push(incorrectAnswer);
      usedAnswers.add(incorrectAnswer);
    }
    
    // Generate one significantly wrong answer
    let largeDiff = 10; // Default value
    
    try {
      largeDiff = getRandomNumber(
        Math.max(maxDiff + 1, Math.floor(safeCorrectAnswer * 0.3)),
        Math.max(10, Math.floor(safeCorrectAnswer * 0.5))
      );
    } catch (error) {
      console.error("Error generating large diff:", error);
      // Use default value
    }
    
    if (Math.random() > 0.5) largeDiff = -largeDiff;
    
    let significantlyWrongAnswer = safeCorrectAnswer + largeDiff;
    
    // Ensure the answer is valid (0-100 range)
    significantlyWrongAnswer = Math.max(0, Math.min(100, significantlyWrongAnswer));
    
    // If by some chance it's still a duplicate, use a fixed value far from correct answer
    if (usedAnswers.has(significantlyWrongAnswer)) {
      significantlyWrongAnswer = safeCorrectAnswer < 50 ? 90 : 10;
    }
    
    incorrectAnswers.push(significantlyWrongAnswer);
    
    // If we somehow didn't generate enough answers, pad with sequential numbers
    while (incorrectAnswers.length < safeCount) {
      let padValue = incorrectAnswers.length * 10 + 5;
      if (!usedAnswers.has(padValue) && padValue !== safeCorrectAnswer) {
        incorrectAnswers.push(padValue);
        usedAnswers.add(padValue);
      } else {
        incorrectAnswers.push((safeCorrectAnswer + incorrectAnswers.length + 50) % 100);
      }
    }
    
    return incorrectAnswers;
  } catch (error) {
    console.error("Error in generateIncorrectAnswers:", error);
    // Return a safe fallback in case of any errors
    return Array(count).fill(0).map((_, i) => (correctAnswer + i + 10) % 100);
  }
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
