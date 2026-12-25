import '../components/icon/app-icon.js'
import '../components/video-player/app-video-player.js'
import { createEpisodeCard, showMessage } from './elements.js'
import { episodeAddress, findById, isFilm, loadWorks, resolveAddress, workAddress } from './works.js'

const find = id => document.getElementById(id)
const player = find('player')

function renderEpisodes(work, episode) {
	const nextEpisode = work.episodes[work.episodes.indexOf(episode) + 1]

	if (nextEpisode) player.setAttribute('next', episodeAddress(work, nextEpisode))

	find('name').textContent = episode.name
	find('episodes').replaceChildren(
		...work.episodes.map(item => {
			const card = createEpisodeCard(work, item)

			if (item === episode) card.ariaCurrent = 'page'

			return card
		})
	)
}

function render(data) {
	const params = new URLSearchParams(location.search)
	const work = findById(data.works, params.get('work'))

	if (!work) return showMessage('Work not found')

	const film = isFilm(work)
	const watched = film ? work : findById(work.episodes, params.get('episode'))

	if (!watched) return showMessage('Episode not found')

	document.title = document.title.replace('Watch', () => (film ? work.name : `${work.name}: ${watched.name}`))
	find('work').textContent = work.name
	find('work').href = workAddress(work)
	player.setAttribute('poster', resolveAddress(watched.image))
	player.setAttribute('src', resolveAddress(watched.video))

	if (!film) return renderEpisodes(work, watched)

	find('main').classList.add('film')
	find('episode-list').remove()
}

try {
	render(await loadWorks())
} catch {
	showMessage('Unable to load the video')
}
