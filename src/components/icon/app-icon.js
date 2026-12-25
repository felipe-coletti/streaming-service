import { icons } from './icons.js'

/** An icon of icons.js, as tall as the text around it: `<app-icon name="play"></app-icon>`. */
class AppIcon extends HTMLElement {
	static observedAttributes = ['name']

	constructor() {
		super()

		this.attachShadow({ mode: 'open' }).innerHTML = `
			<style>
				:host { display: inline-flex; }
				svg { fill: currentColor; height: 1em; width: 1em; }
			</style>
			<svg viewBox="0 0 256 256" aria-hidden="true"><path /></svg>
		`
	}

	attributeChangedCallback() {
		this.shadowRoot.querySelector('path').setAttribute('d', icons[this.getAttribute('name')] ?? '')
	}
}

customElements.define('app-icon', AppIcon)
