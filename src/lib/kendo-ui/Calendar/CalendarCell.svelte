<script lang="ts">
	interface Props {
		date: Date;
		onselect?: (date: Date) => void;
	}

	let { date, onselect }: Props = $props();

	function select() {
		onselect?.(date);
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			select();
		}
	}
</script>

<span class="k-link" role="button" tabindex="0" onclick={select} onkeydown={handleKeydown}
	>{date.getDate()}</span
>
