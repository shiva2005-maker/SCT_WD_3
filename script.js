
const question = document.getElementById('question');
const options = document.querySelector('.quiz-options');
const checkBtn = document.getElementById('check-answer');
const playAgainBtn = document.getElementById('play-again');
const result = document.getElementById('result');
const correct_Score = document.getElementById('correct_Score');
const asked_Count = document.getElementById('asked_Count');
const total_Question = document.getElementById('total_Question');

let correctAnswer = "", correctScore = askedCount = 0, totalQuestion = 3;


async function loadQuestion(){
    const APIUrl = `https://opentdb.com/api.php?amount=3`;
    const res = await fetch(`${APIUrl}`)
    const data = await res.json();
    res.innerHTML = "";
    if(result) result.innerHTML = "";
    showQuestion(data.results[0]);
}

// event listeners
function eventListeners(){
    checkBtn.addEventListener('click', checkAnswer);
    playAgainBtn.addEventListener('click', restartQuiz);
}

document.addEventListener('DOMContentLoaded', function(){
    loadQuestion();
    eventListeners();
    total_Question.textContent = totalQuestion;
    asked_Count.textContent = askedCount;
});


// display question and options
function showQuestion(data){
    if (result) result.innerHTML = '';
    const sel = options.querySelector('.selected');
    if (sel) sel.classList.remove('selected');
    checkBtn.disabled = false;
    correctAnswer = data.correct_answer;
    let incorrectAnswer = data.incorrect_answers;
    let optionsList = incorrectAnswer;
    optionsList.splice(Math.floor(Math.random() * (incorrectAnswer.length + 1)), 0, correctAnswer);
    // console.log(correctAnswer);


    question.innerHTML = `${data.question} <br> <span class = "category"> ${data.category} </span>`;
    options.innerHTML = `
        ${optionsList.map((option, index) => `
            <li> ${index + 1}. <span>${option}</span> </li>
        `).join('')}
    `;
    selectOption();
}


// options selection
function selectOption(){
    options.querySelectorAll('li').forEach(function(option){
        option.addEventListener('click', function(){
            if(options.querySelector('.selected')){
                const activeOption = options.querySelector('.selected');
                activeOption.classList.remove('selected');
            }
            option.classList.add('selected');
        });
    });
}

// answer checking
function checkAnswer(){
    checkBtn.disabled = true;
    if(options.querySelector('.selected')){
        let selectedAnswer = options.querySelector('.selected span').textContent;
        if(selectedAnswer == HTMLDecode(correctAnswer)){
            correctScore++;
            result.innerHTML = `<p><i class = "fas fa-check"></i>Correct Answer!</p>`;
        } else {
            result.innerHTML = `<p><i class = "fas fa-times"></i>Incorrect Answer!</p> <small><b>Correct Answer: </b>${correctAnswer}</small>`;
        }
        checkCount();
    } else {
        result.innerHTML = `<p><i class = "fas fa-question"></i>Please select an option!</p>`;
        checkBtn.disabled = false;
    }
}

// to convert html entities into normal text of correct answer if there is any
function HTMLDecode(textString) {
    let doc = new DOMParser().parseFromString(textString, "text/html");
    return doc.documentElement.textContent;
}


function checkCount(){
    askedCount++;
    setCount();
    if(askedCount == totalQuestion){
        setTimeout(function(){
            console.log("");
        }, 5000);


        result.innerHTML += `<p>Your score is ${correctScore}.</p>`;
        playAgainBtn.style.display = "block";
        checkBtn.style.display = "none";
    } else {
        setTimeout(function(){
            loadQuestion();
        }, 300);
    }
}

function setCount(){
    total_Question.textContent = totalQuestion;
    asked_Count.textContent = askedCount;
}


function restartQuiz(){
    correctScore = askedCount = 0;
    playAgainBtn.style.display = "none";
    checkBtn.style.display = "block";
    checkBtn.disabled = false;
    setCount();
    loadQuestion();
}