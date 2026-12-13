import { LEGAL_ANSWERS } from "../../../assets/wordle-lists/legal-answers.js";

const makeItem = (word, isEliminated) => {
    const li = document.createElement('li');
    li.textContent = word;
    if (isEliminated) {
        li.classList.add('eliminated');
    }
    return li;
}

// feed function list of eligible words and it will render the table.
export default function renderAnswerPanel(eligibleWords) {
    const list = document.querySelector('#panel-answers > ul');
    const frag = document.createDocumentFragment();

    let inPlayWords = LEGAL_ANSWERS;
    let eliminated = [];

    if (eligibleWords) {
        inPlayWords = LEGAL_ANSWERS.filter(word => eligibleWords.has(word));
        eliminated = LEGAL_ANSWERS.filter(word => !eligibleWords.has(word));
    }


    for (const word of inPlayWords) {
        frag.appendChild(makeItem(word, false));
    }
    for (const word of eliminated) {
        frag.appendChild(makeItem(word, true));
    }

    list.replaceChildren(frag);
}

