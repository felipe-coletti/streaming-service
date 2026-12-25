const sheet = new CSSStyleSheet()

sheet.replaceSync(`
	:host {
		display: block;
		height: 75vh;
		position: relative;
	}

	#slides {
		display: flex;
		height: 100%;
		overflow-x: auto;
		scroll-behavior: smooth;
		scroll-snap-type: x mandatory;
		scrollbar-width: none;
	}

	::slotted(*) {
		flex: none;
		scroll-snap-align: start;
		scroll-snap-stop: always;
		width: 100%;
	}

	button {
		border: none;
		cursor: pointer;
		padding: 0;
	}

	.arrow {
		align-items: center;
		background: none;
		color: var(--primary-text-color);
		display: flex;
		font-size: 1.25rem;
		height: 6rem;
		justify-content: center;
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		width: 3rem;
		z-index: 1;
	}

	#previous {
		left: 0;
	}

	#next {
		right: 0;
	}

	#pagination {
		align-items: center;
		bottom: 0;
		display: flex;
		gap: 0.5rem;
		height: 3rem;
		justify-content: center;
		position: absolute;
		width: 100%;
	}

	#pagination button {
		background-color: var(--border-color);
		border-radius: 0.25rem;
		height: 0.5rem;
		overflow: hidden;
		transition: 0.3s;
		width: 0.5rem;
	}

	#pagination button:hover {
		background-color: var(--secondary-text-color);
	}

	#pagination button[aria-current='true'] {
		background-color: var(--primary-text-color);
	}

	#pagination span {
		background-color: var(--primary-text-color);
		border-radius: 0.25rem;
		display: none;
		height: 100%;
	}

	@media (prefers-reduced-motion: no-preference) {
		:host([autoplay]) #pagination button[aria-current='true'] {
			background-color: var(--border-color);
			width: 3rem;
		}

		:host([autoplay]) #pagination button[aria-current='true'] span {
			animation: progress 10s linear;
			display: block;
		}

		:host(:is(:hover, :focus-within)) #pagination span {
			animation-play-state: paused !important;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		#slides {
			scroll-behavior: auto;
		}
	}

	@media (max-width: 480px) {
		.arrow {
			display: none;
		}

		#pagination {
			height: 1.5rem;
		}
	}

	@keyframes progress {
		from {
			width: 0;
		}

		to {
			width: 100%;
		}
	}
`)

export const carouselStyles = sheet
