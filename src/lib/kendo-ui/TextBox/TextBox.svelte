<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		placeholder?: string;
		value?: string | Date | null;
		class?: string;
		oninput?: (event: Event) => void;
		onchange?: (event: Event) => void;
		children?: Snippet;
	}

	let {
		placeholder,
		value = $bindable<string | Date | null | undefined>(undefined),
		class: className = '',
		oninput,
		onchange,
		children
	}: Props = $props();

	let element: HTMLSpanElement;
	export function getElm() {
		return element;
	}
</script>

<span bind:this={element} class="k-input {className} k-input-solid k-input-md k-rounded-md">
	<input class="k-input-inner" {placeholder} bind:value {onchange} {oninput} />
	{@render children?.()}
</span>
