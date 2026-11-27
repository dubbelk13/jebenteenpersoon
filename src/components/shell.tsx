import { Link, useNavigate } from "@tanstack/react-router";
import { GraduationCap, School } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { LEVELS, type Level } from "@/lib/curriculum";
import { cn } from "@/lib/cn";
import { useProgress } from "@/lib/progress";

export function LevelSwitch({ niveau }: { niveau: Level }) {
  const navigate = useNavigate();
  const setLastLevel = useProgress((state) => state.setLastLevel);

  return (
    <div
      className="grid grid-cols-2 gap-1 rounded-card border border-line bg-surface p-1"
      role="group"
      aria-label="Kies je school"
    >
      {LEVELS.map((level) => {
        const active = level.id === niveau;
        const Icon = level.id === "basis" ? School : GraduationCap;
        return (
          <button
            key={level.id}
            type="button"
            aria-pressed={active}
            onClick={() => {
              setLastLevel(level.id);
              void navigate({ to: "/", search: { niveau: level.id } });
            }}
            className={cn(
              "flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-lg px-2 py-2 text-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:flex-row sm:gap-2",
              active
                ? "bg-primary text-primary-fg"
                : "text-ink hover:bg-primary-soft",
            )}
          >
            <Icon className="size-5 shrink-0" aria-hidden="true" />
            <span className="font-display text-lg leading-tight font-medium sm:text-xl">
              {level.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function Shell({
  niveau,
  children,
}: {
  niveau: Level;
  children: ReactNode;
}) {
  const note = LEVELS.find((level) => level.id === niveau)?.note;
  const setLastLevel = useProgress((state) => state.setLastLevel);

  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("niveau");
    if (raw === "basis" || raw === "middelbaar") setLastLevel(raw);
  }, [niveau, setLastLevel]);

  return (
    <div className="border-t-4 border-primary">
      <header className="border-b border-line">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-4">
          <div className="flex items-baseline justify-between gap-3">
            <Link
              to="/"
              search={{ niveau }}
              className="font-display text-4xl leading-none font-medium tracking-tight text-ink"
            >
              Krijt
            </Link>
            <p className="text-sm text-muted">oefenen voor school</p>
          </div>
          <LevelSwitch niveau={niveau} />
          {note ? <p className="text-sm text-muted">{note}</p> : null}
        </div>
      </header>
      <main className="mx-auto w-full max-w-3xl px-4 py-6 pb-16">{children}</main>
    </div>
  );
}

export function Meter({ value, max }: { value: number; max: number }) {
  const pct = max === 0 ? 0 : Math.max(0, Math.min(100, Math.round((value / max) * 100)));
  return (
    <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-line">
      <span className="block h-full bg-primary" style={{ width: `${pct}%` }} />
    </span>
  );
}
