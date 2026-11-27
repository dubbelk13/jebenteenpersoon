import { createFileRoute, Link } from "@tanstack/react-router";
import { buttonClass } from "@/components/button";
import { Shell } from "@/components/shell";
import { SubjectIcon } from "@/components/subject-icon";
import {
  getSubject,
  lessonsFor,
  readNiveau,
  type Level,
} from "@/lib/curriculum";
import { scoreKey, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/vak/$subjectId")({
  validateSearch: (search: Record<string, unknown>) => {
    const niveau = readNiveau(search);
    return niveau ? { niveau } : {};
  },
  component: SubjectPage,
});

function SubjectPage() {
  const { subjectId } = Route.useParams();
  const { niveau: chosen } = Route.useSearch();
  const niveau = chosen ?? "basis";
  const subject = getSubject(subjectId);
  const lessons = subject ? lessonsFor(subject, niveau) : [];
  const scores = useProgress((state) => state.scores);

  if (!subject || lessons.length === 0) {
    return (
      <Shell niveau={niveau}>
        <Missing niveau={niveau} />
      </Shell>
    );
  }

  const summary = subject.summaries[niveau] ?? "";
  const proef = scores[scoreKey(niveau, subject.id, "proef")];

  return (
    <Shell niveau={niveau}>
      <div className="rise">
        <Link
          to="/"
          search={{ niveau }}
          className="text-sm font-semibold text-primary hover:underline"
        >
          Alle vakken
        </Link>
        <div className="mt-3 flex items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-card bg-primary-soft text-primary">
            <SubjectIcon id={subject.id} className="size-6" />
          </span>
          <h1 className="font-display text-4xl leading-tight font-medium">{subject.name}</h1>
        </div>
        <p className="mt-3 max-w-prose text-muted">{summary}</p>

        <ol className="mt-6 border-t border-line">
          {lessons.map((lesson, index) => {
            const score = scores[scoreKey(niveau, subject.id, lesson.id)];
            return (
              <li key={lesson.id} className="border-b border-line py-6">
                <p className="text-sm font-semibold text-primary">Les {index + 1}</p>
                <h2 className="mt-1 font-display text-2xl leading-tight font-medium">
                  {lesson.title}
                </h2>
                <p className="mt-2 max-w-prose text-muted">{lesson.intro}</p>
                {lesson.example ? (
                  <p className="mt-3 border-l-2 border-primary pl-3">
                    <span className="font-semibold">Voorbeeld. </span>
                    {lesson.example.q} — {lesson.example.a}
                  </p>
                ) : null}
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <Link
                    to="/les/$subjectId/$lessonId"
                    params={{ subjectId: subject.id, lessonId: lesson.id }}
                    search={{ niveau }}
                    className={buttonClass("primary")}
                  >
                    Oefenen
                  </Link>
                  <p className="text-sm text-muted">
                    {lesson.questions.length} vragen
                    {score ? ` · beste ${score.best}/${score.total}` : ""}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-6 rounded-card border border-line bg-surface px-4 py-4">
          <h2 className="font-display text-2xl font-medium">Proeftoets</h2>
          <p className="mt-1 text-muted">
            Alle vragen van dit vak, door elkaar.
            {proef ? ` Beste score: ${proef.best}/${proef.total}.` : ""}
          </p>
          <Link
            to="/les/$subjectId/$lessonId"
            params={{ subjectId: subject.id, lessonId: "proef" }}
            search={{ niveau }}
            className={buttonClass("surface", "mt-4")}
          >
            Start de proeftoets
          </Link>
        </div>
      </div>
    </Shell>
  );
}

function Missing({ niveau }: { niveau: Level }) {
  return (
    <div>
      <h1 className="font-display text-3xl font-medium">Dit vak staat hier niet.</h1>
      <p className="mt-2 text-muted">
        Wissel van school met de knop hierboven, of ga terug naar het overzicht.
      </p>
      <Link
        to="/"
        search={{ niveau }}
        className={buttonClass("primary", "mt-5")}
      >
        Naar de vakken
      </Link>
    </div>
  );
}
