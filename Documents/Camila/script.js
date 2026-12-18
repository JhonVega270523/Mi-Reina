const questions = [
  {
    question: "¿Cuál es mi nombre completo?",
    hint: "Pista: son cuatro nombres.",
    answers: ["jhon faber loaiza vega"]
  },
  {
    question: "¿Cuál es mi signo zodiacal?",
    hint: "Pista: es un signo de tierra.",
    answers: ["virgo"]
  },
  {
    question: "¿Qué día nos conocimos?",
    hint: "Pista: fue en noviembre de 2026.",
    answers: [
      "01/11/26",
      "1/11/26",
      "01/11/2026",
      "1/11/2026",
      "1 de noviembre de 2026",
      "1 de noviembre del 2026",
      "noviembre 1 de 2026",
      "noviembre 1 del 2026"
    ]
  }
];

const quizForm = document.querySelector("#quiz-form");
const questionLabel = document.querySelector("#question-label");
const questionHint = document.querySelector("#question-hint");
const answerInput = document.querySelector("#answer-input");
const answerFeedback = document.querySelector("#answer-feedback");
const questionCount = document.querySelector("#question-count");
const progressFill = document.querySelector("#progress-fill");
const progressBar = document.querySelector(".progress-track");
const quizComplete = document.querySelector("#quiz-complete");
const restartButton = document.querySelector("#restart-quiz");
let currentQuestion = 0;

function updateMeetingStats() {
  const meetingDay = Date.UTC(2026, 10, 1);
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const daysTogether = Math.max(0, Math.floor((today - meetingDay) / 86_400_000));

  document.querySelector("#days-since-meeting").textContent = String(daysTogether);
  document.querySelector("#weeks-since-meeting").textContent = String(Math.floor(daysTogether / 7));
  document.querySelector("#extra-days").textContent = String(daysTogether % 7);
}

function renderQuestion() {
  const question = questions[currentQuestion];
  questionLabel.textContent = question.question;
  questionHint.textContent = question.hint;
  questionCount.textContent = `PREGUNTA ${currentQuestion + 1} DE ${questions.length}`;
  progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  progressBar.setAttribute("aria-valuenow", String(currentQuestion + 1));
  answerInput.value = "";
  answerInput.focus();
}

quizForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const answer = answerInput.value.trim().toLocaleLowerCase("es");
  const acceptedAnswers = questions[currentQuestion].answers;
  const isCorrect = acceptedAnswers.some((accepted) => answer === accepted.toLocaleLowerCase("es"));

  if (!isCorrect) {
    answerFeedback.textContent = "¡Casi! Inténtalo otra vez, no hay afán ♥";
    answerFeedback.classList.remove("is-correct");
    answerInput.focus();
    return;
  }

  answerFeedback.textContent = "¡Eso es! ♥";
  answerFeedback.classList.add("is-correct");
  currentQuestion += 1;

  if (currentQuestion === questions.length) {
    quizForm.hidden = true;
    quizComplete.hidden = false;
    questionCount.textContent = "¡LO SABES TODO!";
    progressFill.style.width = "100%";
    progressBar.setAttribute("aria-valuenow", String(questions.length));
    return;
  }

  window.setTimeout(() => {
    answerFeedback.textContent = "";
    answerFeedback.classList.remove("is-correct");
    renderQuestion();
  }, 650);
});

restartButton.addEventListener("click", () => {
  currentQuestion = 0;
  quizComplete.hidden = true;
  quizForm.hidden = false;
  answerFeedback.textContent = "";
  answerFeedback.classList.remove("is-correct");
  renderQuestion();
});

window.addEventListener("pageshow", () => {
  if (!window.location.hash) {
    window.scrollTo(0, 0);
  }
});

updateMeetingStats();
renderQuestion();
