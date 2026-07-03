<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { resolve } from '$app/paths';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<main class="flex flex-col min-h-screen items-center justify-center bg-gray-100 p-6">
	{@render children()}
	<nav class="flex gap-4 p-4 bg-gray-100 justify-center">
		<a href={resolve('/')}>jQuery Component</a>
		<a href={resolve('/custom')}>Custom Component</a>
	</nav>
</main>
