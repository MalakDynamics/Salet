// Ranks every legal guess for the current answer pool
// Working well even as single-threaded operation!!!!!!
import { Ranker } from './ranker.js';

let ranker = null;

// The Ranker is only built the first time it is needed.
export function rankGuesses(answerPool) {
    if (ranker === null) ranker = new Ranker();
    return ranker.rank(answerPool);
}
