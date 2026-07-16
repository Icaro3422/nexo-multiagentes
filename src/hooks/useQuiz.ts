"use client";

import { useState, useCallback, useMemo } from "react";
import { Quiz, Question, QuizAttempt } from "@/types";

interface UseQuizOptions {
  quiz: Quiz;
  questions: Question[];
  onComplete?: (attempt: QuizAttempt) => void;
}

export function useQuiz({ quiz, questions, onComplete }: UseQuizOptions) {
  const sortedQuestions = useMemo(
    () => [...questions].sort((a, b) => a.order - b.order),
    [questions]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentQuestion = sortedQuestions[currentIndex];
  const totalQuestions = sortedQuestions.length;
  const isLastQuestion = currentIndex === totalQuestions - 1;
  const isFirstQuestion = currentIndex === 0;

  const selectAnswer = useCallback((questionId: string, optionIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  }, []);

  const nextQuestion = useCallback(() => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  }, [currentIndex, totalQuestions]);

  const prevQuestion = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  }, [currentIndex]);

  const goToQuestion = useCallback((index: number) => {
    if (index >= 0 && index < totalQuestions) {
      setCurrentIndex(index);
    }
  }, [totalQuestions]);

  const calculateScore = useCallback((): number => {
    let correct = 0;
    sortedQuestions.forEach(q => {
      if (answers[q.id] === q.correctIndex) {
        correct++;
      }
    });
    return correct / totalQuestions;
  }, [answers, sortedQuestions, totalQuestions]);

  const submitQuiz = useCallback(() => {
    const score = calculateScore();
    const passed = score >= quiz.passingScore;
    const attempt: QuizAttempt = {
      score,
      passed,
      date: new Date().toISOString()
    };
    setIsSubmitted(true);
    onComplete?.(attempt);
    return attempt;
  }, [calculateScore, quiz.passingScore, onComplete]);

  const isAnswerSelected = useCallback((questionId: string): boolean => {
    return answers[questionId] !== undefined;
  }, [answers]);

  const getSelectedAnswer = useCallback((questionId: string): number | undefined => {
    return answers[questionId];
  }, [answers]);

  return {
    currentQuestion,
    currentIndex,
    totalQuestions,
    answers,
    isSubmitted,
    isFirstQuestion,
    isLastQuestion,
    selectAnswer,
    nextQuestion,
    prevQuestion,
    goToQuestion,
    submitQuiz,
    calculateScore,
    isAnswerSelected,
    getSelectedAnswer
  };
}
