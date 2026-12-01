import raw from "./questions.json";
import type { Question } from "../types";

export const questions = raw as Question[];

export const categories = [...new Set(questions.map((q) => q.category))];

export const counts = questions.reduce<Record<string, number>>((acc, q) => {
  acc[q.category] = (acc[q.category] ?? 0) + 1;
  return acc;
}, {});