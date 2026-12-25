import '../components/icon/app-icon.js'
import '../components/rating/app-rating.js'
import { createElement, createEpisodeCard, showMessage } from './elements.js'
import { findById, isFilm, loadWorks, watchAddress } from './works.js'

const find = id => document.getElementById(id)

function render(data) {
	const work = findById(data.works, new URLSearchParams(location.search).get('id'))

	if (!work) return showMessage('Work not found')

	const address = watchAddress(work)

	document.title = document.title.replace('Work', () => work.name)
	find('name').textContent = work.name
	find('rating').value = work.rating
	find('rating-text').textContent = work.rating
	find('description').textContent = work.description
	find('tags').replaceChildren(...work.tags.map(tag => createElement('span', { className: 'tag', textContent: tag })))
	find('studio').textContent = work.studio
	find('release').textContent = work.release

	if (address) find('watch').href = address
	else find('watch').hidden = true

	if (isFilm(work)) return document.querySelectorAll('.series-only').forEach(element => element.remove())

	find('episode-count').textContent = work.episodes.length
	find('episodes').replaceChildren(...work.episodes.map(episode => createEpisodeCard(work, episode)))
}

try {
	render(await loadWorks())
} catch {
	showMessage('Unable to load the work')
}
