import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { m as ArrowRight } from "../_libs/lucide-react.mjs";
import { a as Route$3, d as lessonsFor, p as subjectsFor } from "./router-Cc0epd9d.mjs";
import { a as subjectTotals, n as Shell, o as useProgress, t as Meter } from "./shell-DicXI4T8.mjs";
import { t as SubjectIcon } from "./subject-icon-BF-9jXdU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-k2Bsuf4Q.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const search = Route$3.useSearch();
	const navigate = useNavigate();
	const lastLevel = useProgress((state) => state.lastLevel);
	const scores = useProgress((state) => state.scores);
	const reset = useProgress((state) => state.reset);
	const niveau = search.niveau ?? lastLevel;
	const subjects = subjectsFor(niveau);
	const hasScores = Object.keys(scores).length > 0;
	const mix = scores[`mix:${niveau}`];
	(0, import_react.useEffect)(() => {
		if (search.niveau || lastLevel !== "middelbaar") return;
		navigate({
			to: "/",
			search: { niveau: "middelbaar" },
			replace: true
		});
	}, [
		search.niveau,
		lastLevel,
		navigate
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		niveau,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rise",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold tracking-wide text-primary uppercase",
					children: "Inhoud"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 max-w-xl font-display text-4xl leading-tight font-medium sm:text-5xl",
					children: "Kies een vak en oefen met uitleg."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-prose text-muted",
					children: "Elke les begint met een korte regel. Daarna komen de vragen, meteen met het waarom erachter. Je voortgang blijft op dit apparaat."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-6 border-t border-line",
					children: subjects.map((subject) => {
						const count = lessonsFor(subject, niveau).length;
						const totals = subjectTotals(scores, niveau, subject.id);
						const summary = subject.summaries[niveau] ?? "";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "border-b border-line",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/vak/$subjectId",
								params: { subjectId: subject.id },
								search: { niveau },
								className: "-mx-3 flex gap-4 rounded-card px-3 py-4 hover:bg-surface",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex size-12 shrink-0 items-center justify-center rounded-card bg-primary-soft text-primary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubjectIcon, {
										id: subject.id,
										className: "size-6"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0 flex-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-baseline justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-display text-2xl leading-tight font-medium",
												children: subject.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "shrink-0 text-sm text-muted",
												children: totals.total > 0 ? `${totals.best}/${totals.total}` : `${count} lessen`
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-1 block text-muted",
											children: summary
										}),
										totals.total > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {
											value: totals.best,
											max: totals.total
										}) : null
									]
								})]
							})
						}, subject.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/mix",
					search: { niveau },
					className: "mt-6 flex items-center justify-between gap-4 rounded-card border border-line bg-surface px-4 py-4 hover:border-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-display text-2xl leading-tight font-medium",
						children: "Door elkaar"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-1 block text-muted",
						children: ["Acht vragen uit alle vakken van dit niveau.", mix ? ` Beste score: ${mix.best}/${mix.total}.` : ""]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
						className: "size-5 shrink-0",
						"aria-hidden": "true"
					})]
				}),
				hasScores ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-6 text-sm font-semibold text-muted underline-offset-2 hover:text-ink hover:underline",
					onClick: () => {
						if (window.confirm("Voortgang op dit apparaat wissen?")) reset();
					},
					children: "Voortgang wissen"
				}) : null
			]
		}, niveau)
	});
}
//#endregion
export { Home as component };
