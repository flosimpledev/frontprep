import { useReducer } from "react";
import { questions, categories, counts } from "./data/questions";
import { quizReducer, initialState } from "./quizReducer";
import CategoryPicker from "./components/CategoryPicker";
import QuestionCard from "./components/QuestionCard";
import ScoreBoard from "./components/ScoreBoard";

export default function App() {
  const [state, dispatch] = useReducer(quizReducer, initialState);
  const { status, questions: quiz, index, answers } = state;

  if (status === "menu") {
    return (
      <CategoryPicker
        categories={categories}
        counts={counts}
        total={questions.length}
        onStart={(category) =>
          dispatch({
            type: "START",
            questions:
              category === "All"
                ? questions
                : questions.filter((q) => q.category === category),
          })
        }
      />
    );
  }

  if (status === "results") {
    const score = quiz.filter((q, i) => answers[i] === q.answer).length;
    return (
      <ScoreBoard
        score={score}
        total={quiz.length}
        onRestart={() => dispatch({ type: "RESTART" })}
      />
    );
  }

  return (
    <QuestionCard
      question={quiz[index]}
      index={index}
      total={quiz.length}
      picked={answers[index]}
      onAnswer={(choice) => dispatch({ type: "ANSWER", choice })}
      onNext={() => dispatch({ type: "NEXT" })}
    />
  );
}