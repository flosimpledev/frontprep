import raw from "./questions.json";
import type { Question } from "../types";

export const questions = raw as Question[];

export const categories = [...new Set(questions.map((q) => q.category))];