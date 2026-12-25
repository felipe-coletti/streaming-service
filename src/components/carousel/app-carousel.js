import '../icon/app-icon.js'
import { carouselStyles } from './app-carousel.styles.js'

/**
 * Shows one child at a time. With `autoplay` it advances by itself, except while the pointer or
 * the focus is on it, or for who prefers reduced motion.
 */
class AppCarousel extends HTMLElement {
	constructor() {
		super()

		const shadow = this.attachShadow({ mode: 'open' })

		shadow.adoptedStyleSheets = [carouselStyles]
		shadow.innerHTML = `
			<button id="previous" class="arrow" type="button" title="Previous" aria-label="Previous">
				<app-icon name="caret-left"></app-icon>
			</button>
			<div id="slides"><slot></slot></div>
			<button id="next" class="arrow" type="button" title="Next" aria-label="Next">
				<app-icon name="caret-right"></app-icon>
			</button>
			<div id="pagination"></div>
		`

		this._slides = shadow.getElementById('slides')
		this._pagination = shadow.getElementById('pagination')
		this._current = 0

		shadow.getElementById('previous').addEventListener('click', () => this._show(this._current - 1))
		shadow.getElementById('next').addEventListener('click', () => this._show(this._current + 1))
		shadow.querySelector('slot').addEventListener('slotchange', () => this._renderPagination())
		this._slides.addEventListener('scroll', () => this._updateCurrent())
		// The progress of the current page is a CSS animation, which is also the clock of the autoplay
		this._pagination.addEventListener('animationend', () => this._show(this._current + 1))
	}

	_show(index) {
		const amount = this.children.length

		this._slides.scrollTo({ left: ((index + amount) % amount) * this._slides.clientWidth })
	}

	_renderPagination() {
		const pages = Array.from(this.children, (_, index) => {
			const page = document.createElement('button')

			page.type = 'button'
			page.ariaLabel = `Go to slide ${index + 1}`
			page.append(document.createElement('span'))
			page.addEventListener('click', () => this._show(index))

			return page
		})

		this._pagination.replaceChildren(...pages)
		this._markCurrent()
	}

	_updateCurrent() {
		const current = Math.round(this._slides.scrollLeft / this._slides.clientWidth)

		if (current === this._current) return

		this._current = current
		this._markCurrent()
	}

	_markCurrent() {
		Array.from(this._pagination.children).forEach((page, index) => {
			page.ariaCurrent = String(index === this._current)
		})
	}
}

customElements.define('app-carousel', AppCarousel)
