<script lang="ts">
	import SEO from '#lib/components/SEO.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const taglines: Record<string, string> = {
		remindwise: 'Household renewal tracking',
		implera: 'Testing websites with real AI agents',
		comparia: 'Structured decision-making',
		equalplay: 'Fair rotations for youth sport',
		isthisdodgy: 'Plain-English scam checking',
		ispollenhigh: 'UK pollen levels, answered fast',
		ispowercheap: 'When the grid is cheap, in one word',
		isthisaromanroad: 'Roman roads, identified from where you stand',
		isitsafetoswim: 'Is it safe to swim here today, in one tap'
	};

	const images: Record<string, { src: string; alt: string }> = {
		remindwise: {
			src: '/products/remindwise.png',
			alt: 'RemindWise dashboard showing household records including car insurance, boiler service and MOT with status indicators and renewal dates'
		},
		implera: {
			src: '/products/implera.png',
			alt: 'Implera homepage asking whether AI agents can actually use your website, beside a sample report with an Agent Score of 76 and scores for the Act, Understand, Access and Trust pillars'
		},
		comparia: {
			src: '/products/comparia.png',
			alt: 'Comparia comparison table scoring three televisions across picture quality, gaming, price, brightness and value, with a recommended choice'
		},
		equalplay: {
			src: '/products/equalplay.png',
			alt: 'Equal Play game view showing playing and bench groups with player chips, next substitution suggestion and make sub action'
		},
		isthisdodgy: {
			src: '/products/isthisdodgy.png',
			alt: 'isthisdodgy.co.uk showing a pasted delivery-fee text returned as a likely dodgy verdict, with the reasons behind it and advice on what to do next'
		},
		ispollenhigh: {
			src: '/products/ispollenhigh.png',
			alt: 'ispollenhigh.co.uk showing a large "yes, pollen is high in London today" headline above the pollen index as a big numeral, a grass, tree and weed breakdown and a five-day outlook, on a warm off-white almanac-style page'
		},
		ispowercheap: {
			src: '/products/ispowercheap.png',
			alt: 'ispowercheap.co.uk showing a huge "YES" on a green-tinted full-screen background, the line "wind is meeting 62% of demand right now" beneath it, an outlook strip of upcoming cheap and peak windows and appliance chips for the dishwasher, washing machine and EV charge'
		},
		isthisaromanroad: {
			src: '/products/isthisaromanroad.png',
			alt: 'isthisaromanroad.com showing a large serif "Yes." verdict on parchment with a thin gold rule beneath, the italic sub-line "You stand on the line of Watling Street", and a parchment-toned map alongside with the road traced as a terracotta line through Kent and a verdigris pin marking the user\'s location'
		},
		isitsafetoswim: {
			src: '/products/isitsafetoswim.png',
			alt: 'isitsafetoswim.com showing an editorial verdict card on warm off-white paper: a red tone stripe, the location kicker "Brighton Central", the bathing-water name in big serif and a huge serif "No." with the reason "Sewage discharged 1.2km away 3 hours ago" beside it, a three-stripe green amber red rule under the masthead and an "Updated 2 minutes ago" line'
		}
	};
</script>

<SEO title="Products" description="Products built independently, shaped by real constraints around usability, performance and maintainability." path="/work" />

<PageHeader
	title="Products"
	subtitle="Products I've designed, built and run independently. Each one starts with a real problem and is shaped by constraints around usability, performance and keeping the system simple enough to maintain."
/>

<ul class="product-list">
	{#each data.work as entry}
		<li class="product-item">
			<a href="/work/{entry.slug}" class="product-link">
				{#if images[entry.slug]}
					<picture class="product-media">
						<source
							type="image/webp"
							srcset="/products/responsive/{entry.slug}-560.webp 560w, /products/responsive/{entry.slug}-840.webp 840w, /products/responsive/{entry.slug}-1120.webp 1120w, /products/responsive/{entry.slug}-1680.webp 1680w"
							sizes="(max-width: 860px) 100vw, 34rem"
						/>
						<img
							class="product-image"
							src={images[entry.slug].src}
							alt={images[entry.slug].alt}
							width="1120"
							height="600"
							loading="lazy"
							decoding="async"
						/>
					</picture>
				{/if}

				<div class="product-body">
					<p class="product-meta">{entry.period}</p>
					<h2 class="product-name">{entry.company}</h2>
					<p class="product-tagline">{taglines[entry.slug] ?? entry.title}</p>
					<p class="product-summary">{entry.summary}</p>
				</div>
			</a>
		</li>
	{/each}
</ul>

<style>
	.product-list {
		display: grid;
		gap: var(--space-3xl);
	}

	.product-link {
		text-decoration: none;
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-md);
		align-items: start;
	}

	.product-media {
		display: block;
	}

	.product-image {
		display: block;
		inline-size: 100%;
		block-size: auto;
		border-radius: 6px;
		border: 1px solid var(--color-border);
		transition: border-color var(--duration-normal) var(--easing-default);
	}

	.product-link:hover .product-image {
		border-color: var(--color-border-strong);
	}

	.product-meta {
		font-size: var(--text-sm);
		color: var(--color-text-tertiary);
		margin-block-end: var(--space-sm);
	}

	.product-name {
		font-size: var(--text-2xl);
		font-weight: 700;
		letter-spacing: var(--tracking-tight);
		line-height: var(--leading-tight);
	}

	.product-link:hover .product-name {
		color: var(--color-link-hover);
	}

	.product-tagline {
		margin-block-start: var(--space-2xs);
		font-size: var(--text-base);
		color: var(--color-text-tertiary);
	}

	.product-summary {
		margin-block-start: var(--space-md);
		color: var(--color-text-secondary);
		line-height: var(--leading-normal);
		max-inline-size: var(--measure);
	}

	@media (min-width: 860px) {
		.product-link {
			grid-template-columns: 1fr 1fr;
			column-gap: var(--space-2xl);
			align-items: center;
		}

		.product-item:nth-child(even) .product-media {
			order: 2;
		}
	}
</style>
