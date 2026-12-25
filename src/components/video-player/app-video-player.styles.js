const sheet = new CSSStyleSheet()

sheet.replaceSync(`
	:host {
		aspect-ratio: 16 / 9;
		background-color: #000;
		display: block;
		position: relative;
	}

	video {
		cursor: pointer;
		display: block;
		height: 100%;
		width: 100%;
	}

	button, a {
		align-items: center;
		background: none;
		border: none;
		color: var(--primary-text-color);
		cursor: pointer;
		display: flex;
		font-size: 1.25rem;
		padding: 0.5rem;
	}

	p {
		color: var(--primary-text-color);
		font-size: 0.875rem;
		margin: 0;
	}

	input {
		accent-color: var(--highlight-color);
		cursor: pointer;
		margin: 0;
	}

	#error {
		left: 0;
		padding: 1rem;
		position: absolute;
		text-align: center;
		top: 0;
		width: 100%;
		box-sizing: border-box;
	}

	#center {
		align-items: center;
		display: flex;
		gap: 3rem;
		left: 50%;
		position: absolute;
		top: 50%;
		transform: translate(-50%, -50%);
	}

	#center-play {
		font-size: 2rem;
	}

	.touch {
		display: none;
	}

	#controls {
		background: linear-gradient(to top, #000000b0, transparent);
		bottom: 0;
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		left: 0;
		padding-inline: 0.5rem;
		position: absolute;
		width: 100%;
	}

	.line, #volume-area {
		align-items: center;
		display: flex;
	}

	#fullscreen {
		margin-left: auto;
	}

	#volume {
		display: none;
		width: 5rem;
	}

	#volume-area:is(:hover, :focus-within) #volume {
		display: block;
	}

	#time {
		padding: 0.5rem;
	}

	:host([playing]) #center, :host([playing]) #controls {
		opacity: 0;
		transition: opacity 0.2s;
	}

	:host([playing]) #center {
		pointer-events: none;
	}

	:host([playing]:is(:hover, :focus-within)) #controls {
		opacity: 1;
	}

	[hidden] {
		display: none !important;
	}

	@media (max-width: 800px) {
		.touch {
			display: flex;
		}

		:host([playing]:is(:hover, :focus-within)) #center {
			opacity: 1;
			pointer-events: auto;
		}
	}
`)

export const videoPlayerStyles = sheet
