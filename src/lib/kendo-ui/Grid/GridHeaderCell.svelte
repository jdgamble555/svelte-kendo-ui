<script lang="ts">
	interface Props {
		value: string;
		title: string;
		colindex: number;
		sortable?: boolean;
		sortDir?: 'asc' | 'desc' | null;
		onclick?: (field: string) => void;
	}

	let { value, title, colindex, sortable, sortDir, onclick }: Props = $props();
</script>

<th class="k-header k-sorted" aria-colindex={colindex} onclick={() => onclick?.(value)}>
	{#if sortable}
		<span class="k-cell-inner">
			<span class="k-link">
				<span class="k-column-title">
					{title}
				</span>
				{#if sortDir === 'asc'}
					<span class="k-icon k-i-sort-asc-sm"></span>
				{:else if sortDir === 'desc'}
					<span class="k-icon k-i-sort-desc-sm"></span>
				{/if}
			</span>
		</span>
	{:else}
		{title}
	{/if}
</th>
