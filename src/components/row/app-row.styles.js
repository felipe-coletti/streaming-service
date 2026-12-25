const sheet = new CSSStyleSheet()

sheet.replaceSync(`
	:host {
		display: block;
		position: relative;
	}

	#cards {
		display: flex;
		gap: 1rem;
		overflow-x: auto;
		padding-inline: var(--page-padding);
		scroll-behavior: smooth;
		scroll-padding-inline: var(--page-padding);
		scroll-snap-type: x mandatory;
		scrollbar-width: none;
	}

	::slotted(*) {
		flex: none;
		scroll-snap-align: start;
		width: 10rem;
	}

	button {
		align-items: center;
		background: none;
		border: none;
		color: var(--primary-text-color);
		cursor: pointer;
		display: flex;
		font-size: 1.25rem;
		height: 100%;
		justify-content: center;
		position: absolute;
		top: 0;
		width: 3rem;
		z-index: 1;
	}

	button[hidden] {
		display: none;
	}

	#previous {
		left: 0;
	}

	#next {
		right: 0;
	}

	#previous:hover {
		background: linear-gradient(to right, #ffffff10, transparent);
	}

	#next:hover {
		background: linear-gradient(to left, #ffffff10, transparent);
	}

	@media (max-width: 480px) {
		button {
			display: none;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		#cards {
			scroll-behavior: auto;
		}
	}
`)

export const rowStyles = sheet
