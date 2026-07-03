<script lang="ts">
	import { TextBox } from '../TextBox/index';
	import { Button } from '../Button/index';
	import { Popup } from '../Popup/index';
	import { Calendar } from '../Calendar/index';

	interface Props {
		value?: Date | null;
		oninput?: (event: Event) => void;
		onselect?: (date: Date) => void;
	}

	type PopupHandle = {
		open: () => Promise<void>;
		close: () => void;
		getElm: () => HTMLDivElement | undefined;
	};
	type TextBoxHandle = {
		getElm: () => HTMLSpanElement;
	};

	let {
		value = $bindable<Date | null | undefined>(undefined),
		oninput,
		onselect
	}: Props = $props();
	let myPopup: PopupHandle | undefined = $state();
	let datepicker: TextBoxHandle | undefined = $state();

	export function getElm() {
		return datepicker?.getElm();
	}

	function openPopup() {
		myPopup?.open();
	}

	function selectDate(date: Date) {
		value = date;
		onselect?.(date);
		myPopup?.close();
	}
</script>

<TextBox class="k-datepicker" bind:value bind:this={datepicker} {oninput}>
	<Button icon="calendar" class="k-input-button k-icon-button" onclick={openPopup} />
</TextBox>

<Popup anchor={datepicker} bind:this={myPopup}>
	<Calendar selectedDate={value instanceof Date ? value : undefined} date={value instanceof Date ? value : new Date()} onselect={selectDate} />
</Popup>
