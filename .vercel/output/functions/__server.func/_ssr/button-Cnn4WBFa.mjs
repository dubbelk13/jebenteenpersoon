import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as cn } from "./shell-DicXI4T8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/button-Cnn4WBFa.js
var import_jsx_runtime = require_jsx_runtime();
var variants = {
	primary: "bg-primary text-primary-fg hover:bg-ink focus-visible:outline-primary",
	surface: "border border-line bg-surface text-ink hover:border-ink focus-visible:outline-primary",
	ghost: "text-ink hover:bg-primary-soft focus-visible:outline-primary"
};
function buttonClass(variant = "primary", className) {
	return cn("inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-base font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2", variants[variant], className);
}
function Button({ variant = "primary", className, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: buttonClass(variant, className),
		...props
	});
}
//#endregion
export { buttonClass as n, Button as t };
