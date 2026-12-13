import renderGuessPanel from './StatMenu/wordPanels/guessPanel.js';
import renderAnswerPanel from './StatMenu/wordPanels/answerPanel.js';
import { initStatsController } from './StatMenu/statsController.js';
import { clearPanel, addTurnData } from './StatMenu/guessLog.js';
import { initKeyboard } from './keyboard/keyListener.js';
import { setTopStats } from './StatMenu/topBarStats.js';


initStatsController();
initKeyboard();

// ====================== TESTS BELOW =============================================

// tests for the guess panels and the answer panels to verify they are filtering
renderGuessPanel(new Set(['crane', 'salet', 'slate', 'trace']));
renderAnswerPanel(new Set(['crane', 'slate', 'trace']));

// test data for the guess page to verify they are filling
const testTurns = [
    { turn: 1, wordUsed: 'salet', expectedBits: 1.23, actualBits: 5.83, //lucky
      previousOptionCount: 2309, remainingOptionCount: 8, bestGuess: 'soare', bestGuessBits: 5.89 },
      
    { turn: 2, wordUsed: 'crony', expectedBits: 2.50, actualBits: 2.00, //unlucky
      previousOptionCount: 8, remainingOptionCount: 2, bestGuess: 'chord', bestGuessBits: 2.75 },
      
    { turn: 3, wordUsed: 'corny', expectedBits: 1.00, actualBits: 1.00,
      previousOptionCount: 2, remainingOptionCount: 1, bestGuess: 'corny', bestGuessBits: 1.00 },
];

clearPanel();
testTurns.forEach(turn => addTurnData(turn));

// topBar Stats test
setTopStats( {     
    guess: 'salet', 
    roundNum: 1, 
    actualBit: 2.08, 
    expectedBit: 2.51, 
    remainingWords: 1337 
});
