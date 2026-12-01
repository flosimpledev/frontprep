import type { Question } from "./types";

export type QuizState = {
  status: "menu" | "quiz" | "results";
  questions: Question[];
  index: number;
  answers: (number | null)[];
};

export type QuizAction =
  | { type: "START"; questions: Question[] }
  | { type: "ANSWER"; choice: number }
  | { type: "NEXT" }
  | { type: "RESTART" };

export const initialState: QuizState = {
  status: "menu",
  questions: [],
  index: 0,
  answers: [],
};

export function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case "START":
      return {
        status: "quiz",
        questions: action.questions,
        index: 0,
        answers: action.questions.map(() => null),
      };
    case "ANSWER": {
      if (state.answers[state.index] !== null) return state; // already answered
      const answers = [...state.answers];
      answers[state.index] = action.choice;
      return { ...state, answers };
    }
    case "NEXT": {
      const isLast = state.index === state.questions.length - 1;
      return isLast
        ? { ...state, status: "results" }
        : { ...state, index: state.index + 1 };
    }
    case "RESTART":
      return initialState;
  }
}