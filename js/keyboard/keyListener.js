const WORD_LENGTH = 5;

const rows = document.querySelectorAll('.game-board__row');

let currentRow = 0;
let currentGuess = '';
let gameBoardIsLocked = false;

const getTiles = (rowIndex) => rows[rowIndex].querySelectorAll('.game-board__tile');

const updateLettersInTiles = () => {
    getTiles(currentRow).forEach((tile, i) => {
        const letter = currentGuess[i] ?? '';
        tile.textContent = letter;
        tile.dataset.state = letter ? 'filled' : 'empty';
    });
};

// !impotant THIS WORKS BUT ISN'T WIRED UP YET. ADD TO SUBMIT logic
const shakeRow = () => {
    const row = rows[currentRow];
    row.classList.remove('shake');
    void row.offsetWidth;
    row.classList.add('shake');
};

const addLetter = (letter) => {
    if (currentGuess.length >= WORD_LENGTH) return;
    currentGuess += letter;
    updateLettersInTiles();
};

const deleteLetter = () => {
    if (currentGuess.length === 0) return;
    currentGuess = currentGuess.slice(0, -1);
    updateLettersInTiles();
};

// single entry point used by both the physical and on-screen keyboards
const handleKey = (key) => {
    if (gameBoardIsLocked) return;

    // !IMPORTANT OMISSION
    // if (key === 'enter') {....}; still deciding how I want this to go for placing logic
    else if (key === 'backspace' || key === 'delete') deleteLetter();

    else if ( key.length === 1 &&
        key.toLowerCase().charCodeAt(0) >= 97 
        && key.toLowerCase().charCodeAt(0) <= 122) addLetter(key.toLowerCase());
};


// Will listen for keyboard input
const physicalKeyListener = () => {
    document.addEventListener('keydown', (event) => {

        // leave these keys alone
        if (event.ctrlKey || event.metaKey || event.altKey) return;

        const key = event.key.toLowerCase();
        if (key === 'enter' || key === 'backspace' ||
                (key.length === 1 && // needed to keep f12 working :P
                key.charCodeAt(0) >= 97 &&
                key.charCodeAt(0) <= 122)
            ) {
            event.preventDefault();
            handleKey(key);
        }
    });
};

// on-screen keyboard input listener.
const onScreenKeyListener = () => {
    const keys = document.querySelectorAll('#keyboard .keyboard__key ');
    
    keys.forEach( key => {
        key.addEventListener('click', () => {
            if (key.id === 'enter-button') handleKey('enter');
            if (key.id === 'delete-button') handleKey('delete');
            else handleKey(key.dataset.key)

        })
    })
};

export const lockBoard = () => { gameBoardIsLocked = true; };

export function initKeyboard() {
    physicalKeyListener();
    onScreenKeyListener();
}
