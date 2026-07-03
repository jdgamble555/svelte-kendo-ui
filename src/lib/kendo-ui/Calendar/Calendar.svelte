<script lang="ts">
	import { Button, ButtonOptions } from '../Button/index';
	import CalendarCell from './CalendarCell.svelte';
	import * as dateMath from '@progress/kendo-date-math';
	import * as utils from './utils';

	interface Props {
		selectedDate?: Date;
		date?: Date;
		onselect?: (date: Date) => void;
	}

	let {
		selectedDate = $bindable<Date | undefined>(undefined),
		date = $bindable<Date>(selectedDate || new Date()),
		onselect
	}: Props = $props();

	let _selectedDate = $derived(
		selectedDate
			? dateMath.createDate(
					selectedDate.getFullYear(),
					selectedDate.getMonth(),
					selectedDate.getDate()
				)
			: undefined
	);
	let currentDate = $derived(utils.firstDayInView(date));

	let dates = $derived(
		Array.from({ length: 6 }, (_, week) =>
			Array.from({ length: 7 }, (_, day) => dateMath.addDays(currentDate, week * 7 + day))
		)
	);

	function previousMonth() {
		date = dateMath.addMonths(date, -1);
	}

	function nextMonth() {
		date = dateMath.addMonths(date, 1);
	}

	function today() {
		date = new Date();
	}

	function selectDate(day: Date) {
		selectedDate = day;
		onselect?.(day);
	}

	function handleTodayKeydown(event: KeyboardEvent) {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			today();
		}
	}
</script>

<div class="k-widget k-calendar">
	<div class="k-calendar-header k-hstack">
		<Button fillMode={ButtonOptions.FillMode.Flat} class="k-calendar-title k-title"
			>{utils.MONTHS[date.getMonth()]} {date.getFullYear()}</Button
		>
		<span class="k-spacer"></span>
		<span class="k-calendar-nav k-hstack">
			<Button
				fillMode={ButtonOptions.FillMode.Flat}
				class="k-prev-view"
				icon="arrow-60-left"
				onclick={previousMonth}
			/>
			<span
				class="k-nav-today"
				role="button"
				tabindex="0"
				onclick={today}
				onkeydown={handleTodayKeydown}>Today</span
			>
			<Button
				fillMode={ButtonOptions.FillMode.Flat}
				class="k-next-view"
				icon="arrow-60-right"
				onclick={nextMonth}
			/>
		</span>
	</div>
	<div
		class="k-calendar-view k-calendar-monthview k-hstack k-align-items-start k-justify-content-center"
	>
		<table class="k-calendar-table k-month">
			<thead class="k-calendar-thead">
				<tr class="k-calendar-tr">
					<th class="k-calendar-th">Su</th>
					<th class="k-calendar-th">Mo</th>
					<th class="k-calendar-th">Tu</th>
					<th class="k-calendar-th">We</th>
					<th class="k-calendar-th">Th</th>
					<th class="k-calendar-th">Fr</th>
					<th class="k-calendar-th">Sa</th>
				</tr>
			</thead>
			<tbody class="k-calendar-tbody">
				{#each dates as week (week)}
					<tr class="k-calendar-tr">
						{#each week as day (day)}
							<td
								class:k-state-selected={dateMath.isEqual(_selectedDate ?? new Date(NaN), day)}
								class="k-calendar-td k-other-month k-weekend"
							>
								<CalendarCell date={day} onselect={selectDate} />
							</td>
						{/each}
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</div>
