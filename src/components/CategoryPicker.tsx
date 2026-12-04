import HowItWorks from "./HowItWorks";

const snippet = `const [best, setBest] = useLocalStorage("frontprep-best", {});
// The hook reads localStorage once on load (lazy useState)
// and saves again inside useEffect whenever best changes.`;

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
      <p className="meta">Front-end job interview reviewer. Pick a category.</p>
      <button className="primary" onClick={() => onStart("All")}>
        All questions ({total}){bestText("All")}
      </button>
      <div className="grid">
        {categories.map((c) => (
          <button key={c} onClick={() => onStart(c)}>
            {c} ({counts[c]}){bestText(c)}
          </button>
        ))}
      </div>
      <HowItWorks title="saved best scores" code={snippet} />
    </div>
  );
}