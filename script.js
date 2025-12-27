// Quiz data - 30 questions based on air composition material
const allQuestions = [
    {
        question: "כמה אחוזים מנפח האטמוספרה מהווה החמצן?",
        answers: [
            "1%",
            "50%",
            "21%",
            "78%"
        ],
        correct: 2
    },
    {
        question: "כמה אחוזים מנפח האטמוספרה מהווה החנקן?",
        answers: [
            "78%",
            "21%",
            "50%",
            "1%"
        ],
        correct: 0
    },
    {
        question: "מה מאפיין את החמצן?",
        answers: [
            "גז בעל ריח חזק",
            "גז בעל טעם מתוק",
            "גז בעל צבע כחול",
            "גז חסר צבע, ריח וטעם"
        ],
        correct: 3
    },
    {
        question: "מה תפקידו של החמצן?",
        answers: [
            "מאפשר בעירה ונשימה",
            "רק מאפשר בעירה",
            "מונע בעירה",
            "רק מאפשר נשימה"
        ],
        correct: 0
    },
    {
        question: "מה מאפיין את החנקן?",
        answers: [
            "גז כחול וקר",
            "גז חסר צבע וריח",
            "גז צהוב ועם ריח",
            "גז אדום וחם"
        ],
        correct: 1
    },
    {
        question: "החנקן הוא מרכיב של:",
        answers: [
            "רק הסוכרים",
            "רק המים",
            "החומר הגנטי (DNA) והחלבונים",
            "רק החמצן"
        ],
        correct: 2
    },
    {
        question: "איך החנקן זמין ליצורים חיים?",
        answers: [
            "דרך האדמה בלבד",
            "דרך השמש",
            "דרך המים",
            "בעזרת חיידקים"
        ],
        correct: 3
    },
    {
        question: "האם החנקן מאפשר נשימה או בעירה?",
        answers: [
            "לא מאפשר נשימה או בעירה",
            "מאפשר רק בעירה",
            "כן, מאפשר בעירה",
            "כן, מאפשר נשימה"
        ],
        correct: 0
    },
    {
        question: "מדוע לחנקן חשיבות רבה?",
        answers: [
            "הוא בעל ריח נעים",
            "בהעדרו, ריכוז החמצן היה גבוה מדי",
            "הוא צבעוני",
            "הוא מאפשר בעירה"
        ],
        correct: 1
    },
    {
        question: "מה מאפיין את פחמן דו-חמצני (CO₂)?",
        answers: [
            "גז דליק מאוד",
            "גז בעל צבע ירוק",
            "גז חסר צבע וחסר ריח, בלתי דליק",
            "גז בעל ריח חזק"
        ],
        correct: 2
    },
    {
        question: "איך נוצר פחמן דו-חמצני?",
        answers: [
            "רק בשמש",
            "רק במים",
            "רק בתהליכי פוטוסינתזה",
            "בתהליכי בעירה ונשימה"
        ],
        correct: 3
    },
    {
        question: "מה צפיפות הפחמן דו-חמצני ביחס לאוויר?",
        answers: [
            "גבוהה יותר",
            "נמוכה יותר",
            "אין לו צפיפות",
            "זהה"
        ],
        correct: 0
    },
    {
        question: "איפה מצטבר פחמן דו-חמצני?",
        answers: [
            "במים בלבד",
            "באוויר בלבד",
            "במקומות נמוכים",
            "במקומות גבוהים"
        ],
        correct: 2
    },
    {
        question: "מה הסכנה במערות ומכרות עם ריכוז גבוה של CO₂?",
        answers: [
            "קור יתר",
            "אין סכנה",
            "חום יתר",
            "הרעלה ומוות (ריכוז חמצן נמוך)"
        ],
        correct: 3
    },
    {
        question: "לאיזה תעשייה משמש פחמן דו-חמצני?",
        answers: [
            "רק למשקאות",
            "רק לצינון",
            "רק לכיבוי אש",
            "צינון, כיבוי אש, משקאות תוססים"
        ],
        correct: 3
    },
    {
        question: "איך משתמשים צמחים בפחמן דו-חמצני?",
        answers: [
            "לבעירה",
            "ליצירת סוכרים בפוטוסינתזה",
            "לא משתמשים בו",
            "לנשימה בלבד"
        ],
        correct: 1
    },
    {
        question: "מהו הגז הקל ביותר בטבע?",
        answers: [
            "חנקן",
            "פחמן דו-חמצני",
            "חמצן",
            "מימן"
        ],
        correct: 3
    },
    {
        question: "האם מימן דליק?",
        answers: [
            "דליק מאוד",
            "לא דליק",
            "דליק רק במים",
            "דליק בינוני"
        ],
        correct: 0
    },
    {
        question: "מהו המרכיב העיקרי של כוכבים וכוכבי לכת רבים?",
        answers: [
            "פחמן דו-חמצני",
            "חנקן",
            "חמצן",
            "מימן"
        ],
        correct: 3
    },
    {
        question: "מהי צפיפות המימן ביחס לאוויר?",
        answers: [
            "נמוכה בהרבה",
            "גבוהה בהרבה",
            "זהה",
            "אין לו צפיפות"
        ],
        correct: 0
    },
    {
        question: "מהם שני האלמנטים החשובים ביותר לקיום חיים שהמימן מרכיב בהם?",
        answers: [
            "כסף וזהב",
            "אוויר ואדמה",
            "מים ושמש",
            "אש ורוח"
        ],
        correct: 2
    },
    {
        question: "כמה אחוזים מהווה המימן בשמש?",
        answers: [
            "100%",
            "50%",
            "25%",
            "75%"
        ],
        correct: 3
    },
    {
        question: "כמה מהמימן מהווה מהמים בכדור הארץ?",
        answers: [
            "שני שלישים",
            "מחצית",
            "רבע",
            "שליש"
        ],
        correct: 0
    },
    {
        question: "מה קורה כאשר ממלאים כדור פורח בגז קל?",
        answers: [
            "הכדור מתפוצץ",
            "הכדור נשאר במקום",
            "הכדור יורד",
            "הכדור עולה למעלה"
        ],
        correct: 3
    },
    {
        question: "איזה גז לא נחוץ לתהליך השריפה?",
        answers: [
            "כל התשובות נכונות",
            "פחמן דו-חמצני",
            "חמצן",
            "מימן"
        ],
        correct: 1
    },
    {
        question: "איזה גז יותר כבד מהאוויר?",
        answers: [
            "חנקן",
            "חמצן",
            "מימן",
            "פחמן דו-חמצני"
        ],
        correct: 3
    },
    {
        question: "המימן הוא מרכיב של:",
        answers: [
            "רק האוויר",
            "רק החומר הגנטי",
            "החומר הגנטי (DNA) וחומרים חיוניים אחרים",
            "רק המים"
        ],
        correct: 2
    },
    {
        question: "מה מהבאים נכון לגבי חמצן?",
        answers: [
            "בעל צבע וריח",
            "חיוני לכל צורות החיים לנשימה",
            "מהווה 78% מהאטמוספרה",
            "מונע בעירה"
        ],
        correct: 1
    },
    {
        question: "איך נקלט החנקן על ידי יצורים חיים?",
        answers: [
            "דרך האש",
            "דרך המים בלבד",
            "ישירות מהאוויר",
            "בעזרת חיידקים"
        ],
        correct: 3
    },
    {
        question: "מה מהבאים נכון לגבי פחמן דו-חמצני?",
        answers: [
            "בעל ריח חזק",
            "נמצא במשקאות תוססים",
            "קל מהאוויר",
            "דליק מאוד"
        ],
        correct: 1
    }
];

// Game state
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];
let selectedAnswer = null;
let questions = [];
let incorrectQuestions = [];
let isReviewMode = false;

// DOM elements
const questionNumberEl = document.getElementById('questionNumber');
const questionTextEl = document.getElementById('questionText');
const answersContainerEl = document.getElementById('answersContainer');
const nextBtnEl = document.getElementById('nextBtn');
const currentQuestionEl = document.getElementById('currentQuestion');
const quizSectionEl = document.getElementById('quizSection');
const resultsSectionEl = document.getElementById('resultsSection');
const finalScoreEl = document.getElementById('finalScore');
const scoreMessageEl = document.getElementById('scoreMessage');
const correctCountEl = document.getElementById('correctCount');
const wrongCountEl = document.getElementById('wrongCount');
const retryBtnEl = document.getElementById('retryBtn');

// Shuffle array function
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Initialize
function init() {
    // Shuffle questions for the quiz
    questions = shuffleArray(allQuestions);
    incorrectQuestions = [];
    isReviewMode = false;
    loadQuestion();
    setupEventListeners();
}

function setupEventListeners() {
    nextBtnEl.addEventListener('click', handleNextQuestion);
    retryBtnEl.addEventListener('click', resetQuiz);
}

function loadQuestion() {
    const question = questions[currentQuestionIndex];
    
    // Update question number and text
    if (isReviewMode) {
        questionNumberEl.textContent = `חזרה - שאלה ${currentQuestionIndex + 1} מתוך ${questions.length}`;
    } else {
        questionNumberEl.textContent = `שאלה ${currentQuestionIndex + 1}`;
    }
    questionTextEl.innerHTML = question.question;
    currentQuestionEl.textContent = currentQuestionIndex + 1;
    
    // Clear previous answers
    answersContainerEl.innerHTML = '';
    selectedAnswer = null;
    nextBtnEl.disabled = true;
    
    // Create answer options
    question.answers.forEach((answer, index) => {
        const answerDiv = document.createElement('div');
        answerDiv.className = 'answer-option';
        answerDiv.dataset.index = index;
        
        const label = document.createElement('span');
        label.className = 'answer-label';
        label.textContent = ['א', 'ב', 'ג', 'ד'][index] + '.';
        
        const text = document.createElement('span');
        text.innerHTML = ' ' + answer;
        
        answerDiv.appendChild(label);
        answerDiv.appendChild(text);
        
        answerDiv.addEventListener('click', () => selectAnswer(index));
        
        answersContainerEl.appendChild(answerDiv);
    });
}

function selectAnswer(index) {
    // Prevent selecting again if already answered
    if (selectedAnswer !== null) return;
    
    const question = questions[currentQuestionIndex];
    selectedAnswer = index;
    
    // Disable all options
    const allOptions = document.querySelectorAll('.answer-option');
    allOptions.forEach(opt => {
        opt.classList.add('disabled');
        opt.style.cursor = 'not-allowed';
    });
    
    // Show correct/incorrect feedback
    const selectedOption = document.querySelector(`[data-index="${index}"]`);
    const correctOption = document.querySelector(`[data-index="${question.correct}"]`);
    
    if (index === question.correct) {
        // Correct answer
        selectedOption.classList.add('correct');
        if (!isReviewMode) {
            score += 3.33; // Approximately 3.33 points per question (30 questions ≈ 100 points)
        }
    } else {
        // Wrong answer
        selectedOption.classList.add('incorrect');
        correctOption.classList.add('correct');
        
        // Track incorrect questions for review (only in main quiz, not in review mode)
        if (!isReviewMode) {
            incorrectQuestions.push(question);
        }
    }
    
    // Store user answer
    userAnswers.push(selectedAnswer);
    
    // Enable next button
    nextBtnEl.disabled = false;
}

function handleNextQuestion() {
    if (selectedAnswer === null) return;
    
    // Move to next question or show results
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        // Check if we need to review incorrect questions
        if (!isReviewMode && incorrectQuestions.length > 0) {
            startReviewMode();
        } else {
            showResults();
        }
    }
}

function startReviewMode() {
    isReviewMode = true;
    currentQuestionIndex = 0;
    questions = [...incorrectQuestions];
    incorrectQuestions = [];
    selectedAnswer = null;
    userAnswers = [];
    
    // Update header
    document.querySelector('header h2').textContent = 'חזרה על שאלות שנענו בצורה שגויה';
    
    loadQuestion();
}

function showResults() {
    quizSectionEl.classList.add('hidden');
    resultsSectionEl.classList.remove('hidden');
    
    // Calculate statistics (round score to nearest integer)
    const finalScore = Math.round(score);
    const correctCount = Math.round(score / 3.33);
    const wrongCount = 30 - correctCount;
    
    // Display score
    finalScoreEl.textContent = finalScore;
    correctCountEl.textContent = correctCount;
    wrongCountEl.textContent = wrongCount;
    
    // Display message based on score
    let message = '';
    if (finalScore >= 90) {
        message = '🌟 מעולה! ציון מצוין!';
    } else if (finalScore >= 80) {
        message = '👏 כל הכבוד! ציון טוב מאוד!';
    } else if (finalScore >= 70) {
        message = '✅ יפה! ציון טוב!';
    } else if (finalScore >= 60) {
        message = '📚 עבודה סבירה, כדאי לחזור על החומר';
    } else {
        message = '💪 כדאי ללמוד עוד ולנסות שוב';
    }
    
    scoreMessageEl.textContent = message;
}

function resetQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    selectedAnswer = null;
    incorrectQuestions = [];
    isReviewMode = false;
    
    // Shuffle questions again for a new test
    questions = shuffleArray(allQuestions);
    
    // Reset header
    document.querySelector('header h2').textContent = 'הרכב האוויר';
    
    resultsSectionEl.classList.add('hidden');
    quizSectionEl.classList.remove('hidden');
    
    loadQuestion();
}

// Start the quiz
init();
