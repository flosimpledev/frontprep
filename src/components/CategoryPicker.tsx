type Props = {
  categories: string[];
  counts: Record<string, number>;
  total: number;
  onStart: (category: string) => void;
};

export default function CategoryPicker({ categories, counts, total, onStart }: Props) {
  return (
    <div>
      <h1>FrontPrep</h1>
      <p>Pick a category</p>
      <button onClick={() => onStart("All")}>All questions ({total})</button>
      {categories.map((c) => (
        <div key={c}>
          <button onClick={() => onStart(c)}>
            {c} ({counts[c]})
          </button>
        </div>
      ))}
    </div>
  );
}