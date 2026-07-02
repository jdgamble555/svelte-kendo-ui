/// <reference types="@progress/kendo-ui" />

declare module '@progress/kendo-ui' {
	export {};
}

declare module '@progress/kendo-ui/kendo.all.js' {
	export {};
}

declare global {
	interface Window {
		jQuery: JQueryStatic;
		$: JQueryStatic;
	}
}

export {};
