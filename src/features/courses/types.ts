export const Levels = Object.freeze({
  beginner: "Начальный",
  intermediate: "Средний",
  advanced: "Продвинутый",
});
export type LevelKey = keyof typeof Levels;
export interface Course {
  id: number;
  title: string;
  description: string;
  duration: string;
  format: string;
  participants: string;
  price: number;
  level: LevelKey;
  features: string[];
  nextDate: Date;
  popular: boolean;
}
