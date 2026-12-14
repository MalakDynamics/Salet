export class WordPanel {
    constructor(words, selector) {
        this.listElement = document.querySelector(selector);

        const frag = document.createDocumentFragment();

        this.items = words.map(word => {
            const li = document.createElement('li');
            li.textContent = word;
            frag.append(li);
            return li;
        });
        this.listElement.replaceChildren(frag);
    }

    eliminateWord(indices) {
        for (const i of indices) this.items[i].classList.add('eliminated');
    }

    reset() {
        for (const li of this.items) li.classList.remove('eliminated');
    }
}
