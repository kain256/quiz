//DOM
const startScreen = document.getElementById("start-screen")
const quizScreen = document.getElementById("quiz-screen")
const resultScreen = document.getElementById("result-screen")
const startButton = document.getElementById("start-btn")
const questionText = document.getElementById("question-text")
const answersContainer = document.getElementById("answers-container")
const currentQuestionSpan = document.getElementById("current-question")
const totalQuestionSpan = document.getElementById("total-questions")
const scoreSpan = document.getElementById("score")
const finalScoreSpan = document.getElementById("final-score")
const maxScoreSpan = document.getElementById("max-score")
const rusultMessage = document.getElementById("result-msg")
const restartButton = document.getElementById("restart-btn")
const progressBar = document.getElementById("progress")


const quizQuestions = [
{
    question: "what is the capital of France?",
    answers: [
        {text: "London", correct: false},
        {text: "Jameica", correct: false},
        {text: "Paris", correct: true},
        {text: "Madrid", correct: false},
    ]
},

{
    question: "what is the young one of a cow called?",
    answers: [
        {text: "Kid", correct: false},
        {text: "Calf", correct: true},
        {text: "Puppy", correct: false},
        {text: "Madrid", correct: false},
    ]
},

{
    question: "what is the father to your father called?",
    answers: [
        {text: "Daddy", correct: false},
        {text: "Daddy2", correct: false},
        {text: "GrandPa", correct: true},
        {text: "BigDaddy", correct: false},
    ]
},

{
    question: "what is the capital of uganda?",
    answers: [
        {text: "London", correct: false},
        {text: "Jameica", correct: false},
        {text: "Kampala", correct: true},
        {text: "Madrid", correct: false},
    ]
},

{
    question: "what is the capital of Masaka?",
    answers: [
        {text: "London", correct: false},
        {text: "Jameica(Nyendo)", correct: true},
        {text: "Paris", correct: false},
        {text: "Madrid", correct: false},
    ]
}
]
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false

totalQuestionSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length

//

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz(){
    console.log("Quiz started")
 currentQuestionIndex = 0
 scoreSpan.textContent = 0

 startScreen.classList.remove("active");
 quizScreen.classList.add("active");

 showQuestion()
}

function showQuestion(){
    answersDisabled = false

    const currentQuestion = quizQuestions[currentQuestionIndex]

     questionText.textContent = currentQuestion.question;

    currentQuestionSpan.textContent = currentQuestionIndex + 1

    answersContainer.innerHTML = ""
    currentQuestion.answers.forEach(answer =>
    {
        const button = document.createElement("button");
        button.textContent = answer.text;

        button.classList.add("button");
        button.addEventListener("click",()=> selectAnswer(answer));
        answersContainer.appendChild(button);
    });

    const progressPercent = ((currentQuestionIndex + 1) /quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%"
}

function restartQuiz(){
    console.log("quiz re-started")
}

function selectAnswer(answer){
    if (answersDisabled) return; 
    answersDisabled = true;
    const isCorrect = answer.correct;
    if (isCorrect) {
        score++;
        scoreSpan.textContent = score;
        'correct'
    } else{
        'wrong'
    }
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex<quizQuestions.length){
            showQuestion();
        } else{
            showResults();
        }
    }, 1000);
} 

function showResults(){
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");
    finalScoreSpan.textContent = score;
    if (score === quizQuestions.length){
        rusultMessage.textContent = "Good Job!";
    } else{
        rusultMessage.textContent = "Keep Practicing!"
    }
}

function restartQuiz(){
    score = 0;
    currentQuestionIndex = 0;
    resultScreen.classList.remove("active");
    startQuiz();
}