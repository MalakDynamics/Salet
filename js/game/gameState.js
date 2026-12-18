import { Round } from './round.js';
import { Analysis } from '../entropy/analysis.js';
import { isAnswer, randomAnswer } from './dictionary.js';

export class Game {
    constructor(seedWord) {
        this.round = new Round(isAnswer(seedWord) ? seedWord : randomAnswer());
        this.analysis = new Analysis();
        this.history = [];
    }

    submitGuess(word) {
        // have Round check if word is valid
        // accepted word structure looks like:
        // { valid: true, word: 'salet', pattern: 16, turn: 1, status: 'playing' }
        const result = this.round.submit(word);
        if (!result.valid) return result;

        // if valid, get entropy info
        const entry = {
            turn: result.turn,
            word: result.word,
            pattern: result.pattern,
            // expectedBits, actualBiuts, previousOptionCOunt, remainingOptionCount, eliminatedAnswers: 
            ...this.analysis.record(result.word, result.pattern),
        };
        this.history.push(entry);

        // keyboard and board need pattern and status
        // stat panels need result.entry
        return { ...result, entry };
    }
}
