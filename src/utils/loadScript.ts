// Idempotently appends an external script tag and resolves once it has loaded.
// Re-uses an existing tag for the same src so repeated calls never double-load.
export function loadScript(src: string): Promise<void> {
	return new Promise((resolve, reject) => {
		let script = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
		if (script?.dataset.loaded === 'true') {
			resolve();
			return;
		}
		if (!script) {
			script = document.createElement('script');
			script.src = src;
			script.async = true;
			document.head.appendChild(script);
		}
		script.addEventListener('load', () => {
			if (script) script.dataset.loaded = 'true';
			resolve();
		});
		script.addEventListener('error', () => reject(new Error(`Failed to load script: ${src}`)));
	});
}
