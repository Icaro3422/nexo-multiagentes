import { Architecture, Module, Theme, Quiz, Question } from "@/types";
import { architectures } from "@/data/architectures";
import { modules } from "@/data/modules";
import { themes } from "@/data/themes";
import { quizzes } from "@/data/quizzes";
import { questions } from "@/data/questions";

export function getArchitecture(id: string): Architecture | undefined {
  return architectures.find(a => a.id === id);
}

export function getArchitectures(): Architecture[] {
  return architectures;
}

export function getModulesByArchitecture(architectureId: string): Module[] {
  return modules
    .filter(m => m.architectureId === architectureId)
    .sort((a, b) => a.order - b.order);
}

export function getModule(id: string): Module | undefined {
  return modules.find(m => m.id === id);
}

export function getThemesByModule(moduleId: string): Theme[] {
  return themes
    .filter(t => t.moduleId === moduleId)
    .sort((a, b) => a.order - b.order);
}

export function getTheme(id: string): Theme | undefined {
  return themes.find(t => t.id === id);
}

export function getQuizByModule(moduleId: string): Quiz | undefined {
  const quiz = quizzes.find(q => q.moduleId === moduleId);
  if (!quiz) return undefined;

  return {
    ...quiz,
    questions: getQuestionsByQuiz(quiz.id)
  };
}

export function getQuestionsByQuiz(quizId: string): Question[] {
  return questions
    .filter(q => q.quizId === quizId)
    .sort((a, b) => a.order - b.order);
}

export function getThemeIdsByModule(moduleId: string): string[] {
  return getThemesByModule(moduleId).map(t => t.id);
}
