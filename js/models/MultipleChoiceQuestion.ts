import { createQuestionElement, createOptionsContainer } from "../utils.js";
import Question from "./Question.js";

export default class MultipleChoiceQuestion extends Question {
  constructor(
    id: number,
    text: string,
    options: string[],
    correctAnswers: string[]
  ) {
    super(id, text, options, correctAnswers);
    this._correctAnswer = Array.isArray(correctAnswers)
      ? correctAnswers
      : [correctAnswers];
  }

  isCorrect(userAnswers: string[]) {
    return (
      userAnswers.length === this._correctAnswer.length &&
      userAnswers.every((answer) => this._correctAnswer.includes(answer))
    );
  }

  render() {
    const questionElement = createQuestionElement(this._id, this._text);
    const optionsContainer = createOptionsContainer();

    this.createOptions(optionsContainer);

    questionElement.appendChild(optionsContainer);
    return questionElement;
  }

  private createOptions(optionsContainer: HTMLDivElement) {
    this._options.forEach((option, index) => {
      const optionDiv = document.createElement("div");
      optionDiv.className = "option";

      const input = document.createElement("input");
      input.type = "checkbox";
      input.name = `question_${this._id}`;
      input.value = option;
      input.id = `q${this._id}_option${index}`;

      const label = document.createElement("label");
      label.htmlFor = `q${this._id}_option${index}`;
      label.textContent = option;

      input.addEventListener("change", () => {
        if (input.checked) {
          optionDiv.classList.add("selected");
        } else {
          optionDiv.classList.remove("selected");
        }

        const selectedAnswers = this.getSelectedAnswers();

        const event = new CustomEvent("answerSelected", {
          detail: {
            questionId: this._id,
            answer: selectedAnswers,
          },
        });
        document.dispatchEvent(event);
      });

      optionDiv.appendChild(input);
      optionDiv.appendChild(label);
      optionsContainer.appendChild(optionDiv);
    });
  }

  getSelectedAnswers() {
    const selectedInputs: NodeListOf<HTMLInputElement> =
      document.querySelectorAll(`input[name="question_${this._id}"]:checked`);
    return Array.from(selectedInputs).map((input) => input.value);
  }

  clearSelection() {
    const inputs: NodeListOf<HTMLInputElement> = document.querySelectorAll(
      `input[name="question_${this._id}"]`
    );
    inputs.forEach((input) => {
      input.checked = false;
    });

    const questionElement = document.querySelector(
      `[data-question-id="${this._id}"]`
    );
    if (questionElement) {
      const options = questionElement.querySelectorAll(".option");
      options.forEach((option) => option.classList.remove("selected"));
    }
  }

  setSelectedAnswers(answers: string[]) {
    if (!Array.isArray(answers)) {
      return;
    }

    answers.forEach((answer) => {
      const input: HTMLInputElement | null = document.querySelector(
        `input[name="question_${this._id}"][value="${answer}"]`
      );
      if (input) {
        input.checked = true;
        input.dispatchEvent(new Event("change"));
      }
    });
  }
}
