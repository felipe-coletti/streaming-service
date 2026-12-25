import '../icon/app-icon.js'

const maxRating = 5

const template = `
	<style>
		:host { display: inline-flex; gap: 0.5rem; }
		button, span { background: none; border: none; color: var(--secondary-text-color); display: flex; font-size: 1.25rem; padding: 0; }
		button { cursor: pointer; }
		.filled { color: var(--highlight-color); }
	</style>
`

/**
 * Stars from 0 to 5, in the `value` attribute. With `readonly` they only show the rating.
 * Choosing a star updates `value` and dispatches `change`; choosing the current one clears it.
 */
class AppRating extends HTMLElement {
	static observedAttributes = ['value', 'readonly']

	constructor() {
		super()

		this.attachShadow({ mode: 'open' })
		this.addEventListener('mouseleave', () => this._paint(this.value))
	}

	connectedCallback() {
		this._render()
	}

	attributeChangedCallback(name) {
		// The attributes of the page arrive before the element is connected
		if (!this._stars) return

		if (name === 'readonly') return this._render()

		this._paint(this.value)
	}

	get value() {
		const value = Math.round(Number(this.getAttribute('value')))

		return value >= 0 && value <= maxRating ? value : 0
	}

	set value(value) {
		this.setAttribute('value', value)
	}

	_render() {
		const readOnly = this.hasAttribute('readonly')

		this._stars = Array.from({ length: maxRating }, (_, index) => {
			const star = document.createElement(readOnly ? 'span' : 'button')

			star.append(document.createElement('app-icon'))

			if (!readOnly) {
				star.type = 'button'
				star.ariaLabel = `Rate ${index + 1} out of ${maxRating}`
				star.addEventListener('mouseenter', () => this._paint(index + 1))
				star.addEventListener('click', () => this._choose(index + 1))
			}

			return star
		})

		this.shadowRoot.innerHTML = template
		this.shadowRoot.append(...this._stars)
		this.setAttribute('role', readOnly ? 'img' : 'group')
		this._paint(this.value)
	}

	_choose(value) {
		this.value = this.value === value ? 0 : value
		this.dispatchEvent(new Event('change', { bubbles: true }))
	}

	_paint(amount) {
		this.ariaLabel = `Rating: ${this.value} out of ${maxRating}`

		this._stars.forEach((star, index) => {
			const filled = index < amount

			star.classList.toggle('filled', filled)
			star.firstChild.setAttribute('name', filled ? 'star-filled' : 'star')

			if (star.localName === 'button') star.ariaPressed = String(this.value === index + 1)
		})
	}
}

customElements.define('app-rating', AppRating)
