import { getPatternValue, encodeWord, expectedBitsFor } from "../entropy/bucketValues.js";

export class Game {
    constructor(answers, guesses, gameAnswer) {
        this.answers = answers;
        this.guesses = [...answers, ...guesses].sort();
        this.allowed = new Set(this.guesses);

        this.gameAnswer = answers.includes(gameAnswer) ? gameAnswer : this.randomWord();

        this.encodedAnswers = answers.map(encodeWord);
        this.encodedGuesses = this.guesses.map(encodeWord);
        this.encodedGameAnswer = encodeWord(this.gameAnswer);

        // track pool by array of indices, rather than an array of strings
        this.answerPool = answers.map((_, i) => i);
        this.guessPool  = this.guesses.map((_, i) => i);

        this.history = [];
        this.status = 'playing';
        this.maxGuesses = 6;
    }


    randomWord() {
        return this.answers[Math.floor(Math.random() * this.answers.length)];
    }

    getRoundNumber() {
        return (this.history.length + 1)
    }

    validate(word) {
        return this.allowed.has(word);
    }

    // Turn flow is:
    // 1: is the game going?
    // 2: is the word real?
    // 3: encode the word
    // 4: get the pattern
    // 5: calculate bits we expect
    // 6: filter words for the pattern we got
    // 7: calculate actual bits we got
    // 8: push to history
    // 9: determine if you won or lost
    submitGuess(word) {
        // 1
        if (this.status !== 'playing') return { valid: false, reason: 'game-over' };

        // 2
        if (!this.validate(word)) return { valid: false, reason: 'not-a-word' };

        // 3
        const guess = encodeWord(word);

        // 4
        const pattern = getPatternValue(guess, this.encodedGameAnswer);

        // 5
        const before = this.answerPool.length;
        const expectedBits = expectedBitsFor(guess, this.answerPool.map(i => this.encodedAnswers[i]));

        // 6 
        const keptAnswers = []
        const eliminatedAnswers = [];
        for (const i of this.answerPool) {
            (getPatternValue(guess, this.encodedAnswers[i]) === pattern ? keptAnswers : eliminatedAnswers).push(i);
        }

        const keptGuesses = []
        const eliminatedGuesses = [];
        for (const i of this.guessPool) {
            (getPatternValue(guess, this.encodedGuesses[i]) === pattern ? keptGuesses : eliminatedGuesses).push(i);
        }

        this.answerPool = keptAnswers;
        this.guessPool  = keptGuesses;

        // 7
        const after = this.answerPool.length;
        const actualBits = Math.log2(before / after);

        // 8
        const entry = {
            turn: this.history.length + 1,
            word, pattern, expectedBits, actualBits,
            previousOptionCount: before,
            remainingOptionCount: after,
            eliminatedAnswers,
            eliminatedGuesses,
        };
        this.history.push(entry);

        // 9
        if (pattern === 242) this.status = 'won';
        else if (this.history.length === this.maxGuesses) this.status = 'lost';

        return { valid: true, entry, status: this.status };
    }
}

