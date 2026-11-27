import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as getLesson, f as proefQuestions, l as getSubject, n as Route } from "./router-Cc0epd9d.mjs";
import { i as scoreKey, n as Shell } from "./shell-DicXI4T8.mjs";
import { n as buttonClass } from "./button-Cnn4WBFa.mjs";
import { t as Practice } from "./practice-DeBi_WAk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/les._subjectId._lessonId-DSN9kI0e.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LessonPage() {
	const { subjectId, lessonId } = Route.useParams();
	const { niveau: chosen } = Route.useSearch();
	const niveau = chosen ?? "basis";
	const [run, setRun] = (0, import_react.useState)(0);
	const subject = getSubject(subjectId);
	if (!subject) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		niveau,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl font-medium",
				children: "Deze les bestaat niet."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted",
				children: "Kies een ander niveau, of ga terug naar de vakken."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				search: { niveau },
				className: buttonClass("primary", "mt-5"),
				children: "Naar de vakken"
			})
		]
	});
	const lesson = lessonId !== "proef" ? getLesson(subject, niveau, lessonId) : null;
	const proef = lessonId === "proef" ? proefQuestions(subject, niveau) : null;
	if (lessonId === "proef" ? !proef?.length : !lesson) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		niveau,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl font-medium",
				children: "Deze les bestaat niet."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted",
				children: "Dit onderwerp hoort niet bij dit niveau. Wissel van school, of kies een andere les."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/vak/$subjectId",
				params: { subjectId: subject.id },
				search: { niveau },
				className: buttonClass("primary", "mt-5"),
				children: ["Naar ", subject.name]
			})
		]
	});
	const questions = lesson ? lesson.questions : proef ?? [];
	const back = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/vak/$subjectId",
		params: { subjectId: subject.id },
		search: { niveau },
		className: buttonClass("ghost", "px-3"),
		children: "Terug"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		niveau,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Practice, {
			kicker: subject.name,
			title: lesson ? lesson.title : "Proeftoets",
			intro: lesson ? lesson.intro : subject.summaries[niveau],
			example: lesson?.example,
			questions,
			storageKey: scoreKey(niveau, subject.id, lesson ? lesson.id : "proef"),
			back,
			onAgain: () => setRun((value) => value + 1)
		}, run)
	});
}
//#endregion
export { LessonPage as component };
