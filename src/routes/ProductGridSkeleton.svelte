<script lang="ts">
	const skeletonRows = Array.from({ length: 8 }, (_, index) => index);
</script>

<div class="k-grid k-grid-md k-grid-display-block h-137.5" aria-label="Loading product grid">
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
