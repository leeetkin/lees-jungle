

const animalButtons = document.querySelectorAll(".animal-button");
animalButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const soundFile = button.dataset.sound;
        // Create a new audio object
        const animalSound = new Audio("sounds/" + soundFile);
        // Play the sound
        animalSound.play();
    });
});
// Listen for keyboard presses
document.addEventListener("keydown", function(event) {
    // New JavaScript method: toLowerCase() converts a string to lowercase letters
    const pressedKey = event.key.toLowerCase();
    animalButtons.forEach(function(button) {
        if (button.dataset.key === pressedKey) {
            const soundFile = button.dataset.sound;
            const animalSound = new Audio("sounds/" + soundFile);
            animalSound.play();
        }
    });
});
// Create the jungle background music
const backgroundMusic = new Audio("sounds/jungle.mp3.mp3");
// Play the music when the page loads
window.addEventListener("load", function() {
    backgroundMusic.play();
});