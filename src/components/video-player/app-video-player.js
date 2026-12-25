import '../icon/app-icon.js'
import { videoPlayerStyles } from './app-video-player.styles.js'

const skippedSeconds = 10

function formatTime(time) {
	const hours = Math.floor(time / 3600)
	const minutes = Math.floor((time % 3600) / 60)
	const seconds = String(Math.floor(time % 60)).padStart(2, '0')

	return hours > 0 ? `${hours}:${String(minutes).padStart(2, '0')}:${seconds}` : `${minutes}:${seconds}`
}

/** A video with its own controls: `src` and `poster` as in `<video>`, and `next` for the address of the next one. */
class AppVideoPlayer extends HTMLElement {
	static observedAttributes = ['src', 'poster', 'next']

	constructor() {
		super()

		const shadow = this.attachShadow({ mode: 'open' })

		shadow.adoptedStyleSheets = [videoPlayerStyles]
		shadow.innerHTML = `
			<video playsinline></video>
			<p id="error" role="alert" hidden>Unable to load video</p>
			<div id="center">
				<button id="back" class="touch" type="button" aria-label="Back ${skippedSeconds} seconds"><app-icon name="back"></app-icon></button>
				<button id="center-play" class="play" type="button"><app-icon></app-icon></button>
				<button id="forward" class="touch" type="button" aria-label="Forward ${skippedSeconds} seconds"><app-icon name="forward"></app-icon></button>
			</div>
			<div id="controls">
				<input id="progress" type="range" min="0" max="100" step="any" value="0" aria-label="Progress" />
				<div class="line">
					<button class="play" type="button"><app-icon></app-icon></button>
					<a id="next" aria-label="Next episode" hidden><app-icon name="next"></app-icon></a>
					<div id="volume-area">
						<button id="mute" type="button"><app-icon></app-icon></button>
						<input id="volume" type="range" min="0" max="100" value="100" aria-label="Volume" />
					</div>
					<p id="time"></p>
					<button id="fullscreen" type="button"><app-icon></app-icon></button>
				</div>
			</div>
		`

		const find = id => shadow.getElementById(id)

		this._video = shadow.querySelector('video')
		this._error = find('error')
		this._playButtons = shadow.querySelectorAll('.play')
		this._progress = find('progress')
		this._next = find('next')
		this._mute = find('mute')
		this._volume = find('volume')
		this._time = find('time')
		this._fullscreen = find('fullscreen')

		this._video.addEventListener('click', () => this._togglePlay())
		this._playButtons.forEach(button => button.addEventListener('click', () => this._togglePlay()))
		find('back').addEventListener('click', () => this._skip(-skippedSeconds))
		find('forward').addEventListener('click', () => this._skip(skippedSeconds))
		this._progress.addEventListener('input', () => {
			this._video.currentTime = (this._progress.value / 100) * this._duration
		})
		this._mute.addEventListener('click', () => this._toggleMute())
		this._volume.addEventListener('input', () => {
			this._video.muted = this._volume.value === '0'
			// Volume 0 only mutes, so that unmuting has a volume to go back to
			if (!this._video.muted) this._video.volume = this._volume.value / 100
		})
		this._fullscreen.addEventListener('click', () => this._toggleFullscreen())

		for (const event of ['play', 'pause', 'ended']) this._video.addEventListener(event, () => this._updatePlay())
		for (const event of ['timeupdate', 'durationchange', 'emptied']) this._video.addEventListener(event, () => this._updateTime())
		this._video.addEventListener('volumechange', () => this._updateVolume())
		this._video.addEventListener('error', () => this._showError(true))
		this._video.addEventListener('loadedmetadata', () => this._showError(false))
		this.addEventListener('fullscreenchange', () => this._updateFullscreen())

		this._updatePlay()
		this._updateTime()
		this._updateVolume()
		this._updateFullscreen()
	}

	attributeChangedCallback(name, oldValue, newValue) {
		if (name === 'next') {
			this._next.hidden = !newValue
			this._next.href = newValue ?? ''
			return
		}

		if (newValue) this._video.setAttribute(name, newValue)
		else this._video.removeAttribute(name)

		if (name === 'src') this._showError(newValue === '')
	}

	// The duration is NaN before the video loads, and infinite in a live one
	get _duration() {
		return Number.isFinite(this._video.duration) ? this._video.duration : 0
	}

	_togglePlay() {
		if (!this._video.paused) return this._video.pause()

		this._video.play().catch(error => {
			// Pausing before the video starts also rejects, and is not a failure
			if (error.name !== 'AbortError') this._showError(true)
		})
	}

	_skip(seconds) {
		this._video.currentTime = Math.min(Math.max(this._video.currentTime + seconds, 0), this._duration)
	}

	_toggleMute() {
		this._video.muted = !this._video.muted
	}

	_toggleFullscreen() {
		if (document.fullscreenElement) return document.exitFullscreen()

		// On the iPhone only the video itself can be in fullscreen
		if (this.requestFullscreen) return this.requestFullscreen()

		this._video.webkitEnterFullscreen?.()
	}

	_showError(visible) {
		this._error.hidden = !visible
	}

	_updatePlay() {
		const { paused } = this._video

		this.toggleAttribute('playing', !paused)
		this._playButtons.forEach(button => this._setButton(button, paused ? 'play' : 'pause', paused ? 'Play' : 'Pause'))
	}

	_updateTime() {
		const { currentTime } = this._video

		this._progress.value = this._duration ? (currentTime / this._duration) * 100 : 0
		this._time.textContent = `${formatTime(currentTime)} / ${formatTime(this._duration)}`
	}

	_updateVolume() {
		const volume = this._video.muted ? 0 : this._video.volume * 100
		const icon = volume === 0 ? 'volume-off' : volume < 50 ? 'volume-low' : 'volume-high'

		this._volume.value = volume
		this._setButton(this._mute, icon, this._video.muted ? 'Unmute' : 'Mute')
	}

	_updateFullscreen() {
		const active = document.fullscreenElement === this

		this._setButton(this._fullscreen, active ? 'exit-fullscreen' : 'fullscreen', active ? 'Exit fullscreen' : 'Fullscreen')
	}

	_setButton(button, icon, label) {
		button.ariaLabel = label
		button.firstElementChild.setAttribute('name', icon)
	}
}

customElements.define('app-video-player', AppVideoPlayer)
