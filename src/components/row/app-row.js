import '../icon/app-icon.js'
import { rowStyles } from './app-row.styles.js'

/** A line of cards that scrolls sideways. Its arrows appear only when there is more to see. */
class AppRow extends HTMLElement {
	constructor() {
		super()

		const shadow = this.attachShadow({ mode: 'open' })

		shadow.adoptedStyleSheets = [rowStyles]
		shadow.innerHTML = `
			<button id="previous" type="button" title="Previous" aria-label="Previous" hidden>
				<app-icon name="caret-left"></app-icon>
			</button>
			<div id="cards"><slot></slot></div>
			<button id="next" type="button" title="Next" aria-label="Next" hidden>
				<app-icon name="caret-right"></app-icon>
			</button>
		`

		this._cards = shadow.getElementById('cards')
		this._previous = shadow.getElementById('previous')
		this._next = shadow.getElementById('next')

		this._previous.addEventListener('click', () => this._scroll(-1))
		this._next.addEventListener('click', () => this._scroll(1))
		this._cards.addEventListener('scroll', () => this._updateArrows())
		shadow.querySelector('slot').addEventListener('slotchange', () => this._updateArrows())

		this._resizeObserver = new ResizeObserver(() => this._updateArrows())
	}

	connectedCallback() {
		this._resizeObserver.observe(this._cards)
	}

	disconnectedCallback() {
		this._resizeObserver.disconnect()
	}

	_scroll(direction) {
		this._cards.scrollBy({ left: direction * this._cards.clientWidth })
	}

	_updateArrows() {
		const { scrollLeft, scrollWidth, clientWidth } = this._cards

		this._previous.hidden = scrollLeft < 1
		// Zoomed pages have fractional positions, so the end can be missed by a pixel
		this._next.hidden = scrollLeft >= scrollWidth - clientWidth - 1
	}
}

customElements.define('app-row', AppRow)
