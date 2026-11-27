import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { buttonClass } from "@/components/button";
import { Practice } from "@/components/practice";
import { Shell } from "@/components/shell";
import {
  getLesson,
  getSubject,
  proefQuestions,
  readNiveau,
} from "@/lib/curriculum";
import { scoreKey } from "@/lib/progress";

export const Route = createFileRoute("/les/$subjectId/$lessonId")({
  validateSearch: (search: Record<string, unknown>) => {
    const niveau = readNiveau(search);
    return niveau ? { niveau } : {};
  },
  component: LessonPage,
});

function LessonPage() {
  const { subjectId, lessonId } = Route.useParams();
  const { niveau: chosen } = Route.useSearch();
  const niveau = chosen ?? "basis";
  const [run, setRun] = useState(0);
  const subject = getSubject(subjectId);

  if (!subject) {
    return (
      <Shell niveau={niveau}>
        <h1 className="font-display text-3xl font-medium">Deze les bestaat niet.</h1>
        <p className="mt-2 text-muted">
          Kies een ander niveau, of ga terug naar de vakken.
        </p>
        <Link to="/" search={{ niveau }} className={buttonClass("primary", "mt-5")}>
          Naar de vakken
        </Link>
      </Shell>
    );
  }

  const lesson = lessonId !== "proef" ? getLesson(subject, niveau, lessonId) : null;
  const proef = lessonId === "proef" ? proefQuestions(subject, niveau) : null;

  if (lessonId === "proef" ? !proef?.length : !lesson) {
    return (
      <Shell niveau={niveau}>
        <h1 className="font-display text-3xl font-medium">Deze les bestaat niet.</h1>
        <p className="mt-2 text-muted">
          Dit onderwerp hoort niet bij dit niveau. Wissel van school, of kies een andere les.
        </p>
        <Link
          to="/vak/$subjectId"
          params={{ subjectId: subject.id }}
          search={{ niveau }}
          className={buttonClass("primary", "mt-5")}
        >
          Naar {subject.name}
        </Link>
      </Shell>
    );
  }

  const questions = lesson ? lesson.questions : (proef ?? []);
  const back = (
    <Link
      to="/vak/$subjectId"
      params={{ subjectId: subject.id }}
      search={{ niveau }}
      className={buttonClass("ghost", "px-3")}
    >
      Terug
    </Link>
  );

  return (
    <Shell niveau={niveau}>
      <Practice
        key={run}
        kicker={subject.name}
        title={lesson ? lesson.title : "Proeftoets"}
        intro={lesson ? lesson.intro : subject.summaries[niveau]}
        example={lesson?.example}
        questions={questions}
        storageKey={scoreKey(niveau, subject.id, lesson ? lesson.id : "proef")}
        back={back}
        onAgain={() => setRun((value) => value + 1)}
      />
    </Shell>
  );
}
