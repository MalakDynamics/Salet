const bottomTabButtons = document.querySelectorAll('.button-container button');
const panels = document.querySelectorAll('#guess-log section');

// Ties panel to button
const showSelectedPanel = () => {
    bottomTabButtons.forEach( (button, i) => panels[i].dataset.active = button.dataset.selected === "true")
}

//intermediate reset
const unselectButtons = () => bottomTabButtons.forEach( button => button.dataset.selected = "false");

//listener for bottom tab
const bottomTabListener = () => {
    bottomTabButtons.forEach( button => {
        button.addEventListener('click', () => {
            if (button.dataset.selected === "false") {
                unselectButtons();
                button.dataset.selected = "true";
                showSelectedPanel();
            }
        })
    })
}

// ================ GUESS LOG DRAWER ================

const closeButtonX = document.querySelector('.upper-close');
const statsButton = document.querySelector('.stat-strip');
const guessLog = document.querySelector('#guess-log');
const chevron = document.querySelector('.remaining__chevron');
let isOpen = false;

const toggleGuessLog = () => {
    guessLog.classList.toggle('is-open');
    isOpen ? chevron.setAttribute('transform', 'rotate(0)') :
             chevron.setAttribute('transform', 'rotate(180)');
    isOpen = !isOpen;
};

export const closeGuessLog = () => {
    if (isOpen) toggleGuessLog();
};

export function initStatsController() {
    closeButtonX.addEventListener('click', toggleGuessLog);
    statsButton.addEventListener('click', toggleGuessLog);
    showSelectedPanel();
    bottomTabListener();
}