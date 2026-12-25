import '../components/icon/app-icon.js'
import { createWorkCard, showMessage } from './elements.js'
import { findById, findWorks, loadWorks } from './works.js'

function render(data) {
	const category = findById(data.categories, new URLSearchParams(location.search).get('id'))

	if (!category) return showMessage('Category not found')

	document.title = document.title.replace('Category', () => category.name)
	document.getElementById('name').textContent = category.name
	document.getElementById('works').replaceChildren(...findWorks(data, category.works).map(createWorkCard))
}

try {
	render(await loadWorks())
} catch {
	showMessage('Unable to load the category')
}
