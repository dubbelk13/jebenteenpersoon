import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Leaf, d as Calculator, f as BookOpen, l as Globe, n as SpellCheck, o as Languages, p as Atom, r as Sigma, s as Landmark, u as FlaskConical } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/subject-icon-BF-9jXdU.js
var import_jsx_runtime = require_jsx_runtime();
var ICONS = {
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
	natuurkunde: Atom
};
function SubjectIcon({ id, className }) {
	const Icon = ICONS[id] ?? BookOpen;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
		className,
		"aria-hidden": "true"
	});
}
//#endregion
export { SubjectIcon as t };
