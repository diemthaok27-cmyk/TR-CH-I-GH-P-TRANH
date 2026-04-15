export type GameMode = 'quiz' | 'puzzle';

export interface Question {
  id: string;
  image: string;
  question: string;
  options: string[];
  correctAnswer: number; // 0, 1, 2, 3
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  className: string;
  score: number;
  date: string;
}

export interface User {
  name: string;
  className: string;
}

export type Gesture = 'fist' | 'one' | 'two' | 'three' | 'none';
