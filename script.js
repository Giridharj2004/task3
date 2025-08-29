const startBtn = document.getElementById("startQuizBtn");
const quizContent = document.getElementById("quizContent");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const timerEl = document.getElementById("timer");
const explanationEl = document.getElementById("explanation");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const resultsEl = document.getElementById("quizResults");
const scoreText = document.getElementById("scoreText");
const scoreFill = document.getElementById("scoreFill");
const performanceMessage = document.getElementById("performanceMessage");
const restartBtn = document.getElementById("restartBtn");

let currentIndex = 0;
let score = 0;
let timer;
let timeLeft = 20;

const quizData = [
  {
    question: "Which HTML tag is used to link JavaScript?",
    options: ["<script>", "<link>", "<js>", "<code>"],
    correct: 0,
    explanation: "The <script> tag is used to include JavaScript code in HTML."
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Computer Style Syntax",
      "Custom Styling System"
    ],
    correct: 1,
    explanation: "CSS stands for Cascading Style Sheets."
  },
  {
    question: "Which method is used to fetch data from APIs in JS?",
    options: ["getData()", "fetch()", "callAPI()", "retrieve()"],
    correct: 1,
    explanation: "The fetch() method is widely used to call APIs in JavaScript."
  }
];

function loadQuestion(index) {
  const q = quizData[index];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  explanationEl.style.display = "none";
  nextBtn.disabled = true;

  q.options.forEach((opt, i) => {
    const div = document.createElement("div");
    div.className = "option";
    div.textContent = opt;
    div.onclick = () => selectOption(div, i, q.correct, q.explanation);
    optionsEl.appendChild(div);
  });

  updateProgress();
  resetTimer();
}

function selectOption(element, index, correctIndex, explanation) {
  const options = document.querySelectorAll(".option");
  options.forEach(opt => {
    opt.classList.add("disabled");
    opt.onclick = null;
  });

  if (index === correctIndex) {
    element.classList.add("correct");
    score++;
  } else {
    element.classList.add("incorrect");
    options[correctIndex].classList.add("correct");
  }

  explanationEl.textContent = explanation;
  explanationEl.style.display = "block";
  nextBtn.disabled = false;
  clearInterval(timer);
}

function updateProgress() {
  progressFill.style.width = `${((currentIndex + 1) / quizData.length) * 100}%`;
  progressText.textContent = `Question ${currentIndex + 1} of ${quizData.length}`;
}

function resetTimer() {
  clearInterval(timer);
  timeLeft = 20;
  timerEl.textContent = `Time left: ${timeLeft}s`;

  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Time left: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      nextBtn.disabled = false;
      explanationEl.textContent = "⏰ Time’s up!";
      explanationEl.style.display = "block";
      const options = document.querySelectorAll(".option");
      options.forEach(o => (o.classList.add("disabled"), (o.onclick = null)));
    }
  }, 1000);
}

function showResults() {
  quizContent.style.display = "none";
  document.querySelector(".quiz-controls").style.display = "none";
  resultsEl.style.display = "block";

  scoreText.textContent = `Your Score: ${score}/${quizData.length}`;
  const percent = (score / quizData.length) * 100;
  scoreFill.style.width = `${percent}%`;

  if (percent === 100) {
    performanceMessage.textContent = "🎉 Perfect! You’re a Quiz Master!";
  } else if (percent >= 60) {
    performanceMessage.textContent = "👏 Good job! Keep practicing!";
  } else {
    performanceMessage.textContent = "💡 Don’t give up! Try again!";
  }
}

startBtn.addEventListener("click", () => {
  document.querySelector(".hero").style.display = "none";
  document.querySelector(".quiz-section").scrollIntoView({ behavior: "smooth" });
  loadQuestion(currentIndex);
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < quizData.length - 1) {
    currentIndex++;
    loadQuestion(currentIndex);
  } else {
    showResults();
  }
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    loadQuestion(currentIndex);
  }
});

restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  resultsEl.style.display = "none";
  document.querySelector(".quiz-controls").style.display = "flex";
  quizContent.style.display = "block";
  loadQuestion(currentIndex);
});
