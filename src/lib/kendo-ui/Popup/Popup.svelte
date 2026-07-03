<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { portal } from './actions.js';

	interface Props {
		show?: boolean;
		positionMode?: string;
		anchor?: { getElm: () => HTMLElement | undefined };
		anchorAlign?: {
			horizontal: 'left' | 'right';
			vertical: 'top' | 'bottom';
		};
		popupAlign?: {
			horizontal: 'left' | 'right';
			vertical: 'top' | 'bottom';
		};
		onopen?: () => void;
		onclose?: () => void;
		children?: import('svelte').Snippet;
	}

	let element: HTMLDivElement | undefined = $state();

	let {
		show = $bindable(false),
		positionMode = 'absolute',
		anchor,
		anchorAlign = {
			horizontal: 'left',
			vertical: 'bottom'
		},
		popupAlign = {
			horizontal: 'left',
			vertical: 'top'
		},
		onopen,
		onclose,
		children
	}: Props = $props();

	export async function open() {
		show = true;

		await tick();

		position();

		onopen?.();
	}

	export function close() {
		show = false;

		onclose?.();
	}

	export function getElm() {
		return element;
	}

	function position() {
		const anchorElm = anchor?.getElm();
		const popupElm = getElm();

		if (!anchorElm || !popupElm) {
			return;
		}

		const anchorRect = anchorElm.getBoundingClientRect();
		const popupRect = popupElm.getBoundingClientRect();
		const scrollX = window.scrollX;
		const scrollY = window.scrollY;

		let top = (anchorAlign.vertical === 'bottom' ? anchorRect.bottom : anchorRect.top) + scrollY;
		let left = (anchorAlign.horizontal === 'right' ? anchorRect.right : anchorRect.left) + scrollX;

		if (popupAlign.vertical === 'bottom') {
			top -= popupRect.height;
		}

		if (popupAlign.horizontal === 'right') {
			left -= popupRect.width;
		}

		if (left + popupRect.width > window.innerWidth + scrollX) {
			left = Math.max(scrollX, window.innerWidth + scrollX - popupRect.width);
		}

		if (top + popupRect.height > window.innerHeight + scrollY) {
			top = Math.max(scrollY, anchorRect.top + scrollY - popupRect.height);
		}

		popupElm.style.top = `${top}px`;
		popupElm.style.left = `${left}px`;
	}

	const debounce = (func: () => void, delay: number) => {
		let timer: ReturnType<typeof setTimeout>;

		return () => {
			clearTimeout(timer);
			timer = setTimeout(func, delay);
		};
	};

	onMount(() => {
		const handleResize = debounce(position, 1000 / 60);

		window.addEventListener('resize', handleResize);

		return () => {
			window.removeEventListener('resize', handleResize);
		};
	});
</script>

{#if show}
	<div
		use:portal={'body'}
		bind:this={element}
		class="k-animation-container"
		style="position: {positionMode}; z-index: 3000;"
	>
		<div class="k-popup k-popup-content">
			{@render children?.()}
		</div>
	</div>
{/if}
