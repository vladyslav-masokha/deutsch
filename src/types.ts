export type Level = 'A1' | 'A2' | 'B1';
export type Article = 'der' | 'die' | 'das';
export type WordItem = {
  id: string;
  word: string;
  article?: Article;
  plural?: string;
  translation: string;
  example: string;
  category: string;
  level: Level;
};
export type SprechenTask = {
  id: string;
  title: string;
  prompt: string;
} & (
  | { part: 1; sample: string; followUp: string }
  | { part: 2; sample: string; photo: number; followUp: string }
  | { part: 3; points: [string, string, string, string]; replies: [string, string, string, string] }
);
export type BriefTask = {
  id: string;
  title: string;
  register: 'Sie' | 'du';
  scenario: string;
  points: [BriefPoint, BriefPoint, BriefPoint, BriefPoint];
  sample: string;
};
type BriefPoint = { label: string; clues: string[] };
export type LesenHoerenTask = {
  id: string;
  mode: 'lesen' | 'hoeren';
  level: Level;
  title: string;
  passage: string;
  questions: { prompt: string; options: string[]; answer: number; explanation: string }[];
};
export type Section = 'overview' | 'sprechen' | 'schreiben' | 'practice' | 'words';
export type Progress = {
  speaking: string[];
  letters: Record<string, string>;
  quizzes: Record<string, { answers: number[]; score: number }>;
  vocabularySessions: number;
};
