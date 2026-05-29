const questions = [
    {
        question: "Which is the largest animal in the world?",
        answers: [
            { text: "shark", correct: false},
            { text: "Blue Whale", correct: true},
            { text: "Elephant", correct: false},
            { text: "Giraffe", correct: false},
        ]
    },
    {
        question: "Which country has the largest population in the woorld?",
        answers: [
            { text: "India", correct: false},
            { text: "America", correct: false},
            { text: "Russia", correct: false},
            { text: "China", correct: true},
        ]
    },
    {
        question: "Which is the smallest country in the woorld?",
        answers: [
            { text: "India", correct: false},
            { text: "America", correct: false},
            { text: "Vatican City", correct: true},
            { text: "Nepal", correct: false},
        ]
    },
    {
        question: "Which is the largest continent in the woorld?",
        answers: [
            { text: "Asia", correct: true},
            { text: "Australia", correct: false},
            { text: "Europe", correct: false},
            { text: "Africa", correct: false},
        ]
    },
    {
        question: "Which is the smallest bird in the woorld?",
        answers: [
            { text: "Kiwi", correct: false},
            { text: "Owl", correct: false},
            { text: "Bee Hummingbird", correct: true},
            { text: "Eagle", correct: false},
        ]
    },
    
];

const questiionElement = document.getElementById("question")
const answerButtons = document.getElementById("answer-buttons")
const nextButton = document.getElementById("next-btn")

let currentQuestionIndex = 0
let score = 0

function startQuiz(){
    currentQuestionIndex = 0
    score = 0
    nextButton.innerHTML= "Next"
    showQuestion();
}
function showQuestion(){

    resetState();

    let currentQuestion = questions[currentQuestionIndex]
    let questionNo = currentQuestionIndex + 1;
    questiionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button")
        button.innerHTML = answer.text;
        button.classList.add("btn")
        answerButtons.appendChild(button)

        if(answer.correct){
            button.dataset.correct= answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    })
}

function  resetState(){
    nextButton.style.display = "none";
    // while(answerButtons.firstChild){
    //     answerButtons.removeChild(answerButtons.firstChild)
    // }
    answerButtons.innerHTML = ""
}

function selectAnswer(e){
    const selectBtn = e.target;
    const isCorrect = selectBtn.dataset.correct === "true";
    if(isCorrect){
        selectBtn.classList.add("correct")
        score++;
    }else{
         selectBtn.classList.add("incorrect") 
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    })
    nextButton.style.display = "block"
}

function showScore(){
    resetState();
    questiionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again"
    nextButton.style.display = "block"
}

function handleButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleButton();
    }else{
        startQuiz();
    }
})

startQuiz();