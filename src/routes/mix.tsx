import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button, buttonClass } from "@/components/button";
import { Practice } from "@/components/practice";
import { Shell } from "@/components/shell";
import { drawMix, readNiveau, type TaggedQuestion } from "@/lib/curriculum";

export const Route = createFileRoute("/mix")({
  validateSearch: (search: Record<string, unknown>) => {
    const niveau = readNiveau(search);
    return niveau ? { niveau } : {};
  },
  component: MixPage,
});

function MixPage() {
  const { niveau: chosen } = Route.useSearch();
  const niveau = chosen ?? "basis";
  const [round, setRound] = useState(0);
  const [questions, setQuestions] = useState<TaggedQuestion[] | null>(null);

  const back = (
    <Link to="/" search={{ niveau }} className={buttonClass("ghost", "px-3")}>
      Alle vakken
    </Link>
  );

  return (
    <Shell niveau={niveau}>
      {questions ? (
        <Practice
          key={`${round}:${questions.map((item) => item.id).join("-")}`}
          kicker="Door elkaar"
          title="Acht vragen"
          intro="Elke vraag komt uit een ander vak van dit niveau. Lees de uitleg als je het mis hebt."
          questions={questions}
          storageKey={`mix:${niveau}`}
          back={back}
          onAgain={() => {
            setQuestions(drawMix(niveau));
            setRound((value) => value + 1);
          }}
        />
      ) : (
        <div className="rise">
          <Link
            to="/"
            search={{ niveau }}
            className="text-sm font-semibold text-primary hover:underline"
          >
            Alle vakken
          </Link>
          <h1 className="mt-3 font-display text-4xl leading-tight font-medium">
            Door elkaar
          </h1>
          <p className="mt-3 max-w-prose text-muted">
            Acht vragen, verspreid over de vakken van dit niveau. Handig als je
            niet één les wilt, maar gewoon wilt oefenen.
          </p>
          <Button className="mt-6" onClick={() => setQuestions(drawMix(niveau))}>
            Start
          </Button>
        </div>
      )}
    </Shell>
  );
}
