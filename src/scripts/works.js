const root = new URL('../../', import.meta.url)
const pages = new URL('src/pages/', root)

/** Loads the content of the site. Replace it to read from your server instead. */
export async function loadWorks() {
	const response = await fetch(new URL('src/data/works.json', root))

	if (!response.ok) throw new Error(`The works answered ${response.status}`)

	return response.json()
}

/** Turns an address of the data, written from the root of the project, into one that works in any page. */
export const resolveAddress = address => address && new URL(address, root).href

export const findById = (items, id) => items.find(item => item.id === id)

export const findWorks = (data, ids) => ids.map(id => findById(data.works, id)).filter(Boolean)

const pageAddress = (page, params) => new URL(`${page}.html?${new URLSearchParams(params)}`, pages).href

export const categoryAddress = category => pageAddress('category', { id: category.id })

export const seriesAddress = work => pageAddress('series', { id: work.id })

export const episodeAddress = (work, episode) => pageAddress('episode', { series: work.id, episode: episode.id })
