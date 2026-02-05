
export interface Option {
  id: string;
  text: string;
  weight: number; // 1 to 3, representing health habit level
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
  icon: string;
  description: string;
}

export interface UserAnswers {
  [questionId: number]: string;
}

export enum AppState {
  WELCOME = 'WELCOME',
  QUIZ = 'QUIZ',
  ANALYZING = 'ANALYZING',
  RESULT = 'RESULT'
}
