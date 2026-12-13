import { LEGAL_ANSWERS } from "../../../assets/wordle-lists/legal-answers.js";
import { LEGAL_GUESSES } from "../../../assets/wordle-lists/legal-guesses.js";

const FULL_GUESS_POOL = [...LEGAL_ANSWERS, ...LEGAL_GUESSES].sort();



const makeItem = (word, isEliminated) => {
    const li = document.createElement('li');
    li.textContent = word;
    if (isEliminated) {
        li.classList.add('eliminated');
    }
    return li;
}

// feed function list of eligible words and it will render the table.
export default function renderGuessPanel(eligibleWords) {
    const list = document.querySelector('#panel-guesses > ul');
    const frag = document.createDocumentFragment();

    let inPlayWords = FULL_GUESS_POOL;
    let eliminated = [];

    if (eligibleWords) {
        inPlayWords = FULL_GUESS_POOL.filter(word => eligibleWords.has(word));
        eliminated = FULL_GUESS_POOL.filter(word => !eligibleWords.has(word));
    }


    for (const word of inPlayWords) {
        frag.appendChild(makeItem(word, false));
    }
    for (const word of eliminated) {
        frag.appendChild(makeItem(word, true));
    }

    list.replaceChildren(frag);
}

