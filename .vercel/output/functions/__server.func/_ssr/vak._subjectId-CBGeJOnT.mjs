import { S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as lessonsFor, l as getSubject, r as Route$1 } from "./router-Cc0epd9d.mjs";
import { i as scoreKey, n as Shell, o as useProgress } from "./shell-DicXI4T8.mjs";
import { n as buttonClass } from "./button-Cnn4WBFa.mjs";
import { t as SubjectIcon } from "./subject-icon-BF-9jXdU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/vak._subjectId-CBGeJOnT.js
var import_jsx_runtime = require_jsx_runtime();
function SubjectPage() {
	const { subjectId } = Route$1.useParams();
	const { niveau: chosen } = Route$1.useSearch();
	const niveau = chosen ?? "basis";
	const subject = getSubject(subjectId);
	const lessons = subject ? lessonsFor(subject, niveau) : [];
	const scores = useProgress((state) => state.scores);
	if (!subject || lessons.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		niveau,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Missing, { niveau })
	});
	const summary = subject.summaries[niveau] ?? "";
	const proef = scores[scoreKey(niveau, subject.id, "proef")];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		niveau,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rise",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					search: { niveau },
					className: "text-sm font-semibold text-primary hover:underline",
					children: "Alle vakken"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex size-12 items-center justify-center rounded-card bg-primary-soft text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubjectIcon, {
							id: subject.id,
							className: "size-6"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-4xl leading-tight font-medium",
						children: subject.name
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-prose text-muted",
					children: summary
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-6 border-t border-line",
					children: lessons.map((lesson, index) => {
						const score = scores[scoreKey(niveau, subject.id, lesson.id)];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "border-b border-line py-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-semibold text-primary",
									children: ["Les ", index + 1]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-1 font-display text-2xl leading-tight font-medium",
									children: lesson.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 max-w-prose text-muted",
									children: lesson.intro
								}),
								lesson.example ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-3 border-l-2 border-primary pl-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold",
											children: "Voorbeeld. "
										}),
										lesson.example.q,
										" — ",
										lesson.example.a
									]
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex flex-wrap items-center gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/les/$subjectId/$lessonId",
										params: {
											subjectId: subject.id,
											lessonId: lesson.id
										},
										search: { niveau },
										className: buttonClass("primary"),
										children: "Oefenen"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-muted",
										children: [
											lesson.questions.length,
											" vragen",
											score ? ` · beste ${score.best}/${score.total}` : ""
										]
									})]
								})
							]
						}, lesson.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 rounded-card border border-line bg-surface px-4 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl font-medium",
							children: "Proeftoets"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-muted",
							children: ["Alle vragen van dit vak, door elkaar.", proef ? ` Beste score: ${proef.best}/${proef.total}.` : ""]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/les/$subjectId/$lessonId",
							params: {
								subjectId: subject.id,
								lessonId: "proef"
							},
							search: { niveau },
							className: buttonClass("surface", "mt-4"),
							children: "Start de proeftoets"
						})
					]
				})
			]
		})
	});
}
function Missing({ niveau }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-3xl font-medium",
			children: "Dit vak staat hier niet."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-muted",
			children: "Wissel van school met de knop hierboven, of ga terug naar het overzicht."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/",
			search: { niveau },
			className: buttonClass("primary", "mt-5"),
			children: "Naar de vakken"
		})
	] });
}
//#endregion
export { SubjectPage as component };
