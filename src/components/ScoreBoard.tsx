import type { Question } from "../types";

const letters = ["A", "B", "C", "D"];

type Props = {
  questions: Question[];
  answers: (number | null)[];
  onRestart: () => void;
};

export default function ScoreBoard({ questions, answers, onRestart }: Props) {
  const total = questions.length;
  const score = questions.filter((q, i) => answers[i] === q.answer).length;
  const percent = Math.round((score / total) * 100);

  const wrong = questions
    .map((q, i) => ({ q, picked: answers[i] }))
    .filter(({ q, picked }) => picked !== q.answer);

  return (
    <div>
      <h1>
        Score: {score} / {total} ({percent}%)
      </h1>
      <button onClick={onRestart}>Back to categories</button>

      {wrong.length === 0 ? (
        <p>Perfect score! Nothing to review.</p>
      ) : (
        <>
          <h2>Review wrong answers ({wrong.length})</h2>
          {wrong.map(({ q, picked }) => (
            <div key={q.id}>
              <h3>{q.question}</h3>
              <p>
                Your answer:{" "}
                {picked === null ? "No answer" : `${letters[picked]}. ${q.options[picked]}`}
              </p>
              <p>
                Correct answer: {letters[q.answer]}. {q.options[q.answer]}
              </p>
              <p>{q.explanation}</p>
            </div>
          ))}
        </>
      )}
    </div>
  );
}