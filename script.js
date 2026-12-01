// Store each question, its choices, and its correct answer.
const questions = [
  {
    text: "Which language runs in a web browser?",
    choices: ["JavaScript", "Carpet", "Water"],
    answer: "JavaScript"
  },
  {
    text: "Which symbol starts a single-line JavaScript comment?",
    choices: ["//", "##", "@@"],
    answer: "//"
  }
];

// Keep track of the current question and the score.
let currentQuestion = 0;
let score = 0;

// Find the page areas where the quiz will show content.
const questionArea = document.getElementById("question");
const choicesArea = document.getElementById("choices");
const resultArea = document.getElementById("result");

// Display the current question and its answer buttons.
function showQuestion() {
  const question = questions[currentQuestion];
  questionArea.textContent = question.text;
  choicesArea.innerHTML = "";

  // Make one button for each possible answer.
  for (let i = 0; i < question.choices.length; i++) {
    const answerButton = document.createElement("button");
    answerButton.textContent = question.choices[i];
    answerButton.addEventListener("click", function () {
      checkAnswer(question.choices[i]);
    });
    choicesArea.appendChild(answerButton);
  }
}

// Check the answer, then show the next question or final score.
function checkAnswer(userAnswer) {
  if (userAnswer === questions[currentQuestion].answer) {
    score = score + 1;
  }

  currentQuestion = currentQuestion + 1;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    questionArea.textContent = "Quiz complete!";
    choicesArea.innerHTML = "";
    resultArea.textContent = `Your score: ${score} out of ${questions.length}`;
  }
}

// Show the first question when the page opens.
showQuestion();
