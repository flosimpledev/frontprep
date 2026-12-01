export type Question = {
  id: string;
  category: string;
  type: "mcq";
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};