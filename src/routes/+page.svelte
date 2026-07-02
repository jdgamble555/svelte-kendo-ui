<script lang="ts">
	import { loadKendoUi } from '$lib/kendo-ui';
	import { onMount, tick } from 'svelte';

	let gridEl = $state<HTMLDivElement>();
	let isGridLoading = $state(true);

	const products = [
		{ ProductName: 'Chai', UnitPrice: 18, UnitsInStock: 39, Discontinued: false },
		{ ProductName: 'Chang', UnitPrice: 19, UnitsInStock: 17, Discontinued: false },
		{ ProductName: 'Aniseed Syrup', UnitPrice: 10, UnitsInStock: 13, Discontinued: false }
	];
	const skeletonRows = [0, 1, 2, 3, 4, 5, 6, 7];

	onMount(() => {
		let jquery: JQueryStatic | undefined;
		let isMounted = true;

		async function loadGrid() {
			const jqueryModule = await import('jquery');

			jquery = jqueryModule.default;

			window.jQuery = jquery;
			window.$ = jquery;

			await loadKendoUi();

			if (!isMounted) {
				return;
			}

			isGridLoading = false;
			await tick();

			if (!gridEl) {
				return;
			}

			jquery(gridEl).kendoGrid({
				dataSource: {
					data: products,
					schema: {
						model: {
							fields: {
								ProductName: { type: 'string' },
								UnitPrice: { type: 'number' },
								UnitsInStock: { type: 'number' },
								Discontinued: { type: 'boolean' }
							}
						}
					},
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
					{
						field: 'UnitPrice',
						title: 'Unit Price',
						format: '{0:c}',
						width: '130px'
					},
					{
						field: 'UnitsInStock',
						title: 'Units In Stock',
						width: '130px'
					},
					{
						field: 'Discontinued',
						width: '130px'
					}
				]
			});
		}

		loadGrid();

		return () => {
			isMounted = false;

			if (!jquery || !gridEl) {
				return;
			}

			const grid = jquery(gridEl).data('kendoGrid');

			grid?.destroy();
			jquery(gridEl).empty();
		};
	});
</script>

<main class="flex min-h-screen items-center justify-center bg-gray-100 p-6">
	<section class="w-full max-w-5xl overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
		{#if isGridLoading}
			<div
				class="k-grid k-grid-md k-grid-display-block h-137.5"
				aria-label="Loading product grid"
			>
				<div class="k-grid-header">
					<div class="k-grid-header-wrap">
						<table class="k-grid-header-table k-table k-table-md">
							<colgroup>
								<col />
								<col class="w-32.5" />
								<col class="w-32.5" />
								<col class="w-32.5" />
							</colgroup>
							<thead class="k-table-thead">
								<tr class="k-table-row">
									<th class="k-header k-table-th" scope="col">
										<span class="k-cell-inner">
											<span class="k-link">
												<span class="k-column-title">ProductName</span>
											</span>
										</span>
									</th>
									<th class="k-header k-table-th" scope="col">
										<span class="k-cell-inner">
											<span class="k-link">
												<span class="k-column-title">Unit Price</span>
											</span>
										</span>
									</th>
									<th class="k-header k-table-th" scope="col">
										<span class="k-cell-inner">
											<span class="k-link">
												<span class="k-column-title">Units In Stock</span>
											</span>
										</span>
									</th>
									<th class="k-header k-table-th" scope="col">
										<span class="k-cell-inner">
											<span class="k-link">
												<span class="k-column-title">Discontinued</span>
											</span>
										</span>
									</th>
								</tr>
							</thead>
						</table>
					</div>
				</div>

				<div class="k-grid-container">
					<div class="k-grid-content k-auto-scrollable">
						<table class="k-grid-table k-table k-table-md">
							<colgroup>
								<col />
								<col class="w-32.5" />
								<col class="w-32.5" />
								<col class="w-32.5" />
							</colgroup>
							<tbody class="k-table-tbody">
								{#each skeletonRows as row (row)}
									<tr class="k-table-row">
										<td class="k-table-td">
											<span class="block h-4 w-64 max-w-full animate-pulse rounded bg-gray-300 text-transparent">
												Loading product
											</span>
										</td>
										<td class="k-table-td">
											<span class="block h-4 w-24 animate-pulse rounded bg-gray-300 text-transparent">
												0.00
											</span>
										</td>
										<td class="k-table-td">
											<span class="block h-4 w-24 animate-pulse rounded bg-gray-300 text-transparent">
												000
											</span>
										</td>
										<td class="k-table-td">
											<span class="block h-4 w-20 animate-pulse rounded bg-gray-300 text-transparent">
												False
											</span>
										</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		{:else}
			<div bind:this={gridEl}></div>
		{/if}
	</section>
</main>
