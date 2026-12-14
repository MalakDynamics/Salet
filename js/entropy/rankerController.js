// Ranks every legal guess for the current answer pool
// Working well even as single-threaded operation!!!!!!
import { LEGAL_ANSWERS } from '../../assets/wordle-lists/legal-answers.js';
import { LEGAL_GUESSES } from '../../assets/wordle-lists/legal-guesses.js';
import { Ranker } from './ranker.js';

let ranker = null;

export function rankGuesses(answerPool) {
    if (ranker === null || ranker === undefined) {
        ranker = new Ranker(LEGAL_ANSWERS, [...LEGAL_ANSWERS, ...LEGAL_GUESSES].sort());
    }
    return ranker.rank(answerPool);
}
