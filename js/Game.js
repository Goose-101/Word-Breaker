/* Treehouse FSJS Techdegree
 * Project 4 - OOP Game App
 * Game.js
 *
 * The Game class controls the whole game flow:
 * starting, handling guesses, losing lives, checking win/lose.
 */

class Game {

    constructor() {
        this.missed = 0;        // Number of wrong guesses so far
        this.activePhrase = null; // The Phrase object currently being played

        // NEW: Each phrase now has a category for the hint bar
        this.phrases = [
            new Phrase('You Win'),
            new Phrase('Beautiful Girl'),
            new Phrase('Nice Weather'),
            new Phrase('I Love You'),
            new Phrase('Say Something'),
            new Phrase('Actions speak louder'),
            new Phrase('Fortune favors the bold'),
            new Phrase('Knowledge is power'),
        ];

        // NEW: Category labels that match the phrases array by index
        this.categories = [
            'Encouragement',
            'Compliment',
            'Small Talk',
            'Romance',
            'Music',
            'Proverbs',
            'Proverbs',
            'Proverbs',
        ];

        // NEW: Track the current phrase index so we can show its category
        this.activePhraseIndex = null;
    }

    // Picks a random index and returns that phrase object
    getRandomPhrase() {
        const randomIndex = Math.floor(Math.random() * this.phrases.length);
        this.activePhraseIndex = randomIndex; // save it so we can look up the category
        return this.phrases[randomIndex];
    }

    // Hides the overlay and puts the chosen phrase on screen
    startGame() {
        const overlay = document.getElementById('overlay');
        overlay.style.display = 'none';

        this.activePhrase = this.getRandomPhrase();
        this.activePhrase.addPhraseToDisplay();

        // NEW: Show the category hint in the hint bar
        const catEl = document.getElementById('category-label');
        if (catEl) catEl.textContent = this.categories[this.activePhraseIndex];

        // NEW: Reset progress bar to 0% at the start of each round
        this.updateProgressBar();
    }

    // Called whenever the player clicks a key or presses a physical key
    handleInteraction(button) {
        button.disabled = true; // prevent guessing the same letter twice
        const letter = button.textContent;

        if (this.activePhrase.checkLetter(letter)) {
            // ── Correct guess ──────────────────────────────────────────
            button.classList.add('chosen'); // turns the key dark blue
            this.activePhrase.showMatchedLetter(letter); // reveals tile(s)

            // NEW: Show a green floating "✓ Correct!" label near the button
            this.spawnFeedback('✓ Correct!', button, '#4ac0d5');

            // NEW: Update the progress bar after each correct guess
            this.updateProgressBar();

            if (this.checkForWin()) {
                this.gameOver(true); // all letters found — player wins!
            }
        } else {
            // ── Wrong guess ────────────────────────────────────────────
            button.classList.add('wrong'); // turns the key orange

            // NEW: Show a red floating "✗ Wrong!" label near the button
            this.spawnFeedback('✗ Wrong!', button, '#f7a964');

            // NEW: Shake the phrase box to give visual "ouch" feedback
            const phraseBox = document.getElementById('phrase');
            phraseBox.classList.add('shake');
            setTimeout(() => phraseBox.classList.remove('shake'), 400);

            this.removeLife();
        }
    }

    // Swaps one liveHeart image to lostHeart and checks if lives are all gone
    removeLife() {
        const hearts = document.querySelectorAll('.tries img');
        hearts[this.missed].src = 'images/lostHeart.png';
        this.missed++;

        if (this.missed === 5) {
            this.gameOver(false); // no lives left — player loses
        }
    }

    // Returns true only when every letter tile has the 'show' class
    checkForWin() {
        const letters = document.querySelectorAll('.letter');
        return [...letters].every(letter => letter.classList.contains('show'));
    }

    // Shows the overlay with a win or lose message and resets the board
    gameOver(isWin) {
        const overlay = document.getElementById('overlay');
        overlay.style.display = 'flex';

        const message = document.getElementById('game-over-message');
        overlay.classList.remove('start', 'win', 'lose');
        overlay.classList.add(isWin ? 'win' : 'lose'); // changes background colour

        message.textContent = isWin
            ? '🎉 Congratulations! You won!'
            : '💀 Sorry, you lost. Try again!';

        this.resetGame();
    }

    // Clears the phrase tiles, re-enables keys, restores hearts, resets counters
    resetGame() {
        // Clear letter tiles from the phrase area
        const phraseList = document.querySelector('#phrase ul');
        phraseList.innerHTML = '';

        // Re-enable every keyboard button and strip correct/wrong colour classes
        const keys = document.querySelectorAll('.key');
        keys.forEach((key) => {
            key.classList.remove('chosen', 'wrong');
            key.disabled = false;
        });

        // Restore all hearts to the live image
        const hearts = document.querySelectorAll('.tries img');
        hearts.forEach((heart) => {
            heart.src = 'images/liveHeart.png';
        });

        // Reset counters and clear the hint bar
        this.missed = 0;
        this.activePhrase = null;

        const catEl = document.getElementById('category-label');
        if (catEl) catEl.textContent = '—';

        const letterCountEl = document.getElementById('letter-count');
        if (letterCountEl) letterCountEl.textContent = '—';

        // NEW: Reset progress bar back to 0%
        const bar = document.getElementById('progress-bar-inner');
        const pct = document.getElementById('progress-pct');
        if (bar) bar.style.width = '0%';
        if (pct) pct.textContent = '0%';
    }

    // NEW: Calculates what % of letters are revealed and updates the bar
    updateProgressBar() {
        const all    = document.querySelectorAll('.letter');          // all letter tiles
        const shown  = document.querySelectorAll('.letter.show');     // only revealed ones
        const pct    = all.length > 0
            ? Math.round((shown.length / all.length) * 100)
            : 0;

        const bar = document.getElementById('progress-bar-inner');
        const label = document.getElementById('progress-pct');
        if (bar)   bar.style.width = pct + '%';
        if (label) label.textContent = pct + '%';
    }

    // NEW: Creates a small floating label near a button then removes it after 1s
    // text  — what to show (e.g. "✓ Correct!")
    // button — the key element that was clicked (used to position the label)
    // color  — text colour
    spawnFeedback(text, button, color) {
        const rect = button.getBoundingClientRect(); // get button position on screen
        const el = document.createElement('div');
        el.className = 'float-feedback';
        el.textContent = text;
        el.style.color = color;
        el.style.left  = rect.left + rect.width / 2 - 40 + 'px'; // centre above button
        el.style.top   = rect.top - 30 + 'px';
        document.body.appendChild(el);

        // Remove the element from the DOM after the CSS animation finishes (1s)
        setTimeout(() => el.remove(), 1000);
    }

}
