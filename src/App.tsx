import { useReducer } from "react";
import { questions } from "./data/questions";
import { quizReducer, initialState } from "./quizReducer";

const letters = ["A", "B", "C", "D"];

export default function App() {
  const [state, dispatch] = useReducer(quizReducer, initialState);
  const { status, questions: quiz, index, answers } = state;

  if (status === "menu") {
    return (
      <div>
        <h1>FrontPrep</h1>
        <button
          onClick={() =>
            dispatch({
              type: "START",
              questions: questions.filter((q) => q.category === "HTML"),
            })
          }
        >
          Start HTML quiz
        </button>
      </div>
    );
  }

  if (status === "results") {
    const score = quiz.filter((q, i) => answers[i] === q.answer).length;
    return (
      <div>
        <h1>Score: {score} / {quiz.length}</h1>
        <button onClick={() => dispatch({ type: "RESTART" })}>Restart</button>
      </div>
    );
  }

  const q = quiz[index];
  const picked = answers[index];

  return (
    <div>
      <p>Question {index + 1} of {quiz.length}</p>
      <h2>{q.question}</h2>
      {q.options.map((opt, i) => (
        <div key={i}>
          <button
            onClick={() => dispatch({ type: "ANSWER", choice: i })}
            disabled={picked !== null}
          >
            {letters[i]}. {opt}
          </button>
        </div>
      ))}
      {picked !== null && (
        <>
          <p>{picked === q.answer ? "Correct!" : "Wrong."} {q.explanation}</p>
          <button onClick={() => dispatch({ type: "NEXT" })}>Next</button>
        </>
      )}
    </div>
  );
}