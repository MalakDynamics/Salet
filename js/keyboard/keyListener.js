import { patternFromValue } from '../entropy/bucketValues.js';
import { resetRows, setRowLetters, shakeRow, revealRow } from '../game/gameBoard.js';

const WORD_LENGTH = 5;
const STATE_NAMES = ['absent', 'yellow', 'green'];   // pattern digit 0 / 1 / 2
const RANK = { default: 0, absent: 1, yellow: 2, green: 3 };

let currentRow = 0;
let currentGuess = '';
let isLocked = false;
let onSubmit;
let onRoundEnd = () => {};

export const lockBoard = () => { isLocked = true; };
const unlockBoard = () => { isLocked = false; };
const isLetter = (key) => key.length === 1 && key >= 'a' && key <= 'z';

// ================ TYPING FUNCTIONS ================

const addLetter = (letter) => {
    if (currentGuess.length >= WORD_LENGTH) return;
    currentGuess += letter;
    setRowLetters(currentRow, currentGuess);
};

const deleteLetter = () => {
    if (currentGuess.length === 0) return;
    currentGuess = currentGuess.slice(0, -1);
    setRowLetters(currentRow, currentGuess);
};

// ================ SUBMITTING FUNCTIONS ================

const submitGuess = () => {
    if (currentGuess.length < WORD_LENGTH) return shakeRow(currentRow);

    const result = onSubmit(currentGuess);
    if (!result.valid) return shakeRow(currentRow);

    const states = Array.from(patternFromValue(result.entry.pattern), digit => STATE_NAMES[digit]);

    lockBoard();   // ignore typing while the row flips
    revealRow(currentRow, states, () => finishTurn(result, states));
};

// Colors the on-screen keys to match the revealed tiles.
const colorKeyboard = (guess, states) => {
    states.forEach((state, i) => {
        const key = document.querySelector(`#keyboard [data-key="${guess[i]}"]`);
        markKey(key, state);
    });
};

// Runs after the flip animation finishes.
const finishTurn = (result, states) => {
    colorKeyboard(currentGuess, states);

    if (result.status !== 'playing') return onRoundEnd(result);   // game over: stay locked

    currentRow++;
    currentGuess = '';
    unlockBoard();
};

// ================ INPUT FUNCTIONS ================

// single entry point used by both the physical and on-screen keyboards
const handleKey = (key) => {
    if (isLocked) return;

    if (key === 'enter')          submitGuess();
    else if (key === 'backspace') deleteLetter();
    else if (isLetter(key))       addLetter(key);
};

// Will listen for keyboard input
const listenToPhysicalKeyboard = () => {
    document.addEventListener('keydown', (event) => {
        if (event.ctrlKey || event.metaKey || event.altKey) return;   // leave shortcuts alone
        if (document.querySelector('dialog[open]')) return;          // let the modal have the keys

        // protect so only letters, enter, backspace get through
        const key = event.key.toLowerCase();
        const isGameKey = key === 'enter' || key === 'backspace' || isLetter(key);
        if (!isGameKey) return;

        event.preventDefault();
        handleKey(key);
    });
};

// on-screen keyboard input listener.
const listenToOnScreenKeyboard = () => {
    document.querySelectorAll('#keyboard .keyboard__key').forEach(button => {
        button.addEventListener('click', () => handleKey(button.dataset.key));
    });
};


// ================ HELPER FUNCTIONS ================

function markKey(key, state) {
    const current = RANK[key.dataset.state] ?? 0;
    if (RANK[state] > current) key.dataset.state = state;
}

export const resetKeyboard = () => {
    document.querySelectorAll('#keyboard .keyboard__key')
        .forEach(key => { key.dataset.state = 'default'; });
};

export const resetKeyboardInput = () => {
    currentRow = 0;
    currentGuess = '';
    unlockBoard();
    resetKeyboard();
    resetRows();
};

export function initKeyboard(submitCallback, roundEndCallback = () => {}) {
    onSubmit = submitCallback;
    onRoundEnd = roundEndCallback;
    listenToPhysicalKeyboard();
    listenToOnScreenKeyboard();
}
