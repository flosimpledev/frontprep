type Props = {
  title: string;
  code: string;
};

export default function HowItWorks({ title, code }: Props) {
  return (
    <details className="how">
      <summary>How this works: {title}</summary>
      <pre>
        <code>{code}</code>
      </pre>
    </details>
  );
}