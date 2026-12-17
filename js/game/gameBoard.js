import { gsap } from 'https://cdn.jsdelivr.net/npm/gsap@3.13.0/+esm';

const FLIP_SECONDS = 0.25;      // each half of the flip
const STAGGER_SECONDS = 0.25;   // gap between tiles starting

const rows = document.querySelectorAll('.game-board__row');

export function getTiles(rowIndex) {
    return rows[rowIndex].querySelectorAll('.game-board__tile');
}

export function setRowLetters(rowIndex, guess) {
    getTiles(rowIndex).forEach((tile, i) => {
        const letter = guess[i];
        tile.textContent = letter;
        tile.dataset.state = letter ? 'filled' : 'empty';
    });
}

export function resetRows() {
    rows.forEach(row => {
        row.classList.remove('shake');
        row.querySelectorAll('.game-board__tile').forEach(tile => {
            tile.textContent = '';
            tile.dataset.state = 'empty';
        });
    });
}


export function shakeRow(rowIndex) {
    const row = rows[rowIndex];
    row.classList.remove('shake');
    void row.offsetWidth;
    row.classList.add('shake');
}

// gsap function to flip tiles, eaiser than css because of mid-animation 
// value changes that change background color
export function revealRow(rowIndex, states, onDone) {
    const tiles = [...getTiles(rowIndex)];
    const timeline = gsap.timeline({ onComplete: onDone });

    tiles.forEach((tile, i) => {
        const start = i * STAGGER_SECONDS;
        timeline
            .to(tile, {
                rotateX: -90,
                duration: FLIP_SECONDS,
                ease: 'power1.in',
                // change color of tile promise at end
                onComplete: () => { tile.dataset.state = states[i]; },
            }, start)
            .to(tile, {
                rotateX: 0,
                duration: FLIP_SECONDS,
                ease: 'power1.out',
            }, start + FLIP_SECONDS);
    });
}
