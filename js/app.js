/* Treehouse FSJS Techdegree
 * Project 4 - OOP Game App
 * app.js
 *
 * This is the entry point — it wires up all the event listeners
 * so the game responds to button clicks and keyboard presses.
 */

// Wait until the full HTML page has loaded before running any JS
document.addEventListener('DOMContentLoaded', () => {

    // Holds the current Game instance. Starts as undefined until Start is clicked.
    let game;

    // ── Physical keyboard support ────────────────────────────────────
    // Fires every time the user presses a key on their keyboard
    const handleKeyboardInput = (event) => {
        if (game) {
            // Only act on single letter keys (a-z / A-Z), ignore Enter, Space, etc.
            if (/^[a-zA-Z]$/.test(event.key) && !event.target.disabled) {
                const letter = event.key.toLowerCase();

                // Find the matching on-screen button so we can pass it to handleInteraction
                const buttons = document.querySelectorAll('.key');
                const button = Array.from(buttons).find((btn) => btn.textContent === letter);

                // If the button exists and hasn't already been used, trigger a guess
                if (button) {
                    game.handleInteraction(button);
                }
            }
        }
    };

    // ── Start / Reset button ─────────────────────────────────────────
    const startButton = document.getElementById('btn__reset');
    startButton.addEventListener('click', () => {
        game = new Game();      // Create a fresh Game object each time
        game.resetGame();       // Clear any leftover state from a previous round
        game.startGame();       // Pick a phrase and show it
    });

    // ── On-screen keyboard (click) ───────────────────────────────────
    // One listener on the parent #qwerty div handles clicks on all key buttons.
    // This is called "event delegation" — faster than adding a listener per button.
    const qwerty = document.getElementById('qwerty');
    qwerty.addEventListener('click', (event) => {
        // Make sure the click was on a key button and a game is running
        if (game && event.target.tagName === 'BUTTON') {
            game.handleInteraction(event.target);
        }
    });

    // ── Physical keyboard (keydown) ──────────────────────────────────
    document.addEventListener('keydown', handleKeyboardInput);

});
