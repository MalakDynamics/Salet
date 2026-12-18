const isLetter = (key) => {
    const lower = key.toLowerCase();
    return lower.length === 1 && lower >= 'a' && lower <= 'z';
};

// onSeed(word) starts a seeded game and returns false if the word isn't a valid answer.
// noSeed(word) is a poorly named method that will start a standard game with a random value.
export class GameMenu {
    constructor(selector, { onSeed, noSeed, onBlitz}) {
        this.dialog = document.querySelector(selector);
        this.views = this.dialog.querySelectorAll('.modal-view');
        this.seedForm = this.dialog.querySelector('.seed-form');
        this.seedInputs = [...this.seedForm.querySelectorAll('.seed-input')];
        this.seedError = this.seedForm.querySelector('.seed-error');


        this.onSeed = onSeed;
        this.noSeed = noSeed;
        this.onBlitz = onBlitz;

        document.querySelector('#instructions').addEventListener('click', () => this.open());
        document.querySelector('[data-action="new-game"]').addEventListener('click', () => this.open());
        document.querySelector('#seeded').addEventListener('click', () => this.openSeedView());
        document.querySelector('#standard').addEventListener('click', () => this.startBasicGame());
        document.querySelector('#blitz').addEventListener('click', () => this.startBlitzGame());
        this.seedForm.addEventListener('submit', (event) => this.submitSeed(event));
        // reset on close
        this.dialog.addEventListener('close', () => this.showView('menu'));

        // close dialog if click outside of it
        this.dialog.addEventListener('click', (e) => {
            if (e.target === this.dialog) this.dialog.close();
        });

        this.wireSeedInputs();
    }

    open() {
        this.dialog.showModal();
    }

    showView(name) {
        this.views.forEach(view => { view.hidden = view.dataset.view !== name; });
    }

    openSeedView() {
        this.seedInputs.forEach(input => { input.value = ''; });
        this.seedError.textContent = '';
        this.showView('seeded');
        this.seedInputs[0].focus();
    }


    wireSeedInputs() {
        this.seedInputs.forEach((input, i) => {
            input.addEventListener('keydown', (event) => {
                if (event.key === 'Backspace' && input.value === '' && i > 0) {
                    this.seedInputs[i - 1].focus();
                    this.seedInputs[i - 1].value = '';
                    event.preventDefault();
                }
            });

            input.addEventListener('input', () => {
                const letter = input.value.slice(-1);
                input.value = isLetter(letter) ? letter.toLowerCase() : '';
                if (input.value && i < this.seedInputs.length - 1) this.seedInputs[i + 1].focus();
            });
        });
    }

    submitSeed(e) {
        e.preventDefault();
        const word = this.seedInputs.map(input => input.value).join('');

        if (word.length < 5) {
            this.seedError.textContent = 'Enter all five letters.';
            return;
        }
        if (this.onSeed(word) === false) {
            this.seedError.textContent = `"${word.toUpperCase()}" isn't in the answer list.`;
            return;
        }
        this.dialog.close();
    }

    startBasicGame() {
        this.noSeed();
        this.dialog.close();
    }
    startBlitzGame() {
        this.onBlitz();
        this.dialog.close();
    }
}
