import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { a as apiFetchBlob, t as ApiError } from "./client-CU6z9Orn.mjs";
import { Pt as FileExclamationPoint, st as LoaderCircle } from "../_libs/lucide-react.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/file-preview-BHsLAdDS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MIME_BY_EXTENSION = {
	pdf: "application/pdf",
	png: "image/png",
	jpg: "image/jpeg",
	jpeg: "image/jpeg",
	gif: "image/gif",
	webp: "image/webp",
	svg: "image/svg+xml",
	txt: "text/plain"
};
function previewType(blob, originalName) {
	if (blob.type && blob.type !== "application/octet-stream") return blob.type;
	return MIME_BY_EXTENSION[originalName.split(".").pop()?.toLowerCase() ?? ""] ?? blob.type;
}
function formatBytes(bytes) {
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
	return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
var formatDate = (v) => v ? new Date(v).toLocaleString() : "-";
/** Fetch a protected file with the bearer token and expose it as an object URL. */
function useProtectedFile(url, originalName) {
	const [file, setFile] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setFile(null);
		setError(null);
		if (!url) return;
		const controller = new AbortController();
		let objectUrl = null;
		apiFetchBlob(url, controller.signal).then((blob) => {
			const type = previewType(blob, originalName);
			const typed = type === blob.type ? blob : new Blob([blob], { type });
			objectUrl = URL.createObjectURL(typed);
			setFile({
				url: objectUrl,
				type,
				size: blob.size
			});
		}).catch((err) => {
			if (controller.signal.aborted) return;
			setError(err instanceof ApiError && err.code !== "network_error" ? err.message : "The file could not be downloaded. Close and reopen it to try again.");
		});
		return () => {
			controller.abort();
			if (objectUrl) URL.revokeObjectURL(objectUrl);
		};
	}, [url, originalName]);
	return {
		file,
		error
	};
}
function Preview({ file, error, hasUrl, name }) {
	if (!hasUrl) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Placeholder, {
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileExclamationPoint, { className: "size-6" }),
		children: "No file was uploaded for this document."
	});
	if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Placeholder, {
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileExclamationPoint, { className: "size-6" }),
		children: error
	});
	if (!file) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Placeholder, {
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-6 animate-spin" }),
		children: "Loading document…"
	});
	if (file.type.startsWith("image/")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex h-full items-center justify-center overflow-auto bg-muted p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: file.url,
			alt: name,
			className: "max-h-full max-w-full object-contain"
		})
	});
	if (file.type === "application/pdf" || file.type.startsWith("text/")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
		src: file.url,
		title: name,
		className: "h-full w-full bg-white"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Placeholder, {
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileExclamationPoint, { className: "size-6" }),
		children: [
			"This file type (",
			file.type || "unknown",
			") can't be previewed here. Download it to read it."
		]
	});
}
function Placeholder({ icon, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col items-center justify-center gap-2 bg-muted p-6 text-center text-sm text-muted-foreground",
		children: [icon, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children })]
	});
}
//#endregion
export { useProtectedFile as i, formatBytes as n, formatDate as r, Preview as t };
