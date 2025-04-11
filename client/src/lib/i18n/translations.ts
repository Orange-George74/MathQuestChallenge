// Translations for the MathQuest games
export type LanguageCode = 'en' | 'zh';

// Fix for TypeScript typing issues with nested objects
export interface TranslationDictionary {
  [key: string]: string | string[] | Record<string, string>;
}

export interface TranslationSet {
  [language: string]: TranslationDictionary;
}

export const translations: TranslationSet = {
  en: {
    // Common UI elements
    title: "MathQuest",
    startGame: "START GAME",
    ready: "Ready to start your math adventure?",
    pressStart: "Press the START GAME button below to begin!",
    howToPlay: "How to Play",
    totalScore: "Total Series Score:",
    classroom: "Orange Web3 Classroom",
    round: "Round",
    of: "of",
    selectTwoCards: "Select two cards that will produce the target result when combined with the given operation.",
    targetText: "TARGET",
    homeCard: "Home Card",
    timeElapsed: "Time Elapsed",
    findMatching: "Find",
    matchingCards: "matching cards",
    checkAnswer: "Check Answer",
    shapeProgress: "Shape Snap Progress",
    gameStatus: "Game Status",
    score: "Score",
    length: "Length",
    weight: "Weight",
    volume: "Volume",
    lengthCategory: "Length Category",
    weightCategory: "Weight Category",
    volumeCategory: "Volume Category",
    system: "System",
    convertText: "Convert:",
    magicHelp: "Magic Help! (5 pts)",
    currentRound: "Current Round",
    roundsComplete: "Rounds Complete",
    averageScore: "Average Score per Round",
    whatLearned: "What you learned",
    continueNext: "Continue to Next Game",
    
    // Game over and celebrations
    continue: "Continue",
    gameOver: "Game Over!",
    gameComplete: "Game Complete!",
    yourScore: "Your Score",
    correctAnswers: "Correct Answers",
    nextGame: "Next Game",
    congratulations: "Congratulations!",
    completedGames: "You've completed all five math games!",
    playAgain: "Play Again",
    
    // Game levels
    levelChampion: "Math Champion",
    levelMaster: "Math Master",
    levelExplorer: "Math Explorer",
    levelApprentice: "Math Apprentice",
    levelAnt: "Little Math Ant",
    
    // Level descriptions
    descriptionChampion: "Outstanding! You have a brilliant math mind!",
    descriptionMaster: "Excellent work! You have great math skills!",
    descriptionExplorer: "Good job! You're making progress on your math journey!",
    descriptionApprentice: "Keep practicing! You're on your way to becoming a math master!",
    descriptionAnt: "Everyone starts somewhere! Keep trying and you'll improve!",
    
    // Final Celebration
    finalCongrats: "Congratulations! 🎓",
    finishedGames: "You've finished all five math games!",
    yourFinalScore: "Your Final Score",
    dedication: "You've demonstrated amazing math skills! Keep practicing and studying mathematics - it's the key to unlocking many exciting opportunities in life.",
    reminder: "Remember, every great mathematician started just like you - one problem at a time!",
    
    // Game 1: Colorful Challenge
    colorfulTitle: "MathQuest: The Colorful Challenge",
    colorfulInstructions: "Solve the math problem in the blue square by clicking on the correct answer. Find answers in the colored squares around the problem.",
    colorfulProblems: [
      "Problems 1-2: Addition",
      "Problems 3-4: Subtraction",
      "Problems 5-6: Multiplication",
      "Problems 7-8: Division",
      "Problems 9-10: Combined operations"
    ],
    
    // Game 2: Challenge Mania
    maniaTitle: "MathQuest: Challenge Mania",
    maniaInstructions1: "A deck of 20 number cards appears on the left side of the screen. On the right, you'll see two squares: the upper square displays a math operation (+, -, ×, ÷), and the lower square shows a target result.",
    maniaInstructions2: "Your goal is to select two numbers from the card deck that, when combined using the operation in the upper square, equal the number in the lower square.",
    maniaInstructions3: "Race against the timer to complete each round before time runs out!",
    maniaScoring: "Scoring:",
    maniaScoringDetails: [
      "Below 30 seconds: 100 points - Math Lightning Champ",
      "30 to 35 seconds: 90 points - Speedy Solver",
      "35 to 40 seconds: 80 points - Quick Thinker", 
      "40 to 45 seconds: 60 points - Math Maverick",
      "45 to 50 seconds: 50 points - Problem Pro",
      "Over 50 seconds: 40 points - Little Math Whiz"
    ],
    
    // Game 3: Measurement Showdown
    measurementTitle: "MathQuest: Measurement Showdown",
    measurementInstructions1: "Test your knowledge of different measurement units! First, choose between the Metric or Imperial system. Then, convert values between different units.",
    measurementInstructions2: "Each correct answer earns 10 points. Each incorrect answer costs 5 points. Try to get the highest score!",
    metricSystemChoice: "Choose Your Measurement System",
    metricSystem: "Metric System",
    imperialSystem: "Imperial System",
    metricUsage: "Used in most countries worldwide",
    imperialUsage: "Used in the United States",
    lengthLabel: "Length",
    weightLabel: "Weight",
    volumeLabel: "Volume",
    metricLength: "Length: km, m, cm, mm",
    metricWeight: "Weight: t, kg, g, mg",
    metricVolume: "Volume: L, dL, cL, mL",
    imperialLength: "Length: mi, yd, ft, in",
    imperialWeight: "Weight: lb, oz",
    imperialVolume: "Volume: gal, qt, pt, cup",
    loadingMeasurement: "Loading your measurement challenge...",
    helpUsed: "Help Used",
    convert: "Convert",
    to: "to",
    measurementRounds: "Game includes 10 rounds: 4 length problems, 3 weight problems, and 3 volume problems.",
    
    // Game 4: Shape Snap
    shapeSnapTitle: "MathQuest: Shape Snap",
    shapeSnapInstructions1: "Learn about shapes and their attributes! In this game, you'll see a home card and several shape cards. Your goal is to identify all the cards that match the home card based on a specific attribute.",
    shapeSnapInstructions2: "Click on cards that match the home card by sharing the same shape type or color. The matching criteria will be shown at the top of the game board.",
    shapeTypes: "Shape Types",
    colors: "Colors",
    loadingShapes: "Loading shapes...",
    shapeSnapScoring: "Scoring:",
    shapeSnapScoringDetails: [
      "+10 points for each correct round",
      "-5 points penalty for incorrect answers (once per round)",
      "Use the Check Answer button when you've selected all matching cards",
      "Complete all 10 rounds to finish the game"
    ],
    
    // Game 5: 101 with Albert
    albertTitle: "MathQuest: 101 with Albert",
    albertInstructions1: "\"101 with Albert\" is a fun math game where you compete against a friendly math student named Albert! You'll both answer a series of fun math and geometry questions, trying to earn the highest score!",
    albertInstructions2: "Each round presents a simple math problem with four possible answers. You'll select your answer first, then Albert will make his choice. Watch his face change as he thinks! After both selections, you'll see who got it right.",
    albertScoring: "Scoring:",
    albertScoringDetails: [
      "+10 points for each correct answer",
      "+5 bonus points when you answer before Albert",
      "First to reach 101 points wins the game!",
      "Win the game for a big bonus to your series score!"
    ],
    
    // MathQuest UI elements
    albertThinking: "Albert is thinking...",
    albertWaiting: "Albert is waiting for your answer",
    bothCorrect: "You both got it right!",
    userCorrect: "You got it right! Albert made a mistake.",
    albertCorrect: "Albert got it right! Try again next time.",
    bothWrong: "Neither of you got it right this time.",
    loadingQuestions: "Loading questions...",
    playerScore: "Your Score",
    albertScore: "Albert's Score",
    you: "You",
    albert: "Albert",
    correct: "✓ Correct",
    nextQuestion: "Next Question",
    albertCompletion: "Complete all 10 rounds to see if you can get to 101 points before Albert!",
    
    // Language selection
    selectLanguage: "Select Language",
    english: "English",
    chinese: "中文 (Chinese)"
  },
  
  zh: {
    // Common UI elements
    title: "数学任务",
    startGame: "开始游戏",
    ready: "准备好开始你的数学冒险了吗？",
    pressStart: "点击下方的开始游戏按钮开始！",
    howToPlay: "如何游戏",
    totalScore: "系列总分：",
    classroom: "橙色网络3课堂",
    scoreboard: "计分板",
    round: "回合",
    of: "之",
    selectTwoCards: "选择两张卡片，当与给定运算符结合时将产生目标结果。",
    targetText: "目标",
    homeCard: "主卡片",
    timeElapsed: "已用时间",
    findMatching: "找出",
    matchingCards: "匹配卡片",
    checkAnswer: "检查答案",
    shapeProgress: "形状匹配进度",
    gameStatus: "游戏状态",
    score: "分数",
    lengthText: "长度",
    weightText: "重量",
    volumeText: "体积",
    lengthCategory: "长度类别",
    weightCategory: "重量类别",
    volumeCategory: "体积类别",
    system: "系统",
    convertText: "转换：",
    magicHelp: "魔法帮助！（5分）",
    currentRound: "当前回合",
    roundsComplete: "已完成回合",
    averageScore: "每回合平均分数",
    whatLearned: "你学到了什么",
    continueNext: "继续到下一个游戏",
    currentScore: "当前分数",
    roundProgress: "回合进度",
    selectedCards: "已选牌",
    noCardsSelected: "尚未选择牌",
    correct: "正确",
    incorrect: "错误",
    points: "分数",
    game: "游戏",
    yourScoreText: "你的得分",
    
    // Game over and celebrations
    continue: "继续",
    gameOver: "游戏结束！",
    gameComplete: "游戏完成！",
    yourScore: "你的分数",
    correctAnswers: "正确答案",
    nextGame: "下一个游戏",
    congratulations: "恭喜！",
    completedGames: "你已完成所有五个数学游戏！",
    playAgain: "再玩一次",
    
    // Game levels
    levelChampion: "数学冠军",
    levelMaster: "数学大师",
    levelExplorer: "数学探索者",
    levelApprentice: "数学学徒",
    levelAnt: "数学小蚂蚁",
    
    // Level descriptions
    descriptionChampion: "太棒了！你有一个聪明的数学头脑！",
    descriptionMaster: "出色的工作！你有很好的数学技能！",
    descriptionExplorer: "做得好！你在数学之旅中取得了进步！",
    descriptionApprentice: "继续练习！你正在成为数学大师的路上！",
    descriptionAnt: "每个人都是从某处开始的！继续尝试，你会进步的！",
    
    // Final Celebration
    finalCongrats: "恭喜！🎓",
    finishedGames: "你已经完成了所有五个数学游戏！",
    yourFinalScore: "你的最终分数",
    dedication: "你展示了惊人的数学技能！继续练习和学习数学 - 这是打开生活中许多令人兴奋机会的关键。",
    reminder: "记住，每位伟大的数学家都像你一样开始 - 一次解决一个问题！",
    
    // Game 1: Colorful Challenge
    colorfulTitle: "数学任务：多彩挑战",
    colorfulInstructions: "解决蓝色方块中的数学问题，点击正确答案。在周围的彩色方块中寻找答案。",
    colorfulProblems: [
      "问题1-2：加法",
      "问题3-4：减法",
      "问题5-6：乘法",
      "问题7-8：除法",
      "问题9-10：混合运算"
    ],
    
    // Game 2: Challenge Mania
    maniaTitle: "数学任务：挑战狂热",
    maniaInstructions1: "屏幕左侧会出现20张数字卡片。在右侧，你会看到两个方块：上方显示数学运算符（+, -, ×, ÷），下方显示目标结果。",
    maniaInstructions2: "你的目标是从卡片中选择两个数字，当使用上方的运算符进行计算时，等于下方的结果。",
    maniaInstructions3: "与计时器赛跑，在时间结束前完成每一轮！",
    maniaScoring: "评分：",
    maniaScoringDetails: [
      "30秒以下：100分 - 数学闪电冠军",
      "30至35秒：90分 - 快速解题者",
      "35至40秒：80分 - 快速思考者", 
      "40至45秒：60分 - 数学专家",
      "45至50秒：50分 - 问题能手",
      "超过50秒：40分 - 小数学天才"
    ],
    
    // Game 3: Measurement Showdown
    measurementTitle: "数学任务：测量对决",
    measurementInstructions1: "测试你对不同计量单位的了解！首先，选择公制或英制系统。然后，在不同单位之间进行转换。",
    measurementInstructions2: "每个正确答案获得10分。每个错误答案扣5分。尽量获得最高分！",
    metricSystemChoice: "选择你的测量系统",
    metricSystem: "公制系统",
    imperialSystem: "英制系统",
    metricUsage: "全球大多数国家使用",
    imperialUsage: "美国使用",
    lengthLabel: "长度",
    weightLabel: "重量",
    volumeLabel: "体积",
    metricLength: "长度：千米，米，厘米，毫米",
    metricWeight: "重量：吨，千克，克，毫克",
    metricVolume: "体积：升，分升，厘升，毫升",
    imperialLength: "长度：英里，码，英尺，英寸",
    imperialWeight: "重量：磅，盎司",
    imperialVolume: "体积：加仑，夸脱，品脱，杯",
    loadingMeasurement: "加载测量挑战中...",
    helpUsed: "已使用帮助",
    convert: "转换",
    to: "到",
    measurementRounds: "游戏包括10轮：4个长度问题，3个重量问题和3个体积问题。",
    
    // Game 4: Shape Snap
    shapeSnapTitle: "数学任务：形状匹配",
    shapeSnapInstructions1: "了解形状及其属性！在这个游戏中，你会看到一张主卡片和几张形状卡片。你的目标是找出所有与主卡片基于特定属性匹配的卡片。",
    shapeSnapInstructions2: "点击与主卡片共享相同形状类型或颜色的卡片。匹配标准将显示在游戏板顶部。",
    shapeTypes: "形状类型",
    colors: "颜色",
    loadingShapes: "加载形状中...",
    shapeSnapScoring: "评分：",
    shapeSnapScoringDetails: [
      "每轮正确+10分",
      "错误答案-5分惩罚（每轮一次）",
      "选择所有匹配卡片后使用检查答案按钮",
      "完成所有10轮以完成游戏"
    ],
    
    // Game 5: 101 with Albert
    albertTitle: "数学任务：与阿尔伯特一起101",
    albertInstructions1: "与阿尔伯特一起101是一个有趣的数学游戏，你将与友好的数学学生阿尔伯特竞争！你们都将回答一系列有趣的数学和几何问题，努力获得最高分！",
    albertInstructions2: "每轮呈现一个简单的数学问题，有四个可能的答案。你先选择你的答案，然后阿尔伯特会做出他的选择。看着他的表情随着思考而变化！在双方选择后，你会看到谁答对了。",
    albertScoring: "评分：",
    albertScoringDetails: [
      "每个正确答案+10分",
      "比阿尔伯特更快回答得到+5分奖励",
      "第一个达到101分的人获胜！",
      "赢得游戏可以获得系列总分的巨大奖励！"
    ],
    
    // MathQuest UI elements
    albertThinking: "阿尔伯特正在思考...",
    albertWaiting: "阿尔伯特正在等待你的答案",
    bothCorrect: "你们都答对了！",
    userCorrect: "你答对了！阿尔伯特犯了错误。",
    albertCorrect: "阿尔伯特答对了！下次再接再厉。",
    bothWrong: "这次你们都答错了。",
    loadingQuestions: "加载问题中...",
    playerScore: "你的分数",
    albertScore: "阿尔伯特的分数",
    you: "你",
    albert: "阿尔伯特",
    correctMark: "✓ 正确",
    nextQuestion: "下一个问题",
    albertCompletion: "完成所有10轮，看看你是否能在阿尔伯特之前获得101分！",
    
    // Language selection
    selectLanguage: "选择语言",
    english: "English",
    chinese: "中文 (Chinese)"
  }
};

// Function to get translation with improved fallback handling and dot notation support
export function getTranslation(lang: LanguageCode, key: string): string | string[] {
  try {
    // Check if the language exists in translations
    if (!translations[lang]) {
      console.warn(`Language ${lang} not found in translations`);
      return lang === 'en' ? key : getTranslation('en', key);
    }
    
    // Check if this is a dot notation key (e.g. "colorfulProblems.0")
    if (key.includes('.')) {
      const [arrayKey, indexStr] = key.split('.');
      const index = parseInt(indexStr, 10);
      
      // @ts-ignore: Index signature for type is needed
      const arrayTranslation = translations[lang][arrayKey];
      
      // If the array exists and index is valid
      if (Array.isArray(arrayTranslation) && !isNaN(index) && index >= 0 && index < arrayTranslation.length) {
        return arrayTranslation[index];
      } else {
        console.warn(`Translation not found for key: ${key} in language: ${lang}`);
        return lang === 'en' ? key : getTranslation('en', key);
      }
    }
    
    // Try to get the translation for the specified key
    // @ts-ignore: Index signature for type is needed
    const translation = translations[lang][key];
    
    // If translation is undefined or null, try fallback to English or return key
    if (translation === undefined || translation === null) {
      console.warn(`Translation not found for key: ${key} in language: ${lang}`);
      return lang === 'en' ? key : getTranslation('en', key);
    }
    
    // Handle different types of translations
    if (typeof translation === 'string') {
      return translation;
    } else if (Array.isArray(translation)) {
      return translation;
    } else {
      // For object type translations, which we don't expect but handle anyway
      console.warn(`Unexpected translation type for key: ${key}`, translation);
      return lang === 'en' ? key : getTranslation('en', key);
    }
  } catch (error) {
    console.warn(`Translation error for key: ${key}`, error);
    // Attempt to get English translation as fallback
    return lang === 'en' ? key : getTranslation('en', key);
  }
}