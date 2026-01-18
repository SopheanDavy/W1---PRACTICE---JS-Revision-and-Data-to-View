// --- DOM ELEMENTS ---
const startContainer = document.getElementById("start");
const quizContainer = document.getElementById("quiz");
const questionTitle = document.getElementById("question");
const choiceA = document.getElementById("A");
const choiceB = document.getElementById("B");
const choiceC = document.getElementById("C");
const choiceD = document.getElementById("D");

const resultContainer = document.getElementById("score"); // The score view
const scoreText = document.getElementById("score_p");

// --- DATA ---
let quizQuestions = [
  {
    title: "What does HTML stand for?",
    optionA: "Hi Thierry More Laught",
    optionB: "How To move Left",
    optionC: "Ho Theary Missed the Laundry !",
    optionD: "Hypertext Markup Language",
    correct: "D",
  },
  {
    title: "What does CSS stand for?",
    optionA: "Cisco and Super Start",
    optionB: "Ci So Sa",
    optionC: "Cascading Style Sheets",
    optionD: "I don't know !",
    correct: "C",
  },
  {
    title: "What does JS stand for?",
    optionA: "Junior stars",
    optionB: "Justing Star",
    optionC: "Javascript",
    optionD: "RonanScript",
    correct: "C",
  }
];

let currentScore = 0;
let questionNumber = 0;

// --- UTILITIES ---
function setVisibility(element, isVisible) {
  element.style.display = isVisible ? "block" : "none";
}

function refreshQuestion() {
  const data = quizQuestions[questionNumber];
  questionTitle.textContent = data.title;
  choiceA.textContent = data.optionA;
  choiceB.textContent = data.optionB;
  choiceC.textContent = data.optionC;
  choiceD.textContent = data.optionD;
}

// --- CORE FUNCTIONS ---
function loadData() {
  const saved = JSON.parse(localStorage.getItem("questions"));
  if (saved) {
    quizQuestions = saved;
  }
}

startContainer.addEventListener("click", () => {
  setVisibility(startContainer, false);
  setVisibility(quizContainer, true);
  
  loadData();
  questionNumber = 0;
  currentScore = 0;
  refreshQuestion();
});

function checkAnswer(userChoice) {
  if (userChoice === quizQuestions[questionNumber].correct) {
    currentScore++;
  }

  if (questionNumber < quizQuestions.length - 1) {
    questionNumber++;
    refreshQuestion();
  } else {
    displayFinalResult();
  }
}

function displayFinalResult() {
  setVisibility(quizContainer, false);
  setVisibility(resultContainer, true);

  const percentage = Math.round((currentScore / quizQuestions.length) * 100);
  
  
  let finalImage = "";
  let mood = "";

  if (percentage <= 20) {
    finalImage = "rubbish.jpg"; 
    mood = "Keep practicing!";
  } else if (percentage <= 60) {
    finalImage = "images.jpg"; 
    mood = "Not bad!";
  } else {
    finalImage = "edit.png"; 
    mood = "Amazing!";
  }

  
  resultContainer.innerHTML = `
    <div class="result-box">
      <img src="${resultImage}" style="width:160px; margin-bottom:10px;">
      <h2>${mood}</h2>
      <p id="score_p">Final Score: ${percentage}%</p>
    </div>
  `;
}