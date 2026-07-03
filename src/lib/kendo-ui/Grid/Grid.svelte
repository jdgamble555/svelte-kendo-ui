<script lang="ts">
	import { onMount } from 'svelte';
	import Pager from '../Pager/Pager.svelte';
	import Loader from '../Loader/Loader.svelte';
	import GridHeaderRow from './GridHeaderRow.svelte';
	import GridCol from './GridCol.svelte';
	import GridFilterCell from './GridFilterCell.svelte';

	import { orderBy, filterBy } from '@progress/kendo-data-query';

	import { issues } from './issues.js';

	type GridItem = Record<string, unknown>;
	type SortDirection = 'asc' | 'desc';
	type SortExpression = { field: string; dir: SortDirection };
	type FilterExpression = {
		logic: 'and';
		filters: { field: string; value: unknown; operator: string }[];
	};
	type Column =
		| string
		| {
				field: string;
				title?: string;
				width?: number;
		  };
	type ModelField = string | { field: string; type?: string };
	type FilterDetail = {
		value: string | Date | null | undefined;
		key: string;
	};

	interface Props {
		data?: GridItem[];
		columns?: Column[];
		sortable?: boolean;
		pageSize?: number;
		readUrl?: string | null;
		modelFields?: ModelField[];
		cell?: import('svelte').Snippet<[{ value: unknown; key: string; colindex: number }]>;
	}

	let {
		data = $bindable([]),
		columns = $bindable([]),
		sortable = false,
		pageSize = 20,
		readUrl = null,
		modelFields = [],
		cell
	}: Props = $props();

	let skip = $state(0);
	let take = $derived(Number(pageSize));
	let currentPage = $state(1);
	let sortExpression: SortExpression[] = $state([]);
	let columnsSort: Record<string, SortDirection | null> = $state({});
	let keys: string[] = $state([]);
	let titles: string[] = $state([]);
	let items: GridItem[] = $state([]);
	let filterExpression: FilterExpression = $state({
		logic: 'and',
		filters: []
	});

	function populateColumns() {
		keys = [];
		titles = [];
		columnsSort = {};

		if (columns.length === 0 && data.length !== 0) {
			let item = data[0];
			let localColumns: string[] = [];

			for (const property in item) {
				localColumns.push(property as string);
			}

			columns = localColumns as Column[];
		}

		columns.forEach((c) => {
			if (typeof c === 'string' || c instanceof String) {
				keys.push(String(c));
				titles.push(String(c));
			} else {
				if (c.title) {
					titles.push(c.title);
				} else {
					titles.push(c.field);
				}

				keys.push(c.field);
			}
		});

		keys.forEach((key) => {
			columnsSort[key] = null;
		});
	}

	function dataOperation() {
		let sortLength = sortExpression.length;

		items = filterBy(data, filterExpression);

		if (sortLength) {
			sortExpression.forEach((exp) => {
				items = orderBy(items, [exp]);
			});
		}

		items = items.slice(skip, take + skip);
	}

	function filterString(detail: FilterDetail) {
		let field = detail.key,
			value = detail.value,
			filters = filterExpression.filters;

		filters = filters.filter((f) => f.field !== field);

		if (value) {
			filters.push({
				field,
				value,
				operator: 'contains'
			});
		}

		filterExpression.filters = filters;

		dataOperation();
	}

	function filterDate(detail: FilterDetail) {
		let field = detail.key,
			value = detail.value,
			filters = filterExpression.filters,
			next: Date;

		filters = filters.filter((f) => f.field !== field);

		if (value instanceof Date) {
			next = new Date(value.getFullYear(), value.getMonth(), value.getDate() + 1);

			filters.push({
				field,
				value,
				operator: 'gt'
			});

			filters.push({
				field,
				value: next,
				operator: 'lt'
			});
		}

		filterExpression.filters = filters;

		dataOperation();
	}

	function sort(field: string) {
		let hasField = false;

		if (columnsSort[field] === 'asc') {
			columnsSort[field] = 'desc';
		} else if (columnsSort[field] === 'desc') {
			columnsSort[field] = null;
		} else {
			columnsSort[field] = 'asc';
		}

		if (!columnsSort[field]) {
			sortExpression = sortExpression.filter((exp) => exp.field !== field);
		} else {
			const dir = columnsSort[field];

			if (!dir) {
				return;
			}

			sortExpression = sortExpression.map((exp) => {
				if (exp.field === field) {
					hasField = true;

					return { ...exp, dir };
				}

				return exp;
			});

			if (!hasField) {
				sortExpression.push({
					field: field,
					dir
				});
			}
		}

		dataOperation();
	}

	function pageChange(eventData: { page: number }) {
		currentPage = eventData.page;
		skip = (currentPage - 1) * take;

		dataOperation();
	}

	function remoteToLocal(d: GridItem[]) {
		data = d;
		populateColumns();
		itemsByModelFields();
		dataOperation();
	}

	function read() {
		if (!readUrl) {
			return;
		}

		let myRequest = new Request(readUrl);

		fetch(myRequest)
			.then((response) => {
				if (!response.ok) {
					remoteToLocal(issues);

					throw new Error(`HTTP error! Status: ${response.status}`);
				}

				return response.json();
			})
			.then(remoteToLocal)
			.catch((err) => {
				remoteToLocal(issues);

				throw new Error(`HTTP error! Error: ${err.message}`);
			});
	}

	function itemsByModelFields() {
		if (modelFields.length) {
			data = data.map((el: GridItem) => {
				let item: GridItem = {};

				modelFields.forEach((col: ModelField) => {
					if (typeof col === 'string') {
						item[col] = el[col];
					} else if (col.field && col.type === 'date') {
						item[col.field] = new Date(el[col.field] as string);
					} else {
						item[col.field] = el[col.field];
					}
				});

				return item;
			});
		}
	}

	onMount(() => {
		if (readUrl) {
			read();
		} else {
			populateColumns();
			itemsByModelFields();
			dataOperation();
		}
	});
</script>

<div class="k-grid">
	<div class="k-grid-header">
		<div class="k-grid-header-wrap">
			<table role="grid">
				<colgroup>
				{#each columns as col (typeof col === 'string' ? col : col.field)}
					<GridCol width={typeof col === 'string' ? undefined : col.width} />
				{/each}
			</colgroup>
			<thead>
				<GridHeaderRow {titles} {keys} onclick={sort} {columnsSort} {sortable} />
				<tr class="k-filter-row">
					{#each keys as key (key)}
						<GridFilterCell
							{key}
							{data}
							onfilterString={filterString}
							onfilterDate={filterDate}
						/>
					{/each}
				</tr>
			</thead>
			</table>
		</div>
	</div>

	<div class="k-grid-container" style="height:500px">
		{#if !items.length}
			<Loader />
		{/if}
		<div class="k-grid-content">
			<table
				role="grid"
				class="k-grid-table"
				aria-rowcount={data.length}
				aria-colcount={keys.length}
			>
				<colgroup>
				{#each columns as col (typeof col === 'string' ? col : col.field)}
					<GridCol width={typeof col === 'string' ? undefined : col.width} />
				{/each}
			</colgroup>
			<tbody>
				{#if items.length}
					{#each items as item, i (item)}
						<tr class={i % 2 === 0 ? 'k-master-row' : 'k-master-row k-alt'} aria-rowindex={i}>
							{#each keys as key, colindex (key)}
								<td aria-colindex={colindex}>
									{#if cell}{@render cell({ value: item[key], key, colindex })}{:else}
											{item[key]}
										{/if}
									</td>
								{/each}
							</tr>
						{/each}
					{/if}
				</tbody>
			</table>
		</div>
	</div>

	<Pager {pageSize} total={data.length} {currentPage} onpageChange={pageChange} />
</div>
