
export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  LESSON = 'LESSON',
  QUIZ = 'QUIZ',
  FLASHCARDS = 'FLASHCARDS'
}

export type TopicType = 'lesson' | 'exam';

export interface Topic {
  id: string;
  type: TopicType;
  title: string;
  description: string;
  objectives: string[]; // List of specific learning objectives
  contentPrompt: string; // Used to prime the AI for theoretical content
  labPrompt?: string; // Used to prime the AI for Practical Labs (TP)
}

export interface Domain {
  id: string;
  title: string;
  topics: Topic[];
}

export interface ExamCore {
  id: string;
  code: string; // e.g., 220-1101
  title: string;
  description: string;
  domains: Domain[];
}

export interface UserProgress {
  completedTopics: string[]; // List of topic IDs
  quizScores: Record<string, number>; // topicId -> score
  currentCoreId: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  category: 'Ports' | 'Acronyms' | 'Commandes' | 'Hardware';
}
