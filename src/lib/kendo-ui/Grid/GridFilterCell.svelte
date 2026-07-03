<script lang="ts">
	import DatePicker from '../DatePicker/DatePicker.svelte';
	import TextBox from '../TextBox/TextBox.svelte';

	interface FilterDetail {
		value: string | Date | null | undefined;
		key: string;
	}

	interface Props {
		key: string;
		data: Record<string, unknown>[];
		value?: string | Date | null | undefined;
		onfilterString?: (detail: FilterDetail) => void;
		onfilterDate?: (detail: FilterDetail) => void;
	}

	let {
		key,
		data,
		value = $bindable<string | Date | null | undefined>(undefined),
		onfilterString,
		onfilterDate
	}: Props = $props();

	let vals = $derived(data.map((item) => item[key]));
	let firstVal = $derived(vals[0] ? vals[0] : null);

	function filterString() {
		onfilterString?.({ value, key });
	}

	function filterDate() {
		onfilterDate?.({ value, key });
	}

	function clearDate() {
		onfilterDate?.({ value: null, key });
	}
</script>

<th>
	{#if Object.prototype.toString.call(firstVal) === '[object Date]'}
		<div class="k-filtercell">
			<div class="k-filtercell-wrapper">
				<DatePicker bind:value={value as Date | null | undefined} onselect={filterDate} oninput={clearDate} />
			</div>
		</div>
	{:else if typeof firstVal === 'string' || firstVal instanceof String}
		<div class="k-filtercell">
			<div class="k-filtercell-wrapper">
				<TextBox bind:value oninput={filterString} />
			</div>
		</div>
	{/if}
</th>
