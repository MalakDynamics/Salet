import { encodeWord, getPatternValue, expectedBitsFor } from './bucketValues.js';
import { ANSWERS, ENCODED_ANSWERS } from '../game/dictionary.js';

export class Analysis {
    constructor() {

        // answer *INDEX* pool: AKA NOT WORDS YOU DINGUS -SHAE XOXO
        this.answerPool = ANSWERS.map((_, i) => i);
    }

    // input will be the word guessed and the pattern produced
    record(word, pattern) {
        const guess = encodeWord(word);
        const before = this.answerPool.length;

        // pre-pool narrowing bit check
        const expectedBits = expectedBitsFor(guess, this.answerPool.map(i => ENCODED_ANSWERS[i]));

        // filter answers by produced pattern
        const keptAnswers = [];
        const eliminatedAnswers = [];
        for (const i of this.answerPool) {
            (getPatternValue(guess, ENCODED_ANSWERS[i]) === pattern ? keptAnswers : eliminatedAnswers).push(i);
        }
        this.answerPool = keptAnswers;

        const after = keptAnswers.length;
        return {
            expectedBits,
            actualBits: Math.log2(before / after),
            previousOptionCount: before,
            remainingOptionCount: after,
            eliminatedAnswers,
        };
    }
}
