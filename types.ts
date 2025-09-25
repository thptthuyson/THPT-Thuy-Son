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
  Submitted = 'SUBMITTED', // A general state for after submission
}

export enum QuestionType {
  MultipleChoice = 'MULTIPLE_CHOICE',
  TrueFalse = 'TRUE_FALSE',
  DragAndDrop = 'DRAG_AND_DROP', // Original period drag and drop
  AtomicDragAndDrop = 'ATOMIC_DRAG_AND_DROP', // Level 1 Part 2
  FillInTheBlank = 'FILL_IN_THE_BLANK', // Level 2 Part 2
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
  element: ElementData;
  dropTargets: string[]; 
  correctAnswer: string;
}

export interface AtomicDragAndDropQuestion extends BaseQuestion {
    type: QuestionType.AtomicDragAndDrop;
    text: string;
    element: ElementData;
    correctProtons: number;
    correctNeutrons: number;
    initialElectrons: number;
}

export interface FillInTheBlankQuestion extends BaseQuestion {
    type: QuestionType.FillInTheBlank;
    textParts: [string, string]; // Text before and after the blank
    correctAnswer: string;
}


export type Question = MultipleChoiceQuestion | TrueFalseQuestion | DragAndDropQuestion | AtomicDragAndDropQuestion | FillInTheBlankQuestion;

export interface LeaderboardEntry {
  name: string;
  score: number;
}
