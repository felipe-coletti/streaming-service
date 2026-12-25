import '../icon/app-icon.js'

const page = name => new URL(`../../pages/${name}.html`, import.meta.url).href
const home = new URL('../../../index.html', import.meta.url).href

/** The header of every page. It has no shadow root, so it uses the buttons of global.css. */
class AppHeader extends HTMLElement {
	connectedCallback() {
		this.innerHTML = `
			<header class="header">
				<a class="logo" href="${home}">Name</a>
				<div class="actions">
					<button class="button tertiary" type="button" title="Search" aria-label="Search">
						<app-icon name="search"></app-icon>
					</button>
					<a class="button secondary" href="${page('sign-in')}">Sign in</a>
					<a class="button primary" href="${page('sign-up')}">Sign up</a>
				</div>
			</header>
		`
	}
}

customElements.define('app-header', AppHeader)
