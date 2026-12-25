import { episodeAddress, resolveAddress, seriesAddress } from './works.js'

/** Creates an element with its properties and children. Text children are never read as HTML. */
export function createElement(name, properties = {}, ...children) {
	const element = Object.assign(document.createElement(name), properties)

	element.append(...children)

	return element
}

export function createIcon(name) {
	const icon = document.createElement('app-icon')

	icon.setAttribute('name', name)

	return icon
}

const createCard = (className, href, image, name) =>
	createElement(
		'a',
		{ className: `card ${className}`, href },
		createElement('img', { src: resolveAddress(image), alt: '', loading: 'lazy' }),
		createElement('h3', { className: 'title small', textContent: name })
	)

export const createWorkCard = work => createCard('work', seriesAddress(work), work.cover, work.name)

export const createEpisodeCard = (work, episode) =>
	createCard('episode', episodeAddress(work, episode), episode.image, episode.name)

/** Replaces the page with a message, for content that does not exist or could not be loaded. */
export function showMessage(text) {
	const main = document.getElementById('main')

	main.className = 'not-found'
	main.replaceChildren(createElement('h1', { className: 'title', role: 'alert', textContent: text }))
}
