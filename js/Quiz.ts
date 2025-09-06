import MultipleChoiceQuestion from "./models/MultipleChoiceQuestion.js";
import Question from "./models/Question.js";
import SingleChoiceQuestion from "./models/SingleChoiceQuestion.js";
import Storage from "./Storage.js";
import { Result, UserAnswers } from "./types.js";

export default class Quiz {
  private _questions: Question[];
  private _userAnswers: UserAnswers;
  private _storage: Storage<UserAnswers>;
  private readonly _passingScore = 70;

  constructor(storage: Storage<UserAnswers>) {
    this._questions = [];
    this._userAnswers = {};
    this._storage = storage;
  }

  addQuestion(question: Question) {
    this._questions.push(question);
  }

  get questions() {
    return this._questions;
  }

  get userAnswers() {
    return this._userAnswers;
  }

  setAnswer(questionId: number, answer: string | string[]) {
    this._userAnswers[questionId] = answer;
    this._storage.save(this._userAnswers);
  }

  resetAnswers() {
    this._userAnswers = {};
    this._storage.clear();

    this._questions.forEach((question) => {
      question.clearSelection();
    });
  }

  private _calculateScore(): Result {
    let correctAnswers = 0;

    this._questions.forEach((question) => {
      const userAnswer = this._userAnswers[question.id];

      const isCorrect = question.isCorrect(userAnswer);

      if (isCorrect) {
        correctAnswers++;
      }
    });

    const percentage =
      this._questions.length > 0
        ? Math.round((correctAnswers / this._questions.length) * 100)
        : 0;

    return {
      correctAnswers,
      totalQuestions: this._questions.length,
      percentage,
      passed: percentage >= this._passingScore,
    };
  }

  submit(): Result {
    const result = this._calculateScore();

    this._storage.clear();

    return result;
  }

  loadProgress() {
    const savedAnswers = this._storage.load();
    if (savedAnswers) {
      this._userAnswers = savedAnswers;

      Object.keys(savedAnswers).forEach((questionId) => {
        const question = this._questions.find(
          (q) => Number(q.id) == Number(questionId)
        );
        const answer = savedAnswers[questionId];

        if (question && answer != null) {
          if (question instanceof SingleChoiceQuestion) {
            question.setSelectedAnswer(answer);
          } else if (
            question instanceof MultipleChoiceQuestion &&
            Array.isArray(answer)
          ) {
            question.setSelectedAnswers(answer);
          }
        }
      });

      return true;
    }

    return false;
  }
}
