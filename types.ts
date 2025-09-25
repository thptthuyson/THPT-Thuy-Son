export interface ElementData {
  atomicNumber: number;
  symbol: string;
  name: string;
  fact: string;
  massNumber: number; // Số khối của đồng vị phổ biến nhất
  electronConfiguration: string;
  group: string | null;
  period: number;
}

export enum GameState {
  Start = 'START',
  Register = 'REGISTER',
  LevelSelect = 'LEVEL_SELECT',
  Playing = 'PLAYING',
  LevelComplete = 'LEVEL_COMPLETE',
  GameComplete = 'GAME_COMPLETE',
  Leaderboard = 'LEADERBOARD',
}

export enum AnswerState {
  Neutral = 'NEUTRAL',
  Correct = 'CORRECT',
  Incorrect = 'INCORRECT',
}

export enum QuestionType {
  MultipleChoice = 'MULTIPLE_CHOICE',
  TrueFalse = 'TRUE_FALSE',
  DragAndDrop = 'DRAG_AND_DROP',
}

interface BaseQuestion {
  level: number;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: QuestionType.MultipleChoice;
  text: string;
  options: string[];
  correctAnswer: string;
  electronConfiguration?: string;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: QuestionType.TrueFalse;
  statement: string;
  correctAnswer: boolean;
}

export interface DragAndDropQuestion extends BaseQuestion {
  type: QuestionType.DragAndDrop;
  text: string;
  element: ElementData; // The element to be placed
  dropTargets: string[]; // e.g., ['Chu kỳ 1', 'Chu kỳ 2', 'Chu kỳ 3']
  correctAnswer: string; // e.g., 'Chu kỳ 3'
}

export type Question = MultipleChoiceQuestion | TrueFalseQuestion | DragAndDropQuestion;

export interface LeaderboardEntry {
  name: string;
  score: number;
}