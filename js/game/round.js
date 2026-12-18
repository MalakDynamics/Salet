// Standard mode? One round. Blitz? Keep going.
import { encodeWord, getPatternValue } from '../entropy/bucketValues.js';
import { isAllowedGuess, randomAnswer } from './dictionary.js';

export const MAX_GUESSES = 6;
export const WIN_PATTERN = 242;

export class Round {
    constructor(answer = randomAnswer()) {
        this.answer = answer;
        this.encodedAnswer = encodeWord(answer);
        this.guessCount = 0;
        this.status = 'playing';
    }

    // False? { valid: false, reason } when the guess is rejected,
    // True? { valid: true, word, pattern, turn, status }.
    submit(word) {
        // todo: check if redundant
        if (this.status !== 'playing') {
            return { 
                valid: false, 
                reason: 'game-over' 
            }
        };

        if (!isAllowedGuess(word)) {
            return { 
                valid: false, 
                reason: 'not-a-word' 
            }
        };

        const pattern = getPatternValue(encodeWord(word), this.encodedAnswer);
        this.guessCount++;

        // win/loss heat check
        if (pattern === WIN_PATTERN) this.status = 'won';
        else if (this.guessCount === MAX_GUESSES) this.status = 'lost';

        // valid return
        return { 
            valid: true, 
            word, 
            pattern, 
            turn: this.guessCount, 
            status: this.status 
        };
    }
}
