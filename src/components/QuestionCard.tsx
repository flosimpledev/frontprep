import { useEffect, useState } from "react";
import type { Question } from "../types";
import HowItWorks from "./HowItWorks";

const letters = ["A", "B", "C", "D"];

const snippet = `useEffect(() => {
  if (picked !== null) return;
  const id = setInterval(() => setSeconds((s) => s + 1), 1000);
  return () => clearInterval(id); // cleanup stops the timer
}, [picked]);`;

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

  useEffect(() => {
    if (picked !== null) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [picked]);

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

  function optionClass(i: number) {
    if (picked === null) return "option";
    if (i === question.answer) return "option correct";
    if (i === picked) return "option wrong";
    return "option";
  }

  const progress = ((index + (picked !== null ? 1 : 0)) / total) * 100;

  return (
    <div>
      <div className="bar">
        <div style={{ width: `${progress}%` }} />
      </div>
      <p className="meta">
        Question {index + 1} of {total} · {question.category} · {seconds}s
      </p>
      <h2>{question.question}</h2>
      {question.options.map((opt, i) => (
        <button key={i} className={optionClass(i)} onClick={() => onAnswer(i)} disabled={picked !== null}>
          <strong>{letters[i]}.</strong> {opt}
        </button>
      ))}
      {picked !== null && (
        <>
          <div className="explain">
            <strong>{picked === question.answer ? "Correct!" : "Wrong."}</strong> {question.explanation}
          </div>
          <button className="primary" onClick={onNext}>
            {index === total - 1 ? "Finish" : "Next"} (Enter)
          </button>
        </>
      )}
      <HowItWorks title="timer and cleanup" code={snippet} />
    </div>
  );
}