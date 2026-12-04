import { useEffect, useState } from "react";
import type { Question } from "../types";

const letters = ["A", "B", "C", "D"];

type Props = {
  question: Question;
  index: number;
  total: number;
  picked: number | null;
  onAnswer: (choice: number) => void;
  onNext: () => void;
};

export default function QuestionCard({ question, index, total, picked, onAnswer, onNext }: Props) {
  const [seconds, setSeconds] = useState(0);

  // Timer: counts up until you answer
  useEffect(() => {
    if (picked !== null) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [picked]);

  // Keyboard: A to D answers, Enter goes next
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const i = letters.indexOf(e.key.toUpperCase());
      if (i !== -1 && i < question.options.length && picked === null) {
        onAnswer(i);
      } else if (e.key === "Enter" && picked !== null) {
        e.preventDefault();
        onNext();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [question, picked, onAnswer, onNext]);

  return (
    <div>
      <p>
        Question {index + 1} of {total} · {question.category} · Time: {seconds}s
      </p>
      <h2>{question.question}</h2>
      {question.options.map((opt, i) => (
        <div key={i}>
          <button onClick={() => onAnswer(i)} disabled={picked !== null}>
            {letters[i]}. {opt}
          </button>
        </div>
      ))}
      {picked !== null && (
        <>
          <p>
            {picked === question.answer ? "Correct!" : "Wrong."} {question.explanation}
          </p>
          <button onClick={onNext}>{index === total - 1 ? "Finish" : "Next"} (Enter)</button>
        </>
      )}
    </div>
  );
}