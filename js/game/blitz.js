import { Round } from './round.js';
import { Timer } from './timer.js';

// seconds added to the clock for a solve, 
// by how many guesses it took
// completely untested so far for game flow balance.
const BONUS = { 1: 10, 2: 10, 3: 10, 4: 5, 5: 3, 6: 0 };

export class Blitz {
    constructor({ 
        onTick = () => {}, 
        onEnd = () => {} 
    } = {}) {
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
        this.round = new Round();
    }

    submit(word) {
        if (!this.running) return { valid: false, reason: 'not-running' };
        return this.round.submit(word);
    }

    scoreRound(result) {
        if (result.status !== 'won') return;
        this.solved++;
        this.timer.add(BONUS[result.turn]);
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
