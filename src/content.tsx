import type { PlasmoCSConfig } from "plasmo";
import { createRoot } from "react-dom/client";
import "./style.css";

export const config: PlasmoCSConfig = {
	matches: ["<all_urls>"],
};

window.addEventListener("keydown", async (e) => {
	if (e.key === "Escape") {
		closeToast();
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
	closeToast();
});

function showToast(message: string) {
	// 既存トーストを削除
	closeToast();

	const toastRoot = document.createElement("div");
	toastRoot.id = "plasmo-toast";
	document.body.appendChild(toastRoot);

	const timeoutId = setTimeout(() => {
		closeToast();
	}, 3000);

	const root = createRoot(toastRoot);
	root.render(
		<div
			id={timeoutId.toString()}
			className="animate-slide-in-top fixed top-5 right-5 bg-white/80 text-black px-3 py-2 rounded-lg z-[999999] text-sm pointer-events-auto shadow-xl flex items-center gap-2 max-w-[400px] whitespace-pre-line"
		>
			{message}
		</div>,
	);

	toastRoot.dataset.timeoutId = timeoutId.toString();
}

function closeToast() {
	const toastRoots = document.querySelectorAll("#plasmo-toast");
	toastRoots.forEach((toastRoot) => {
		const toastEl = toastRoot.firstElementChild;
		if (!(toastEl && toastRoot instanceof HTMLElement)) return;

		const timeoutId = toastRoot.dataset.timeoutId;
		if (timeoutId) clearTimeout(Number(timeoutId));

		toastEl.classList.remove("animate-slide-in-top");
		toastEl.classList.add("animate-slide-out-top");

		setTimeout(() => {
			toastRoot.remove();
		}, 300);
	});
}
