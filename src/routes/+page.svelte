<script lang="ts">
	import { loadKendoUi } from '$lib/kendo-ui';
	import { onMount, tick } from 'svelte';
	import ProductGridSkeleton from './ProductGridSkeleton.svelte';

	let gridEl = $state<HTMLDivElement>();
	let isGridLoading = $state(true);

	const products = [
		{ ProductName: 'Chai', UnitPrice: 18, UnitsInStock: 39, Discontinued: false },
		{ ProductName: 'Chang', UnitPrice: 19, UnitsInStock: 17, Discontinued: false },
		{ ProductName: 'Aniseed Syrup', UnitPrice: 10, UnitsInStock: 13, Discontinued: false }
	];

	onMount(() => {
		let mounted = true;
		let jquery: JQueryStatic | undefined;

		(async () => {
			const jqueryModule = await import('jquery');

			jquery = jqueryModule.default;

			window.jQuery = jquery;
			window.$ = jquery;

			await loadKendoUi();

			if (!mounted) return;

			isGridLoading = false;
			await tick();

			if (!mounted || !gridEl) return;

			jquery(gridEl).kendoGrid({
				dataSource: {
					data: products,
					pageSize: 20
				},
				height: 550,
				scrollable: true,
				sortable: true,
				filterable: true,
				pageable: {
					input: true,
					numeric: false
				},
				columns: [
					{ field: 'ProductName' },
					{ field: 'UnitPrice', title: 'Unit Price', format: '{0:c}', width: 130 },
					{ field: 'UnitsInStock', title: 'Units In Stock', width: 130 },
					{ field: 'Discontinued', width: 130 }
				]
			});
		})();

		return () => {
			mounted = false;

			if (!jquery || !gridEl) return;

			jquery(gridEl).data('kendoGrid')?.destroy();
			jquery(gridEl).empty();
		};
	});
</script>

<main class="flex min-h-screen items-center justify-center bg-gray-100 p-6">
	<section class="w-full max-w-5xl overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
		{#if isGridLoading}
			<ProductGridSkeleton />
		{:else}
			<div bind:this={gridEl}></div>
		{/if}
	</section>
</main>
