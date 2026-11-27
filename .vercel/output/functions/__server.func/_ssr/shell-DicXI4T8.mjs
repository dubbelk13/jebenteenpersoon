import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as GraduationCap, i as School } from "../_libs/lucide-react.mjs";
import { o as LEVELS } from "./router-Cc0epd9d.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shell-DicXI4T8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var useProgress = create()(persist((set) => ({
	lastLevel: "basis",
	scores: {},
	setLastLevel: (lastLevel) => set({ lastLevel }),
	record: (key, correct, total) => set((state) => {
		const prev = state.scores[key];
		return { scores: {
			...state.scores,
			[key]: {
				best: Math.max(prev?.best ?? 0, correct),
				total,
				last: correct,
				runs: (prev?.runs ?? 0) + 1
			}
		} };
	}),
	reset: () => set({ scores: {} })
}), { name: "krijt-voortgang" }));
function scoreKey(level, subjectId, lessonId) {
	return `${level}:${subjectId}:${lessonId}`;
}
function subjectTotals(scores, level, subjectId) {
	const prefix = `${level}:${subjectId}:`;
	const rows = Object.entries(scores).filter(([key]) => key.startsWith(prefix) && !key.endsWith(":proef"));
	return {
		best: rows.reduce((sum, [, score]) => sum + score.best, 0),
		total: rows.reduce((sum, [, score]) => sum + score.total, 0),
		done: rows.filter(([, score]) => score.runs > 0).length
	};
}
function LevelSwitch({ niveau }) {
	const navigate = useNavigate();
	const setLastLevel = useProgress((state) => state.setLastLevel);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-2 gap-1 rounded-card border border-line bg-surface p-1",
		role: "group",
		"aria-label": "Kies je school",
		children: LEVELS.map((level) => {
			const active = level.id === niveau;
			const Icon = level.id === "basis" ? School : GraduationCap;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				"aria-pressed": active,
				onClick: () => {
					setLastLevel(level.id);
					navigate({
						to: "/",
						search: { niveau: level.id }
					});
				},
				className: cn("flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-lg px-2 py-2 text-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:flex-row sm:gap-2", active ? "bg-primary text-primary-fg" : "text-ink hover:bg-primary-soft"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					className: "size-5 shrink-0",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-lg leading-tight font-medium sm:text-xl",
					children: level.label
				})]
			}, level.id);
		})
	});
}
function Shell({ niveau, children }) {
	const note = LEVELS.find((level) => level.id === niveau)?.note;
	const setLastLevel = useProgress((state) => state.setLastLevel);
	(0, import_react.useEffect)(() => {
		const raw = new URLSearchParams(window.location.search).get("niveau");
		if (raw === "basis" || raw === "middelbaar") setLastLevel(raw);
	}, [niveau, setLastLevel]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border-t-4 border-primary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "border-b border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							search: { niveau },
							className: "font-display text-4xl leading-none font-medium tracking-tight text-ink",
							children: "Krijt"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "oefenen voor school"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelSwitch, { niveau }),
					note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: note
					}) : null
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "mx-auto w-full max-w-3xl px-4 py-6 pb-16",
			children
		})]
	});
}
function Meter({ value, max }) {
	const pct = max === 0 ? 0 : Math.max(0, Math.min(100, Math.round(value / max * 100)));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "mt-2 block h-1.5 overflow-hidden rounded-full bg-line",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block h-full bg-primary",
			style: { width: `${pct}%` }
		})
	});
}
//#endregion
export { subjectTotals as a, scoreKey as i, Shell as n, useProgress as o, cn as r, Meter as t };
