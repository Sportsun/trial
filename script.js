document.querySelector('.action-button').addEventListener('click', (e) => {
    e.preventDefault();
    alert('Starting your journey with us!');
});

// Note: The original script references '.button', but no such class exists in the HTML.
// If you intended to add interactivity to other buttons, they would need to be added to the HTML.
document.querySelectorAll('.button').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        alert(`${button.textContent} button clicked!`);
    });
});