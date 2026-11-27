import { useState } from "react";
import type { ReactNode } from "react";
import { Button } from "@/components/button";
import { isCorrect, type Question } from "@/lib/curriculum";
import { cn } from "@/lib/cn";
import { useProgress } from "@/lib/progress";

type Item = Question & { tag?: string };

function verdict(correct: number, total: number) {
  const ratio = total === 0 ? 0 : correct / total;
  if (ratio === 1) return "Alles goed. Dit zit stevig.";
  if (ratio >= 0.75) return "Bijna rond. Kijk de missers nog een keer na.";
  if (ratio >= 0.5) return "Je bent op weg. Oefen deze les nog een keer.";
  return "Lastig, en dat mag. Lees de uitleg en probeer opnieuw.";
}

export function Practice({
  kicker,
  title,
  intro,
  example,
  questions,
  storageKey,
  back,
  onAgain,
}: {
  kicker: string;
  title: string;
  intro?: string;
  example?: { q: string; a: string };
  questions: Item[];
  storageKey: string;
  back: ReactNode;
  onAgain: () => void;
}) {
  const record = useProgress((state) => state.record);
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [picked, setPicked] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "right" | "wrong">("idle");
  const [hintOn, setHintOn] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [misses, setMisses] = useState<{ prompt: string; answer: string }[]>([]);
  const [finished, setFinished] = useState(false);

  const question = questions[index];

  if (!question && !finished) {
    return (
      <div className="rise">
        <p>Deze les heeft nog geen vragen.</p>
        <div className="mt-4">{back}</div>
      </div>
    );
  }

  if (finished) {
    return (
      <section className="rise">
        <p className="text-sm font-semibold tracking-wide text-primary uppercase">
          {kicker}
        </p>
        <h1 className="mt-1 font-display text-4xl leading-tight font-medium">{title}</h1>
        <p className="mt-6 font-display text-6xl leading-none font-medium text-primary">
          {correctCount}
          <span className="text-3xl text-muted">/{questions.length}</span>
        </p>
        <p className="mt-3 max-w-prose text-lg">{verdict(correctCount, questions.length)}</p>
        {misses.length > 0 ? (
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {misses.map((miss) => (
              <li key={miss.prompt} className="py-3">
                <p>{miss.prompt}</p>
                <p className="mt-1 text-primary">Antwoord: {miss.answer}</p>
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={onAgain}>Nog een keer</Button>
          {back}
        </div>
      </section>
    );
  }

  const current = question as Item;

  function check() {
    if (status !== "idle") return;
    const raw = current.choices ? (picked ?? "") : value;
    if (!raw.trim()) return;
    const ok = isCorrect(current, raw);
    setStatus(ok ? "right" : "wrong");
    if (ok) {
      setCorrectCount((count) => count + 1);
      return;
    }
    setMisses((list) => [
      ...list,
      { prompt: current.prompt, answer: current.answers[0] ?? "" },
    ]);
  }

  function next() {
    if (index + 1 >= questions.length) {
      record(storageKey, correctCount, questions.length);
      setFinished(true);
      return;
    }
    setIndex((currentIndex) => currentIndex + 1);
    setValue("");
    setPicked(null);
    setStatus("idle");
    setHintOn(false);
  }

  const step = index + 1;
  const width = Math.round((step / questions.length) * 100);

  return (
    <section>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-semibold tracking-wide text-primary uppercase">
          {kicker}
        </p>
        <p className="text-sm text-muted">
          Vraag {step} van {questions.length}
        </p>
      </div>
      <h1 className="mt-1 font-display text-3xl leading-tight font-medium">{title}</h1>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
        <div className="h-full bg-primary" style={{ width: `${width}%` }} />
      </div>

      {(intro || example) && (
        <details className="mt-4 rounded-card border border-line bg-surface px-4 py-3">
          <summary className="font-semibold">Uitleg bij deze les</summary>
          {intro ? <p className="mt-2 text-muted">{intro}</p> : null}
          {example ? (
            <p className="mt-2">
              <span className="font-semibold">Voorbeeld. </span>
              {example.q} — {example.a}
            </p>
          ) : null}
        </details>
      )}

      <form
        className="mt-6"
        onSubmit={(event) => {
          event.preventDefault();
          if (status === "idle") check();
          else next();
        }}
      >
        {current.tag ? (
          <p className="text-sm font-semibold text-accent">{current.tag}</p>
        ) : null}
        <p className="mt-1 font-display text-2xl leading-snug font-medium">{current.prompt}</p>

        {current.choices ? (
          <div className="mt-4 grid gap-2" role="group" aria-label="Antwoorden">
            {current.choices.map((choice) => {
              const selected = picked === choice;
              const show = status !== "idle";
              const choiceRight = isCorrect(current, choice);
              return (
                <button
                  key={choice}
                  type="button"
                  disabled={status !== "idle"}
                  onClick={() => setPicked(choice)}
                  aria-pressed={selected}
                  className={cn(
                    "min-h-12 rounded-card border px-4 py-3 text-left text-base transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-default",
                    !show && selected && "border-primary bg-primary-soft",
                    !show && !selected && "border-line bg-surface hover:border-ink",
                    show && choiceRight && "border-primary bg-primary-soft",
                    show && selected && !choiceRight && "border-accent bg-accent-soft",
                    show && !selected && !choiceRight && "border-line bg-surface opacity-70",
                  )}
                >
                  {choice}
                </button>
              );
            })}
          </div>
        ) : (
          <label className="mt-4 block">
            <span className="sr-only">Jouw antwoord</span>
            <input
              value={value}
              onChange={(event) => setValue(event.target.value)}
              disabled={status !== "idle"}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              className="w-full rounded-card border border-line bg-surface px-4 py-3 font-display text-2xl text-ink outline-none focus:border-primary disabled:opacity-80"
            />
          </label>
        )}

        {current.hint && status === "idle" ? (
          <div className="mt-3">
            <button
              type="button"
              className="text-sm font-semibold text-primary underline-offset-2 hover:underline"
              onClick={() => setHintOn((open) => !open)}
            >
              {hintOn ? "Verberg hint" : "Hint"}
            </button>
            {hintOn ? <p className="mt-1 text-muted">{current.hint}</p> : null}
          </div>
        ) : null}

        <div className="mt-4" aria-live="polite">
          {status !== "idle" ? (
            <div
              className={cn(
                "rounded-card border px-4 py-3",
                status === "right"
                  ? "border-primary bg-primary-soft"
                  : "border-accent bg-accent-soft",
              )}
            >
              <p className="font-semibold">{status === "right" ? "Goed." : "Nog niet."}</p>
              {status === "wrong" ? (
                <p className="mt-1">Het antwoord is {current.answers[0]}.</p>
              ) : null}
              <p className="mt-1">{current.explanation}</p>
            </div>
          ) : null}
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          {status === "idle" ? (
            <Button type="submit" disabled={current.choices ? !picked : !value.trim()}>
              Controleer
            </Button>
          ) : (
            <Button type="submit">
              {index + 1 === questions.length ? "Bekijk resultaat" : "Volgende vraag"}
            </Button>
          )}
          <div className="self-center">{back}</div>
        </div>
      </form>
    </section>
  );
}
