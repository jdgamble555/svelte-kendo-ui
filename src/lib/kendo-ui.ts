export async function loadKendoUi() {
	// @ts-expect-error Kendo UI exposes this runtime entry but ships global-only typings.
	await import('@progress/kendo-ui/kendo.all.js');
}
