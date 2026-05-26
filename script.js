/* =========================
   SCROLL BUTTON
========================= */

function scrollToSection() {

  document.querySelector("#history")
    .scrollIntoView({
      behavior: "smooth"
    });

}

/* =========================
   GENERATE FIBONACCI
========================= */

function generateFibonacci() {

  const input =
    document.getElementById("fibInput").value;

  const result =
    document.getElementById("result");

  let n = parseInt(input);

  if (isNaN(n) || n < 0) {

    result.innerHTML =
      "Masukkan angka yang valid!";
    return;

  }

  let fib = [0, 1];

  for (let i = 2; i < n; i++) {

    fib[i] = fib[i - 1] + fib[i - 2];

  }

  if (n === 1) {
    fib = [0];
  }

  result.innerHTML = `
  
    <h3>Hasil Deret Fibonacci:</h3>
    
    <p>${fib.join(", ")}</p>

  `;

}

/* =========================
   QUIZ
========================= */

/* =========================
   ADVANCED QUIZ
========================= */

const quizData = [

  {
    question: "Bilangan Fibonacci setelah 13 adalah?",
    answers: [18, 21, 25, 30],
    correct: 21
  },

  {
    question: "Fibonacci ke-7 adalah?",
    answers: [8, 13, 21, 34],
    correct: 13
  },

  {
    question: "Nilai F0 adalah?",
    answers: [0, 1, 2, 3],
    correct: 0
  },

  {
    question: "Rumus Fibonacci adalah?",
    answers: [
      "Fn = Fn-1 + Fn-2",
      "Fn = n²",
      "Fn = 2n",
      "Fn = n+1"
    ],
    correct: "Fn = Fn-1 + Fn-2"
  },

  {
    question: "Golden Ratio mendekati?",
    answers: [
      "1.414",
      "1.618",
      "2.718",
      "3.141"
    ],
    correct: "1.618"
  }

];

let currentQuestion = 0;
let score = 0;

const questionEl =
  document.getElementById("question");

const answersEl =
  document.getElementById("answers");

const scoreEl =
  document.getElementById("score");

/* LOAD QUESTION */

function loadQuestion() {

  const currentQuiz =
    quizData[currentQuestion];

  questionEl.innerHTML =
    currentQuiz.question;

  answersEl.innerHTML = "";

  currentQuiz.answers.forEach(answer => {

    const button =
      document.createElement("button");

    button.innerHTML = answer;

    button.classList.add(
      "answer-btn"
    );

    button.onclick = () =>
      selectAnswer(answer);

    answersEl.appendChild(button);

  });

}

/* SELECT ANSWER */

function selectAnswer(answer) {

  const correct =
    quizData[currentQuestion].correct;

  if (answer === correct) {

    score++;

    alert("✅ Jawaban Benar!");

  } else {

    alert("❌ Jawaban Salah!");

  }

  scoreEl.innerHTML =
    `Score: ${score}`;

}

/* NEXT QUESTION */

function nextQuestion() {

  currentQuestion++;

  if (
    currentQuestion >= quizData.length
  ) {

    alert(
      `Quiz selesai! Score kamu: ${score}/${quizData.length}`
    );

    currentQuestion = 0;
    score = 0;

  }

  loadQuestion();

  scoreEl.innerHTML =
    `Score: ${score}`;

}

/* RESET QUIZ */

function resetQuiz() {

  currentQuestion = 0;
  score = 0;

  loadQuestion();

  scoreEl.innerHTML =
    "Score: 0";

}

/* START QUIZ */

loadQuestion();

/* =========================
   ANIMATION ON SCROLL
========================= */

const cards =
  document.querySelectorAll(".card");

window.addEventListener("scroll", () => {

  cards.forEach(card => {

    const cardTop =
      card.getBoundingClientRect().top;

    const trigger =
      window.innerHeight - 100;

    if (cardTop < trigger) {

      card.style.opacity = "1";
      card.style.transform =
        "translateY(0)";

    }

  });

});

/* =========================
   INITIAL STYLE
========================= */

cards.forEach(card => {

  card.style.opacity = "0";

  card.style.transform =
    "translateY(40px)";

  card.style.transition =
    "all 0.8s ease";

});

/* =========================
   TYPING EFFECT HERO
========================= */

const heroTitle =
  document.querySelector(".hero-content h1");

const text = "Deret Fibonacci";

let index = 0;

heroTitle.innerHTML = "";

function typeEffect() {

  if (index < text.length) {

    heroTitle.innerHTML += text.charAt(index);

    index++;

    setTimeout(typeEffect, 120);

  }

}

typeEffect();

/* =========================
   FLOATING BACKGROUND
========================= */

for (let i = 0; i < 15; i++) {

  let bubble =
    document.createElement("div");

  bubble.classList.add("bubble");

  document.body.appendChild(bubble);

  let size =
    Math.random() * 60 + 20;

  bubble.style.width = `${size}px`;
  bubble.style.height = `${size}px`;

  bubble.style.left =
    `${Math.random() * 100}%`;

  bubble.style.animationDuration =
    `${Math.random() * 10 + 5}s`;

  bubble.style.opacity =
    Math.random();

}

/* =========================
   ADD BUBBLE STYLE
========================= */

const style =
  document.createElement("style");

style.innerHTML = `

.bubble{

  position: fixed;

  bottom: -100px;

  border-radius: 50%;

  background: rgba(255, 20, 147, 0.15);

  z-index: -1;

  animation: bubbleUp linear infinite;

}

@keyframes bubbleUp{

  from{
    transform: translateY(0);
  }

  to{
    transform: translateY(-120vh);
  }

}

`;

document.head.appendChild(style);