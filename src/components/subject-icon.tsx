import {
  Atom,
  BookOpen,
  Calculator,
  FlaskConical,
  Globe,
  Landmark,
  Languages,
  Leaf,
  Sigma,
  SpellCheck,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  rekenen: Calculator,
  taal: BookOpen,
  spelling: SpellCheck,
  engels: Languages,
  biologie: Leaf,
  aardrijkskunde: Globe,
  geschiedenis: Landmark,
  wiskunde: Sigma,
  nederlands: BookOpen,
  scheikunde: FlaskConical,
  natuurkunde: Atom,
};

export function SubjectIcon({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  const Icon = ICONS[id] ?? BookOpen;
  return <Icon className={className} aria-hidden="true" />;
}
