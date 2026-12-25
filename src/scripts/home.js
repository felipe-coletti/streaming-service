import '../components/carousel/app-carousel.js'
import '../components/row/app-row.js'
import { createElement, createIcon, createWorkCard, showMessage } from './elements.js'
import { categoryAddress, episodeAddress, findWorks, loadWorks, resolveAddress, seriesAddress } from './works.js'

function createSlide(work) {
	const [firstEpisode] = work.episodes

	return createElement(
		'section',
		{ className: 'slide' },
		createElement('h2', { className: 'title large', textContent: work.name }),
		createElement('p', { textContent: `Rating: ${work.rating}` }),
		createElement('p', { textContent: work.description }),
		createElement(
			'div',
			{ className: 'actions' },
			createElement(
				'a',
				{ className: 'button primary', href: firstEpisode ? episodeAddress(work, firstEpisode) : seriesAddress(work) },
				createIcon('play'),
				'Watch'
			),
			createElement('button', { className: 'button secondary', type: 'button' }, createIcon('plus'), 'Add to your list')
		)
	)
}

function createCarousel(works) {
	const carousel = createElement('app-carousel', {}, ...works.map(createSlide))

	carousel.toggleAttribute('autoplay', true)

	return carousel
}

const createBanner = () =>
	createElement(
		'a',
		{ className: 'banner', href: '#' },
		createElement('img', { src: resolveAddress('src/assets/svg/banner.svg'), alt: 'Advertisement' })
	)

const createCategory = (category, works) =>
	createElement(
		'section',
		{ className: 'stack' },
		createElement(
			'div',
			{ className: 'title-line padded' },
			createElement('h2', { className: 'title', textContent: category.name }),
			createElement('a', { className: 'button tertiary', href: categoryAddress(category), textContent: 'View all' })
		),
		createElement('app-row', {}, ...works.map(createWorkCard))
	)

try {
	const data = await loadWorks()

	document.getElementById('main').replaceChildren(
		createCarousel(findWorks(data, data.featured)),
		createElement(
			'div',
			{ className: 'categories' },
			createBanner(),
			...data.categories.map(category => createCategory(category, findWorks(data, category.works)))
		)
	)
} catch {
	showMessage('Unable to load the works')
}
