"use client";

import { useState } from "react";

type Question = {
  q: string;
  choices: string[];
  answerIndex: number;
};

const QUESTIONS: Question[] = [
  {
    q: "Qui a construit l'arche?",
    choices: ["Moïse", "Noé", "Abraham", "David"],
    answerIndex: 1,
  },
  {
    q: "Combien de béatitudes dans Matthieu 5?",
    choices: ["5", "7", "8", "10"],
    answerIndex: 2,
  },
];

export default function QuizPage() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState<number | null>(null);

  const question = QUESTIONS[index];
  const done = index >= QUESTIONS.length;

  const onChoose = (i: number) => {
    if (answered !== null) return;
    setAnswered(i);
    if (i === question.answerIndex) setScore((s) => s + 1);
  };

  const next = () => {
    setAnswered(null);
    setIndex((i) => i + 1);
  };

  if (done) {
    return (
      <div className="space-y-3">
        <h1 className="text-2xl font-semibold">Quiz</h1>
        <p>Score: {score} / {QUESTIONS.length}</p>
        <button className="rounded-md border px-3 py-2 text-sm" onClick={() => { setIndex(0); setScore(0); }}>Recommencer</button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Quiz</h1>
      <p className="text-sm text-neutral-600 dark:text-neutral-300">Question {index + 1} / {QUESTIONS.length}</p>
      <div className="rounded-md border p-4 space-y-3 dark:border-neutral-800">
        <p className="font-medium">{question.q}</p>
        <div className="grid gap-2">
          {question.choices.map((c, i) => {
            const isCorrect = answered !== null && i === question.answerIndex;
            const isWrong = answered !== null && i === answered && !isCorrect;
            return (
              <button key={i}
                onClick={() => onChoose(i)}
                className={`text-left rounded-md border px-3 py-2 text-sm transition-colors
                  ${isCorrect ? 'bg-green-500/10 border-green-500' : ''}
                  ${isWrong ? 'bg-red-500/10 border-red-500' : ''}
                  ${answered === null ? 'hover:bg-neutral-50 dark:hover:bg-neutral-900' : ''}
                  dark:border-neutral-800`}
              >
                {c}
              </button>
            );
          })}
        </div>
        {answered !== null && (
          <button className="rounded-md border px-3 py-2 text-sm" onClick={next}>Suivant</button>
        )}
      </div>
    </div>
  );
}
