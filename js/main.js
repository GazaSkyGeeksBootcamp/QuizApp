import Storage from "./Storage.js";
import Quiz from "./Quiz.js";
import SingleChoiceQuestion from "./models/SingleChoiceQuestion.js";
import MultipleChoiceQuestion from "./models/MultipleChoiceQuestion.js";

const questionsContainer = document.getElementById("questions-container");
const resetBtn = document.getElementById("reset-btn");
const submitBtn = document.getElementById("submit-btn");
const resultsContainer = document.getElementById("results-container");
const scoreText = document.getElementById("score-text");
const passFailText = document.getElementById("pass-fail-text");

const storage = new Storage("quizApp");
const quiz = new Quiz(storage);

function initializeApp() {
  setupQuestions();

  renderQuestions();

  quiz.loadProgress();

  setupEventListeners();
}

function setupQuestions() {
  const questions = [
    new SingleChoiceQuestion(
      1,
      "What is the capital of France?",
      ["London", "Berlin", "Paris", "Madrid"],
      "Paris"
    ),

    new SingleChoiceQuestion(
      2,
      "Which planet is known as the Red Planet?",
      ["Venus", "Mars", "Jupiter", "Saturn"],
      "Mars"
    ),

    new SingleChoiceQuestion(
      3,
      "What is the largest mammal in the world?",
      ["Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
      "Blue Whale"
    ),

    new SingleChoiceQuestion(
      4,
      "In which year did World War II end?",
      ["1944", "1945", "1946", "1947"],
      "1945"
    ),

    new SingleChoiceQuestion(
      5,
      "What is the smallest country in the world?",
      ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
      "Vatican City"
    ),

    new SingleChoiceQuestion(
      6,
      "Which element has the chemical symbol 'O'?",
      ["Gold", "Silver", "Oxygen", "Iron"],
      "Oxygen"
    ),

    new MultipleChoiceQuestion(
      7,
      "Which of the following are programming languages?",
      ["JavaScript", "HTML", "Python", "CSS", "Java"],
      ["JavaScript", "Python", "Java"]
    ),

    new MultipleChoiceQuestion(
      8,
      "Which of these are primary colors?",
      ["Red", "Green", "Blue", "Yellow", "Purple"],
      ["Red", "Blue", "Yellow"]
    ),

    new MultipleChoiceQuestion(
      9,
      "Which of the following are continents?",
      ["Asia", "Europe", "Australia", "Greenland", "Antarctica"],
      ["Asia", "Europe", "Australia", "Antarctica"]
    ),

    new MultipleChoiceQuestion(
      10,
      "Which of these are web browsers?",
      ["Chrome", "Firefox", "Safari", "Photoshop", "Edge"],
      ["Chrome", "Firefox", "Safari", "Edge"]
    ),

    new SingleChoiceQuestion(
      11,
      "What is the currency of Japan?",
      ["Yuan", "Won", "Yen", "Rupee"],
      "Yen"
    ),

    new SingleChoiceQuestion(
      12,
      "Who painted the Mona Lisa?",
      [
        "Vincent van Gogh",
        "Leonardo da Vinci",
        "Pablo Picasso",
        "Michelangelo",
      ],
      "Leonardo da Vinci"
    ),
  ];

  questions.forEach((question) => {
    quiz.addQuestion(question);
  });
}

function renderQuestions() {
  quiz.questions.forEach((question) => {
    const questionElement = question.render();
    questionsContainer.appendChild(questionElement);
  });
}

function setupEventListeners() {
  document.addEventListener("answerSelected", handleAnswerSelection);

  resetBtn.addEventListener("click", handleReset);

  submitBtn.addEventListener("click", handleSubmit);
}

function handleAnswerSelection(event) {
  const { questionId, answer, answers, questionType } = event.detail;

  if (questionType === "single") {
    quiz.setAnswer(questionId, answer);
  } else if (questionType === "multiple") {
    quiz.setAnswer(questionId, answers);
  }
}

function handleReset() {
  quiz.resetAnswers();
}

function handleSubmit() {
  const results = quiz.submit();
  displayResults(results);
}

function handleNewQuiz() {
  storage.clear();
  quiz.resetAnswers();

  resultsContainer.classList.add("hidden");
  questionsContainer.classList.remove("hidden");

  renderQuestions();
}

function displayResults(results) {
  const { correctAnswers, totalQuestions, percentage, passed } = results;

  scoreText.textContent = `You scored ${correctAnswers} out of ${totalQuestions} (${percentage}%)`;

  passFailText.textContent = passed
    ? "🎉 Congratulations! You Passed!"
    : "😔 Sorry, you did not pass.";
  passFailText.className = `pass-fail-text ${passed ? "passed" : "failed"}`;

  questionsContainer.classList.add("hidden");
  resultsContainer.classList.remove("hidden");
  resultsContainer.classList.add("fade-in");
}

document.addEventListener("DOMContentLoaded", initializeApp);
