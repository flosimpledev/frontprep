import { useReducer, useState } from "react";
import { questions, categories, counts } from "./data/questions";
import { quizReducer, initialState } from "./quizReducer";
import { useLocalStorage } from "./hooks/useLocalStorage";
import CategoryPicker from "./components/CategoryPicker";
import QuestionCard from "./components/QuestionCard";
import ScoreBoard from "./components/ScoreBoard";

export default function App() {
  const [state, dispatch] = useReducer(quizReducer, initialState);
  const { status, questions: quiz, index, answers } = state;
  const [category, setCategory] = useState("All");
  const [best, setBest] = useLocalStorage<Record<string, number>>("frontprep-best", {});

  function saveBest() {
    const score = quiz.filter((q, i) => answers[i] === q.answer).length;
    const percent = Math.round((score / quiz.length) * 100);
    setBest((prev) => ({ ...prev, [category]: Math.max(prev[category] ?? 0, percent) }));
  }

  if (status === "menu") {
    return (
      <CategoryPicker
        categories={categories}
        counts={counts}
        best={best}
        total={questions.length}
        onStart={(c) => {
          setCategory(c);
          dispatch({
            type: "START",
            questions: c === "All" ? questions : questions.filter((q) => q.category === c),
          });
        }}
      />
    );
  }

  if (status === "results") {
    return (
      <ScoreBoard
        questions={quiz}
        answers={answers}
        onRestart={() => dispatch({ type: "RESTART" })}
      />
    );
  }

  return (
    <QuestionCard
      key={quiz[index].id}
      question={quiz[index]}
      index={index}
      total={quiz.length}
      picked={answers[index]}
      onAnswer={(choice) => dispatch({ type: "ANSWER", choice })}
      onNext={() => {
        if (index === quiz.length - 1) saveBest();
        dispatch({ type: "NEXT" });
      }}
    />
  );
}