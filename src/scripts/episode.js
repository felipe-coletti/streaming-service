import '../components/icon/app-icon.js'
import '../components/video-player/app-video-player.js'
import { createEpisodeCard, showMessage } from './elements.js'
import { episodeAddress, findById, loadWorks, resolveAddress, seriesAddress } from './works.js'

const find = id => document.getElementById(id)

function render(data) {
	const params = new URLSearchParams(location.search)
	const work = findById(data.works, params.get('series'))
	const episode = work && findById(work.episodes, params.get('episode'))

	if (!episode) return showMessage('Episode not found')

	const nextEpisode = work.episodes[work.episodes.indexOf(episode) + 1]
	const player = find('player')

	document.title = document.title.replace('Episode', () => `${work.name}: ${episode.name}`)
	find('series').textContent = work.name
	find('series').href = seriesAddress(work)
	find('name').textContent = episode.name

	player.setAttribute('poster', resolveAddress(episode.image))
	player.setAttribute('src', resolveAddress(episode.video))
	if (nextEpisode) player.setAttribute('next', episodeAddress(work, nextEpisode))

	find('episodes').replaceChildren(
		...work.episodes.map(item => {
			const card = createEpisodeCard(work, item)

			if (item === episode) card.ariaCurrent = 'page'

			return card
		})
	)
}

try {
	render(await loadWorks())
} catch {
	showMessage('Unable to load the episode')
}
