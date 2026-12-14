// 100 best guesses, ranked by expected bits.
export class BestGuessPanel {
    constructor(selector) {
        this.listElement = document.querySelector(selector);
    }

    render(top) {
        const frag = document.createDocumentFragment();

        top.forEach(({ word, bits, possible }, i) => {
            const li = document.createElement('li');
            li.className = 'best-guess';
            li.dataset.possible = possible;

            const rank = document.createElement('span');
            rank.className = 'best-guess__rank';
            rank.textContent = String(i + 1).padStart(2, '0');

            const name = document.createElement('span');
            name.className = 'best-guess__word';
            name.textContent = word;

            const value = document.createElement('span');
            value.className = 'best-guess__bits';
            value.textContent = `${bits.toFixed(2)} bits`;

            li.append(rank, name, value);
            frag.append(li);
        });

        this.listElement.replaceChildren(frag);
    }
}
