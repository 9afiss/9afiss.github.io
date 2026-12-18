// ==========================================================
// quiz.js: "How well do you know me?" quiz
// The interactive feature for my STEM205 final project.
// Nafis Abdullah Chowdhury
// ==========================================================


// ---------- 1. The questions ----------
// Each question has its text, a list of choices, and "answer":
// the position of the correct choice, counting from 0.

const questions = [
  {
    text: "What is Nafis studying?",
    choices: ["Computer Science", "Accounting", "Nursing", "Marketing"],
    answer: 1
  },
  {
    text: "How many languages does Nafis speak?",
    choices: ["Two", "Three", "Four", "Five"],
    answer: 2
  },
  {
    text: "What is Nafis's role on a cricket team?",
    choices: ["Wicket-keeper", "Spin bowler", "Opening batter", "Fast-bowling all-rounder"],
    answer: 3
  },
  {
    text: "Which professional license is Nafis working toward?",
    choices: ["CPA (Certified Public Accountant)", "Real estate license", "Pilot's license", "Teaching license"],
    answer: 0
  },
  {
    text: "Which of these did Nafis build?",
    choices: ["A weather app", "A bowling speed meter", "A chess game", "A food delivery app"],
    answer: 1
  }
];


// ---------- 2. Find the parts of the page the quiz uses ----------

const quizForm = document.getElementById("quiz-form");
const checkButton = document.getElementById("check-button");
const resetButton = document.getElementById("reset-button");
const resultBox = document.getElementById("quiz-result");
const scoreText = document.getElementById("quiz-score");
const messageText = document.getElementById("quiz-message");


// ---------- 3. Show the questions on the page ----------
// A loop goes through every question. A second loop inside it
// adds one radio button for each choice.

function showQuestions() {
  let html = "";

  for (let i = 0; i < questions.length; i++) {
    const question = questions[i];

    html += `<fieldset class="question" id="question-${i}">`;
    html += `<legend>${i + 1}. ${question.text}</legend>`;
    html += `<div class="choices">`;

    for (let j = 0; j < question.choices.length; j++) {
      // Every choice in the same question has the same name,
      // so the visitor can only pick one of them.
      html += `<label class="choice">
                 <input type="radio" name="q${i}" value="${j}">
                 <span>${question.choices[j]}</span>
               </label>`;
    }

    html += `</div>`;
    html += `<p class="feedback" id="feedback-${i}"></p>`;
    html += `</fieldset>`;
  }

  quizForm.innerHTML = html;
}


// ---------- 4. Find out which choice the visitor picked ----------
// Gives back the number of the picked choice, or -1 if nothing is picked.

function getPickedChoice(questionNumber) {
  const picked = document.querySelector(`input[name="q${questionNumber}"]:checked`);

  if (picked === null) {
    return -1;
  }
  return Number(picked.value);
}


// ---------- 5. Check the answers when the button is clicked ----------

function checkAnswers() {

  // Step A: make sure every question has an answer
  let unanswered = 0;

  for (let i = 0; i < questions.length; i++) {
    const box = document.getElementById(`question-${i}`);

    if (getPickedChoice(i) === -1) {
      unanswered = unanswered + 1;
      box.classList.add("is-missing");
    } else {
      box.classList.remove("is-missing");
    }
  }

  if (unanswered > 0) {
    scoreText.textContent = "Almost there";
    messageText.textContent = `Answer all ${questions.length} questions first. You have ${unanswered} left.`;
    resultBox.className = "quiz-result is-warning";
    resultBox.hidden = false;
    return; // stop here until everything is answered
  }

  // Step B: mark each answer right or wrong and count the score
  let score = 0;

  for (let i = 0; i < questions.length; i++) {
    const box = document.getElementById(`question-${i}`);
    const feedback = document.getElementById(`feedback-${i}`);
    const correctChoice = questions[i].choices[questions[i].answer];

    if (getPickedChoice(i) === questions[i].answer) {
      score = score + 1;
      box.classList.add("is-right");
      feedback.textContent = "Correct!";
    } else {
      box.classList.add("is-wrong");
      feedback.textContent = `Not quite. The answer is: ${correctChoice}.`;
    }
  }

  // Step C: show the score and a message that depends on it
  scoreText.textContent = `${score} / ${questions.length}`;
  messageText.textContent = scoreMessage(score);
  resultBox.className = "quiz-result";
  resultBox.hidden = false;

  // Lock the answers, and swap the buttons
  const inputs = quizForm.querySelectorAll("input");
  for (let i = 0; i < inputs.length; i++) {
    inputs[i].disabled = true;
  }
  checkButton.hidden = true;
  resetButton.hidden = false;
}


// ---------- 6. Choose a message for the score ----------

function scoreMessage(score) {
  if (score === questions.length) {
    return "Perfect score! You know me like a teammate.";
  } else if (score >= 3) {
    return "Nice work. Read my About section to get the rest.";
  } else {
    return "Have a look at the About section above, then try again.";
  }
}


// ---------- 7. Start the quiz again ----------

function resetQuiz() {
  showQuestions();
  resultBox.hidden = true;
  checkButton.hidden = false;
  resetButton.hidden = true;
}


// ---------- 8. Connect the buttons and show the quiz ----------

checkButton.addEventListener("click", checkAnswers);
resetButton.addEventListener("click", resetQuiz);
showQuestions();
