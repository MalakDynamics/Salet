import { WordPanel } from './StatMenu/wordPanels/wordPanel.js';
import { BestGuessPanel } from './StatMenu/wordPanels/bestGuessPanel.js';
import { initStatsController, closeGuessLog } from './StatMenu/statsController.js';
import { clearPanel, addTurnData } from './StatMenu/wordPanels/guessLog.js';
import { initKeyboard, resetKeyboardInput, lockBoard } from './keyboard/keyListener.js';
import { setTopStats } from './StatMenu/topBarStats.js';
import { Game } from './game/gameState.js';
import { rankGuesses } from './entropy/rankerController.js';
import { LEGAL_ANSWERS } from '../assets/wordle-lists/legal-answers.js';
import { LEGAL_GUESSES } from '../assets/wordle-lists/legal-guesses.js';
import { OPENER_RANKING } from '../assets/precomputed/opener-ranking.js';
import { GameMenu } from './popup/modal.js';
import { Blitz } from './game/blitz.js';
import { resetRows } from './game/gameBoard.js';

let game = new Game(LEGAL_ANSWERS, LEGAL_GUESSES);
let mode = 'standard';
const modeElements = document.querySelectorAll('[data-mode-only]');
const statStrip = document.querySelector('.stat-strip');

const setMode = (next) => {
    mode = next;
    modeElements.forEach(el => { el.hidden = el.dataset.modeOnly !== next; });
    statStrip.disabled = next === 'blitz';
    if (next === 'blitz') closeGuessLog();
};

const blitz = new Blitz(LEGAL_ANSWERS, LEGAL_GUESSES, {
    onTick: (ms) => {
        document.querySelector('#bit-actual').textContent = (ms / 1000).toFixed(2);
    },
    onEnd: (solved) => {
        lockBoard();
        console.log(`time! solved ${solved}`); 
    },
});

const answerPanel = new WordPanel(game.answers, '#panel-answers > ul');

// Add a new feature? Slap it in here!
const startNewGame = (seedWord) => {
    blitz.stop();
    setMode('standard')
    game = new Game(LEGAL_ANSWERS, LEGAL_GUESSES, seedWord);
    ranking = OPENER_RANKING;
    bestGuessPanel.render(ranking);
    clearPanel();
    setTopStats();
    resetKeyboardInput();
    answerPanel.reset();
};

const startBlitz = () => {
    setMode('blitz');
    resetKeyboardInput();
    blitz.reset();
    blitz.start();
}

// set up best guess panel, first round loads from precompute for speed
const bestGuessPanel = new BestGuessPanel('#panel-guesses > ol');
let ranking = OPENER_RANKING;
bestGuessPanel.render(ranking);

const onSubmit = (word) => mode === 'blitz' ? blitz.submit(word) : standardSubmit(word);


// Called by the keyboard on Enter. Process turn and feed results to components
const standardSubmit = (word) => {
    const result = game.submitGuess(word);
    if (!result.valid) return result;

    const entry = result.entry;
    const bestChoice = ranking[0];

    answerPanel.eliminateWord(entry.eliminatedAnswers);

    setTopStats({
        guess: entry.word,
        roundNum: entry.turn,
        status: result.status,
        actualBit: entry.actualBits,
        expectedBit: entry.expectedBits,
        remainingWords: entry.remainingOptionCount,
    });

    addTurnData({
        turn: entry.turn,
        wordUsed: entry.word,
        expectedBits: entry.expectedBits,
        actualBits: entry.actualBits,
        previousOptionCount: entry.previousOptionCount,
        remainingOptionCount: entry.remainingOptionCount,
        bestGuess: bestChoice.word,
        bestGuessBits: bestChoice.bits,
    });

    if (result.status === 'playing') {
        ranking = rankGuesses(game.answerPool);
        bestGuessPanel.render(ranking);
    }

    return result;
};

document.querySelector('[data-action="new-game"]').addEventListener('click', (e) => {
    e.currentTarget.blur();
});

const onRoundEnd = (result) => {
    if (mode !== 'blitz' || !blitz.running) return;
    blitz.scoreRound(result);
    resetRows();
    resetKeyboardInput();
    blitz.nextWord();
};

const gameMenu = new GameMenu('#game-menu', {
    onSeed: (word) => {
        if (!LEGAL_ANSWERS.includes(word)) return false;
        startNewGame(word);
        return true;
    },
    noSeed: () => {
        startNewGame();
        return true;
    },
    onBlitz: startBlitz,
});

clearPanel();
setTopStats();
initStatsController();
initKeyboard(onSubmit, onRoundEnd);
