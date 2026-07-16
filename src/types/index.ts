// === ENTIDADES ===

export type Complexity = "easy" | "medium" | "hard";

export interface Architecture {
  id: string;
  name: string;
  description: string;
  complexity: Complexity;
  modules: Module[];
}

export interface Module {
  id: string;
  architectureId: string;
  title: string;
  description: string;
  order: number;
  themes: Theme[];
}

export interface Theme {
  id: string;
  moduleId: string;
  title: string;
  content: string;
  order: number;
  hasQuiz: boolean;
}

export interface Quiz {
  id: string;
  moduleId: string;
  questions: Question[];
  passingScore: number; // 0.8
}

export interface Question {
  id: string;
  quizId: string;
  text: string;
  options: string[];
  correctIndex: number;
  order: number;
}

export interface ProgressStore {
  themes: Record<string, boolean>;
  quizzes: Record<string, QuizAttempt>;
}

export interface QuizAttempt {
  score: number; // 0.0 - 1.0
  passed: boolean;
  date: string; // ISO timestamp
}
