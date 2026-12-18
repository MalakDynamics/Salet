export class Timer {
    constructor({ 
            seconds = 60, 
            onTick = () => {}, 
            onExpire = () => {} 
        } = {}) {
        this.startSeconds = seconds;
        this.onTick = onTick;
        this.onExpire = onExpire;
        this.frame = null;
        this.reset();
    }

    reset(seconds = this.startSeconds) {
        this.stop();
        this.remaining = seconds * 1000;
        this.onTick(this.remaining);
    }

    start() {
        if (this.frame) return;                             
        this.endTime = performance.now() + this.remaining;
        this.frame = requestAnimationFrame(this.tick);
    }

    stop() {
        cancelAnimationFrame(this.frame);
        this.frame = null;
    }

    add(seconds) {
        const ms = seconds * 1000;
        this.remaining += ms;
        this.endTime += ms;                                
        this.onTick(this.remaining);
    }

    tick = () => {
        const timeRemaining = this.endTime - performance.now();

        this.remaining = (timeRemaining > 0) ? timeRemaining : 0;
        this.onTick(this.remaining);

        if (this.remaining === 0) {
            this.frame = null;
            this.onExpire();
            return;
        }
        this.frame = requestAnimationFrame(this.tick);
    };
}