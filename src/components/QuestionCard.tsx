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
  return (
    <div>
      <p>
        Question {index + 1} of {total} · {question.category}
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
          <button onClick={onNext}>{index === total - 1 ? "Finish" : "Next"}</button>
        </>
      )}
    </div>
  );
}