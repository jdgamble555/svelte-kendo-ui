<script lang="ts">
	import * as BtnOptions from './options';
	import type { Snippet } from 'svelte';

	interface Props {
		icon?: string;
		size?: string;
		rounded?: string;
		shape?: string;
		fillMode?: string;
		themeColor?: string;
		class?: string;
		onclick?: (event: MouseEvent) => void;
		children?: Snippet;
	}

	let {
		icon,
		size = BtnOptions.Size.Medium,
		rounded = BtnOptions.Rounded.Medium,
		shape = BtnOptions.Shape.Rectangle,
		fillMode = BtnOptions.FillMode.Solid,
		themeColor = BtnOptions.ThemeColor.Base,
		class: className = '',
		onclick,
		children
	}: Props = $props();

	let element: HTMLButtonElement;

	export function getElm() {
		return element;
	}
</script>

<button
	bind:this={element}
	type="button"
	class:k-icon-button={Boolean(!children) && Boolean(icon)}
	class="k-button {size} {rounded} {shape} {fillMode} {BtnOptions.getThemeColorClass(
		fillMode,
		themeColor
	)} {className}"
	{onclick}
>
	{#if icon}
		<span class="k-button-icon k-icon k-i-{icon}"></span>
	{/if}
	{#if children}
		<span class="k-button-text">{@render children()}</span>
	{/if}
</button>
