const quiz = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Lisbon"],
    answer: "Paris"
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Python", "Java", "C", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: ["Computer Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"],
    answer: "Cascading Style Sheets"
  }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const q = quiz[currentQuestion];
  document.getElementById("question").textContent = q.question;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => checkAnswer(option);
    optionsDiv.appendChild(btn);
  });

  document.getElementById("result").textContent = "";
}

function checkAnswer(selected) {
  const correct = quiz[currentQuestion].answer;
  if (selected === correct) {
    score++;
    document.getElementById("result").textContent = "✅ Correct!";
  } else {
    document.getElementById("result").textContent = `❌ Wrong! Correct: ${correct}`;
  }
  document.querySelectorAll("#options button").forEach(btn => btn.disabled = true);
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < quiz.length) {
    loadQuestion();
  } else {
    document.getElementById("question").textContent = "Quiz Completed!";
    document.getElementById("options").innerHTML = "";
    document.getElementById("nextBtn").style.display = "none";
    document.getElementById("retryBtn").style.display = "inline-block";
    document.getElementById("exitBtn").style.display = "inline-block";
    document.getElementById("result").textContent = `🎉 Your score: ${score} / ${quiz.length}`;
  }
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  document.getElementById("nextBtn").style.display = "inline-block";
  document.getElementById("retryBtn").style.display = "none";
  document.getElementById("exitBtn").style.display = "none";
  loadQuestion();
}

function exitQuiz() {
  document.getElementById("question").textContent = "Thank you for playing!";
  document.getElementById("options").innerHTML = "";
  document.getElementById("result").textContent = "";
  document.getElementById("nextBtn").style.display = "none";
  document.getElementById("retryBtn").style.display = "none";
  document.getElementById("exitBtn").style.display = "none";
}

window.onload = loadQuestion;
