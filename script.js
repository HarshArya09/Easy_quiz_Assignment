const quizData = [
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
    answer: "New Delhi"
  },
  {
    question: "Who is known as the 'Father of the Nation' in India?",
    options: ["Mahatma Gandhi", "Jawaharlal Nehru", "B. R. Ambedkar", "Sardar Patel"],
    answer: "Mahatma Gandhi"
  },
  {
    question: "Which is the national animal of India?",
    options: ["Lion", "Elephant", "Tiger", "Leopard"],
    answer: "Tiger"
  },
  {
    question: "Which Indian state is known as the 'Land of Five Rivers'?",
    options: ["Punjab", "Haryana", "Uttar Pradesh", "Rajasthan"],
    answer: "Punjab"
  },
  {
    question: "Who was the first Prime Minister of India?",
    options: ["Subhash Chandra Bose", "Mahatma Gandhi", "Jawaharlal Nehru", "Rajendra Prasad"],
    answer: "Jawaharlal Nehru"
  },
  {
    question: "Which is the national flower of India?",
    options: ["Rose", "Lotus", "Sunflower", "Lily"],
    answer: "Lotus"
  },
  {
    question: "Which city is known as the 'Pink City' of India?",
    options: ["Udaipur", "Jaipur", "Jodhpur", "Agra"],
    answer: "Jaipur"
  },
  {
    question: "Who wrote the Indian National Anthem?",
    options: ["Rabindranath Tagore", "Bankim Chandra Chatterjee", "Sarojini Naidu", "Subhash Chandra Bose"],
    answer: "Rabindranath Tagore"
  },
  {
    question: "Which Indian cricketer is known as the 'God of Cricket'?",
    options: ["Virat Kohli", "MS Dhoni", "Sachin Tendulkar", "Kapil Dev"],
    answer: "Sachin Tendulkar"
  },
  {
    question: "Which is the largest state of India by area?",
    options: ["Maharashtra", "Uttar Pradesh", "Rajasthan", "Madhya Pradesh"],
    answer: "Rajasthan"
  }
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 10; // 10 seconds
let userAnswers = [];

const quizContainer = document.getElementById("quiz");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const resultContainer = document.getElementById("result");

// Timer display
const timerDisplay = document.createElement("div");
timerDisplay.id = "timer";
timerDisplay.style.marginTop = "10px";
timerDisplay.style.fontWeight = "bold";
document.querySelector(".quiz-container").appendChild(timerDisplay);

function loadQuestion() {
  clearInterval(timer);
  timeLeft = 10;

  const q = quizData[currentQuestion];
  quizContainer.innerHTML = `
    <h2>${q.question}</h2>
    ${q.options.map(opt => `<div class="option">${opt}</div>`).join("")}
  `;
  updateTimer();

  document.querySelectorAll(".option").forEach(option => {
    option.addEventListener("click", () => {
      clearInterval(timer);
      checkAnswer(option, q.answer);
    });
  });

  timer = setInterval(() => {
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) {
      clearInterval(timer);
      autoMark(q.answer);
      setTimeout(moveNext, 1500);
    }
  }, 1000);
}

function updateTimer() {
  timerDisplay.textContent = `⏱️ Time Left: ${timeLeft}s`;
}

function checkAnswer(selectedOption, correctAnswer) {
  let chosen = selectedOption.textContent;
  if (chosen === correctAnswer) {
    score++;
    selectedOption.style.background = "#2ecc71";
  } else {
    selectedOption.style.background = "#e74c3c";
    highlightCorrect(correctAnswer);
  }

  userAnswers.push({ question: quizData[currentQuestion].question, chosen, correct: correctAnswer });
  document.querySelectorAll(".option").forEach(btn => btn.style.pointerEvents = "none");
}

function autoMark(correctAnswer) {
  userAnswers.push({ question: quizData[currentQuestion].question, chosen: "No Answer", correct: correctAnswer });
  highlightCorrect(correctAnswer);
  document.querySelectorAll(".option").forEach(btn => btn.style.pointerEvents = "none");
}

function highlightCorrect(correctAnswer) {
  document.querySelectorAll(".option").forEach(option => {
    if (option.textContent === correctAnswer) option.style.background = "#2ecc71";
  });
}

function moveNext() {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  quizContainer.innerHTML = "";
  nextBtn.style.display = "none";
  timerDisplay.style.display = "none";
  restartBtn.style.display = "inline-block";

  let reviewHTML = `<h2>Your Score: ${score} / ${quizData.length}</h2>`;
  reviewHTML += `<h3>Review:</h3><ol>`;

  userAnswers.forEach((ans, i) => {
    let color = ans.chosen === ans.correct ? "green" : "red";
    reviewHTML += `
      <li>
        <b>Q${i+1}:</b> ${ans.question} <br>
        <span style="color:${color}">Your Answer: ${ans.chosen}</span><br>
        <span style="color:blue">Correct Answer: ${ans.correct}</span>
      </li><br>
    `;
  });

  reviewHTML += `</ol>`;
  resultContainer.innerHTML = reviewHTML;
}

// Restart quiz
restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  userAnswers = [];
  nextBtn.style.display = "inline-block";
  restartBtn.style.display = "none";
  resultContainer.innerHTML = "";
  timerDisplay.style.display = "block";
  loadQuestion();
});

nextBtn.addEventListener("click", () => moveNext());

loadQuestion();
