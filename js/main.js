import { WordPanel } from './StatMenu/wordPanels/wordPanel.js';
import { BestGuessPanel } from './StatMenu/wordPanels/bestGuessPanel.js';
import { initStatsController } from './StatMenu/statsController.js';
import { clearPanel, addTurnData } from './StatMenu/wordPanels/guessLog.js';
import { initKeyboard, resetKeyboard, resetKeyboardInput } from './keyboard/keyListener.js';
import { setTopStats } from './StatMenu/topBarStats.js';
import { Game } from './game/gameState.js';
import { rankGuesses } from './entropy/rankerController.js';
import { LEGAL_ANSWERS } from '../assets/wordle-lists/legal-answers.js';
import { LEGAL_GUESSES } from '../assets/wordle-lists/legal-guesses.js';
import { OPENER_RANKING } from '../assets/precomputed/opener-ranking.js';
import { GameMenu } from './popup/modal.js';

let game = new Game(LEGAL_ANSWERS, LEGAL_GUESSES);

// set up answer panel
const answerPanel = new WordPanel(game.answers, '#panel-answers > ul');

// Add a new feature? Slap it in here!
const startNewGame = (seedWord) => {
    game = new Game(LEGAL_ANSWERS, LEGAL_GUESSES, seedWord);
    ranking = OPENER_RANKING;
    bestGuessPanel.render(ranking);
    clearPanel();
    setTopStats();
    resetKeyboard();
    resetKeyboardInput();
    answerPanel.reset();
};

// set up best guess panel, first round loads from precompute for speed
const bestGuessPanel = new BestGuessPanel('#panel-guesses > ol');
let ranking = OPENER_RANKING;
bestGuessPanel.render(ranking);

// Called by the keyboard on Enter. Process turn and feed results to components
const onSubmit = (word) => {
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

const gameMenu = new GameMenu('#game-menu', {
    onSeed: (word) => {
        if (!LEGAL_ANSWERS.includes(word)) return false;
        startNewGame(word);
        return true;
    },
    noSeed: () => {
        startNewGame();
        return true;
    }
});

clearPanel();
setTopStats();
initStatsController();
initKeyboard(onSubmit);
