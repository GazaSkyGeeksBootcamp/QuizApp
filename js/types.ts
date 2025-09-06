export type UserAnswers = Record<number, string | string[]>;

export interface Result {
  correctAnswers: number;
  totalQuestions: number;
  percentage: number;
  passed: boolean;
}
