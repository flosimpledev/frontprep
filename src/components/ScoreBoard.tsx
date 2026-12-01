type Props = {
  score: number;
  total: number;
  onRestart: () => void;
};

export default function ScoreBoard({ score, total, onRestart }: Props) {
  const percent = Math.round((score / total) * 100);
  return (
    <div>
      <h1>
        Score: {score} / {total} ({percent}%)
      </h1>
      <button onClick={onRestart}>Back to categories</button>
    </div>
  );
}