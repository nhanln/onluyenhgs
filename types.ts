
export type Difficulty = 'Nhận biết' | 'Thông hiểu' | 'Vận dụng' | 'Vận dụng cao';

export interface Question {
  id: string;
  content: string;
  options: string[];
  correctAnswer: number;
  difficulty: Difficulty;
  subject: string;
  topic: string;
}

export interface ExamMatrix {
  id: string;
  name: string;
  subject: string;
  structure: {
    difficulty: Difficulty;
    count: number;
  }[];
  totalQuestions: number;
}

export interface Exam {
  id: string;
  title: string;
  matrixId: string;
  questions: Question[];
  duration: number; // in minutes
  startTime?: string;
}

export interface Student {
  id: string;
  fullName: string;
  username: string;
  class: string;
  examsTaken: number;
  averageScore: number;
}

export interface ExamResult {
  id: string;
  studentId: string;
  examId: string;
  score: number;
  totalQuestions: number;
  timeSpent: number; // in seconds
  completedAt: string;
}

export type UserRole = 'TEACHER' | 'STUDENT';
