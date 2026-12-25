const message = document.getElementById('message')

// There is no server yet. Send the form to yours here, or remove this and give the form an `action`
document.getElementById('form').addEventListener('submit', event => {
	event.preventDefault()

	message.textContent = 'This form is not connected to a server yet.'
	message.hidden = false
})
