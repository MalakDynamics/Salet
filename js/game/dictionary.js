// The one place the word lists get prepared. Built once when the page loads;
// every other module imports from here instead of sorting/encoding its own copy.
//
// Indexes matter: an "answer index" always points into ANSWERS / ENCODED_ANSWERS,
// and a "guess index" always points into GUESSES / ENCODED_GUESSES.
import { LEGAL_ANSWERS } from '../../assets/wordle-lists/legal-answers.js';
import { LEGAL_GUESSES } from '../../assets/wordle-lists/legal-guesses.js';
import { encodeWord } from '../entropy/bucketValues.js';

// words that can be the answer
export const ANSWERS = LEGAL_ANSWERS;

// every word you are allowed to type: answers + guess-only words
export const GUESSES = [...LEGAL_ANSWERS, ...LEGAL_GUESSES].sort();

export const ENCODED_ANSWERS = ANSWERS.map(encodeWord);
export const ENCODED_GUESSES = GUESSES.map(encodeWord);

const ANSWER_SET = new Set(ANSWERS);
const GUESS_SET = new Set(GUESSES);

export const isAnswer = (word) => ANSWER_SET.has(word);
export const isAllowedGuess = (word) => GUESS_SET.has(word);

export const randomAnswer = () => ANSWERS[Math.floor(Math.random() * ANSWERS.length)];
