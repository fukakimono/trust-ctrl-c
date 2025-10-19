import type { PlasmoCSConfig } from "plasmo";
import { createRoot } from "react-dom/client";
import "./style.css";

export const config: PlasmoCSConfig = {
	matches: ["<all_urls>"],
};

window.addEventListener("keydown", async (e) => {
	if (e.key === "Escape") {
		document.getElementById("plasmo-toast").remove();
		return;
	}
	if ((e.ctrlKey || e.metaKey) && e.key === "c") {
		try {
			const text = await navigator.clipboard.readText();
			showToast(text ? `✅ You copied\n ${text}` : "Empty");
		} catch {
			showToast("❌ Failed to read clipboard");
		}
	}
});
window.addEventListener("click", () => {
	document.getElementById("plasmo-toast")?.remove();
});

function showToast(message: string) {
	// 既存トーストがあれば削除
	const prev = document.getElementById("plasmo-toast");
	if (prev) prev.remove();

	const toastRoot = document.createElement("div");
	toastRoot.id = "plasmo-toast";
	document.body.appendChild(toastRoot);

	const root = createRoot(toastRoot);
	root.render(
		<div className="animate-slide-in-top fixed top-5 right-5 bg-white/80 text-black px-3 py-2 rounded-lg z-[999999] text-sm pointer-events-auto shadow-xl flex items-center gap-2 max-w-[400px] whitespace-pre-line">
			{message}
		</div>,
	);

	setTimeout(() => {
		root.unmount();
		toastRoot.remove();
	}, 3000);
}
