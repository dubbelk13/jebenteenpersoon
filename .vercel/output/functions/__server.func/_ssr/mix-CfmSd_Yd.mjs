import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Route$2, s as drawMix } from "./router-Cc0epd9d.mjs";
import { n as Shell } from "./shell-DicXI4T8.mjs";
import { n as buttonClass, t as Button } from "./button-Cnn4WBFa.mjs";
import { t as Practice } from "./practice-DeBi_WAk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mix-CfmSd_Yd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MixPage() {
	const { niveau: chosen } = Route$2.useSearch();
	const niveau = chosen ?? "basis";
	const [round, setRound] = (0, import_react.useState)(0);
	const [questions, setQuestions] = (0, import_react.useState)(null);
	const back = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/",
		search: { niveau },
		className: buttonClass("ghost", "px-3"),
		children: "Alle vakken"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		niveau,
		children: questions ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Practice, {
			kicker: "Door elkaar",
			title: "Acht vragen",
			intro: "Elke vraag komt uit een ander vak van dit niveau. Lees de uitleg als je het mis hebt.",
			questions,
			storageKey: `mix:${niveau}`,
			back,
			onAgain: () => {
				setQuestions(drawMix(niveau));
				setRound((value) => value + 1);
			}
		}, `${round}:${questions.map((item) => item.id).join("-")}`) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rise",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					search: { niveau },
					className: "text-sm font-semibold text-primary hover:underline",
					children: "Alle vakken"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 font-display text-4xl leading-tight font-medium",
					children: "Door elkaar"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-prose text-muted",
					children: "Acht vragen, verspreid over de vakken van dit niveau. Handig als je niet één les wilt, maar gewoon wilt oefenen."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-6",
					onClick: () => setQuestions(drawMix(niveau)),
					children: "Start"
				})
			]
		})
	});
}
//#endregion
export { MixPage as component };
