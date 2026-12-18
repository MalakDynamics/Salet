import { encodeWord, getPatternValue } from '../entropy/bucketValues.js';
import { Timer } from './timer.js';

const MAX_GUESSES = 6;
const WIN_PATTERN = 242;                                 
const BONUS = { 
    1: 10, 
    2: 10, 
    3: 10, 
    4: 5, 
    5: 3, 
    6: 0 };

export class Blitz {
    constructor(answers, guesses,
        { 
            onTick = () => {}, 
            onEnd = () => {} 
        } = {}) {
        this.answers = answers;
        this.allowed = new Set([...answers, ...guesses]);
        this.running = false;
        this.onEnd = onEnd;

        this.timer = new Timer({
            seconds: 60,
            onTick,
            onExpire: () => {
                this.running = false;
                this.onEnd(this.solved);
        },
    });


        this.reset();
    }

    reset() {
        this.solved = 0;
        this.timer.reset();
        this.nextWord();
    }

    nextWord() {
        this.answer = this.answers[Math.floor(Math.random() * this.answers.length)];
        this.encodedAnswer = encodeWord(this.answer);
        this.guessCount = 0;
        this.status = 'playing';
    }

    submit(word) {
        if (!this.running || this.status !== 'playing') {
            return { valid: false, reason: 'not-running' };
        }
        if (!this.allowed.has(word)) {
            return { valid: false, reason: 'not-a-word' };
        }

        const pattern = getPatternValue(encodeWord(word), this.encodedAnswer);
        this.guessCount++;

        if (pattern === WIN_PATTERN) this.status = 'won';
        else if (this.guessCount === MAX_GUESSES) this.status = 'lost';

        return { valid: true, entry: { word, pattern, turn: this.guessCount }, status: this.status };
    }

     scoreRound(result) {
        if (result.status !== 'won') return 0;
        this.solved++;
        this.timer.add(BONUS[this.guessCount]);
    }

    start() { 
        this.running = true; 
        this.timer.start();
    }

    stop() { 
        this.running = false; 
        this.timer.stop();
    }
}