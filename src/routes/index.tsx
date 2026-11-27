import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect } from "react";
import { Meter, Shell } from "@/components/shell";
import { SubjectIcon } from "@/components/subject-icon";
import { lessonsFor, readNiveau, subjectsFor } from "@/lib/curriculum";
import { subjectTotals, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>) => {
    const niveau = readNiveau(search);
    return niveau ? { niveau } : {};
  },
  component: Home,
});

function Home() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const lastLevel = useProgress((state) => state.lastLevel);
  const scores = useProgress((state) => state.scores);
  const reset = useProgress((state) => state.reset);
  const niveau = search.niveau ?? lastLevel;
  const subjects = subjectsFor(niveau);
  const hasScores = Object.keys(scores).length > 0;
  const mix = scores[`mix:${niveau}`];

  useEffect(() => {
    if (search.niveau || lastLevel !== "middelbaar") return;
    void navigate({
      to: "/",
      search: { niveau: "middelbaar" },
      replace: true,
    });
  }, [search.niveau, lastLevel, navigate]);

  return (
    <Shell niveau={niveau}>
      <div className="rise" key={niveau}>
        <p className="text-sm font-semibold tracking-wide text-primary uppercase">
          Inhoud
        </p>
        <h1 className="mt-1 max-w-xl font-display text-4xl leading-tight font-medium sm:text-5xl">
          Kies een vak en oefen met uitleg.
        </h1>
        <p className="mt-3 max-w-prose text-muted">
          Elke les begint met een korte regel. Daarna komen de vragen, meteen
          met het waarom erachter. Je voortgang blijft op dit apparaat.
        </p>

        <ul className="mt-6 border-t border-line">
          {subjects.map((subject) => {
            const count = lessonsFor(subject, niveau).length;
            const totals = subjectTotals(scores, niveau, subject.id);
            const summary = subject.summaries[niveau] ?? "";
            return (
              <li key={subject.id} className="border-b border-line">
                <Link
                  to="/vak/$subjectId"
                  params={{ subjectId: subject.id }}
                  search={{ niveau }}
                  className="-mx-3 flex gap-4 rounded-card px-3 py-4 hover:bg-surface"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-card bg-primary-soft text-primary">
                    <SubjectIcon id={subject.id} className="size-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="font-display text-2xl leading-tight font-medium">
                        {subject.name}
                      </span>
                      <span className="shrink-0 text-sm text-muted">
                        {totals.total > 0
                          ? `${totals.best}/${totals.total}`
                          : `${count} lessen`}
                      </span>
                    </span>
                    <span className="mt-1 block text-muted">{summary}</span>
                    {totals.total > 0 ? (
                      <Meter value={totals.best} max={totals.total} />
                    ) : null}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          to="/mix"
          search={{ niveau }}
          className="mt-6 flex items-center justify-between gap-4 rounded-card border border-line bg-surface px-4 py-4 hover:border-ink"
        >
          <span>
            <span className="block font-display text-2xl leading-tight font-medium">
              Door elkaar
            </span>
            <span className="mt-1 block text-muted">
              Acht vragen uit alle vakken van dit niveau.
              {mix ? ` Beste score: ${mix.best}/${mix.total}.` : ""}
            </span>
          </span>
          <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
        </Link>

        {hasScores ? (
          <button
            type="button"
            className="mt-6 text-sm font-semibold text-muted underline-offset-2 hover:text-ink hover:underline"
            onClick={() => {
              if (window.confirm("Voortgang op dit apparaat wissen?")) reset();
            }}
          >
            Voortgang wissen
          </button>
        ) : null}
      </div>
    </Shell>
  );
}
