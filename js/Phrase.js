/* Treehouse FSJS Techdegree
 * Project 4 - OOP Game App
 * Phrase.js
 *
 * This class handles everything to do with a single phrase:
 * building the tiles on screen, checking guesses, revealing letters.
 */

class Phrase {

    // Store the phrase in lowercase so comparisons are case-insensitive
    constructor(phrase) {
        this.phrase = phrase.toLowerCase();
    }

    // Builds the letter tiles and space gaps in the #phrase <ul>
    addPhraseToDisplay() {
        const phraseContainer = document.querySelector('#phrase ul');
        const phraseSplit = this.phrase.split(''); // e.g. ['h','i',' ','y','o','u']

        let html = '';

        for (let i = 0; i < phraseSplit.length; i++) {
            if (phraseSplit[i] === ' ') {
                // Space between words — a gap tile with no letter inside
                html += `<li class='space'></li>`;
            } else {
                // Letter tile — starts hidden (color: transparent in CSS)
                html += `<li class='letter hide'>${phraseSplit[i]}</li>`;
            }
        }

        // Inject all the tiles into the page at once
        phraseContainer.insertAdjacentHTML('beforeend', html);

        // NEW: Update the letter count hint in the hint bar
        const totalLetters = phraseSplit.filter(c => c !== ' ').length;
        const uniqueLetters = new Set(phraseSplit.filter(c => c !== ' ')).size;
        const letterCountEl = document.getElementById('letter-count');
        if (letterCountEl) {
            letterCountEl.textContent = `${totalLetters} (${uniqueLetters} unique)`;
        }
    }

    // Returns true if the guessed letter exists anywhere in the phrase
    checkLetter(letter) {
        return this.phrase.includes(letter);
    }

    // Finds every tile matching the guessed letter and makes it visible
    showMatchedLetter(letter) {
        const letterElements = document.querySelectorAll('#phrase ul li');

        for (let i = 0; i < letterElements.length; i++) {
            if (letterElements[i].textContent === letter) {
                // Remove 'hide', add 'show' — CSS then makes the letter visible
                letterElements[i].classList.remove('hide');
                letterElements[i].classList.add('show', 'animate__animated', 'animate__flipInY');
            }
        }
    }

}
