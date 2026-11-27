import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as isCorrect } from "./router-Cc0epd9d.mjs";
import { o as useProgress, r as cn } from "./shell-DicXI4T8.mjs";
import { t as Button } from "./button-Cnn4WBFa.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/practice-DeBi_WAk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function verdict(correct, total) {
	const ratio = total === 0 ? 0 : correct / total;
	if (ratio === 1) return "Alles goed. Dit zit stevig.";
	if (ratio >= .75) return "Bijna rond. Kijk de missers nog een keer na.";
	if (ratio >= .5) return "Je bent op weg. Oefen deze les nog een keer.";
	return "Lastig, en dat mag. Lees de uitleg en probeer opnieuw.";
}
function Practice({ kicker, title, intro, example, questions, storageKey, back, onAgain }) {
	const record = useProgress((state) => state.record);
	const [index, setIndex] = (0, import_react.useState)(0);
	const [value, setValue] = (0, import_react.useState)("");
	const [picked, setPicked] = (0, import_react.useState)(null);
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [hintOn, setHintOn] = (0, import_react.useState)(false);
	const [correctCount, setCorrectCount] = (0, import_react.useState)(0);
	const [misses, setMisses] = (0, import_react.useState)([]);
	const [finished, setFinished] = (0, import_react.useState)(false);
	const question = questions[index];
	if (!question && !finished) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rise",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Deze les heeft nog geen vragen." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: back
		})]
	});
	if (finished) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rise",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold tracking-wide text-primary uppercase",
				children: kicker
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-1 font-display text-4xl leading-tight font-medium",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 font-display text-6xl leading-none font-medium text-primary",
				children: [correctCount, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-3xl text-muted",
					children: ["/", questions.length]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-prose text-lg",
				children: verdict(correctCount, questions.length)
			}),
			misses.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 divide-y divide-line border-y border-line",
				children: misses.map((miss) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: miss.prompt }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-primary",
						children: ["Antwoord: ", miss.answer]
					})]
				}, miss.prompt))
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: onAgain,
					children: "Nog een keer"
				}), back]
			})
		]
	});
	const current = question;
	function check() {
		if (status !== "idle") return;
		const raw = current.choices ? picked ?? "" : value;
		if (!raw.trim()) return;
		const ok = isCorrect(current, raw);
		setStatus(ok ? "right" : "wrong");
		if (ok) {
			setCorrectCount((count) => count + 1);
			return;
		}
		setMisses((list) => [...list, {
			prompt: current.prompt,
			answer: current.answers[0] ?? ""
		}]);
	}
	function next() {
		if (index + 1 >= questions.length) {
			record(storageKey, correctCount, questions.length);
			setFinished(true);
			return;
		}
		setIndex((currentIndex) => currentIndex + 1);
		setValue("");
		setPicked(null);
		setStatus("idle");
		setHintOn(false);
	}
	const step = index + 1;
	const width = Math.round(step / questions.length * 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-baseline justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold tracking-wide text-primary uppercase",
				children: kicker
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					"Vraag ",
					step,
					" van ",
					questions.length
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-1 font-display text-3xl leading-tight font-medium",
			children: title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 h-1.5 overflow-hidden rounded-full bg-line",
			"aria-hidden": "true",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-full bg-primary",
				style: { width: `${width}%` }
			})
		}),
		(intro || example) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
			className: "mt-4 rounded-card border border-line bg-surface px-4 py-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
					className: "font-semibold",
					children: "Uitleg bij deze les"
				}),
				intro ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-muted",
					children: intro
				}) : null,
				example ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold",
							children: "Voorbeeld. "
						}),
						example.q,
						" — ",
						example.a
					]
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "mt-6",
			onSubmit: (event) => {
				event.preventDefault();
				if (status === "idle") check();
				else next();
			},
			children: [
				current.tag ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-accent",
					children: current.tag
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 font-display text-2xl leading-snug font-medium",
					children: current.prompt
				}),
				current.choices ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid gap-2",
					role: "group",
					"aria-label": "Antwoorden",
					children: current.choices.map((choice) => {
						const selected = picked === choice;
						const show = status !== "idle";
						const choiceRight = isCorrect(current, choice);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: status !== "idle",
							onClick: () => setPicked(choice),
							"aria-pressed": selected,
							className: cn("min-h-12 rounded-card border px-4 py-3 text-left text-base transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-default", !show && selected && "border-primary bg-primary-soft", !show && !selected && "border-line bg-surface hover:border-ink", show && choiceRight && "border-primary bg-primary-soft", show && selected && !choiceRight && "border-accent bg-accent-soft", show && !selected && !choiceRight && "border-line bg-surface opacity-70"),
							children: choice
						}, choice);
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-4 block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Jouw antwoord"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value,
						onChange: (event) => setValue(event.target.value),
						disabled: status !== "idle",
						autoComplete: "off",
						autoCapitalize: "off",
						autoCorrect: "off",
						spellCheck: false,
						className: "w-full rounded-card border border-line bg-surface px-4 py-3 font-display text-2xl text-ink outline-none focus:border-primary disabled:opacity-80"
					})]
				}),
				current.hint && status === "idle" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "text-sm font-semibold text-primary underline-offset-2 hover:underline",
						onClick: () => setHintOn((open) => !open),
						children: hintOn ? "Verberg hint" : "Hint"
					}), hintOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-muted",
						children: current.hint
					}) : null]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4",
					"aria-live": "polite",
					children: status !== "idle" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("rounded-card border px-4 py-3", status === "right" ? "border-primary bg-primary-soft" : "border-accent bg-accent-soft"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: status === "right" ? "Goed." : "Nog niet."
							}),
							status === "wrong" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1",
								children: [
									"Het antwoord is ",
									current.answers[0],
									"."
								]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1",
								children: current.explanation
							})
						]
					}) : null
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-wrap gap-3",
					children: [status === "idle" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: current.choices ? !picked : !value.trim(),
						children: "Controleer"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						children: index + 1 === questions.length ? "Bekijk resultaat" : "Volgende vraag"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "self-center",
						children: back
					})]
				})
			]
		})
	] });
}
//#endregion
export { Practice as t };
