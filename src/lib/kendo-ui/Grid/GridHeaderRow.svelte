<script lang="ts">
	import GridHeaderCell from './GridHeaderCell.svelte';

	interface Props {
		keys: string[];
		titles: string[];
		sortable?: boolean;
		columnsSort: Record<string, 'asc' | 'desc' | null>;
		onclick?: (field: string) => void;
	}

	let { keys, titles, sortable, columnsSort, onclick }: Props = $props();
</script>

<tr>
	{#each keys as key, i (key)}
		<GridHeaderCell
			value={key}
			title={titles[i]}
			colindex={i}
			sortDir={columnsSort[key]}
			{sortable}
			{onclick}
		/>
	{/each}
</tr>
