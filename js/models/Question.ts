export default class Question {
  protected _id: number;
  protected _text: string;
  protected _options: string[];
  protected _correctAnswer: string | string[];

  constructor(
    id: number,
    text: string,
    options: string[],
    correctAnswer: string | string[]
  ) {
    this._id = id;
    this._text = text;
    this._options = options;
    this._correctAnswer = correctAnswer;
  }

  get id() {
    return this._id;
  }

  get text() {
    return this._text;
  }

  get options() {
    return this._options;
  }

  get correctAnswer() {
    return this._correctAnswer;
  }

  isCorrect(_userAnswer: string | string[]): boolean {
    return true;
  }

  render(): HTMLDivElement {
    const div = document.createElement("div");
    div.textContent = this._text;
    return div;
  }

  clearSelection() {}

  setSelectedAnswer(_answer: string) {}
}
