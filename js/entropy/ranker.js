import { encodeWord, expectedBitsFor } from './bucketValues.js';

const TIE_TOLERANCE = 0.000000001; // floating point tolerance, tie-breaker chooses real word
const RESULTS_TO_RETURN = 100;

export class Ranker {
    constructor(answers, guesses) {
        this.answers = answers;
        this.guesses = guesses;

        this.encodedAnswers = answers.map(encodeWord);
        this.encodedGuesses = guesses.map(encodeWord);
        this.guessOrder = guesses.map((_, i) => i);
        this.bitsByGuess = new Float64Array(guesses.length);
    }

    // answerPool is an array of indices into answers still possible
    rank(answerPool) {
        const remainingEncoded = answerPool.map(i => this.encodedAnswers[i]);
        const remainingWords = new Set(answerPool.map(i => this.answers[i]));

        this.scoreAllGuesses(remainingEncoded);
        this.sortGuesses(remainingWords);

        return this.guessOrder
            .slice(0, RESULTS_TO_RETURN)
            .map(index => ({
                word: this.guesses[index],
                bits: this.bitsByGuess[index],
                possible: remainingWords.has(this.guesses[index]),
            }));
    }

    scoreAllGuesses(remainingEncoded) {
        for (let index = 0; index < this.guesses.length; index++) {
            this.bitsByGuess[index] = expectedBitsFor(this.encodedGuesses[index], remainingEncoded);
        }
    }


    // Most bits first. On a tie, prefer a word that could still be the answer.
    sortGuesses(remainingWords) {
        this.guessOrder.sort((a, b) => {
            const bitsDiff = this.bitsByGuess[b] - this.bitsByGuess[a];
            if (Math.abs(bitsDiff) > TIE_TOLERANCE) return bitsDiff;

            const aCouldWin = remainingWords.has(this.guesses[a]);
            const bCouldWin = remainingWords.has(this.guesses[b]);
            return Number(bCouldWin) - Number(aCouldWin);
        });
    }
}
