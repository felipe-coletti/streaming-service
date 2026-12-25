import '../components/icon/app-icon.js'
import '../components/rating/app-rating.js'
import { createElement, createEpisodeCard, showMessage } from './elements.js'
import { episodeAddress, findById, loadWorks } from './works.js'

const find = id => document.getElementById(id)

function render(data) {
	const work = findById(data.works, new URLSearchParams(location.search).get('id'))

	if (!work) return showMessage('Series not found')

	const [firstEpisode] = work.episodes

	document.title = document.title.replace('Series', () => work.name)
	find('name').textContent = work.name
	find('rating').value = work.rating
	find('rating-text').textContent = work.rating
	find('description').textContent = work.description
	find('tags').replaceChildren(...work.tags.map(tag => createElement('span', { className: 'tag', textContent: tag })))
	find('episode-count').textContent = work.episodes.length
	find('studio').textContent = work.studio
	find('release').textContent = work.release
	find('episodes').replaceChildren(...work.episodes.map(episode => createEpisodeCard(work, episode)))

	if (firstEpisode) find('watch').href = episodeAddress(work, firstEpisode)
	else find('watch').hidden = true
}

try {
	render(await loadWorks())
} catch {
	showMessage('Unable to load the series')
}
