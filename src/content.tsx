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
			showToast(text ? `✅ You copied: ${text}` : "Empty");
		} catch {
			showToast("❌ Failed to read clipboard");
		}
	}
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
		<div className="fixed top-5 right-5 bg-white/80 text-black px-3 py-2 rounded-lg z-[999999] text-sm pointer-events-auto shadow-xl flex items-center gap-2 min-w-[180px] max-w-[400px]">
			<span className="flex-1">{message}</span>
			<button
				type="button"
				className="rounded-full cursor-pointer bg-gray-200 hover:bg-gray-300 w-6 h-6 flex items-center justify-center"
				aria-label="閉じる"
				onClick={() => {
					root.unmount();
					toastRoot.remove();
				}}
			>
				×
			</button>
		</div>,
	);

	setTimeout(() => {
		root.unmount();
		toastRoot.remove();
	}, 3000);
}
