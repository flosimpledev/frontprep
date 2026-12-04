type Props = {
  categories: string[];
  counts: Record<string, number>;
  best: Record<string, number>;
  total: number;
  onStart: (category: string) => void;
};

export default function CategoryPicker({ categories, counts, best, total, onStart }: Props) {
  const bestText = (c: string) => (best[c] !== undefined ? ` · Best: ${best[c]}%` : "");

  return (
    <div>
      <h1>FrontPrep</h1>
      <p>Pick a category</p>
      <button onClick={() => onStart("All")}>
        All questions ({total}){bestText("All")}
      </button>
      {categories.map((c) => (
        <div key={c}>
          <button onClick={() => onStart(c)}>
            {c} ({counts[c]}){bestText(c)}
          </button>
        </div>
      ))}
    </div>
  );
}