<script lang="ts">
	interface Props {
		total: number;
		pageSize: number;
		currentPage?: number;
		onpageChange?: (eventData: { originalEvent: MouseEvent; page: number }) => void;
	}

	let { total, pageSize, currentPage = $bindable(1), onpageChange }: Props = $props();

	let pageCount = $derived(Math.max(1, Math.ceil(total / pageSize)));

	let offsetStart = $derived((currentPage - 1) * pageSize + 1);
	let offsetEnd = $derived(Math.min(currentPage * pageSize, total));

	const handlePageChange = (event: MouseEvent, page: number) => {
		if (page < 1 || page > pageCount || page === currentPage) {
			return;
		}

		const eventData = {
			originalEvent: event,
			page
		};

		currentPage = page;

		onpageChange?.(eventData);
	};
</script>

<div class="k-pager-wrap k-widget k-floatwrap">
	<button
		type="button"
		class="k-link k-pager-nav k-pager-first"
		aria-label="First page"
		class:k-disabled={currentPage == 1}
		disabled={currentPage == 1}
		onclick={(e) => handlePageChange(e, 1)}
	>
		<i class="k-icon k-i-arrow-end-left"></i>
	</button>
	<button
		type="button"
		class="k-link k-pager-nav"
		aria-label="Previous page"
		class:k-disabled={currentPage == 1}
		disabled={currentPage == 1}
		onclick={(e) => handlePageChange(e, currentPage - 1)}
	>
		<i class="k-icon k-i-arrow-w"></i>
	</button>
	<div class="k-pager-numbers-wrap">
		<ul class="k-pager-numbers">
			{#each Array.from({length: pageCount}, (_, i) => i) as page (page)}
				<li>
					<button
						type="button"
						class="k-link"
						class:k-state-selected={page + 1 == currentPage}
						disabled={page + 1 == currentPage}
						onclick={(e) => handlePageChange(e, page + 1)}
					>
						{page + 1}
					</button>
				</li>
			{/each}
		</ul>
	</div>
	<button
		type="button"
		class="k-link k-pager-nav"
		aria-label="Next page"
		class:k-disabled={currentPage >= pageCount}
		disabled={currentPage >= pageCount}
		onclick={(e) => handlePageChange(e, currentPage + 1)}
	>
		<i class="k-icon k-i-arrow-e"></i>
	</button>
	<button
		type="button"
		class="k-link k-pager-nav"
		aria-label="Last page"
		class:k-disabled={currentPage >= pageCount}
		disabled={currentPage >= pageCount}
		onclick={(e) => handlePageChange(e, pageCount)}
	>
		<i class="k-icon k-i-arrow-end-right"></i>
	</button>

	<span class="k-pager-info k-label">
		{offsetStart} - {offsetEnd} of {total} items
	</span>
</div>
