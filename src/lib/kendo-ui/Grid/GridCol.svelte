<script lang="ts">
	let { width } = $props();
</script>

{#if !!width}
	<col style="width:{width}px" />
{:else}
	<col class="k-group-col" />
{/if}
